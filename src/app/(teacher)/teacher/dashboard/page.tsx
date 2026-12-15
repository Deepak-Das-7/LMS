import mongoose from "mongoose";
import Link from "next/link";
import {
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Layers,
  Library,
  PlayCircle,
  Plus,
  Sparkles,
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
    <div className="space-y-3 md:space-y-6">
      <div className="rounded-xl md:rounded-2xl border border-border bg-linear-to-r from-primary/10 via-accent/40 to-card p-3.5 md:p-6 flex flex-col gap-2.5 md:gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-0.5 md:space-y-1">
          <Badge variant="secondary" className="gap-1">
            <Sparkles className="h-3 w-3 md:hidden" />
            Teacher Control Center
          </Badge>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight pt-0.5 md:pt-1">
            Welcome back, {user.name}
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-2 md:line-clamp-none">
            Manage your classes, curriculum content, students, and online tests.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-1.5 md:flex md:flex-wrap md:gap-2 shrink-0">
          <Button variant="outline" className="max-md:px-2 max-md:text-[11px]" asChild>
            <Link href="/teacher/classes">
              <GraduationCap className="h-3.5 w-3.5 md:hidden" />
              <span className="md:hidden">Classes</span>
              <span className="hidden md:inline">Manage Classes</span>
            </Link>
          </Button>
          <Button variant="outline" className="max-md:px-2 max-md:text-[11px]" asChild>
            <Link href="/teacher/notes">
              <FileText className="h-3.5 w-3.5 md:hidden" />
              <span className="md:hidden">Notes</span>
              <span className="hidden md:inline">Upload Notes</span>
            </Link>
          </Button>
          <Button className="max-md:px-2 max-md:text-[11px]" asChild>
            <Link href="/teacher/tests">
              <Plus className="h-3.5 w-3.5 md:hidden" />
              <span className="md:hidden">New Test</span>
              <span className="hidden md:inline">Create Test</span>
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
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

      <div className="grid gap-3 md:gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-primary shrink-0 md:hidden" />
              <span className="truncate">Recent Student Registrations</span>
            </CardTitle>
            <Button variant="ghost" size="sm" className="max-md:h-8 max-md:px-2 max-md:text-xs shrink-0" asChild>
              <Link href="/teacher/students">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentStudents.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground py-3 md:py-4">
                No students registered yet.
              </p>
            ) : (
              <>
                <div className="md:hidden space-y-1.5">
                  {recentStudents.map((stu) => (
                    <Link
                      key={stu._id.toString()}
                      href={`/teacher/students/${stu._id.toString()}`}
                      aria-label={`View student ${stu.name}`}
                      className="flex items-center gap-2.5 rounded-lg border border-border p-2 transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="h-11 w-11 rounded-lg bg-primary/10 text-primary font-semibold text-sm flex items-center justify-center shrink-0">
                        {stu.name.trim().charAt(0).toUpperCase() || "S"}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-xs font-semibold">{stu.name}</p>
                          <Badge
                            variant={
                              stu.status === "ACTIVE" ? "success" : "secondary"
                            }
                            className="shrink-0"
                          >
                            {stu.status}
                          </Badge>
                        </div>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {stu.email} · {format(new Date(stu.createdAt), "MMM d")}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    </Link>
                  ))}
                </div>

                <div className="hidden md:block divide-y divide-border">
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
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-1.5">
              <ClipboardCheck className="h-3.5 w-3.5 text-primary shrink-0 md:hidden" />
              <span className="truncate">Recent Test Submissions</span>
            </CardTitle>
            <Button variant="ghost" size="sm" className="max-md:h-8 max-md:px-2 max-md:text-xs shrink-0" asChild>
              <Link href="/teacher/results">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentAttempts.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground py-3 md:py-4">
                No test submissions recorded yet.
              </p>
            ) : (
              <>
                <div className="md:hidden space-y-1.5">
                  {recentAttempts.map((att) => {
                    const student = att.studentId as unknown as {
                      name?: string;
                      email?: string;
                    } | null;
                    const test = att.testId as unknown as {
                      title?: string;
                    } | null;
                    return (
                      <Link
                        key={att._id.toString()}
                        href="/teacher/results"
                        aria-label={`Review submission from ${student?.name || "Student"}`}
                        className="flex items-center gap-2.5 rounded-lg border border-border p-2 transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div
                          className={
                            att.isPassed
                              ? "h-11 w-11 rounded-lg bg-emerald-500/10 text-emerald-600 font-bold text-xs flex items-center justify-center shrink-0"
                              : "h-11 w-11 rounded-lg bg-destructive/10 text-destructive font-bold text-xs flex items-center justify-center shrink-0"
                          }
                        >
                          {Math.round(att.percentage)}%
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <p className="truncate text-xs font-semibold">
                              {student?.name || "Student"} — {test?.title || "Test"}
                            </p>
                            <Badge
                              variant={att.isPassed ? "success" : "destructive"}
                              className="shrink-0"
                            >
                              {att.isPassed ? "Passed" : "Needs Review"}
                            </Badge>
                          </div>
                          <p className="text-[11px] text-muted-foreground truncate">
                            Score: {att.obtainedMarks}/{att.totalMarks} ({att.percentage.toFixed(1)}%)
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                      </Link>
                    );
                  })}
                </div>

                <div className="hidden md:block divide-y divide-border">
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
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
