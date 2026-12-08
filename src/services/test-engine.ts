import mongoose from "mongoose";
import { Test, type ITest } from "@/models/Test";
import { Question, type IQuestion } from "@/models/Question";
import {
  type IAttemptAnswer,
  type ITestAttempt,
} from "@/models/TestAttempt";
import { Notification } from "@/models/Notification";
import { ATTEMPT_STATUS, NOTIFICATION_TYPES } from "@/constants/roles";
import { ApiHttpError } from "@/lib/utils/api-response";

function setsEqual(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const sa = new Set(a);
  if (sa.size !== b.length) return false;
  for (const item of b) {
    if (!sa.has(item)) return false;
  }
  return true;
}

export function shuffleIds(ids: mongoose.Types.ObjectId[]): mongoose.Types.ObjectId[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Evaluates a TestAttempt completely on the server using stored Question correctAnswers.
 * Never trusts any score or correctness values from the client.
 */
export async function finalizeAndScoreAttempt(
  attempt: ITestAttempt,
  status: "SUBMITTED" | "AUTO_SUBMITTED",
  incomingAnswers?: Array<{
    questionId: string;
    selectedOptions: string[];
    markedForReview: boolean;
  }>
): Promise<ITestAttempt> {
  if (attempt.status !== ATTEMPT_STATUS.IN_PROGRESS) {
    return attempt;
  }

  const test = await Test.findOne({
    _id: attempt.testId,
    organizationId: attempt.organizationId,
  }).lean();
  if (!test) {
    throw new ApiHttpError("Test not found", 404);
  }

  const validQuestionSet = new Set(
    attempt.questionOrder.map((qId) => qId.toString())
  );

  // Merge incoming answers if provided before scoring
  if (incomingAnswers && incomingAnswers.length > 0) {
    const sanitized: IAttemptAnswer[] = [];
    for (const ans of incomingAnswers) {
      if (validQuestionSet.has(ans.questionId)) {
        sanitized.push({
          questionId: new mongoose.Types.ObjectId(ans.questionId),
          selectedOptions: Array.from(new Set(ans.selectedOptions)),
          markedForReview: Boolean(ans.markedForReview),
        });
      }
    }
    attempt.answers = sanitized;
  }

  const questions = await Question.find({
    _id: { $in: attempt.questionOrder },
    organizationId: attempt.organizationId,
  })
    .select("+correctAnswers")
    .lean();

  const questionMap = new Map<string, IQuestion>(
    questions.map((q) => [q._id.toString(), q as unknown as IQuestion])
  );
  const answerMap = new Map<string, string[]>(
    attempt.answers.map((a) => [a.questionId.toString(), a.selectedOptions || []])
  );

  let totalMarks = 0;
  let rawObtained = 0;
  let attemptedCount = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  for (const qId of attempt.questionOrder) {
    const q = questionMap.get(qId.toString());
    if (!q) continue;

    totalMarks += q.marks;
    const selected = answerMap.get(qId.toString()) || [];

    if (selected.length === 0) {
      unansweredCount += 1;
      continue;
    }

    attemptedCount += 1;
    if (setsEqual(selected, q.correctAnswers || [])) {
      correctCount += 1;
      rawObtained += q.marks;
    } else {
      incorrectCount += 1;
      if (test.enableNegativeMarking && q.negativeMarks > 0) {
        rawObtained -= q.negativeMarks;
      }
    }
  }

  const obtainedMarks = Math.max(0, Number(rawObtained.toFixed(2)));
  const percentage =
    totalMarks > 0
      ? Number(((obtainedMarks / totalMarks) * 100).toFixed(2))
      : 0;
  const now = new Date();
  const effectiveEnd = now > attempt.expiresAt ? attempt.expiresAt : now;
  const timeTakenSeconds = Math.max(
    1,
    Math.min(
      test.durationMinutes * 60,
      Math.round((effectiveEnd.getTime() - attempt.startedAt.getTime()) / 1000)
    )
  );

  attempt.status = status;
  attempt.submittedAt = now;
  attempt.timeTakenSeconds = timeTakenSeconds;
  attempt.totalQuestions = attempt.questionOrder.length;
  attempt.attemptedCount = attemptedCount;
  attempt.correctCount = correctCount;
  attempt.incorrectCount = incorrectCount;
  attempt.unansweredCount = unansweredCount;
  attempt.totalMarks = Number(totalMarks.toFixed(2));
  attempt.obtainedMarks = obtainedMarks;
  attempt.percentage = percentage;
  attempt.isPassed = obtainedMarks >= test.passingMarks;

  await attempt.save();

  await Notification.create({
    organizationId: attempt.organizationId,
    recipientId: attempt.studentId,
    classId: test.classId,
    type: NOTIFICATION_TYPES.RESULT,
    title: `Result Published: ${test.title}`,
    message: `You scored ${obtainedMarks}/${attempt.totalMarks} (${percentage.toFixed(1)}%).`,
    link: `/student/results/${attempt._id.toString()}`,
  });

  return attempt;
}

export async function recomputeTestTotalMarks(
  testId: string,
  organizationId?: string
): Promise<number> {
  const test = await Test.findOne({
    _id: testId,
    ...(organizationId ? { organizationId } : {}),
  });
  if (!test) return 0;
  const questions = await Question.find({
    _id: { $in: test.questionIds },
    organizationId: test.organizationId,
  })
    .select("marks")
    .lean();
  const total = questions.reduce((sum, q) => sum + (q.marks || 0), 0);
  test.totalMarks = Number(total.toFixed(2));
  await test.save();
  return test.totalMarks;
}

export function sanitizeQuestionsForStudent(
  questions: Array<IQuestion | Record<string, unknown>>,
  orderIds: mongoose.Types.ObjectId[]
) {
  const map = new Map(
    questions.map((q) => [String((q as { _id: unknown })._id), q])
  );
  return orderIds
    .map((id) => map.get(id.toString()))
    .filter((q): q is NonNullable<typeof q> => Boolean(q))
    .map((q) => {
      const doc = q as unknown as {
        _id: { toString(): string };
        questionText: string;
        questionImage?: string;
        type: string;
        options: Array<{ id: string; text: string }>;
        marks: number;
        negativeMarks: number;
      };
      return {
        _id: doc._id.toString(),
        questionText: doc.questionText,
        questionImage: doc.questionImage,
        type: doc.type,
        options: doc.options,
        marks: doc.marks,
        negativeMarks: doc.negativeMarks,
      };
    });
}

export type TestAvailability = "LIVE" | "UPCOMING" | "ENDED" | "UNAVAILABLE";

export function getTestAvailability(test: Pick<ITest, "status" | "startDate" | "endDate" | "questionIds">): TestAvailability {
  if (test.status !== "PUBLISHED" || !test.questionIds || test.questionIds.length === 0) {
    return "UNAVAILABLE";
  }
  const now = Date.now();
  const start = new Date(test.startDate).getTime();
  const end = new Date(test.endDate).getTime();
  if (now < start) return "UPCOMING";
  if (now > end) return "ENDED";
  return "LIVE";
}
