import { env } from "@/config/env";
import { AiProviderError, type AiTokenUsage, type LlmProviderName } from "@/lib/ai/types";

export const FREE_PROVIDER_DEFAULT_MODELS: Record<LlmProviderName, string> = {
  gemini: env.GEMINI_MODEL || "gemini-3.5-flash-lite",
  groq: env.GROQ_MODEL || "openai/gpt-oss-120b",
  openrouter:
    env.OPENROUTER_MODEL && env.OPENROUTER_MODEL.endsWith(":free")
      ? env.OPENROUTER_MODEL
      : "nvidia/nemotron-3.5-lightning:free",
};

const GEMINI_FALLBACK_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3.1-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-flash-latest",
  "gemma-4-31b-it",
];

const GROQ_FALLBACK_MODELS = [
  "openai/gpt-oss-120b",
  "qwen/qwen3.8-27b",
  "openai/gpt-oss-20b",
  "allam-2-7b",
];

const OPENROUTER_FREE_FALLBACK_MODELS = [
  "nvidia/nemotron-3.5-lightning:free",
  "nvidia/nemotron-3-ultra-550b-a55b:free",
  "z-ai/glm-5.3:free",
  "nvidia/nemotron-3.5-super-vl:free",
  "google/gemma-4-31b-it:free",
  "google/gemma-4-26b-a4b-it:free",
  "meta/muse-ember-1.1:free",
];

const discoveredModelCache = new Map<
  LlmProviderName,
  { models: string[]; expiresAt: number }
>();

let geminiEmbedUnsupportedUntilMs = 0;

function dedupeStrings(items: Array<string | undefined>): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of items) {
    const trimmed = item?.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
  }
  return out;
}

export function isProviderConfigured(provider: LlmProviderName): boolean {
  if (provider === "gemini") return env.GEMINI_API_KEY.length > 0;
  if (provider === "groq") return env.GROQ_API_KEY.length > 0;
  if (provider === "openrouter") return env.OPENROUTER_API_KEY.length > 0;
  return false;
}

function classifyHttpError(provider: string, status: number, bodyText: string): AiProviderError {
  const lower = bodyText.toLowerCase();
  const billingOrQuota =
    status === 402 ||
    lower.includes("billing") ||
    lower.includes("credit card") ||
    lower.includes("payment") ||
    lower.includes("insufficient_quota");
  const retryable = status === 429 || status >= 500;
  const snippet = bodyText.replace(/\s+/g, " ").slice(0, 220);

  return new AiProviderError(
    `${provider} returned HTTP ${status}: ${snippet || "upstream error"}`,
    {
      provider,
      status,
      retryable,
      billingOrQuotaBlocked: billingOrQuota,
    }
  );
}

