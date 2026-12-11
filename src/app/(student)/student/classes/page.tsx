import mongoose from "mongoose";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Enrolled Classes</h1>
        <p className="text-sm text-muted-foreground">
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activeClasses.map((cls) => {
            const subCount = countMap.get(cls._id.toString()) ?? 0;
            return (
              <Card
                key={cls._id.toString()}
                className="flex flex-col justify-between overflow-hidden transition-all hover:shadow-md"
              >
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
                    <Link href={`/student/classes/${cls._id.toString()}`}>
                      Open Class
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
