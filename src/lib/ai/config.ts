import { env } from "@/config/env";
import type {
  AiGatewayProviderName,
  LlmProviderName,
  ProviderRateLimitConfig,
} from "@/lib/ai/types";

export const ALL_GATEWAY_PROVIDERS: readonly AiGatewayProviderName[] = [
  "gemini",
  "groq",
  "openrouter",
  "pollinations",
  "edge_tts",
  "youtube",
  "huggingface",
  "heygen",
];

export const FREE_PROVIDER_DEFAULT_MODELS: Record<LlmProviderName, string> = {
  gemini: env.GEMINI_MODEL || "gemini-3.5-flash-lite",
  groq: env.GROQ_MODEL || "openai/gpt-oss-120b",
  openrouter:
    env.OPENROUTER_MODEL && env.OPENROUTER_MODEL.endsWith(":free")
      ? env.OPENROUTER_MODEL
      : "nvidia/nemotron-3.5-lightning:free",
};

/**
 * Conservative free-tier rate-limit defaults per quota bucket.
 * All fields can be overridden per provider via AI_<PROVIDER>_RPM/TPM/RPD/CONCURRENCY
 * or AI_PROVIDER_LIMITS_JSON without changing code.
 */
export const DEFAULT_PROVIDER_RATE_LIMITS: Record<
  AiGatewayProviderName,
  ProviderRateLimitConfig
> = {
  // Google AI Studio free tier: ~15 RPM, 250k TPM, 1,000 RPD across flash-lite
  gemini: {
    rpm: 15,
    tpm: 250_000,
    rpd: 1_000,
    concurrency: 2,
    cooldownMs: 45_000,
    failureThreshold: 4,
  },
  // Groq free tier: ~30 RPM, 6,000-12,000 TPM per model (6,000 conservative bucket default)
  groq: {
    rpm: 30,
    tpm: 6_000,
    rpd: 14_400,
    concurrency: 2,
    cooldownMs: 45_000,
    failureThreshold: 4,
  },
  // OpenRouter :free tier: ~20 RPM, 200 RPD
  openrouter: {
    rpm: 20,
    tpm: 120_000,
    rpd: 200,
    concurrency: 2,
    cooldownMs: 45_000,
    failureThreshold: 4,
  },
  // Keyless Pollinations image generation: conservative 12 RPM, concurrency 1
  pollinations: {
    rpm: 12,
    tpm: 0,
    rpd: 500,
    concurrency: 1,
    cooldownMs: 30_000,
    failureThreshold: 3,
  },
  // Keyless Edge TTS WebSocket synthesis: 20 RPM, concurrency 2
  edge_tts: {
    rpm: 20,
    tpm: 0,
    rpd: 2_000,
    concurrency: 2,
    cooldownMs: 30_000,
    failureThreshold: 3,
  },
  // YouTube Data API v3 free tier: 10,000 quota units/day (search.list costs 100 units)
  youtube: {
    rpm: 60,
    tpm: 0,
    rpd: 10_000,
    concurrency: 2,
    cooldownMs: 60_000,
    failureThreshold: 4,
  },
  // Hugging Face free Inference credits: ~12 calls/hour -> 288/day, concurrency 1
  huggingface: {
    rpm: 10,
    tpm: 0,
    rpd: 288,
    concurrency: 1,
    cooldownMs: 60_000,
    failureThreshold: 3,
  },
  // HeyGen free trial voice tier: tight RPM/daily cap
  heygen: {
    rpm: 6,
    tpm: 0,
    rpd: 60,
    concurrency: 1,
    cooldownMs: 60_000,
    failureThreshold: 3,
  },
};

export interface ProviderKeyConfigEntry {
  keyIndex: number;
  secret: string;
  bucketId: string;
}

export function parseKeyListRaw(pluralRaw?: string, singularRaw?: string): string[] {
  const source = pluralRaw?.trim() ? pluralRaw : singularRaw || "";
  const seen = new Set<string>();
  const out: string[] = [];
  for (const piece of source.split(/[\r\n,]+/)) {
    const trimmed = piece.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
  }
  return out;
}

/**
 * Resolves quota-bucket assignments for an array of N keys from either:
 * - Comma list aligned to index: e.g. "projA,projA,projB"
 * - JSON map index -> bucket: e.g. '{"0":"projA","1":"projA","2":"projB"}'
 * Any key index without an explicit group gets its own isolated bucket (`bucket-${i}`).
 */
export function resolveKeyGroupBuckets(
  keyCount: number,
  groupRaw?: string
): string[] {
  if (keyCount <= 0) return [];
  const trimmed = groupRaw?.trim() || "";
  if (!trimmed) {
    return Array.from({ length: keyCount }, (_, i) => `bucket-${i}`);
  }

  if (trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed) as Record<string, unknown>;
      return Array.from({ length: keyCount }, (_, i) => {
        const val = parsed[String(i)];
        const s = typeof val === "string" ? val.trim() : "";
        return s || `bucket-${i}`;
      });
    } catch {
      // Fallback to comma parser cleanly
    }
  }

  const parts = trimmed.split(",").map((s) => s.trim());
  return Array.from({ length: keyCount }, (_, i) => {
    const g = parts[i];
    return g && g.length > 0 ? g : `bucket-${i}`;
  });
}

