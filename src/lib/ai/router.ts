import crypto from "node:crypto";
import mongoose from "mongoose";
import { env } from "@/config/env";
import { connectDB } from "@/lib/db/connect";
import { AICache } from "@/models/AICache";
import { AIQuotaUsage } from "@/models/AIQuotaUsage";
import { AIAuditLog, type IAiAuditLog } from "@/models/AIAuditLog";
import { ApiHttpError } from "@/lib/utils/api-response";
import {
  clampAiInput,
  extractJsonFromLlmText,
} from "@/lib/ai/guardrails";
import {
  callGeminiEmbed,
  callLlmProviderText,
  FREE_PROVIDER_DEFAULT_MODELS,
  isProviderConfigured,
  transcribeAudioFreeTier,
} from "@/lib/ai/providers/llm";
import {
  generateEducationalDiagram,
  type GeneratedDiagramAsset,
} from "@/lib/ai/providers/image";
import {
  synthesizeFreeTierSpeech,
  type SynthesizedSpeechResult,
} from "@/lib/ai/providers/tts";
import {
  AiProviderError,
  type AiCallResult,
  type AiEmbedResult,
  type AiInvocationContext,
  type AiProviderHealth,
  type AiQuotaSnapshot,
  type GenerateJsonOptions,
  type GenerateTextOptions,
  type LlmProviderName,
} from "@/lib/ai/types";

// ---------------------------------------------------------------------------
// Per-provider in-process concurrency semaphore & circuit breaker state
// ---------------------------------------------------------------------------
interface CircuitState {
  consecutiveFailures: number;
  openUntilMs: number;
  lastError?: string;
}

const activeCounts = new Map<string, number>();
const waitQueues = new Map<string, Array<() => void>>();
const circuitMap = new Map<string, CircuitState>();

const CIRCUIT_FAILURE_THRESHOLD = 4;
const CIRCUIT_OPEN_MS = 45_000;

function getCircuit(provider: string): CircuitState {
  const existing = circuitMap.get(provider);
  if (existing) return existing;
  const fresh: CircuitState = { consecutiveFailures: 0, openUntilMs: 0 };
  circuitMap.set(provider, fresh);
  return fresh;
}

function isCircuitOpen(provider: string): boolean {
  const state = getCircuit(provider);
  if (state.openUntilMs > Date.now()) return true;
  if (state.openUntilMs > 0 && state.openUntilMs <= Date.now()) {
    // Half-open reset
    state.consecutiveFailures = 0;
    state.openUntilMs = 0;
  }
  return false;
}

function recordProviderSuccess(provider: string) {
  const state = getCircuit(provider);
  state.consecutiveFailures = 0;
  state.openUntilMs = 0;
  state.lastError = undefined;
}

function recordProviderFailure(
  provider: string,
  billingBlocked = false,
  errorMessage?: string
) {
  const state = getCircuit(provider);
  state.consecutiveFailures += billingBlocked ? CIRCUIT_FAILURE_THRESHOLD : 1;
  if (errorMessage) {
    state.lastError = errorMessage.slice(0, 220);
  }
  if (state.consecutiveFailures >= CIRCUIT_FAILURE_THRESHOLD) {
    state.openUntilMs = Date.now() + CIRCUIT_OPEN_MS;
  }
}

export function resetProviderCircuits(provider?: LlmProviderName) {
  if (provider) {
    circuitMap.delete(provider);
    return;
  }
  circuitMap.clear();
}

async function withConcurrencySlot<T>(
  provider: string,
  fn: () => Promise<T>
): Promise<T> {
  const cap = env.AI_CONCURRENCY_CAP;
  const current = activeCounts.get(provider) || 0;
  if (current >= cap) {
    await new Promise<void>((resolve) => {
      const q = waitQueues.get(provider) || [];
      q.push(resolve);
      waitQueues.set(provider, q);
    });
  }
  activeCounts.set(provider, (activeCounts.get(provider) || 0) + 1);
  try {
    return await fn();
  } finally {
    const next = Math.max(0, (activeCounts.get(provider) || 1) - 1);
    activeCounts.set(provider, next);
    const q = waitQueues.get(provider);
    if (q && q.length > 0) {
      const wake = q.shift();
      if (wake) wake();
    }
  }
}

function getOrderedProviders(
  preferred?: LlmProviderName[]
): LlmProviderName[] {
  const raw = preferred?.length ? preferred : env.AI_PROVIDERS;
  const valid = raw.filter(
    (p): p is LlmProviderName =>
      p === "gemini" || p === "groq" || p === "openrouter"
  );
  return valid.length > 0 ? valid : ["gemini", "groq", "openrouter"];
}

function todayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function computeCacheKey(parts: Record<string, unknown>): string {
  return crypto
    .createHash("sha256")
    .update(JSON.stringify(parts))
    .digest("hex");
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

// ---------------------------------------------------------------------------
// Hard per-org daily quota & usage logging
// ---------------------------------------------------------------------------
async function assertOrgQuotaAvailable(organizationId: string): Promise<void> {
  await connectDB();
  const dateKey = todayDateKey();
  const doc = await AIQuotaUsage.findOne({ organizationId, dateKey }).lean();

  if (doc) {
    if (doc.totalRequests >= env.AI_DAILY_ORG_REQUEST_LIMIT) {
      throw new ApiHttpError(
        `Daily organization AI request quota exhausted (${doc.totalRequests}/${env.AI_DAILY_ORG_REQUEST_LIMIT}). Resets at 00:00 UTC.`,
        429
      );
    }
    if (doc.totalTokens >= env.AI_DAILY_ORG_TOKEN_LIMIT) {
      throw new ApiHttpError(
        `Daily organization AI token quota exhausted (${doc.totalTokens}/${env.AI_DAILY_ORG_TOKEN_LIMIT}). Resets at 00:00 UTC.`,
        429
      );
    }
  }
}

async function incrementOrgQuotaUsage(params: {
  organizationId: string;
  provider: string;
  tokens: number;
  failed?: boolean;
}) {
  const dateKey = todayDateKey();
  const reqInc = params.failed ? 0 : 1;
  const tokInc = Math.max(0, params.tokens);
  const failInc = params.failed ? 1 : 0;

  await AIQuotaUsage.findOneAndUpdate(
    { organizationId: params.organizationId, dateKey },
    {
      $inc: {
        totalRequests: reqInc,
        totalTokens: tokInc,
        [`byProvider.${params.provider}.requests`]: reqInc,
        [`byProvider.${params.provider}.tokens`]: tokInc,
        [`byProvider.${params.provider}.failures`]: failInc,
      },
    },
    { upsert: true, returnDocument: "after" }
  );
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
      detail: params.detail?.slice(0, 380),
    });
  } catch {
    // Audit logging never crashes main request path
  }
}

export async function getOrgQuotaSnapshot(
  organizationId: string
): Promise<AiQuotaSnapshot> {
  await connectDB();
  const dateKey = todayDateKey();
  const doc = await AIQuotaUsage.findOne({ organizationId, dateKey }).lean();

  const totalRequests = doc?.totalRequests || 0;
  const totalTokens = doc?.totalTokens || 0;

  const providers: AiProviderHealth[] = getOrderedProviders().map((p) => {
    const state = getCircuit(p);
    const open = isCircuitOpen(p);
    return {
      provider: p,
      configured: isProviderConfigured(p),
      circuitState: open ? "OPEN" : "CLOSED",
      consecutiveFailures: state.consecutiveFailures,
      ...(open ? { openUntil: new Date(state.openUntilMs).toISOString() } : {}),
      ...(state.lastError ? { lastError: state.lastError } : {}),
    };
  });

  return {
    dateKey,
    totalRequests,
    totalTokens,
    requestLimit: env.AI_DAILY_ORG_REQUEST_LIMIT,
    tokenLimit: env.AI_DAILY_ORG_TOKEN_LIMIT,
    remainingRequests: Math.max(0, env.AI_DAILY_ORG_REQUEST_LIMIT - totalRequests),
    remainingTokens: Math.max(0, env.AI_DAILY_ORG_TOKEN_LIMIT - totalTokens),
    byProvider: (doc?.byProvider as Record<string, { requests: number; tokens: number; failures: number }>) || {},
    providers,
    imageProvider: env.AI_IMAGE_PROVIDER,
    ttsProvider: env.AI_TTS_PROVIDER,
    youtubeConfigured: env.YOUTUBE_API_KEY.length > 0,
  };
}

