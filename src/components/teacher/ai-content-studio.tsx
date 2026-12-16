"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Loader2,
  Play,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Trash2,
  Video as VideoIcon,
  Wand2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { AiQuotaSnapshot } from "@/lib/ai/types";
import { cn } from "@/lib/utils/cn";

export interface StudioClassOption {
  _id: string;
  name: string;
}

export interface StudioSubjectOption {
  _id: string;
  name: string;
  classId: string;
}

export interface StudioChapterOption {
  _id: string;
  title: string;
  subjectId: string;
}

interface GeneratedQuestionDraft {
  questionText: string;
  type: "MCQ" | "TRUE_FALSE" | "MULTI_SELECT";
  options: Array<{ id: string; text: string }>;
  correctAnswers: string[];
  marks: number;
  negativeMarks: number;
  explanation: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  questionImage?: string;
}

interface GeneratedVideoDraft {
  title: string;
  description: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  thumbnail?: string;
  duration?: string;
}

interface StudioJobItem {
  _id: string;
  status: "QUEUED" | "RUNNING" | "DONE" | "FAILED" | "CANCELLED";
  step: string;
  progress: number;
  provider?: string;
  model?: string;
  tokenUsage?: { promptTokens: number; completionTokens: number; totalTokens: number };
  error?: string;
  createdAt?: string;
  input: {
    classId: { _id?: string; name?: string } | string;
    subjectId: { _id?: string; name?: string } | string;
    chapterId?: { _id?: string; title?: string } | string;
    chapterTitle: string;
    language: string;
    board: string;
    difficulty: string;
    notesLength: string;
    mcqCount: number;
    tfCount: number;
    multiSelectCount: number;
    testQuestionCount: number;
    includeVideos: boolean;
    generateDiagrams: boolean;
  };
  generatedPayload?: {
    outline?: {
      chapterTitle: string;
      summary: string;
      learningObjectives: string[];
      sections: Array<{ heading: string; keyPoints: string[] }>;
    };
    note?: {
      title: string;
      description: string;
      htmlContent: string;
      thumbnail?: string;
    };
    questions?: GeneratedQuestionDraft[];
    test?: {
      title: string;
      description: string;
      instructions: string;
      durationMinutes: number;
      passingPercentage: number;
    };
    videos?: GeneratedVideoDraft[];
    suggestedVideoQueries?: string[];
    images?: Array<{ label: string; prompt: string; url: string }>;
  };
  publishedArtifacts?: {
    chapterId?: string;
    noteId?: string;
    testId?: string;
  };
}

interface LessonPlanResult {
  title: string;
  objectives: string[];
  hookActivity: string;
  segments: Array<{
    phase: string;
    minutes: number;
    teacherActions: string;
    studentActivity: string;
  }>;
  homework: string;
  differentiationTip: string;
  provider?: string;
  model?: string;
}

