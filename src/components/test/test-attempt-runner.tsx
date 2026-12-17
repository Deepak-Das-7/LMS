"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Flag,
  List,
  Loader2,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { cn } from "@/lib/utils/cn";

interface QuestionItem {
  _id: string;
  questionText: string;
  questionImage?: string;
  type: "MCQ" | "TRUE_FALSE" | "MULTI_SELECT";
  options: Array<{ id: string; text: string }>;
  marks: number;
  negativeMarks: number;
}

interface AnswerState {
  selectedOptions: string[];
  markedForReview: boolean;
}

function formatTimer(seconds: number): string {
  const s = Math.max(0, seconds);
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return hrs > 0
    ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}`
    : `${pad(mins)}:${pad(secs)}`;
}

export function TestAttemptRunner({ testId }: { testId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [testTitle, setTestTitle] = useState("");
  const [enableNeg, setEnableNeg] = useState(false);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answersMap, setAnswersMap] = useState<Record<string, AnswerState>>({});
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);

  const [savingStatus, setSavingStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [submitConfirmOpen, setSubmitConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const answersRef = useRef(answersMap);
  const autoSubmittedRef = useRef(false);

  useEffect(() => {
    answersRef.current = answersMap;
  }, [answersMap]);

  const serializeAnswers = useCallback((map: Record<string, AnswerState>) => {
    return Object.entries(map).map(([questionId, state]) => ({
      questionId,
      selectedOptions: state.selectedOptions,
      markedForReview: state.markedForReview,
    }));
  }, []);

  // Start or resume attempt from server
  useEffect(() => {
    let active = true;
    async function init() {
      setLoading(true);
      try {
        const res = await fetch("/api/attempts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ testId }),
        });
        const payload = await res.json();
        if (!active) return;

        if (!res.ok || !payload.success) {
          setErrorMsg(payload.message || "Unable to start test attempt");
          return;
        }

        const { attempt, test, questions: qs } = payload.data;
        setAttemptId(attempt._id);
        setTestTitle(test.title);
        setEnableNeg(Boolean(test.enableNegativeMarking));
        setQuestions(qs);

        const initialMap: Record<string, AnswerState> = {};
        for (const a of attempt.answers || []) {
          initialMap[String(a.questionId)] = {
            selectedOptions: a.selectedOptions || [],
            markedForReview: Boolean(a.markedForReview),
          };
        }
        setAnswersMap(initialMap);

        const expMs = new Date(attempt.expiresAt).getTime();
        setRemainingSeconds(Math.max(0, Math.floor((expMs - Date.now()) / 1000)));
      } catch {
        if (active) setErrorMsg("Network error starting test");
      } finally {
        if (active) setLoading(false);
      }
    }
    void init();
    return () => {
      active = false;
    };
  }, [testId]);

  const submitAttempt = useCallback(
    async (autoSubmit = false) => {
      if (!attemptId || submitting) return;
      setSubmitting(true);
      try {
        const res = await fetch(`/api/attempts/${attemptId}/submit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            autoSubmit,
            answers: serializeAnswers(answersRef.current),
          }),
        });
        const payload = await res.json();
        if (!res.ok || !payload.success) {
          toast.error(payload.message || "Submission failed");
          setSubmitting(false);
          return;
        }
        toast.success(
          autoSubmit
            ? "Time expired — test auto-submitted!"
            : "Test submitted successfully!"
        );
        router.replace(`/student/results/${attemptId}`);
      } catch {
        toast.error("Network error during submission");
        setSubmitting(false);
      }
    },
    [attemptId, submitting, router, serializeAnswers]
  );

  // Countdown ticker + auto-submit at 0
  useEffect(() => {
    if (!attemptId || loading) return;
    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          if (!autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            void submitAttempt(true);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [attemptId, loading, submitAttempt]);

  // Debounced autosave whenever answersMap changes
  useEffect(() => {
    if (!attemptId || loading) return;
    const timer = setTimeout(async () => {
      setSavingStatus("saving");
      try {
        const res = await fetch(`/api/attempts/${attemptId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            answers: serializeAnswers(answersRef.current),
          }),
        });
        if (res.ok) {
          const payload = await res.json();
          if (payload?.data?.expired && !autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            router.replace(`/student/results/${attemptId}`);
            return;
          }
          setSavingStatus("saved");
        }
      } catch {
        setSavingStatus("idle");
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [answersMap, attemptId, loading, router, serializeAnswers]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (errorMsg) {
    return (
      <Card className="mx-auto max-w-lg">
        <CardHeader>
          <CardTitle>
            <AlertTriangle className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-rose-500" aria-hidden="true" />
            Cannot Start Test
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">{errorMsg}</p>
          <Button onClick={() => router.push(`/student/tests/${testId}`)}>
            Return to Test Details
          </Button>
        </CardContent>
      </Card>
    );
  }

  const currentQuestion = questions[currentIdx];
  const currentState = currentQuestion
    ? answersMap[currentQuestion._id] || {
      selectedOptions: [],
      markedForReview: false,
    }
    : { selectedOptions: [], markedForReview: false };

  function selectOption(optionId: string) {
    if (!currentQuestion) return;
    setAnswersMap((prev) => {
      const existing = prev[currentQuestion._id] || {
        selectedOptions: [],
        markedForReview: false,
      };
      let nextSelected: string[];
      if (currentQuestion.type === "MULTI_SELECT") {
        nextSelected = existing.selectedOptions.includes(optionId)
          ? existing.selectedOptions.filter((id) => id !== optionId)
          : [...existing.selectedOptions, optionId];
      } else {
        nextSelected = [optionId];
      }
      return {
        ...prev,
        [currentQuestion._id]: {
          ...existing,
          selectedOptions: nextSelected,
        },
      };
    });
  }

  function clearResponse() {
    if (!currentQuestion) return;
    setAnswersMap((prev) => ({
      ...prev,
      [currentQuestion._id]: {
        selectedOptions: [],
        markedForReview: prev[currentQuestion._id]?.markedForReview ?? false,
      },
    }));
  }

  function toggleReview() {
    if (!currentQuestion) return;
    setAnswersMap((prev) => {
      const existing = prev[currentQuestion._id] || {
        selectedOptions: [],
        markedForReview: false,
      };
      return {
        ...prev,
        [currentQuestion._id]: {
          ...existing,
          markedForReview: !existing.markedForReview,
        },
      };
    });
  }

  const answeredCount = questions.filter(
    (q) => (answersMap[q._id]?.selectedOptions.length ?? 0) > 0
  ).length;
  const reviewCount = questions.filter(
    (q) => answersMap[q._id]?.markedForReview
  ).length;

  return (
    <div className="space-y-3 md:space-y-5">
      {/* Top Bar */}
      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-wrap items-center justify-between gap-2 md:gap-3">
          <div className="min-w-0">
            <h1 className="text-sm md:text-lg font-bold truncate">
              <ClipboardCheck className="mr-1 inline-block h-3.5 w-3.5 align-[-0.15em] text-blue-500" aria-hidden="true" />
              {testTitle}
            </h1>
            <p className="text-[11px] md:text-xs text-muted-foreground">
              {answeredCount}/{questions.length} answered ·{" "}
              {savingStatus === "saving"
                ? "Saving..."
                : savingStatus === "saved"
                  ? "Autosaved"
                  : "Ready"}
            </p>
          </div>
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <Badge
              variant={remainingSeconds <= 120 ? "destructive" : "secondary"}
              className="px-2.5 py-1 md:px-3 md:py-1.5 text-xs md:text-sm font-mono gap-1.5"
            >
              <Clock className="h-3.5 w-3.5 md:h-4 md:w-4" />
              {formatTimer(remainingSeconds)}
            </Badge>
            <Button
              onClick={() => setSubmitConfirmOpen(true)}
              disabled={submitting}
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span className="md:hidden">Submit</span>
              <span className="hidden md:inline">Submit Test</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 md:gap-6 lg:grid-cols-4">
        {/* Question Card */}
        <Card className="lg:col-span-3">
          {currentQuestion ? (
            <>
              <CardHeader className="border-b border-border pb-2.5 md:pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 md:gap-2">
                    <Badge variant="outline">
                      Q{currentIdx + 1}/{questions.length}
                    </Badge>
                    <Badge variant="secondary">{currentQuestion.type}</Badge>
                  </div>
                  <div className="text-[11px] md:text-xs text-muted-foreground">
                    +{currentQuestion.marks}m
                    {enableNeg && currentQuestion.negativeMarks > 0
                      ? ` / -${currentQuestion.negativeMarks}`
                      : ""}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-3 md:p-6 space-y-3 md:space-y-6">
                <div className="space-y-2.5 md:space-y-4">
                  <p className="text-sm md:text-base font-medium leading-snug md:leading-relaxed whitespace-pre-line">
                    {currentQuestion.questionText}
                  </p>
                  {currentQuestion.questionImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={currentQuestion.questionImage}
                      alt="Question visual"
                      className="max-h-40 md:max-h-64 rounded-lg border border-border"
                    />
                  ) : null}
                </div>
                <div className="space-y-2 md:space-y-2.5">
                  {currentQuestion.options.map((opt) => {
                    const checked = currentState.selectedOptions.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => selectOption(opt.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            selectOption(opt.id);
                          }
                        }}
                        className={cn(
                          "w-full flex items-center gap-2.5 md:gap-3 rounded-xl border p-2.5 md:p-3.5 min-h-[42px] text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          checked
                            ? "border-primary bg-accent/60"
                            : "border-border hover:bg-secondary/50"
                        )}
                      >
                        <Checkbox
                          checked={checked}
                          tabIndex={-1}
                          aria-hidden="true"
                          className="pointer-events-none"
                        />
                        <span className="font-mono text-xs uppercase text-muted-foreground">
                          {opt.id}.
                        </span>
                        <span className="text-xs md:text-sm">{opt.text}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 md:gap-3 border-t border-border pt-2.5 md:pt-4">
                  <div className="flex gap-1.5 md:gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={clearResponse}
                      disabled={currentState.selectedOptions.length === 0}
                    >
                      <span className="md:hidden">Clear</span>
                      <span className="hidden md:inline">Clear Response</span>
                    </Button>
                    <Button
                      variant={
                        currentState.markedForReview ? "secondary" : "outline"
                      }
                      size="sm"
                      onClick={toggleReview}
                    >
                      <Flag className="h-3.5 w-3.5 md:h-4 md:w-4" />
                      <span className="md:hidden">
                        {currentState.markedForReview ? "Reviewed" : "Review"}
                      </span>
                      <span className="hidden md:inline">
                        {currentState.markedForReview
                          ? "Marked for Review"
                          : "Mark for Review"}
                      </span>
                    </Button>
                  </div>

                  <div className="flex gap-1.5 md:gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={currentIdx === 0}
                      onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span className="md:hidden">Prev</span>
                      <span className="hidden md:inline">Previous</span>
                    </Button>
                    <Button
                      size="sm"
                      disabled={currentIdx >= questions.length - 1}
                      onClick={() =>
                        setCurrentIdx((i) =>
                          Math.min(questions.length - 1, i + 1)
                        )
                      }
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </>
          ) : null}
        </Card>

        {/* Question Palette */}
        <Card className="h-fit">
          <CardHeader className="pb-2 md:pb-3">
            <CardTitle className="text-sm md:text-base">
              <List className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-indigo-500" aria-hidden="true" />
              Question Palette
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5 md:space-y-4">
            <div className="grid grid-cols-6 md:grid-cols-5 gap-1.5 md:gap-2">
              {questions.map((q, idx) => {
                const st = answersMap[q._id];
                const isAnswered = (st?.selectedOptions.length ?? 0) > 0;
                const isReview = Boolean(st?.markedForReview);
                const isCurrent = idx === currentIdx;

                return (
                  <button
                    key={q._id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={cn(
                      "h-10 md:h-9 rounded-lg border text-xs font-semibold transition-colors cursor-pointer",
                      isCurrent && "ring-2 ring-primary",
                      isReview
                        ? "border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                        : isAnswered
                          ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "border-border bg-background text-muted-foreground hover:bg-secondary"
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-3 md:grid-cols-1 gap-1.5 border-t border-border pt-2.5 md:pt-3 text-[11px] md:text-xs text-muted-foreground">
              <div className="flex items-center justify-between gap-1">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span className="truncate">Answered</span>
                </span>
                <span className="font-medium text-foreground">
                  {answeredCount}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1">
                <span className="flex items-center gap-1">
                  <Flag className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span className="truncate">Review</span>
                </span>
                <span className="font-medium text-foreground">
                  {reviewCount}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1">
                <span className="truncate">Left</span>
                <span className="font-medium text-foreground">
                  {questions.length - answeredCount}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ConfirmDialog
        open={submitConfirmOpen}
        onOpenChange={setSubmitConfirmOpen}
        title="Submit Test?"
        description={`You have answered ${answeredCount} of ${questions.length} questions. Once submitted, you cannot change your answers for this attempt.`}
        confirmLabel="Submit Now"
        loading={submitting}
        onConfirm={() => submitAttempt(false)}
      />
    </div>
  );
}
