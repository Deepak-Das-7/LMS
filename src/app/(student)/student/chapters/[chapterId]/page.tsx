import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FileText,
  Layers,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { connectDB } from "@/lib/db/connect";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Test } from "@/models/Test";
import { Enrollment } from "@/models/Enrollment";
import { ENROLLMENT_STATUS, ROLES, TEST_STATUS } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { isValidObjectId } from "@/lib/utils/sanitize";
import { getTestAvailability } from "@/services/test-engine";
import { buildChapterConfidenceMap } from "@/lib/student/confidence";
import { ChapterConfidenceControl } from "@/components/student/chapter-confidence-control";
import { PrintButton } from "@/components/common/print-button";
import { LocalizedText } from "@/components/common/localized-text";

export const metadata = {
  title: "Chapter Study Hub",
};

export default async function StudentChapterDetailPage(props: {
  params: Promise<{ chapterId: string }>;
}) {
  const user = await requirePageRole([ROLES.STUDENT]);
  const { chapterId } = await props.params;
  if (!isValidObjectId(chapterId)) notFound();

  await connectDB();

  const chapter = await Chapter.findOne({
    _id: chapterId,
    organizationId: user.organizationId,
    isPublished: true,
  })
    .populate("classId", "name")
    .populate("subjectId", "name")
    .lean();
  if (!chapter) notFound();

  const cls = chapter.classId as unknown as {
    _id: { toString(): string };
    name: string;
  };
  const sub = chapter.subjectId as unknown as {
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

  const completedNotes = new Set(
    (enrollment.completedNotes || []).map((id) => id.toString())
  );
  const completedVideos = new Set(
    (enrollment.completedVideos || []).map((id) => id.toString())
  );

  const [notes, videos, chapterTests, siblingChapters] = await Promise.all([
    Note.find({
      organizationId: user.organizationId,
      chapterId,
      isPublished: true,
    })
      .sort({ createdAt: -1 })
      .lean(),
    Video.find({
      organizationId: user.organizationId,
      chapterId,
      isPublished: true,
    })
      .sort({ sequence: 1 })
      .lean(),
    Test.find({
      organizationId: user.organizationId,
      classId: cls._id.toString(),
      status: TEST_STATUS.PUBLISHED,
      chapterIds: chapterId,
    })
      .sort({ startDate: 1 })
      .lean(),
    Chapter.find({
      organizationId: user.organizationId,
      subjectId: sub._id.toString(),
      isPublished: true,
    })
      .sort({ order: 1, createdAt: 1 })
      .select("_id title")
      .lean(),
  ]);

  const totalItems = notes.length + videos.length;
  const doneItems =
    notes.filter((n) => completedNotes.has(n._id.toString())).length +
    videos.filter((v) => completedVideos.has(v._id.toString())).length;
  const chapterPct =
    totalItems > 0 ? Math.min(100, Math.round((doneItems / totalItems) * 100)) : 0;

  const chIndex = siblingChapters.findIndex(
    (c) => c._id.toString() === chapterId
  );
  const confidenceMap = buildChapterConfidenceMap(enrollment.chapterConfidence);
  const initialConfidence = confidenceMap[chapterId] ?? null;
  const prevChapter = chIndex > 0 ? siblingChapters[chIndex - 1] : null;
  const nextChapter =
    chIndex >= 0 && chIndex < siblingChapters.length - 1
      ? siblingChapters[chIndex + 1]
      : null;

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="hidden print:block border-b border-slate-300 pb-2 mb-3 text-xs text-slate-600">
        <div className="flex items-center justify-between gap-4">
          <span className="font-semibold text-slate-900">
            {user.organizationName || "EduPulse LMS"} · Chapter Revision Sheet
          </span>
          <span>
            {cls.name} · {sub.name}
          </span>
        </div>
      </div>

      <div className="space-y-1.5 md:space-y-2">
        <div className="print:hidden flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Link href={`/student/classes/${cls._id.toString()}`} className="hover:text-foreground">
            {cls.name}
          </Link>
          <span>/</span>
          <Link href={`/student/subjects/${sub._id.toString()}`} className="hover:text-foreground">
            {sub.name}
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium truncate">{chapter.title}</span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
              <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
                <Layers className="h-4 w-4 md:hidden text-primary shrink-0" />
                <Layers className="hidden md:inline-block h-4 w-4 text-sky-500 shrink-0" aria-hidden="true" />
                {chapter.title}
              </h1>
              <Badge variant="outline">{cls.name}</Badge>
              <Badge variant="secondary">{sub.name}</Badge>
            </div>
            {chapter.description ? (
              <p className="text-xs md:text-sm line-clamp-2 md:line-clamp-none text-muted-foreground">
                {chapter.description}
              </p>
            ) : null}
            <div className="print:hidden flex flex-wrap items-center gap-2 pt-1">
              <PrintButton />
              <Button variant="outline" size="sm" asChild>
                <Link
                  href={`/student/ai-tutor?subjectId=${encodeURIComponent(
                    sub._id.toString()
                  )}&chapterId=${encodeURIComponent(chapterId)}`}
                >
                  <Bot className="h-3.5 w-3.5 text-primary" />
                  <LocalizedText id="noteAskAiTutor" />
                </Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/student/practice">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  <LocalizedText id="navPracticeLab" />
                </Link>
              </Button>
            </div>
            <div className="pt-1">
              <ChapterConfidenceControl
                chapterId={chapterId}
                initialStatus={initialConfidence}
              />
            </div>
          </div>

          {totalItems > 0 ? (
            <div className="w-full md:w-56 rounded-xl border border-border bg-card p-2.5 space-y-1 shrink-0">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  Chapter Progress ({doneItems}/{totalItems})
                </span>
                <span className="font-semibold text-primary">{chapterPct}%</span>
              </div>
              <Progress value={chapterPct} className="h-1.5" />
            </div>
          ) : null}
        </div>
      </div>

      <div className="grid gap-3 md:gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              <LocalizedText
                id="noteChapterNotes"
                vars={{ count: notes.length }}
              />
            </CardTitle>
          </CardHeader>
          <CardContent>
            {notes.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground py-2">
                No notes published for this chapter yet.
              </p>
            ) : (
              <div className="space-y-2 md:space-y-3">
                {notes.map((n) => {
                  const done = completedNotes.has(n._id.toString());
                  const noteHref = `/student/notes/${n._id.toString()}`;
                  return (
                    <div key={n._id.toString()}>
                      <Link
                        href={noteHref}
                        aria-label={`Read note ${n.title}`}
                        className="md:hidden group flex items-center gap-3 rounded-lg border border-border p-2.5 shadow-2xs hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <p className="truncate text-xs font-semibold text-foreground">{n.title}</p>
                            {done ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            ) : null}
                          </div>
                          <p className="text-[11px] text-muted-foreground truncate">
                            {n.type} Note{done ? " · Completed" : ""}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                      </Link>

                      <div className="hidden md:flex items-center justify-between gap-3 rounded-lg border border-border p-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-medium">{n.title}</p>
                            {done ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                            ) : null}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {n.type} Note
                          </p>
                        </div>
                        <Button size="sm" variant="outline" asChild>
                          <Link href={noteHref}>Read</Link>
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PlayCircle className="h-4 w-4 text-primary" />
              <LocalizedText id="navVideoLectures" /> ({videos.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {videos.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground py-2">
                No video lectures published for this chapter yet.
              </p>
            ) : (
              <div className="space-y-2 md:space-y-3">
                {videos.map((v, idx) => {
                  const done = completedVideos.has(v._id.toString());
                  const vidHref = `/student/videos?chapterId=${chapterId}&videoId=${v._id.toString()}`;
                  return (
                    <div key={v._id.toString()}>
                      <Link
                        href={vidHref}
                        aria-label={`Watch lecture ${idx + 1}: ${v.title}`}
                        className="md:hidden group flex items-center gap-3 rounded-lg border border-border p-2.5 shadow-2xs hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg bg-violet-500/12 text-violet-600 dark:text-violet-400 font-mono text-xs font-bold gap-1">
                          <PlayCircle className="h-4 w-4" />#{idx + 1}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <p className="truncate text-xs font-semibold text-foreground">{v.title}</p>
                            {done ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            ) : null}
                          </div>
                          <p className="text-[11px] text-muted-foreground truncate">
                            {v.duration || "YouTube Lecture"}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                      </Link>

                      <div className="hidden md:flex items-center justify-between gap-3 rounded-lg border border-border p-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">#{idx + 1}</Badge>
                            <p className="truncate text-sm font-medium">{v.title}</p>
                            {done ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                            ) : null}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {v.duration || "YouTube Lecture"}
                          </p>
                        </div>
                        <Button size="sm" asChild>
                          <Link href={vidHref}>Watch</Link>
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {chapterTests.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-primary" />
              Chapter Practice Tests ({chapterTests.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="grid min-w-0 gap-2.5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {chapterTests.map((t) => {
              const availability = getTestAvailability(t);
              const tHref = `/student/tests/${t._id.toString()}`;
              return (
                <Link
                  key={t._id.toString()}
                  href={tHref}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border p-3 hover:border-primary/40 transition group min-w-0"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                      <Badge
                        variant={
                          availability === "LIVE"
                            ? "success"
                            : availability === "UPCOMING"
                              ? "warning"
                              : "secondary"
                        }
                        className="shrink-0"
                      >
                        {availability}
                      </Badge>
                      <span className="text-[11px] text-muted-foreground inline-flex items-center gap-1 whitespace-nowrap">
                        <Clock className="h-3 w-3 shrink-0" />
                        {t.durationMinutes}m · {t.totalMarks} marks
                      </span>
                    </div>
                    <p className="min-w-0 truncate text-sm font-semibold">{t.title}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0" />
                </Link>
              );
            })}
          </CardContent>
        </Card>
      ) : null}

      {prevChapter || nextChapter ? (
        <div className="print:hidden flex items-center justify-between gap-2 pt-2 border-t border-border">
          {prevChapter ? (
            <Button variant="outline" size="sm" asChild className="max-w-[48%]">
              <Link href={`/student/chapters/${prevChapter._id.toString()}`}>
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span className="truncate">{prevChapter.title}</span>
              </Link>
            </Button>
          ) : (
            <div />
          )}
          {nextChapter ? (
            <Button variant="outline" size="sm" asChild className="max-w-[48%]">
              <Link href={`/student/chapters/${nextChapter._id.toString()}`}>
                <span className="truncate">{nextChapter.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
