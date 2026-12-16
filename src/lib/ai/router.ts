import crypto from "node:crypto";
import mongoose from "mongoose";
import { env } from "@/config/env";
import { connectDB } from "@/lib/db/connect";
import { AICache } from "@/models/AICache";
import { AIAuditLog, type IAiAuditLog } from "@/models/AIAuditLog";
import { ApiHttpError } from "@/lib/utils/api-response";
import { clampAiInput, extractJsonFromLlmText } from "@/lib/ai/guardrails";
import { FREE_PROVIDER_DEFAULT_MODELS } from "@/lib/ai/config";
import { mongoOrgBudgetStore } from "@/lib/ai/budget";
import { aiGateway } from "@/lib/ai/gateway";
import {
  generateEducationalDiagram,
  type GeneratedDiagramAsset,
} from "@/lib/ai/providers/image";
import {
  synthesizeFreeTierSpeech,
  type SynthesizedSpeechResult,
} from "@/lib/ai/providers/tts";
import { searchEducationalYouTubeVideos } from "@/lib/ai/providers/youtube";
import type {
  AiCallResult,
  AiEmbedResult,
  AiGatewayProviderName,
  AiInvocationContext,
  AiQuotaSnapshot,
  GenerateJsonOptions,
  GenerateTextOptions,
  LlmProviderName,
} from "@/lib/ai/types";

function todayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function computeCacheKey(parts: Record<string, unknown>): string {
  return crypto
    .createHash("sha256")
    .update(JSON.stringify(parts))
    .digest("hex");
}

export function resetProviderCircuits(provider?: AiGatewayProviderName) {
  aiGateway.resetCircuits(provider);
}

export async function recordAiAuditLog(params: {
  ctx: AiInvocationContext;
  action: IAiAuditLog["action"];
  provider: string;
  model: string;
  tokensUsed?: number;
  latencyMs?: number;
  success: boolean;
  cached?: boolean;
  detail?: string;
}) {
  try {
    await connectDB();
    await AIAuditLog.create({
      organizationId: params.ctx.organizationId,
      ...(params.ctx.actorId && mongoose.Types.ObjectId.isValid(params.ctx.actorId)
        ? { actorId: params.ctx.actorId }
        : {}),
      actorRole: params.ctx.actorRole,
      action: params.action,
      provider: params.provider,
      model: params.model,
      targetType: params.ctx.targetType,
      targetId: params.ctx.targetId,
      tokensUsed: params.tokensUsed || 0,
      latencyMs: params.latencyMs || 0,
      success: params.success,
      cached: Boolean(params.cached),
      detail: aiGateway.redactSecrets(params.detail || "").slice(0, 380),
    });
  } catch {
    // Audit logging never crashes main request path
  }
}

export async function getOrgQuotaSnapshot(
  organizationId: string
): Promise<AiQuotaSnapshot> {
  const dateKey = todayDateKey();
  const usage = await mongoOrgBudgetStore.getUsage(organizationId, dateKey);
  const orderedLlm = aiGateway.getConfiguredLlmOrder();
  const providers = aiGateway.getHealthSnapshot(orderedLlm);

  return {
    dateKey,
    totalRequests: usage.totalRequests,
    totalTokens: usage.totalTokens,
    requestLimit: env.AI_DAILY_ORG_REQUEST_LIMIT,
    tokenLimit: env.AI_DAILY_ORG_TOKEN_LIMIT,
    remainingRequests: Math.max(0, env.AI_DAILY_ORG_REQUEST_LIMIT - usage.totalRequests),
    remainingTokens: Math.max(0, env.AI_DAILY_ORG_TOKEN_LIMIT - usage.totalTokens),
    byProvider: usage.byProvider,
    providers,
    imageProvider: env.AI_IMAGE_PROVIDER,
    ttsProvider: env.AI_TTS_PROVIDER,
    youtubeConfigured: env.YOUTUBE_API_KEYS.length > 0,
  };
}

/**
 * Backward-compatible AI Router facade over the centralized AI Gateway.
 */
