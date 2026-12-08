import Link from "next/link";
import { Award, CheckCircle2, FileText, PlayCircle, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import {
  StudentProgressChart,
  type StudentScorePoint,
} from "@/components/dashboard/student-progress-chart";
import { connectDB } from "@/lib/db/connect";
import { Enrollment } from "@/models/Enrollment";
import { Subject } from "@/models/Subject";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { TestAttempt } from "@/models/TestAttempt";
import {
  ATTEMPT_STATUS,
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  ROLES,
} from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Learning Progress",
};

export default async function StudentProgressPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const enrollments = await Enrollment.find({
    organizationId: user.organizationId,
    studentId: user.id,
    status: ENROLLMENT_STATUS.ACTIVE,
  }).lean();

  const classIds = enrollments.map((e) => e.classId);
  const completedNoteIds = new Set(
    enrollments.flatMap((e) => (e.completedNotes || []).map((id) => id.toString()))
  );
  const completedVideoIds = new Set(
    enrollments.flatMap((e) => (e.completedVideos || []).map((id) => id.toString()))
  );

  const [subjects, notes, videos, attempts] = await Promise.all([
    Subject.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      status: ENTITY_STATUS.ACTIVE,
    })
      .populate("classId", "name")
      .sort({ order: 1, name: 1 })
      .lean(),
    Note.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .select("subjectId")
      .lean(),
    Video.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .select("subjectId")
      .lean(),
    TestAttempt.find({
      organizationId: user.organizationId,
      studentId: user.id,
      status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
    })
      .sort({ submittedAt: 1 })
      .populate("testId", "title")
      .lean(),
  ]);

  const subjectRows = subjects.map((sub) => {
    const sid = sub._id.toString();
    const subNotes = notes.filter((n) => n.subjectId.toString() === sid);
    const subVideos = videos.filter((v) => v.subjectId.toString() === sid);
    const doneNotes = subNotes.filter((n) =>
      completedNoteIds.has(n._id.toString())
    ).length;
    const doneVideos = subVideos.filter((v) =>
      completedVideoIds.has(v._id.toString())
    ).length;
    const total = subNotes.length + subVideos.length;
    const done = doneNotes + doneVideos;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const cls = sub.classId as unknown as { name?: string } | null;

    return {
      _id: sid,
      name: sub.name,
      className: cls?.name || "Class",
      doneNotes,
      totalNotes: subNotes.length,
      doneVideos,
      totalVideos: subVideos.length,
      pct,
    };
  });

  const avgScore =
    attempts.length > 0
      ? attempts.reduce((acc, a) => acc + a.percentage, 0) / attempts.length
      : 0;
  const passedCount = attempts.filter((a) => a.isPassed).length;

  const chartPoints: StudentScorePoint[] = attempts.slice(-10).map((a) => {
    const t = a.testId as unknown as { title?: string } | null;
    return {
      label: t?.title || "Test",
      percentage: Number(a.percentage.toFixed(1)),
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Learning Progress</h1>
        <p className="text-sm text-muted-foreground">
          Track your subject-wise completion across notes, lectures, and test scores.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                Notes Completed
              </p>
              <p className="text-2xl font-bold mt-1">
                {completedNoteIds.size} / {notes.length}
              </p>
            </div>
            <FileText className="h-6 w-6 text-primary" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                Lectures Watched
              </p>
              <p className="text-2xl font-bold mt-1">
                {completedVideoIds.size} / {videos.length}
              </p>
            </div>
            <PlayCircle className="h-6 w-6 text-violet-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                Avg. Test Score
              </p>
              <p className="text-2xl font-bold mt-1">
                {avgScore.toFixed(1)}%{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  ({passedCount}/{attempts.length} passed)
                </span>
              </p>
            </div>
            <Award className="h-6 w-6 text-emerald-500" />
          </CardContent>
        </Card>
      </div>

      <StudentProgressChart data={chartPoints} />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Subject-Wise Completion
          </CardTitle>
        </CardHeader>
        <CardContent>
          {subjectRows.length === 0 ? (
            <EmptyState
              icon={CheckCircle2}
              title="No subjects tracked yet"
              description="Enroll in a class to track subject completion progress."
            />
          ) : (
            <div className="space-y-4">
              {subjectRows.map((row) => (
                <div
                  key={row._id}
                  className="rounded-2xl bg-muted/40 p-4 space-y-2.5 transition-colors hover:bg-muted/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{row.name}</span>
                      <Badge variant="outline">{row.className}</Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground">
                        Notes {row.doneNotes}/{row.totalNotes} · Videos{" "}
                        {row.doneVideos}/{row.totalVideos}
                      </span>
                      <Badge variant="secondary">{row.pct}%</Badge>
                    </div>
                  </div>
                  <Progress value={row.pct} />
                  <div className="flex justify-end">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/student/subjects/${row._id}`}>
                        Continue Studying
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
