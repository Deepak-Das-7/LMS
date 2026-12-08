import mongoose from "mongoose";
import Link from "next/link";
import {
  BookOpen,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Layers,
  Library,
  PlayCircle,
  Users,
} from "lucide-react";
import { StatCard } from "@/components/common/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Book } from "@/models/Book";
import { Test } from "@/models/Test";
import { TestAttempt } from "@/models/TestAttempt";
import { ATTEMPT_STATUS, ROLES, STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { format } from "date-fns";
import {
  TeacherAnalyticsChart,
  type TeacherTestStat,
} from "@/components/dashboard/teacher-analytics-chart";

export const metadata = {
  title: "Teacher Dashboard",
};

export default async function TeacherDashboardPage() {
  const user = await requirePageRole(STAFF_ROLES);
  await connectDB();

  const orgId = user.organizationId;
  const orgObjectId = orgId ? new mongoose.Types.ObjectId(orgId) : null;

  const [
    totalStudents,
    totalClasses,
    totalSubjects,
    totalChapters,
    totalNotes,
    totalVideos,
    totalBooks,
    totalTests,
    recentStudents,
    recentAttempts,
    testAggregations,
  ] = await Promise.all([
    User.countDocuments({ organizationId: orgId, role: ROLES.STUDENT }),
    ClassModel.countDocuments({ organizationId: orgId }),
    Subject.countDocuments({ organizationId: orgId }),
    Chapter.countDocuments({ organizationId: orgId }),
    Note.countDocuments({ organizationId: orgId }),
    Video.countDocuments({ organizationId: orgId }),
    Book.countDocuments({ organizationId: orgId }),
    Test.countDocuments({ organizationId: orgId }),
    User.find({ organizationId: orgId, role: ROLES.STUDENT })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name email enrollmentNumber status createdAt")
      .lean(),
    TestAttempt.find({
      organizationId: orgId,
      status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
    })
      .sort({ submittedAt: -1 })
      .limit(5)
      .populate("studentId", "name email")
      .populate("testId", "title totalMarks")
      .lean(),
    orgObjectId
      ? TestAttempt.aggregate<{
          _id: string;
          avgPercentage: number;
          attempts: number;
          testDoc?: { title?: string };
        }>([
          {
            $match: {
              organizationId: orgObjectId,
              status: {
                $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED],
              },
            },
          },
      {
        $group: {
          _id: "$testId",
          avgPercentage: { $avg: "$percentage" },
          attempts: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "tests",
          localField: "_id",
          foreignField: "_id",
          as: "testDoc",
        },
      },
      { $unwind: { path: "$testDoc", preserveNullAndEmptyArrays: true } },
      { $limit: 8 },
    ])
      : Promise.resolve([]),
  ]);

  const chartData: TeacherTestStat[] = testAggregations.map((t) => ({
    testTitle: t.testDoc?.title || "Test",
    avgPercentage: Number((t.avgPercentage || 0).toFixed(1)),
    attempts: t.attempts,
  }));

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-linear-to-r from-primary/10 via-accent/40 to-card p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <Badge variant="secondary">Teacher Control Center</Badge>
          <h1 className="text-2xl font-bold tracking-tight pt-1">
            Welcome back, {user.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your classes, curriculum content, students, and online tests.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Button variant="outline" asChild>
            <Link href="/teacher/classes">Manage Classes</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/teacher/notes">Upload Notes</Link>
          </Button>
          <Button asChild>
            <Link href="/teacher/tests">Create Test</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Students" value={totalStudents} icon={Users} tone="primary" />
        <StatCard title="Classes" value={totalClasses} icon={GraduationCap} tone="emerald" />
        <StatCard title="Subjects" value={totalSubjects} icon={BookOpen} tone="violet" />
        <StatCard title="Chapters" value={totalChapters} icon={Layers} tone="amber" />
        <StatCard title="Notes" value={totalNotes} icon={FileText} tone="primary" />
        <StatCard title="Video Lectures" value={totalVideos} icon={PlayCircle} tone="violet" />
        <StatCard title="Books" value={totalBooks} icon={Library} tone="emerald" />
        <StatCard title="Test Series" value={totalTests} icon={ClipboardCheck} tone="amber" />
      </div>

      <TeacherAnalyticsChart data={chartData} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Student Registrations</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/teacher/students">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentStudents.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4">
                No students registered yet.
              </p>
            ) : (
              <div className="divide-y divide-border">
                {recentStudents.map((stu) => (
                  <div
                    key={stu._id.toString()}
                    className="flex items-center justify-between py-3 gap-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{stu.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {stu.email}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge
                        variant={
                          stu.status === "ACTIVE" ? "success" : "secondary"
                        }
                      >
                        {stu.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(stu.createdAt), "MMM d")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Test Submissions</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/teacher/results">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentAttempts.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4">
                No test submissions recorded yet.
              </p>
            ) : (
              <div className="divide-y divide-border">
                {recentAttempts.map((att) => {
                  const student = att.studentId as unknown as {
                    name?: string;
                    email?: string;
                  } | null;
                  const test = att.testId as unknown as {
                    title?: string;
                  } | null;
                  return (
                    <div
                      key={att._id.toString()}
                      className="flex items-center justify-between py-3 gap-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {student?.name || "Student"} — {test?.title || "Test"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Score: {att.obtainedMarks}/{att.totalMarks} ({att.percentage.toFixed(1)}%)
                        </p>
                      </div>
                      <Badge variant={att.isPassed ? "success" : "destructive"}>
                        {att.isPassed ? "Passed" : "Needs Review"}
                      </Badge>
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
