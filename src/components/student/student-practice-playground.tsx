"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Flame,
  GraduationCap,
  Hash,
  HelpCircle,
  Layers,
  Lightbulb,
  ListChecks,
  Loader2,
  Play,
  RotateCcw,
  Signal,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  XCircle,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/common/empty-state";
import { cn } from "@/lib/utils/cn";

export interface PracticeClassOption {
  _id: string;
  name: string;
}

export interface PracticeSubjectOption {
  _id: string;
  name: string;
  classId: string;
  className: string;
  questionCount: number;
}

export interface PracticeChapterOption {
  _id: string;
  title: string;
  subjectId: string;
}

interface PracticeQuestion {
  _id: string;
  questionText: string;
  questionImage?: string;
  type: "MCQ" | "TRUE_FALSE" | "MULTI_SELECT";
  options: Array<{ id: string; text: string }>;
  correctAnswers: string[];
  marks: number;
  negativeMarks: number;
  explanation?: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  subjectName: string;
  chapterTitle: string;
}

interface AdaptiveQuestion {
  _id: string;
  questionText: string;
  questionImage?: string;
  type: "MCQ" | "TRUE_FALSE" | "MULTI_SELECT";
  options: Array<{ id: string; text: string }>;
  marks: number;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  subjectName: string;
  chapterTitle: string;
}

interface WeakTopicMetric {
  subjectId: string;
  subjectName: string;
  accuracyPct: number;
  attempts: number;
}

interface PracticeResultRecord {
  questionId: string;
  isCorrect: boolean;
}

