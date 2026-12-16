import { connectDB } from "@/lib/db/connect";
import { Test } from "@/models/Test";
import { TestAttempt } from "@/models/TestAttempt";
import { ATTEMPT_STATUS, ROLES, TEST_STATUS } from "@/constants/roles";
import { getEnrolledClassIds, requirePageRole } from "@/lib/auth/rbac";
import { getTestAvailability } from "@/services/test-engine";
import {
  StudentTestsBrowser,
  type StudentTestItem,
} from "@/components/student/student-tests-browser";

export const metadata = {
  title: "Online Test Series",
};

export default async function StudentTestsPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const enrolledClassIds = await getEnrolledClassIds(
    user.id,
    user.organizationId
  );
  const tests = await Test.find({
    organizationId: user.organizationId,
    classId: { $in: enrolledClassIds },
    status: TEST_STATUS.PUBLISHED,
  })
    .sort({ startDate: -1 })
    .populate("classId", "name order")
    .populate("subjectId", "name")
    .populate("chapterIds", "title")
    .lean();

  const attempts = await TestAttempt.find({
    organizationId: user.organizationId,
    studentId: user.id,
    testId: { $in: tests.map((t) => t._id) },
  })
    .select("testId status")
    .lean();

  const attemptMap = new Map<string, { completed: number; inProgress: boolean }>();
  for (const a of attempts) {
    const tid = a.testId.toString();
    const cur = attemptMap.get(tid) ?? { completed: 0, inProgress: false };
    if (a.status === ATTEMPT_STATUS.IN_PROGRESS) cur.inProgress = true;
    else cur.completed += 1;
    attemptMap.set(tid, cur);
  }

  const serializedTests: StudentTestItem[] = tests.map((test) => {
    const tid = test._id.toString();
    const cls = test.classId as unknown as {
      _id?: { toString(): string };
      name?: string;
      order?: number;
    } | null;
    const sub = test.subjectId as unknown as {
      _id?: { toString(): string };
      name?: string;
    } | null;
    const chapterTitles = (
      (test.chapterIds as unknown as Array<{ title?: string }> | undefined) ?? []
    )
      .map((c) => c?.title)
      .filter((t): t is string => Boolean(t));
    const info = attemptMap.get(tid) ?? { completed: 0, inProgress: false };

    return {
      _id: tid,
      title: test.title,
      description: test.description || "",
      classId: cls?._id?.toString() || "",
      className: cls?.name || "Class",
      subjectId: sub?._id?.toString() || "",
      subjectName: sub?.name || "Subject",
      availability: getTestAvailability(test),
      durationMinutes: test.durationMinutes,
      questionCount: test.questionIds.length,
      totalMarks: test.totalMarks,
      passingMarks: test.passingMarks,
      enableNegativeMarking: test.enableNegativeMarking,
      chapterNames: chapterTitles,
      startDate: new Date(test.startDate).toISOString(),
      endDate: new Date(test.endDate).toISOString(),
      maxAttempts: test.maxAttempts,
      completedAttempts: info.completed,
      inProgress: info.inProgress,
    };
  });

  return <StudentTestsBrowser tests={serializedTests} />;
}