export function AiContentStudio({
  classes,
  subjects,
  chapters,
  initialJobs,
  initialQuota,
}: {
  classes: StudioClassOption[];
  subjects: StudioSubjectOption[];
  chapters: StudioChapterOption[];
  initialJobs: StudioJobItem[];
  initialQuota: AiQuotaSnapshot;
}) {
  const [jobs, setJobs] = useState<StudioJobItem[]>(initialJobs);
  const [quota, setQuota] = useState<AiQuotaSnapshot>(initialQuota);
  const [activeJobId, setActiveJobId] = useState<string>(initialJobs[0]?._id || "");

  // Wizard inputs
  const [classId, setClassId] = useState(classes[0]?._id || "");
  const [subjectId, setSubjectId] = useState("");
  const [chapterId, setChapterId] = useState("");
  const [chapterTitle, setChapterTitle] = useState("");
  const [board, setBoard] = useState("CBSE / NCERT");
  const [language, setLanguage] = useState("English");
  const [difficulty, setDifficulty] = useState<"EASY" | "MEDIUM" | "HARD" | "MIXED">("MIXED");
  const [notesLength, setNotesLength] = useState<"SHORT" | "MEDIUM" | "DETAILED">("MEDIUM");
  const [mcqCount, setMcqCount] = useState("6");
  const [tfCount, setTfCount] = useState("2");
  const [multiSelectCount, setMultiSelectCount] = useState("2");
  const [testQuestionCount, setTestQuestionCount] = useState("10");
  const [includeVideos, setIncludeVideos] = useState(true);
  const [generateDiagrams, setGenerateDiagrams] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Editable preview payload state
  const [editNoteTitle, setEditNoteTitle] = useState("");
  const [editNoteDesc, setEditNoteDesc] = useState("");
  const [editNoteHtml, setEditNoteHtml] = useState("");
  const [editNoteThumb, setEditNoteThumb] = useState("");
  const [editQuestions, setEditQuestions] = useState<GeneratedQuestionDraft[]>([]);
  const [editTestTitle, setEditTestTitle] = useState("");
  const [editTestDesc, setEditTestDesc] = useState("");
  const [editTestInstructions, setEditTestInstructions] = useState("");
  const [editTestDuration, setEditTestDuration] = useState("25");
  const [editTestPassingPct, setEditTestPassingPct] = useState("40");
  const [editVideos, setEditVideos] = useState<GeneratedVideoDraft[]>([]);
  const [overwriteExisting, setOverwriteExisting] = useState(false);
  const [publishImmediately, setPublishImmediately] = useState(false);
  const [publishing, setPublishing] = useState(false);

  // Lesson Planner secondary workspace
  const [studioMode, setStudioMode] = useState<"CONTENT_STUDIO" | "LESSON_PLANNER">("CONTENT_STUDIO");
  const [lessonDuration, setLessonDuration] = useState("40");
  const [teachingStyle, setTeachingStyle] = useState<"INTERACTIVE" | "LECTURE" | "LAB_ACTIVITY">("INTERACTIVE");
  const [lessonTopic, setLessonTopic] = useState("");
  const [lessonLoading, setLessonLoading] = useState(false);
  const [lessonPlan, setLessonPlan] = useState<LessonPlanResult | null>(null);

  const visibleSubjects = useMemo(
    () => subjects.filter((s) => !classId || s.classId === classId),
    [classId, subjects]
  );
  const effectiveSubjectId =
    subjectId && visibleSubjects.some((s) => s._id === subjectId)
      ? subjectId
      : visibleSubjects[0]?._id || "";

  const visibleChapters = useMemo(
    () => chapters.filter((c) => c.subjectId === effectiveSubjectId),
    [chapters, effectiveSubjectId]
  );

  const activeJob = useMemo(
    () => jobs.find((j) => j._id === activeJobId) || null,
    [jobs, activeJobId]
  );

  function loadJobIntoEditor(job: StudioJobItem | null) {
    if (!job?.generatedPayload) return;
    const p = job.generatedPayload;
    setEditNoteTitle(p.note?.title || job.input.chapterTitle);
    setEditNoteDesc(p.note?.description || "");
    setEditNoteHtml(p.note?.htmlContent || "");
    setEditNoteThumb(p.note?.thumbnail || "");
    setEditQuestions(p.questions || []);
    setEditTestTitle(p.test?.title || `${job.input.chapterTitle} Practice Test`);
    setEditTestDesc(p.test?.description || "");
    setEditTestInstructions(p.test?.instructions || "");
    setEditTestDuration(String(p.test?.durationMinutes || 25));
    setEditTestPassingPct(String(p.test?.passingPercentage || 40));
    setEditVideos(p.videos || []);
    setOverwriteExisting(false);
    setPublishImmediately(false);
  }

  // Sync editor state when activeJob completes or switches cleanly via timeout microtask
  useEffect(() => {
    if (!activeJob?.generatedPayload) return;
    const t = setTimeout(() => {
      loadJobIntoEditor(activeJob);
    }, 0);
    return () => clearTimeout(t);
  }, [activeJobId, activeJob?.status]); // eslint-disable-line react-hooks/exhaustive-deps

  // Background polling while active job is QUEUED or RUNNING
  useEffect(() => {
    if (!activeJob || (activeJob.status !== "QUEUED" && activeJob.status !== "RUNNING")) {
      return;
    }

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/ai/content-jobs/${activeJob._id}`);
        const payload = await res.json();
        if (res.ok && payload.success && payload.data) {
          const updated = payload.data as StudioJobItem;
          setJobs((prev) =>
            prev.map((j) => (j._id === updated._id ? updated : j))
          );
          if (updated.status === "DONE") {
            toast.success("AI Content draft is ready for review!");
            void refreshJobsAndQuota();
          } else if (updated.status === "FAILED") {
            toast.error(updated.error || "AI Content job failed");
            void refreshJobsAndQuota();
          }
        }
      } catch {
        // Ignore transient poll errors
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [activeJob]);

  async function refreshJobsAndQuota() {
    const res = await fetch("/api/ai/content-jobs");
    const payload = await res.json();
    if (res.ok && payload.success && payload.data) {
      setJobs(payload.data.jobs || []);
      if (payload.data.quota) setQuota(payload.data.quota);
    }
  }

  async function handleStartGeneration(e: React.FormEvent) {
    e.preventDefault();
    const resolvedTitle =
      chapterTitle.trim() ||
      visibleChapters.find((c) => c._id === chapterId)?.title ||
      "";
    if (!classId || !effectiveSubjectId || resolvedTitle.length < 2) {
      toast.error("Select a Class, Subject, and Chapter / Topic title");
      return;
    }

    setSubmitting(true);
    try {
      const idemKey =
        typeof window !== "undefined" && window.crypto?.randomUUID
          ? window.crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`;

      const res = await fetch("/api/ai/content-jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classId,
          subjectId: effectiveSubjectId,
          chapterId: chapterId || undefined,
          chapterTitle: resolvedTitle,
          language,
          board,
          difficulty,
          notesLength,
          mcqCount: Number(mcqCount),
          tfCount: Number(tfCount),
          multiSelectCount: Number(multiSelectCount),
          testQuestionCount: Number(testQuestionCount),
          includeVideos,
          generateDiagrams,
          experimentalAiVideo: false,
          idempotencyKey: idemKey,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not start AI Content job");
        return;
      }
      const created = payload.data as StudioJobItem;
      toast.success("Job queued cleanly! Watching background progress...");
      setJobs((prev) => [created, ...prev.filter((j) => j._id !== created._id)]);
      setActiveJobId(created._id);
      void refreshJobsAndQuota();
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCancelJob(jobId: string) {
    const res = await fetch(`/api/ai/content-jobs/${jobId}/cancel`, {
      method: "POST",
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success("AI job cancelled");
      void refreshJobsAndQuota();
    } else {
      toast.error(payload.message || "Could not cancel job");
    }
  }

  async function handlePublishJob() {
    if (!activeJob || activeJob.status !== "DONE") return;
    setPublishing(true);
    try {
      const res = await fetch(`/api/ai/content-jobs/${activeJob._id}/publish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          overwriteExisting,
          publishImmediately,
          payload: {
            note: {
              title: editNoteTitle,
              description: editNoteDesc,
              htmlContent: editNoteHtml,
              thumbnail: editNoteThumb,
            },
            questions: editQuestions,
            test: {
              title: editTestTitle,
              description: editTestDesc,
              instructions: editTestInstructions,
              durationMinutes: Number(editTestDuration) || 25,
              passingPercentage: Number(editTestPassingPct) || 40,
            },
            videos: editVideos,
          },
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Publish failed");
        return;
      }
      toast.success(payload.message || "Saved to LMS!");
      void refreshJobsAndQuota();
    } finally {
      setPublishing(false);
    }
  }

  async function handleGenerateLessonPlan(e: React.FormEvent) {
    e.preventDefault();
    if (!classId || !effectiveSubjectId || lessonTopic.trim().length < 2) {
      toast.error("Select Class, Subject, and Topic");
      return;
    }
    setLessonLoading(true);
    try {
      const res = await fetch("/api/ai/lesson-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classId,
          subjectId: effectiveSubjectId,
          topic: lessonTopic.trim(),
          durationMinutes: Number(lessonDuration) || 40,
          teachingStyle,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not generate lesson plan");
        return;
      }
      setLessonPlan(payload.data as LessonPlanResult);
      toast.success("Lesson plan ready for review!");
      void refreshJobsAndQuota();
    } finally {
      setLessonLoading(false);
    }
  }

  const quotaPct = Math.min(
    100,
    Math.round((quota.totalRequests / Math.max(1, quota.requestLimit)) * 100)
  );

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header Banner + Review Gate Warning */}
      <div className="rounded-xl md:rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/10 via-accent/35 to-card p-3.5 md:p-5 space-y-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Wand2 className="h-3.5 w-3.5 text-primary" />
                Multi-Provider Free-Tier AI Studio
              </Badge>
              <Badge variant="outline" className="text-[11px]">
                Review Before Publish Required
              </Badge>
            </div>
            <h1 className="text-lg md:text-2xl font-bold tracking-tight">
              AI Content Studio &amp; Lesson Planner
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground">
              Generate structured chapter notes, question banks, draft assessments, and verified YouTube video links asynchronously with automatic free-tier fallback.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant={studioMode === "CONTENT_STUDIO" ? "default" : "outline"}
              onClick={() => setStudioMode("CONTENT_STUDIO")}
            >
              <Sparkles className="h-4 w-4" />
              Chapter Studio
            </Button>
            <Button
              type="button"
              size="sm"
              variant={studioMode === "LESSON_PLANNER" ? "default" : "outline"}
              onClick={() => setStudioMode("LESSON_PLANNER")}
            >
              <BookOpen className="h-4 w-4" />
              Lesson Planner
            </Button>
          </div>
        </div>

        {/* Review Banner + Quota & Provider Health */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="flex items-center gap-2 font-medium text-amber-900 dark:text-amber-200">
            <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0" />
            All AI-generated items are tagged <code className="px-1 rounded bg-background/60">aiGenerated=true</code> and saved as drafts (<code className="px-1 rounded bg-background/60">isPublished=false</code> / <code className="px-1 rounded bg-background/60">DRAFT</code>) for your review.
          </span>
          <span className="text-muted-foreground">
            Daily Org Quota: <strong>{quota.totalRequests}/{quota.requestLimit}</strong> req ·{" "}
            <strong>{quota.totalTokens.toLocaleString()}</strong> tokens
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          {quota.providers.map((p) => (
            <Badge
              key={p.provider}
              variant={
                !p.configured
                  ? "outline"
                  : p.circuitState === "OPEN"
                    ? "destructive"
                    : "success"
              }
              className="gap-1"
            >
              {p.provider.toUpperCase()}:{" "}
              {!p.configured
                ? "Unconfigured"
                : p.circuitState === "OPEN"
                  ? "Cooldown"
                  : "Ready"}
              {quota.byProvider[p.provider]?.requests
                ? ` (${quota.byProvider[p.provider].requests} req)`
                : ""}
            </Badge>
          ))}
          <Badge variant="outline">Image: {quota.imageProvider}</Badge>
          <Badge variant="outline">
            YouTube API: {quota.youtubeConfigured ? "Ready" : "Query Fallback"}
          </Badge>
          <div className="ml-auto flex items-center gap-2 min-w-[140px]">
            <Progress value={quotaPct} className="h-1.5 w-24" />
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="h-7 w-7"
              onClick={() => void refreshJobsAndQuota()}
              title="Refresh quota and jobs"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {studioMode === "LESSON_PLANNER" ? (
        <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-4">
          <Card className="h-fit">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Classroom Lesson Plan Wizard</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleGenerateLessonPlan} className="space-y-3">
                <div className="space-y-1">
                  <Label>Class</Label>
                  <select
                    value={classId}
                    onChange={(e) => {
                      setClassId(e.target.value);
                      setSubjectId("");
                    }}
                    className="w-full h-9 rounded-lg border border-input bg-background px-2.5 text-sm"
                  >
                    {classes.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <Label>Subject</Label>
                  <select
                    value={effectiveSubjectId}
                    onChange={(e) => setSubjectId(e.target.value)}
                    className="w-full h-9 rounded-lg border border-input bg-background px-2.5 text-sm"
                  >
                    {visibleSubjects.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <Label>Lesson Topic</Label>
                  <Input
                    value={lessonTopic}
                    onChange={(e) => setLessonTopic(e.target.value)}
                    placeholder="e.g. Quadratic Formula & Discriminant"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label>Duration (min)</Label>
                    <Input
                      type="number"
                      min={15}
                      max={120}
                      value={lessonDuration}
                      onChange={(e) => setLessonDuration(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Style</Label>
                    <select
                      value={teachingStyle}
                      onChange={(e) =>
                        setTeachingStyle(
                          e.target.value as "INTERACTIVE" | "LECTURE" | "LAB_ACTIVITY"
                        )
                      }
                      className="w-full h-9 rounded-lg border border-input bg-background px-2 text-xs"
                    >
                      <option value="INTERACTIVE">Interactive</option>
                      <option value="LECTURE">Concept Lecture</option>
                      <option value="LAB_ACTIVITY">Hands-On Activity</option>
                    </select>
                  </div>
                </div>
                <Button type="submit" className="w-full" disabled={lessonLoading}>
                  {lessonLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4" />
                      Generate Lesson Plan
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 md:p-6">
              {!lessonPlan ? (
                <div className="py-12 text-center text-sm text-muted-foreground">
                  Fill the topic details on the left to generate a structured 40-minute teacher lesson plan with timing phases, warm-up hooks, and differentiation strategies.
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-bold">{lessonPlan.title}</h2>
                    {lessonPlan.provider && (
                      <Badge variant="outline">
                        {lessonPlan.provider} · {lessonPlan.model}
                      </Badge>
                    )}
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-1">
                      Learning Objectives
                    </h3>
                    <ul className="list-disc pl-5 text-sm space-y-1">
                      {lessonPlan.objectives.map((o, idx) => (
                        <li key={idx}>{o}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-border bg-muted/30 p-3 text-sm">
                    <p className="font-semibold text-xs uppercase text-primary mb-1">
                      Warm-Up Hook
                    </p>
                    <p>{lessonPlan.hookActivity}</p>
                  </div>
                  <div className="space-y-2">
                    {lessonPlan.segments.map((seg, i) => (
                      <div key={i} className="rounded-xl border border-border p-3 space-y-1 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">{seg.phase}</span>
                          <Badge variant="secondary">{seg.minutes} min</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          <strong>Teacher:</strong> {seg.teacherActions}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          <strong>Students:</strong> {seg.studentActivity}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg border border-border p-3">
                      <p className="font-semibold mb-1">Homework / Follow-Up</p>
                      <p className="text-muted-foreground">{lessonPlan.homework}</p>
                    </div>
                    <div className="rounded-lg border border-border p-3">
                      <p className="font-semibold mb-1">Differentiation Tip</p>
                      <p className="text-muted-foreground">{lessonPlan.differentiationTip}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-[380px_minmax(0,1fr)] gap-4">
          {/* Left Column: Wizard + Recent Jobs */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Chapter Generation Wizard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleStartGeneration} className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label>Class</Label>
                      <select
                        value={classId}
                        onChange={(e) => {
                          setClassId(e.target.value);
                          setSubjectId("");
                          setChapterId("");
                        }}
                        className="w-full h-9 rounded-lg border border-input bg-background px-2 text-xs"
                      >
                        {classes.map((c) => (
                          <option key={c._id} value={c._id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <Label>Subject</Label>
                      <select
                        value={effectiveSubjectId}
                        onChange={(e) => {
                          setSubjectId(e.target.value);
                          setChapterId("");
                        }}
                        className="w-full h-9 rounded-lg border border-input bg-background px-2 text-xs"
                      >
                        {visibleSubjects.map((s) => (
                          <option key={s._id} value={s._id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label>Target Chapter (Optional existing or new)</Label>
                    <select
                      value={chapterId}
                      onChange={(e) => {
                        setChapterId(e.target.value);
                        const match = visibleChapters.find((c) => c._id === e.target.value);
                        if (match && !chapterTitle.trim()) {
                          setChapterTitle(match.title);
                        }
                      }}
                      className="w-full h-9 rounded-lg border border-input bg-background px-2 text-xs"
                    >
                      <option value="">+ Create New Chapter Draft</option>
                      {visibleChapters.map((ch) => (
                        <option key={ch._id} value={ch._id}>
                          {ch.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <Label>Chapter / Topic Title</Label>
                    <Input
                      value={chapterTitle}
                      onChange={(e) => setChapterTitle(e.target.value)}
                      placeholder="e.g. Light – Reflection and Refraction"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label>Board</Label>
                      <Input value={board} onChange={(e) => setBoard(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <Label>Language</Label>
                      <Input value={language} onChange={(e) => setLanguage(e.target.value)} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label>Difficulty</Label>
                      <select
                        value={difficulty}
                        onChange={(e) =>
                          setDifficulty(
                            e.target.value as "EASY" | "MEDIUM" | "HARD" | "MIXED"
                          )
                        }
                        className="w-full h-9 rounded-lg border border-input bg-background px-2 text-xs"
                      >
                        <option value="MIXED">Mixed</option>
                        <option value="EASY">Easy</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HARD">Hard</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <Label>Notes Length</Label>
                      <select
                        value={notesLength}
                        onChange={(e) =>
                          setNotesLength(
                            e.target.value as "SHORT" | "MEDIUM" | "DETAILED"
                          )
                        }
                        className="w-full h-9 rounded-lg border border-input bg-background px-2 text-xs"
                      >
                        <option value="SHORT">Short Summary</option>
                        <option value="MEDIUM">Standard</option>
                        <option value="DETAILED">Detailed NCERT</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    <div className="space-y-1">
                      <Label className="text-[11px]">MCQ</Label>
                      <Input
                        type="number"
                        min={0}
                        max={15}
                        value={mcqCount}
                        onChange={(e) => setMcqCount(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px]">T/F</Label>
                      <Input
                        type="number"
                        min={0}
                        max={8}
                        value={tfCount}
                        onChange={(e) => setTfCount(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px]">Multi</Label>
                      <Input
                        type="number"
                        min={0}
                        max={8}
                        value={multiSelectCount}
                        onChange={(e) => setMultiSelectCount(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px]">Test Qs</Label>
                      <Input
                        type="number"
                        min={1}
                        max={25}
                        value={testQuestionCount}
                        onChange={(e) => setTestQuestionCount(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 rounded-lg border border-border bg-muted/30 p-2.5 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeVideos}
                        onChange={(e) => setIncludeVideos(e.target.checked)}
                      />
                      <span>Attach curated YouTube video suggestions</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={generateDiagrams}
                        onChange={(e) => setGenerateDiagrams(e.target.checked)}
                      />
                      <span>Opt-in: Generate diagrams via Pollinations (free tier)</span>
                    </label>
                    <p className="text-[11px] text-muted-foreground">
                      AI Video generation is disabled by default; YouTube search + query fallback runs automatically.
                    </p>
                  </div>

                  <Button type="submit" className="w-full" disabled={submitting}>
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        Generate Background Draft
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Generation Jobs ({jobs.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 max-h-[340px] overflow-y-auto">
                {jobs.length === 0 ? (
                  <p className="text-xs text-muted-foreground text-center py-4">
                    No AI Content Studio jobs run yet.
                  </p>
                ) : (
                  jobs.map((job) => (
                    <div
                      key={job._id}
                      onClick={() => setActiveJobId(job._id)}
                      className={cn(
                        "rounded-lg border p-2.5 text-xs cursor-pointer transition space-y-1.5",
                        activeJobId === job._id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:bg-accent/40"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold truncate">
                          {job.input.chapterTitle}
                        </span>
                        <Badge
                          variant={
                            job.status === "DONE"
                              ? "success"
                              : job.status === "FAILED" || job.status === "CANCELLED"
                                ? "destructive"
                                : "warning"
                          }
                          className="text-[10px]"
                        >
                          {job.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>
                          {job.step} ({job.progress}%)
                        </span>
                        <span>
                          {job.publishedArtifacts?.noteId ? "Saved to LMS" : job.provider || ""}
                        </span>
                      </div>
                      {(job.status === "QUEUED" || job.status === "RUNNING") && (
                        <Progress value={job.progress} className="h-1" />
                      )}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Job Status + 5-Tab Inline Review & Publish */}
          <Card>
            <CardContent className="p-4 md:p-6 space-y-4">
              {!activeJob ? (
                <div className="py-16 text-center text-sm text-muted-foreground space-y-2">
                  <Wand2 className="h-8 w-8 text-primary/60 mx-auto" />
                  <p className="font-medium text-foreground">
                    Launch a Chapter Draft or Select a Job
                  </p>
                  <p className="text-xs max-w-md mx-auto">
                    Background jobs execute Outline → Notes HTML → Questions → Test Blueprint → YouTube Videos → Optional Diagrams, pausing cleanly for your review before saving.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base md:text-lg font-bold">
                          {activeJob.input.chapterTitle}
                        </h2>
                        <Badge
                          variant={
                            activeJob.status === "DONE"
                              ? "success"
                              : activeJob.status === "FAILED"
                                ? "destructive"
                                : "warning"
                          }
                        >
                          {activeJob.status} · {activeJob.step} ({activeJob.progress}%)
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {activeJob.provider
                          ? `Provider: ${activeJob.provider} (${activeJob.model || ""}) · Tokens: ${
                              activeJob.tokenUsage?.totalTokens || 0
                            }`
                          : "Queued in multi-provider free-tier router"}
                      </p>
                    </div>

                    {(activeJob.status === "QUEUED" || activeJob.status === "RUNNING") && (
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        onClick={() => void handleCancelJob(activeJob._id)}
                      >
                        <XCircle className="h-4 w-4" />
                        Cancel Job
                      </Button>
                    )}
                  </div>

                  {activeJob.status === "FAILED" && activeJob.error && (
                    <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Generation Failed</p>
                        <p>{activeJob.error}</p>
                      </div>
                    </div>
                  )}

                  {activeJob.publishedArtifacts?.chapterId && (
                    <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-2 font-medium text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        Saved &amp; marked reviewed! Visit Notes or Tests managers to release or fine-tune.
                      </span>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" asChild>
                          <Link href="/teacher/notes">Open Notes</Link>
                        </Button>
                        <Button size="sm" variant="outline" asChild>
                          <Link href="/teacher/tests">Open Tests</Link>
                        </Button>
                      </div>
                    </div>
                  )}

                  {activeJob.generatedPayload && (
                    <Tabs defaultValue="notes" className="space-y-4">
                      <TabsList className="w-full justify-start overflow-x-auto">
                        <TabsTrigger value="notes" className="gap-1.5">
                          <FileText className="h-3.5 w-3.5" />
                          Notes
                        </TabsTrigger>
                        <TabsTrigger value="questions" className="gap-1.5">
                          <HelpCircle className="h-3.5 w-3.5" />
                          Questions ({editQuestions.length})
                        </TabsTrigger>
                        <TabsTrigger value="test" className="gap-1.5">
                          <ClipboardCheck className="h-3.5 w-3.5" />
                          Test
                        </TabsTrigger>
                        <TabsTrigger value="videos" className="gap-1.5">
                          <VideoIcon className="h-3.5 w-3.5" />
                          Videos ({editVideos.length})
                        </TabsTrigger>
                        <TabsTrigger value="images" className="gap-1.5">
                          <ImageIcon className="h-3.5 w-3.5" />
                          Images ({activeJob.generatedPayload.images?.length || 0})
                        </TabsTrigger>
                      </TabsList>

                      {/* NOTES TAB */}
                      <TabsContent value="notes" className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <Label>Note Title</Label>
                            <Input
                              value={editNoteTitle}
                              onChange={(e) => setEditNoteTitle(e.target.value)}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label>Short Description</Label>
                            <Input
                              value={editNoteDesc}
                              onChange={(e) => setEditNoteDesc(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <Label>Editable Sanitized HTML</Label>
                            <Textarea
                              rows={14}
                              value={editNoteHtml}
                              onChange={(e) => setEditNoteHtml(e.target.value)}
                              className="font-mono text-xs"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label>Student Reader Preview</Label>
                            <div
                              className="h-[318px] overflow-y-auto rounded-lg border border-border bg-card p-3 lms-note-prose text-xs md:text-sm"
                              dangerouslySetInnerHTML={{ __html: editNoteHtml }}
                            />
                          </div>
                        </div>
                      </TabsContent>

                      {/* QUESTIONS TAB */}
                      <TabsContent value="questions" className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                        {editQuestions.map((q, qIdx) => (
                          <div
                            key={qIdx}
                            className="rounded-xl border border-border p-3 space-y-2 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5">
                                <Badge variant="outline">Q{qIdx + 1}</Badge>
                                <Badge variant="secondary">{q.type}</Badge>
                                <Badge variant="outline">{q.difficulty}</Badge>
                              </div>
                              <Button
                                type="button"
                                size="icon"
                                variant="ghost"
                                className="h-7 w-7 text-destructive"
                                onClick={() =>
                                  setEditQuestions((prev) =>
                                    prev.filter((_, idx) => idx !== qIdx)
                                  )
                                }
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                            <Textarea
                              rows={2}
                              value={q.questionText}
                              onChange={(e) =>
                                setEditQuestions((prev) =>
                                  prev.map((item, idx) =>
                                    idx === qIdx
                                      ? { ...item, questionText: e.target.value }
                                      : item
                                  )
                                )
                              }
                            />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                              {q.options.map((opt) => (
                                <div
                                  key={opt.id}
                                  className={cn(
                                    "rounded-md border px-2 py-1.5",
                                    q.correctAnswers.includes(opt.id)
                                      ? "border-emerald-500/50 bg-emerald-500/10 font-medium"
                                      : "border-border"
                                  )}
                                >
                                  <span className="uppercase font-bold mr-1.5">
                                    {opt.id}.
                                  </span>
                                  {opt.text}
                                </div>
                              ))}
                            </div>
                            <Input
                              value={q.explanation}
                              onChange={(e) =>
                                setEditQuestions((prev) =>
                                  prev.map((item, idx) =>
                                    idx === qIdx
                                      ? { ...item, explanation: e.target.value }
                                      : item
                                  )
                                )
                              }
                              placeholder="Solution explanation"
                            />
                          </div>
                        ))}
                      </TabsContent>

                      {/* TEST TAB */}
                      <TabsContent value="test" className="space-y-3">
                        <div className="space-y-1">
                          <Label>Draft Assessment Title</Label>
                          <Input
                            value={editTestTitle}
                            onChange={(e) => setEditTestTitle(e.target.value)}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <Label>Duration (minutes)</Label>
                            <Input
                              type="number"
                              value={editTestDuration}
                              onChange={(e) => setEditTestDuration(e.target.value)}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label>Passing Percentage (%)</Label>
                            <Input
                              type="number"
                              value={editTestPassingPct}
                              onChange={(e) => setEditTestPassingPct(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <Label>Description</Label>
                          <Textarea
                            rows={2}
                            value={editTestDesc}
                            onChange={(e) => setEditTestDesc(e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label>Instructions</Label>
                          <Textarea
                            rows={3}
                            value={editTestInstructions}
                            onChange={(e) => setEditTestInstructions(e.target.value)}
                          />
                        </div>
                      </TabsContent>

                      {/* VIDEOS TAB */}
                      <TabsContent value="videos" className="space-y-3">
                        {editVideos.length === 0 ? (
                          <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-2 text-xs">
                            <p className="font-semibold">
                              No direct YouTube Data API results cached (key missing or quota paused)
                            </p>
                            <p className="text-muted-foreground">
                              Recommended manual YouTube search queries generated for this chapter:
                            </p>
                            <ul className="list-disc pl-5 space-y-1">
                              {(activeJob.generatedPayload.suggestedVideoQueries || []).map(
                                (qStr, idx) => (
                                  <li key={idx}>{qStr}</li>
                                )
                              )}
                            </ul>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {editVideos.map((v, i) => (
                              <div
                                key={v.youtubeVideoId}
                                className="rounded-xl border border-border p-3 space-y-2 text-xs"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <span className="font-semibold line-clamp-2">
                                    {v.title}
                                  </span>
                                  <Button
                                    type="button"
                                    size="icon"
                                    variant="ghost"
                                    className="h-6 w-6 text-destructive shrink-0"
                                    onClick={() =>
                                      setEditVideos((prev) =>
                                        prev.filter((_, idx) => idx !== i)
                                      )
                                    }
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </Button>
                                </div>
                                <p className="text-[11px] text-muted-foreground">
                                  YouTube ID: <code>{v.youtubeVideoId}</code>
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </TabsContent>

                      {/* IMAGES TAB */}
                      <TabsContent value="images" className="space-y-3">
                        {!activeJob.generatedPayload.images?.length ? (
                          <p className="text-xs text-muted-foreground py-6 text-center">
                            No diagrams generated (enable the opt-in Pollinations diagram checkbox when launching a job).
                          </p>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {activeJob.generatedPayload.images.map((img, i) => (
                              <div
                                key={i}
                                className="rounded-xl border border-border overflow-hidden text-xs"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={img.url}
                                  alt={img.label}
                                  className="h-44 w-full object-cover"
                                />
                                <div className="p-2.5 space-y-1">
                                  <p className="font-semibold">{img.label}</p>
                                  <p className="text-[11px] text-muted-foreground line-clamp-2">
                                    {img.prompt}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </TabsContent>
                    </Tabs>
                  )}

                  {activeJob.status === "DONE" && (
                    <div className="border-t border-border pt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1.5 text-xs">
                        {Boolean(activeJob.input.chapterId) && (
                          <label className="flex items-center gap-2 cursor-pointer font-medium">
                            <input
                              type="checkbox"
                              checked={overwriteExisting}
                              onChange={(e) => setOverwriteExisting(e.target.checked)}
                            />
                            <span>
                              Confirm replace / append to existing chapter content
                            </span>
                          </label>
                        )}
                        <label className="flex items-center gap-2 cursor-pointer text-muted-foreground">
                          <input
                            type="checkbox"
                            checked={publishImmediately}
                            onChange={(e) => setPublishImmediately(e.target.checked)}
                          />
                          <span>
                            Publish live immediately (leave unchecked to save safely as Drafts)
                          </span>
                        </label>
                      </div>

                      <Button
                        type="button"
                        disabled={publishing}
                        onClick={() => void handlePublishJob()}
                      >
                        {publishing ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            {publishImmediately
                              ? "Approve & Publish Live"
                              : "Approve & Save Drafts"}
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
