import Link from "next/link";
import {
  Award,
  Bookmark as BookmarkIcon,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Library,
  PlayCircle,
  Sparkles,
  TrendingUp,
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
import { LocalizedStatus, LocalizedText } from "@/components/common/localized-text";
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
import { Bookmark } from "@/models/Bookmark";
import { Question } from "@/models/Question";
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
    allPublishedNotes,
    allPublishedVideos,
    booksCount,
    bookmarksCount,
    practiceQuestionsCount,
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
    Note.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .select("_id title")
      .lean(),
    Video.find({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .select("_id title")
      .lean(),
    Book.countDocuments({
      organizationId: user.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    }),
    Bookmark.countDocuments({
      organizationId: user.organizationId,
      studentId: user.id,
    }),
    Question.countDocuments({
      organizationId: user.organizationId,
      classId: { $in: classIds },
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
      .populate("testId", "title totalMarks showResultsImmediately")
      .lean(),
    Notification.find({
      organizationId: user.organizationId,
      $or: [
        { recipientId: user.id },
        { classId: { $in: classIds } },
        { recipientId: null, classId: null },
      ],
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),
  ]);

  const publishedNoteIds = new Set(allPublishedNotes.map((n) => n._id.toString()));
  const publishedVideoIds = new Set(allPublishedVideos.map((v) => v._id.toString()));
  const totalNotesCount = publishedNoteIds.size;
  const totalVideosCount = publishedVideoIds.size;
  const completedPublishedNotesCount = [...completedNoteIds].filter((id) =>
    publishedNoteIds.has(id)
  ).length;
  const completedPublishedVideosCount = [...completedVideoIds].filter((id) =>
    publishedVideoIds.has(id)
  ).length;
  const totalStudyItems = totalNotesCount + totalVideosCount;
  const completedCount =
    completedPublishedNotesCount + completedPublishedVideosCount;
  const progressPercent =
    totalStudyItems > 0
      ? Math.min(100, Math.round((completedCount / totalStudyItems) * 100))
      : 0;

  const nextNote = allPublishedNotes.find(
    (n) => !completedNoteIds.has(n._id.toString())
  );
  const nextVideo = allPublishedVideos.find(
    (v) => !completedVideoIds.has(v._id.toString())
  );
  const nextStep = nextNote
    ? {
      label: `Read Note: ${nextNote.title}`,
      href: `/student/notes/${nextNote._id.toString()}`,
    }
    : nextVideo
      ? {
        label: `Watch Video: ${nextVideo.title}`,
        href: `/student/videos?videoId=${nextVideo._id.toString()}`,
      }
      : upcomingTests[0]
        ? {
          label: `Attempt Test: ${upcomingTests[0].title}`,
          href: `/student/tests/${upcomingTests[0]._id.toString()}`,
        }
        : null;

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="rounded-xl md:rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-accent/40 to-card p-3 md:p-6 flex flex-col gap-2.5 md:gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-0.5 md:space-y-1 min-w-0">
          {user.enrollmentNumber ? (
            <Badge variant="secondary" className="font-mono text-[11px] md:text-xs">
              <LocalizedText
                id="studentEnrollmentBadge"
                vars={{ num: user.enrollmentNumber }}
              />
            </Badge>
          ) : null}
          <h1 className="text-lg md:text-2xl font-bold tracking-tight pt-0.5 md:pt-1 flex items-center gap-2 truncate">
            <GraduationCap className="h-4 w-4 md:h-5 md:w-5 text-blue-500 shrink-0" aria-hidden="true" />
            <span className="truncate">
              <LocalizedText id="welcomeBackName" vars={{ name: user.name }} />
            </span>
          </h1>
          <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
            <LocalizedText id="studentHeroDesc" />
          </p>
        </div>
        <div className="grid grid-cols-3 md:flex gap-1.5 md:gap-2 shrink-0">
          <Button variant="outline" size="sm" asChild className="md:h-10 md:px-4 md:text-sm">
            <Link href="/student/subjects">
              <BookOpen className="h-3.5 w-3.5 md:h-4 md:w-4 text-emerald-500" aria-hidden="true" />
              <span className="md:hidden"><LocalizedText id="navSubjects" /></span>
              <span className="hidden md:inline"><LocalizedText id="navMySubjects" /></span>
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild className="md:h-10 md:px-4 md:text-sm">
            <Link href="/student/progress">
              <TrendingUp className="h-3.5 w-3.5 md:h-4 md:w-4 text-sky-500" aria-hidden="true" />
              <span className="md:hidden"><LocalizedText id="studentProgressShort" /></span>
              <span className="hidden md:inline"><LocalizedText id="navLearningProgress" /></span>
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild className="hidden md:inline-flex md:h-10 md:px-4 md:text-sm">
            <Link href="/student/practice">
              <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <LocalizedText id="navPracticeLab" />
            </Link>
          </Button>
          <Button size="sm" asChild className="md:h-10 md:px-4 md:text-sm">
            <Link href="/student/tests">
              <ClipboardCheck className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" />
              <span className="md:hidden"><LocalizedText id="studentTestsShort" /></span>
              <span className="hidden md:inline"><LocalizedText id="studentAttemptTests" /></span>
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
        <StatCard
          title={<LocalizedText id="studentStatEnrolled" />}
          value={enrollments.length}
          icon={GraduationCap}
          tone="primary"
          href="/student/classes"
        />
        <StatCard
          title={<LocalizedText id="navSubjects" />}
          value={subjectCount}
          icon={BookOpen}
          tone="violet"
          href="/student/subjects"
        />
        <StatCard
          title={<LocalizedText id="studentBooksAvailable" />}
          value={booksCount}
          icon={Library}
          tone="emerald"
          href="/student/books"
        />
        <StatCard
          title={<LocalizedText id="studentUpcomingTests" />}
          value={upcomingTests.length}
          icon={ClipboardCheck}
          tone="amber"
          href="/student/tests"
        />
      </div>

      {enrollments.length === 0 ? (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="p-3 md:p-5 flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold">
                <LocalizedText id="studentNoActiveClassTitle" />
              </p>
              <p className="text-xs text-muted-foreground">
                <LocalizedText id="studentNoActiveClassDesc" />
              </p>
            </div>
            <Button size="sm" asChild className="shrink-0 self-start md:self-auto">
              <Link href="/student/classes">
                <LocalizedText id="studentExploreAvailableClasses" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : nextStep ? (
        <Card className="border-primary/25 bg-primary/5">
          <CardContent className="p-2.5 md:p-4 flex items-center justify-between gap-2.5">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                <LocalizedText id="studentRecommendedNext" />
              </p>
              <p className="truncate text-xs md:text-sm font-medium mt-0.5">
                {nextStep.label}
              </p>
            </div>
            <Button size="sm" asChild className="shrink-0">
              <Link href={nextStep.href}>
                <LocalizedText id="commonContinue" />
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : null}

      {/* Quick Study Hub (4 Cards in a Row on Laptop) */}
      <div className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
        <Link
          href="/student/practice"
          className="group rounded-xl border border-border bg-card p-2.5 md:p-4 transition hover:border-primary/40 hover:shadow-sm"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] md:text-xs font-medium text-muted-foreground truncate">
                <LocalizedText id="navPracticeLab" />
              </p>
              <p className="text-base md:text-xl font-bold mt-0.5">
                <LocalizedText
                  id="studentQsCount"
                  vars={{ count: practiceQuestionsCount }}
                />
              </p>
              <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                <LocalizedText id="studentPracticeDrillSub" />
              </p>
            </div>
            <div className="h-8 w-8 md:h-9 md:w-9 rounded-lg bg-primary/12 text-primary flex items-center justify-center shrink-0">
              <Sparkles className="h-4 w-4" />
            </div>
          </div>
        </Link>

        <Link
          href="/student/bookmarks"
          className="group rounded-xl border border-border bg-card p-2.5 md:p-4 transition hover:border-primary/40 hover:shadow-sm"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] md:text-xs font-medium text-muted-foreground truncate">
                <LocalizedText id="navSavedBookmarks" />
              </p>
              <p className="text-base md:text-xl font-bold mt-0.5">
                {bookmarksCount}
              </p>
              <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                <LocalizedText
                  id={
                    bookmarksCount > 0
                      ? "studentBookmarksPinned"
                      : "studentBookmarksSavePrompt"
                  }
                />
              </p>
            </div>
            <div className="h-8 w-8 md:h-9 md:w-9 rounded-lg bg-amber-500/12 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <BookmarkIcon className="h-4 w-4" />
            </div>
          </div>
        </Link>

        <Link
          href="/student/progress"
          className="group rounded-xl border border-border bg-card p-2.5 md:p-4 transition hover:border-primary/40 hover:shadow-sm"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] md:text-xs font-medium text-muted-foreground truncate">
                <LocalizedText id="studentCourseMastery" />
              </p>
              <p className="text-base md:text-xl font-bold mt-0.5">
                {progressPercent}%
              </p>
              <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                <LocalizedText
                  id="studentLessonsFinished"
                  vars={{ completed: completedCount, total: totalStudyItems }}
                />
              </p>
            </div>
            <div className="h-8 w-8 md:h-9 md:w-9 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
        </Link>

        <Link
          href="/student/results"
          className="group rounded-xl border border-border bg-card p-2.5 md:p-4 transition hover:border-primary/40 hover:shadow-sm"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] md:text-xs font-medium text-muted-foreground truncate">
                <LocalizedText id="studentTestHistory" />
              </p>
              <p className="text-base md:text-xl font-bold mt-0.5">
                {recentResults.length}
              </p>
              <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                <LocalizedText id="studentReviewScores" />
              </p>
            </div>
            <div className="h-8 w-8 md:h-9 md:w-9 rounded-lg bg-violet-500/12 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
              <Award className="h-4 w-4" />
            </div>
          </div>
        </Link>
      </div>

      {/* Learning Progress & Score Trend */}
      <div className="grid gap-3 md:gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2 md:pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-1.5">
                <TrendingUp className="h-4 w-4 text-blue-500" aria-hidden="true" />
                <LocalizedText id="studentOverallProgress" />
              </CardTitle>
              <Badge variant="secondary">
                <LocalizedText
                  id="studentPercentDone"
                  vars={{ percent: progressPercent }}
                />
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 md:space-y-3">
            <Progress value={progressPercent} />
            <p className="text-[11px] md:text-xs line-clamp-1 md:line-clamp-none text-muted-foreground">
              <LocalizedText
                id="studentCompletedStudySummary"
                vars={{ completed: completedCount, total: totalStudyItems }}
              />
            </p>
            <div className="grid grid-cols-2 gap-2 md:gap-3 pt-1 md:pt-2 text-xs">
              <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2.5 md:p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] md:text-xs text-muted-foreground">
                    <LocalizedText id="progressNotesLabel" />
                  </p>
                  <p className="text-base md:text-lg font-bold mt-0.5">
                    {completedPublishedNotesCount}/{totalNotesCount}
                  </p>
                </div>
                <FileText className="h-4 w-4 md:h-5 md:w-5 text-sky-500 shrink-0" aria-hidden="true" />
              </div>
              <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2.5 md:p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] md:text-xs text-muted-foreground">
                    <LocalizedText id="progressVideosLabel" />
                  </p>
                  <p className="text-base md:text-lg font-bold mt-0.5">
                    {completedPublishedVideosCount}/{totalVideosCount}
                  </p>
                </div>
                <PlayCircle className="h-4 w-4 md:h-5 md:w-5 text-rose-500 shrink-0" aria-hidden="true" />
              </div>
            </div>
          </CardContent>
        </Card>

        <StudentProgressChart
          data={[...recentResults]
            .filter((r) => {
              const t = r.testId as unknown as {
                showResultsImmediately?: boolean;
              } | null;
              return t?.showResultsImmediately !== false;
            })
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

      <div className="grid gap-3 md:gap-6 lg:grid-cols-2">
        {/* Recent Notes */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <LocalizedText id="studentRecentNotesTitle" />
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/notes">
                <span className="md:hidden"><LocalizedText id="commonAll" /></span>
                <span className="hidden md:inline"><LocalizedText id="studentBrowseAll" /></span>
                <ChevronRight className="h-3.5 w-3.5 md:hidden" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentNotes.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground py-2 md:py-3">
                <LocalizedText id="studentNoNotes" />
              </p>
            ) : (
              <div className="divide-y divide-border">
                {recentNotes.map((note) => {
                  const sub = note.subjectId as unknown as { name?: string } | null;
                  const noteHref = `/student/notes/${note._id.toString()}`;
                  const isDone = completedNoteIds.has(note._id.toString());
                  return (
                    <div key={note._id.toString()}>
                      <Link
                        href={noteHref}
                        className="md:hidden flex items-center gap-2.5 py-2 min-h-[44px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <FileText className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-foreground">{note.title}</p>
                          <p className="truncate text-[11px] text-muted-foreground">
                            {sub?.name || "Subject"} · {note.type}
                            {isDone ? (
                              <>
                                {" · "}
                                <LocalizedStatus status="Done" />
                              </>
                            ) : null}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                      </Link>
                      <div className="hidden md:flex items-center justify-between py-2.5 gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-medium">{note.title}</p>
                            {isDone ? (
                              <Badge variant="success" className="text-[10px]">
                                <LocalizedStatus status="Done" />
                              </Badge>
                            ) : null}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {sub?.name || "Subject"} · {note.type}
                          </p>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={noteHref}>
                            <LocalizedText id="commonOpen" />
                          </Link>
                        </Button>
                      </div>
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
              <PlayCircle className="h-4 w-4 text-rose-500" aria-hidden="true" />
              <LocalizedText id="studentRecentLecturesTitle" />
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/videos">
                <span className="md:hidden"><LocalizedText id="commonAll" /></span>
                <span className="hidden md:inline"><LocalizedText id="studentWatchAll" /></span>
                <ChevronRight className="h-3.5 w-3.5 md:hidden" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentVideos.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground py-2 md:py-3">
                <LocalizedText id="studentNoVideos" />
              </p>
            ) : (
              <div className="divide-y divide-border">
                {recentVideos.map((vid) => {
                  const sub = vid.subjectId as unknown as { name?: string } | null;
                  const vidHref = `/student/videos?videoId=${vid._id.toString()}`;
                  const isDone = completedVideoIds.has(vid._id.toString());
                  return (
                    <div key={vid._id.toString()}>
                      <Link
                        href={vidHref}
                        className="md:hidden flex items-center gap-2.5 py-2 min-h-[44px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                          <PlayCircle className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-foreground">{vid.title}</p>
                          <p className="truncate text-[11px] text-muted-foreground">
                            {sub?.name || "Subject"}
                            {vid.duration ? ` · ${vid.duration}` : ""}
                            {isDone ? (
                              <>
                                {" · "}
                                <LocalizedStatus status="Watched" />
                              </>
                            ) : null}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                      </Link>
                      <div className="hidden md:flex items-center justify-between py-2.5 gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-medium">{vid.title}</p>
                            {isDone ? (
                              <Badge variant="success" className="text-[10px]">
                                <LocalizedStatus status="Watched" />
                              </Badge>
                            ) : null}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {sub?.name || "Subject"}
                            {vid.duration ? ` · ${vid.duration}` : ""}
                          </p>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={vidHref}>
                            <LocalizedText id="studentWatch" />
                          </Link>
                        </Button>
                      </div>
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
              <ClipboardCheck className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <LocalizedText id="studentUpcomingActiveTests" />
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/tests">
                <span className="md:hidden"><LocalizedText id="commonAll" /></span>
                <span className="hidden md:inline"><LocalizedText id="studentAllTests" /></span>
                <ChevronRight className="h-3.5 w-3.5 md:hidden" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {upcomingTests.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground py-2 md:py-3">
                <LocalizedText id="studentNoUpcomingTestsDesc" />
              </p>
            ) : (
              <div className="divide-y divide-border">
                {upcomingTests.map((t) => {
                  const testHref = `/student/tests/${t._id.toString()}`;
                  return (
                    <div key={t._id.toString()}>
                      <Link
                        href={testHref}
                        className="md:hidden flex items-center gap-2.5 py-2 min-h-[44px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/12 text-amber-600 dark:text-amber-400">
                          <ClipboardCheck className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-foreground">{t.title}</p>
                          <p className="truncate text-[11px] text-muted-foreground">
                            <LocalizedText
                              id="studentTestMetaCompact"
                              vars={{
                                mins: t.durationMinutes,
                                marks: t.totalMarks,
                                date: format(new Date(t.endDate), "MMM d"),
                              }}
                            />
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                      </Link>
                      <div className="hidden md:flex items-center justify-between py-2.5 gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{t.title}</p>
                          <p className="text-xs text-muted-foreground">
                            <LocalizedText
                              id="studentTestMetaFull"
                              vars={{
                                mins: t.durationMinutes,
                                marks: t.totalMarks,
                                date: format(new Date(t.endDate), "MMM d, HH:mm"),
                              }}
                            />
                          </p>
                        </div>
                        <Button size="sm" asChild>
                          <Link href={testHref}>
                            <LocalizedText id="commonDetails" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Results */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Award className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              <LocalizedText id="studentRecentResultsTitle" />
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/results">
                <span className="md:hidden"><LocalizedText id="commonAll" /></span>
                <span className="hidden md:inline"><LocalizedText id="studentFullHistory" /></span>
                <ChevronRight className="h-3.5 w-3.5 md:hidden" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentResults.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground py-2 md:py-3">
                <LocalizedText id="studentNoCompletedTests" />
              </p>
            ) : (
              <div className="divide-y divide-border">
                {recentResults.map((res) => {
                  const test = res.testId as unknown as {
                    title?: string;
                    showResultsImmediately?: boolean;
                  } | null;
                  const canShowResult = test?.showResultsImmediately !== false;
                  const resultHref = `/student/results/${res._id.toString()}`;
                  return (
                    <div key={res._id.toString()}>
                      <Link
                        href={resultHref}
                        className="md:hidden flex items-center justify-between gap-2.5 py-2 min-h-[44px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-foreground">
                            {test?.title || "Test"}
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            {canShowResult ? (
                              `${res.obtainedMarks}/${res.totalMarks} (${res.percentage.toFixed(1)}%)`
                            ) : (
                              <LocalizedText id="studentResultPendingRelease" />
                            )}
                          </p>
                        </div>
                        <Badge
                          variant={
                            !canShowResult
                              ? "secondary"
                              : res.isPassed
                                ? "success"
                                : "destructive"
                          }
                        >
                          <LocalizedStatus
                            status={
                              !canShowResult
                                ? "Submitted"
                                : res.isPassed
                                  ? "Passed"
                                  : "Failed"
                            }
                          />
                        </Badge>
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                      </Link>
                      <div className="hidden md:flex items-center justify-between py-2.5 gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {test?.title || "Test"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {canShowResult ? (
                              `${res.obtainedMarks}/${res.totalMarks} (${res.percentage.toFixed(1)}%)`
                            ) : (
                              <LocalizedText id="studentResultPendingRelease" />
                            )}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Badge
                            variant={
                              !canShowResult
                                ? "secondary"
                                : res.isPassed
                                  ? "success"
                                  : "destructive"
                            }
                          >
                            <LocalizedStatus
                              status={
                                !canShowResult
                                  ? "Submitted"
                                  : res.isPassed
                                    ? "Passed"
                                    : "Failed"
                              }
                            />
                          </Badge>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={resultHref}>
                              <LocalizedText id="commonView" />
                            </Link>
                          </Button>
                        </div>
                      </div>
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
