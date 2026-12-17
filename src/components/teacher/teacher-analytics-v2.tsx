"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Loader2,
  Sparkles,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TeacherAnalyticsV2Data } from "@/services/analytics";
import { cn } from "@/lib/utils/cn";

interface AiInsightsPayload {
  executiveSummary: string;
  remedialPriorities: Array<{
    area: string;
    observation: string;
    recommendedAction: string;
  }>;
  itemQualityNotes: string[];
  provider?: string;
  model?: string;
}

export function TeacherAnalyticsV2({
  initialData,
}: {
  initialData: TeacherAnalyticsV2Data;
}) {
  const [data, setData] = useState<TeacherAnalyticsV2Data>(initialData);
  const [loadingTest, setLoadingTest] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiInsights, setAiInsights] = useState<AiInsightsPayload | null>(null);

  async function handleGenerateAiInsights() {
    setLoadingAi(true);
    try {
      const res = await fetch("/api/ai/test-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ testId: data.selectedTestId || undefined }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not synthesize AI test insights");
        return;
      }
      setAiInsights(payload.data as AiInsightsPayload);
      toast.success("AI Teaching Insights generated!");
    } finally {
      setLoadingAi(false);
    }
  }

  async function handleTestChange(testId: string) {
    setLoadingTest(true);
    try {
      const res = await fetch(
        `/api/analytics/teacher?testId=${encodeURIComponent(testId)}`
      );
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not refresh item analysis");
        return;
      }
      setData(payload.data as TeacherAnalyticsV2Data);
    } finally {
      setLoadingTest(false);
    }
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="rounded-xl md:rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-accent/35 to-card p-3.5 md:p-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="gap-1">
              <Activity className="h-3.5 w-3.5 text-primary" />
              Cohort &amp; Psychometric Insights
            </Badge>
          </div>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight">
            <BarChart3 className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-amber-500" aria-hidden="true" />
            Analytics 2.0 — Retention, Heatmaps &amp; Item Discrimination
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            Monitor student funnel drop-offs, per-chapter mastery accuracy, and top-vs-bottom question discrimination index (D).
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          disabled={loadingAi}
          onClick={() => void handleGenerateAiInsights()}
          className="shrink-0"
        >
          {loadingAi ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          Generate AI Remedial Plan
        </Button>
      </div>

      {aiInsights && (
        <Card className="border-primary/35 bg-gradient-to-br from-primary/5 via-card to-accent/20">
          <CardHeader className="p-3.5 pb-1.5 flex flex-row items-center justify-between gap-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              AI Psychometric Insights &amp; Remedial Actions
            </CardTitle>
            {aiInsights.provider && (
              <Badge variant="outline" className="text-[11px]">
                {aiInsights.provider} · {aiInsights.model}
              </Badge>
            )}
          </CardHeader>
          <CardContent className="p-3.5 pt-1 space-y-3 text-xs md:text-sm">
            <p className="font-medium">{aiInsights.executiveSummary}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {aiInsights.remedialPriorities.map((p, i) => (
                <div key={i} className="rounded-lg border border-border bg-background/80 p-2.5 space-y-1 text-xs">
                  <p className="font-semibold text-primary">{p.area}</p>
                  <p className="text-muted-foreground">{p.observation}</p>
                  <p className="font-medium">Action: {p.recommendedAction}</p>
                </div>
              ))}
            </div>
            {aiInsights.itemQualityNotes.length > 0 && (
              <ul className="list-disc pl-5 text-xs text-muted-foreground space-y-0.5">
                {aiInsights.itemQualityNotes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      )}

      {/* Automated Insights */}
      {data.insights.length > 0 && (
        <Card className="border-primary/25 bg-primary/5">
          <CardHeader className="p-3.5 pb-1.5">
            <CardTitle className="text-sm flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-primary" />
              Automated Teaching Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="p-3.5 pt-1 space-y-1.5 text-xs md:text-sm">
            {data.insights.map((tip, i) => (
              <p key={i} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                <span>{tip}</span>
              </p>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Cohort Retention Funnel */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-4">
        <Card>
          <CardContent className="p-3.5 md:p-4 space-y-1">
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-primary" />
              Registered Students
            </p>
            <p className="text-xl md:text-2xl font-bold">
              {data.funnel.registeredStudents}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {data.funnel.activeStudents} active accounts
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3.5 md:p-4 space-y-1">
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-primary" />
              Class Enrolled
            </p>
            <p className="text-xl md:text-2xl font-bold">
              {data.funnel.enrolledStudents}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {data.funnel.activeRatePct}% of registered
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3.5 md:p-4 space-y-1">
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              Test Participants
            </p>
            <p className="text-xl md:text-2xl font-bold text-emerald-600">
              {data.funnel.testedStudents}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {data.funnel.testParticipationPct}% participation
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3.5 md:p-4 space-y-1">
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <BarChart3 className="h-3.5 w-3.5 text-amber-500" />
              Weak Chapters
            </p>
            <p className="text-xl md:text-2xl font-bold text-amber-600">
              {data.chapterHeatmap.filter((c) => c.level === "WEAK").length}
            </p>
            <p className="text-[11px] text-muted-foreground">
              &lt;50% average response accuracy
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Per-Chapter Difficulty Heatmap */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">
            <Activity className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-cyan-500" aria-hidden="true" />
            Chapter Accuracy Heatmap
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.chapterHeatmap.length === 0 ? (
            <p className="text-xs md:text-sm text-muted-foreground py-6 text-center">
              Chapter heatmap populates automatically once students submit tests linked to chapters.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
              {data.chapterHeatmap.map((ch) => (
                <div
                  key={ch.chapterId}
                  className={cn(
                    "rounded-xl border p-3 space-y-1.5",
                    ch.level === "WEAK"
                      ? "border-destructive/35 bg-destructive/5"
                      : ch.level === "MODERATE"
                        ? "border-amber-500/35 bg-amber-500/5"
                        : "border-emerald-500/35 bg-emerald-500/5"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[10px]">
                      {ch.subjectName}
                    </Badge>
                    <span
                      className={cn(
                        "text-xs font-bold",
                        ch.level === "WEAK"
                          ? "text-destructive"
                          : ch.level === "MODERATE"
                            ? "text-amber-600"
                            : "text-emerald-600"
                      )}
                    >
                      {ch.accuracyPct}%
                    </span>
                  </div>
                  <p className="text-xs md:text-sm font-semibold line-clamp-2">
                    {ch.chapterTitle}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {ch.responses} student responses
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Test Item Analysis & Discrimination Index */}
      <Card>
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-base">
              <BookOpen className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-violet-500" aria-hidden="true" />
              Test Item Analysis (Difficulty p &amp; Discrimination D)
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              D compares top 27% vs bottom 27% scorers. Items with D &lt; 0.10 may have ambiguous distractors.
            </p>
          </div>
          {data.testOptions.length > 0 && (
            <div className="flex items-center gap-2">
              {loadingTest && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
              <select
                value={data.selectedTestId}
                onChange={(e) => void handleTestChange(e.target.value)}
                aria-label="Select assessment for item analysis"
                className="h-9 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
              >
                {data.testOptions.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.title} ({t.attemptsCount} attempts)
                  </option>
                ))}
              </select>
            </div>
          )}
        </CardHeader>
        <CardContent>
          {data.itemAnalysis.length === 0 ? (
            <p className="text-xs md:text-sm text-muted-foreground py-6 text-center">
              No submitted test attempts found yet to compute item discrimination metrics.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="py-2 pr-3 font-medium">Question</th>
                    <th className="py-2 px-3 font-medium whitespace-nowrap">Difficulty</th>
                    <th className="py-2 px-3 font-medium whitespace-nowrap">Pass Index (p)</th>
                    <th className="py-2 px-3 font-medium whitespace-nowrap">Discrimination (D)</th>
                    <th className="py-2 pl-3 font-medium whitespace-nowrap">Verdict</th>
                  </tr>
                </thead>
                <tbody>
                  {data.itemAnalysis.map((row) => (
                    <tr key={row.questionId} className="border-b border-border/60">
                      <td className="py-2.5 pr-3 max-w-md">
                        <p className="line-clamp-2 font-medium">{row.questionText}</p>
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <Badge variant="outline">{row.difficulty}</Badge>
                      </td>
                      <td className="py-2.5 px-3 tabular-nums whitespace-nowrap">
                        {Math.round(row.difficultyIndex * 100)}%
                      </td>
                      <td className="py-2.5 px-3 tabular-nums font-semibold whitespace-nowrap">
                        {row.discriminationIndex.toFixed(2)}
                      </td>
                      <td className="py-2.5 pl-3 whitespace-nowrap">
                        <Badge
                          variant={
                            row.verdict === "REVIEW"
                              ? "destructive"
                              : row.verdict === "TOO_HARD" || row.verdict === "TOO_EASY"
                                ? "warning"
                                : "success"
                          }
                          className="gap-1"
                        >
                          {row.verdict === "REVIEW" && (
                            <AlertTriangle className="h-3 w-3" />
                          )}
                          {row.verdict.replace("_", " ")}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
