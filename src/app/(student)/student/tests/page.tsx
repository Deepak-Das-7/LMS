import Link from "next/link";
import { ArrowRight, Calendar, ClipboardCheck, Clock } from "lucide-react";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { connectDB } from "@/lib/db/connect";
import { Test } from "@/models/Test";
import { TestAttempt } from "@/models/TestAttempt";
import { ATTEMPT_STATUS, ROLES, TEST_STATUS } from "@/constants/roles";
import { getEnrolledClassIds, requirePageRole } from "@/lib/auth/rbac";
import { getTestAvailability } from "@/services/test-engine";

export const metadata = {
  title: "Online Test Series",
};

export default async function StudentTestsPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const enrolledClassIds = await getEnrolledClassIds(
    user.id,
    user.organizationId
  );
  const tests = await Test.find({
    organizationId: user.organizationId,
    classId: { $in: enrolledClassIds },
    status: TEST_STATUS.PUBLISHED,
  })
    .sort({ startDate: -1 })
    .populate("classId", "name")
    .populate("subjectId", "name")
    .lean();

  const attempts = await TestAttempt.find({
    organizationId: user.organizationId,
    studentId: user.id,
    testId: { $in: tests.map((t) => t._id) },
  })
    .select("testId status")
    .lean();

  const attemptMap = new Map<string, { completed: number; inProgress: boolean }>();
  for (const a of attempts) {
    const tid = a.testId.toString();
    const cur = attemptMap.get(tid) ?? { completed: 0, inProgress: false };
    if (a.status === ATTEMPT_STATUS.IN_PROGRESS) cur.inProgress = true;
    else cur.completed += 1;
    attemptMap.set(tid, cur);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Online Test Series</h1>
        <p className="text-sm text-muted-foreground">
          Attempt scheduled assessments for your enrolled classes and review your scores.
        </p>
      </div>

      {tests.length === 0 ? (
        <EmptyState
          icon={ClipboardCheck}
          title="No tests published yet"
          description="Tests published for your enrolled classes will appear here."
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tests.map((test) => {
            const tid = test._id.toString();
            const cls = test.classId as unknown as { name?: string } | null;
            const sub = test.subjectId as unknown as { name?: string } | null;
            const availability = getTestAvailability(test);
            const info = attemptMap.get(tid) ?? {
              completed: 0,
              inProgress: false,
            };

            return (
              <Card key={tid} className="flex flex-col justify-between">
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex gap-1.5">
                      <Badge variant="outline">{cls?.name || "Class"}</Badge>
                      <Badge variant="secondary">{sub?.name || "Subject"}</Badge>
                    </div>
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
                  <CardTitle className="pt-2 text-lg">{test.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {test.description || "Chapter assessment test."}
                  </p>
                  <div className="space-y-1.5 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5" />
                      <span>
                        {test.durationMinutes} mins · {test.questionIds.length}{" "}
                        questions · {test.totalMarks} marks
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>
                        Ends {format(new Date(test.endDate), "MMM d, yyyy HH:mm")}
                      </span>
                    </div>
                    <p>
                      Attempts: {info.completed}/{test.maxAttempts}
                      {info.inProgress ? " (1 in progress)" : ""}
                    </p>
                  </div>
                  <Button className="w-full" asChild>
                    <Link href={`/student/tests/${tid}`}>
                      {info.inProgress ? "Resume Test" : "View Instructions"}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
