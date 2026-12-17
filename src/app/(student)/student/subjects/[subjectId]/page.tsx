import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, BookOpen, ClipboardCheck, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import {
  SubjectChaptersBrowser,
  type SubjectChapterCardItem,
} from "@/components/student/subject-chapters-browser";
import { buildChapterConfidenceMap } from "@/lib/student/confidence";
import { connectDB } from "@/lib/db/connect";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Test } from "@/models/Test";
import { Enrollment } from "@/models/Enrollment";
import {
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  ROLES,
  TEST_STATUS,
} from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { isValidObjectId } from "@/lib/utils/sanitize";

export const metadata = {
  title: "Subject Chapters",
};

export default async function StudentSubjectDetailPage(props: {
  params: Promise<{ subjectId: string }>;
}) {
  const user = await requirePageRole([ROLES.STUDENT]);
  const { subjectId } = await props.params;
  if (!isValidObjectId(subjectId)) notFound();

  await connectDB();

  const subject = await Subject.findOne({
    _id: subjectId,
    organizationId: user.organizationId,
    status: ENTITY_STATUS.ACTIVE,
  })
    .populate("classId", "name")
    .lean();
  if (!subject) notFound();

  const cls = subject.classId as unknown as {
    _id: { toString(): string };
    name: string;
  };

  const enrollment = await Enrollment.findOne({
    organizationId: user.organizationId,
    studentId: user.id,
    classId: cls._id.toString(),
    status: ENROLLMENT_STATUS.ACTIVE,
  }).lean();
  if (!enrollment) redirect("/student/classes");

  const completedNoteIds = new Set(
    (enrollment.completedNotes || []).map((id) => id.toString())
  );
  const completedVideoIds = new Set(
    (enrollment.completedVideos || []).map((id) => id.toString())
  );

  const chapters = await Chapter.find({
    organizationId: user.organizationId,
    subjectId,
    isPublished: true,
  })
    .sort({ order: 1, createdAt: 1 })
    .lean();

  const chapterIds = chapters.map((c) => c._id);
  const [notes, videos, testsCount] = await Promise.all([
    Note.find({
      organizationId: user.organizationId,
      chapterId: { $in: chapterIds },
      isPublished: true,
    })
      .select("_id chapterId")
      .lean(),
    Video.find({
      organizationId: user.organizationId,
      chapterId: { $in: chapterIds },
      isPublished: true,
    })
      .select("_id chapterId")
      .lean(),
    Test.countDocuments({
      organizationId: user.organizationId,
      subjectId,
      status: TEST_STATUS.PUBLISHED,
    }),
  ]);

  const totalSubjectItems = notes.length + videos.length;
  const doneSubjectItems =
    notes.filter((n) => completedNoteIds.has(n._id.toString())).length +
    videos.filter((v) => completedVideoIds.has(v._id.toString())).length;
  const subjectPct =
    totalSubjectItems > 0
      ? Math.min(100, Math.round((doneSubjectItems / totalSubjectItems) * 100))
      : 0;
  const confidenceMap = buildChapterConfidenceMap(enrollment.chapterConfidence);

  const chapterItems: SubjectChapterCardItem[] = chapters.map((ch, idx) => {
    const chId = ch._id.toString();
    const chNotes = notes.filter((n) => n.chapterId.toString() === chId);
    const chVideos = videos.filter((v) => v.chapterId.toString() === chId);
    const doneCount =
      chNotes.filter((n) => completedNoteIds.has(n._id.toString())).length +
      chVideos.filter((v) => completedVideoIds.has(v._id.toString())).length;
    const totalCount = chNotes.length + chVideos.length;
    const pct =
      totalCount > 0 ? Math.min(100, Math.round((doneCount / totalCount) * 100)) : 0;

    return {
      _id: chId,
      orderNumber: idx + 1,
      title: ch.title,
      description: ch.description,
      noteCount: chNotes.length,
      videoCount: chVideos.length,
      totalCount,
      pct,
      confidence: confidenceMap[chId] ?? null,
    };
  });

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="space-y-1.5 md:space-y-2">
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Button variant="ghost" size="sm" asChild className="-ml-2">
            <Link href={`/student/classes/${cls._id.toString()}`}>
              <ArrowLeft className="h-4 w-4" />
              Back to {cls.name}
            </Link>
          </Button>
          <span>/</span>
          <span className="font-medium text-foreground truncate">{subject.name}</span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
              <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
                <BookOpen className="h-4 w-4 md:hidden text-primary shrink-0" />
                <BookOpen className="hidden md:inline-block h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                {subject.name}
              </h1>
              <Badge variant="outline">{cls.name}</Badge>
              <Badge variant="secondary">{subjectPct}% Done</Badge>
            </div>
            {subject.description ? (
              <p className="text-xs md:text-sm line-clamp-2 md:line-clamp-none text-muted-foreground">
                {subject.description}
              </p>
            ) : null}
          </div>

          {testsCount > 0 ? (
            <Button variant="outline" size="sm" asChild className="shrink-0">
              <Link href="/student/tests">
                <ClipboardCheck className="h-4 w-4 text-primary" />
                {testsCount} Subject {testsCount === 1 ? "Test" : "Tests"}
              </Link>
            </Button>
          ) : null}
        </div>
      </div>

      {chapterItems.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="No chapters published yet"
          description="Chapters will appear here once published by your teacher."
        />
      ) : (
        <SubjectChaptersBrowser chapters={chapterItems} />
      )}
    </div>
  );
}
