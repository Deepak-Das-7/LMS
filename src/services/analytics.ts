import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { Enrollment } from "@/models/Enrollment";
import { Test } from "@/models/Test";
import { TestAttempt } from "@/models/TestAttempt";
import { Question } from "@/models/Question";
import { Chapter } from "@/models/Chapter";
import { ATTEMPT_STATUS, ENROLLMENT_STATUS, ROLES, USER_STATUS } from "@/constants/roles";
import { isValidObjectId } from "@/lib/utils/sanitize";

export interface TeacherAnalyticsV2Data {
  funnel: {
    registeredStudents: number;
    activeStudents: number;
    enrolledStudents: number;
    testedStudents: number;
    activeRatePct: number;
    testParticipationPct: number;
  };
  chapterHeatmap: Array<{
    chapterId: string;
    chapterTitle: string;
    subjectName: string;
    accuracyPct: number;
    responses: number;
    level: "STRONG" | "MODERATE" | "WEAK";
  }>;
  testOptions: Array<{ _id: string; title: string; attemptsCount: number }>;
  selectedTestId: string;
  itemAnalysis: Array<{
    questionId: string;
    questionText: string;
    type: string;
    difficulty: string;
    responses: number;
    difficultyIndex: number;
    discriminationIndex: number;
    verdict: "STRONG" | "REVIEW" | "TOO_EASY" | "TOO_HARD";
  }>;
  insights: string[];
}

