import Link from "next/link";
import { Award, Eye } from "lucide-react";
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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Test Results</h1>
        <p className="text-sm text-muted-foreground">
          Review your submitted tests, scores, and detailed answer explanations.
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
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Test</TableHead>
                <TableHead>Attempt</TableHead>
                <TableHead>Score</TableHead>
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
                return (
                  <TableRow key={a._id.toString()}>
                    <TableCell className="font-medium">
                      {test?.title || "Test"}
                    </TableCell>
                    <TableCell>#{a.attemptNumber}</TableCell>
                    <TableCell>
                      {visible ? (
                        <span>
                          {a.obtainedMarks}/{a.totalMarks} (
                          {a.percentage.toFixed(1)}%)
                        </span>
                      ) : (
                        <span className="text-muted-foreground">Pending</span>
                      )}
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
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/student/results/${a._id.toString()}`}>
                          <Eye className="h-4 w-4" />
                          Review
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  );
}
