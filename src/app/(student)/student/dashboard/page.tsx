import Link from "next/link";
import {
  BookOpen,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Library,
  PlayCircle,
} from "lucide-react";
import {
  StudentProgressChart,
  type StudentScorePoint,
} from "@/components/dashboard/student-progress-chart";
import {
  NotificationsPanel,
  type NotificationItem,
} from "@/components/student/notifications-panel";
import { StatCard } from "@/components/common/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { connectDB } from "@/lib/db/connect";
import { Enrollment } from "@/models/Enrollment";
import { Subject } from "@/models/Subject";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Book } from "@/models/Book";
import { Test } from "@/models/Test";
import { TestAttempt } from "@/models/TestAttempt";
import { Notification } from "@/models/Notification";
import {
  ATTEMPT_STATUS,
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  ROLES,
  TEST_STATUS,
} from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { format } from "date-fns";

export const metadata = {
  title: "Student Dashboard",
};

export default async function StudentDashboardPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const enrollments = await Enrollment.find({
    organizationId: user.organizationId,
    studentId: user.id,
    status: ENROLLMENT_STATUS.ACTIVE,
  })
    .populate("classId", "name description status")
    .lean();

  const classIds = enrollments
    .map((e) => e.classId)
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => (c as unknown as { _id: string })._id);

  const completedVideoIds = new Set(
    enrollments.flatMap((e) => (e.completedVideos || []).map((v) => v.toString()))
  );
  const completedNoteIds = new Set(
    enrollments.flatMap((e) => (e.completedNotes || []).map((n) => n.toString()))
  );

  const now = new Date();

  const [
    subjectCount,
    recentNotes,
    recentVideos,
    totalNotesCount,
    totalVideosCount,
    booksCount,
    upcomingTests,
    recentResults,
    notifications,
  ] = await Promise.all([
    Subject.countDocuments({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      status: ENTITY_STATUS.ACTIVE,
    }),
    Note.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .sort({ createdAt: -1 })
      .limit(4)
      .populate("subjectId", "name")
      .lean(),
    Video.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .sort({ createdAt: -1 })
      .limit(4)
      .populate("subjectId", "name")
      .lean(),
    Note.countDocuments({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    }),
    Video.countDocuments({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    }),
    Book.countDocuments({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    }),
    Test.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      status: TEST_STATUS.PUBLISHED,
      endDate: { $gte: now },
    })
      .sort({ startDate: 1 })
      .limit(4)
      .populate("subjectId", "name")
      .lean(),
    TestAttempt.find({
      organizationId: user.organizationId,
      studentId: user.id,
      status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
    })
      .sort({ submittedAt: -1 })
      .limit(4)
      .populate("testId", "title totalMarks")
      .lean(),
    Notification.find({
      organizationId: user.organizationId,
      $or: [{ recipientId: user.id }, { classId: { $in: classIds } }],
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),
  ]);

  const totalStudyItems = totalNotesCount + totalVideosCount;
  const completedCount = completedVideoIds.size + completedNoteIds.size;
  const progressPercent =
    totalStudyItems > 0
      ? Math.min(100, Math.round((completedCount / totalStudyItems) * 100))
      : 0;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-accent/40 to-card p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          {user.enrollmentNumber ? (
            <Badge variant="secondary" className="font-mono">
              Enrollment #{user.enrollmentNumber}
            </Badge>
          ) : null}
          <h1 className="text-2xl font-bold tracking-tight pt-1">
            Welcome back, {user.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            Track your enrolled classes, study materials, and upcoming online tests.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Button variant="outline" asChild>
            <Link href="/student/subjects">My Subjects</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/student/progress">Learning Progress</Link>
          </Button>
          <Button asChild>
            <Link href="/student/tests">Attempt Tests</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Enrolled Classes"
          value={enrollments.length}
          icon={GraduationCap}
          tone="primary"
        />
        <StatCard
          title="Subjects"
          value={subjectCount}
          icon={BookOpen}
          tone="violet"
        />
        <StatCard
          title="Books Available"
          value={booksCount}
          icon={Library}
          tone="emerald"
        />
        <StatCard
          title="Upcoming Tests"
          value={upcomingTests.length}
          icon={ClipboardCheck}
          tone="amber"
        />
      </div>

      {/* Learning Progress & Score Trend */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle>Overall Learning Progress</CardTitle>
              <Badge variant="secondary">{progressPercent}% Completed</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <Progress value={progressPercent} />
            <p className="text-xs text-muted-foreground">
              Completed {completedCount} of {totalStudyItems} published notes
              &amp; video lectures across your enrolled classes.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
              <div className="rounded-2xl bg-muted/50 p-3.5">
                <p className="text-muted-foreground">Notes Completed</p>
                <p className="text-lg font-bold mt-0.5">
                  {completedNoteIds.size}/{totalNotesCount}
                </p>
              </div>
              <div className="rounded-2xl bg-muted/50 p-3.5">
                <p className="text-muted-foreground">Lectures Watched</p>
                <p className="text-lg font-bold mt-0.5">
                  {completedVideoIds.size}/{totalVideosCount}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <StudentProgressChart
          data={[...recentResults]
            .reverse()
            .map((r): StudentScorePoint => {
              const t = r.testId as unknown as { title?: string } | null;
              return {
                label: t?.title || "Test",
                percentage: Number(r.percentage.toFixed(1)),
              };
            })}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Notes */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Recently Added Notes
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/notes">Browse all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentNotes.length === 0 ? (
              <p className="text-sm text-muted-foreground py-3">
                No notes available for your enrolled classes yet.
              </p>
            ) : (
              <div className="divide-y divide-border">
                {recentNotes.map((note) => {
                  const sub = note.subjectId as unknown as { name?: string } | null;
                  return (
                    <div
                      key={note._id.toString()}
                      className="flex items-center justify-between py-2.5 gap-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{note.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {sub?.name || "Subject"} · {note.type}
                        </p>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/student/notes/${note._id.toString()}`}>
                          Open
                        </Link>
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Videos */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <PlayCircle className="h-4 w-4 text-primary" />
              Recently Added Lectures
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/videos">Watch all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentVideos.length === 0 ? (
              <p className="text-sm text-muted-foreground py-3">
                No video lectures available yet.
              </p>
            ) : (
              <div className="divide-y divide-border">
                {recentVideos.map((vid) => {
                  const sub = vid.subjectId as unknown as { name?: string } | null;
                  return (
                    <div
                      key={vid._id.toString()}
                      className="flex items-center justify-between py-2.5 gap-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{vid.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {sub?.name || "Subject"}
                        </p>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/student/videos?videoId=${vid._id.toString()}`}>
                          Watch
                        </Link>
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Tests */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-primary" />
              Upcoming &amp; Active Tests
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/tests">All tests</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {upcomingTests.length === 0 ? (
              <p className="text-sm text-muted-foreground py-3">
                No upcoming tests scheduled right now.
              </p>
            ) : (
              <div className="divide-y divide-border">
                {upcomingTests.map((t) => (
                  <div
                    key={t._id.toString()}
                    className="flex items-center justify-between py-2.5 gap-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{t.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {t.durationMinutes} mins · {t.totalMarks} marks · Ends{" "}
                        {format(new Date(t.endDate), "MMM d, HH:mm")}
                      </p>
                    </div>
                    <Button size="sm" asChild>
                      <Link href={`/student/tests/${t._id.toString()}`}>
                        Details
                      </Link>
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Results */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Test Results</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/results">Full history</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentResults.length === 0 ? (
              <p className="text-sm text-muted-foreground py-3">
                You haven&apos;t completed any tests yet.
              </p>
            ) : (
              <div className="divide-y divide-border">
                {recentResults.map((res) => {
                  const test = res.testId as unknown as { title?: string } | null;
                  return (
                    <div
                      key={res._id.toString()}
                      className="flex items-center justify-between py-2.5 gap-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {test?.title || "Test"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {res.obtainedMarks}/{res.totalMarks} (
                          {res.percentage.toFixed(1)}%)
                        </p>
                      </div>
                      <Badge variant={res.isPassed ? "success" : "destructive"}>
                        {res.isPassed ? "Passed" : "Failed"}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Notifications */}
      <NotificationsPanel
        initialItems={notifications.map(
          (n): NotificationItem => ({
            _id: n._id.toString(),
            type: n.type,
            title: n.title,
            message: n.message,
            link: n.link,
            createdAt: n.createdAt.toISOString(),
            isRead: (n.readBy || []).some((id) => id.toString() === user.id),
          })
        )}
      />
    </div>
  );
}
