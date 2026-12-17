import mongoose from "mongoose";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, GraduationCap, Layers } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/common/empty-state";
import { LocalizedText } from "@/components/common/localized-text";
import { connectDB } from "@/lib/db/connect";
import { Enrollment } from "@/models/Enrollment";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { ENROLLMENT_STATUS, ENTITY_STATUS, ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "My Subjects",
};

export default async function StudentSubjectsPage(props: {
  searchParams: Promise<{ classId?: string }>;
}) {
  const user = await requirePageRole([ROLES.STUDENT]);
  const { classId: selectedClassId = "" } = await props.searchParams;
  await connectDB();

  const enrollments = await Enrollment.find({
    organizationId: user.organizationId,
    studentId: user.id,
    status: ENROLLMENT_STATUS.ACTIVE,
  })
    .populate("classId", "name status")
    .lean();

  const enrolledClasses = enrollments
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
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const enrolledClassIds = enrolledClasses.map((c) => c._id);
  const completedNoteIds = new Set(
    enrollments.flatMap((e) => (e.completedNotes || []).map((id) => id.toString()))
  );
  const completedVideoIds = new Set(
    enrollments.flatMap((e) => (e.completedVideos || []).map((id) => id.toString()))
  );

  const filterClassIds =
    selectedClassId && enrolledClassIds.includes(selectedClassId)
      ? [selectedClassId]
      : enrolledClassIds;

  const subjects = await Subject.find({
    organizationId: user.organizationId,
    classId: { $in: filterClassIds },
    status: ENTITY_STATUS.ACTIVE,
  })
    .sort({ order: 1, name: 1 })
    .populate("classId", "name")
    .lean();

  const subjectIds = subjects.map((s) => s._id);
  const orgObjectId = new mongoose.Types.ObjectId(user.organizationId);
  const [chapterCounts, notes, videos] = await Promise.all([
    Chapter.aggregate<{ _id: string; count: number }>([
      {
        $match: {
          organizationId: orgObjectId,
          subjectId: { $in: subjectIds },
          isPublished: true,
        },
      },
      { $group: { _id: "$subjectId", count: { $sum: 1 } } },
    ]),
    Note.find({
      organizationId: user.organizationId,
      subjectId: { $in: subjectIds },
      isPublished: true,
    })
      .select("_id subjectId")
      .lean(),
    Video.find({
      organizationId: user.organizationId,
      subjectId: { $in: subjectIds },
      isPublished: true,
    })
      .select("_id subjectId")
      .lean(),
  ]);
  const chMap = new Map(chapterCounts.map((c) => [c._id.toString(), c.count]));

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
            <BookOpen className="h-5 w-5 md:hidden text-primary shrink-0" />
            <BookOpen className="hidden md:inline-block h-5 w-5 text-emerald-500 shrink-0" aria-hidden="true" />
            <LocalizedText id="studentMySubjectsHeading" />
          </h1>
          <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
            <LocalizedText id="studentMySubjectsSub" />
          </p>
        </div>

        {enrolledClasses.length > 1 ? (
          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            <Button
              size="sm"
              variant={!selectedClassId ? "default" : "outline"}
              asChild
              className="shrink-0"
            >
              <Link href="/student/subjects">
                <LocalizedText id="progressClassFilterAll" />
              </Link>
            </Button>
            {enrolledClasses.map((c) => (
              <Button
                key={c._id}
                size="sm"
                variant={selectedClassId === c._id ? "default" : "outline"}
                asChild
                className="shrink-0"
              >
                <Link href={`/student/subjects?classId=${c._id}`}>{c.name}</Link>
              </Button>
            ))}
          </div>
        ) : null}
      </div>

      {subjects.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No subjects available"
          description="Subjects from your enrolled classes will appear here once activated."
          action={
            <Button asChild>
              <Link href="/student/classes">View My Classes</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid min-w-0 gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {subjects.map((sub) => {
            const sid = sub._id.toString();
            const cls = sub.classId as unknown as { name?: string } | null;
            const chCount = chMap.get(sid) ?? 0;
            const subNotes = notes.filter((n) => n.subjectId.toString() === sid);
            const subVideos = videos.filter((v) => v.subjectId.toString() === sid);
            const doneCount =
              subNotes.filter((n) => completedNoteIds.has(n._id.toString())).length +
              subVideos.filter((v) => completedVideoIds.has(v._id.toString())).length;
            const totalCount = subNotes.length + subVideos.length;
            const pct =
              totalCount > 0 ? Math.min(100, Math.round((doneCount / totalCount) * 100)) : 0;
            const href = `/student/subjects/${sid}`;

            return (
              <div key={sid} className="min-w-0">
                {/* Mobile Clickable Horizontal Media Card */}
                <Link
                  href={href}
                  aria-label={`Open ${sub.name} (${cls?.name || "Class"}, ${chCount} chapters)`}
                  className="md:hidden group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-w-0"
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
                      <span className="text-[10px] font-bold mt-0.5">{pct}%</span>
                    </div>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1 min-w-0">
                      <span className="inline-flex items-center gap-1 rounded-full border border-border px-1.5 py-0 text-[10px] font-medium text-foreground shrink-0">
                        <GraduationCap className="h-2.5 w-2.5 text-primary shrink-0" />
                        {cls?.name || "Class"}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-1.5 py-0 text-[10px] font-medium text-secondary-foreground shrink-0">
                        <Layers className="h-2.5 w-2.5 text-primary shrink-0" />
                        {chCount} Ch
                      </span>
                      <span className="text-[10px] font-semibold text-primary shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <p className="min-w-0 truncate text-sm font-semibold text-foreground">
                      {sub.name}
                    </p>
                    <Progress value={pct} className="h-1.5" />
                    <p className="min-w-0 line-clamp-1 text-[11px] text-muted-foreground">
                      {subNotes.length} notes · {subVideos.length} videos · {doneCount}/{totalCount} done
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                </Link>

                {/* Desktop Card */}
                <Card className="hidden md:flex flex-col justify-between overflow-hidden transition-shadow hover:shadow-md h-full">
                  {sub.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={sub.thumbnail}
                      alt={sub.name}
                      className="h-36 w-full object-cover border-b border-border"
                    />
                  ) : null}
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline">{cls?.name || "Class"}</Badge>
                      <Badge variant="secondary" className="gap-1">
                        <Layers className="h-3 w-3" />
                        {chCount} {chCount === 1 ? "Chapter" : "Chapters"}
                      </Badge>
                    </div>
                    <CardTitle className="pt-2 text-lg">{sub.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {sub.description ||
                        "Explore chapters, notes, video lectures, and tests."}
                    </p>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          {subNotes.length} notes · {subVideos.length} videos ({doneCount}/{totalCount})
                        </span>
                        <span className="font-semibold text-primary">{pct}%</span>
                      </div>
                      <Progress value={pct} className="h-2" />
                    </div>
                    <Button className="w-full" asChild>
                      <Link href={href}>
                        Open Subject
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
