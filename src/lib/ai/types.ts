export type LlmProviderName = "gemini" | "groq" | "openrouter";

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

export class AiProviderError extends Error {
  status: number;
  retryable: boolean;
  provider: string;
  billingOrQuotaBlocked: boolean;

  constructor(
    message: string,
    options: {
      provider: string;
      status?: number;
      retryable?: boolean;
      billingOrQuotaBlocked?: boolean;
    }
  ) {
    super(message);
    this.name = "AiProviderError";
    this.provider = options.provider;
    this.status = options.status ?? 500;
    this.retryable = Boolean(options.retryable);
    this.billingOrQuotaBlocked = Boolean(options.billingOrQuotaBlocked);
  }
}
