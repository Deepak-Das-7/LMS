import crypto from "node:crypto";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { env } from "@/config/env";
import { clampAiInput } from "@/lib/ai/guardrails";
import {
  ALL_GATEWAY_PROVIDERS,
  FREE_PROVIDER_DEFAULT_MODELS,
  loadProviderKeysFromEnv,
  loadProviderRateLimitsFromEnv,
  redactSecrets,
  type ProviderKeyConfigEntry,
} from "@/lib/ai/config";
import {
  buildOrgQuotaError,
  mongoOrgBudgetStore,
  type OrgBudgetStore,
} from "@/lib/ai/budget";
import {
  AiGatewayTimeoutError,
  AiProviderError,
  type AiCapability,
  type AiEmbedResult,
  type AiGatewayMetric,
  type AiGatewayProviderName,
  type AiInvocationContext,
  type AiProviderHealth,
  type AiTokenUsage,
  type LlmProviderName,
  type ProviderKeyHealth,
  type ProviderRateLimitConfig,
  type QuotaBucketHealth,
} from "@/lib/ai/types";

export interface GatewayClock {
  now(): number;
  sleep(ms: number, signal?: AbortSignal): Promise<void>;
  setTimer?(fn: () => void, ms: number): ReturnType<typeof setTimeout>;
  clearTimer?(id: ReturnType<typeof setTimeout>): void;
}

export interface GatewayVideoItem {
  title: string;
  description: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  thumbnail: string;
  duration?: string;
}

export interface GatewayWebGroundingItem {
  title: string;
  url: string;
  snippet: string;
  provider: "gemini-grounding";
}

export interface GatewayImageResult {
  url?: string;
  buffer: Buffer;
  mimeType: "image/png" | "image/jpeg" | "image/webp";
  provider: "pollinations" | "huggingface";
  model: string;
  watermarked: boolean;
}

export interface GatewayTtsResult {
  buffer: Buffer;
  mimeType: string;
  provider: "edge_tts" | "heygen";
  experimental: boolean;
}

export interface GatewaySttResult {
  text: string;
  provider: "groq" | "gemini";
  model: string;
}

export interface ProviderAdapterSpec {
  name: AiGatewayProviderName;
  capabilities: readonly AiCapability[];
  defaultLimits: ProviderRateLimitConfig;
  requiresKey: boolean;
}

export interface GatewayProviderTestConfig {
  keys?: ProviderKeyConfigEntry[];
  limits?: Partial<ProviderRateLimitConfig>;
}

export interface AiGatewayOptions {
  clock?: GatewayClock;
  fetchFn?: typeof fetch;
  randomFn?: () => number;
  orgBudgetStore?: OrgBudgetStore;
  globalConcurrencyCap?: number;
  requestTimeoutMs?: number;
  maxQueueWaitMs?: number;
  maxRetries?: number;
  retryBaseMs?: number;
  retryMaxMs?: number;
  llmProviderOrder?: LlmProviderName[];
  imageProviderOrder?: Array<"pollinations" | "huggingface">;
  ttsProviderOrder?: Array<"edge_tts" | "heygen">;
  orgRequestLimit?: number;
  orgTokenLimit?: number;
  providers?: Partial<Record<AiGatewayProviderName, GatewayProviderTestConfig>>;
  edgeTtsSynthesizer?: (params: {
    text: string;
    voice: string;
    signal: AbortSignal;
  }) => Promise<Buffer>;
  logFn?: (level: "info" | "warn", payload: AiGatewayMetric) => void;
}

interface InternalKeySlot {
  keyIndex: number;
  bucketId: string;
  secret: string;
  lastUsedAt: number;
  totalCalls: number;
  consecutiveFailures: number;
  openUntilMs: number;
  lastError?: string;
}

interface InternalQuotaBucket {
  bucketId: string;
  rpmTokens: number;
  lastRefillMs: number;
  tpmWindowStartMs: number;
  tpmUsed: number;
  rpdDateKey: string;
  rpdUsed: number;
  consecutiveFailures: number;
  openUntilMs: number;
  lastError?: string;
}

interface InternalProviderState {
  spec: ProviderAdapterSpec;
  limits: ProviderRateLimitConfig;
  keys: InternalKeySlot[];
  buckets: Map<string, InternalQuotaBucket>;
  activeConcurrency: number;
}

interface QueueWaiter {
  resolve: () => void;
  reject: (err: Error) => void;
  cleanup: () => void;
}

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

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const DEFAULT_EDGE_VOICE = "en-US-AriaNeural";

const ADAPTER_SPECS: Record<AiGatewayProviderName, ProviderAdapterSpec> = {
  gemini: {
    name: "gemini",
    capabilities: ["chat", "embed", "stt", "web_grounding"],
    defaultLimits: loadProviderRateLimitsFromEnv("gemini"),
    requiresKey: true,
  },
  groq: {
    name: "groq",
    capabilities: ["chat", "stt"],
    defaultLimits: loadProviderRateLimitsFromEnv("groq"),
    requiresKey: true,
  },
  openrouter: {
    name: "openrouter",
    capabilities: ["chat"],
    defaultLimits: loadProviderRateLimitsFromEnv("openrouter"),
    requiresKey: true,
  },
  pollinations: {
    name: "pollinations",
    capabilities: ["image"],
    defaultLimits: loadProviderRateLimitsFromEnv("pollinations"),
    requiresKey: false,
  },
  edge_tts: {
    name: "edge_tts",
    capabilities: ["tts"],
    defaultLimits: loadProviderRateLimitsFromEnv("edge_tts"),
    requiresKey: false,
  },
  youtube: {
    name: "youtube",
    capabilities: ["video_search"],
    defaultLimits: loadProviderRateLimitsFromEnv("youtube"),
    requiresKey: false, // Keyless oEmbed fallback supported when YOUTUBE_API_KEYS empty
  },
  huggingface: {
    name: "huggingface",
    capabilities: ["image"],
    defaultLimits: loadProviderRateLimitsFromEnv("huggingface"),
    requiresKey: true,
  },
  heygen: {
    name: "heygen",
    capabilities: ["tts"],
    defaultLimits: loadProviderRateLimitsFromEnv("heygen"),
    requiresKey: true,
  },
};

const defaultClock: GatewayClock = {
  now: () => Date.now(),
  setTimer: (fn, ms) => setTimeout(fn, ms),
  clearTimer: (id) => clearTimeout(id),
  sleep: (ms: number, signal?: AbortSignal) =>
    new Promise<void>((resolve, reject) => {
      if (signal?.aborted) {
        reject(new Error("Request aborted"));
        return;
      }
      const timer = setTimeout(() => {
        signal?.removeEventListener("abort", onAbort);
        resolve();
      }, Math.max(0, ms));
      const onAbort = () => {
        clearTimeout(timer);
        reject(new Error("Request aborted"));
      };
      signal?.addEventListener("abort", onAbort, { once: true });
    }),
};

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

function parseRetryAfterMs(headers: Headers | undefined, nowMs: number): number | undefined {
  if (!headers) return undefined;
  const raw = headers.get("retry-after")?.trim();
  if (!raw) return undefined;
  const secs = Number(raw);
  if (Number.isFinite(secs) && secs >= 0) {
    return Math.ceil(secs * 1000);
  }
  const dateMs = Date.parse(raw);
  if (Number.isFinite(dateMs)) {
    return Math.max(0, dateMs - nowMs);
  }
  return undefined;
}

function detectImageMime(buf: Buffer): "image/png" | "image/jpeg" | "image/webp" | null {
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return "image/png";
  }
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    buf.length >= 12 &&
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

