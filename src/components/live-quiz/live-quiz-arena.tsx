"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Copy,
  Flame,
  Loader2,
  Play,
  Plus,
  Radio,
  SkipForward,
  Trophy,
  Users,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils/cn";

export interface LiveQuizSessionSummary {
  _id: string;
  code: string;
  title: string;
  status: "LOBBY" | "ACTIVE" | "QUESTION_ENDED" | "FINISHED";
  className: string;
  subjectName?: string;
  questionCount: number;
  participantCount: number;
  questionDurationSeconds: number;
}

export interface LiveQuizClassOption {
  _id: string;
  name: string;
}

export interface LiveQuizSubjectOption {
  _id: string;
  name: string;
  classId: string;
}

export interface LiveQuizTestOption {
  _id: string;
  title: string;
  classId: string;
}

interface LiveQuizSnapshot {
  _id: string;
  code: string;
  title: string;
  classId: string;
  status: "LOBBY" | "ACTIVE" | "QUESTION_ENDED" | "FINISHED";
  currentQuestionIndex: number;
  totalQuestions: number;
  questionDurationSeconds: number;
  questionStartedAt: string | null;
  participantCount: number;
  answeredCurrentCount: number;
  currentQuestion: {
    _id: string;
    questionText: string;
    type: "MCQ" | "TRUE_FALSE" | "MULTI_SELECT";
    options: Array<{ id: string; text: string }>;
    marks: number;
    difficulty: string;
    correctAnswers?: string[];
    explanation?: string;
  } | null;
  leaderboard: Array<{
    rank: number;
    studentId: string;
    name: string;
    score: number;
    streak: number;
    correctCount: number;
    answeredCurrent: boolean;
    lastIsCorrect: boolean | null;
  }>;
  myParticipant: {
    score: number;
    streak: number;
    correctCount: number;
    answeredCurrent: boolean;
    selectedOptions: string[];
    isCorrect: boolean | null;
    pointsAwarded: number;
  } | null;
}

