import { connectDB } from "@/lib/db/connect";
import { TestAttempt } from "@/models/TestAttempt";
import { requireRole } from "@/lib/auth/rbac";
import { saveAnswersSchema } from "@/lib/validations/test";
import { ATTEMPT_STATUS, ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { isValidObjectId } from "@/lib/utils/sanitize";
import { finalizeAndScoreAttempt } from "@/services/test-engine";
import { dispatchOrganizationWebhook } from "@/lib/webhooks/dispatcher";

type RouteContext = { params: Promise<{ attemptId: string }> };

export async function POST(request: Request, context: RouteContext) {
  try {
    const user = await requireRole([ROLES.STUDENT]);
    const rate = checkRateLimit(`attempt-submit:${user.id}`, 15, 60_000);
    if (!rate.allowed) {
      return fail("Too many submission requests", 429);
    }

    const { attemptId } = await context.params;
    if (!isValidObjectId(attemptId)) return fail("Invalid attempt ID", 400);

    const body = await request.json().catch(() => ({}));
    const isAuto = Boolean(body?.autoSubmit);
    const parsedAnswers = body?.answers
      ? saveAnswersSchema.parse({ answers: body.answers }).answers
      : undefined;

    await connectDB();
    const attempt = await TestAttempt.findOne({
      _id: attemptId,
      organizationId: user.organizationId,
    });
    if (!attempt) return fail("Attempt not found", 404);
    if (attempt.studentId.toString() !== user.id) {
      return fail("Forbidden", 403);
    }

    if (attempt.status !== ATTEMPT_STATUS.IN_PROGRESS) {
      return ok(attempt, "Attempt already submitted");
    }

    const finalStatus =
      isAuto || new Date() >= attempt.expiresAt
        ? ATTEMPT_STATUS.AUTO_SUBMITTED
        : ATTEMPT_STATUS.SUBMITTED;

    const scored = await finalizeAndScoreAttempt(
      attempt,
      finalStatus,
      parsedAnswers
    );

    void dispatchOrganizationWebhook(user.organizationId, "test.submitted", {
      attemptId: scored._id.toString(),
      testId: scored.testId.toString(),
      studentId: scored.studentId.toString(),
      obtainedMarks: scored.obtainedMarks,
      totalMarks: scored.totalMarks,
      percentage: scored.percentage,
      isPassed: scored.isPassed,
      status: scored.status,
    }).catch(() => {});

    return ok(scored, "Test submitted and evaluated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
