import {
  StudentProgressDashboard,
  type ClassFilterOption,
  type SubjectProgressRow,
} from "@/components/student/student-progress-dashboard";
import type { StudentScorePoint } from "@/components/dashboard/student-progress-chart";
import { connectDB } from "@/lib/db/connect";
import { Enrollment } from "@/models/Enrollment";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Book } from "@/models/Book";
import { TestAttempt } from "@/models/TestAttempt";
import {
  ATTEMPT_STATUS,
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  ROLES,
} from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { buildChapterConfidenceMap } from "@/lib/student/confidence";

export const metadata = {
  title: "Learning Progress",
};

export default async function StudentProgressPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const enrollments = await Enrollment.find({
    organizationId: user.organizationId,
    studentId: user.id,
    status: ENROLLMENT_STATUS.ACTIVE,
  })
    .populate("classId", "name status")
    .lean();

  const classOptions: ClassFilterOption[] = enrollments
    .map((e) => {
      const c = e.classId as unknown as {
        _id?: { toString(): string };
        name?: string;
        status?: string;
      } | null;
      return c?._id && c.status === ENTITY_STATUS.ACTIVE
        ? { _id: c._id.toString(), name: c.name || "Class" }
        : null;
    })
    .filter((c): c is ClassFilterOption => Boolean(c));

  const classIds = enrollments.map((e) => e.classId);
  const completedNoteIds = new Set(
    enrollments.flatMap((e) => (e.completedNotes || []).map((id) => id.toString()))
  );
  const completedVideoIds = new Set(
    enrollments.flatMap((e) => (e.completedVideos || []).map((id) => id.toString()))
  );
  const confidenceMap = enrollments.reduce<
    ReturnType<typeof buildChapterConfidenceMap>
  >((acc, e) => Object.assign(acc, buildChapterConfidenceMap(e.chapterConfidence)), {});

  const [subjects, chapters, notes, videos, books, attempts] = await Promise.all([
    Subject.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      status: ENTITY_STATUS.ACTIVE,
    })
      .populate("classId", "name")
      .sort({ order: 1, name: 1 })
      .lean(),
    Chapter.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .sort({ order: 1, createdAt: 1 })
      .select("_id title subjectId")
      .lean(),
    Note.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .select("_id subjectId chapterId")
      .lean(),
    Video.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .select("_id subjectId chapterId")
      .lean(),
    Book.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .select("_id subjectId")
      .lean(),
    TestAttempt.find({
      organizationId: user.organizationId,
      studentId: user.id,
      status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
    })
      .sort({ submittedAt: 1 })
      .populate("testId", "title showResultsImmediately")
      .lean(),
  ]);

  const publishedNoteIds = new Set(notes.map((n) => n._id.toString()));
  const publishedVideoIds = new Set(videos.map((v) => v._id.toString()));
  const donePublishedNoteCount = [...completedNoteIds].filter((id) =>
    publishedNoteIds.has(id)
  ).length;
  const donePublishedVideoCount = [...completedVideoIds].filter((id) =>
    publishedVideoIds.has(id)
  ).length;

  const subjectRows: SubjectProgressRow[] = subjects.map((sub) => {
    const sid = sub._id.toString();
    const subNotes = notes.filter((n) => n.subjectId.toString() === sid);
    const subVideos = videos.filter((v) => v.subjectId.toString() === sid);
    const subBooks = books.filter((b) => b.subjectId?.toString() === sid);
    const subChapters = chapters.filter((ch) => ch.subjectId.toString() === sid);

    const doneNotes = subNotes.filter((n) =>
      completedNoteIds.has(n._id.toString())
    ).length;
    const doneVideos = subVideos.filter((v) =>
      completedVideoIds.has(v._id.toString())
    ).length;
    const total = subNotes.length + subVideos.length;
    const done = doneNotes + doneVideos;
    const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
    const cls = sub.classId as unknown as {
      _id?: { toString(): string };
      name?: string;
    } | null;

    const chapterRows = subChapters.map((ch) => {
      const chId = ch._id.toString();
      const chNotes = subNotes.filter((n) => n.chapterId.toString() === chId);
      const chVideos = subVideos.filter((v) => v.chapterId.toString() === chId);
      const chDone =
        chNotes.filter((n) => completedNoteIds.has(n._id.toString())).length +
        chVideos.filter((v) => completedVideoIds.has(v._id.toString())).length;
      const chTotal = chNotes.length + chVideos.length;
      return {
        _id: chId,
        title: ch.title,
        doneItems: chDone,
        totalItems: chTotal,
        pct: chTotal > 0 ? Math.min(100, Math.round((chDone / chTotal) * 100)) : 0,
        confidence: confidenceMap[chId] ?? null,
      };
    });

    return {
      _id: sid,
      name: sub.name,
      classId: cls?._id?.toString() || "",
      className: cls?.name || "Class",
      doneNotes,
      totalNotes: subNotes.length,
      doneVideos,
      totalVideos: subVideos.length,
      bookCount: subBooks.length,
      pct,
      chapters: chapterRows,
    };
  });

  const visibleAttempts = attempts.filter((a) => {
    const t = a.testId as unknown as {
      showResultsImmediately?: boolean;
    } | null;
    return t?.showResultsImmediately !== false;
  });

  const avgScore =
    visibleAttempts.length > 0
      ? visibleAttempts.reduce((acc, a) => acc + a.percentage, 0) /
        visibleAttempts.length
      : 0;
  const passedCount = visibleAttempts.filter((a) => a.isPassed).length;

  const chartPoints: StudentScorePoint[] = visibleAttempts.slice(-10).map((a) => {
    const t = a.testId as unknown as { title?: string } | null;
    return {
      label: t?.title || "Test",
      percentage: Number(a.percentage.toFixed(1)),
    };
  });

  const classTotals = new Map<string, { done: number; total: number }>();
  for (const row of subjectRows) {
    if (!row.classId) continue;
    const entry = classTotals.get(row.classId) ?? { done: 0, total: 0 };
    entry.done += row.doneNotes + row.doneVideos;
    entry.total += row.totalNotes + row.totalVideos;
    classTotals.set(row.classId, entry);
  }
  const completedClasses = classOptions.filter((c) => {
    const stat = classTotals.get(c._id);
    return Boolean(stat && stat.total > 0 && stat.done >= stat.total);
  });

  return (
    <StudentProgressDashboard
      classes={classOptions}
      completedClasses={completedClasses}
      subjectRows={subjectRows}
      totalCompletedNotes={donePublishedNoteCount}
      totalNotes={notes.length}
      totalCompletedVideos={donePublishedVideoCount}
      totalVideos={videos.length}
      totalBooks={books.length}
      avgScore={avgScore}
      passedCount={passedCount}
      totalAttempts={visibleAttempts.length}
      chartPoints={chartPoints}
    />
  );
}
