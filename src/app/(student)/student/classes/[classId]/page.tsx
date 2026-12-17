import mongoose from "mongoose";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, GraduationCap, Layers } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/common/empty-state";
import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Enrollment } from "@/models/Enrollment";
import {
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  ROLES,
} from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { isValidObjectId } from "@/lib/utils/sanitize";

export const metadata = {
  title: "Class Subjects",
};

export default async function StudentClassDetailPage(props: {
  params: Promise<{ classId: string }>;
}) {
  const user = await requirePageRole([ROLES.STUDENT]);
  const { classId } = await props.params;
  if (!isValidObjectId(classId)) notFound();

  await connectDB();

  const enrollment = await Enrollment.findOne({
    organizationId: user.organizationId,
    studentId: user.id,
    classId,
    status: ENROLLMENT_STATUS.ACTIVE,
  }).lean();
  if (!enrollment) redirect("/student/classes");

  const cls = await ClassModel.findOne({
    _id: classId,
    organizationId: user.organizationId,
    status: ENTITY_STATUS.ACTIVE,
  }).lean();
  if (!cls) notFound();

  const subjects = await Subject.find({
    organizationId: user.organizationId,
    classId,
    status: ENTITY_STATUS.ACTIVE,
  })
    .sort({ order: 1, name: 1 })
    .lean();

  const subjectIds = subjects.map((s) => s._id);
  const completedNoteIds = new Set(
    (enrollment.completedNotes || []).map((id) => id.toString())
  );
  const completedVideoIds = new Set(
    (enrollment.completedVideos || []).map((id) => id.toString())
  );

  const [chapterCounts, notes, videos] = await Promise.all([
    Chapter.aggregate<{ _id: string; count: number }>([
      {
        $match: {
          organizationId: new mongoose.Types.ObjectId(user.organizationId),
          subjectId: { $in: subjectIds },
          isPublished: true,
        },
      },
      { $group: { _id: "$subjectId", count: { $sum: 1 } } },
    ]),
    Note.find({
      organizationId: user.organizationId,
      classId,
      subjectId: { $in: subjectIds },
      isPublished: true,
    })
      .select("_id subjectId")
      .lean(),
    Video.find({
      organizationId: user.organizationId,
      classId,
      subjectId: { $in: subjectIds },
      isPublished: true,
    })
      .select("_id subjectId")
      .lean(),
  ]);
  const chMap = new Map(chapterCounts.map((c) => [c._id.toString(), c.count]));

  const totalClassItems = notes.length + videos.length;
  const doneClassItems =
    notes.filter((n) => completedNoteIds.has(n._id.toString())).length +
    videos.filter((v) => completedVideoIds.has(v._id.toString())).length;
  const classPct =
    totalClassItems > 0
      ? Math.min(100, Math.round((doneClassItems / totalClassItems) * 100))
      : 0;

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="space-y-1.5 md:space-y-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Button variant="ghost" size="sm" asChild className="-ml-2">
            <Link href="/student/classes">
              <ArrowLeft className="h-4 w-4" />
              Back to My Classes
            </Link>
          </Button>
          <span>/</span>
          <span className="font-medium text-foreground truncate">{cls.name}</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
              <GraduationCap className="h-5 w-5 md:hidden text-primary shrink-0" />
              <GraduationCap className="hidden md:inline-block h-5 w-5 text-violet-500 shrink-0" aria-hidden="true" />
              {cls.name}
            </h1>
            {cls.description ? (
              <p className="text-xs md:text-sm line-clamp-2 md:line-clamp-none text-muted-foreground">
                {cls.description}
              </p>
            ) : null}
          </div>
          <Badge variant="secondary" className="shrink-0">
            {classPct}% Completed ({doneClassItems}/{totalClassItems})
          </Badge>
        </div>
      </div>

      {subjects.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No subjects published yet"
          description="Your teacher has not activated any subjects in this class yet."
        />
      ) : (
        <div className="grid gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {subjects.map((sub) => {
            const sid = sub._id.toString();
            const chCount = chMap.get(sid) ?? 0;
            const subNotes = notes.filter((n) => n.subjectId.toString() === sid);
            const subVideos = videos.filter((v) => v.subjectId.toString() === sid);
            const doneCount =
              subNotes.filter((n) => completedNoteIds.has(n._id.toString())).length +
              subVideos.filter((v) => completedVideoIds.has(v._id.toString())).length;
            const totalCount = subNotes.length + subVideos.length;
            const subPct =
              totalCount > 0 ? Math.min(100, Math.round((doneCount / totalCount) * 100)) : 0;
            const href = `/student/subjects/${sid}`;

            return (
              <div key={sid}>
                {/* Mobile Clickable Horizontal Media Card */}
                <Link
                  href={href}
                  aria-label={`Open ${sub.name} (${chCount} chapters, ${subPct}% done)`}
                  className="md:hidden group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {sub.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={sub.thumbnail}
                      alt={sub.name}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover border border-border"
                    />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                      <BookOpen className="h-6 w-6" />
                      <span className="text-[10px] font-bold mt-0.5">{subPct}%</span>
                    </div>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0 text-[11px] font-medium text-secondary-foreground">
                        <Layers className="h-3 w-3 text-primary" />
                        {chCount} {chCount === 1 ? "Chapter" : "Chapters"}
                      </span>
                      <span className="text-[10px] font-semibold text-primary">
                        {subPct}%
                      </span>
                    </div>
                    <p className="truncate text-sm font-semibold text-foreground">
                      {sub.name}
                    </p>
                    <Progress value={subPct} className="h-1.5" />
                    <p className="line-clamp-1 text-[11px] text-muted-foreground">
                      {doneCount}/{totalCount} items · {subNotes.length} notes · {subVideos.length} videos
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                </Link>

                {/* Desktop Card */}
                <Card className="hidden md:flex flex-col justify-between overflow-hidden transition-all hover:shadow-md h-full">
                  {sub.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={sub.thumbnail}
                      alt={sub.name}
                      className="h-32 w-full object-cover border-b border-border"
                    />
                  ) : null}
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <BookOpen className="h-5 w-5" />
                      </span>
                      <Badge variant="secondary">
                        <Layers className="mr-1 h-3 w-3" />
                        {chCount} {chCount === 1 ? "Chapter" : "Chapters"}
                      </Badge>
                    </div>
                    <CardTitle className="pt-3 text-lg">{sub.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {sub.description || "Open subject to study chapter-wise materials."}
                    </p>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          {subNotes.length} notes · {subVideos.length} videos
                        </span>
                        <span className="font-semibold text-primary">{subPct}%</span>
                      </div>
                      <Progress value={subPct} className="h-2" />
                    </div>
                    <Button className="w-full" asChild>
                      <Link href={href}>
                        View Chapters
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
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
