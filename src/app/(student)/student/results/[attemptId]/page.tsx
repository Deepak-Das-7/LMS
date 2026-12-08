import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, HelpCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { connectDB } from "@/lib/db/connect";
import { TestAttempt } from "@/models/TestAttempt";
import { Test } from "@/models/Test";
import { Question } from "@/models/Question";
import { ATTEMPT_STATUS, ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { isValidObjectId } from "@/lib/utils/sanitize";

export const metadata = {
  title: "Test Result Summary",
};

export default async function StudentResultDetailPage(props: {
  params: Promise<{ attemptId: string }>;
}) {
  const user = await requirePageRole([ROLES.STUDENT]);
  const { attemptId } = await props.params;
  if (!isValidObjectId(attemptId)) notFound();

  await connectDB();

  const attempt = await TestAttempt.findOne({
    _id: attemptId,
    organizationId: user.organizationId,
    studentId: user.id,
  }).lean();
  if (!attempt || attempt.status === ATTEMPT_STATUS.IN_PROGRESS) {
    notFound();
  }

  const test = await Test.findOne({
    _id: attempt.testId,
    organizationId: user.organizationId,
  }).lean();
  if (!test) notFound();

  if (!test.showResultsImmediately) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <Button variant="ghost" size="sm" asChild className="-ml-2">
          <Link href="/student/results">
            <ArrowLeft className="h-4 w-4" />
            Back to Results
          </Link>
        </Button>
        <Card>
          <CardHeader>
            <CardTitle>{test.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Your test attempt has been submitted. Detailed scores will be visible once released by your teacher.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  let reviewItems: Array<{
    id: string;
    questionText: string;
    options: Array<{ id: string; text: string }>;
    selected: string[];
    correct: string[];
    isCorrect: boolean;
    isUnanswered: boolean;
    explanation?: string;
    marks: number;
  }> = [];

  if (test.allowAnswerReview) {
    const questions = await Question.find({
      _id: { $in: attempt.questionOrder },
      organizationId: user.organizationId,
    })
      .select("+correctAnswers")
      .lean();
    const qMap = new Map(questions.map((q) => [q._id.toString(), q]));
    const aMap = new Map(
      attempt.answers.map((a) => [a.questionId.toString(), a.selectedOptions || []])
    );

    reviewItems = attempt.questionOrder
      .map((qid) => {
        const q = qMap.get(qid.toString());
        if (!q) return null;
        const selected = aMap.get(qid.toString()) || [];
        const correct = q.correctAnswers || [];
        const isCorrect =
          selected.length === correct.length &&
          selected.every((s) => correct.includes(s));

        return {
          id: q._id.toString(),
          questionText: q.questionText,
          options: q.options,
          selected,
          correct,
          isCorrect,
          isUnanswered: selected.length === 0,
          explanation: q.explanation,
          marks: q.marks,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }

  const mins = Math.floor(attempt.timeTakenSeconds / 60);
  const secs = attempt.timeTakenSeconds % 60;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Button variant="ghost" size="sm" asChild className="-ml-2">
        <Link href="/student/results">
          <ArrowLeft className="h-4 w-4" />
          Back to Results
        </Link>
      </Button>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-2xl">{test.title}</CardTitle>
            <p className="text-sm text-muted-foreground">
              Attempt #{attempt.attemptNumber} · {attempt.status}
            </p>
          </div>
          <Badge
            variant={attempt.isPassed ? "success" : "destructive"}
            className="text-sm px-3 py-1"
          >
            {attempt.isPassed ? "PASSED" : "FAILED"}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between text-sm font-medium">
              <span>
                Score: {attempt.obtainedMarks} / {attempt.totalMarks}
              </span>
              <span>{attempt.percentage.toFixed(1)}%</span>
            </div>
            <Progress value={Math.min(100, Math.max(0, attempt.percentage))} />
          </div>

          <div className="grid gap-3 sm:grid-cols-5">
            <div className="rounded-2xl bg-muted/50 p-3.5 text-center">
              <p className="text-xs text-muted-foreground">Total Qs</p>
              <p className="text-lg font-bold">{attempt.totalQuestions}</p>
            </div>
            <div className="rounded-2xl bg-muted/50 p-3.5 text-center">
              <p className="text-xs text-muted-foreground">Attempted</p>
              <p className="text-lg font-bold">{attempt.attemptedCount}</p>
            </div>
            <div className="rounded-2xl bg-emerald-500/10 p-3.5 text-center">
              <p className="text-xs text-emerald-600">Correct</p>
              <p className="text-lg font-bold text-emerald-600">
                {attempt.correctCount}
              </p>
            </div>
            <div className="rounded-2xl bg-destructive/10 p-3.5 text-center">
              <p className="text-xs text-destructive">Incorrect</p>
              <p className="text-lg font-bold text-destructive">
                {attempt.incorrectCount}
              </p>
            </div>
            <div className="rounded-2xl bg-muted/50 p-3.5 text-center">
              <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                <Clock className="h-3 w-3" />
                Time
              </p>
              <p className="text-lg font-bold">
                {mins}m {secs}s
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {test.allowAnswerReview ? (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Answer Review</h2>
          {reviewItems.map((item, idx) => (
            <Card key={item.id}>
              <CardContent className="p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-muted-foreground">
                    Question {idx + 1} ({item.marks} marks)
                  </span>
                  <Badge
                    variant={
                      item.isUnanswered
                        ? "secondary"
                        : item.isCorrect
                          ? "success"
                          : "destructive"
                    }
                    className="gap-1"
                  >
                    {item.isUnanswered ? (
                      <>
                        <HelpCircle className="h-3 w-3" />
                        Unanswered
                      </>
                    ) : item.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3 w-3" />
                        Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3" />
                        Incorrect
                      </>
                    )}
                  </Badge>
                </div>
                <p className="text-sm font-medium">{item.questionText}</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {item.options.map((opt) => {
                    const isSelected = item.selected.includes(opt.id);
                    const isRight = item.correct.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        className={`rounded-lg border px-3 py-2 text-xs ${
                          isRight
                            ? "border-emerald-500 bg-emerald-500/10 font-medium"
                            : isSelected
                              ? "border-destructive bg-destructive/10"
                              : "border-border"
                        }`}
                      >
                        <span className="font-mono uppercase mr-1.5">
                          {opt.id}.
                        </span>
                        {opt.text}
                        {isRight ? " ✓" : isSelected ? " (Your answer)" : ""}
                      </div>
                    );
                  })}
                </div>
                {item.explanation ? (
                  <p className="rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">
                      Explanation:{" "}
                    </span>
                    {item.explanation}
                  </p>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
}
