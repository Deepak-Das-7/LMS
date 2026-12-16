export function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.trim().length === 0) {
    throw new Error(
      `Missing required environment variable: ${name}. Check your .env.local or .env configuration.`
    );
  }
  return value;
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
  get GEMINI_API_KEY(): string {
    return process.env.GEMINI_API_KEY?.trim() || "";
  },
  get GROQ_API_KEY(): string {
    return process.env.GROQ_API_KEY?.trim() || "";
  },
  get OPENROUTER_API_KEY(): string {
    return process.env.OPENROUTER_API_KEY?.trim() || "";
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
  get YOUTUBE_API_KEY(): string {
    return process.env.YOUTUBE_API_KEY?.trim() || "";
  },
  get HF_TOKEN(): string {
    return process.env.HF_TOKEN?.trim() || "";
  },
  get HEYGEN_API_KEY(): string {
    return process.env.HEYGEN_API_KEY?.trim() || "";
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
    const n = Number(process.env.AI_CONCURRENCY_CAP || "2");
    return Number.isFinite(n) && n >= 1 && n <= 10 ? Math.floor(n) : 2;
  },
  get AI_DAILY_ORG_REQUEST_LIMIT(): number {
    const n = Number(process.env.AI_DAILY_ORG_REQUEST_LIMIT || "120");
    return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 120;
  },
  get AI_DAILY_ORG_TOKEN_LIMIT(): number {
    const n = Number(process.env.AI_DAILY_ORG_TOKEN_LIMIT || "250000");
    return Number.isFinite(n) && n >= 1000 ? Math.floor(n) : 250000;
  },
};
