import Link from "next/link";
import {
  Bell,
  BookOpen,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Library,
  PlayCircle,
} from "lucide-react";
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
      classId: { $in: classIds },
      status: ENTITY_STATUS.ACTIVE,
    }),
    Note.find({ classId: { $in: classIds }, isPublished: true })
      .sort({ createdAt: -1 })
      .limit(4)
      .populate("subjectId", "name")
      .lean(),
    Video.find({ classId: { $in: classIds }, isPublished: true })
      .sort({ createdAt: -1 })
      .limit(4)
      .populate("subjectId", "name")
      .lean(),
    Note.countDocuments({ classId: { $in: classIds }, isPublished: true }),
    Video.countDocuments({ classId: { $in: classIds }, isPublished: true }),
    Book.countDocuments({ classId: { $in: classIds }, isPublished: true }),
    Test.find({
      classId: { $in: classIds },
      status: TEST_STATUS.PUBLISHED,
      endDate: { $gte: now },
    })
      .sort({ startDate: 1 })
      .limit(4)
      .populate("subjectId", "name")
      .lean(),
    TestAttempt.find({
      studentId: user.id,
      status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
    })
      .sort({ submittedAt: -1 })
      .limit(4)
      .populate("testId", "title totalMarks")
      .lean(),
    Notification.find({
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Welcome, {user.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {user.enrollmentNumber
              ? `Enrollment #${user.enrollmentNumber} · `
              : ""}
            Track your classes, materials, and upcoming online tests.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" asChild>
            <Link href="/student/classes">My Classes</Link>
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

      {/* Learning Progress */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Overall Learning Progress</CardTitle>
            <Badge variant="secondary">{progressPercent}% Completed</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <Progress value={progressPercent} />
          <p className="text-xs text-muted-foreground">
            Completed {completedCount} of {totalStudyItems} published notes &amp;
            video lectures across your enrolled classes.
          </p>
        </CardContent>
      </Card>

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
                        <Link href={`/student/notes?noteId=${note._id.toString()}`}>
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
      <Card id="notifications">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" />
            Recent Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          {notifications.length === 0 ? (
            <p className="text-sm text-muted-foreground py-3">
              No notifications yet.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {notifications.map((n) => (
                <div
                  key={n._id.toString()}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-3 gap-2"
                >
                  <div>
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.message}</p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {format(new Date(n.createdAt), "MMM d, h:mm a")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
