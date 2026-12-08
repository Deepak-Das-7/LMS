import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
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
    <div className="mx-auto max-w-4xl space-y-6">
      <Button variant="ghost" size="sm" asChild className="-ml-2">
        <Link href="/student/tests">
          <ArrowLeft className="h-4 w-4" />
          Back to Tests
        </Link>
      </Button>

      <Card>
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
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
          <CardTitle className="text-2xl">{test.title}</CardTitle>
          {test.description ? (
            <p className="text-sm text-muted-foreground">{test.description}</p>
          ) : null}
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-2xl bg-muted/50 p-3.5">
              <p className="text-xs text-muted-foreground">Questions</p>
              <p className="text-lg font-bold">{test.questionIds.length}</p>
            </div>
            <div className="rounded-2xl bg-muted/50 p-3.5">
              <p className="text-xs text-muted-foreground">Duration</p>
              <p className="text-lg font-bold">{test.durationMinutes} mins</p>
            </div>
            <div className="rounded-2xl bg-muted/50 p-3.5">
              <p className="text-xs text-muted-foreground">Total / Pass</p>
              <p className="text-lg font-bold">
                {test.totalMarks} / {test.passingMarks}
              </p>
            </div>
            <div className="rounded-2xl bg-muted/50 p-3.5">
              <p className="text-xs text-muted-foreground">Attempts</p>
              <p className="text-lg font-bold">
                {completedAttempts.length} / {test.maxAttempts}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-muted/40 p-5 space-y-2">
            <h3 className="text-sm font-semibold">Instructions</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-line">
              {test.instructions}
            </p>
            <ul className="pt-2 space-y-1 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-primary" />
                Test window: {format(new Date(test.startDate), "PPp")} to{" "}
                {format(new Date(test.endDate), "PPp")}
              </li>
              <li className="flex items-center gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                Negative marking:{" "}
                {test.enableNegativeMarking ? "Enabled" : "Disabled"}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                Answers autosave automatically; the test auto-submits when time runs out.
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {canStart ? (
              <Button size="lg" asChild>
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
            <CardTitle>Your Previous Attempts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {completedAttempts.map((a) => (
              <div
                key={a._id.toString()}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3"
              >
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
                    <Link href={`/student/results/${a._id.toString()}`}>
                      View Result
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
