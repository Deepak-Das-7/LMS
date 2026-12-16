import { env } from "@/config/env";
import { AiProviderError, type AiTokenUsage, type LlmProviderName } from "@/lib/ai/types";

export const FREE_PROVIDER_DEFAULT_MODELS: Record<LlmProviderName, string> = {
  gemini: "gemini-2.5-flash",
  groq: "llama-3.3-70b-versatile",
  openrouter: "meta-llama/llama-3.3-70b-instruct:free",
};

const OPENROUTER_FREE_FALLBACK_MODEL = "google/gemma-3-27b-it:free";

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
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 35000);

  try {
    if (provider === "gemini") {
      if (!env.GEMINI_API_KEY) {
        throw new AiProviderError("GEMINI_API_KEY not configured", {
          provider,
          status: 503,
        });
      }
      const model = FREE_PROVIDER_DEFAULT_MODELS.gemini;
      const generationConfig: Record<string, unknown> = {
        temperature: params.temperature ?? 0.3,
        maxOutputTokens: params.maxTokens ?? 2400,
      };
      if (params.jsonMode) {
        generationConfig.responseMimeType = "application/json";
        if (params.responseSchema) {
          generationConfig.responseSchema = params.responseSchema;
        }
      }

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          env.GEMINI_API_KEY
        )}`,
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
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        usageMetadata?: {
          promptTokenCount?: number;
          candidatesTokenCount?: number;
          totalTokenCount?: number;
        };
      };
      const text = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
      if (!text) {
        throw new AiProviderError("Gemini returned empty response", {
          provider,
          status: 502,
          retryable: true,
        });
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
    }

    if (provider === "groq") {
      if (!env.GROQ_API_KEY) {
        throw new AiProviderError("GROQ_API_KEY not configured", {
          provider,
          status: 503,
        });
      }
      const model = FREE_PROVIDER_DEFAULT_MODELS.groq;
      const bodyPayload: Record<string, unknown> = {
        model,
        messages: [
          { role: "system", content: params.systemPrompt },
          { role: "user", content: params.prompt },
        ],
        temperature: params.temperature ?? 0.3,
        max_tokens: params.maxTokens ?? 2400,
      };
      if (params.jsonMode) {
        bodyPayload.response_format = { type: "json_object" };
      }

      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.GROQ_API_KEY}`,
        },
        signal: controller.signal,
        body: JSON.stringify(bodyPayload),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw classifyHttpError("groq", res.status, errText);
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
        throw new AiProviderError("Groq returned empty response", {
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
    }

    // OpenRouter strictly pinned to `:free` zero-billing models
    if (!env.OPENROUTER_API_KEY) {
      throw new AiProviderError("OPENROUTER_API_KEY not configured", {
        provider: "openrouter",
        status: 503,
      });
    }

    const candidates = [
      FREE_PROVIDER_DEFAULT_MODELS.openrouter,
      OPENROUTER_FREE_FALLBACK_MODEL,
    ].filter((m) => m.endsWith(":free"));

    const model = candidates[0];
    const bodyPayload: Record<string, unknown> = {
      model,
      messages: [
        { role: "system", content: params.systemPrompt },
        { role: "user", content: params.prompt },
      ],
      temperature: params.temperature ?? 0.3,
      max_tokens: params.maxTokens ?? 2200,
    };
    if (params.jsonMode) {
      bodyPayload.response_format = { type: "json_object" };
    }

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
        "HTTP-Referer": env.APP_URL,
        "X-Title": "EduPulse LMS",
      },
      signal: controller.signal,
      body: JSON.stringify(bodyPayload),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw classifyHttpError("openrouter", res.status, errText);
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
      throw new AiProviderError("OpenRouter returned empty response", {
        provider: "openrouter",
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
        ? `${provider} request timed out`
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

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  const model = "text-embedding-004";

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
      const errText = await res.text().catch(() => "");
      throw classifyHttpError("gemini", res.status, errText);
    }

    const json = (await res.json()) as { embedding?: { values?: number[] } };
    const values = json.embedding?.values;
    if (!Array.isArray(values) || values.length === 0) {
      throw new AiProviderError("Gemini embedding vector missing", {
        provider: "gemini",
        status: 502,
        retryable: true,
      });
    }

    return { vector: values, model };
  } finally {
    clearTimeout(timeout);
  }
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
