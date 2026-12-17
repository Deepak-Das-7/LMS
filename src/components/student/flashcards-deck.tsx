"use client";

import { useMemo, useState } from "react";
import {
  Brain,
  CheckCircle2,
  Clock,
  Layers,
  Loader2,
  Plus,
  RotateCw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/common/empty-state";
import { cn } from "@/lib/utils/cn";

export interface FlashcardItem {
  _id: string;
  front: string;
  back: string;
  sourceType: "MANUAL" | "NOTE" | "WRONG_ANSWER";
  subjectId?: string;
  subjectName?: string;
  chapterTitle?: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  nextReviewAt: string;
}

export interface FlashcardSubjectOption {
  _id: string;
  name: string;
}

export function FlashcardsDeck({
  initialCards,
  initialStats,
  subjects,
  initialNowMs,
}: {
  initialCards: FlashcardItem[];
  initialStats: { total: number; dueNow: number; mastered: number };
  subjects: FlashcardSubjectOption[];
  initialNowMs: number;
}) {
  const [cards, setCards] = useState<FlashcardItem[]>(initialCards);
  const [stats, setStats] = useState(initialStats);
  const [subjectFilter, setSubjectFilter] = useState("");
  const [dueOnly, setDueOnly] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [frontInput, setFrontInput] = useState("");
  const [backInput, setBackInput] = useState("");
  const [newSubjectId, setNewSubjectId] = useState("");
  const [creating, setCreating] = useState(false);
  const [nowMs, setNowMs] = useState(initialNowMs);

  async function reloadCards(nextDueOnly = dueOnly, nextSubject = subjectFilter) {
    const params = new URLSearchParams();
    if (nextDueOnly) params.set("dueOnly", "1");
    if (nextSubject) params.set("subjectId", nextSubject);

    const res = await fetch(`/api/flashcards?${params.toString()}`);
    const payload = await res.json();
    if (res.ok && payload.success) {
      const items = (payload.data?.items || []).map(
        (c: Record<string, unknown>) => {
          const sub = c.subjectId as { _id?: string; name?: string } | string | undefined;
          const ch = c.chapterId as { title?: string } | undefined;
          return {
            _id: String(c._id),
            front: String(c.front || ""),
            back: String(c.back || ""),
            sourceType: (c.sourceType as FlashcardItem["sourceType"]) || "MANUAL",
            subjectId: typeof sub === "object" && sub?._id ? String(sub._id) : typeof sub === "string" ? sub : "",
            subjectName: typeof sub === "object" && sub?.name ? sub.name : "",
            chapterTitle: ch?.title || "",
            easeFactor: Number(c.easeFactor ?? 2.5),
            intervalDays: Number(c.intervalDays ?? 0),
            repetitions: Number(c.repetitions ?? 0),
            lapses: Number(c.lapses ?? 0),
            nextReviewAt: String(c.nextReviewAt || new Date().toISOString()),
          };
        }
      );
      setCards(items);
      if (payload.data?.stats) setStats(payload.data.stats);
      setFlipped(false);
      if (typeof payload.data?.serverNowMs === "number") {
        setNowMs(payload.data.serverNowMs);
      }
    }
  }

  const dueCards = useMemo(() => {
    return cards.filter((c) => {
      if (subjectFilter && c.subjectId !== subjectFilter) return false;
      return !dueOnly || new Date(c.nextReviewAt).getTime() <= nowMs;
    });
  }, [cards, dueOnly, nowMs, subjectFilter]);

  const activeCard = dueCards[0] || cards[0] || null;

  async function submitReview(cardId: string, rating: "AGAIN" | "HARD" | "GOOD" | "EASY") {
    setReviewingId(cardId);
    try {
      const res = await fetch(`/api/flashcards/${cardId}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not record review");
        return;
      }
      toast.success(payload.message || "Review recorded");
      await reloadCards(dueOnly, subjectFilter);
    } finally {
      setReviewingId(null);
    }
  }

  async function extractFromWrongAnswers() {
    setGenerating(true);
    try {
      const res = await fetch("/api/flashcards/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "WRONG_ANSWERS", limit: 10 }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not extract flashcards");
        return;
      }
      toast.success(payload.message || "Wrong test answers added as flashcards!");
      await reloadCards(dueOnly, subjectFilter);
    } finally {
      setGenerating(false);
    }
  }

  async function handleCreateManual(e: React.FormEvent) {
    e.preventDefault();
    if (!frontInput.trim() || !backInput.trim()) return;
    setCreating(true);
    try {
      const res = await fetch("/api/flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          front: frontInput.trim(),
          back: backInput.trim(),
          subjectId: newSubjectId || undefined,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Failed to add flashcard");
        return;
      }
      toast.success("Flashcard added");
      setFrontInput("");
      setBackInput("");
      setAddOpen(false);
      await reloadCards(dueOnly, subjectFilter);
    } finally {
      setCreating(false);
    }
  }

  async function handleDeleteCard(id: string) {
    const res = await fetch(`/api/flashcards/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Flashcard removed");
      await reloadCards(dueOnly, subjectFilter);
    }
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="rounded-xl md:rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-accent/35 to-card p-3.5 md:p-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <Badge variant="secondary" className="gap-1">
            <Brain className="h-3.5 w-3.5 text-primary" />
            SM-2 Spaced Repetition
          </Badge>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight">
            <Layers className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-violet-500" aria-hidden="true" />
            Daily Memory Review Deck
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            Auto-build flashcards from study notes and missed test answers; intervals adapt to recall strength.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={generating}
            onClick={() => void extractFromWrongAnswers()}
          >
            {generating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4 text-primary" />
            )}
            Import Wrong Answers
          </Button>
          <Button type="button" size="sm" onClick={() => setAddOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Card
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 md:gap-4">
        <Card>
          <CardContent className="p-3 md:p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] md:text-xs text-muted-foreground">Due Now</p>
              <p className="text-lg md:text-2xl font-bold text-primary">{stats.dueNow}</p>
            </div>
            <Clock className="h-5 w-5 text-primary/70 hidden sm:block" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 md:p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] md:text-xs text-muted-foreground">Total Cards</p>
              <p className="text-lg md:text-2xl font-bold">{stats.total}</p>
            </div>
            <Layers className="h-5 w-5 text-muted-foreground hidden sm:block" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 md:p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] md:text-xs text-muted-foreground">Mastered</p>
              <p className="text-lg md:text-2xl font-bold text-emerald-600">
                {stats.mastered}
              </p>
            </div>
            <CheckCircle2 className="h-5 w-5 text-emerald-500/70 hidden sm:block" />
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant={dueOnly ? "default" : "outline"}
            onClick={() => {
              setDueOnly(true);
              void reloadCards(true, subjectFilter);
            }}
          >
            Due Queue ({stats.dueNow})
          </Button>
          <Button
            type="button"
            size="sm"
            variant={!dueOnly ? "default" : "outline"}
            onClick={() => {
              setDueOnly(false);
              void reloadCards(false, subjectFilter);
            }}
          >
            Browse All ({stats.total})
          </Button>
        </div>

        <select
          value={subjectFilter}
          onChange={(e) => {
            setSubjectFilter(e.target.value);
            void reloadCards(dueOnly, e.target.value);
          }}
          aria-label="Filter flashcards by subject"
          className="h-9 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
        >
          <option value="">All Subjects</option>
          {subjects.map((sub) => (
            <option key={sub._id} value={sub._id}>
              {sub.name}
            </option>
          ))}
        </select>
      </div>

      {!activeCard ? (
        <EmptyState
          icon={Brain}
          title={dueOnly ? "All caught up for today!" : "No flashcards yet"}
          description={
            dueOnly
              ? "Great job! Switch to Browse All or extract new cards from a Study Note or wrong test answers."
              : "Click Add Card above, or open any Study Note and click Generate Flashcards."
          }
        />
      ) : (
        <Card className="max-w-2xl mx-auto border-primary/25 shadow-sm">
          <CardHeader className="p-3.5 md:p-5 pb-2 flex flex-row items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant="outline">{activeCard.sourceType.replace("_", " ")}</Badge>
              {activeCard.subjectName && (
                <Badge variant="secondary">{activeCard.subjectName}</Badge>
              )}
              <Badge variant="outline">Interval: {activeCard.intervalDays}d</Badge>
            </div>
            <span className="text-xs text-muted-foreground">
              {dueCards.length} remaining
            </span>
          </CardHeader>
          <CardContent className="p-4 md:p-6 space-y-4">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="w-full min-h-[180px] rounded-2xl border border-dashed border-primary/35 bg-gradient-to-br from-background to-accent/25 p-5 text-center flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-primary/60 transition"
            >
              <span className="text-[11px] uppercase tracking-wider font-semibold text-primary">
                {flipped ? "Answer / Explanation" : "Prompt / Term"}
              </span>
              <p className="text-sm md:text-base font-medium leading-relaxed whitespace-pre-wrap">
                {flipped ? activeCard.back : activeCard.front}
              </p>
              <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                <RotateCw className="h-3 w-3" />
                Click card to {flipped ? "view prompt" : "reveal answer"}
              </span>
            </button>

            {flipped ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  disabled={reviewingId === activeCard._id}
                  onClick={() => void submitReview(activeCard._id, "AGAIN")}
                  className="border-destructive/40 text-destructive hover:bg-destructive/10"
                >
                  Again (1d)
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={reviewingId === activeCard._id}
                  onClick={() => void submitReview(activeCard._id, "HARD")}
                >
                  Hard
                </Button>
                <Button
                  type="button"
                  disabled={reviewingId === activeCard._id}
                  onClick={() => void submitReview(activeCard._id, "GOOD")}
                >
                  Good
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={reviewingId === activeCard._id}
                  onClick={() => void submitReview(activeCard._id, "EASY")}
                >
                  Easy
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                className="w-full"
                onClick={() => setFlipped(true)}
              >
                Reveal Answer
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {cards.length > 0 && (
        <div className="space-y-2.5">
          <h2 className="text-sm font-semibold text-muted-foreground">
            <Layers className="mr-1.5 inline-block h-3.5 w-3.5 align-[-0.15em] text-violet-500" aria-hidden="true" />
            Deck Cards ({cards.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {cards.slice(0, 30).map((c) => (
              <Card key={c._id} className="flex flex-col justify-between">
                <CardHeader className="p-3 pb-1.5 flex flex-row items-start justify-between gap-2">
                  <CardTitle className="text-xs md:text-sm font-semibold line-clamp-2">
                    {c.front}
                  </CardTitle>
                  <button
                    type="button"
                    aria-label="Delete flashcard"
                    onClick={() => void handleDeleteCard(c._id)}
                    className="text-muted-foreground hover:text-destructive cursor-pointer shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </CardHeader>
                <CardContent className="p-3 pt-0 space-y-2">
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {c.back}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground">
                    <Badge variant="outline" className="text-[10px]">
                      Reps: {c.repetitions}
                    </Badge>
                    <Badge variant="outline" className="text-[10px]">
                      Ease: {c.easeFactor.toFixed(1)}
                    </Badge>
                    <span className={cn("ml-auto", new Date(c.nextReviewAt).getTime() <= nowMs && "text-primary font-medium")}>
                      {new Date(c.nextReviewAt).getTime() <= nowMs
                        ? "Due now"
                        : `In ${c.intervalDays}d`}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>New Flashcard</DialogTitle>
            <DialogDescription>
              Create a custom active-recall prompt for your daily queue.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateManual} className="space-y-3">
            <div className="space-y-1">
              <Label>Front (Question / Term)</Label>
              <Input
                value={frontInput}
                onChange={(e) => setFrontInput(e.target.value)}
                placeholder="e.g. State Ohm's Law formula and SI unit"
                required
              />
            </div>
            <div className="space-y-1">
              <Label>Back (Answer / Formula)</Label>
              <textarea
                rows={3}
                value={backInput}
                onChange={(e) => setBackInput(e.target.value)}
                placeholder="V = I * R; Resistance unit is Ohm (Ω)"
                required
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <Label>Subject (Optional)</Label>
              <select
                value={newSubjectId}
                onChange={(e) => setNewSubjectId(e.target.value)}
                className="w-full h-9 rounded-lg border border-input bg-background px-2.5 text-sm"
              >
                <option value="">General</option>
                {subjects.map((sub) => (
                  <option key={sub._id} value={sub._id}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </div>
            <Button type="submit" className="w-full" disabled={creating}>
              {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Flashcard"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
