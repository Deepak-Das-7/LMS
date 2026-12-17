"use client";

import { useState } from "react";
import { CalendarDays, Clock, Loader2, Sparkles, Target } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface StudyPlanData {
  headline: string;
  summary: string;
  provider?: string;
  model?: string;
  days: Array<{
    day: string;
    focusSubject: string;
    tasks: string[];
    durationMinutes: number;
  }>;
}

export function StudyPlannerView() {
  const [dailyMinutes, setDailyMinutes] = useState("60");
  const [focusExam, setFocusExam] = useState("");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<StudyPlanData | null>(null);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/ai/study-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dailyMinutes: Number(dailyMinutes) || 60,
          focusExam: focusExam.trim(),
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not create study plan");
        return;
      }
      setPlan(payload.data as StudyPlanData);
      toast.success("7-Day AI Study Plan ready!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="rounded-xl md:rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-accent/35 to-card p-3.5 md:p-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <Badge variant="secondary" className="gap-1">
            <CalendarDays className="h-3.5 w-3.5 text-primary" />
            AI Study Planner
          </Badge>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight">
            <Target className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-emerald-500" aria-hidden="true" />
            Personalized 7-Day Study Roadmap
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            Automatically balances your weak topics, upcoming test deadlines, and daily time budget.
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <form
            onSubmit={handleGenerate}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
          >
            <div className="space-y-1">
              <Label>Daily Study Time (Minutes)</Label>
              <Input
                type="number"
                min={15}
                max={360}
                value={dailyMinutes}
                onChange={(e) => setDailyMinutes(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Exam / Revision Goal (Optional)</Label>
              <Input
                value={focusExam}
                onChange={(e) => setFocusExam(e.target.value)}
                placeholder="e.g. Science Unit Test on Friday"
              />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate 7-Day Plan
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {plan && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base md:text-lg font-bold">
                <Sparkles className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-amber-500" aria-hidden="true" />
                {plan.headline}
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground">{plan.summary}</p>
            </div>
            {plan.provider && (
              <Badge variant="outline">
                {plan.provider} {plan.model ? `· ${plan.model}` : ""}
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {plan.days.map((d, i) => (
              <Card key={i}>
                <CardHeader className="p-3.5 pb-1.5 flex flex-row items-center justify-between gap-2">
                  <CardTitle className="text-sm font-bold">
                    <CalendarDays className="mr-1 inline-block h-3.5 w-3.5 align-[-0.15em] text-cyan-500" aria-hidden="true" />
                    {d.day}
                  </CardTitle>
                  <Badge variant="outline" className="gap-1 text-[11px]">
                    <Clock className="h-3 w-3" />
                    {d.durationMinutes}m
                  </Badge>
                </CardHeader>
                <CardContent className="p-3.5 pt-1 space-y-2 text-xs">
                  <Badge variant="secondary">{d.focusSubject}</Badge>
                  <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                    {d.tasks.map((task, tIdx) => (
                      <li key={tIdx}>{task}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
