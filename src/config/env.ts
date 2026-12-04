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
  get STORAGE_PROVIDER(): string {
    return process.env.STORAGE_PROVIDER || "local";
  },
  get UPLOAD_DIR(): string {
    return process.env.UPLOAD_DIR || "./storage/uploads";
  },
  get MAX_PDF_SIZE_BYTES(): number {
    const mb = Number(process.env.MAX_PDF_SIZE_MB || "25");
    return (Number.isFinite(mb) && mb > 0 ? mb : 25) * 1024 * 1024;
  },
  get MAX_IMAGE_SIZE_BYTES(): number {
    const mb = Number(process.env.MAX_IMAGE_SIZE_MB || "5");
    return (Number.isFinite(mb) && mb > 0 ? mb : 5) * 1024 * 1024;
  },
};
