import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Play,
} from "lucide-react";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { connectDB } from "@/lib/db/connect";
import { Test } from "@/models/Test";
import { TestAttempt } from "@/models/TestAttempt";
import { Enrollment } from "@/models/Enrollment";
import {
  ATTEMPT_STATUS,
  ENROLLMENT_STATUS,
  ROLES,
  TEST_STATUS,
} from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { isValidObjectId } from "@/lib/utils/sanitize";
import { getTestAvailability } from "@/services/test-engine";

export const metadata = {
  title: "Test Instructions",
};

export default async function StudentTestDetailPage(props: {
  params: Promise<{ testId: string }>;
}) {
  const user = await requirePageRole([ROLES.STUDENT]);
  const { testId } = await props.params;
  if (!isValidObjectId(testId)) notFound();

  await connectDB();

  const test = await Test.findOne({
    _id: testId,
    organizationId: user.organizationId,
    status: TEST_STATUS.PUBLISHED,
  })
    .populate("classId", "name")
    .populate("subjectId", "name")
    .lean();
  if (!test) notFound();

  const cls = test.classId as unknown as {
    _id: { toString(): string };
    name: string;
  };
  const sub = test.subjectId as unknown as { name: string };

  const enrollment = await Enrollment.findOne({
    organizationId: user.organizationId,
    studentId: user.id,
    classId: cls._id.toString(),
    status: ENROLLMENT_STATUS.ACTIVE,
  }).lean();
  if (!enrollment) redirect("/student/tests");

  const attempts = await TestAttempt.find({
    organizationId: user.organizationId,
    testId,
    studentId: user.id,
  })
    .sort({ attemptNumber: -1 })
    .lean();

  const activeAttempt = attempts.find(
    (a) =>
      a.status === ATTEMPT_STATUS.IN_PROGRESS &&
      new Date() < new Date(a.expiresAt)
  );
  const completedAttempts = attempts.filter(
    (a) => a.status !== ATTEMPT_STATUS.IN_PROGRESS
  );
  const availability = getTestAvailability(test);
  const canStart =
    availability === "LIVE" &&
    (Boolean(activeAttempt) || completedAttempts.length < test.maxAttempts);

  return (
    <div className="mx-auto max-w-4xl space-y-3 md:space-y-6">
      <Button variant="ghost" size="sm" asChild className="-ml-2">
        <Link href="/student/tests">
          <ArrowLeft className="h-4 w-4" />
          Back to Tests
        </Link>
      </Button>

      <Card>
        <CardHeader className="space-y-1.5 md:space-y-3">
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
            <Badge variant="outline">{cls.name}</Badge>
            <Badge variant="secondary">{sub.name}</Badge>
            <Badge
              variant={
                availability === "LIVE"
                  ? "success"
                  : availability === "UPCOMING"
                    ? "warning"
                    : "secondary"
              }
            >
              {availability}
            </Badge>
          </div>
          <CardTitle className="text-lg md:text-2xl flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-primary md:hidden shrink-0" />
            {test.title}
          </CardTitle>
          {test.description ? (
            <p className="text-xs md:text-sm line-clamp-2 md:line-clamp-none text-muted-foreground">
              {test.description}
            </p>
          ) : null}
        </CardHeader>
        <CardContent className="space-y-3 md:space-y-6">
          <div className="grid grid-cols-2 gap-2 md:gap-4 md:grid-cols-4">
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2.5 md:p-3.5">
              <p className="text-[11px] md:text-xs text-muted-foreground">Questions</p>
              <p className="text-base md:text-lg font-bold">{test.questionIds.length}</p>
            </div>
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2.5 md:p-3.5">
              <p className="text-[11px] md:text-xs text-muted-foreground">Duration</p>
              <p className="text-base md:text-lg font-bold">{test.durationMinutes} mins</p>
            </div>
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2.5 md:p-3.5">
              <p className="text-[11px] md:text-xs text-muted-foreground">Total / Pass</p>
              <p className="text-base md:text-lg font-bold">
                {test.totalMarks} / {test.passingMarks}
              </p>
            </div>
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2.5 md:p-3.5">
              <p className="text-[11px] md:text-xs text-muted-foreground">Attempts</p>
              <p className="text-base md:text-lg font-bold">
                {completedAttempts.length} / {test.maxAttempts}
              </p>
            </div>
          </div>

          <div className="rounded-xl md:rounded-2xl bg-muted/40 p-3 md:p-5 space-y-1.5 md:space-y-2">
            <h3 className="text-xs md:text-sm font-semibold">Instructions</h3>
            <p className="text-xs md:text-sm text-muted-foreground whitespace-pre-line">
              {test.instructions}
            </p>
            <ul className="pt-1.5 md:pt-2 space-y-1 text-[11px] md:text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
                Window: {format(new Date(test.startDate), "MMM d, HH:mm")} to{" "}
                {format(new Date(test.endDate), "MMM d, HH:mm")}
              </li>
              <li className="flex items-center gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                Negative marking:{" "}
                {test.enableNegativeMarking ? "Enabled" : "Disabled"}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                Answers autosave; test auto-submits when time runs out.
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 md:gap-3">
            {canStart ? (
              <Button size="lg" asChild className="max-md:w-full">
                <Link href={`/student/tests/${testId}/attempt`}>
                  <Play className="h-4 w-4" />
                  {activeAttempt ? "Resume Active Attempt" : "Start Test Now"}
                </Link>
              </Button>
            ) : (
              <Badge variant="secondary" className="px-3 py-1.5 text-xs">
                {availability === "UPCOMING"
                  ? "Test has not started yet"
                  : availability === "ENDED"
                    ? "Test window has ended"
                    : "Maximum attempts used"}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {completedAttempts.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              Your Previous Attempts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {completedAttempts.map((a) => {
              const resultHref = `/student/results/${a._id.toString()}`;
              return (
                <div key={a._id.toString()}>
                  <Link
                    href={resultHref}
                    className="md:hidden group flex items-center justify-between gap-2.5 rounded-lg border border-border p-2.5 hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold truncate">
                        Attempt #{a.attemptNumber} ·{" "}
                        {test.showResultsImmediately
                          ? `${a.obtainedMarks}/${a.totalMarks} (${a.percentage.toFixed(1)}%)`
                          : "Submitted"}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {a.submittedAt
                          ? format(new Date(a.submittedAt), "MMM d, yyyy HH:mm")
                          : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {test.showResultsImmediately ? (
                        <Badge variant={a.isPassed ? "success" : "destructive"}>
                          {a.isPassed ? "Passed" : "Failed"}
                        </Badge>
                      ) : null}
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                    </div>
                  </Link>

                  <div className="hidden md:flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3">
                    <div>
                      <p className="text-sm font-medium">
                        Attempt #{a.attemptNumber} ·{" "}
                        {test.showResultsImmediately
                          ? `${a.obtainedMarks}/${a.totalMarks} (${a.percentage.toFixed(1)}%)`
                          : "Submitted"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {a.submittedAt
                          ? format(new Date(a.submittedAt), "PPp")
                          : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {test.showResultsImmediately ? (
                        <Badge variant={a.isPassed ? "success" : "destructive"}>
                          {a.isPassed ? "Passed" : "Failed"}
                        </Badge>
                      ) : null}
                      <Button size="sm" variant="outline" asChild>
                        <Link href={resultHref}>View Result</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