/** Dynamically discovers active free models from the provider's /models endpoint if hardcoded slugs change. */
async function discoverLiveProviderModels(provider: LlmProviderName): Promise<string[]> {
  const cached = discoveredModelCache.get(provider);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.models;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  let found: string[] = [];

  try {
    if (provider === "gemini" && env.GEMINI_API_KEY) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(
          env.GEMINI_API_KEY
        )}`,
        { signal: controller.signal }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          models?: Array<{ name?: string; supportedGenerationMethods?: string[] }>;
        };
        found = (data.models || [])
          .filter(
            (m) =>
              m.name &&
              m.supportedGenerationMethods?.includes("generateContent") &&
              !m.name.includes("-tts") &&
              !m.name.includes("-image") &&
              !m.name.includes("nano-banana") &&
              !m.name.includes("transcribe") &&
              !m.name.includes("-pro")
          )
          .map((m) => m.name!.replace(/^models\//, ""))
          .sort((a, b) => {
            const rank = (s: string) =>
              s.includes("flash-lite") ? 0 : s.includes("flash") ? 1 : 2;
            return rank(a) - rank(b);
          })
          .slice(0, 8);
      }
    } else if (provider === "groq" && env.GROQ_API_KEY) {
      const res = await fetch("https://api.groq.com/openai/v1/models", {
        headers: { Authorization: `Bearer ${env.GROQ_API_KEY}` },
        signal: controller.signal,
      });
      if (res.ok) {
        const data = (await res.json()) as {
          data?: Array<{ id?: string; active?: boolean }>;
        };
        found = (data.data || [])
          .filter(
            (m) =>
              m.id &&
              m.active !== false &&
              !m.id.includes("whisper") &&
              !m.id.includes("guard") &&
              !m.id.includes("orpheus")
          )
          .map((m) => m.id!)
          .slice(0, 8);
      }
    } else if (provider === "openrouter" && env.OPENROUTER_API_KEY) {
      const res = await fetch("https://openrouter.ai/api/v1/models", {
        headers: { Authorization: `Bearer ${env.OPENROUTER_API_KEY}` },
        signal: controller.signal,
      });
      if (res.ok) {
        const data = (await res.json()) as {
          data?: Array<{ id?: string }>;
        };
        found = (data.data || [])
          .filter((m) => m.id && m.id.endsWith(":free"))
          .map((m) => m.id!)
          .slice(0, 12);
      }
    }
  } catch {
    // Discovery failure is non-fatal
  } finally {
    clearTimeout(timeout);
  }

  if (found.length > 0) {
    discoveredModelCache.set(provider, {
      models: found,
      expiresAt: Date.now() + 6 * 60 * 60 * 1000,
    });
  }
  return found;
}

function shouldTryNextModel(
  provider: LlmProviderName,
  err: AiProviderError
): boolean {
  if (err.billingOrQuotaBlocked || err.status === 401 || err.status === 403) {
    return false;
  }
  // Gemini & Groq enforce RPM/RPD per API key; retrying 429 on another model wastes quota on the same key.
  if (err.status === 429 && provider !== "openrouter") {
    return false;
  }
  return (
    err.status === 404 ||
    err.status === 400 ||
    err.status === 429 ||
    err.status === 502 ||
    err.status === 503
  );
}

async function callSingleGeminiModel(
  model: string,
  params: {
    systemPrompt: string;
    prompt: string;
    temperature?: number;
    maxTokens?: number;
    jsonMode?: boolean;
    responseSchema?: Record<string, unknown>;
  }
): Promise<{ text: string; model: string; usage: AiTokenUsage }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 35000);

  try {
    // Gemini 3.x models share output token budget with reasoning; ensure enough room for JSON output.
    const scaledMaxTokens = Math.max(2200, (params.maxTokens ?? 2400) * 2);
    const generationConfig: Record<string, unknown> = {
      temperature: params.temperature ?? 0.3,
      maxOutputTokens: Math.min(8192, scaledMaxTokens),
    };
    if (params.jsonMode && !model.startsWith("gemma-")) {
      generationConfig.responseMimeType = "application/json";
      if (params.responseSchema) {
        generationConfig.responseSchema = params.responseSchema;
      }
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: params.systemPrompt }] },
          contents: [{ role: "user", parts: [{ text: params.prompt }] }],
          generationConfig,
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw classifyHttpError("gemini", res.status, errText);
    }

    const json = (await res.json()) as {
      candidates?: Array<{
        finishReason?: string;
        content?: { parts?: Array<{ text?: string; thought?: boolean }> };
      }>;
      usageMetadata?: {
        promptTokenCount?: number;
        candidatesTokenCount?: number;
        totalTokenCount?: number;
      };
    };

    const parts = json.candidates?.[0]?.content?.parts || [];
    const text = parts
      .filter((p) => !p.thought && typeof p.text === "string")
      .map((p) => p.text || "")
      .join("")
      .trim();

    if (!text) {
      throw new AiProviderError(
        `Gemini (${model}) returned empty response (${
          json.candidates?.[0]?.finishReason || "empty"
        })`,
        {
          provider: "gemini",
          status: 502,
          retryable: true,
        }
      );
    }

    const promptTokens = json.usageMetadata?.promptTokenCount || 0;
    const completionTokens = json.usageMetadata?.candidatesTokenCount || 0;
    return {
      text,
      model,
      usage: {
        promptTokens,
        completionTokens,
        totalTokens:
          json.usageMetadata?.totalTokenCount || promptTokens + completionTokens,
      },
    };
  } catch (err) {
    if (err instanceof AiProviderError) throw err;
    const isAbort = err instanceof Error && err.name === "AbortError";
    throw new AiProviderError(
      isAbort
        ? `gemini (${model}) request timed out`
        : err instanceof Error
          ? err.message
          : "gemini error",
      {
        provider: "gemini",
        status: isAbort ? 504 : 502,
        retryable: true,
      }
    );
  } finally {
    clearTimeout(timeout);
  }
}

async function callSingleOpenAiCompatibleModel(
  provider: "groq" | "openrouter",
  model: string,
  params: {
    systemPrompt: string;
    prompt: string;
    temperature?: number;
    maxTokens?: number;
    jsonMode?: boolean;
  },
  useResponseFormat: boolean
): Promise<{ text: string; model: string; usage: AiTokenUsage }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 35000);

  const isGroq = provider === "groq";
  const endpoint = isGroq
    ? "https://api.groq.com/openai/v1/chat/completions"
    : "https://openrouter.ai/api/v1/chat/completions";
  const apiKey = isGroq ? env.GROQ_API_KEY : env.OPENROUTER_API_KEY;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  };
  if (!isGroq) {
    headers["HTTP-Referer"] = env.APP_URL;
    headers["X-Title"] = "EduPulse LMS";
  }

  const bodyPayload: Record<string, unknown> = {
    model,
    messages: [
      { role: "system", content: params.systemPrompt },
      { role: "user", content: params.prompt },
    ],
    temperature: params.temperature ?? 0.3,
    max_tokens: params.maxTokens ?? (isGroq ? 2600 : 2400),
  };
  if (params.jsonMode && useResponseFormat) {
    bodyPayload.response_format = { type: "json_object" };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify(bodyPayload),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw classifyHttpError(provider, res.status, errText);
    }

    const json = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      usage?: {
        prompt_tokens?: number;
        completion_tokens?: number;
        total_tokens?: number;
      };
    };

    const text = json.choices?.[0]?.message?.content?.trim() || "";
    if (!text) {
      throw new AiProviderError(`${provider} (${model}) returned empty response`, {
        provider,
        status: 502,
        retryable: true,
      });
    }

    return {
      text,
      model,
      usage: {
        promptTokens: json.usage?.prompt_tokens || 0,
        completionTokens: json.usage?.completion_tokens || 0,
        totalTokens: json.usage?.total_tokens || 0,
      },
    };
  } catch (err) {
    if (err instanceof AiProviderError) throw err;
    const isAbort = err instanceof Error && err.name === "AbortError";
    throw new AiProviderError(
      isAbort
        ? `${provider} (${model}) request timed out`
        : err instanceof Error
          ? err.message
          : `${provider} error`,
      {
        provider,
        status: isAbort ? 504 : 502,
        retryable: true,
      }
    );
  } finally {
    clearTimeout(timeout);
  }
}

export async function callLlmProviderText(
  provider: LlmProviderName,
  params: {
    systemPrompt: string;
    prompt: string;
    temperature?: number;
    maxTokens?: number;
    jsonMode?: boolean;
    responseSchema?: Record<string, unknown>;
  }
): Promise<{ text: string; model: string; usage: AiTokenUsage }> {
  if (!isProviderConfigured(provider)) {
    throw new AiProviderError(`${provider} API key not configured`, {
      provider,
      status: 503,
    });
  }

  let baseCandidates: string[] = [];
  if (provider === "gemini") {
    baseCandidates = dedupeStrings([env.GEMINI_MODEL, ...GEMINI_FALLBACK_MODELS]);
  } else if (provider === "groq") {
    baseCandidates = dedupeStrings([env.GROQ_MODEL, ...GROQ_FALLBACK_MODELS]);
  } else {
    const customOr =
      env.OPENROUTER_MODEL && env.OPENROUTER_MODEL.endsWith(":free")
        ? env.OPENROUTER_MODEL
        : undefined;
    baseCandidates = dedupeStrings([
      customOr,
      ...OPENROUTER_FREE_FALLBACK_MODELS,
    ]).filter((m) => m.endsWith(":free"));
  }

  let lastErr: AiProviderError | null = null;
  let shouldDiscoverOn404 = false;

  for (const model of baseCandidates.slice(0, 3)) {
    try {
      if (provider === "gemini") {
        return await callSingleGeminiModel(model, params);
      }

      try {
        // Prefer JSON mode when requested; OpenRouter some `:free` routes reject response_format with 400
        return await callSingleOpenAiCompatibleModel(
          provider,
          model,
          params,
          provider === "groq"
        );
      } catch (err) {
        if (err instanceof AiProviderError && err.status === 400 && params.jsonMode) {
          return await callSingleOpenAiCompatibleModel(provider, model, params, false);
        }
        throw err;
      }
    } catch (err) {
      const pe =
        err instanceof AiProviderError
          ? err
          : new AiProviderError(
              err instanceof Error ? err.message : `${provider} error`,
              { provider, status: 502, retryable: true }
            );
      lastErr = pe;
      if (pe.status === 404) {
        shouldDiscoverOn404 = true;
      }
      if (!shouldTryNextModel(provider, pe)) {
        throw pe;
      }
    }
  }

  // Only query /models if a model slug returned 404 (retired), avoiding extra API calls on 429/auth errors
  if (shouldDiscoverOn404) {
    const discovered = (await discoverLiveProviderModels(provider)).filter(
      (m) => !baseCandidates.includes(m)
    );
    const dynamicSlice =
      provider === "openrouter"
        ? discovered.filter((m) => m.endsWith(":free")).slice(0, 2)
        : discovered.slice(0, 2);

    for (const model of dynamicSlice) {
      try {
        if (provider === "gemini") {
          return await callSingleGeminiModel(model, params);
        }
        return await callSingleOpenAiCompatibleModel(
          provider,
          model,
          params,
          provider === "groq"
        );
      } catch (err) {
        if (err instanceof AiProviderError) {
          lastErr = err;
        }
      }
    }
  }

  throw (
    lastErr ||
    new AiProviderError(`No active free-tier model responded for ${provider}`, {
      provider,
      status: 503,
      retryable: true,
    })
  );
}

/** Free-tier Gemini embedding adapter (returns numeric embedding vector or throws cleanly). */
export async function callGeminiEmbed(text: string): Promise<{
  vector: number[];
  model: string;
}> {
  if (!env.GEMINI_API_KEY) {
    throw new AiProviderError("GEMINI_API_KEY required for Gemini embeddings", {
      provider: "gemini",
      status: 503,
    });
  }

  if (geminiEmbedUnsupportedUntilMs > Date.now()) {
    throw new AiProviderError("Gemini embedding models unavailable on this key (cached)", {
      provider: "gemini",
      status: 404,
    });
  }

  const embedCandidates = ["text-embedding-004", "gemini-embedding-001"];

  for (const model of embedCandidates) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:embedContent?key=${encodeURIComponent(
          env.GEMINI_API_KEY
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            model: `models/${model}`,
            content: { parts: [{ text: text.slice(0, 4000) }] },
          }),
        }
      );

      if (!res.ok) {
        if (res.status === 404) continue;
        const errText = await res.text().catch(() => "");
        throw classifyHttpError("gemini", res.status, errText);
      }

      const json = (await res.json()) as { embedding?: { values?: number[] } };
      const values = json.embedding?.values;
      if (Array.isArray(values) && values.length > 0) {
        return { vector: values, model };
      }
    } finally {
      clearTimeout(timeout);
    }
  }

  // Remember 404s for 6 hours so AI Tutor & Notes don't fire repeated doomed embed requests
  geminiEmbedUnsupportedUntilMs = Date.now() + 6 * 60 * 60 * 1000;
  throw new AiProviderError("No Gemini embedding model available on this key", {
    provider: "gemini",
    status: 404,
  });
}

/** Free-tier STT via Groq Whisper Turbo or Gemini multimodal audio fallback. */
export async function transcribeAudioFreeTier(params: {
  audioBuffer: Buffer;
  mimeType: string;
  fileName: string;
}): Promise<{ text: string; provider: string; model: string }> {
  if (env.GROQ_API_KEY) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const form = new FormData();
      const blob = new Blob([new Uint8Array(params.audioBuffer)], {
        type: params.mimeType || "audio/webm",
      });
      form.append("file", blob, params.fileName || "audio.webm");
      form.append("model", "whisper-large-v3-turbo");

      const res = await fetch(
        "https://api.groq.com/openai/v1/audio/transcriptions",
        {
          method: "POST",
          headers: { Authorization: `Bearer ${env.GROQ_API_KEY}` },
          signal: controller.signal,
          body: form,
        }
      );
      if (res.ok) {
        const json = (await res.json()) as { text?: string };
        if (json.text?.trim()) {
          return {
            text: json.text.trim(),
            provider: "groq",
            model: "whisper-large-v3-turbo",
          };
        }
      }
    } finally {
      clearTimeout(timeout);
    }
  }

  if (env.GEMINI_API_KEY) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const model = FREE_PROVIDER_DEFAULT_MODELS.gemini;
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          env.GEMINI_API_KEY
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  { text: "Transcribe this student study question verbatim." },
                  {
                    inlineData: {
                      mimeType: params.mimeType || "audio/webm",
                      data: params.audioBuffer.toString("base64"),
                    },
                  },
                ],
              },
            ],
          }),
        }
      );
      if (res.ok) {
        const json = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return { text, provider: "gemini", model };
      }
    } finally {
      clearTimeout(timeout);
    }
  }

  throw new AiProviderError("No free STT provider (Groq/Gemini) is configured", {
    provider: "stt",
    status: 503,
  });
}
