import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, CheckCircle2, ChevronRight, FileText, Layers, PlayCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { connectDB } from "@/lib/db/connect";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Enrollment } from "@/models/Enrollment";
import { ENROLLMENT_STATUS, ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { isValidObjectId } from "@/lib/utils/sanitize";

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

  const [notes, videos] = await Promise.all([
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
  ]);

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="space-y-1 md:space-y-2">
        <Button variant="ghost" size="sm" asChild className="-ml-2">
          <Link href={`/student/subjects/${sub._id.toString()}`}>
            <ArrowLeft className="h-4 w-4" />
            Back to {sub.name}
          </Link>
        </Button>
        <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
            <Layers className="h-4 w-4 md:hidden text-primary shrink-0" />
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
      </div>

      <div className="grid gap-3 md:gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Chapter Notes ({notes.length})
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
                      {/* Mobile Horizontal Clickable Card */}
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

                      {/* Desktop Card Row (Unchanged) */}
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
              Video Lectures ({videos.length})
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
                      {/* Mobile Horizontal Clickable Card */}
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

                      {/* Desktop Card Row (Unchanged) */}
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
    </div>
  );
}
