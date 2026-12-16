import { requireOrgContext } from "@/lib/auth/rbac";
import { aiRouter } from "@/lib/ai/router";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";

const MAX_AUDIO_BYTES = 4 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const user = await requireOrgContext();
    const rate = checkRateLimit(`ai-stt:${user.id}`, 10, 60_000);
    if (!rate.allowed) {
      return fail(
        `Speech transcription limit reached. Try again in ${rate.retryAfterSeconds}s.`,
        429
      );
    }

    const formData = await request.formData();
    const audioFile = formData.get("audio");
    if (!(audioFile instanceof File)) {
      return fail("Audio file field 'audio' is required", 400);
    }
    if (audioFile.size > MAX_AUDIO_BYTES) {
      return fail("Audio clip must be under 4 MB", 400);
    }

    const buffer = Buffer.from(await audioFile.arrayBuffer());
    const result = await aiRouter.stt({
      audioBuffer: buffer,
      mimeType: audioFile.type || "audio/webm",
      fileName: audioFile.name || "question.webm",
      ctx: {
        organizationId: user.organizationId,
        actorId: user.id,
        actorRole: user.role,
        task: "ai-stt",
      },
    });

    return ok(result, "Audio transcribed cleanly");
  } catch (error) {
    return handleApiError(error);
  }
}
