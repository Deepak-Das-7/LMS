import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronRight, ClipboardCheck, FileText, Layers, PlayCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/common/empty-state";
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

      {chapters.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="No chapters published yet"
          description="Chapters will appear here once published by your teacher."
        />
      ) : (
        <div className="space-y-2 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-4">
          {chapters.map((ch, idx) => {
            const chId = ch._id.toString();
            const chNotes = notes.filter((n) => n.chapterId.toString() === chId);
            const chVideos = videos.filter((v) => v.chapterId.toString() === chId);
            const doneCount =
              chNotes.filter((n) => completedNoteIds.has(n._id.toString())).length +
              chVideos.filter((v) => completedVideoIds.has(v._id.toString())).length;
            const totalCount = chNotes.length + chVideos.length;
            const pct =
              totalCount > 0 ? Math.min(100, Math.round((doneCount / totalCount) * 100)) : 0;
            const href = `/student/chapters/${chId}`;

            return (
              <div key={chId}>
                {/* Mobile Clickable Media-Object Chapter Card */}
                <Link
                  href={href}
                  aria-label={`Study Chapter ${idx + 1}: ${ch.title} (${pct}% done)`}
                  className="md:hidden group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                    <span className="text-[10px] font-semibold uppercase tracking-wider opacity-80">Ch</span>
                    <span className="text-lg font-bold leading-none">{idx + 1}</span>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {ch.title}
                      </p>
                      <span className="text-[10px] font-semibold text-primary shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <Progress value={pct} className="h-1.5" />
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="h-3 w-3 text-primary" />
                        {chNotes.length} {chNotes.length === 1 ? "Note" : "Notes"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <PlayCircle className="h-3 w-3 text-violet-500" />
                        {chVideos.length} {chVideos.length === 1 ? "Video" : "Videos"}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                </Link>

                {/* Desktop Card */}
                <Card className="hidden md:flex md:flex-col md:justify-between hover:shadow-md transition-all h-full">
                  <CardContent className="p-5 flex flex-col justify-between gap-4 h-full">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="secondary">Chapter {idx + 1}</Badge>
                        {totalCount > 0 && pct === 100 ? (
                          <Badge variant="success" className="gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            Done
                          </Badge>
                        ) : (
                          <span className="text-xs font-semibold text-primary">
                            {pct}%
                          </span>
                        )}
                      </div>
                      <h2 className="text-base font-semibold leading-snug line-clamp-2">
                        {ch.title}
                      </h2>
                      {ch.description ? (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {ch.description}
                        </p>
                      ) : null}
                    </div>
                    <div className="space-y-3 pt-1">
                      <Progress value={pct} className="h-1.5" />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <FileText className="h-3.5 w-3.5 text-primary" />
                          {chNotes.length} notes
                        </span>
                        <span className="flex items-center gap-1">
                          <PlayCircle className="h-3.5 w-3.5 text-violet-500" />
                          {chVideos.length} videos
                        </span>
                      </div>
                      <Button asChild className="w-full" size="sm">
                        <Link href={href}>
                          Study Chapter
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
