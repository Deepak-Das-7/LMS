import { requireOrgContext } from "@/lib/auth/rbac";
import { aiTtsSchema } from "@/lib/validations/nextgen";
import { aiRouter, recordAiAuditLog } from "@/lib/ai/router";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { fail, handleApiError } from "@/lib/utils/api-response";

export async function POST(request: Request) {
  try {
    const user = await requireOrgContext();
    const rate = checkRateLimit(`ai-tts:${user.id}`, 12, 60_000);
    if (!rate.allowed) {
      return fail(
        `Speech rate limit reached. Try again in ${rate.retryAfterSeconds}s.`,
        429
      );
    }

    const body = await request.json();
    const parsed = aiTtsSchema.parse(body);

    const start = Date.now();
    const result = await aiRouter.tts({
      text: parsed.text,
      voice: parsed.voice,
      ctx: {
        organizationId: user.organizationId,
        actorId: user.id,
        actorRole: user.role,
        task: "ai-tts",
      },
    });

    await recordAiAuditLog({
      ctx: {
        organizationId: user.organizationId,
        actorId: user.id,
        actorRole: user.role,
        task: "ai-tts",
      },
      action: "AI_TTS",
      provider: result.provider,
      model: parsed.voice || "default",
      latencyMs: Date.now() - start,
      success: true,
    });

    return new Response(new Uint8Array(result.buffer), {
      status: 200,
      headers: {
        "Content-Type": result.mimeType,
        "Cache-Control": "no-store",
        "X-AI-TTS-Provider": result.provider,
        "X-AI-Experimental": "true",
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
