import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { TestAttempt } from "@/models/TestAttempt";
import { Question } from "@/models/Question";
import { ATTEMPT_STATUS, DIFFICULTY_LEVELS, type DifficultyLevel } from "@/constants/roles";

export interface WeakTopicSummary {
  subjectId: string;
  subjectName: string;
  accuracyPct: number;
  incorrectCount: number;
  totalSeen: number;
}

export async function getWeakTopicsForStudent({
  organizationId,
  studentId,
  allowedClassIds,
}: {
  organizationId: string;
  studentId: string;
  allowedClassIds: mongoose.Types.ObjectId[];
}): Promise<{
  weakTopics: WeakTopicSummary[];
  recommendedDifficulty: DifficultyLevel;
}> {
  await connectDB();

  const attempts = await TestAttempt.find({
    organizationId,
    studentId,
    status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
  })
    .sort({ submittedAt: -1 })
    .limit(12)
    .select("answers percentage")
    .lean();

  if (attempts.length === 0) {
    return { weakTopics: [], recommendedDifficulty: DIFFICULTY_LEVELS.MEDIUM };
  }

  const questionIds = Array.from(
    new Set(
      attempts.flatMap((a) => (a.answers || []).map((ans) => ans.questionId.toString()))
    )
  );

  const questions =
    questionIds.length > 0
      ? await Question.find({
          _id: { $in: questionIds },
          organizationId,
          classId: { $in: allowedClassIds },
        })
          .select("+correctAnswers _id subjectId")
          .populate("subjectId", "name")
          .lean()
      : [];

  const qMap = new Map(questions.map((q) => [q._id.toString(), q]));
  const statsBySubject = new Map<
    string,
    { subjectName: string; correct: number; total: number }
  >();

  for (const att of attempts) {
    for (const ans of att.answers || []) {
      const q = qMap.get(ans.questionId.toString());
      if (!q) continue;
      const subObj = q.subjectId as unknown as {
        _id?: { toString(): string };
        name?: string;
      } | null;
      const sid = subObj?._id?.toString() || "";
      if (!sid) continue;

      const selected = ans.selectedOptions || [];
      const correct = q.correctAnswers || [];
      const isCorrect =
        selected.length === correct.length &&
        selected.every((s) => correct.includes(s));

      const bucket = statsBySubject.get(sid) ?? {
        subjectName: subObj?.name || "Subject",
        correct: 0,
        total: 0,
      };
      bucket.total += 1;
      if (isCorrect) bucket.correct += 1;
      statsBySubject.set(sid, bucket);
    }
  }

  const weakTopics: WeakTopicSummary[] = Array.from(statsBySubject.entries())
    .map(([subjectId, st]) => ({
      subjectId,
      subjectName: st.subjectName,
      accuracyPct: st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0,
      incorrectCount: st.total - st.correct,
      totalSeen: st.total,
    }))
    .sort((a, b) => a.accuracyPct - b.accuracyPct)
    .slice(0, 5);

  const recentAvg =
    attempts.reduce((s, a) => s + a.percentage, 0) / attempts.length;
  const recommendedDifficulty: DifficultyLevel =
    recentAvg >= 80
      ? DIFFICULTY_LEVELS.HARD
      : recentAvg >= 50
        ? DIFFICULTY_LEVELS.MEDIUM
        : DIFFICULTY_LEVELS.EASY;

  return { weakTopics, recommendedDifficulty };
}

export function stepAdaptiveDifficulty(
  current: DifficultyLevel,
  streak: number,
  wasCorrect: boolean
): DifficultyLevel {
  if (wasCorrect) {
    if (current === DIFFICULTY_LEVELS.EASY && streak >= 2) {
      return DIFFICULTY_LEVELS.MEDIUM;
    }
    if (current === DIFFICULTY_LEVELS.MEDIUM && streak >= 2) {
      return DIFFICULTY_LEVELS.HARD;
    }
    return current;
  }
  if (current === DIFFICULTY_LEVELS.HARD) return DIFFICULTY_LEVELS.MEDIUM;
  if (current === DIFFICULTY_LEVELS.MEDIUM) return DIFFICULTY_LEVELS.EASY;
  return DIFFICULTY_LEVELS.EASY;
}
