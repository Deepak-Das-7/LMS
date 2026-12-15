import mongoose from "mongoose";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, GraduationCap, Layers } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { connectDB } from "@/lib/db/connect";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { ENTITY_STATUS, ROLES } from "@/constants/roles";
import { getEnrolledClassIds, requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "My Subjects",
};

export default async function StudentSubjectsPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const enrolledClassIds = await getEnrolledClassIds(
    user.id,
    user.organizationId
  );
  const subjects = await Subject.find({
    organizationId: user.organizationId,
    classId: { $in: enrolledClassIds },
    status: ENTITY_STATUS.ACTIVE,
  })
    .sort({ order: 1, name: 1 })
    .populate("classId", "name")
    .lean();

  const subjectIds = subjects.map((s) => s._id);
  const chapterCounts = await Chapter.aggregate<{ _id: string; count: number }>([
    {
      $match: {
        organizationId: new mongoose.Types.ObjectId(user.organizationId),
        subjectId: { $in: subjectIds },
        isPublished: true,
      },
    },
    { $group: { _id: "$subjectId", count: { $sum: 1 } } },
  ]);
  const chMap = new Map(chapterCounts.map((c) => [c._id.toString(), c.count]));

  return (
    <div className="space-y-3 md:space-y-6">
      <div>
        <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
          <BookOpen className="h-5 w-5 md:hidden text-primary shrink-0" />
          My Subjects
        </h1>
        <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
          All active subjects across your enrolled classes.
        </p>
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
        <div className="grid gap-2.5 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {subjects.map((sub) => {
            const cls = sub.classId as unknown as { name?: string } | null;
            const chCount = chMap.get(sub._id.toString()) ?? 0;
            const href = `/student/subjects/${sub._id.toString()}`;
            return (
              <div key={sub._id.toString()}>
                {/* Mobile Clickable Horizontal Media Card */}
                <Link
                  href={href}
                  aria-label={`Open ${sub.name} (${cls?.name || "Class"}, ${chCount} chapters)`}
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
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                      <BookOpen className="h-7 w-7" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1">
                      <span className="inline-flex items-center gap-1 rounded-full border border-border px-1.5 py-0 text-[10px] font-medium text-foreground">
                        <GraduationCap className="h-2.5 w-2.5 text-primary" />
                        {cls?.name || "Class"}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-1.5 py-0 text-[10px] font-medium text-secondary-foreground">
                        <Layers className="h-2.5 w-2.5 text-primary" />
                        {chCount} Ch
                      </span>
                    </div>
                    <p className="truncate text-sm font-semibold text-foreground">
                      {sub.name}
                    </p>
                    <p className="line-clamp-2 text-xs text-muted-foreground leading-snug">
                      {sub.description ||
                        "Explore chapters, notes, video lectures, and tests."}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                </Link>

                {/* Desktop Card (Unchanged) */}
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