export const aiRouter = {
  hasAnyLlmConfigured(): boolean {
    return aiGateway.hasAnyLlmConfigured();
  },

  async generateText(
    ctx: AiInvocationContext,
    options: GenerateTextOptions,
    internal?: { jsonMode?: boolean; responseSchema?: Record<string, unknown> }
  ): Promise<AiCallResult<string>> {
    await connectDB();

    const safeSystem = clampAiInput(options.systemPrompt, 4000);
    const safePrompt = clampAiInput(options.prompt, 18000);
    const ordered = aiGateway.getConfiguredLlmOrder(options.preferredProviders);

    const cacheKey = computeCacheKey({
      v: 1,
      providers: ordered,
      task: ctx.task,
      system: safeSystem,
      prompt: safePrompt,
      temp: options.temperature ?? 0.3,
      json: Boolean(internal?.jsonMode),
    });

    if (!options.skipCache) {
      const hit = await AICache.findOne({
        cacheKey,
        expiresAt: { $gt: new Date() },
      }).lean();
      if (hit && typeof hit.payload === "string") {
        return {
          data: hit.payload,
          provider: "cache",
          model: hit.model,
          usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
          latencyMs: 1,
          cached: true,
        };
      }
    }

    try {
      const out = await aiGateway.chat({
        ctx,
        systemPrompt: safeSystem,
        prompt: safePrompt,
        temperature: options.temperature,
        maxTokens: options.maxTokens,
        jsonMode: internal?.jsonMode,
        responseSchema: internal?.responseSchema,
        preferredProviders: options.preferredProviders,
        signal: options.signal,
      });

      const ttlSec = options.cacheTtlSeconds ?? 6 * 3600;
      if (!options.skipCache && ttlSec > 0) {
        await AICache.findOneAndUpdate(
          { cacheKey },
          {
            cacheKey,
            task: ctx.task,
            provider: out.provider,
            model: out.model,
            payload: out.text,
            expiresAt: new Date(Date.now() + ttlSec * 1000),
          },
          { upsert: true }
        ).catch(() => {});
      }

      return {
        data: out.text,
        provider: out.provider,
        model: out.model,
        usage: out.usage,
        latencyMs: out.latencyMs,
        cached: false,
      };
    } catch (err) {
      if (err instanceof ApiHttpError && err.status === 429) {
        await recordAiAuditLog({
          ctx,
          action: "AI_QUOTA_BLOCKED",
          provider: "quota",
          model: "",
          success: false,
          detail: err.message,
        });
      }
      throw err;
    }
  },

  async generateJSON<T>(
    ctx: AiInvocationContext,
    options: GenerateJsonOptions<T>
  ): Promise<AiCallResult<T>> {
    const first = await aiRouter.generateText(ctx, options, {
      jsonMode: true,
      responseSchema: options.responseSchema,
    });

    try {
      const parsedJson = extractJsonFromLlmText(first.data);
      const validated = options.schema.safeParse(parsedJson);
      if (validated.success) {
        return {
          data: validated.data,
          provider: first.provider,
          model: first.model,
          usage: first.usage,
          latencyMs: first.latencyMs,
          cached: first.cached,
        };
      }

      const issueSummary = validated.error.issues
        .slice(0, 5)
        .map((i) => `${i.path.join(".")}: ${i.message}`)
        .join("; ");

      const repair = await aiRouter.generateText(
        ctx,
        {
          systemPrompt:
            "Repair the malformed JSON below so it strictly conforms to the requested schema. Return valid JSON ONLY, no markdown commentary.",
          prompt: `Validation errors: ${issueSummary}\n\nOriginal request instructions:\n${options.prompt.slice(
            0,
            2500
          )}\n\nBroken JSON to fix:\n${first.data.slice(0, 6000)}`,
          temperature: 0.1,
          maxTokens: options.maxTokens,
          skipCache: true,
          signal: options.signal,
        },
        {
          jsonMode: true,
          responseSchema: options.responseSchema,
        }
      );

      const repairedJson = extractJsonFromLlmText(repair.data);
      const revalidated = options.schema.safeParse(repairedJson);
      if (!revalidated.success) {
        const retryIssues = revalidated.error.issues
          .slice(0, 4)
          .map((i) => `${i.path.join(".")}: ${i.message}`)
          .join("; ");
        throw new Error(`JSON schema validation failed after repair: ${retryIssues}`);
      }

      return {
        data: revalidated.data,
        provider: repair.provider,
        model: repair.model,
        usage: {
          promptTokens: first.usage.promptTokens + repair.usage.promptTokens,
          completionTokens:
            first.usage.completionTokens + repair.usage.completionTokens,
          totalTokens: first.usage.totalTokens + repair.usage.totalTokens,
        },
        latencyMs: first.latencyMs + repair.latencyMs,
        cached: false,
      };
    } catch (parseErr) {
      if (parseErr instanceof Error && parseErr.message.includes("after repair")) {
        throw new ApiHttpError(parseErr.message, 502);
      }

      const repair = await aiRouter.generateText(
        ctx,
        {
          systemPrompt:
            "Convert the malformed output into strict, valid JSON matching the user instructions. Output JSON ONLY.",
          prompt: `Instructions:\n${options.prompt.slice(
            0,
            2500
          )}\n\nMalformed output:\n${first.data.slice(0, 6000)}`,
          temperature: 0.1,
          maxTokens: options.maxTokens,
          skipCache: true,
          signal: options.signal,
        },
        { jsonMode: true, responseSchema: options.responseSchema }
      );

      const repairedJson = extractJsonFromLlmText(repair.data);
      const revalidated = options.schema.safeParse(repairedJson);
      if (!revalidated.success) {
        throw new ApiHttpError(
          "AI output could not be repaired into valid structured JSON.",
          502
        );
      }

      return {
        data: revalidated.data,
        provider: repair.provider,
        model: repair.model,
        usage: {
          promptTokens: first.usage.promptTokens + repair.usage.promptTokens,
          completionTokens:
            first.usage.completionTokens + repair.usage.completionTokens,
          totalTokens: first.usage.totalTokens + repair.usage.totalTokens,
        },
        latencyMs: first.latencyMs + repair.latencyMs,
        cached: false,
      };
    }
  },

  async embed(
    ctx: AiInvocationContext,
    text: string
  ): Promise<AiEmbedResult | null> {
    if (env.GEMINI_API_KEYS.length === 0) return null;
    await connectDB();

    const clean = clampAiInput(text, 3000);
    if (!clean) return null;

    const cacheKey = computeCacheKey({
      v: 1,
      task: "embed",
      provider: "gemini",
      model: "text-embedding-004",
      text: clean,
    });

    const hit = await AICache.findOne({
      cacheKey,
      expiresAt: { $gt: new Date() },
    }).lean();
    if (hit && Array.isArray(hit.payload)) {
      return {
        vector: hit.payload as number[],
        provider: "cache",
        model: hit.model,
        cached: true,
      };
    }

    try {
      const res = await aiGateway.embed({ ctx, text: clean });
      await AICache.findOneAndUpdate(
        { cacheKey },
        {
          cacheKey,
          task: "embed",
          provider: "gemini",
          model: res.model,
          payload: res.vector,
          expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        },
        { upsert: true }
      ).catch(() => {});
      return res;
    } catch {
      return null;
    }
  },

  async image(params: {
    prompt: string;
    label: string;
    organizationSlug: string;
    ctx?: AiInvocationContext;
  }): Promise<GeneratedDiagramAsset | null> {
    return generateEducationalDiagram(params);
  },

  async tts(params: {
    text: string;
    voice?: string;
    ctx?: AiInvocationContext;
  }): Promise<SynthesizedSpeechResult> {
    return synthesizeFreeTierSpeech(params);
  },

  async stt(params: {
    audioBuffer: Buffer;
    mimeType: string;
    fileName: string;
    ctx?: AiInvocationContext;
  }) {
    return aiGateway.transcribeSpeech(params);
  },

  async youtubeSearch(params: {
    queries: string[];
    maxResults?: number;
    ctx?: AiInvocationContext;
  }) {
    return searchEducationalYouTubeVideos(params);
  },

  getDefaultModel(provider: LlmProviderName): string {
    return FREE_PROVIDER_DEFAULT_MODELS[provider];
  },

  getGatewayHealth() {
    return aiGateway.getObservabilitySummary();
  },
};