// ---------------------------------------------------------------------------
// Unified Multi-Provider AI Router Methods
// ---------------------------------------------------------------------------
export const aiRouter = {
  hasAnyLlmConfigured(): boolean {
    return getOrderedProviders().some((p) => isProviderConfigured(p));
  },

  async generateText(
    ctx: AiInvocationContext,
    options: GenerateTextOptions,
    internal?: { jsonMode?: boolean; responseSchema?: Record<string, unknown> }
  ): Promise<AiCallResult<string>> {
    await connectDB();

    const safeSystem = clampAiInput(options.systemPrompt, 4000);
    const safePrompt = clampAiInput(options.prompt, 18000);
    const ordered = getOrderedProviders(options.preferredProviders);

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

    // Fail closed if organization exhausted daily quota
    try {
      await assertOrgQuotaAvailable(ctx.organizationId);
    } catch (quotaErr) {
      await recordAiAuditLog({
        ctx,
        action: "AI_QUOTA_BLOCKED",
        provider: "quota",
        model: "",
        success: false,
        detail: quotaErr instanceof Error ? quotaErr.message : "Quota exhausted",
      });
      throw quotaErr;
    }

    const errors: string[] = [];

    for (const provider of ordered) {
      if (!isProviderConfigured(provider)) {
        errors.push(`${provider}: not configured`);
        continue;
      }
      if (isCircuitOpen(provider)) {
        const last = getCircuit(provider).lastError;
        errors.push(
          last
            ? `${provider}: circuit open (${last.slice(0, 120)})`
            : `${provider}: circuit open`
        );
        continue;
      }

      const maxAttempts = 2; // 1 initial attempt + 1 exponential backoff retry on 429/5xx
      for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
        const start = Date.now();
        try {
          const out = await withConcurrencySlot(provider, () =>
            callLlmProviderText(provider, {
              systemPrompt: safeSystem,
              prompt: safePrompt,
              temperature: options.temperature,
              maxTokens: options.maxTokens,
              jsonMode: internal?.jsonMode,
              responseSchema: internal?.responseSchema,
            })
          );

          recordProviderSuccess(provider);
          const latencyMs = Date.now() - start;

          await incrementOrgQuotaUsage({
            organizationId: ctx.organizationId,
            provider,
            tokens: out.usage.totalTokens,
          });

          const ttlSec = options.cacheTtlSeconds ?? 6 * 3600;
          if (!options.skipCache && ttlSec > 0) {
            await AICache.findOneAndUpdate(
              { cacheKey },
              {
                cacheKey,
                task: ctx.task,
                provider,
                model: out.model,
                payload: out.text,
                expiresAt: new Date(Date.now() + ttlSec * 1000),
              },
              { upsert: true }
            ).catch(() => {});
          }

          return {
            data: out.text,
            provider,
            model: out.model,
            usage: out.usage,
            latencyMs,
            cached: false,
          };
        } catch (err) {
          const pe =
            err instanceof AiProviderError
              ? err
              : new AiProviderError(
                  err instanceof Error ? err.message : "Unknown AI error",
                  { provider, status: 500, retryable: false }
                );

          errors.push(`${provider}: ${pe.message}`);

          if (pe.billingOrQuotaBlocked || !pe.retryable || attempt === maxAttempts - 1) {
            recordProviderFailure(provider, pe.billingOrQuotaBlocked, pe.message);
            await incrementOrgQuotaUsage({
              organizationId: ctx.organizationId,
              provider,
              tokens: 0,
              failed: true,
            }).catch(() => {});
            break; // fall back to next provider
          }

          const backoffMs = 500 * Math.pow(2, attempt) + Math.floor(Math.random() * 250);
          await sleep(backoffMs);
        }
      }
    }

    throw new ApiHttpError(
      `All configured free-tier AI providers failed or skipped (${errors.join(" | ")})`,
      503
    );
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

      // Zod repair retry (once)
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

      // Raw JSON parse failed on first attempt -> attempt single repair retry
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
    if (!env.GEMINI_API_KEY) return null;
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

    if (isCircuitOpen("gemini")) return null;

    try {
      await assertOrgQuotaAvailable(ctx.organizationId);
      const res = await withConcurrencySlot("gemini", () =>
        callGeminiEmbed(clean)
      );
      recordProviderSuccess("gemini");
      await incrementOrgQuotaUsage({
        organizationId: ctx.organizationId,
        provider: "gemini",
        tokens: Math.ceil(clean.length / 4),
      });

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

      return {
        vector: res.vector,
        provider: "gemini",
        model: res.model,
        cached: false,
      };
    } catch {
      return null;
    }
  },

  async image(params: {
    prompt: string;
    label: string;
    organizationSlug: string;
  }): Promise<GeneratedDiagramAsset | null> {
    return generateEducationalDiagram(params);
  },

  async tts(params: {
    text: string;
    voice?: string;
  }): Promise<SynthesizedSpeechResult> {
    return synthesizeFreeTierSpeech(params);
  },

  async stt(params: {
    audioBuffer: Buffer;
    mimeType: string;
    fileName: string;
  }) {
    return transcribeAudioFreeTier(params);
  },

  getDefaultModel(provider: LlmProviderName): string {
    return FREE_PROVIDER_DEFAULT_MODELS[provider];
  },
};