export async function getTeacherAnalyticsV2(
  organizationId: string,
  requestedTestId?: string
): Promise<TeacherAnalyticsV2Data> {
  await connectDB();

  const orgObjectId = new mongoose.Types.ObjectId(organizationId);

  const [
    registeredStudents,
    activeStudents,
    enrolledStudentIds,
    testedStudentIds,
    testsWithCounts,
    recentAttempts,
  ] = await Promise.all([
    User.countDocuments({ organizationId, role: ROLES.STUDENT }),
    User.countDocuments({
      organizationId,
      role: ROLES.STUDENT,
      status: USER_STATUS.ACTIVE,
    }),
    Enrollment.distinct("studentId", {
      organizationId,
      status: ENROLLMENT_STATUS.ACTIVE,
    }),
    TestAttempt.distinct("studentId", {
      organizationId,
      status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
    }),
    TestAttempt.aggregate<{ _id: mongoose.Types.ObjectId; count: number }>([
      {
        $match: {
          organizationId: orgObjectId,
          status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
        },
      },
      { $group: { _id: "$testId", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 20 },
    ]),
    TestAttempt.find({
      organizationId,
      status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
    })
      .sort({ submittedAt: -1 })
      .limit(120)
      .select("answers")
      .lean(),
  ]);

  const testIds = testsWithCounts.map((t) => t._id);
  const testDocs =
    testIds.length > 0
      ? await Test.find({ _id: { $in: testIds }, organizationId })
          .select("_id title")
          .lean()
      : [];
  const testTitleMap = new Map(testDocs.map((t) => [t._id.toString(), t.title]));

  const testOptions = testsWithCounts
    .map((t) => ({
      _id: t._id.toString(),
      title: testTitleMap.get(t._id.toString()) || "Assessment",
      attemptsCount: t.count,
    }))
    .filter((t) => Boolean(t.title));

  const selectedTestId =
    requestedTestId && isValidObjectId(requestedTestId)
      ? requestedTestId
      : testOptions[0]?._id || "";

  // 1) Chapter Difficulty Heatmap
  const heatQuestionIds = Array.from(
    new Set(
      recentAttempts.flatMap((a) =>
        (a.answers || []).map((ans) => ans.questionId.toString())
      )
    )
  );
  const heatQuestions =
    heatQuestionIds.length > 0
      ? await Question.find({ _id: { $in: heatQuestionIds }, organizationId })
          .select("+correctAnswers _id chapterId subjectId")
          .populate("subjectId", "name")
          .lean()
      : [];
  const hqMap = new Map(heatQuestions.map((q) => [q._id.toString(), q]));

  const chapterIds = Array.from(
    new Set(
      heatQuestions
        .map((q) => q.chapterId?.toString())
        .filter((id): id is string => Boolean(id))
    )
  );
  const chapterDocs =
    chapterIds.length > 0
      ? await Chapter.find({ _id: { $in: chapterIds }, organizationId })
          .select("_id title")
          .lean()
      : [];
  const chapterTitleMap = new Map(
    chapterDocs.map((c) => [c._id.toString(), c.title])
  );

  const chapterBuckets = new Map<
    string,
    { title: string; subjectName: string; correct: number; total: number }
  >();

  for (const att of recentAttempts) {
    for (const ans of att.answers || []) {
      const q = hqMap.get(ans.questionId.toString());
      if (!q || !q.chapterId) continue;
      const chId = q.chapterId.toString();
      const chTitle = chapterTitleMap.get(chId);
      if (!chTitle) continue;
      const sName =
        typeof q.subjectId === "object" && q.subjectId
          ? (q.subjectId as { name?: string }).name || "Subject"
          : "Subject";

      const selected = ans.selectedOptions || [];
      const correct = q.correctAnswers || [];
      const ok =
        selected.length === correct.length &&
        selected.every((s) => correct.includes(s));

      const bucket = chapterBuckets.get(chId) ?? {
        title: chTitle,
        subjectName: sName,
        correct: 0,
        total: 0,
      };
      bucket.total += 1;
      if (ok) bucket.correct += 1;
      chapterBuckets.set(chId, bucket);
    }
  }

  const chapterHeatmap = Array.from(chapterBuckets.entries())
    .map(([chapterId, st]) => {
      const accuracyPct = Math.round((st.correct / Math.max(1, st.total)) * 100);
      return {
        chapterId,
        chapterTitle: st.title,
        subjectName: st.subjectName,
        accuracyPct,
        responses: st.total,
        level: (accuracyPct >= 75
          ? "STRONG"
          : accuracyPct >= 50
            ? "MODERATE"
            : "WEAK") as "STRONG" | "MODERATE" | "WEAK",
      };
    })
    .sort((a, b) => a.accuracyPct - b.accuracyPct)
    .slice(0, 12);

  // 2) Test Item Analysis (Difficulty p & Discrimination Index D)
  let itemAnalysis: TeacherAnalyticsV2Data["itemAnalysis"] = [];
  if (selectedTestId) {
    const testAttempts = await TestAttempt.find({
      organizationId,
      testId: selectedTestId,
      status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
    })
      .sort({ percentage: -1 })
      .select("answers percentage questionOrder")
      .lean();

    if (testAttempts.length > 0) {
      const n = testAttempts.length;
      const groupSize = Math.max(1, Math.round(n * 0.27));
      const topGroup = testAttempts.slice(0, groupSize);
      const bottomGroup = testAttempts.slice(Math.max(0, n - groupSize));

      const qIds = Array.from(
        new Set(
          testAttempts.flatMap((a) =>
            (a.questionOrder || []).map((id) => id.toString())
          )
        )
      );
      const testQuestions = await Question.find({
        _id: { $in: qIds },
        organizationId,
      })
        .select("+correctAnswers _id questionText type difficulty")
        .lean();

      const scoreGroup = (group: typeof testAttempts, qId: string, correct: string[]) => {
        let hits = 0;
        let count = 0;
        for (const att of group) {
          const ans = (att.answers || []).find((a) => a.questionId.toString() === qId);
          if (!ans) {
            count += 1;
            continue;
          }
          count += 1;
          const sel = ans.selectedOptions || [];
          if (sel.length === correct.length && sel.every((s) => correct.includes(s))) {
            hits += 1;
          }
        }
        return count > 0 ? hits / count : 0;
      };

      itemAnalysis = testQuestions.map((q) => {
        const qId = q._id.toString();
        const correct = q.correctAnswers || [];
        const pAll = scoreGroup(testAttempts, qId, correct);
        const pTop = scoreGroup(topGroup, qId, correct);
        const pBottom = scoreGroup(bottomGroup, qId, correct);
        const discriminationIndex = Number((pTop - pBottom).toFixed(2));
        const difficultyIndex = Number(pAll.toFixed(2));

        let verdict: "STRONG" | "REVIEW" | "TOO_EASY" | "TOO_HARD" = "STRONG";
        if (n >= 2 && discriminationIndex < 0.1 && difficultyIndex < 0.9) {
          verdict = "REVIEW";
        } else if (difficultyIndex >= 0.92) {
          verdict = "TOO_EASY";
        } else if (difficultyIndex <= 0.25) {
          verdict = "TOO_HARD";
        }

        return {
          questionId: qId,
          questionText: q.questionText,
          type: q.type,
          difficulty: q.difficulty,
          responses: n,
          difficultyIndex,
          discriminationIndex,
          verdict,
        };
      });
    }
  }

  const insights: string[] = [];
  const weakCh = chapterHeatmap.find((c) => c.level === "WEAK");
  if (weakCh) {
    insights.push(
      `Revision suggested: "${weakCh.chapterTitle}" (${weakCh.subjectName}) shows ${weakCh.accuracyPct}% student accuracy across ${weakCh.responses} responses.`
    );
  }
  const reviewQs = itemAnalysis.filter((i) => i.verdict === "REVIEW").length;
  if (reviewQs > 0) {
    insights.push(
      `${reviewQs} test question(s) show low discrimination (D < 0.10) between top and bottom scorers — consider reviewing distractors.`
    );
  }
  const activeRatePct =
    registeredStudents > 0
      ? Math.round((enrolledStudentIds.length / registeredStudents) * 100)
      : 0;
  const testParticipationPct =
    enrolledStudentIds.length > 0
      ? Math.min(
          100,
          Math.round((testedStudentIds.length / enrolledStudentIds.length) * 100)
        )
      : 0;
  if (enrolledStudentIds.length > testedStudentIds.length) {
    insights.push(
      `${enrolledStudentIds.length - testedStudentIds.length} enrolled student(s) have not submitted a test yet.`
    );
  }

  return {
    funnel: {
      registeredStudents,
      activeStudents,
      enrolledStudents: enrolledStudentIds.length,
      testedStudents: testedStudentIds.length,
      activeRatePct,
      testParticipationPct,
    },
    chapterHeatmap,
    testOptions,
    selectedTestId,
    itemAnalysis,
    insights,
  };
}