export function loadProviderKeysFromEnv(
  provider: AiGatewayProviderName
): ProviderKeyConfigEntry[] {
  let keys: string[] = [];
  let groupRaw: string | undefined;

  switch (provider) {
    case "gemini":
      keys = env.GEMINI_API_KEYS;
      groupRaw = process.env.GEMINI_KEY_GROUPS;
      break;
    case "groq":
      keys = env.GROQ_API_KEYS;
      groupRaw = process.env.GROQ_KEY_GROUPS;
      break;
    case "openrouter":
      keys = env.OPENROUTER_API_KEYS;
      groupRaw = process.env.OPENROUTER_KEY_GROUPS;
      break;
    case "youtube":
      keys = env.YOUTUBE_API_KEYS;
      groupRaw = process.env.YOUTUBE_KEY_GROUPS;
      break;
    case "huggingface":
      keys = env.HF_TOKENS;
      groupRaw = process.env.HF_KEY_GROUPS || process.env.HF_TOKEN_GROUPS;
      break;
    case "heygen":
      keys = env.HEYGEN_API_KEYS;
      groupRaw = process.env.HEYGEN_KEY_GROUPS;
      break;
    case "pollinations":
    case "edge_tts":
      // Keyless providers still participate under a single virtual keyless slot
      return [{ keyIndex: 0, secret: "", bucketId: `${provider}-public` }];
  }

  const buckets = resolveKeyGroupBuckets(keys.length, groupRaw);
  return keys.map((secret, idx) => ({
    keyIndex: idx,
    secret,
    bucketId: buckets[idx] || `bucket-${idx}`,
  }));
}

function readNumEnv(name: string): number | undefined {
  const raw = process.env[name];
  if (!raw || raw.trim() === "") return undefined;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : undefined;
}

export function loadProviderRateLimitsFromEnv(
  provider: AiGatewayProviderName
): ProviderRateLimitConfig {
  const base = { ...DEFAULT_PROVIDER_RATE_LIMITS[provider] };
  const jsonRaw = process.env.AI_PROVIDER_LIMITS_JSON?.trim();
  if (jsonRaw?.startsWith("{")) {
    try {
      const parsed = JSON.parse(jsonRaw) as Record<
        string,
        Partial<ProviderRateLimitConfig>
      >;
      const ov = parsed[provider];
      if (ov && typeof ov === "object") {
        if (typeof ov.rpm === "number" && ov.rpm > 0) base.rpm = ov.rpm;
        if (typeof ov.tpm === "number" && ov.tpm >= 0) base.tpm = ov.tpm;
        if (typeof ov.rpd === "number" && ov.rpd > 0) base.rpd = ov.rpd;
        if (typeof ov.concurrency === "number" && ov.concurrency > 0) {
          base.concurrency = ov.concurrency;
        }
        if (typeof ov.cooldownMs === "number" && ov.cooldownMs >= 1000) {
          base.cooldownMs = ov.cooldownMs;
        }
        if (typeof ov.failureThreshold === "number" && ov.failureThreshold >= 1) {
          base.failureThreshold = ov.failureThreshold;
        }
      }
    } catch {
      // Ignore invalid JSON override safely
    }
  }

  const prefix = `AI_${provider.toUpperCase()}`;
  const rpm = readNumEnv(`${prefix}_RPM`);
  const tpm = readNumEnv(`${prefix}_TPM`);
  const rpd = readNumEnv(`${prefix}_RPD`);
  const concurrency = readNumEnv(`${prefix}_CONCURRENCY`);
  const cooldownMs = readNumEnv(`${prefix}_COOLDOWN_MS`);

  if (rpm && rpm > 0) base.rpm = rpm;
  if (tpm !== undefined) base.tpm = tpm;
  if (rpd && rpd > 0) base.rpd = rpd;
  if (concurrency && concurrency > 0) base.concurrency = concurrency;
  if (cooldownMs && cooldownMs >= 1000) base.cooldownMs = cooldownMs;

  return base;
}

/**
 * Redacts all API keys, bearer tokens, and URL `?key=` parameters from logs and errors.
 */
export function redactSecrets(input: string, knownSecrets: readonly string[] = []): string {
  let out = input || "";
  for (const s of knownSecrets) {
    const trimmed = s.trim();
    if (trimmed.length >= 4) {
      out = out.split(trimmed).join("[REDACTED]");
    }
  }
  out = out
    .replace(/(key=)[^&\s"']+/gi, "$1[REDACTED]")
    .replace(/(Bearer\s+)[A-Za-z0-9._-]+/gi, "$1[REDACTED]")
    .replace(/(X-Api-Key:\s*)[^\s"']+/gi, "$1[REDACTED]")
    .replace(/\b(AIza[0-9A-Za-z_-]{12,}|gsk_[0-9A-Za-z_-]{10,}|sk-or-[0-9A-Za-z_-]{10,}|hf_[0-9A-Za-z_-]{10,})\b/g, "[REDACTED]");
  return out;
}
