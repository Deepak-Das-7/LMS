import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  HelpCircle,
  XCircle,
} from "lucide-react";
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
            <CardTitle>
              <ClipboardCheck className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-blue-500" aria-hidden="true" />
              {test.title}
            </CardTitle>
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
    questionImage?: string;
    options: Array<{ id: string; text: string }>;
    selected: string[];
    correct: string[];
    isCorrect: boolean;
    isUnanswered: boolean;
    explanation?: string;
    marks: number;
    negativeMarks: number;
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
          questionImage: q.questionImage,
          options: q.options,
          selected,
          correct,
          isCorrect,
          isUnanswered: selected.length === 0,
          explanation: q.explanation,
          marks: q.marks,
          negativeMarks: q.negativeMarks || 0,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }

  const mins = Math.floor(attempt.timeTakenSeconds / 60);
  const secs = attempt.timeTakenSeconds % 60;

  return (
    <div className="mx-auto max-w-4xl space-y-3 md:space-y-6">
      <Button variant="ghost" size="sm" asChild className="-ml-2">
        <Link href="/student/results">
          <ArrowLeft className="h-4 w-4" />
          Back to Results
        </Link>
      </Button>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-2 md:items-center">
          <div className="min-w-0">
            <CardTitle className="text-base md:text-2xl truncate">
              <ClipboardCheck className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-blue-500" aria-hidden="true" />
              {test.title}
            </CardTitle>
            <p className="text-xs md:text-sm text-muted-foreground">
              Attempt #{attempt.attemptNumber} · {attempt.status}
            </p>
          </div>
          <Badge
            variant={attempt.isPassed ? "success" : "destructive"}
            className="text-xs md:text-sm px-2.5 py-0.5 md:px-3 md:py-1 shrink-0"
          >
            {attempt.isPassed ? "PASSED" : "FAILED"}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-3 md:space-y-5">
          <div className="space-y-1.5 md:space-y-2">
            <div className="flex justify-between text-xs md:text-sm font-medium">
              <span>
                Score: {attempt.obtainedMarks} / {attempt.totalMarks}
              </span>
              <span>{attempt.percentage.toFixed(1)}%</span>
            </div>
            <Progress value={Math.min(100, Math.max(0, attempt.percentage))} />
          </div>

          <div className="grid grid-cols-2 gap-2 md:gap-3 md:grid-cols-5">
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2 md:p-3.5 text-center">
              <p className="text-[11px] md:text-xs text-muted-foreground">Total Qs</p>
              <p className="text-base md:text-lg font-bold">{attempt.totalQuestions}</p>
            </div>
            <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2 md:p-3.5 text-center">
              <p className="text-[11px] md:text-xs text-muted-foreground">Attempted</p>
              <p className="text-base md:text-lg font-bold">{attempt.attemptedCount}</p>
            </div>
            <div className="rounded-xl md:rounded-2xl bg-emerald-500/10 p-2 md:p-3.5 text-center">
              <p className="text-[11px] md:text-xs text-emerald-600">Correct</p>
              <p className="text-base md:text-lg font-bold text-emerald-600">
                {attempt.correctCount}
              </p>
            </div>
            <div className="rounded-xl md:rounded-2xl bg-destructive/10 p-2 md:p-3.5 text-center">
              <p className="text-[11px] md:text-xs text-destructive">Incorrect</p>
              <p className="text-base md:text-lg font-bold text-destructive">
                {attempt.incorrectCount}
              </p>
            </div>
            <div className="col-span-2 md:col-span-1 rounded-xl md:rounded-2xl bg-muted/50 p-2 md:p-3.5 text-center">
              <p className="text-[11px] md:text-xs text-muted-foreground flex items-center justify-center gap-1">
                <Clock className="h-3 w-3" />
                Time
              </p>
              <p className="text-base md:text-lg font-bold">
                {mins}m {secs}s
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {test.allowAnswerReview ? (
        <div className="space-y-2.5 md:space-y-4">
          <h2 className="text-base md:text-lg font-semibold flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-primary md:hidden" />
            Answer Review ({reviewItems.length})
          </h2>
          {reviewItems.map((item, idx) => (
            <Card key={item.id}>
              <CardContent className="p-3 md:p-5 space-y-2 md:space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-muted-foreground">
                    Q{idx + 1} (+{item.marks}
                    {item.negativeMarks > 0 && test.enableNegativeMarking
                      ? ` / -${item.negativeMarks}`
                      : ""}{" "}
                    marks)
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
                <p className="text-xs md:text-sm font-medium">{item.questionText}</p>
                {item.questionImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.questionImage}
                    alt={`Question ${idx + 1} illustration`}
                    className="max-h-56 rounded-lg border border-border object-contain bg-muted/20 p-1"
                  />
                ) : null}
                <div className="grid gap-1.5 md:gap-2 md:grid-cols-2">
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
