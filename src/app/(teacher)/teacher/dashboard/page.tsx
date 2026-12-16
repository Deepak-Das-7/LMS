import mongoose from "mongoose";
import Link from "next/link";
import {
  AlertCircle,
  Bell,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FileEdit,
  FileText,
  GraduationCap,
  Layers,
  Library,
  Megaphone,
  PlayCircle,
  Plus,
  Sparkles,
  Trophy,
  UserCheck,
  UserX,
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
import { Enrollment } from "@/models/Enrollment";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Book } from "@/models/Book";
import { Question } from "@/models/Question";
import { Test } from "@/models/Test";
import { TestAttempt } from "@/models/TestAttempt";
import { Notification } from "@/models/Notification";
import {
  ATTEMPT_STATUS,
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  ROLES,
  STAFF_ROLES,
  TEST_STATUS,
  USER_STATUS,
} from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { format } from "date-fns";
import { type TeacherTestStat } from "@/components/dashboard/teacher-analytics-chart";
import { TeacherAnalyticsChartLoader } from "@/components/dashboard/teacher-analytics-chart-loader";

export const metadata = {
  title: "Teacher Dashboard",
};

export default async function TeacherDashboardPage() {
  const user = await requirePageRole(STAFF_ROLES);
  await connectDB();

  const orgId = user.organizationId;
  const orgObjectId = orgId ? new mongoose.Types.ObjectId(orgId) : null;
  const now = new Date();

  const [
    totalStudents,
    activeStudentsCount,
    totalClasses,
    activeClassesCount,
    totalSubjects,
    totalChapters,
    publishedChaptersCount,
    totalNotes,
    publishedNotesCount,
    totalVideos,
    publishedVideosCount,
    totalBooks,
    publishedBooksCount,
    totalQuestions,
    totalTests,
    publishedTestsCount,
    liveTestsCount,
    activeEnrollmentsCount,
    pendingEnrollmentsCount,
    enrolledStudentIds,
    unreadNotificationsCount,
    recentStudents,
    recentAttempts,
    testAggregations,
    topPerformers,
  ] = await Promise.all([
    User.countDocuments({ organizationId: orgId, role: ROLES.STUDENT }),
    User.countDocuments({
      organizationId: orgId,
      role: ROLES.STUDENT,
      status: USER_STATUS.ACTIVE,
    }),
    ClassModel.countDocuments({ organizationId: orgId }),
    ClassModel.countDocuments({
      organizationId: orgId,
      status: ENTITY_STATUS.ACTIVE,
    }),
    Subject.countDocuments({ organizationId: orgId }),
    Chapter.countDocuments({ organizationId: orgId }),
    Chapter.countDocuments({ organizationId: orgId, isPublished: true }),
    Note.countDocuments({ organizationId: orgId }),
    Note.countDocuments({ organizationId: orgId, isPublished: true }),
    Video.countDocuments({ organizationId: orgId }),
    Video.countDocuments({ organizationId: orgId, isPublished: true }),
    Book.countDocuments({ organizationId: orgId }),
    Book.countDocuments({ organizationId: orgId, isPublished: true }),
    Question.countDocuments({ organizationId: orgId }),
    Test.countDocuments({ organizationId: orgId }),
    Test.countDocuments({ organizationId: orgId, status: TEST_STATUS.PUBLISHED }),
    Test.countDocuments({
      organizationId: orgId,
      status: TEST_STATUS.PUBLISHED,
      $and: [
        {
          $or: [
            { startDate: null },
            { startDate: { $exists: false } },
            { startDate: { $lte: now } },
          ],
        },
        {
          $or: [
            { endDate: null },
            { endDate: { $exists: false } },
            { endDate: { $gte: now } },
          ],
        },
      ],
    }),
    Enrollment.countDocuments({
      organizationId: orgId,
      status: ENROLLMENT_STATUS.ACTIVE,
    }),
    Enrollment.countDocuments({
      organizationId: orgId,
      status: ENROLLMENT_STATUS.SUSPENDED,
    }),
    Enrollment.distinct("studentId", { organizationId: orgId }),
    Notification.countDocuments({
      organizationId: orgId,
      $or: [{ recipientId: user.id }, { recipientId: null, classId: null }],
      isRead: false,
    }),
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
    orgObjectId
      ? TestAttempt.aggregate<{
          _id: string;
          avgPercentage: number;
          attempts: number;
          passedCount: number;
          studentDoc?: {
            name?: string;
            email?: string;
            enrollmentNumber?: string;
          };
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
              _id: "$studentId",
              avgPercentage: { $avg: "$percentage" },
              attempts: { $sum: 1 },
              passedCount: {
                $sum: { $cond: [{ $eq: ["$isPassed", true] }, 1, 0] },
              },
            },
          },
          { $sort: { avgPercentage: -1, attempts: -1 } },
          { $limit: 5 },
          {
            $lookup: {
              from: "users",
              localField: "_id",
              foreignField: "_id",
              as: "studentDoc",
            },
          },
          { $unwind: { path: "$studentDoc", preserveNullAndEmptyArrays: true } },
        ])
      : Promise.resolve([]),
  ]);

  const unenrolledStudentsCount = await User.countDocuments({
    organizationId: orgId,
    role: ROLES.STUDENT,
    _id: { $nin: enrolledStudentIds },
  });

  const draftChaptersCount = Math.max(0, totalChapters - publishedChaptersCount);
  const draftNotesCount = Math.max(0, totalNotes - publishedNotesCount);
  const draftVideosCount = Math.max(0, totalVideos - publishedVideosCount);
  const draftBooksCount = Math.max(0, totalBooks - publishedBooksCount);
  const draftTestsCount = Math.max(0, totalTests - publishedTestsCount);
  const draftContentCount =
    draftChaptersCount +
    draftNotesCount +
    draftVideosCount +
    draftBooksCount +
    draftTestsCount;

  const draftTargetHref =
    draftTestsCount > 0
      ? "/teacher/tests?status=DRAFT"
      : draftNotesCount > 0
        ? "/teacher/notes?published=false"
        : draftChaptersCount > 0
          ? "/teacher/chapters?published=false"
          : "/teacher/chapters";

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
            Manage your classes, curriculum content, students, announcements, and online tests.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 md:flex md:flex-wrap md:gap-2 shrink-0">
          <Button variant="outline" className="max-md:px-2 max-md:text-[11px]" asChild>
            <Link href="/teacher/classes">
              <GraduationCap className="h-3.5 w-3.5 md:mr-1.5" />
              <span className="md:hidden">Classes</span>
              <span className="hidden md:inline">Manage Classes</span>
            </Link>
          </Button>
          <Button variant="outline" className="max-md:px-2 max-md:text-[11px]" asChild>
            <Link href="/teacher/notes">
              <FileText className="h-3.5 w-3.5 md:mr-1.5" />
              <span className="md:hidden">Notes</span>
              <span className="hidden md:inline">Upload Notes</span>
            </Link>
          </Button>
          <Button variant="outline" className="max-md:px-2 max-md:text-[11px]" asChild>
            <Link href="/teacher/notifications">
              <Megaphone className="h-3.5 w-3.5 md:mr-1.5" />
              <span className="md:hidden">Announce</span>
              <span className="hidden md:inline">Post Announcement</span>
            </Link>
          </Button>
          <Button className="max-md:px-2 max-md:text-[11px]" asChild>
            <Link href="/teacher/tests">
              <Plus className="h-3.5 w-3.5 md:mr-1.5" />
              <span className="md:hidden">New Test</span>
              <span className="hidden md:inline">Create Test</span>
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
        <Link
          href="/teacher/students?enrollment=UNENROLLED"
          className="group rounded-xl border border-border bg-card p-2.5 md:p-4 transition hover:border-primary/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] md:text-xs font-medium text-muted-foreground truncate">
                Unenrolled Students
              </p>
              <p className="text-lg md:text-2xl font-bold tracking-tight mt-0.5">
                {unenrolledStudentsCount}
              </p>
              <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                {unenrolledStudentsCount > 0 ? "Need class assignment" : "All students assigned"}
              </p>
            </div>
            <div
              className={
                unenrolledStudentsCount > 0
                  ? "h-8 w-8 md:h-9 md:w-9 rounded-lg bg-amber-500/12 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0"
                  : "h-8 w-8 md:h-9 md:w-9 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0"
              }
            >
              {unenrolledStudentsCount > 0 ? (
                <UserX className="h-4 w-4" />
              ) : (
                <UserCheck className="h-4 w-4" />
              )}
            </div>
          </div>
        </Link>

        <Link
          href="/teacher/students?enrollment=SUSPENDED"
          className="group rounded-xl border border-border bg-card p-2.5 md:p-4 transition hover:border-primary/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] md:text-xs font-medium text-muted-foreground truncate">
                Paused / Pending
              </p>
              <p className="text-lg md:text-2xl font-bold tracking-tight mt-0.5">
                {pendingEnrollmentsCount}
              </p>
              <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                {pendingEnrollmentsCount > 0
                  ? "Awaiting approval / resume"
                  : "No pending enrollments"}
              </p>
            </div>
            <div
              className={
                pendingEnrollmentsCount > 0
                  ? "h-8 w-8 md:h-9 md:w-9 rounded-lg bg-amber-500/12 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0"
                  : "h-8 w-8 md:h-9 md:w-9 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0"
              }
            >
              <Clock className="h-4 w-4" />
            </div>
          </div>
        </Link>

        <Link
          href={draftTargetHref}
          className="group rounded-xl border border-border bg-card p-2.5 md:p-4 transition hover:border-primary/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] md:text-xs font-medium text-muted-foreground truncate">
                Draft / Unpublished
              </p>
              <p className="text-lg md:text-2xl font-bold tracking-tight mt-0.5">
                {draftContentCount}
              </p>
              <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                {draftTestsCount} tests · {draftNotesCount} notes · {draftChaptersCount} ch
              </p>
            </div>
            <div
              className={
                draftContentCount > 0
                  ? "h-8 w-8 md:h-9 md:w-9 rounded-lg bg-violet-500/12 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0"
                  : "h-8 w-8 md:h-9 md:w-9 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0"
              }
            >
              <FileEdit className="h-4 w-4" />
            </div>
          </div>
        </Link>

        <Link
          href="/teacher/notifications"
          className="group rounded-xl border border-border bg-card p-2.5 md:p-4 transition hover:border-primary/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] md:text-xs font-medium text-muted-foreground truncate">
                Inbox & Alerts
              </p>
              <p className="text-lg md:text-2xl font-bold tracking-tight mt-0.5">
                {unreadNotificationsCount}
              </p>
              <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                {unreadNotificationsCount > 0
                  ? "Unread requests & inquiries"
                  : "Post notices to students"}
              </p>
            </div>
            <div
              className={
                unreadNotificationsCount > 0
                  ? "h-8 w-8 md:h-9 md:w-9 rounded-lg bg-primary/12 text-primary flex items-center justify-center shrink-0"
                  : "h-8 w-8 md:h-9 md:w-9 rounded-lg bg-muted text-muted-foreground flex items-center justify-center shrink-0"
              }
            >
              {unreadNotificationsCount > 0 ? (
                <AlertCircle className="h-4 w-4" />
              ) : (
                <Bell className="h-4 w-4" />
              )}
            </div>
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
        <StatCard
          title="Students"
          value={totalStudents}
          subtitle={`${activeStudentsCount} active · ${activeEnrollmentsCount} enrollments`}
          icon={Users}
          tone="primary"
          href="/teacher/students"
        />
        <StatCard
          title="Classes"
          value={totalClasses}
          subtitle={`${activeClassesCount} active classes`}
          icon={GraduationCap}
          tone="emerald"
          href="/teacher/classes"
        />
        <StatCard
          title="Subjects"
          value={totalSubjects}
          subtitle="Curriculum courses"
          icon={BookOpen}
          tone="violet"
          href="/teacher/subjects"
        />
        <StatCard
          title="Chapters"
          value={totalChapters}
          subtitle={`${publishedChaptersCount} published · ${draftChaptersCount} draft`}
          icon={Layers}
          tone="amber"
          href="/teacher/chapters"
        />
        <StatCard
          title="Notes"
          value={totalNotes}
          subtitle={`${publishedNotesCount} published · ${draftNotesCount} draft`}
          icon={FileText}
          tone="primary"
          href="/teacher/notes"
        />
        <StatCard
          title="Video Lectures"
          value={totalVideos}
          subtitle={`${publishedVideosCount} published · ${draftVideosCount} draft`}
          icon={PlayCircle}
          tone="violet"
          href="/teacher/videos"
        />
        <StatCard
          title="Books"
          value={totalBooks}
          subtitle={`${publishedBooksCount} published library items`}
          icon={Library}
          tone="emerald"
          href="/teacher/books"
        />
        <StatCard
          title="Test Series"
          value={totalTests}
          subtitle={`${liveTestsCount} live · ${totalQuestions} bank questions`}
          icon={ClipboardCheck}
          tone="amber"
          href="/teacher/tests"
        />
      </div>

      <TeacherAnalyticsChartLoader data={chartData} />

      <div className="grid gap-3 md:gap-6 lg:grid-cols-3">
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
                    <Link
                      key={stu._id.toString()}
                      href={`/teacher/students/${stu._id.toString()}`}
                      className="flex items-center justify-between py-3 gap-3 rounded-lg px-2 -mx-2 transition hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-sm font-medium">{stu.name}</p>
                          {stu.enrollmentNumber ? (
                            <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                              #{stu.enrollmentNumber}
                            </span>
                          ) : null}
                        </div>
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
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </Link>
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
                      _id?: { toString(): string };
                      title?: string;
                    } | null;
                    const resultHref = test?._id
                      ? `/teacher/results?testId=${test._id.toString()}`
                      : "/teacher/results";
                    return (
                      <Link
                        key={att._id.toString()}
                        href={resultHref}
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
                      _id?: { toString(): string };
                      title?: string;
                    } | null;
                    const resultHref = test?._id
                      ? `/teacher/results?testId=${test._id.toString()}`
                      : "/teacher/results";
                    return (
                      <Link
                        key={att._id.toString()}
                        href={resultHref}
                        className="flex items-center justify-between py-3 gap-3 rounded-lg px-2 -mx-2 transition hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {student?.name || "Student"} — {test?.title || "Test"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Score: {att.obtainedMarks}/{att.totalMarks} ({att.percentage.toFixed(1)}%)
                            {att.status === ATTEMPT_STATUS.AUTO_SUBMITTED
                              ? " · Auto-submitted"
                              : ""}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Badge variant={att.isPassed ? "success" : "destructive"}>
                            {att.isPassed ? "Passed" : "Needs Review"}
                          </Badge>
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-1.5">
              <Trophy className="h-3.5 w-3.5 text-amber-500 shrink-0" />
              <span className="truncate">Top Student Performers</span>
            </CardTitle>
            <Button variant="ghost" size="sm" className="max-md:h-8 max-md:px-2 max-md:text-xs shrink-0" asChild>
              <Link href="/teacher/results">Leaderboard</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {topPerformers.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground py-3 md:py-4">
                Completed test attempts will rank top students here.
              </p>
            ) : (
              <>
                <div className="md:hidden space-y-1.5">
                  {topPerformers.map((tp, rankIdx) => (
                    <Link
                      key={String(tp._id)}
                      href={`/teacher/students/${String(tp._id)}`}
                      className="flex items-center gap-2.5 rounded-lg border border-border p-2 transition hover:border-primary/40 active:scale-[0.99]"
                    >
                      <div className="h-11 w-11 rounded-lg bg-amber-500/12 text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                        #{rankIdx + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold">
                          {tp.studentDoc?.name || "Student"}
                        </p>
                        <p className="text-[11px] text-muted-foreground truncate">
                          Avg {tp.avgPercentage.toFixed(1)}% · {tp.passedCount}/{tp.attempts} passed
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    </Link>
                  ))}
                </div>

                <div className="hidden md:block divide-y divide-border">
                  {topPerformers.map((tp, rankIdx) => (
                    <Link
                      key={String(tp._id)}
                      href={`/teacher/students/${String(tp._id)}`}
                      className="flex items-center justify-between py-3 gap-3 rounded-lg px-2 -mx-2 transition hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold text-xs">
                          #{rankIdx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {tp.studentDoc?.name || "Student"}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {tp.attempts} test{tp.attempts === 1 ? "" : "s"} · {tp.passedCount} passed
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge variant="success">
                          {tp.avgPercentage.toFixed(1)}%
                        </Badge>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
