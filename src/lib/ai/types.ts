import { ApiHttpError } from "@/lib/utils/api-response";

export type LlmProviderName = "gemini" | "groq" | "openrouter";

export type AiGatewayProviderName =
  | LlmProviderName
  | "pollinations"
  | "edge_tts"
  | "youtube"
  | "huggingface"
  | "heygen";

export type AiCapability =
  | "chat"
  | "embed"
  | "stt"
  | "web_grounding"
  | "image"
  | "tts"
  | "video_search";

export interface ProviderRateLimitConfig {
  rpm: number;
  tpm: number;
  rpd: number;
  concurrency: number;
  cooldownMs: number;
  failureThreshold: number;
}

export interface ProviderKeyHealth {
  keyIndex: number;
  bucketId: string;
  circuitState: "CLOSED" | "OPEN";
  consecutiveFailures: number;
  totalCalls: number;
  openUntil?: string;
  lastError?: string;
}

export interface QuotaBucketHealth {
  bucketId: string;
  rpmLimit: number;
  rpmRemaining: number;
  tpmLimit: number;
  tpmRemaining: number;
  rpdLimit: number;
  rpdRemaining: number;
  circuitState: "CLOSED" | "OPEN";
  openUntil?: string;
}

export interface AiGatewayMetric {
  timestamp: string;
  provider: string;
  model: string;
  operation: AiCapability;
  keyIndex: number;
  quotaBucket: string;
  organizationId?: string;
  queueWaitMs: number;
  latencyMs: number;
  retries: number;
  status: number;
  tokensUsed: number;
  cached: boolean;
  outcome: "SUCCESS" | "CACHED" | "FAILED" | "CANCELLED" | "QUOTA_BLOCKED";
  error?: string;
}

export interface AiInvocationContext {
  organizationId: string;
  actorId?: string;
  actorRole: string;
  task: string;
  targetType?: string;
  targetId?: string;
}

export interface GenerateTextOptions {
  systemPrompt: string;
  prompt: string;
  temperature?: number;
  maxTokens?: number;
  cacheTtlSeconds?: number;
  preferredProviders?: LlmProviderName[];
  skipCache?: boolean;
  signal?: AbortSignal;
}

export interface GenerateJsonOptions<T> extends GenerateTextOptions {
  schema: {
    safeParse: (input: unknown) =>
      | { success: true; data: T }
      | { success: false; error: { issues: Array<{ path: PropertyKey[]; message: string }> } };
  };
  responseSchema?: Record<string, unknown>;
}

export interface AiTokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface AiCallResult<T> {
  data: T;
  provider: LlmProviderName | "cache" | "deterministic";
  model: string;
  usage: AiTokenUsage;
  latencyMs: number;
  cached: boolean;
}

export interface AiEmbedResult {
  vector: number[];
  provider: string;
  model: string;
  cached: boolean;
}

export interface AiProviderHealth {
  provider: string;
  configured: boolean;
  circuitState: "CLOSED" | "OPEN";
  consecutiveFailures: number;
  openUntil?: string;
  lastError?: string;
  capabilities?: AiCapability[];
  keyCount?: number;
  activeConcurrency?: number;
  rateLimits?: ProviderRateLimitConfig;
  keys?: ProviderKeyHealth[];
  buckets?: QuotaBucketHealth[];
}

export interface AiQuotaSnapshot {
  dateKey: string;
  totalRequests: number;
  totalTokens: number;
  requestLimit: number;
  tokenLimit: number;
  remainingRequests: number;
  remainingTokens: number;
  byProvider: Record<
    string,
    { requests: number; tokens: number; failures: number }
  >;
  providers: AiProviderHealth[];
  imageProvider: string;
  ttsProvider: string;
  youtubeConfigured: boolean;
}

export class AiQuotaExceededError extends ApiHttpError {
  code: "ORG_REQUEST_LIMIT" | "ORG_TOKEN_LIMIT";

  constructor(
    message: string,
    code: "ORG_REQUEST_LIMIT" | "ORG_TOKEN_LIMIT" = "ORG_REQUEST_LIMIT"
  ) {
    super(message, 429);
    this.name = "AiQuotaExceededError";
    this.code = code;
  }
}

export class AiGatewayTimeoutError extends ApiHttpError {
  constructor(message = "AI gateway queue wait or request timed out") {
    super(message, 504);
    this.name = "AiGatewayTimeoutError";
  }
}

export class AiProviderError extends Error {
  status: number;
  retryable: boolean;
  provider: string;
  billingOrQuotaBlocked: boolean;
  retryAfterMs?: number;
  keyIndex?: number;
  bucketId?: string;
  modelAttempts?: number;

  constructor(
    message: string,
    options: {
      provider: string;
      status?: number;
      retryable?: boolean;
      billingOrQuotaBlocked?: boolean;
      retryAfterMs?: number;
      keyIndex?: number;
      bucketId?: string;
      modelAttempts?: number;
    }
  ) {
    super(message);
    this.name = "AiProviderError";
    this.provider = options.provider;
    this.status = options.status ?? 500;
    this.retryable = Boolean(options.retryable);
    this.billingOrQuotaBlocked = Boolean(options.billingOrQuotaBlocked);
    this.retryAfterMs = options.retryAfterMs;
    this.keyIndex = options.keyIndex;
    this.bucketId = options.bucketId;
    this.modelAttempts = options.modelAttempts;
  }
}
