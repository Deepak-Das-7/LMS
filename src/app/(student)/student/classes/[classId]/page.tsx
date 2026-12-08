import mongoose from "mongoose";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Layers } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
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
      <div className="space-y-2">
        <Button variant="ghost" size="sm" asChild className="-ml-2">
          <Link href="/student/classes">
            <ArrowLeft className="h-4 w-4" />
            Back to My Classes
          </Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">{cls.name}</h1>
        {cls.description ? (
          <p className="text-sm text-muted-foreground">{cls.description}</p>
        ) : null}
      </div>

      {subjects.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No subjects published yet"
          description="Your teacher has not activated any subjects in this class yet."
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((sub) => {
            const chCount = chMap.get(sub._id.toString()) ?? 0;
            return (
              <Card
                key={sub._id.toString()}
                className="flex flex-col justify-between overflow-hidden transition-all hover:shadow-md"
              >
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
                  <Button className="w-full" asChild>
                    <Link href={`/student/subjects/${sub._id.toString()}`}>
                      View Chapters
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
