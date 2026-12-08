import mongoose from "mongoose";
import Link from "next/link";
import { ArrowRight, BookOpen, Layers } from "lucide-react";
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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Subjects</h1>
        <p className="text-sm text-muted-foreground">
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((sub) => {
            const cls = sub.classId as unknown as { name?: string } | null;
            const chCount = chMap.get(sub._id.toString()) ?? 0;
            return (
              <Card
                key={sub._id.toString()}
                className="flex flex-col justify-between overflow-hidden transition-shadow hover:shadow-md"
              >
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
                    <Link href={`/student/subjects/${sub._id.toString()}`}>
                      Open Subject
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
