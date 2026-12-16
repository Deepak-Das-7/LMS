export function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.trim().length === 0) {
    throw new Error(
      `Missing required environment variable: ${name}. Check your .env.local or .env configuration.`
    );
  }
  return value;
}

function parseSecretList(pluralValue?: string, singularValue?: string): string[] {
  const raw = pluralValue?.trim() ? pluralValue : singularValue || "";
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of raw.split(/[\r\n,]+/)) {
    const cleaned = part.trim();
    if (!cleaned || seen.has(cleaned)) continue;
    seen.add(cleaned);
    out.push(cleaned);
  }
  return out;
}

function parsePositiveInt(raw: string | undefined, fallback: number, min = 1, max = 10_000_000): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < min) return fallback;
  return Math.min(max, Math.floor(n));
}

export const env = {
  get MONGODB_URI(): string {
    return getRequiredEnv("MONGODB_URI");
  },
  get AUTH_SECRET(): string {
    return getRequiredEnv("AUTH_SECRET");
  },
  get AUTH_URL(): string {
    return process.env.AUTH_URL || "http://localhost:3000";
  },
  get APP_URL(): string {
    return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  },
  get MAX_PDF_SIZE_BYTES(): number {
    const mb = Number(process.env.MAX_PDF_SIZE_MB || "25");
    return (Number.isFinite(mb) && mb > 0 ? mb : 25) * 1024 * 1024;
  },
  get MAX_IMAGE_SIZE_BYTES(): number {
    const mb = Number(process.env.MAX_IMAGE_SIZE_MB || "5");
    return (Number.isFinite(mb) && mb > 0 ? mb : 5) * 1024 * 1024;
  },
  get CLOUDINARY_CLOUD_NAME(): string {
    return getRequiredEnv("CLOUDINARY_CLOUD_NAME");
  },
  get CLOUDINARY_API_KEY(): string {
    return getRequiredEnv("CLOUDINARY_API_KEY");
  },
  get CLOUDINARY_API_SECRET(): string {
    return getRequiredEnv("CLOUDINARY_API_SECRET");
  },
  get FILEBASE_BUCKET(): string {
    return getRequiredEnv("FILEBASE_BUCKET");
  },
  get FILEBASE_ACCESS_KEY(): string {
    return getRequiredEnv("FILEBASE_ACCESS_KEY");
  },
  get FILEBASE_SECRET_KEY(): string {
    return getRequiredEnv("FILEBASE_SECRET_KEY");
  },
  get FILEBASE_ENDPOINT(): string {
    return process.env.FILEBASE_ENDPOINT || "https://s3.filebase.io";
  },
  get GEMINI_API_KEYS(): string[] {
    return parseSecretList(process.env.GEMINI_API_KEYS, process.env.GEMINI_API_KEY);
  },
  get GEMINI_API_KEY(): string {
    return this.GEMINI_API_KEYS[0] || "";
  },
  get GROQ_API_KEYS(): string[] {
    return parseSecretList(process.env.GROQ_API_KEYS, process.env.GROQ_API_KEY);
  },
  get GROQ_API_KEY(): string {
    return this.GROQ_API_KEYS[0] || "";
  },
  get OPENROUTER_API_KEYS(): string[] {
    return parseSecretList(process.env.OPENROUTER_API_KEYS, process.env.OPENROUTER_API_KEY);
  },
  get OPENROUTER_API_KEY(): string {
    return this.OPENROUTER_API_KEYS[0] || "";
  },
  get GEMINI_MODEL(): string {
    return process.env.GEMINI_MODEL?.trim() || "";
  },
  get GROQ_MODEL(): string {
    return process.env.GROQ_MODEL?.trim() || "";
  },
  get OPENROUTER_MODEL(): string {
    return process.env.OPENROUTER_MODEL?.trim() || "";
  },
  get YOUTUBE_API_KEYS(): string[] {
    return parseSecretList(process.env.YOUTUBE_API_KEYS, process.env.YOUTUBE_API_KEY);
  },
  get YOUTUBE_API_KEY(): string {
    return this.YOUTUBE_API_KEYS[0] || "";
  },
  get HF_TOKENS(): string[] {
    return parseSecretList(process.env.HF_TOKENS, process.env.HF_TOKEN);
  },
  get HF_TOKEN(): string {
    return this.HF_TOKENS[0] || "";
  },
  get HEYGEN_API_KEYS(): string[] {
    return parseSecretList(process.env.HEYGEN_API_KEYS, process.env.HEYGEN_API_KEY);
  },
  get HEYGEN_API_KEY(): string {
    return this.HEYGEN_API_KEYS[0] || "";
  },
  get AI_PROVIDERS(): string[] {
    const raw = process.env.AI_PROVIDERS?.trim() || "gemini,groq,openrouter";
    return raw
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((s) => s === "gemini" || s === "groq" || s === "openrouter");
  },
  get AI_IMAGE_PROVIDER(): string {
    return process.env.AI_IMAGE_PROVIDER?.trim().toLowerCase() || "pollinations";
  },
  get AI_TTS_PROVIDER(): string {
    return process.env.AI_TTS_PROVIDER?.trim().toLowerCase() || "edge_tts";
  },
  get AI_CONCURRENCY_CAP(): number {
    return parsePositiveInt(process.env.AI_CONCURRENCY_CAP, 2, 1, 20);
  },
  get AI_DAILY_ORG_REQUEST_LIMIT(): number {
    return parsePositiveInt(process.env.AI_DAILY_ORG_REQUEST_LIMIT, 120, 1, 1_000_000);
  },
  get AI_DAILY_ORG_TOKEN_LIMIT(): number {
    return parsePositiveInt(process.env.AI_DAILY_ORG_TOKEN_LIMIT, 250000, 1000, 100_000_000);
  },
  get AI_REQUEST_TIMEOUT_MS(): number {
    return parsePositiveInt(process.env.AI_REQUEST_TIMEOUT_MS, 35000, 2000, 180000);
  },
  get AI_MAX_QUEUE_WAIT_MS(): number {
    return parsePositiveInt(process.env.AI_MAX_QUEUE_WAIT_MS, 45000, 500, 300000);
  },
  get AI_MAX_RETRIES(): number {
    return parsePositiveInt(process.env.AI_MAX_RETRIES, 3, 0, 8);
  },
  get AI_RETRY_BASE_MS(): number {
    return parsePositiveInt(process.env.AI_RETRY_BASE_MS, 500, 50, 30000);
  },
  get AI_RETRY_MAX_MS(): number {
    return parsePositiveInt(process.env.AI_RETRY_MAX_MS, 8000, 200, 60000);
  },
};
