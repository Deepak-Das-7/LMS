"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  HelpCircle,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  XCircle,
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
            Master Chapters with Unlimited Drills
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            {totalBankQuestions} questions unlocked across your enrolled classes with instant explanations and streak XP.
          </p>
        </div>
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

      <Card>
        <CardContent className="p-3 md:p-4 grid grid-cols-2 gap-2.5 md:grid-cols-5 md:gap-3">
          <select
            value={classId}
            onChange={(e) => {
              setClassId(e.target.value);
              setSubjectId("");
              setChapterId("");
            }}
            aria-label="Class filter"
            className="h-10 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
          >
            <option value="">All My Classes</option>
            {classes.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value);
              setChapterId("");
            }}
            aria-label="Subject filter"
            className="h-10 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
          >
            <option value="">All Subjects</option>
            {visibleSubjects.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name} ({s.questionCount})
              </option>
            ))}
          </select>

          <select
            value={chapterId}
            onChange={(e) => setChapterId(e.target.value)}
            aria-label="Chapter filter"
            className="h-10 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
          >
            <option value="">All Chapters</option>
            {visibleChapters.map((ch) => (
              <option key={ch._id} value={ch._id}>
                {ch.title}
              </option>
            ))}
          </select>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            aria-label="Difficulty filter"
            className="h-10 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
          >
            <option value="">Any Difficulty</option>
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>

          <div className="col-span-2 md:col-span-1 flex gap-2">
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value)}
              aria-label="Type filter"
              className="flex-1 h-10 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
            >
              <option value="">Any Type</option>
              <option value="MCQ">MCQ</option>
              <option value="TRUE_FALSE">True/False</option>
              <option value="MULTI_SELECT">Multi-Select</option>
            </select>
            <select
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              aria-label="Question count"
              className="w-20 h-10 rounded-lg border border-input bg-background px-2 text-xs md:text-sm"
            >
              <option value="5">5 Qs</option>
              <option value="10">10 Qs</option>
              <option value="15">15 Qs</option>
              <option value="20">20 Qs</option>
            </select>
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
