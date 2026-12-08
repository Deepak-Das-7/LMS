import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { TestAttempt } from "@/models/TestAttempt";
import { Test } from "@/models/Test";
import { Question } from "@/models/Question";
import { requireAuth, requireRole } from "@/lib/auth/rbac";
import { saveAnswersSchema } from "@/lib/validations/test";
import { ATTEMPT_STATUS, ROLES, STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { isValidObjectId } from "@/lib/utils/sanitize";
import { finalizeAndScoreAttempt } from "@/services/test-engine";

type RouteContext = { params: Promise<{ attemptId: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { attemptId } = await context.params;
    if (!isValidObjectId(attemptId)) return fail("Invalid attempt ID", 400);

    await connectDB();
    const attemptDoc = await TestAttempt.findOne({
      _id: attemptId,
      organizationId: user.organizationId,
    });
    if (!attemptDoc) return fail("Attempt not found", 404);

    if (
      user.role === ROLES.STUDENT &&
      attemptDoc.studentId.toString() !== user.id
    ) {
      return fail("Forbidden", 403);
    }

    // Auto-submit if expired while in progress
    const attempt =
      attemptDoc.status === ATTEMPT_STATUS.IN_PROGRESS &&
      new Date() >= attemptDoc.expiresAt
        ? await finalizeAndScoreAttempt(
            attemptDoc,
            ATTEMPT_STATUS.AUTO_SUBMITTED
          )
        : attemptDoc;

    const test = await Test.findOne({
      _id: attempt.testId,
      organizationId: user.organizationId,
    })
      .populate("classId", "name")
      .populate("subjectId", "name")
      .lean();
    if (!test) return fail("Test not found", 404);

    if (attempt.status === ATTEMPT_STATUS.IN_PROGRESS) {
      return fail("Test attempt is still in progress", 400);
    }

    const isStaff = STAFF_ROLES.includes(user.role);
    if (!isStaff && !test.showResultsImmediately) {
      return ok(
        {
          attempt: {
            _id: attempt._id.toString(),
            status: attempt.status,
            submittedAt: attempt.submittedAt,
            resultsHidden: true,
          },
          test: { _id: test._id.toString(), title: test.title },
          review: [],
        },
        "Test submitted. Results will be released by your teacher."
      );
    }

    let review: Array<Record<string, unknown>> = [];
    if (isStaff || test.allowAnswerReview) {
      const questions = await Question.find({
        _id: { $in: attempt.questionOrder },
        organizationId: user.organizationId,
      })
        .select("+correctAnswers")
        .lean();
      const qMap = new Map(questions.map((q) => [q._id.toString(), q]));
      const aMap = new Map(
        attempt.answers.map((a) => [a.questionId.toString(), a])
      );

      review = attempt.questionOrder
        .map((qid) => {
          const q = qMap.get(qid.toString());
          if (!q) return null;
          const ans = aMap.get(qid.toString());
          const selected = ans?.selectedOptions || [];
          const correct = q.correctAnswers || [];
          const isCorrect =
            selected.length === correct.length &&
            selected.every((s) => correct.includes(s));

          return {
            questionId: q._id.toString(),
            questionText: q.questionText,
            questionImage: q.questionImage,
            type: q.type,
            options: q.options,
            selectedOptions: selected,
            correctAnswers: correct,
            isCorrect,
            isUnanswered: selected.length === 0,
            marks: q.marks,
            negativeMarks: test.enableNegativeMarking ? q.negativeMarks : 0,
            explanation: q.explanation,
          };
        })
        .filter((r): r is NonNullable<typeof r> => Boolean(r));
    }

    return ok(
      {
        attempt,
        test,
        review,
      },
      "Attempt result fetched successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * Autosaves student's selected options & review flags during an IN_PROGRESS attempt.
 */
export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireRole([ROLES.STUDENT]);
    const rate = checkRateLimit(`attempt-save:${user.id}`, 120, 60_000);
    if (!rate.allowed) {
      return fail("Too many autosave requests", 429);
    }

    const { attemptId } = await context.params;
    if (!isValidObjectId(attemptId)) return fail("Invalid attempt ID", 400);

    const body = await request.json();
    const parsed = saveAnswersSchema.parse(body);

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
      return fail("Attempt has already been submitted", 409);
    }

    // 10s grace buffer for network latency; if past expiry, auto-submit immediately
    if (Date.now() > attempt.expiresAt.getTime() + 10_000) {
      const finalized = await finalizeAndScoreAttempt(
        attempt,
        ATTEMPT_STATUS.AUTO_SUBMITTED
      );
      return ok(
        { expired: true, status: finalized.status },
        "Time expired; attempt was auto-submitted"
      );
    }

    const validIds = new Set(attempt.questionOrder.map((id) => id.toString()));
    attempt.answers = parsed.answers
      .filter((a) => validIds.has(a.questionId))
      .map((a) => ({
        questionId: new mongoose.Types.ObjectId(a.questionId),
        selectedOptions: Array.from(new Set(a.selectedOptions)),
        markedForReview: Boolean(a.markedForReview),
      }));

    await attempt.save();

    return ok({ savedAt: new Date().toISOString() }, "Answers saved");
  } catch (error) {
    return handleApiError(error);
  }
}
