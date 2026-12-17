import Link from "next/link";
import { Award, Calendar, CheckCircle2, ChevronRight, Clock, Eye, XCircle } from "lucide-react";
import { format } from "date-fns";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/common/empty-state";
import { LocalizedText } from "@/components/common/localized-text";
import { connectDB } from "@/lib/db/connect";
import { TestAttempt } from "@/models/TestAttempt";
import { ATTEMPT_STATUS, ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "My Test Results",
};

export default async function StudentResultsPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const attempts = await TestAttempt.find({
    organizationId: user.organizationId,
    studentId: user.id,
    status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
  })
    .sort({ submittedAt: -1 })
    .populate("testId", "title showResultsImmediately")
    .lean();

  return (
    <div className="space-y-3 md:space-y-6">
      <div>
        <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
          <Award className="h-5 w-5 md:hidden text-primary shrink-0" />
          <Award className="hidden md:inline-block h-5 w-5 text-amber-500 shrink-0" aria-hidden="true" />
          <LocalizedText id="studentMyResultsHeading" />
        </h1>
        <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
          <LocalizedText id="studentMyResultsSub" />
        </p>
      </div>

      {attempts.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No test results yet"
          description="Attempt an online test to view your score and performance analytics."
          action={
            <Button asChild>
              <Link href="/student/tests">Browse Tests</Link>
            </Button>
          }
        />
      ) : (
        <>
          {/* Mobile Clickable Horizontal Result Cards */}
          <div className="space-y-2 md:hidden">
            {attempts.map((a) => {
              const test = a.testId as unknown as {
                title?: string;
                showResultsImmediately?: boolean;
              } | null;
              const visible = test?.showResultsImmediately !== false;
              return (
                <div
                  key={a._id.toString()}
                  className="rounded-xl border border-border/80 bg-card shadow-xs transition-all hover:border-primary/40 min-w-0"
                >
                  <Link
                    href={`/student/results/${a._id.toString()}`}
                    aria-label={`Review ${test?.title || "Test"} attempt #${a.attemptNumber}`}
                    className="group flex items-center gap-3 rounded-xl p-2.5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-w-0"
                  >
                    <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {visible ? (
                        <>
                          {a.isPassed ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          ) : (
                            <XCircle className="h-4 w-4 text-destructive" />
                          )}
                          <span className="text-xs font-bold mt-0.5">
                            {a.percentage.toFixed(0)}%
                          </span>
                        </>
                      ) : (
                        <Award className="h-5 w-5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-mono text-muted-foreground">
                          #{a.attemptNumber}
                        </span>
                        {visible ? (
                          <Badge variant={a.isPassed ? "success" : "destructive"}>
                            {a.isPassed ? "Passed" : "Failed"}
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Submitted</Badge>
                        )}
                      </div>
                      <p className="truncate text-sm font-semibold text-foreground">
                        {test?.title || "Test"}
                      </p>
                      <p className="flex items-center gap-2 text-[11px] text-muted-foreground truncate">
                        <span>
                          {visible
                            ? `${a.obtainedMarks}/${a.totalMarks} (${a.correctCount}✓ ${a.incorrectCount}✗)`
                            : "Results pending"}
                        </span>
                        <span className="inline-flex items-center gap-0.5">
                          <Clock className="h-3 w-3" />
                          {Math.floor((a.timeTakenSeconds || 0) / 60)}m {(a.timeTakenSeconds || 0) % 60}s
                        </span>
                        {a.submittedAt ? (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {format(new Date(a.submittedAt), "MMM d")}
                          </span>
                        ) : null}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                  </Link>

                  {visible && a.isPassed ? (
                    <div className="px-2.5 pb-2.5">
                      <Button variant="outline" size="sm" className="w-full" asChild>
                        <a href={`/api/certificates?attemptId=${a._id.toString()}`}>
                          <Award className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          Certificate
                        </a>
                      </Button>
                    </div>
                  ) : null}
                </div>);
            })}
          </div>

          {/* Desktop Table (Unchanged) */}
          <Card className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Test</TableHead>
                  <TableHead>Attempt</TableHead>
                  <TableHead>Score &amp; Accuracy</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Result</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead className="text-right">Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attempts.map((a) => {
                  const test = a.testId as unknown as {
                    title?: string;
                    showResultsImmediately?: boolean;
                  } | null;
                  const visible = test?.showResultsImmediately !== false;
                  const mins = Math.floor((a.timeTakenSeconds || 0) / 60);
                  const secs = (a.timeTakenSeconds || 0) % 60;
                  return (
                    <TableRow key={a._id.toString()}>
                      <TableCell className="font-medium">
                        <p>{test?.title || "Test"}</p>
                        {a.status === ATTEMPT_STATUS.AUTO_SUBMITTED ? (
                          <span className="text-[11px] text-amber-600 dark:text-amber-400">
                            Auto-submitted on timeout
                          </span>
                        ) : null}
                      </TableCell>
                      <TableCell>#{a.attemptNumber}</TableCell>
                      <TableCell>
                        {visible ? (
                          <div>
                            <p className="font-medium">
                              {a.obtainedMarks}/{a.totalMarks} (
                              {a.percentage.toFixed(1)}%)
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {a.correctCount}✓ · {a.incorrectCount}✗ ·{" "}
                              {a.unansweredCount} skipped
                            </p>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">Pending</span>
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {mins}m {secs}s
                      </TableCell>
                      <TableCell>
                        {visible ? (
                          <Badge variant={a.isPassed ? "success" : "destructive"}>
                            {a.isPassed ? "Passed" : "Failed"}
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Submitted</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {a.submittedAt
                          ? format(new Date(a.submittedAt), "MMM d, yyyy HH:mm")
                          : "—"}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          {visible && a.isPassed ? (
                            <Button variant="outline" size="sm" asChild>
                              <a href={`/api/certificates?attemptId=${a._id.toString()}`}>
                                <Award className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                                Certificate
                              </a>
                            </Button>
                          ) : null}
                          <Button variant="ghost" size="sm" asChild>
                            <Link href={`/student/results/${a._id.toString()}`}>
                              <Eye className="h-4 w-4" />
                              Review
                            </Link>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        </>
      )}
    </div>
  );
}
