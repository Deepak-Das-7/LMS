export { FREE_PROVIDER_DEFAULT_MODELS } from "@/lib/ai/config";
import { env } from "@/config/env";
import type { LlmProviderName } from "@/lib/ai/types";

export function isProviderConfigured(provider: LlmProviderName): boolean {
  if (provider === "gemini") return env.GEMINI_API_KEYS.length > 0;
  if (provider === "groq") return env.GROQ_API_KEYS.length > 0;
  if (provider === "openrouter") return env.OPENROUTER_API_KEYS.length > 0;
  return false;
}
