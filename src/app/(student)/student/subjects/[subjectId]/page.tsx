import mongoose from "mongoose";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, FileText, Layers, PlayCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { connectDB } from "@/lib/db/connect";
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

  const chapters = await Chapter.find({
    organizationId: user.organizationId,
    subjectId,
    isPublished: true,
  })
    .sort({ order: 1, createdAt: 1 })
    .lean();

  const chapterIds = chapters.map((c) => c._id);
  const orgObjectId = new mongoose.Types.ObjectId(user.organizationId);
  const [noteCounts, videoCounts] = await Promise.all([
    Note.aggregate<{ _id: string; count: number }>([
      {
        $match: {
          organizationId: orgObjectId,
          chapterId: { $in: chapterIds },
          isPublished: true,
        },
      },
      { $group: { _id: "$chapterId", count: { $sum: 1 } } },
    ]),
    Video.aggregate<{ _id: string; count: number }>([
      {
        $match: {
          organizationId: orgObjectId,
          chapterId: { $in: chapterIds },
          isPublished: true,
        },
      },
      { $group: { _id: "$chapterId", count: { $sum: 1 } } },
    ]),
  ]);

  const nMap = new Map(noteCounts.map((x) => [x._id.toString(), x.count]));
  const vMap = new Map(videoCounts.map((x) => [x._id.toString(), x.count]));

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Button variant="ghost" size="sm" asChild className="-ml-2">
          <Link href={`/student/classes/${cls._id.toString()}`}>
            <ArrowLeft className="h-4 w-4" />
            Back to {cls.name}
          </Link>
        </Button>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight">{subject.name}</h1>
          <Badge variant="outline">{cls.name}</Badge>
        </div>
        {subject.description ? (
          <p className="text-sm text-muted-foreground">{subject.description}</p>
        ) : null}
      </div>

      {chapters.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="No chapters published yet"
          description="Chapters will appear here once published by your teacher."
        />
      ) : (
        <div className="space-y-3">
          {chapters.map((ch, idx) => {
            const notes = nMap.get(ch._id.toString()) ?? 0;
            const videos = vMap.get(ch._id.toString()) ?? 0;
            return (
              <Card key={ch._id.toString()} className="hover:shadow-sm transition-shadow">
                <CardContent className="p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Chapter {idx + 1}</Badge>
                      <h2 className="text-base font-semibold">{ch.title}</h2>
                    </div>
                    {ch.description ? (
                      <p className="text-sm text-muted-foreground">
                        {ch.description}
                      </p>
                    ) : null}
                    <div className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <FileText className="h-3.5 w-3.5" />
                        {notes} {notes === 1 ? "Note" : "Notes"}
                      </span>
                      <span className="flex items-center gap-1">
                        <PlayCircle className="h-3.5 w-3.5" />
                        {videos} {videos === 1 ? "Video" : "Videos"}
                      </span>
                    </div>
                  </div>
                  <Button asChild className="shrink-0">
                    <Link href={`/student/chapters/${ch._id.toString()}`}>
                      Study Chapter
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