export function StudentPracticePlayground({
  classes,
  subjects,
  chapters,
  totalBankQuestions,
}: {
  classes: PracticeClassOption[];
  subjects: PracticeSubjectOption[];
  chapters: PracticeChapterOption[];
  totalBankQuestions: number;
}) {
  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [chapterId, setChapterId] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [questionType, setQuestionType] = useState("");
  const [limit, setLimit] = useState("10");

  const [loadingQuiz, setLoadingQuiz] = useState(false);
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [xp, setXp] = useState(0);
  const [history, setHistory] = useState<PracticeResultRecord[]>([]);
  const [finished, setFinished] = useState(false);

  // Adaptive Practice state
  const [weakTopics, setWeakTopics] = useState<WeakTopicMetric[]>([]);
  const [adaptiveActive, setAdaptiveActive] = useState(false);
  const [adaptiveLoading, setAdaptiveLoading] = useState(false);
  const [adaptiveDifficulty, setAdaptiveDifficulty] = useState<
    "EASY" | "MEDIUM" | "HARD"
  >("MEDIUM");
  const [adaptiveSubjectOverride, setAdaptiveSubjectOverride] = useState("");
  const [adaptiveFocusWeak, setAdaptiveFocusWeak] = useState(true);
  const [adaptiveQuestion, setAdaptiveQuestion] =
    useState<AdaptiveQuestion | null>(null);
  const [adaptiveSelected, setAdaptiveSelected] = useState<string[]>([]);
  const [adaptiveFeedback, setAdaptiveFeedback] = useState<{
    isCorrect: boolean;
    correctAnswers: string[];
    explanation: string;
    nextDifficulty: "EASY" | "MEDIUM" | "HARD";
    xpAwarded: number;
  } | null>(null);
  const [adaptiveSeenIds, setAdaptiveSeenIds] = useState<string[]>([]);
  const [adaptiveStats, setAdaptiveStats] = useState({
    answered: 0,
    correct: 0,
    streak: 0,
    xp: 0,
  });

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/practice/adaptive", {
          signal: controller.signal,
        });
        const payload = await res.json();
        if (res.ok && payload.success && payload.data) {
          if (Array.isArray(payload.data.weakTopics)) {
            setWeakTopics(payload.data.weakTopics);
          }
          if (payload.data.targetDifficulty) {
            setAdaptiveDifficulty(payload.data.targetDifficulty);
          }
        }
      } catch {
        // Non-blocking weak-topic preload
      }
    }, 80);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  const visibleSubjects = useMemo(
    () => (classId ? subjects.filter((s) => s.classId === classId) : subjects),
    [classId, subjects]
  );

  const visibleChapters = useMemo(() => {
    if (subjectId) {
      return chapters.filter((ch) => ch.subjectId === subjectId);
    }
    const allowedSubjectIds = new Set(visibleSubjects.map((s) => s._id));
    return chapters.filter((ch) => allowedSubjectIds.has(ch.subjectId));
  }, [subjectId, visibleSubjects, chapters]);

  async function startAiGeneratedQuiz() {
    setLoadingQuiz(true);
    try {
      const chosenSubject = subjectId || weakTopics[0]?.subjectId || visibleSubjects[0]?._id || "";
      const chosenTopic = chapters.find((c) => c._id === chapterId)?.title || "";

      const res = await fetch("/api/ai/quiz-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectId: chosenSubject || undefined,
          topic: chosenTopic || undefined,
          count: 5,
          difficulty: (difficulty as "EASY" | "MEDIUM" | "HARD") || "MIXED",
          saveDrafts: false,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not generate AI practice quiz");
        return;
      }

      const rawQs = (payload.data?.questions || []) as Array<{
        questionText: string;
        type: "MCQ" | "TRUE_FALSE";
        options: Array<{ id: string; text: string }>;
        correctAnswers: string[];
        explanation: string;
        difficulty: "EASY" | "MEDIUM" | "HARD";
      }>;

      if (rawQs.length === 0) {
        toast.error("AI returned empty quiz");
        return;
      }

      const mapped: PracticeQuestion[] = rawQs.map((q, i) => ({
        _id: `ai-q-${Date.now()}-${i}`,
        questionText: q.questionText,
        type: q.type,
        options: q.options,
        correctAnswers: q.correctAnswers,
        marks: 1,
        negativeMarks: 0,
        explanation: q.explanation,
        difficulty: q.difficulty,
        subjectName: payload.data?.title || "AI Practice Quiz",
        chapterTitle: `AI · ${payload.data?.provider || "router"}`,
      }));

      setQuestions(mapped);
      setIdx(0);
      setSelected([]);
      setChecked(false);
      setStreak(0);
      setBestStreak(0);
      setXp(0);
      setHistory([]);
      setFinished(false);
      toast.success("AI Practice Quiz generated!");
    } finally {
      setLoadingQuiz(false);
    }
  }

  async function startDrill(overrideSubjectId?: string) {
    const effectiveSubject = overrideSubjectId ?? subjectId;
    if (overrideSubjectId !== undefined) {
      setSubjectId(overrideSubjectId);
      setChapterId("");
    }

    setLoadingQuiz(true);
    try {
      const params = new URLSearchParams({ limit });
      if (classId) params.set("classId", classId);
      if (effectiveSubject) params.set("subjectId", effectiveSubject);
      if (!overrideSubjectId && chapterId) params.set("chapterId", chapterId);
      if (difficulty) params.set("difficulty", difficulty);
      if (questionType) params.set("type", questionType);

      const res = await fetch(`/api/practice?${params.toString()}`);
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not load practice questions");
        return;
      }

      const loaded = (payload.data?.items || []) as PracticeQuestion[];
      if (loaded.length === 0) {
        toast.error("No questions matched your filters. Try broadening them.");
        return;
      }

      setQuestions(loaded);
      setIdx(0);
      setSelected([]);
      setChecked(false);
      setStreak(0);
      setBestStreak(0);
      setXp(0);
      setHistory([]);
      setFinished(false);
    } finally {
      setLoadingQuiz(false);
    }
  }

  function handleOptionToggle(optionId: string, qType: PracticeQuestion["type"]) {
    if (checked) return;
    if (qType === "MULTI_SELECT") {
      setSelected((prev) =>
        prev.includes(optionId)
          ? prev.filter((id) => id !== optionId)
          : [...prev, optionId]
      );
      return;
    }
    setSelected([optionId]);
  }

  function checkCurrentAnswer() {
    const q = questions[idx];
    if (!q || selected.length === 0) return;

    const correctSet = new Set(q.correctAnswers);
    const isCorrect =
      selected.length === correctSet.size &&
      selected.every((s) => correctSet.has(s));

    setChecked(true);
    setHistory((prev) => [...prev, { questionId: q._id, isCorrect }]);
    if (isCorrect) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      setXp((prev) => prev + 10 + (nextStreak >= 3 ? 5 : 0));
    } else {
      setStreak(0);
    }
  }

  function nextQuestion() {
    if (idx + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setIdx((prev) => prev + 1);
    setSelected([]);
    setChecked(false);
  }

  function retryMissedQuestions() {
    const missedIds = new Set(
      history.filter((h) => !h.isCorrect).map((h) => h.questionId)
    );
    const missedSubset = questions.filter((q) => missedIds.has(q._id));
    if (missedSubset.length === 0) return;
    setQuestions(missedSubset);
    setIdx(0);
    setSelected([]);
    setChecked(false);
    setStreak(0);
    setHistory([]);
    setFinished(false);
  }

  if (classes.length === 0 || totalBankQuestions === 0) {
    return (
      <div className="space-y-4">
        <div>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Practice Quiz Playground
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            Self-paced topic drills from your organization&apos;s Question Bank.
          </p>
        </div>
        <EmptyState
          icon={HelpCircle}
          title={
            classes.length === 0
              ? "Join a class first"
              : "No practice questions available yet"
          }
          description={
            classes.length === 0
              ? "Enroll in an active class to unlock interactive subject drills."
              : "Questions added by your teachers to the Question Bank will unlock here."
          }
          action={
            <Button asChild>
              <Link href="/student/classes">My Classes</Link>
            </Button>
          }
        />
      </div>
    );
  }

  async function fetchAdaptiveQuestion(options?: {
    difficultyOverride?: "EASY" | "MEDIUM" | "HARD";
    subjectOverride?: string;
    excludeOverride?: string[];
    focusWeakOverride?: boolean;
  }) {
    const effDifficulty = options?.difficultyOverride ?? adaptiveDifficulty;
    const effSubject =
      options?.subjectOverride !== undefined
        ? options.subjectOverride
        : adaptiveSubjectOverride || subjectId;
    const effExclude = options?.excludeOverride ?? adaptiveSeenIds;
    const effFocusWeak =
      options?.focusWeakOverride !== undefined
        ? options.focusWeakOverride
        : adaptiveFocusWeak;

    setAdaptiveLoading(true);
    try {
      const params = new URLSearchParams({
        difficulty: effDifficulty,
        focusWeak: effFocusWeak ? "1" : "0",
      });
      if (effSubject) params.set("subjectId", effSubject);
      if (chapterId) params.set("chapterId", chapterId);
      if (effExclude.length > 0) {
        params.set("exclude", effExclude.slice(-25).join(","));
      }

      const res = await fetch(`/api/practice/adaptive?${params.toString()}`);
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not load adaptive question");
        return;
      }

      const q = (payload.data?.question as AdaptiveQuestion | null) || null;
      if (!q) {
        toast.info("All matching questions seen! Resetting unseen cycle.");
        setAdaptiveSeenIds([]);
        setAdaptiveActive(false);
        return;
      }

      setAdaptiveActive(true);
      setAdaptiveQuestion(q);
      setAdaptiveSelected([]);
      setAdaptiveFeedback(null);
      if (payload.data?.targetDifficulty) {
        setAdaptiveDifficulty(payload.data.targetDifficulty);
      }
      if (Array.isArray(payload.data?.weakTopics)) {
        setWeakTopics(payload.data.weakTopics);
      }
    } finally {
      setAdaptiveLoading(false);
    }
  }

  async function startAdaptiveCoach(targetSubId = "") {
    setAdaptiveSubjectOverride(targetSubId);
    setAdaptiveSeenIds([]);
    setAdaptiveStats({ answered: 0, correct: 0, streak: 0, xp: 0 });
    await fetchAdaptiveQuestion({
      subjectOverride: targetSubId,
      excludeOverride: [],
      focusWeakOverride: targetSubId ? false : adaptiveFocusWeak,
    });
  }

  async function checkAdaptiveAnswer() {
    if (!adaptiveQuestion || adaptiveSelected.length === 0 || adaptiveFeedback) {
      return;
    }
    setAdaptiveLoading(true);
    try {
      const res = await fetch("/api/practice/adaptive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: adaptiveQuestion._id,
          selectedOptions: adaptiveSelected,
          currentDifficulty: adaptiveDifficulty,
          streak: adaptiveStats.streak,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not grade answer");
        return;
      }
      const result = payload.data as {
        isCorrect: boolean;
        correctAnswers: string[];
        explanation: string;
        nextStreak: number;
        nextDifficulty: "EASY" | "MEDIUM" | "HARD";
        xpAwarded: number;
      };

      setAdaptiveFeedback(result);
      setAdaptiveDifficulty(result.nextDifficulty);
      setAdaptiveSeenIds((prev) => [...prev, adaptiveQuestion._id]);
      setAdaptiveStats((prev) => ({
        answered: prev.answered + 1,
        correct: prev.correct + (result.isCorrect ? 1 : 0),
        streak: result.nextStreak,
        xp: prev.xp + result.xpAwarded,
      }));
    } finally {
      setAdaptiveLoading(false);
    }
  }

  if (adaptiveActive && adaptiveQuestion) {
    const rightSet = new Set(adaptiveFeedback?.correctAnswers || []);
    const accuracy =
      adaptiveStats.answered > 0
        ? Math.round((adaptiveStats.correct / adaptiveStats.answered) * 100)
        : 0;

    return (
      <div className="space-y-3 md:space-y-6 max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setAdaptiveActive(false);
                setAdaptiveQuestion(null);
              }}
            >
              Exit Adaptive Coach
            </Button>
            <Badge variant="secondary" className="gap-1">
              <Brain className="h-3 w-3 text-primary" />
              Adaptive Target: {adaptiveDifficulty}
            </Badge>
            <Badge variant="outline">{adaptiveQuestion.subjectName}</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline">
              {adaptiveStats.correct}/{adaptiveStats.answered} ({accuracy}%)
            </Badge>
            <Badge variant="warning" className="gap-1">
              <Flame className="h-3 w-3" />
              {adaptiveStats.streak}
            </Badge>
            <Badge variant="success" className="gap-1">
              <Zap className="h-3 w-3" />
              {adaptiveStats.xp} XP
            </Badge>
          </div>
        </div>

        <Card className="border-primary/25">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="outline">{adaptiveQuestion.type}</Badge>
                <Badge
                  variant={
                    adaptiveQuestion.difficulty === "EASY"
                      ? "success"
                      : adaptiveQuestion.difficulty === "HARD"
                        ? "destructive"
                        : "warning"
                  }
                >
                  {adaptiveQuestion.difficulty}
                </Badge>
                {adaptiveQuestion.chapterTitle && (
                  <Badge variant="secondary">{adaptiveQuestion.chapterTitle}</Badge>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                +{adaptiveQuestion.marks} marks
              </span>
            </div>
            <CardTitle className="pt-2 text-base md:text-lg leading-relaxed whitespace-pre-wrap">
              {adaptiveQuestion.questionText}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              {adaptiveQuestion.options.map((opt) => {
                const isSelected = adaptiveSelected.includes(opt.id);
                const isRight = rightSet.has(opt.id);

                let style = "border-border hover:border-primary/40 hover:bg-accent/40";
                if (adaptiveFeedback) {
                  if (isRight) {
                    style =
                      "border-emerald-500 bg-emerald-500/12 text-emerald-950 dark:text-emerald-100";
                  } else if (isSelected) {
                    style = "border-destructive bg-destructive/12 text-destructive";
                  } else {
                    style = "border-border opacity-60";
                  }
                } else if (isSelected) {
                  style = "border-primary bg-primary/10 ring-1 ring-primary/40";
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(adaptiveFeedback)}
                    onClick={() => {
                      if (adaptiveQuestion.type === "MULTI_SELECT") {
                        setAdaptiveSelected((prev) =>
                          prev.includes(opt.id)
                            ? prev.filter((id) => id !== opt.id)
                            : [...prev, opt.id]
                        );
                      } else {
                        setAdaptiveSelected([opt.id]);
                      }
                    }}
                    className={cn(
                      "w-full text-left flex items-center gap-3 rounded-xl border p-3 md:p-3.5 text-xs md:text-sm transition cursor-pointer disabled:cursor-default",
                      style
                    )}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/25 font-mono text-xs font-bold uppercase">
                      {opt.id}
                    </span>
                    <span className="flex-1 font-medium">{opt.text}</span>
                    {adaptiveFeedback && isRight && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    )}
                    {adaptiveFeedback && isSelected && !isRight && (
                      <XCircle className="h-4 w-4 text-destructive shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {adaptiveFeedback && (
              <div
                className={cn(
                  "rounded-xl border p-3.5 space-y-1.5",
                  adaptiveFeedback.isCorrect
                    ? "border-emerald-500/30 bg-emerald-500/10"
                    : "border-amber-500/30 bg-amber-500/10"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs md:text-sm font-semibold flex items-center gap-1.5">
                    <Lightbulb className="h-4 w-4 text-primary shrink-0" />
                    {adaptiveFeedback.isCorrect
                      ? `Correct! +${adaptiveFeedback.xpAwarded} XP`
                      : `Correct answer: ${adaptiveFeedback.correctAnswers
                        .map((id) => id.toUpperCase())
                        .join(", ")}`}
                  </p>
                  <Badge variant="outline" className="text-[11px]">
                    Next Difficulty: {adaptiveFeedback.nextDifficulty}
                  </Badge>
                </div>
                {adaptiveFeedback.explanation && (
                  <p className="text-xs md:text-sm text-muted-foreground">
                    {adaptiveFeedback.explanation}
                  </p>
                )}
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-xs text-muted-foreground">
                Difficulty adjusts automatically based on your streak &amp; accuracy
              </span>
              {!adaptiveFeedback ? (
                <Button
                  type="button"
                  disabled={adaptiveLoading || adaptiveSelected.length === 0}
                  onClick={() => void checkAdaptiveAnswer()}
                >
                  {adaptiveLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Check Answer"
                  )}
                </Button>
              ) : (
                <Button
                  type="button"
                  disabled={adaptiveLoading}
                  onClick={() =>
                    void fetchAdaptiveQuestion({
                      difficultyOverride: adaptiveFeedback.nextDifficulty,
                      excludeOverride: adaptiveSeenIds,
                    })
                  }
                >
                  {adaptiveLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      Next Adaptive Question
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Active Practice Runner View
  if (questions.length > 0 && !finished) {
    const current = questions[idx];
    const correctSet = new Set(current.correctAnswers);
    const isCurrentCorrect =
      checked &&
      selected.length === correctSet.size &&
      selected.every((s) => correctSet.has(s));
    const progressPct = Math.round(((idx + (checked ? 1 : 0)) / questions.length) * 100);

    return (
      <div className="space-y-3 md:space-y-6 max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setQuestions([]);
                setFinished(false);
              }}
            >
              Exit Drill
            </Button>
            <Badge variant="outline">
              Question {idx + 1} / {questions.length}
            </Badge>
            <Badge variant="secondary">{current.subjectName}</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="warning" className="gap-1">
              <Flame className="h-3 w-3" />
              Streak: {streak}
            </Badge>
            <Badge variant="success" className="gap-1">
              <Trophy className="h-3 w-3" />
              {xp} XP
            </Badge>
          </div>
        </div>

        <Progress value={progressPct} className="h-2" />

        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="outline">{current.type}</Badge>
                <Badge
                  variant={
                    current.difficulty === "EASY"
                      ? "success"
                      : current.difficulty === "HARD"
                        ? "destructive"
                        : "warning"
                  }
                >
                  {current.difficulty}
                </Badge>
                {current.chapterTitle ? (
                  <Badge variant="secondary">{current.chapterTitle}</Badge>
                ) : null}
              </div>
              <span className="text-xs text-muted-foreground">
                +{current.marks} marks
              </span>
            </div>
            <CardTitle className="pt-2 text-base md:text-lg leading-relaxed whitespace-pre-wrap">
              {current.questionText}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {current.questionImage ? (
              <div className="overflow-hidden rounded-xl border border-border bg-muted/30 max-w-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.questionImage}
                  alt="Question diagram"
                  className="max-h-56 w-full object-contain"
                />
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              {current.options.map((opt) => {
                const isSelected = selected.includes(opt.id);
                const isRightOption = correctSet.has(opt.id);

                let style = "border-border hover:border-primary/40 hover:bg-accent/40";
                if (checked) {
                  if (isRightOption) {
                    style =
                      "border-emerald-500 bg-emerald-500/12 text-emerald-950 dark:text-emerald-100";
                  } else if (isSelected) {
                    style =
                      "border-destructive bg-destructive/12 text-destructive";
                  } else {
                    style = "border-border opacity-60";
                  }
                } else if (isSelected) {
                  style = "border-primary bg-primary/10 ring-1 ring-primary/40";
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={checked}
                    onClick={() => handleOptionToggle(opt.id, current.type)}
                    className={cn(
                      "w-full text-left flex items-center gap-3 rounded-xl border p-3 md:p-3.5 text-xs md:text-sm transition cursor-pointer disabled:cursor-default",
                      style
                    )}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/25 font-mono text-xs font-bold uppercase">
                      {opt.id}
                    </span>
                    <span className="flex-1 font-medium">{opt.text}</span>
                    {checked && isRightOption ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    ) : null}
                    {checked && isSelected && !isRightOption ? (
                      <XCircle className="h-4 w-4 text-destructive shrink-0" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {checked ? (
              <div
                className={cn(
                  "rounded-xl border p-3.5 space-y-1.5",
                  isCurrentCorrect
                    ? "border-emerald-500/30 bg-emerald-500/10"
                    : "border-amber-500/30 bg-amber-500/10"
                )}
              >
                <p className="text-xs md:text-sm font-semibold flex items-center gap-1.5">
                  <Lightbulb className="h-4 w-4 text-primary shrink-0" />
                  {isCurrentCorrect
                    ? "Spot on! Great reasoning."
                    : `Correct answer: ${current.correctAnswers
                      .map((id) => id.toUpperCase())
                      .join(", ")}`}
                </p>
                {current.explanation ? (
                  <p className="text-xs md:text-sm text-muted-foreground">
                    {current.explanation}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-xs text-muted-foreground">
                {current.type === "MULTI_SELECT"
                  ? "Select all matching options"
                  : "Select one answer"}
              </span>
              {!checked ? (
                <Button
                  type="button"
                  disabled={selected.length === 0}
                  onClick={checkCurrentAnswer}
                >
                  Check Answer
                </Button>
              ) : (
                <Button type="button" onClick={nextQuestion}>
                  {idx + 1 >= questions.length ? "Finish Drill" : "Next Question"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Completed Summary View
  if (finished && questions.length > 0) {
    const correctCount = history.filter((h) => h.isCorrect).length;
    const wrongCount = history.length - correctCount;
    const accuracy =
      history.length > 0 ? Math.round((correctCount / history.length) * 100) : 0;

    return (
      <div className="max-w-3xl mx-auto space-y-4 md:space-y-6">
        <Card className="border-primary/25 bg-gradient-to-br from-primary/10 via-card to-emerald-500/5">
          <CardContent className="p-5 md:p-8 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Trophy className="h-7 w-7" />
            </div>
            <div>
              <Badge variant="secondary">Practice Drill Complete</Badge>
              <h1 className="mt-2 text-2xl md:text-3xl font-bold">
                <CheckCircle2 className="mr-1.5 inline-block h-5 w-5 align-[-0.12em] text-emerald-500" aria-hidden="true" />
                {accuracy}% Accuracy
              </h1>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">
                Practice does not affect your official exam records — keep sharpening your speed!
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-3 pt-2">
              <div className="rounded-xl border border-border bg-card p-3">
                <p className="text-[11px] text-muted-foreground">Correct</p>
                <p className="text-lg font-bold text-emerald-600">{correctCount}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-3">
                <p className="text-[11px] text-muted-foreground">Needs Review</p>
                <p className="text-lg font-bold text-destructive">{wrongCount}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-3">
                <p className="text-[11px] text-muted-foreground">Best Streak</p>
                <p className="text-lg font-bold text-amber-600">{bestStreak}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-3">
                <p className="text-[11px] text-muted-foreground">Practice XP</p>
                <p className="text-lg font-bold text-primary">+{xp}</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5 pt-2">
              {wrongCount > 0 ? (
                <Button type="button" variant="outline" onClick={retryMissedQuestions}>
                  <RotateCcw className="h-4 w-4" />
                  Retry Missed ({wrongCount})
                </Button>
              ) : null}
              <Button type="button" onClick={() => void startDrill()}>
                <Play className="h-4 w-4" />
                Run New Random Set
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setQuestions([]);
                  setFinished(false);
                }}
              >
                Choose Another Topic
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Setup & 3-4 Card Topic Deck Selection
  return (
    <div className="space-y-4 md:space-y-6">
      <div className="rounded-xl md:rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-accent/35 to-card p-3.5 md:p-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <Badge variant="secondary" className="gap-1">
            <Sparkles className="h-3 w-3 text-primary" />
            Self-Paced Practice Playground
          </Badge>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight">
            <BookOpen className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-emerald-500" aria-hidden="true" />
            Master Chapters with Unlimited Drills
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            {totalBankQuestions} questions unlocked across your enrolled classes with instant explanations and streak XP.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={adaptiveLoading}
            onClick={() => void startAdaptiveCoach()}
            className="md:h-11 md:px-4"
          >
            {adaptiveLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Brain className="h-4 w-4 text-primary" />
            )}
            Adaptive Coach ({adaptiveDifficulty})
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={loadingQuiz}
            onClick={() => void startAiGeneratedQuiz()}
            className="md:h-11 md:px-4"
          >
            {loadingQuiz ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4 text-primary" />
            )}
            AI Quiz (5 Qs)
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={loadingQuiz}
            onClick={() => void startDrill()}
            className="md:h-11 md:px-5 shrink-0"
          >
            {loadingQuiz ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            Start {limit}-Q Practice
          </Button>
        </div>
      </div>

      {weakTopics.length > 0 && (
        <Card className="border-amber-500/30 bg-amber-500/5 pt-1">
          <CardContent className="p-3 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-2.5">
              <TrendingUp className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
              <div className="space-y-1">
                <p className="text-xs md:text-sm font-semibold">
                  Recommended Weak Topics (from Test History)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {weakTopics.slice(0, 4).map((w) => (
                    <button
                      key={w.subjectId}
                      type="button"
                      onClick={() => void startAdaptiveCoach(w.subjectId)}
                      className="inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-background px-2.5 py-0.5 text-[11px] font-medium hover:border-primary hover:text-primary transition cursor-pointer"
                    >
                      <span>{w.subjectName}</span>
                      <span className="text-muted-foreground">({w.accuracyPct}%)</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-muted-foreground cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={adaptiveFocusWeak}
                onChange={(e) => setAdaptiveFocusWeak(e.target.checked)}
                className="rounded border-input"
              />
              Auto-target weak subjects in Coach
            </label>
          </CardContent>
        </Card>
      )}

      <Card className="min-w-0 pt-2">
        <CardContent className="md:p-4 grid grid-cols-2 gap-1.5 md:gap-3 md:grid-cols-5 min-w-0">
          <div className="relative min-w-0">
            <GraduationCap className="pointer-events-none absolute left-2 md:left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 md:h-4 md:w-4 text-muted-foreground shrink-0" />
            <select
              value={classId}
              onChange={(e) => {
                setClassId(e.target.value);
                setSubjectId("");
                setChapterId("");
              }}
              aria-label="Class filter"
              className="h-9 md:h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-2.5 text-xs md:text-sm"
            >
              <option value="">All My Classes</option>
              {classes.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="relative min-w-0">
            <BookOpen className="pointer-events-none absolute left-2 md:left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 md:h-4 md:w-4 text-muted-foreground shrink-0" />
            <select
              value={subjectId}
              onChange={(e) => {
                setSubjectId(e.target.value);
                setChapterId("");
              }}
              aria-label="Subject filter"
              className="h-9 md:h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-2.5 text-xs md:text-sm"
            >
              <option value="">All Subjects</option>
              {visibleSubjects.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name} ({s.questionCount})
                </option>
              ))}
            </select>
          </div>

          <div className="relative min-w-0">
            <Layers className="pointer-events-none absolute left-2 md:left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 md:h-4 md:w-4 text-muted-foreground shrink-0" />
            <select
              value={chapterId}
              onChange={(e) => setChapterId(e.target.value)}
              aria-label="Chapter filter"
              className="h-9 md:h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-2.5 text-xs md:text-sm"
            >
              <option value="">All Chapters</option>
              {visibleChapters.map((ch) => (
                <option key={ch._id} value={ch._id}>
                  {ch.title}
                </option>
              ))}
            </select>
          </div>

          <div className="relative min-w-0">
            <Signal className="pointer-events-none absolute left-2 md:left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 md:h-4 md:w-4 text-muted-foreground shrink-0" />
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              aria-label="Difficulty filter"
              className="h-9 md:h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-2.5 text-xs md:text-sm"
            >
              <option value="">Any Difficulty</option>
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium</option>
              <option value="HARD">Hard</option>
            </select>
          </div>

          <div className="col-span-2 md:col-span-1 flex gap-1.5 md:gap-2 min-w-0">
            <div className="relative flex-1 min-w-0">
              <ListChecks className="pointer-events-none absolute left-2 md:left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 md:h-4 md:w-4 text-muted-foreground shrink-0" />
              <select
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value)}
                aria-label="Type filter"
                className="h-9 md:h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-2.5 text-xs md:text-sm"
              >
                <option value="">Any Type</option>
                <option value="MCQ">MCQ</option>
                <option value="TRUE_FALSE">True/False</option>
                <option value="MULTI_SELECT">Multi-Select</option>
              </select>
            </div>
            <div className="relative w-20 shrink-0">
              <Hash className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <select
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
                aria-label="Question count"
                className="h-9 md:h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-6 pr-1.5 text-xs md:text-sm"
              >
                <option value="5">5 Qs</option>
                <option value="10">10 Qs</option>
                <option value="15">15 Qs</option>
                <option value="20">20 Qs</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-2.5 md:space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm md:text-base font-semibold flex items-center gap-1.5">
            <Target className="h-4 w-4 text-primary" />
            Quick-Launch Subject Decks
          </h2>
          <span className="text-xs text-muted-foreground">
            Click a deck to start immediately
          </span>
        </div>

        <div className="grid gap-2.5 md:gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleSubjects
            .filter((s) => s.questionCount > 0)
            .map((sub) => (
              <Card
                key={sub._id}
                className="group hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline">{sub.className}</Badge>
                    <Badge variant="secondary">{sub.questionCount} Qs</Badge>
                  </div>
                  <CardTitle className="pt-1.5 text-base flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-primary shrink-0" />
                    <span className="truncate">{sub.name}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-1">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={loadingQuiz}
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                    onClick={() => void startDrill(sub._id)}
                  >
                    <Play className="h-3.5 w-3.5" />
                    Practice {sub.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
