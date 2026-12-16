import { connectDB } from "@/lib/db/connect";
import { LiveQuizSession } from "@/models/LiveQuizSession";
import { requireClassAccess, requireOrgContext } from "@/lib/auth/rbac";
import { buildLiveQuizSnapshot } from "@/services/live-quiz";
import { fail, handleApiError } from "@/lib/utils/api-response";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ code: string }> };

export async function GET(request: Request, context: RouteContext) {
  try {
    const user = await requireOrgContext();
    const { code } = await context.params;
    const cleanCode = code.trim().toUpperCase();

    await connectDB();
    const initialSession = await LiveQuizSession.findOne({
      code: cleanCode,
      organizationId: user.organizationId,
    });
    if (!initialSession) {
      return fail("Live quiz session not found", 404);
    }

    await requireClassAccess(user, initialSession.classId.toString());

    const encoder = new TextEncoder();
    let timer: ReturnType<typeof setInterval> | null = null;
    let lastHash = "";

    const stream = new ReadableStream({
      async start(controller) {
        const pushSnapshot = async () => {
          try {
            const latest = await LiveQuizSession.findOne({
              code: cleanCode,
              organizationId: user.organizationId,
            });
            if (!latest) return;

            const answerTotal = latest.participants.reduce(
              (sum, p) => sum + p.answers.length,
              0
            );
            const hash = `${latest.status}:${latest.currentQuestionIndex}:${latest.participants.length}:${answerTotal}:${latest.updatedAt.getTime()}`;
            if (hash === lastHash) return;
            lastHash = hash;

            const payload = await buildLiveQuizSnapshot(latest, user);
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify(payload)}\n\n`)
            );
          } catch {
            // Skip transient read errors without crashing stream
          }
        };

        await pushSnapshot();

        timer = setInterval(() => {
          void pushSnapshot();
        }, 1500);

        request.signal.addEventListener("abort", () => {
          if (timer) clearInterval(timer);
          try {
            controller.close();
          } catch {
            // Stream already closed
          }
        });
      },
      cancel() {
        if (timer) clearInterval(timer);
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