export function LiveQuizArena({
  mode,
  initialSessions,
  classes = [],
  subjects = [],
  tests = [],
}: {
  mode: "HOST" | "STUDENT";
  initialSessions: LiveQuizSessionSummary[];
  classes?: LiveQuizClassOption[];
  subjects?: LiveQuizSubjectOption[];
  tests?: LiveQuizTestOption[];
}) {
  const [sessions, setSessions] = useState<LiveQuizSessionSummary[]>(initialSessions);
  const [activeCode, setActiveCode] = useState<string>("");
  const [snapshot, setSnapshot] = useState<LiveQuizSnapshot | null>(null);
  const [joinCodeInput, setJoinCodeInput] = useState("");
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [busyAction, setBusyAction] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  // Host launch form
  const [title, setTitle] = useState("Live Rapid Revision Quiz");
  const [classId, setClassId] = useState(classes[0]?._id || "");
  const [subjectId, setSubjectId] = useState("");
  const [testId, setTestId] = useState("");
  const [questionCount, setQuestionCount] = useState("8");
  const [durationSec, setDurationSec] = useState("25");
  const [creating, setCreating] = useState(false);

  const visibleSubjects = subjects.filter((s) => !classId || s.classId === classId);
  const visibleTests = tests.filter((t) => !classId || t.classId === classId);

  // SSE subscription when inside a session
  useEffect(() => {
    if (!activeCode) return;
    const source = new EventSource(
      `/api/live-quiz/${encodeURIComponent(activeCode)}/stream`
    );
    source.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data) as LiveQuizSnapshot;
        setSnapshot(parsed);
      } catch {
        // Ignore malformed tick
      }
    };
    return () => {
      source.close();
    };
  }, [activeCode]);

  // Live countdown timer synced to questionStartedAt
  useEffect(() => {
    if (!snapshot || snapshot.status !== "ACTIVE" || !snapshot.questionStartedAt) {
      return;
    }
    const startedMs = new Date(snapshot.questionStartedAt).getTime();
    const totalMs = snapshot.questionDurationSeconds * 1000;

    const tick = () => {
      const rem = Math.max(0, Math.ceil((startedMs + totalMs - Date.now()) / 1000));
      setSecondsLeft(rem);
    };
    const timer = setInterval(tick, 400);
    const kick = setTimeout(tick, 0);
    return () => {
      clearTimeout(kick);
      clearInterval(timer);
    };
  }, [snapshot]);

  async function refreshList() {
    const res = await fetch("/api/live-quiz");
    const payload = await res.json();
    if (res.ok && payload.success && Array.isArray(payload.data?.sessions)) {
      setSessions(payload.data.sessions);
    }
  }

  async function openSession(code: string) {
    const clean = code.trim().toUpperCase();
    if (clean.length < 4) {
      toast.error("Enter a valid session join code");
      return;
    }
    setBusyAction(true);
    try {
      const endpoint = `/api/live-quiz/${encodeURIComponent(clean)}`;
      const res = await fetch(endpoint, {
        method: mode === "STUDENT" ? "PATCH" : "GET",
        ...(mode === "STUDENT"
          ? {
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "JOIN" }),
            }
          : {}),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not join live quiz");
        return;
      }
      setSnapshot(payload.data as LiveQuizSnapshot);
      setActiveCode(clean);
      setSelectedOptions([]);
    } finally {
      setBusyAction(false);
    }
  }

  async function handleCreateSession(e: React.FormEvent) {
    e.preventDefault();
    if (!classId || !title.trim()) {
      toast.error("Title and class are required");
      return;
    }
    setCreating(true);
    try {
      const res = await fetch("/api/live-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          classId,
          subjectId: subjectId || undefined,
          testId: testId || undefined,
          questionCount: Number(questionCount),
          questionDurationSeconds: Number(durationSec),
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not launch live quiz");
        return;
      }
      toast.success(payload.message || "Live quiz created!");
      await refreshList();
      if (payload.data?.code) {
        await openSession(payload.data.code);
      }
    } finally {
      setCreating(false);
    }
  }

  async function sendQuizAction(
    action: "START" | "REVEAL" | "NEXT" | "FINISH" | "SUBMIT_ANSWER",
    extra?: { selectedOptions?: string[]; questionIndex?: number }
  ) {
    if (!activeCode) return;
    setBusyAction(true);
    try {
      const res = await fetch(`/api/live-quiz/${encodeURIComponent(activeCode)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, ...extra }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Action failed");
        return;
      }
      setSnapshot(payload.data as LiveQuizSnapshot);
      if (action === "NEXT") {
        setSelectedOptions([]);
      }
    } finally {
      setBusyAction(false);
    }
  }

  // Active Room View
  if (activeCode && snapshot) {
    const q = snapshot.currentQuestion;
    const isFinished = snapshot.status === "FINISHED";
    const isLobby = snapshot.status === "LOBBY";
    const isActive = snapshot.status === "ACTIVE";
    const isRevealed = snapshot.status === "QUESTION_ENDED" || isFinished;
    const my = snapshot.myParticipant;

    const timerPct = isActive
      ? Math.round(
          (secondsLeft / Math.max(1, snapshot.questionDurationSeconds)) * 100
        )
      : 0;

    return (
      <div className="space-y-4 md:space-y-6">
        <div className="rounded-xl md:rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/10 via-accent/35 to-card p-3.5 md:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default" className="gap-1">
                <Radio className="h-3 w-3 animate-pulse" />
                LIVE CODE: {snapshot.code}
              </Badge>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-xs"
                onClick={() => {
                  void navigator.clipboard.writeText(snapshot.code);
                  toast.success("Join code copied!");
                }}
              >
                <Copy className="h-3 w-3" />
                Copy
              </Button>
              <Badge variant="outline">
                Q {snapshot.currentQuestionIndex + 1} / {snapshot.totalQuestions}
              </Badge>
              <Badge variant="secondary" className="gap-1">
                <Users className="h-3 w-3" />
                {snapshot.participantCount} joined
              </Badge>
            </div>
            <h1 className="text-lg md:text-2xl font-bold">
              <Flame className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-orange-500" aria-hidden="true" />
              {snapshot.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mode === "HOST" && (
              <>
                {isLobby && (
                  <Button
                    type="button"
                    size="sm"
                    disabled={busyAction}
                    onClick={() => void sendQuizAction("START")}
                  >
                    <Play className="h-4 w-4" />
                    Start Quiz
                  </Button>
                )}
                {isActive && (
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    disabled={busyAction}
                    onClick={() => void sendQuizAction("REVEAL")}
                  >
                    Reveal Answer ({snapshot.answeredCurrentCount}/
                    {snapshot.participantCount})
                  </Button>
                )}
                {snapshot.status === "QUESTION_ENDED" && (
                  <Button
                    type="button"
                    size="sm"
                    disabled={busyAction}
                    onClick={() => void sendQuizAction("NEXT")}
                  >
                    <SkipForward className="h-4 w-4" />
                    {snapshot.currentQuestionIndex + 1 >= snapshot.totalQuestions
                      ? "Finish Arena"
                      : "Next Question"}
                  </Button>
                )}
                {!isFinished && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={busyAction}
                    onClick={() => void sendQuizAction("FINISH")}
                  >
                    End Now
                  </Button>
                )}
              </>
            )}
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setActiveCode("");
                setSnapshot(null);
                void refreshList();
              }}
            >
              Leave Room
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-4">
          <Card>
            <CardContent className="p-4 md:p-6 space-y-4">
              {isLobby && (
                <div className="py-10 text-center space-y-3">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Radio className="h-7 w-7 animate-pulse" />
                  </div>
                  <h2 className="text-xl font-bold">Waiting in Lobby...</h2>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    {mode === "HOST"
                      ? `Share code "${snapshot.code}" with students, then press Start Quiz when ready.`
                      : "You are in! Watch this screen — the host will trigger Question 1 shortly."}
                  </p>
                </div>
              )}

              {isFinished && (
                <div className="py-8 text-center space-y-3">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600">
                    <Trophy className="h-7 w-7" />
                  </div>
                  <h2 className="text-2xl font-bold">Live Quiz Completed!</h2>
                  <p className="text-sm text-muted-foreground">
                    Final standings are locked on the podium leaderboard.
                  </p>
                </div>
              )}

              {!isLobby && !isFinished && q && (
                <>
                  {isActive && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="inline-flex items-center gap-1 text-primary">
                          <Clock className="h-3.5 w-3.5" />
                          {secondsLeft}s remaining
                        </span>
                        <span className="text-muted-foreground">
                          {snapshot.answeredCurrentCount} of{" "}
                          {snapshot.participantCount} answered
                        </span>
                      </div>
                      <Progress value={timerPct} className="h-2" />
                    </div>
                  )}

                  <div className="space-y-1">
                    <div className="flex flex-wrap gap-1.5">
                      <Badge variant="outline">{q.type}</Badge>
                      <Badge variant="secondary">{q.difficulty}</Badge>
                    </div>
                    <h2 className="text-base md:text-xl font-bold leading-relaxed whitespace-pre-wrap pt-1">
                      {q.questionText}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const picked =
                        my?.answeredCurrent
                          ? my.selectedOptions.includes(opt.id)
                          : selectedOptions.includes(opt.id);
                      const isRight =
                        isRevealed && q.correctAnswers?.includes(opt.id);

                      let tone =
                        "border-border hover:border-primary/40 hover:bg-accent/40";
                      if (isRevealed) {
                        if (isRight) {
                          tone =
                            "border-emerald-500 bg-emerald-500/15 text-emerald-950 dark:text-emerald-100";
                        } else if (picked) {
                          tone = "border-destructive bg-destructive/15 text-destructive";
                        } else {
                          tone = "border-border opacity-60";
                        }
                      } else if (picked) {
                        tone = "border-primary bg-primary/10 ring-1 ring-primary/40";
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={
                            mode === "HOST" ||
                            !isActive ||
                            Boolean(my?.answeredCurrent)
                          }
                          onClick={() => {
                            if (q.type === "MULTI_SELECT") {
                              setSelectedOptions((prev) =>
                                prev.includes(opt.id)
                                  ? prev.filter((id) => id !== opt.id)
                                  : [...prev, opt.id]
                              );
                            } else {
                              setSelectedOptions([opt.id]);
                            }
                          }}
                          className={cn(
                            "flex items-center gap-3 rounded-xl border p-3 text-left text-xs md:text-sm transition cursor-pointer disabled:cursor-default",
                            tone
                          )}
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/25 font-mono text-xs font-bold uppercase">
                            {opt.id}
                          </span>
                          <span className="flex-1 font-medium">{opt.text}</span>
                          {isRevealed && isRight && (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                          )}
                          {isRevealed && picked && !isRight && (
                            <XCircle className="h-4 w-4 text-destructive shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {mode === "STUDENT" && isActive && !my?.answeredCurrent && (
                    <Button
                      type="button"
                      className="w-full"
                      disabled={busyAction || selectedOptions.length === 0}
                      onClick={() =>
                        void sendQuizAction("SUBMIT_ANSWER", {
                          questionIndex: snapshot.currentQuestionIndex,
                          selectedOptions,
                        })
                      }
                    >
                      {busyAction ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        "Lock In Answer"
                      )}
                    </Button>
                  )}

                  {mode === "STUDENT" && my?.answeredCurrent && isActive && (
                    <div className="rounded-xl border border-primary/25 bg-primary/5 p-3 text-center text-xs md:text-sm font-medium text-primary">
                      Answer locked! Waiting for host to reveal the solution...
                    </div>
                  )}

                  {isRevealed && q.explanation && (
                    <div className="rounded-xl border border-border bg-muted/40 p-3.5 text-xs md:text-sm">
                      <p className="font-semibold mb-1">Solution Explanation</p>
                      <p className="text-muted-foreground">{q.explanation}</p>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>

          <Card className="h-fit">
            <CardHeader className="p-3.5 pb-2">
              <CardTitle className="text-sm flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Trophy className="h-4 w-4 text-amber-500" />
                  Live Leaderboard
                </span>
                {my && (
                  <Badge variant="secondary" className="text-[11px]">
                    My Score: {my.score}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-1 space-y-1.5 max-h-[420px] overflow-y-auto">
              {snapshot.leaderboard.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-6">
                  Participants appear here live as they join.
                </p>
              ) : (
                snapshot.leaderboard.map((row) => (
                  <div
                    key={row.studentId}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border px-2.5 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 text-center font-bold text-muted-foreground">
                        #{row.rank}
                      </span>
                      <span className="truncate font-medium">{row.name}</span>
                      {row.streak >= 2 && (
                        <Badge variant="warning" className="text-[10px] px-1.5 py-0 gap-0.5">
                          <Flame className="h-2.5 w-2.5" />
                          {row.streak}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {row.answeredCurrent && (
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full",
                            row.lastIsCorrect === true
                              ? "bg-emerald-500"
                              : row.lastIsCorrect === false
                                ? "bg-destructive"
                                : "bg-primary"
                          )}
                          title="Answered"
                        />
                      )}
                      <span className="font-bold tabular-nums">{row.score}</span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Lobby Hub View
  return (
    <div className="space-y-4 md:space-y-6">
      <div className="rounded-xl md:rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-accent/35 to-card p-3.5 md:p-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <Badge variant="secondary" className="gap-1">
            <Radio className="h-3.5 w-3.5 text-primary" />
            Real-Time SSE Classroom Arena
          </Badge>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight">
            <Trophy className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-amber-500" aria-hidden="true" />
            {mode === "HOST" ? "Host a Live Quiz Session" : "Join Live Quiz Arena"}
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            {mode === "HOST"
              ? "Launch a timed question sprint for your class with live speed + streak scoring."
              : "Enter your teacher's 6-character code or click an active session below."}
          </p>
        </div>

        {mode === "STUDENT" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void openSession(joinCodeInput);
            }}
            className="flex gap-2"
          >
            <Input
              value={joinCodeInput}
              onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
              placeholder="Enter 6-char code"
              maxLength={8}
              className="w-40 uppercase font-mono tracking-wider"
            />
            <Button type="submit" disabled={busyAction || joinCodeInput.length < 4}>
              {busyAction ? <Loader2 className="h-4 w-4 animate-spin" /> : "Join"}
            </Button>
          </form>
        )}
      </div>

      {mode === "HOST" && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Plus className="h-4 w-4 text-primary" />
              Create New Live Session
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleCreateSession}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
            >
              <div className="lg:col-span-2 space-y-1">
                <Label>Session Title</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1">
                <Label>Class</Label>
                <select
                  value={classId}
                  onChange={(e) => {
                    setClassId(e.target.value);
                    setSubjectId("");
                    setTestId("");
                  }}
                  required
                  className="w-full h-10 rounded-lg border border-input bg-background px-2.5 text-sm"
                >
                  {classes.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <Label>Source (Optional)</Label>
                <select
                  value={testId || (subjectId ? `sub:${subjectId}` : "")}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val.startsWith("sub:")) {
                      setSubjectId(val.slice(4));
                      setTestId("");
                    } else {
                      setTestId(val);
                      setSubjectId("");
                    }
                  }}
                  className="w-full h-10 rounded-lg border border-input bg-background px-2.5 text-sm"
                >
                  <option value="">All Class Questions</option>
                  {visibleSubjects.map((s) => (
                    <option key={s._id} value={`sub:${s._id}`}>
                      Subject: {s.name}
                    </option>
                  ))}
                  {visibleTests.map((t) => (
                    <option key={t._id} value={t._id}>
                      Test: {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2">
                <div className="flex-1 space-y-1">
                  <Label>Qs</Label>
                  <Input
                    type="number"
                    min={3}
                    max={25}
                    value={questionCount}
                    onChange={(e) => setQuestionCount(e.target.value)}
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <Label>Sec/Q</Label>
                  <Input
                    type="number"
                    min={10}
                    max={120}
                    value={durationSec}
                    onChange={(e) => setDurationSec(e.target.value)}
                  />
                </div>
              </div>

              <Button type="submit" disabled={creating || !classId}>
                {creating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Radio className="h-4 w-4" />
                    Launch Room
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {sessions.map((s) => (
          <Card key={s._id} className="hover:border-primary/40 transition">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline" className="font-mono font-bold">
                  {s.code}
                </Badge>
                <Badge
                  variant={
                    s.status === "ACTIVE"
                      ? "success"
                      : s.status === "FINISHED"
                        ? "secondary"
                        : "warning"
                  }
                >
                  {s.status}
                </Badge>
              </div>
              <div>
                <h3 className="font-semibold text-sm line-clamp-1">{s.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {s.className}
                  {s.subjectName ? ` · ${s.subjectName}` : ""} · {s.questionCount} Qs ·{" "}
                  {s.participantCount} joined
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                className="w-full"
                onClick={() => void openSession(s.code)}
              >
                {mode === "HOST" ? "Open Host Controls" : "Enter Live Arena"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
