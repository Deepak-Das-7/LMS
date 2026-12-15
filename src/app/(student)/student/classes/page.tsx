import mongoose from "mongoose";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { connectDB } from "@/lib/db/connect";
import { Enrollment } from "@/models/Enrollment";
import { Subject } from "@/models/Subject";
import {
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  ROLES,
} from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "My Classes",
};

export default async function StudentClassesPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const enrollments = await Enrollment.find({
    organizationId: user.organizationId,
    studentId: user.id,
    status: ENROLLMENT_STATUS.ACTIVE,
  })
    .populate("classId")
    .lean();

  const activeClasses = enrollments
    .map((e) => e.classId as unknown as {
      _id: { toString(): string };
      name: string;
      description: string;
      thumbnail?: string;
      status: string;
      order?: number;
    } | null)
    .filter((c): c is NonNullable<typeof c> => Boolean(c && c.status === ENTITY_STATUS.ACTIVE))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.name.localeCompare(b.name));

  const classIds = activeClasses.map((c) => c._id);
  const subjectCounts = await Subject.aggregate<{ _id: string; count: number }>([
    {
      $match: {
        organizationId: new mongoose.Types.ObjectId(user.organizationId),
        classId: { $in: classIds },
        status: ENTITY_STATUS.ACTIVE,
      },
    },
    { $group: { _id: "$classId", count: { $sum: 1 } } },
  ]);
  const countMap = new Map(
    subjectCounts.map((s) => [s._id.toString(), s.count])
  );

  return (
    <div className="space-y-3 md:space-y-6">
      <div>
        <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
          <GraduationCap className="h-5 w-5 md:hidden text-primary shrink-0" />
          My Enrolled Classes
        </h1>
        <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
          Select a class to view its subjects, chapters, and study materials.
        </p>
      </div>

      {activeClasses.length === 0 ? (
        <EmptyState
          icon={GraduationCap}
          title="No active class enrollments"
          description="You are not enrolled in any active class yet. Please ask your teacher to assign your class."
        />
      ) : (
        <div className="grid gap-2.5 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activeClasses.map((cls) => {
            const subCount = countMap.get(cls._id.toString()) ?? 0;
            const href = `/student/classes/${cls._id.toString()}`;
            return (
              <div key={cls._id.toString()}>
                {/* Mobile Horizontal Media-Object Clickable Card */}
                <Link
                  href={href}
                  aria-label={`Open ${cls.name} (${subCount} ${subCount === 1 ? "subject" : "subjects"})`}
                  className="md:hidden group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {cls.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cls.thumbnail}
                      alt={cls.name}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover border border-border"
                    />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                      <GraduationCap className="h-7 w-7" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0 text-[11px] font-medium text-secondary-foreground">
                        <BookOpen className="h-3 w-3 text-primary" />
                        {subCount} {subCount === 1 ? "Subject" : "Subjects"}
                      </span>
                    </div>
                    <p className="truncate text-sm font-semibold text-foreground flex items-center gap-1.5">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span className="truncate">{cls.name}</span>
                    </p>
                    <p className="line-clamp-2 text-xs text-muted-foreground leading-snug">
                      {cls.description ||
                        "Explore subjects, chapter notes, video lectures, and tests."}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                </Link>

                {/* Desktop Card (Unchanged) */}
                <Card className="hidden md:flex flex-col justify-between overflow-hidden transition-all hover:shadow-md h-full">
                  {cls.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cls.thumbnail}
                      alt={cls.name}
                      className="h-36 w-full object-cover border-b border-border"
                    />
                  ) : null}
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <Badge variant="secondary">
                        <BookOpen className="mr-1 h-3 w-3" />
                        {subCount} {subCount === 1 ? "Subject" : "Subjects"}
                      </Badge>
                    </div>
                    <CardTitle className="pt-3 text-xl">{cls.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {cls.description ||
                        "Explore subjects, chapter notes, video lectures, and tests."}
                    </p>
                    <Button className="w-full" asChild>
                      <Link href={href}>
                        Open Class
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