function sanitizeForSpeech(text: string): string {
  return clampAiInput(
    text
      .replace(/[#*_`~>\[\]]/g, " ")
      .replace(/https?:\/\/\S+/g, " ")
      .replace(/\s+/g, " "),
    1400
  );
}

function todayKeyFromMs(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function combineSignals(
  parentSignal: AbortSignal | undefined,
  timeoutMs: number,
  clock: GatewayClock
): { signal: AbortSignal; cleanup: () => void; didTimeout: () => boolean } {
  const controller = new AbortController();
  let timedOut = false;

  const onParentAbort = () => controller.abort();
  if (parentSignal) {
    if (parentSignal.aborted) {
      controller.abort();
    } else {
      parentSignal.addEventListener("abort", onParentAbort, { once: true });
    }
  }

  const setTimerFn = clock.setTimer || ((fn: () => void, ms: number) => setTimeout(fn, ms));
  const clearTimerFn = clock.clearTimer || ((id: ReturnType<typeof setTimeout>) => clearTimeout(id));
  const timer = setTimerFn(() => {
    timedOut = true;
    controller.abort();
  }, Math.max(50, timeoutMs));

  return {
    signal: controller.signal,
    didTimeout: () => timedOut,
    cleanup: () => {
      clearTimerFn(timer);
      parentSignal?.removeEventListener("abort", onParentAbort);
    },
  };
}

export function createAiGateway(options: AiGatewayOptions = {}) {
  const clock = options.clock || defaultClock;
  const fetchFn = options.fetchFn || fetch;
  const randomFn = options.randomFn || Math.random;
  const orgBudgetStore = options.orgBudgetStore || mongoOrgBudgetStore;

  const globalConcurrencyCap = options.globalConcurrencyCap ?? env.AI_CONCURRENCY_CAP;
  const requestTimeoutMs = options.requestTimeoutMs ?? env.AI_REQUEST_TIMEOUT_MS;
  const maxQueueWaitMs = options.maxQueueWaitMs ?? env.AI_MAX_QUEUE_WAIT_MS;
  const maxRetries = options.maxRetries ?? env.AI_MAX_RETRIES;
  const retryBaseMs = options.retryBaseMs ?? env.AI_RETRY_BASE_MS;
  const retryMaxMs = options.retryMaxMs ?? env.AI_RETRY_MAX_MS;
  const orgRequestLimit = options.orgRequestLimit ?? env.AI_DAILY_ORG_REQUEST_LIMIT;
  const orgTokenLimit = options.orgTokenLimit ?? env.AI_DAILY_ORG_TOKEN_LIMIT;

  const providerStates = new Map<AiGatewayProviderName, InternalProviderState>();
  const discoveredModelCache = new Map<
    LlmProviderName,
    { models: string[]; expiresAt: number }
  >();
  let geminiEmbedUnsupportedUntilMs = 0;

  let activeGlobalConcurrency = 0;
  const waiterQueue: QueueWaiter[] = [];
  const recentMetrics: AiGatewayMetric[] = [];
  const allKnownSecrets: string[] = [];

  function initProviders() {
    const startNow = clock.now();
    const today = todayKeyFromMs(startNow);
    for (const pName of ALL_GATEWAY_PROVIDERS) {
      const spec = {
        ...ADAPTER_SPECS[pName],
        defaultLimits: loadProviderRateLimitsFromEnv(pName),
      };
      const override = options.providers?.[pName];
      const limits: ProviderRateLimitConfig = {
        ...spec.defaultLimits,
        ...(override?.limits || {}),
      };

      let keyConfigs: ProviderKeyConfigEntry[];
      if (override?.keys) {
        keyConfigs = override.keys;
      } else if (pName === "youtube" && env.YOUTUBE_API_KEYS.length === 0) {
        // Keyless fallback virtual slot
        keyConfigs = [{ keyIndex: 0, secret: "", bucketId: "youtube-oembed" }];
      } else {
        keyConfigs = loadProviderKeysFromEnv(pName);
      }

      const keys: InternalKeySlot[] = [];
      const buckets = new Map<string, InternalQuotaBucket>();

      for (const kc of keyConfigs) {
        if (kc.secret) allKnownSecrets.push(kc.secret);
        keys.push({
          keyIndex: kc.keyIndex,
          bucketId: kc.bucketId,
          secret: kc.secret,
          lastUsedAt: 0,
          totalCalls: 0,
          consecutiveFailures: 0,
          openUntilMs: 0,
        });
        if (!buckets.has(kc.bucketId)) {
          buckets.set(kc.bucketId, {
            bucketId: kc.bucketId,
            rpmTokens: Math.max(1, limits.rpm),
            lastRefillMs: startNow,
            tpmWindowStartMs: startNow,
            tpmUsed: 0,
            rpdDateKey: today,
            rpdUsed: 0,
            consecutiveFailures: 0,
            openUntilMs: 0,
          });
        }
      }

      providerStates.set(pName, {
        spec,
        limits,
        keys,
        buckets,
        activeConcurrency: 0,
      });
    }
  }

  initProviders();

  function safeErrorText(raw: string): string {
    return redactSecrets(raw, allKnownSecrets).slice(0, 260);
  }

  function emitMetric(metric: AiGatewayMetric) {
    const sanitized: AiGatewayMetric = {
      ...metric,
      error: metric.error ? safeErrorText(metric.error) : undefined,
    };
    recentMetrics.push(sanitized);
    if (recentMetrics.length > 100) {
      recentMetrics.shift();
    }
    if (options.logFn) {
      options.logFn(sanitized.outcome === "FAILED" ? "warn" : "info", sanitized);
      return;
    }
    if (process.env.NODE_ENV !== "test") {
      const logLine = JSON.stringify({ tag: "ai-gateway", ...sanitized });
      if (sanitized.outcome === "FAILED" || sanitized.outcome === "QUOTA_BLOCKED") {
        console.warn(logLine);
      } else {
        console.info(logLine);
      }
    }
  }

  function refillBucket(
    bucket: InternalQuotaBucket,
    limits: ProviderRateLimitConfig,
    nowMs: number
  ) {
    if (bucket.openUntilMs > 0 && bucket.openUntilMs <= nowMs) {
      bucket.openUntilMs = 0;
      bucket.consecutiveFailures = 0;
    }
    if (bucket.rpmTokens < limits.rpm && nowMs > bucket.lastRefillMs) {
      const elapsed = nowMs - bucket.lastRefillMs;
      const ratePerMs = limits.rpm / 60_000;
      bucket.rpmTokens = Math.min(limits.rpm, bucket.rpmTokens + elapsed * ratePerMs);
      bucket.lastRefillMs = nowMs;
    } else if (nowMs > bucket.lastRefillMs) {
      bucket.lastRefillMs = nowMs;
    }

    if (nowMs - bucket.tpmWindowStartMs >= 60_000) {
      bucket.tpmWindowStartMs = nowMs;
      bucket.tpmUsed = 0;
    }

    const today = todayKeyFromMs(nowMs);
    if (bucket.rpdDateKey !== today) {
      bucket.rpdDateKey = today;
      bucket.rpdUsed = 0;
    }
  }

  function classifyHttpError(
    provider: AiGatewayProviderName,
    status: number,
    bodyText: string,
    headers?: Headers,
    keySlot?: InternalKeySlot
  ): AiProviderError {
    const lower = bodyText.toLowerCase();
    const billingOrQuota =
      status === 402 ||
      lower.includes("billing") ||
      lower.includes("credit card") ||
      lower.includes("payment") ||
      lower.includes("insufficient_quota");
    const retryable = status === 429 || status >= 500;
    const retryAfterMs = parseRetryAfterMs(headers, clock.now());
    const snippet = safeErrorText(bodyText.replace(/\s+/g, " "));

    return new AiProviderError(
      `${provider} returned HTTP ${status}: ${snippet || "upstream error"}`,
      {
        provider,
        status,
        retryable,
        billingOrQuotaBlocked: billingOrQuota,
        retryAfterMs,
        keyIndex: keySlot?.keyIndex,
        bucketId: keySlot?.bucketId,
      }
    );
  }

  function getState(provider: AiGatewayProviderName): InternalProviderState {
    const st = providerStates.get(provider);
    if (!st) throw new Error(`Unknown AI gateway provider: ${provider}`);
    return st;
  }

  function findEligibleKeyAndBucket(
    state: InternalProviderState,
    estimatedTokens: number,
    dailyUnits: number,
    nowMs: number,
    excludeKeyIndices?: Set<number>
  ): { key: InternalKeySlot; bucket: InternalQuotaBucket } | null {
    // Round-robin / Least-Recently-Used selection across healthy keys whose bucket has budget
    const sortedKeys = [...state.keys].sort((a, b) => {
      if (a.lastUsedAt !== b.lastUsedAt) return a.lastUsedAt - b.lastUsedAt;
      return a.keyIndex - b.keyIndex;
    });

    for (const key of sortedKeys) {
      if (excludeKeyIndices?.has(key.keyIndex)) continue;
      if (key.openUntilMs > nowMs) continue;
      if (key.openUntilMs > 0 && key.openUntilMs <= nowMs) {
        key.openUntilMs = 0;
        key.consecutiveFailures = 0;
      }

      const bucket = state.buckets.get(key.bucketId);
      if (!bucket) continue;
      refillBucket(bucket, state.limits, nowMs);

      if (bucket.openUntilMs > nowMs) continue;
      if (bucket.rpmTokens < 1) continue;
      if (state.limits.rpd > 0 && bucket.rpdUsed + dailyUnits > state.limits.rpd) {
        continue;
      }
      if (
        state.limits.tpm > 0 &&
        estimatedTokens > 0 &&
        bucket.tpmUsed + estimatedTokens > state.limits.tpm &&
        bucket.tpmUsed > 0 // Allow single oversized request into empty bucket
      ) {
        continue;
      }

      return { key, bucket };
    }

    return null;
  }

  function computeEarliestAvailabilityDelayMs(
    state: InternalProviderState,
    estimatedTokens: number,
    dailyUnits: number,
    nowMs: number
  ): number | null {
    if (state.keys.length === 0) return null;
    let bestWaitMs: number | null = null;

    for (const key of state.keys) {
      const bucket = state.buckets.get(key.bucketId);
      if (!bucket) continue;
      refillBucket(bucket, state.limits, nowMs);

      // Daily budget exhausted across this bucket until UTC midnight -> cannot queue for seconds
      if (state.limits.rpd > 0 && bucket.rpdUsed + dailyUnits > state.limits.rpd) {
        continue;
      }

      let wait = 0;
      if (key.openUntilMs > nowMs) {
        wait = Math.max(wait, key.openUntilMs - nowMs);
      }
      if (bucket.openUntilMs > nowMs) {
        wait = Math.max(wait, bucket.openUntilMs - nowMs);
      }
      if (bucket.rpmTokens < 1) {
        const msPerToken = 60_000 / Math.max(1, state.limits.rpm);
        wait = Math.max(wait, Math.ceil((1 - bucket.rpmTokens) * msPerToken));
      }
      if (
        state.limits.tpm > 0 &&
        estimatedTokens > 0 &&
        bucket.tpmUsed > 0 &&
        bucket.tpmUsed + estimatedTokens > state.limits.tpm
      ) {
        wait = Math.max(wait, Math.max(100, bucket.tpmWindowStartMs + 60_000 - nowMs));
      }

      if (bestWaitMs === null || wait < bestWaitMs) {
        bestWaitMs = wait;
      }
    }

    return bestWaitMs;
  }

  function drainWaiters() {
    while (waiterQueue.length > 0 && activeGlobalConcurrency < globalConcurrencyCap) {
      const next = waiterQueue.shift();
      if (!next) break;
      next.cleanup();
      next.resolve();
    }
  }

  async function acquireGlobalSlot(signal?: AbortSignal, deadlineMs?: number): Promise<number> {
    const enqueueStart = clock.now();
    if (signal?.aborted) throw new Error("Request aborted");

    if (activeGlobalConcurrency < globalConcurrencyCap && waiterQueue.length === 0) {
      activeGlobalConcurrency += 1;
      return 0;
    }

    await new Promise<void>((resolve, reject) => {
      const waitBudget = deadlineMs
        ? Math.max(50, deadlineMs - clock.now())
        : maxQueueWaitMs;

      const setTimerFn = clock.setTimer || ((fn: () => void, ms: number) => setTimeout(fn, ms));
      const clearTimerFn = clock.clearTimer || ((id: ReturnType<typeof setTimeout>) => clearTimeout(id));

      const timer = setTimerFn(() => {
        removeWaiter();
        reject(new AiGatewayTimeoutError("Timed out waiting for AI gateway concurrency slot"));
      }, waitBudget);

      const onAbort = () => {
        removeWaiter();
        reject(new Error("Request aborted while waiting in AI gateway queue"));
      };

      const waiter: QueueWaiter = {
        resolve: () => {
          activeGlobalConcurrency += 1;
          resolve();
        },
        reject,
        cleanup: () => {
          clearTimerFn(timer);
          signal?.removeEventListener("abort", onAbort);
        },
      };

      const removeWaiter = () => {
        const idx = waiterQueue.indexOf(waiter);
        if (idx >= 0) waiterQueue.splice(idx, 1);
        waiter.cleanup();
      };

      signal?.addEventListener("abort", onAbort, { once: true });
      waiterQueue.push(waiter);
      drainWaiters();
    });

    return Math.max(0, clock.now() - enqueueStart);
  }

  function releaseGlobalSlot() {
    activeGlobalConcurrency = Math.max(0, activeGlobalConcurrency - 1);
    drainWaiters();
  }

  async function acquireKeyLease(
    provider: AiGatewayProviderName,
    estimatedTokens: number,
    dailyUnits: number,
    signal: AbortSignal | undefined,
    deadlineMs: number,
    excludeKeyIndices?: Set<number>
  ): Promise<{ key: InternalKeySlot; bucket: InternalQuotaBucket }> {
    const state = getState(provider);
    if (state.keys.length === 0) {
      throw new AiProviderError(`${provider} is not configured`, {
        provider,
        status: 503,
      });
    }

    while (true) {
      if (signal?.aborted) throw new Error("Request aborted");
      const nowMs = clock.now();

      if (state.activeConcurrency < state.limits.concurrency) {
        const ready = findEligibleKeyAndBucket(
          state,
          estimatedTokens,
          dailyUnits,
          nowMs,
          excludeKeyIndices
        );
        if (ready) {
          ready.bucket.rpmTokens = Math.max(0, ready.bucket.rpmTokens - 1);
          ready.bucket.rpdUsed += dailyUnits;
          if (estimatedTokens > 0) ready.bucket.tpmUsed += estimatedTokens;
          ready.key.lastUsedAt = nowMs;
          ready.key.totalCalls += 1;
          state.activeConcurrency += 1;
          return ready;
        }
      }

      const waitHint = computeEarliestAvailabilityDelayMs(
        state,
        estimatedTokens,
        dailyUnits,
        nowMs
      );
      if (waitHint === null) {
        throw new AiProviderError(`${provider}: all quota buckets exhausted or unavailable`, {
          provider,
          status: 429,
          retryable: false,
        });
      }

      const remaining = deadlineMs - nowMs;
      const stepWait = Math.max(25, Math.min(waitHint || 50, 2000));
      if (remaining <= 0 || (waitHint > remaining && waitHint > 1000)) {
        throw new AiProviderError(
          `${provider}: rate-limit cooldown / bucket wait exceeds queue budget`,
          {
            provider,
            status: 429,
            retryable: true,
          }
        );
      }

      await clock.sleep(Math.min(stepWait, remaining), signal);
    }
  }

  function releaseKeyLease(
    provider: AiGatewayProviderName,
    bucket: InternalQuotaBucket,
    estimatedTokens: number,
    actualTokens: number,
    failed: boolean
  ) {
    const state = getState(provider);
    state.activeConcurrency = Math.max(0, state.activeConcurrency - 1);
    if (!failed && actualTokens > estimatedTokens) {
      bucket.tpmUsed += actualTokens - estimatedTokens;
    } else if (failed && estimatedTokens > 0) {
      bucket.tpmUsed = Math.max(0, bucket.tpmUsed - estimatedTokens);
    }
  }

  function recordKeyOutcomeSuccess(key: InternalKeySlot, bucket: InternalQuotaBucket) {
    key.consecutiveFailures = 0;
    key.openUntilMs = 0;
    key.lastError = undefined;
    bucket.consecutiveFailures = 0;
    bucket.openUntilMs = 0;
    bucket.lastError = undefined;
  }

  function recordKeyOutcomeFailure(
    state: InternalProviderState,
    key: InternalKeySlot,
    bucket: InternalQuotaBucket,
    err: AiProviderError,
    delayMs: number
  ) {
    const sanitizedMsg = safeErrorText(err.message);
    key.lastError = sanitizedMsg;
    key.consecutiveFailures += err.billingOrQuotaBlocked ? state.limits.failureThreshold : 1;

    // Never immediately retry the same failed key: enforce at least delayMs or full cooldown on threshold
    const keyOpenMs =
      key.consecutiveFailures >= state.limits.failureThreshold || err.billingOrQuotaBlocked
        ? Math.max(state.limits.cooldownMs, err.retryAfterMs ?? 0)
        : Math.max(delayMs, err.retryAfterMs ?? 0, 150);
    key.openUntilMs = clock.now() + keyOpenMs;

    // If 429 / billing / quota hit, propagate cooldown to the shared quota bucket so other keys
    // inside the SAME account/project bucket do not bypass the shared limit.
    if (err.status === 429 || err.billingOrQuotaBlocked) {
      bucket.lastError = sanitizedMsg;
      bucket.consecutiveFailures += err.billingOrQuotaBlocked
        ? state.limits.failureThreshold
        : 1;
      const bucketCooldown =
        bucket.consecutiveFailures >= state.limits.failureThreshold ||
        err.billingOrQuotaBlocked
          ? Math.max(state.limits.cooldownMs, err.retryAfterMs ?? 0)
          : Math.max(delayMs, err.retryAfterMs ?? 0);
      bucket.openUntilMs = Math.max(bucket.openUntilMs, clock.now() + bucketCooldown);
    }
  }

  // -------------------------------------------------------------------------
  // Registered Provider Adapters (strictly inside gateway.ts)
  // -------------------------------------------------------------------------
  async function discoverModelsLive(
    provider: LlmProviderName,
    apiKey: string,
    signal: AbortSignal
  ): Promise<string[]> {
    const cached = discoveredModelCache.get(provider);
    if (cached && cached.expiresAt > clock.now()) return cached.models;

    let found: string[] = [];
    try {
      if (provider === "gemini") {
        const res = await fetchFn(
          `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(
            apiKey
          )}`,
          { signal }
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
            .slice(0, 6);
        }
      } else if (provider === "groq") {
        const res = await fetchFn("https://api.groq.com/openai/v1/models", {
          headers: { Authorization: `Bearer ${apiKey}` },
          signal,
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
            .slice(0, 6);
        }
      } else if (provider === "openrouter") {
        const res = await fetchFn("https://openrouter.ai/api/v1/models", {
          headers: { Authorization: `Bearer ${apiKey}` },
          signal,
        });
        if (res.ok) {
          const data = (await res.json()) as { data?: Array<{ id?: string }> };
          found = (data.data || [])
            .filter((m) => m.id && m.id.endsWith(":free"))
            .map((m) => m.id!)
            .slice(0, 10);
        }
      }
    } catch {
      // Non-fatal
    }

    if (found.length > 0) {
      discoveredModelCache.set(provider, {
        models: found,
        expiresAt: clock.now() + 6 * 60 * 60 * 1000,
      });
    }
    return found;
  }

  async function adapterGeminiChat(
    keySlot: InternalKeySlot,
    signal: AbortSignal,
    params: {
      systemPrompt: string;
      prompt: string;
      temperature?: number;
      maxTokens?: number;
      jsonMode?: boolean;
      responseSchema?: Record<string, unknown>;
    }
  ): Promise<{ text: string; model: string; usage: AiTokenUsage }> {
    const candidates = dedupeStrings([env.GEMINI_MODEL, ...GEMINI_FALLBACK_MODELS]);
    let lastErr: AiProviderError | null = null;
    let saw404 = false;

    const invokeModel = async (model: string) => {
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

      const res = await fetchFn(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent?key=${encodeURIComponent(keySlot.secret)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: params.systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: params.prompt }] }],
            generationConfig,
          }),
        }
      );

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw classifyHttpError("gemini", res.status, errText, res.headers, keySlot);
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
          `gemini (${model}) returned empty response (${
            json.candidates?.[0]?.finishReason || "empty"
          })`,
          {
            provider: "gemini",
            status: 502,
            retryable: true,
            keyIndex: keySlot.keyIndex,
            bucketId: keySlot.bucketId,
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
    };

    for (const model of candidates.slice(0, 3)) {
      try {
        return await invokeModel(model);
      } catch (err) {
        const pe =
          err instanceof AiProviderError
            ? err
            : new AiProviderError(
                err instanceof Error ? err.message : "gemini request failed",
                {
                  provider: "gemini",
                  status: signal.aborted ? 504 : 502,
                  retryable: true,
                  keyIndex: keySlot.keyIndex,
                  bucketId: keySlot.bucketId,
                }
              );
        lastErr = pe;
        if (pe.status === 404) {
          saw404 = true;
          continue;
        }
        throw pe;
      }
    }

    if (saw404) {
      const live = (await discoverModelsLive("gemini", keySlot.secret, signal)).filter(
        (m) => !candidates.includes(m)
      );
      for (const model of live.slice(0, 2)) {
        try {
          return await invokeModel(model);
        } catch (err) {
          if (err instanceof AiProviderError) lastErr = err;
        }
      }
    }

    throw (
      lastErr ||
      new AiProviderError("No active gemini model responded", {
        provider: "gemini",
        status: 503,
        retryable: true,
        keyIndex: keySlot.keyIndex,
        bucketId: keySlot.bucketId,
      })
    );
  }

  async function adapterOpenAiCompatibleChat(
    provider: "groq" | "openrouter",
    keySlot: InternalKeySlot,
    signal: AbortSignal,
    params: {
      systemPrompt: string;
      prompt: string;
      temperature?: number;
      maxTokens?: number;
      jsonMode?: boolean;
    }
  ): Promise<{ text: string; model: string; usage: AiTokenUsage }> {
    const isGroq = provider === "groq";
    const endpoint = isGroq
      ? "https://api.groq.com/openai/v1/chat/completions"
      : "https://openrouter.ai/api/v1/chat/completions";

    const customOr =
      env.OPENROUTER_MODEL && env.OPENROUTER_MODEL.endsWith(":free")
        ? env.OPENROUTER_MODEL
        : undefined;
    const candidates = isGroq
      ? dedupeStrings([env.GROQ_MODEL, ...GROQ_FALLBACK_MODELS])
      : dedupeStrings([customOr, ...OPENROUTER_FREE_FALLBACK_MODELS]).filter((m) =>
          m.endsWith(":free")
        );

    const invokeSingle = async (model: string, useResponseFormat: boolean) => {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${keySlot.secret}`,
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

      const res = await fetchFn(endpoint, {
        method: "POST",
        headers,
        signal,
        body: JSON.stringify(bodyPayload),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw classifyHttpError(provider, res.status, errText, res.headers, keySlot);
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
          keyIndex: keySlot.keyIndex,
          bucketId: keySlot.bucketId,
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
    };

    let lastErr: AiProviderError | null = null;
    let saw404 = false;

    for (const model of candidates.slice(0, 3)) {
      try {
        try {
          return await invokeSingle(model, isGroq);
        } catch (err) {
          if (err instanceof AiProviderError && err.status === 400 && params.jsonMode) {
            return await invokeSingle(model, false);
          }
          throw err;
        }
      } catch (err) {
        const pe =
          err instanceof AiProviderError
            ? err
            : new AiProviderError(
                err instanceof Error ? err.message : `${provider} request failed`,
                {
                  provider,
                  status: signal.aborted ? 504 : 502,
                  retryable: true,
                  keyIndex: keySlot.keyIndex,
                  bucketId: keySlot.bucketId,
                }
              );
        lastErr = pe;
        if (pe.status === 404) {
          saw404 = true;
          continue;
        }
        // On OpenRouter, only try another `:free` model immediately if upstream provider-route specifically throttled without a key Retry-After
        if (
          !isGroq &&
          pe.status === 429 &&
          !pe.retryAfterMs &&
          pe.message.toLowerCase().includes("temporarily rate-limited upstream")
        ) {
          continue;
        }
        throw pe;
      }
    }

    if (saw404) {
      const live = (await discoverModelsLive(provider, keySlot.secret, signal)).filter(
        (m) => !candidates.includes(m) && (isGroq || m.endsWith(":free"))
      );
      for (const model of live.slice(0, 2)) {
        try {
          return await invokeSingle(model, isGroq);
        } catch (err) {
          if (err instanceof AiProviderError) lastErr = err;
        }
      }
    }

    throw (
      lastErr ||
      new AiProviderError(`No active model responded for ${provider}`, {
        provider,
        status: 503,
        retryable: true,
        keyIndex: keySlot.keyIndex,
        bucketId: keySlot.bucketId,
      })
    );
  }

  async function adapterGeminiEmbed(
    keySlot: InternalKeySlot,
    signal: AbortSignal,
    text: string
  ): Promise<{ vector: number[]; model: string; tokens: number }> {
    if (geminiEmbedUnsupportedUntilMs > clock.now()) {
      throw new AiProviderError("Gemini embeddings unavailable on key (cached 404)", {
        provider: "gemini",
        status: 404,
        retryable: false,
        keyIndex: keySlot.keyIndex,
        bucketId: keySlot.bucketId,
      });
    }

    for (const model of ["text-embedding-004", "gemini-embedding-001"]) {
      const res = await fetchFn(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:embedContent?key=${encodeURIComponent(
          keySlot.secret
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal,
          body: JSON.stringify({
            model: `models/${model}`,
            content: { parts: [{ text: text.slice(0, 4000) }] },
          }),
        }
      );

      if (!res.ok) {
        if (res.status === 404) continue;
        const errText = await res.text().catch(() => "");
        throw classifyHttpError("gemini", res.status, errText, res.headers, keySlot);
      }

      const json = (await res.json()) as { embedding?: { values?: number[] } };
      const values = json.embedding?.values;
      if (Array.isArray(values) && values.length > 0) {
        return {
          vector: values,
          model,
          tokens: Math.ceil(text.length / 4),
        };
      }
    }

    geminiEmbedUnsupportedUntilMs = clock.now() + 6 * 60 * 60 * 1000;
    throw new AiProviderError("No Gemini embedding model available", {
      provider: "gemini",
      status: 404,
      retryable: false,
      keyIndex: keySlot.keyIndex,
      bucketId: keySlot.bucketId,
    });
  }

  async function adapterGeminiWebGrounding(
    keySlot: InternalKeySlot,
    signal: AbortSignal,
    query: string
  ): Promise<{ items: GatewayWebGroundingItem[]; model: string; tokens: number }> {
    const models = dedupeStrings([
      env.GEMINI_MODEL,
      "gemini-3.5-flash-lite",
      "gemini-flash-lite-latest",
      "gemini-3.5-flash",
    ]);

    for (const model of models.slice(0, 3)) {
      const res = await fetchFn(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent?key=${encodeURIComponent(keySlot.secret)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal,
          body: JSON.stringify({
            tools: [{ google_search: {} }],
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Search authoritative Indian school curriculum sources (NCERT, CBSE, JCERT, Diksha, State Board syllabi) and summarize key curriculum facts, chapter outline, definitions, and formulas for:\n${query}`,
                  },
                ],
              },
            ],
            generationConfig: { temperature: 0.2, maxOutputTokens: 1600 },
          }),
        }
      );

      if (!res.ok) {
        if (res.status === 404 || res.status === 400) continue;
        const errText = await res.text().catch(() => "");
        throw classifyHttpError("gemini", res.status, errText, res.headers, keySlot);
      }

      const json = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string; thought?: boolean }> };
          groundingMetadata?: {
            groundingChunks?: Array<{ web?: { uri?: string; title?: string } }>;
          };
        }>;
        usageMetadata?: { totalTokenCount?: number };
      };

      const cand = json.candidates?.[0];
      const summary = (cand?.content?.parts || [])
        .filter((p) => !p.thought && typeof p.text === "string")
        .map((p) => p.text || "")
        .join("")
        .trim();
      const chunks = cand?.groundingMetadata?.groundingChunks || [];
      const out: GatewayWebGroundingItem[] = [];

      if (summary) {
        const firstWeb = chunks.find((c) => c.web?.uri)?.web;
        out.push({
          title: firstWeb?.title || "Grounded Web Curriculum Research",
          url: firstWeb?.uri || "https://ncert.nic.in/",
          snippet: summary.slice(0, 1400),
          provider: "gemini-grounding",
        });
      }
      for (const chunk of chunks.slice(0, 4)) {
        if (chunk.web?.uri && chunk.web.title && out.every((o) => o.url !== chunk.web?.uri)) {
          out.push({
            title: chunk.web.title.slice(0, 120),
            url: chunk.web.uri,
            snippet: summary.slice(0, 400),
            provider: "gemini-grounding",
          });
        }
      }

      return {
        items: out,
        model,
        tokens: json.usageMetadata?.totalTokenCount || 200,
      };
    }

    throw new AiProviderError("Gemini web grounding unavailable on model", {
      provider: "gemini",
      status: 404,
      retryable: false,
      keyIndex: keySlot.keyIndex,
      bucketId: keySlot.bucketId,
    });
  }

  async function adapterGroqStt(
    keySlot: InternalKeySlot,
    signal: AbortSignal,
    params: { audioBuffer: Buffer; mimeType: string; fileName: string }
  ): Promise<GatewaySttResult> {
    const form = new FormData();
    const blob = new Blob([new Uint8Array(params.audioBuffer)], {
      type: params.mimeType || "audio/webm",
    });
    form.append("file", blob, params.fileName || "audio.webm");
    form.append("model", "whisper-large-v3-turbo");

    const res = await fetchFn("https://api.groq.com/openai/v1/audio/transcriptions", {
      method: "POST",
      headers: { Authorization: `Bearer ${keySlot.secret}` },
      signal,
      body: form,
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw classifyHttpError("groq", res.status, errText, res.headers, keySlot);
    }
    const json = (await res.json()) as { text?: string };
    const text = json.text?.trim() || "";
    if (!text) {
      throw new AiProviderError("Groq Whisper returned empty transcription", {
        provider: "groq",
        status: 502,
        retryable: true,
        keyIndex: keySlot.keyIndex,
        bucketId: keySlot.bucketId,
      });
    }
    return { text, provider: "groq", model: "whisper-large-v3-turbo" };
  }

  async function adapterGeminiStt(
    keySlot: InternalKeySlot,
    signal: AbortSignal,
    params: { audioBuffer: Buffer; mimeType: string }
  ): Promise<GatewaySttResult> {
    const model = FREE_PROVIDER_DEFAULT_MODELS.gemini;
    const res = await fetchFn(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(keySlot.secret)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal,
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
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw classifyHttpError("gemini", res.status, errText, res.headers, keySlot);
    }
    const json = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string; thought?: boolean }> } }>;
    };
    const text = (json.candidates?.[0]?.content?.parts || [])
      .filter((p) => !p.thought && typeof p.text === "string")
      .map((p) => p.text || "")
      .join("")
      .trim();
    if (!text) {
      throw new AiProviderError("Gemini STT returned empty transcription", {
        provider: "gemini",
        status: 502,
        retryable: true,
        keyIndex: keySlot.keyIndex,
        bucketId: keySlot.bucketId,
      });
    }
    return { text, provider: "gemini", model };
  }

  async function adapterPollinationsImage(
    signal: AbortSignal,
    prompt: string
  ): Promise<GatewayImageResult> {
    const seed = crypto.randomInt(1000, 999999);
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(
      prompt
    )}?width=1024&height=576&model=flux&seed=${seed}`;
    const res = await fetchFn(url, { signal });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw classifyHttpError("pollinations", res.status, errText, res.headers);
    }
    const buf = Buffer.from(await res.arrayBuffer());
    const mime = detectImageMime(buf);
    if (!mime) {
      throw new AiProviderError("Pollinations returned non-image response", {
        provider: "pollinations",
        status: 502,
        retryable: true,
      });
    }
    return {
      url,
      buffer: buf,
      mimeType: mime,
      provider: "pollinations",
      model: "flux",
      watermarked: true,
    };
  }

  async function adapterHuggingFaceImage(
    keySlot: InternalKeySlot,
    signal: AbortSignal,
    prompt: string
  ): Promise<GatewayImageResult> {
    const endpoint =
      process.env.HF_IMAGE_ENDPOINT?.trim() ||
      "https://api-inference.huggingface.co/models/black-forest-labs/FLUX.1-schnell";
    const res = await fetchFn(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${keySlot.secret}`,
        "Content-Type": "application/json",
      },
      signal,
      body: JSON.stringify({ inputs: prompt }),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw classifyHttpError("huggingface", res.status, errText, res.headers, keySlot);
    }
    const buf = Buffer.from(await res.arrayBuffer());
    const mime = detectImageMime(buf);
    if (!mime) {
      throw new AiProviderError("Hugging Face returned non-image output", {
        provider: "huggingface",
        status: 502,
        retryable: true,
        keyIndex: keySlot.keyIndex,
        bucketId: keySlot.bucketId,
      });
    }
    return {
      buffer: buf,
      mimeType: mime,
      provider: "huggingface",
      model: "FLUX.1-schnell",
      watermarked: false,
    };
  }

  async function adapterEdgeTts(
    signal: AbortSignal,
    params: { text: string; voice: string }
  ): Promise<GatewayTtsResult> {
    if (options.edgeTtsSynthesizer) {
      const buf = await options.edgeTtsSynthesizer({
        text: params.text,
        voice: params.voice,
        signal,
      });
      return {
        buffer: buf,
        mimeType: "audio/mpeg",
        provider: "edge_tts",
        experimental: true,
      };
    }

    const tts = new MsEdgeTTS({
      connectionTimeoutMs: 10_000,
      synthesisTimeoutMs: 18_000,
    });
    try {
      await tts.setMetadata(params.voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(params.text);

      const buffer = await new Promise<Buffer>((resolve, reject) => {
        const chunks: Buffer[] = [];
        const onAbort = () => {
          reject(new Error("Edge TTS aborted"));
        };
        signal.addEventListener("abort", onAbort, { once: true });

        audioStream.on("data", (chunk: Buffer | Uint8Array) => {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        });
        audioStream.on("end", () => {
          signal.removeEventListener("abort", onAbort);
          resolve(Buffer.concat(chunks));
        });
        audioStream.on("error", (err) => {
          signal.removeEventListener("abort", onAbort);
          reject(err);
        });
      });

      if (buffer.byteLength === 0) {
        throw new AiProviderError("Edge TTS returned empty audio stream", {
          provider: "edge_tts",
          status: 502,
          retryable: true,
        });
      }

      return {
        buffer,
        mimeType: "audio/mpeg",
        provider: "edge_tts",
        experimental: true,
      };
    } catch (err) {
      if (err instanceof AiProviderError) throw err;
      throw new AiProviderError(
        err instanceof Error ? err.message : "Edge TTS failed",
        {
          provider: "edge_tts",
          status: signal.aborted ? 504 : 502,
          retryable: true,
        }
      );
    } finally {
      try {
        tts.close();
      } catch {
        // Ignore close error
      }
    }
  }

  async function adapterHeyGenTts(
    keySlot: InternalKeySlot,
    signal: AbortSignal,
    text: string
  ): Promise<GatewayTtsResult> {
    const res = await fetchFn("https://api.heygen.com/v1/audio/text_to_speech", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": keySlot.secret,
      },
      signal,
      body: JSON.stringify({ text, speed: 1.0 }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw classifyHttpError("heygen", res.status, errText, res.headers, keySlot);
    }

    const contentType = res.headers.get("content-type") || "";
    if (contentType.includes("audio/")) {
      return {
        buffer: Buffer.from(await res.arrayBuffer()),
        mimeType: contentType,
        provider: "heygen",
        experimental: true,
      };
    }

    const json = (await res.json()) as { data?: { audio_url?: string } };
    if (json.data?.audio_url) {
      const audioRes = await fetchFn(json.data.audio_url, { signal });
      if (audioRes.ok) {
        return {
          buffer: Buffer.from(await audioRes.arrayBuffer()),
          mimeType: "audio/mpeg",
          provider: "heygen",
          experimental: true,
        };
      }
    }

    throw new AiProviderError("HeyGen did not return playable audio", {
      provider: "heygen",
      status: 502,
      retryable: true,
      keyIndex: keySlot.keyIndex,
      bucketId: keySlot.bucketId,
    });
  }

  async function adapterYouTubeSearch(
    keySlot: InternalKeySlot,
    signal: AbortSignal,
    params: { query: string; maxResults: number; forceKeylessOembed?: boolean }
  ): Promise<{ videos: GatewayVideoItem[]; usedOfficialApi: boolean }> {
    const queryVideos: GatewayVideoItem[] = [];
    let usedOfficialApi = false;

    if (keySlot.secret && !params.forceKeylessOembed) {
      const url = new URL("https://www.googleapis.com/youtube/v3/search");
      url.searchParams.set("part", "snippet");
      url.searchParams.set("type", "video");
      url.searchParams.set("videoEmbeddable", "true");
      url.searchParams.set("safeSearch", "strict");
      url.searchParams.set("maxResults", String(params.maxResults));
      url.searchParams.set("q", params.query);
      url.searchParams.set("key", keySlot.secret);

      const res = await fetchFn(url.toString(), { signal });
      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        const err = classifyHttpError("youtube", res.status, errText, res.headers, keySlot);
        // YouTube 403 quotaExceeded is quota/retryable via next key or keyless fallback
        if (errText.toLowerCase().includes("quota")) {
          err.status = 429;
          err.retryable = true;
        }
        throw err;
      }

      usedOfficialApi = true;
      const json = (await res.json()) as {
        items?: Array<{
          id?: { videoId?: string };
          snippet?: {
            title?: string;
            description?: string;
            thumbnails?: { high?: { url?: string }; medium?: { url?: string } };
          };
        }>;
      };

      for (const entry of json.items || []) {
        const videoId = entry.id?.videoId?.trim() || "";
        if (!YOUTUBE_ID_REGEX.test(videoId)) continue;
        queryVideos.push({
          title: (entry.snippet?.title || params.query).slice(0, 180),
          description: (entry.snippet?.description || "").slice(0, 500),
          youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
          youtubeVideoId: videoId,
          thumbnail:
            entry.snippet?.thumbnails?.high?.url ||
            entry.snippet?.thumbnails?.medium?.url ||
            `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        });
      }
      return { videos: queryVideos, usedOfficialApi };
    }

    // Keyless YouTube search + official oEmbed check (still governed by gateway concurrency & timeouts)
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
      params.query
    )}`;
    const res = await fetchFn(searchUrl, {
      signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });
    if (!res.ok) {
      throw classifyHttpError("youtube", res.status, await res.text().catch(() => ""), res.headers, keySlot);
    }

    const html = await res.text();
    const idMatches = html.match(/"videoId":"([a-zA-Z0-9_-]{11})"/g) || [];
    const candidateIds: string[] = [];
    const seen = new Set<string>();
    for (const m of idMatches) {
      const id = m.slice(11, 22);
      if (YOUTUBE_ID_REGEX.test(id) && !seen.has(id)) {
        seen.add(id);
        candidateIds.push(id);
        if (candidateIds.length >= params.maxResults + 3) break;
      }
    }

    for (const vid of candidateIds) {
      if (queryVideos.length >= params.maxResults) break;
      try {
        const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(
          `https://www.youtube.com/watch?v=${vid}`
        )}&format=json`;
        const oRes = await fetchFn(oembedUrl, { signal });
        if (!oRes.ok) continue;
        const json = (await oRes.json()) as {
          title?: string;
          author_name?: string;
          thumbnail_url?: string;
        };
        if (!json.title) continue;
        queryVideos.push({
          title: json.title.slice(0, 180),
          description: `Video lesson by ${(json.author_name || "YouTube Educator").slice(0, 80)} matching "${params.query}".`,
          youtubeUrl: `https://www.youtube.com/watch?v=${vid}`,
          youtubeVideoId: vid,
          thumbnail:
            json.thumbnail_url || `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
        });
      } catch {
        // Skip broken oembed candidate
      }
    }

    return { videos: queryVideos, usedOfficialApi: false };
  }

  // -------------------------------------------------------------------------
  // Core Unified Scheduler: Concurrency Queue + Retry + Fallback + Atomic Org Budget
  // -------------------------------------------------------------------------
  async function dispatchOperation<TResult>(params: {
    ctx?: AiInvocationContext;
    operation: AiCapability;
    providerOrder: AiGatewayProviderName[];
    estimatedTokens?: number;
    dailyUnits?: number;
    callerSignal?: AbortSignal;
    meterOrgBudget?: boolean;
    execute: (
      provider: AiGatewayProviderName,
      keySlot: InternalKeySlot,
      signal: AbortSignal
    ) => Promise<{
      result: TResult;
      model: string;
      actualTokens: number;
    }>;
  }): Promise<{
    result: TResult;
    provider: AiGatewayProviderName;
    model: string;
    tokensUsed: number;
    keyIndex: number;
    bucketId: string;
    queueWaitMs: number;
    latencyMs: number;
    retries: number;
  }> {
    const startMs = clock.now();
    const deadlineMs = startMs + maxQueueWaitMs + maxRetries * retryMaxMs;
    const estTokens = Math.max(0, Math.round(params.estimatedTokens ?? 0));
    const units = Math.max(1, Math.round(params.dailyUnits ?? 1));
    const shouldMeterOrg =
      params.meterOrgBudget !== false && Boolean(params.ctx?.organizationId);
    const orgId = params.ctx?.organizationId || "";
    const dateKey = todayKeyFromMs(startMs);

    // 1. Atomic pre-dispatch organization daily budget check
    if (shouldMeterOrg) {
      const reserved = await orgBudgetStore.reserveAtomic({
        organizationId: orgId,
        dateKey,
        estimatedTokens: estTokens,
        requestLimit: orgRequestLimit,
        tokenLimit: orgTokenLimit,
      });

      if (!reserved.allowed) {
        emitMetric({
          timestamp: new Date(clock.now()).toISOString(),
          provider: "org-budget",
          model: "",
          operation: params.operation,
          keyIndex: -1,
          quotaBucket: "org-daily",
          organizationId: orgId,
          queueWaitMs: 0,
          latencyMs: 0,
          retries: 0,
          status: 429,
          tokensUsed: 0,
          cached: false,
          outcome: "QUOTA_BLOCKED",
          error: `${reserved.reason} (${reserved.totalRequests}/${orgRequestLimit} reqs, ${reserved.totalTokens}/${orgTokenLimit} toks)`,
        });
        throw buildOrgQuotaError(
          reserved.reason || "ORG_REQUEST_LIMIT",
          reserved.totalRequests,
          reserved.totalTokens,
          orgRequestLimit,
          orgTokenLimit
        );
      }
    }

    let orgSettled = false;
    const settleOrg = async (provider: string, actualTokens: number, failed: boolean) => {
      if (!shouldMeterOrg || orgSettled) return;
      orgSettled = true;
      await orgBudgetStore
        .settleAtomic({
          organizationId: orgId,
          dateKey,
          provider,
          estimatedTokens: estTokens,
          actualTokens,
          failed,
        })
        .catch(() => {});
    };

    const errors: string[] = [];
    let totalRetries = 0;

    try {
      for (const provider of params.providerOrder) {
        const state = getState(provider);
        if (state.keys.length === 0) {
          errors.push(`${provider}: not configured`);
          continue;
        }

        const failedKeysThisCall = new Set<number>();
        let providerRetries = 0;
        let totalProviderBackoffMs = 0;
        const maxProviderBackoffMs = Math.max(retryMaxMs, maxRetries * retryMaxMs);

        while (true) {
          let lease: { key: InternalKeySlot; bucket: InternalQuotaBucket } | null = null;
          let globalAcquired = false;
          let queueWaitMs = 0;
          const attemptStart = clock.now();

          try {
            queueWaitMs = await acquireGlobalSlot(params.callerSignal, deadlineMs);
            globalAcquired = true;

            lease = await acquireKeyLease(
              provider,
              estTokens,
              units,
              params.callerSignal,
              deadlineMs,
              failedKeysThisCall
            );

            const { signal, cleanup, didTimeout } = combineSignals(
              params.callerSignal,
              requestTimeoutMs,
              clock
            );

            try {
              const out = await params.execute(provider, lease.key, signal);
              const usedKeyIndex = lease.key.keyIndex;
              const usedBucketId = lease.key.bucketId;
              recordKeyOutcomeSuccess(lease.key, lease.bucket);
              releaseKeyLease(
                provider,
                lease.bucket,
                estTokens,
                out.actualTokens,
                false
              );
              lease = null;

              await settleOrg(provider, out.actualTokens, false);

              const latencyMs = Math.max(0, clock.now() - attemptStart);
              emitMetric({
                timestamp: new Date(clock.now()).toISOString(),
                provider,
                model: out.model,
                operation: params.operation,
                keyIndex: usedKeyIndex,
                quotaBucket: usedBucketId,
                organizationId: orgId || undefined,
                queueWaitMs,
                latencyMs,
                retries: totalRetries,
                status: 200,
                tokensUsed: out.actualTokens,
                cached: false,
                outcome: "SUCCESS",
              });

              return {
                result: out.result,
                provider,
                model: out.model,
                tokensUsed: out.actualTokens,
                keyIndex: usedKeyIndex,
                bucketId: usedBucketId,
                queueWaitMs,
                latencyMs,
                retries: totalRetries,
              };
            } catch (execErr) {
              if (didTimeout()) {
                throw new AiProviderError(`${provider} request timed out`, {
                  provider,
                  status: 504,
                  retryable: true,
                  keyIndex: lease?.key.keyIndex,
                  bucketId: lease?.bucket.bucketId,
                });
              }
              throw execErr;
            } finally {
              cleanup();
            }
          } catch (err) {
            if (lease) {
              releaseKeyLease(provider, lease.bucket, estTokens, 0, true);
            }

            // Caller explicitly aborted -> propagate immediately without retrying other providers
            if (params.callerSignal?.aborted) {
              emitMetric({
                timestamp: new Date(clock.now()).toISOString(),
                provider,
                model: "",
                operation: params.operation,
                keyIndex: lease?.key.keyIndex ?? -1,
                quotaBucket: lease?.bucket.bucketId ?? "",
                organizationId: orgId || undefined,
                queueWaitMs,
                latencyMs: Math.max(0, clock.now() - attemptStart),
                retries: totalRetries,
                status: 499,
                tokensUsed: 0,
                cached: false,
                outcome: "CANCELLED",
                error: "Caller aborted request",
              });
              throw err instanceof Error ? err : new Error("Request aborted");
            }

            const pe =
              err instanceof AiProviderError
                ? err
                : new AiProviderError(
                    err instanceof Error ? err.message : `${provider} gateway error`,
                    {
                      provider,
                      status: err instanceof AiGatewayTimeoutError ? 504 : 502,
                      retryable: !(err instanceof AiGatewayTimeoutError),
                      keyIndex: lease?.key.keyIndex,
                      bucketId: lease?.bucket.bucketId,
                    }
                  );

            pe.message = safeErrorText(pe.message);
            errors.push(pe.message);

            const baseExp = Math.round(retryBaseMs * Math.pow(2, providerRetries));
            const jitter = Math.floor(randomFn() * Math.max(10, retryBaseMs));
            const retryWaitMs = Math.min(
              retryMaxMs,
              Math.max(baseExp + jitter, pe.retryAfterMs ?? 0)
            );

            if (lease) {
              recordKeyOutcomeFailure(state, lease.key, lease.bucket, pe, retryWaitMs);
              failedKeysThisCall.add(lease.key.keyIndex);
            }

            emitMetric({
              timestamp: new Date(clock.now()).toISOString(),
              provider,
              model: "",
              operation: params.operation,
              keyIndex: lease?.key.keyIndex ?? -1,
              quotaBucket: lease?.bucket.bucketId ?? "",
              organizationId: orgId || undefined,
              queueWaitMs,
              latencyMs: Math.max(0, clock.now() - attemptStart),
              retries: totalRetries,
              status: pe.status,
              tokensUsed: 0,
              cached: false,
              outcome: "FAILED",
              error: pe.message,
            });

            if (globalAcquired) {
              releaseGlobalSlot();
              globalAcquired = false;
            }

            const canRetryProvider =
              pe.retryable &&
              !pe.billingOrQuotaBlocked &&
              providerRetries < maxRetries &&
              totalProviderBackoffMs + retryWaitMs <= maxProviderBackoffMs &&
              clock.now() < deadlineMs;

            if (!canRetryProvider) {
              break; // Fall back to next provider
            }

            providerRetries += 1;
            totalRetries += 1;

            // Check if a different healthy bucket exists right now; otherwise sleep jittered backoff
            const alternate = findEligibleKeyAndBucket(
              state,
              estTokens,
              units,
              clock.now(),
              failedKeysThisCall
            );
            if (!alternate) {
              failedKeysThisCall.clear(); // cooldown on failed key enforces no immediate retry
              totalProviderBackoffMs += retryWaitMs;
              await clock.sleep(retryWaitMs, params.callerSignal);
            }
          } finally {
            if (globalAcquired) {
              releaseGlobalSlot();
            }
          }
        }
      }

      await settleOrg(params.providerOrder[0] || "gateway", 0, true);
      throw new AiProviderError(
        `All configured AI providers failed or skipped (${safeErrorText(
          errors.join(" | ")
        )})`,
        {
          provider: params.providerOrder[0] || "gateway",
          status: 503,
          retryable: true,
        }
      );
    } catch (outerErr) {
      await settleOrg(params.providerOrder[0] || "gateway", 0, true);
      throw outerErr;
    }
  }

  // Note: patch exact keyIndex/bucketId capture directly in success block cleanly without lookup ambiguity:
  // (We return it straight from `lease.key` in our clean helper below!)

  return {
    hasAnyLlmConfigured(): boolean {
      const order =
        options.llmProviderOrder ||
        (env.AI_PROVIDERS as LlmProviderName[]);
      return order.some((p) => (providerStates.get(p)?.keys.length || 0) > 0);
    },

    getConfiguredLlmOrder(preferred?: LlmProviderName[]): LlmProviderName[] {
      const raw = preferred?.length
        ? preferred
        : options.llmProviderOrder || (env.AI_PROVIDERS as LlmProviderName[]);
      const valid = raw.filter(
        (p): p is LlmProviderName =>
          p === "gemini" || p === "groq" || p === "openrouter"
      );
      return valid.length > 0 ? valid : ["gemini", "groq", "openrouter"];
    },

    async chat(params: {
      ctx?: AiInvocationContext;
      systemPrompt: string;
      prompt: string;
      temperature?: number;
      maxTokens?: number;
      jsonMode?: boolean;
      responseSchema?: Record<string, unknown>;
      preferredProviders?: LlmProviderName[];
      signal?: AbortSignal;
      meterOrgBudget?: boolean;
    }): Promise<{
      text: string;
      provider: LlmProviderName;
      model: string;
      usage: AiTokenUsage;
      latencyMs: number;
      keyIndex: number;
      bucketId: string;
      retries: number;
    }> {
      const order = this.getConfiguredLlmOrder(params.preferredProviders);
      const estTokens = Math.max(
        50,
        Math.ceil((params.systemPrompt.length + params.prompt.length) / 4) +
          Math.min(4000, Math.round((params.maxTokens ?? 1200) * 0.5))
      );

      const res = await dispatchOperation({
        ctx: params.ctx,
        operation: "chat",
        providerOrder: order,
        estimatedTokens: estTokens,
        callerSignal: params.signal,
        meterOrgBudget: params.meterOrgBudget,
        execute: async (provider, keySlot, signal) => {
          const out =
            provider === "gemini"
              ? await adapterGeminiChat(keySlot, signal, params)
              : await adapterOpenAiCompatibleChat(
                  provider as "groq" | "openrouter",
                  keySlot,
                  signal,
                  params
                );

          return {
            result: out,
            model: out.model,
            actualTokens: out.usage.totalTokens,
          };
        },
      });

      return {
        text: res.result.text,
        provider: res.provider as LlmProviderName,
        model: res.model,
        usage: res.result.usage,
        latencyMs: res.latencyMs,
        keyIndex: res.keyIndex,
        bucketId: res.bucketId,
        retries: res.retries,
      };
    },

    async embed(params: {
      ctx?: AiInvocationContext;
      text: string;
      signal?: AbortSignal;
      meterOrgBudget?: boolean;
    }): Promise<AiEmbedResult> {
      const estTokens = Math.max(10, Math.ceil(params.text.length / 4));
      const res = await dispatchOperation({
        ctx: params.ctx,
        operation: "embed",
        providerOrder: ["gemini"],
        estimatedTokens: estTokens,
        callerSignal: params.signal,
        meterOrgBudget: params.meterOrgBudget,
        execute: async (_provider, keySlot, signal) => {
          const out = await adapterGeminiEmbed(keySlot, signal, params.text);
          return {
            result: out,
            model: out.model,
            actualTokens: out.tokens,
          };
        },
      });
      return {
        vector: res.result.vector,
        provider: "gemini",
        model: res.model,
        cached: false,
      };
    },

    async webGrounding(params: {
      ctx?: AiInvocationContext;
      query: string;
      signal?: AbortSignal;
      meterOrgBudget?: boolean;
    }): Promise<{ items: GatewayWebGroundingItem[]; model: string; tokens: number }> {
      const res = await dispatchOperation({
        ctx: params.ctx,
        operation: "web_grounding",
        providerOrder: ["gemini"],
        estimatedTokens: 350,
        callerSignal: params.signal,
        meterOrgBudget: params.meterOrgBudget,
        execute: async (_provider, keySlot, signal) => {
          const out = await adapterGeminiWebGrounding(keySlot, signal, params.query);
          return {
            result: out,
            model: out.model,
            actualTokens: out.tokens,
          };
        },
      });
      return res.result;
    },

    async generateImage(params: {
      ctx?: AiInvocationContext;
      prompt: string;
      signal?: AbortSignal;
      meterOrgBudget?: boolean;
    }): Promise<GatewayImageResult> {
      const primary =
        options.imageProviderOrder ||
        (env.AI_IMAGE_PROVIDER === "huggingface"
          ? (["huggingface", "pollinations"] as const)
          : (["pollinations", "huggingface"] as const));

      const res = await dispatchOperation({
        ctx: params.ctx,
        operation: "image",
        providerOrder: [...primary],
        estimatedTokens: 0,
        callerSignal: params.signal,
        meterOrgBudget: params.meterOrgBudget ?? false,
        execute: async (provider, keySlot, signal) => {
          const out =
            provider === "huggingface"
              ? await adapterHuggingFaceImage(keySlot, signal, params.prompt)
              : await adapterPollinationsImage(signal, params.prompt);
          return {
            result: out,
            model: out.model,
            actualTokens: 0,
          };
        },
      });
      return res.result;
    },

    async synthesizeSpeech(params: {
      ctx?: AiInvocationContext;
      text: string;
      voice?: string;
      signal?: AbortSignal;
      meterOrgBudget?: boolean;
    }): Promise<GatewayTtsResult> {
      const cleanText = sanitizeForSpeech(params.text);
      if (cleanText.length < 2) {
        throw new Error("Text too short for speech synthesis");
      }
      const voice = params.voice?.trim() || DEFAULT_EDGE_VOICE;
      const order =
        options.ttsProviderOrder ||
        (env.AI_TTS_PROVIDER === "heygen"
          ? (["heygen", "edge_tts"] as const)
          : (["edge_tts", "heygen"] as const));

      const res = await dispatchOperation({
        ctx: params.ctx,
        operation: "tts",
        providerOrder: [...order],
        estimatedTokens: 0,
        callerSignal: params.signal,
        meterOrgBudget: params.meterOrgBudget ?? false,
        execute: async (provider, keySlot, signal) => {
          const out =
            provider === "heygen"
              ? await adapterHeyGenTts(keySlot, signal, cleanText)
              : await adapterEdgeTts(signal, { text: cleanText, voice });
          return {
            result: out,
            model: provider === "heygen" ? "heygen-tts" : voice,
            actualTokens: 0,
          };
        },
      });
      return res.result;
    },

    async transcribeSpeech(params: {
      ctx?: AiInvocationContext;
      audioBuffer: Buffer;
      mimeType: string;
      fileName: string;
      signal?: AbortSignal;
      meterOrgBudget?: boolean;
    }): Promise<GatewaySttResult> {
      const res = await dispatchOperation({
        ctx: params.ctx,
        operation: "stt",
        providerOrder: ["groq", "gemini"],
        estimatedTokens: 150,
        callerSignal: params.signal,
        meterOrgBudget: params.meterOrgBudget,
        execute: async (provider, keySlot, signal) => {
          const out =
            provider === "groq"
              ? await adapterGroqStt(keySlot, signal, params)
              : await adapterGeminiStt(keySlot, signal, params);
          return {
            result: out,
            model: out.model,
            actualTokens: 150,
          };
        },
      });
      return res.result;
    },

    async searchYouTube(params: {
      ctx?: AiInvocationContext;
      query: string;
      maxResults?: number;
      forceKeylessOembed?: boolean;
      signal?: AbortSignal;
    }): Promise<{ videos: GatewayVideoItem[]; usedOfficialApi: boolean }> {
      const hasYtKey =
        !params.forceKeylessOembed &&
        ((providerStates.get("youtube")?.keys.some((k) => Boolean(k.secret))) ?? false);
      const units = hasYtKey ? 100 : 1; // Data API v3 search.list = 100 quota units/call
      const res = await dispatchOperation({
        ctx: params.ctx,
        operation: "video_search",
        providerOrder: ["youtube"],
        estimatedTokens: 0,
        dailyUnits: units,
        callerSignal: params.signal,
        meterOrgBudget: false,
        execute: async (_provider, keySlot, signal) => {
          const out = await adapterYouTubeSearch(keySlot, signal, {
            query: params.query,
            maxResults: params.maxResults ?? 3,
            forceKeylessOembed: params.forceKeylessOembed,
          });
          return {
            result: out,
            model: out.usedOfficialApi ? "data-v3" : "oembed-v1",
            actualTokens: 0,
          };
        },
      });
      return res.result;
    },

    resetCircuits(provider?: AiGatewayProviderName) {
      const targets = provider ? [provider] : ALL_GATEWAY_PROVIDERS;
      for (const p of targets) {
        const st = providerStates.get(p);
        if (!st) continue;
        for (const k of st.keys) {
          k.consecutiveFailures = 0;
          k.openUntilMs = 0;
          k.lastError = undefined;
        }
        for (const b of st.buckets.values()) {
          b.consecutiveFailures = 0;
          b.openUntilMs = 0;
          b.lastError = undefined;
        }
      }
    },

    getHealthSnapshot(providersFilter?: AiGatewayProviderName[]): AiProviderHealth[] {
      const nowMs = clock.now();
      const targets = providersFilter || ALL_GATEWAY_PROVIDERS;

      return targets.map((pName) => {
        const st = getState(pName);
        const configured = st.spec.requiresKey ? st.keys.length > 0 : true;

        const keyHealth: ProviderKeyHealth[] = st.keys.map((k) => {
          const open = k.openUntilMs > nowMs;
          return {
            keyIndex: k.keyIndex,
            bucketId: k.bucketId,
            circuitState: open ? "OPEN" : "CLOSED",
            consecutiveFailures: k.consecutiveFailures,
            totalCalls: k.totalCalls,
            ...(open ? { openUntil: new Date(k.openUntilMs).toISOString() } : {}),
            ...(k.lastError ? { lastError: safeErrorText(k.lastError) } : {}),
          };
        });

        const bucketHealth: QuotaBucketHealth[] = Array.from(st.buckets.values()).map(
          (b) => {
            refillBucket(b, st.limits, nowMs);
            const open = b.openUntilMs > nowMs;
            return {
              bucketId: b.bucketId,
              rpmLimit: st.limits.rpm,
              rpmRemaining: Math.floor(b.rpmTokens),
              tpmLimit: st.limits.tpm,
              tpmRemaining:
                st.limits.tpm > 0 ? Math.max(0, st.limits.tpm - b.tpmUsed) : 0,
              rpdLimit: st.limits.rpd,
              rpdRemaining: Math.max(0, st.limits.rpd - b.rpdUsed),
              circuitState: open ? "OPEN" : "CLOSED",
              ...(open ? { openUntil: new Date(b.openUntilMs).toISOString() } : {}),
            };
          }
        );

        const allKeysOpen =
          keyHealth.length > 0 && keyHealth.every((k) => k.circuitState === "OPEN");
        const maxFail = keyHealth.reduce(
          (m, k) => Math.max(m, k.consecutiveFailures),
          0
        );
        const latestOpen = st.keys.reduce((m, k) => Math.max(m, k.openUntilMs), 0);
        const lastError =
          keyHealth.find((k) => k.lastError)?.lastError ||
          Array.from(st.buckets.values()).find((b) => b.lastError)?.lastError;

        return {
          provider: pName,
          configured,
          circuitState: allKeysOpen ? "OPEN" : "CLOSED",
          consecutiveFailures: maxFail,
          ...(allKeysOpen && latestOpen > nowMs
            ? { openUntil: new Date(latestOpen).toISOString() }
            : {}),
          ...(lastError ? { lastError: safeErrorText(lastError) } : {}),
          capabilities: [...st.spec.capabilities],
          keyCount: st.spec.requiresKey ? st.keys.length : 0,
          activeConcurrency: st.activeConcurrency,
          rateLimits: { ...st.limits },
          keys: keyHealth,
          buckets: bucketHealth,
        };
      });
    },

    getObservabilitySummary() {
      return {
        globalConcurrencyCap,
        activeGlobalConcurrency,
        queuedWaiters: waiterQueue.length,
        providers: this.getHealthSnapshot(),
        recentMetrics: recentMetrics.slice(-25),
      };
    },

    async getOrgUsage(organizationId: string) {
      return orgBudgetStore.getUsage(organizationId, todayKeyFromMs(clock.now()));
    },

    // Exposed cleanly for deterministic unit verification
    redactSecrets: safeErrorText,
  };
}

export type AiGatewayInstance = ReturnType<typeof createAiGateway>;

const globalForGateway = globalThis as unknown as {
  __edupulseAiGateway?: AiGatewayInstance;
};

export const aiGateway: AiGatewayInstance =
  globalForGateway.__edupulseAiGateway ?? createAiGateway();

if (!globalForGateway.__edupulseAiGateway) {
  globalForGateway.__edupulseAiGateway = aiGateway;
}
