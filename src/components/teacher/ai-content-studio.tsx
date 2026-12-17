"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Loader2,
  Play,
  Plus,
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
  status?: string;
}

export interface StudioSubjectOption {
  _id: string;
  name: string;
  classId: string;
  status?: string;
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

interface WebSourceRef {
  title: string;
  url: string;
  snippet: string;
  provider: string;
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
    webSources?: WebSourceRef[];
  };
  publishedArtifacts?: {
    chapterId?: string;
    noteId?: string;
    testId?: string;
  };
}

interface DiscoveredChapterItem {
  order: number;
  title: string;
  description: string;
  keyTopics: string[];
  alreadyExists: boolean;
  existingChapterId?: string;
  noteCount: number;
  videoCount: number;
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

const BOARD_PRESETS = [
  "CBSE / NCERT",
  "NCERT Official",
  "JCERT (Jharkhand)",
  "ICSE / CISCE",
  "Bihar Board (BSEB)",
  "UP Board (UPMSP)",
  "Maharashtra SSC / HSC",
  "RBSE (Rajasthan)",
  "State Board",
];

export function AiContentStudio({
  classes,
  subjects,
  chapters,
  organizationName = "Workspace",
  organizationSlug = "",
  initialJobs,
  initialQuota,
  initialClassId = "",
  initialSubjectId = "",
  initialChapterId = "",
  initialBoard = "",
  initialMode = "BATCH_SYLLABUS",
}: {
  classes: StudioClassOption[];
  subjects: StudioSubjectOption[];
  chapters: StudioChapterOption[];
  organizationName?: string;
  organizationSlug?: string;
  initialJobs: StudioJobItem[];
  initialQuota: AiQuotaSnapshot;
  initialClassId?: string;
  initialSubjectId?: string;
  initialChapterId?: string;
  initialBoard?: string;
  initialMode?: "BATCH_SYLLABUS" | "CONTENT_STUDIO" | "LESSON_PLANNER";
}) {
  const [classList, setClassList] = useState<StudioClassOption[]>(classes);
  const [subjectList, setSubjectList] = useState<StudioSubjectOption[]>(subjects);
  const [chapterList, setChapterList] = useState<StudioChapterOption[]>(chapters);
  const [showQuickSetup, setShowQuickSetup] = useState(classes.length === 0);
  const [resettingCooldowns, setResettingCooldowns] = useState(false);
  const [bootstrapping, setBootstrapping] = useState(false);
  const [showAddClass, setShowAddClass] = useState(false);
  const [newClassName, setNewClassName] = useState("");
  const [creatingClass, setCreatingClass] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState("");
  const [creatingSubject, setCreatingSubject] = useState(false);

  const [jobs, setJobs] = useState<StudioJobItem[]>(initialJobs);
  const [quota, setQuota] = useState<AiQuotaSnapshot>(initialQuota);
  const [activeJobId, setActiveJobId] = useState<string>(initialJobs[0]?._id || "");

  const [studioMode, setStudioMode] = useState<
    "BATCH_SYLLABUS" | "CONTENT_STUDIO" | "LESSON_PLANNER"
  >(initialMode);

  // Shared context inputs
  const [classId, setClassId] = useState(initialClassId || classes[0]?._id || "");
  const [subjectId, setSubjectId] = useState(initialSubjectId);
  const [chapterId, setChapterId] = useState(initialChapterId);
  const matchedInitialChapter = chapters.find((c) => c._id === initialChapterId);
  const [chapterTitle, setChapterTitle] = useState(
    matchedInitialChapter?.title || ""
  );
  const [board, setBoard] = useState(initialBoard || "CBSE / NCERT");
  const [language, setLanguage] = useState("English");
  const [difficulty, setDifficulty] = useState<"EASY" | "MEDIUM" | "HARD" | "MIXED">("MIXED");
  const [notesLength, setNotesLength] = useState<"SHORT" | "MEDIUM" | "DETAILED">("MEDIUM");
  const [mcqCount, setMcqCount] = useState("6");
  const [tfCount, setTfCount] = useState("2");
  const [multiSelectCount, setMultiSelectCount] = useState("2");
  const [testQuestionCount, setTestQuestionCount] = useState("10");
  const [includeVideos, setIncludeVideos] = useState(true);
  const [generateDiagrams, setGenerateDiagrams] = useState(false);
  const [generationMode, setGenerationMode] = useState<"AI_1GO" | "WEB_FREE">("AI_1GO");
  const [useAiSyllabusRefresh, setUseAiSyllabusRefresh] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Auto-Syllabus Discovery Batch state
  const [discovering, setDiscovering] = useState(false);
  const [discoveredChapters, setDiscoveredChapters] = useState<DiscoveredChapterItem[]>([]);
  const [discoveredSummary, setDiscoveredSummary] = useState("");
  const [discoveredSources, setDiscoveredSources] = useState<WebSourceRef[]>([]);
  const [selectedOrders, setSelectedOrders] = useState<number[]>([]);
  const [batchQueueing, setBatchQueueing] = useState(false);
  const [batchPublishing, setBatchPublishing] = useState(false);
  const [batchOverwrite, setBatchOverwrite] = useState(false);
  const [batchPublishLive, setBatchPublishLive] = useState(false);

  // Editable single-job preview payload state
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
  const [lessonDuration, setLessonDuration] = useState("40");
  const [teachingStyle, setTeachingStyle] = useState<
    "INTERACTIVE" | "LECTURE" | "LAB_ACTIVITY"
  >("INTERACTIVE");
  const [lessonTopic, setLessonTopic] = useState("");
  const [lessonLoading, setLessonLoading] = useState(false);
  const [lessonPlan, setLessonPlan] = useState<LessonPlanResult | null>(null);

  const effectiveClassId =
    classId && classList.some((c) => c._id === classId)
      ? classId
      : classList[0]?._id || "";

  const visibleSubjects = useMemo(
    () =>
      effectiveClassId
        ? subjectList.filter((s) => s.classId === effectiveClassId)
        : subjectList,
    [effectiveClassId, subjectList]
  );
  const effectiveSubjectId =
    subjectId && visibleSubjects.some((s) => s._id === subjectId)
      ? subjectId
      : visibleSubjects[0]?._id || "";

  const visibleChapters = useMemo(
    () => chapterList.filter((c) => c.subjectId === effectiveSubjectId),
    [chapterList, effectiveSubjectId]
  );

  const activeJob = useMemo(
    () => jobs.find((j) => j._id === activeJobId) || null,
    [jobs, activeJobId]
  );

  const hasRunningJobs = useMemo(
    () => jobs.some((j) => j.status === "QUEUED" || j.status === "RUNNING"),
    [jobs]
  );

  const readyUnpublishedJobs = useMemo(
    () =>
      jobs.filter(
        (j) => j.status === "DONE" && !j.publishedArtifacts?.noteId
      ),
    [jobs]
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

  useEffect(() => {
    if (!activeJob?.generatedPayload) return;
    const t = setTimeout(() => {
      loadJobIntoEditor(activeJob);
    }, 0);
    return () => clearTimeout(t);
  }, [activeJobId, activeJob?.status]); // eslint-disable-line react-hooks/exhaustive-deps

  // Live background refresh whenever any job (single or batch) is active
  useEffect(() => {
    if (!hasRunningJobs) return;
    const interval = setInterval(() => {
      void refreshJobsAndQuota();
    }, 3000);
    return () => clearInterval(interval);
  }, [hasRunningJobs]);

  async function handleResetCooldowns() {
    setResettingCooldowns(true);
    try {
      const res = await fetch("/api/ai/providers/reset", { method: "POST" });
      const payload = await res.json();
      if (res.ok && payload.success && payload.data) {
        setQuota(payload.data);
        toast.success(payload.message || "AI provider cooldowns cleared!");
      } else {
        toast.error(payload.message || "Could not reset provider cooldowns");
      }
    } finally {
      setResettingCooldowns(false);
    }
  }

  async function refreshJobsAndQuota() {
    try {
      const res = await fetch("/api/ai/content-jobs");
      const payload = await res.json();
      if (res.ok && payload.success && payload.data) {
        setJobs(payload.data.jobs || []);
        if (payload.data.quota) setQuota(payload.data.quota);
      }
    } catch {
      // Ignore transient poll errors
    }
  }

  async function refreshAcademicCatalog() {
    try {
      const [clsRes, subRes, chRes] = await Promise.all([
        fetch("/api/classes?limit=100"),
        fetch("/api/subjects?limit=300"),
        fetch("/api/chapters?limit=1500"),
      ]);
      const [clsJson, subJson, chJson] = await Promise.all([
        clsRes.json(),
        subRes.json(),
        chRes.json(),
      ]);
      if (clsRes.ok && clsJson.success && Array.isArray(clsJson.data)) {
        setClassList(
          clsJson.data.map((c: { _id: string; name: string; status?: string }) => ({
            _id: c._id,
            name: c.name,
            status: c.status,
          }))
        );
      }
      if (subRes.ok && subJson.success && Array.isArray(subJson.data)) {
        setSubjectList(
          subJson.data.map(
            (s: {
              _id: string;
              name: string;
              classId: string | { _id?: string };
              status?: string;
            }) => ({
              _id: s._id,
              name: s.name,
              classId:
                typeof s.classId === "string"
                  ? s.classId
                  : s.classId?._id || "",
              status: s.status,
            })
          )
        );
      }
      if (chRes.ok && chJson.success && Array.isArray(chJson.data)) {
        setChapterList(
          chJson.data.map(
            (ch: {
              _id: string;
              title: string;
              subjectId: string | { _id?: string };
            }) => ({
              _id: ch._id,
              title: ch.title,
              subjectId:
                typeof ch.subjectId === "string"
                  ? ch.subjectId
                  : ch.subjectId?._id || "",
            })
          )
        );
      }
    } catch {
      // Ignore background catalog refresh errors
    }
  }

  async function handleBootstrapCurriculum(
    bundle: "ALL_1_12" | "FOUNDATION_6_10" | "BOARD_9_12" | "SINGLE_CLASS",
    targetClassId?: string
  ) {
    setBootstrapping(true);
    try {
      const res = await fetch("/api/ai/bootstrap-curriculum", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bundle,
          classId: targetClassId || undefined,
          board,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not setup standard classes and subjects");
        return;
      }
      if (Array.isArray(payload.data?.classes)) {
        setClassList(payload.data.classes);
      }
      if (Array.isArray(payload.data?.subjects)) {
        setSubjectList(payload.data.subjects);
      }
      if (payload.data?.selectedClassId) {
        setClassId(payload.data.selectedClassId);
        setSubjectId("");
        setChapterId("");
      }
      setShowQuickSetup(false);
      toast.success(payload.message || "Classes and subjects are ready!");
    } finally {
      setBootstrapping(false);
    }
  }

  async function handleQuickCreateClass() {
    const trimmed = newClassName.trim();
    if (trimmed.length < 2) {
      toast.error("Enter a class name (at least 2 characters)");
      return;
    }
    setCreatingClass(true);
    try {
      const res = await fetch("/api/classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmed,
          description: `${board} curriculum workspace for ${trimmed}`,
          status: "ACTIVE",
          order: classList.length + 1,
          aiTutorEnabled: true,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not create class");
        return;
      }
      const created = payload.data as { _id: string; name: string; status?: string };
      setClassList((prev) => [
        ...prev,
        { _id: created._id, name: created.name, status: created.status || "ACTIVE" },
      ]);
      setClassId(created._id);
      setSubjectId("");
      setChapterId("");
      setNewClassName("");
      setShowAddClass(false);
      setShowQuickSetup(false);
      toast.success(`Class "${created.name}" added! Now add a subject or click Auto-Add Core Subjects.`);
    } finally {
      setCreatingClass(false);
    }
  }

  async function handleQuickCreateSubject() {
    const trimmed = newSubjectName.trim();
    if (!effectiveClassId) {
      toast.error("Create or select a Class first");
      return;
    }
    if (trimmed.length < 2) {
      toast.error("Enter a subject name (at least 2 characters)");
      return;
    }
    setCreatingSubject(true);
    try {
      const res = await fetch("/api/subjects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmed,
          classId: effectiveClassId,
          description: `${trimmed} (${board}) syllabus and study materials.`,
          status: "ACTIVE",
          order: visibleSubjects.length + 1,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not create subject");
        return;
      }
      const created = payload.data as {
        _id: string;
        name: string;
        classId?: string;
        status?: string;
      };
      setSubjectList((prev) => [
        ...prev,
        {
          _id: created._id,
          name: created.name,
          classId: effectiveClassId,
          status: created.status || "ACTIVE",
        },
      ]);
      setSubjectId(created._id);
      setChapterId("");
      setNewSubjectName("");
      setShowAddSubject(false);
      toast.success(`Subject "${created.name}" created and selected!`);
    } finally {
      setCreatingSubject(false);
    }
  }

  async function handleDiscoverSyllabus() {
    if (!effectiveClassId || !effectiveSubjectId) {
      toast.error("Create or select a Class and Subject first");
      return;
    }
    setDiscovering(true);
    try {
      const res = await fetch("/api/ai/syllabus-discover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classId: effectiveClassId,
          subjectId: effectiveSubjectId,
          board,
          language,
          maxChapters: 18,
          useAiRefresh: useAiSyllabusRefresh,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not discover syllabus chapters");
        return;
      }

      const list = (payload.data?.chapters || []) as DiscoveredChapterItem[];
      setDiscoveredChapters(list);
      setDiscoveredSummary(payload.data?.subjectSummary || "");
      setDiscoveredSources(payload.data?.webSources || []);
      // Auto-preselect first up to 5 missing chapters for effortless batch launch
      const missingOrders = list
        .filter((c) => !c.alreadyExists || (c.noteCount === 0 && c.videoCount === 0))
        .slice(0, 5)
        .map((c) => c.order);
      setSelectedOrders(missingOrders);
      toast.success(
        `Fetched ${list.length} official ${board} chapters (${missingOrders.length} pre-selected)`
      );
      void refreshJobsAndQuota();
    } finally {
      setDiscovering(false);
    }
  }

  function toggleOrderSelection(orderNum: number) {
    setSelectedOrders((prev) => {
      if (prev.includes(orderNum)) {
        return prev.filter((o) => o !== orderNum);
      }
      if (prev.length >= 10) {
        toast.error("Maximum 10 chapters can be queued per batch run");
        return prev;
      }
      return [...prev, orderNum];
    });
  }

  async function handleBatchQueueSelected() {
    const selected = discoveredChapters.filter((c) =>
      selectedOrders.includes(c.order)
    );
    if (selected.length === 0) {
      toast.error("Select at least one chapter to generate");
      return;
    }

    setBatchQueueing(true);
    try {
      const res = await fetch("/api/ai/content-jobs/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classId: effectiveClassId,
          subjectId: effectiveSubjectId,
          board,
          language,
          difficulty,
          notesLength,
          mcqCount: Number(mcqCount),
          tfCount: Number(tfCount),
          multiSelectCount: Number(multiSelectCount),
          testQuestionCount: Number(testQuestionCount),
          includeVideos,
          generateDiagrams,
          autoCreateMissingChapters: true,
          generationMode,
          chapters: selected.map((c) => ({
            title: c.title,
            description: c.description,
            existingChapterId: c.existingChapterId || undefined,
            order: c.order,
          })),
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not queue chapter batch");
        return;
      }
      toast.success(
        payload.message || "Batch queued! Progress updates live below."
      );
      await refreshJobsAndQuota();
      if (payload.data?.jobs?.[0]?._id) {
        setActiveJobId(payload.data.jobs[0]._id);
      }
    } finally {
      setBatchQueueing(false);
    }
  }

  async function handleBatchSaveAllReady() {
    if (readyUnpublishedJobs.length === 0) return;
    setBatchPublishing(true);
    try {
      const res = await fetch("/api/ai/content-jobs/batch-publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobIds: readyUnpublishedJobs.slice(0, 15).map((j) => j._id),
          overwriteExisting: batchOverwrite,
          publishImmediately: batchPublishLive,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Batch publish failed");
        return;
      }
      const savedCount = payload.data?.published?.length || 0;
      const skippedCount = payload.data?.skipped?.length || 0;
      if (skippedCount > 0 && savedCount === 0) {
        toast.error(payload.data?.skipped?.[0]?.reason || "Could not save drafts");
      } else {
        toast.success(payload.message);
      }
      await Promise.all([refreshJobsAndQuota(), refreshAcademicCatalog()]);
    } finally {
      setBatchPublishing(false);
    }
  }

  async function handleStartGeneration(e: React.FormEvent) {
    e.preventDefault();
    const resolvedTitle =
      chapterTitle.trim() ||
      visibleChapters.find((c) => c._id === chapterId)?.title ||
      "";
    if (!effectiveClassId || !effectiveSubjectId || resolvedTitle.length < 2) {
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
          classId: effectiveClassId,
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
          generationMode,
          idempotencyKey: idemKey,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not start AI Content job");
        return;
      }
      const created = payload.data as StudioJobItem;
      toast.success("Job queued cleanly! Researching web & YouTube in background...");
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

  async function handleRetryJob(jobId: string) {
    const res = await fetch(`/api/ai/content-jobs/${jobId}/retry`, {
      method: "POST",
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success("AI job re-queued!");
      void refreshJobsAndQuota();
    } else {
      toast.error(payload.message || "Could not re-queue job");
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
      void Promise.all([refreshJobsAndQuota(), refreshAcademicCatalog()]);
    } finally {
      setPublishing(false);
    }
  }

  async function handleGenerateLessonPlan(e: React.FormEvent) {
    e.preventDefault();
    if (!effectiveClassId || !effectiveSubjectId || lessonTopic.trim().length < 2) {
      toast.error("Select Class, Subject, and Topic");
      return;
    }
    setLessonLoading(true);
    try {
      const res = await fetch("/api/ai/lesson-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classId: effectiveClassId,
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
      {/* Header Banner + Mode Switcher + Quota & Review Warning */}
      <div className="rounded-xl md:rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/10 via-accent/35 to-card p-3.5 md:p-5 space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Globe className="h-3.5 w-3.5 text-primary" />
                Web-Researched Automated Curriculum Engine
              </Badge>
              <Badge variant="outline" className="text-[11px]">
                CBSE · NCERT · JCERT · ICSE · State Boards
              </Badge>
              <Badge variant="outline" className="gap-1 text-[11px]">
                <Building2 className="h-3 w-3 text-primary" />
                {organizationName}
                {organizationSlug ? ` (${organizationSlug})` : ""} · {classList.length} Classes ·{" "}
                {subjectList.length} Subjects · {chapterList.length} Chapters
              </Badge>
            </div>
            <h1 className="text-lg md:text-2xl font-bold tracking-tight">
              <Wand2 className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-fuchsia-500" aria-hidden="true" />
              AI Content Studio &amp; Auto-Syllabus Setup
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground">
              Fetch official chapters from the internet, generate web-grounded notes &amp; questions, attach real YouTube lectures, and save reviewed drafts with zero manual effort.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <Button
              type="button"
              size="sm"
              variant={showQuickSetup ? "secondary" : "outline"}
              onClick={() => setShowQuickSetup((v) => !v)}
            >
              <GraduationCap className="h-4 w-4" />
              {classList.length === 0 ? "Setup Classes (Required)" : "Setup Classes / Subjects"}
            </Button>
            <Button
              type="button"
              size="sm"
              variant={studioMode === "BATCH_SYLLABUS" ? "default" : "outline"}
              onClick={() => setStudioMode("BATCH_SYLLABUS")}
            >
              <Layers className="h-4 w-4" />
              Auto-Syllabus Batch
            </Button>
            <Button
              type="button"
              size="sm"
              variant={studioMode === "CONTENT_STUDIO" ? "default" : "outline"}
              onClick={() => setStudioMode("CONTENT_STUDIO")}
            >
              <Sparkles className="h-4 w-4" />
              Single Chapter &amp; Preview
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

        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="flex items-center gap-2 font-medium text-amber-900 dark:text-amber-200">
            <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0" />
            All AI-generated drafts are tagged <code className="px-1 rounded bg-background/60">aiGenerated=true</code> and remain unpublished drafts until approved.
          </span>
          <span className="text-muted-foreground">
            Daily Quota: <strong>{quota.totalRequests}/{quota.requestLimit}</strong> req ·{" "}
            <strong>{quota.totalTokens.toLocaleString()}</strong> tokens
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          {quota.providers.every((p) => !p.configured) && (
            <Badge variant="success">
              Zero-Key Web Mode Active (Wikipedia + YouTube + Pollinations)
            </Badge>
          )}
          {quota.providers.map((p) => (
            <Badge
              key={p.provider}
              title={
                p.lastError ||
                (p.openUntil ? `Circuit open until ${p.openUntil}` : undefined)
              }
              variant={
                !p.configured
                  ? "outline"
                  : p.circuitState === "OPEN"
                    ? "destructive"
                    : "success"
              }
            >
              {p.provider.toUpperCase()}:{" "}
              {!p.configured
                ? "Add Key (Optional)"
                : p.circuitState === "OPEN"
                  ? "Cooldown"
                  : "Ready"}
            </Badge>
          ))}
          {quota.providers.some((p) => p.circuitState === "OPEN") && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-6 px-2 text-[11px]"
              disabled={resettingCooldowns}
              onClick={() => void handleResetCooldowns()}
            >
              {resettingCooldowns ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                "Reset Cooldowns"
              )}
            </Button>
          )}
          <Badge variant="outline">YouTube: Keyless oEmbed + API v3</Badge>
          <Badge variant="outline">Web Research: Wikipedia + DDG + OpenLibrary</Badge>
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

      {/* ===================================================================== */}
      {/* QUICK ACADEMIC SETUP WIZARD (for new/empty orgs or 1-click boost)     */}
      {/* ===================================================================== */}
      {(showQuickSetup || classList.length === 0) && (
        <Card className="border-primary/35 bg-primary/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-primary" />
                {classList.length === 0
                  ? `No Classes Found in "${organizationName}" — Setup Your Curriculum in 1 Click`
                  : `Quick Add Classes & Core Board Subjects (${organizationName})`}
              </span>
              {classList.length > 0 && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-7 text-xs"
                  onClick={() => setShowQuickSetup(false)}
                >
                  Close
                </Button>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <p className="text-muted-foreground">
              Choose a starter preset to automatically create classes and standard NCERT/CBSE/JCERT core subjects inside{" "}
              <strong>{organizationName}</strong>, or add your own custom class below.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                disabled={bootstrapping}
                onClick={() => void handleBootstrapCurriculum("BOARD_9_12")}
              >
                {bootstrapping ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                Setup Classes 9–12 + Core Subjects
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={bootstrapping}
                onClick={() => void handleBootstrapCurriculum("FOUNDATION_6_10")}
              >
                Setup Classes 6–10 + Core Subjects
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={bootstrapping}
                onClick={() => void handleBootstrapCurriculum("ALL_1_12")}
              >
                Setup All Classes 1–12 Full School
              </Button>
            </div>

            <div className="pt-2 border-t border-border/60 flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
              <Input
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                placeholder="Or type a custom class name (e.g. Class 10, JEE Batch, Grade 8)..."
                className="h-9 max-w-md"
              />
              <Button
                type="button"
                size="sm"
                variant="secondary"
                disabled={creatingClass || newClassName.trim().length < 2}
                onClick={() => void handleQuickCreateClass()}
              >
                {creatingClass ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
                Add Custom Class
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ===================================================================== */}
      {/* INLINE QUICK-ADD CLASS / SUBJECT BAR (accessible from any dropdown)   */}
      {/* ===================================================================== */}
      {(showAddClass || showAddSubject) && (
        <Card className="border-border bg-muted/30">
          <CardContent className="p-3 flex flex-col md:flex-row flex-wrap gap-3 items-stretch md:items-center text-xs">
            {showAddClass && (
              <div className="flex flex-wrap items-center gap-2">
                <Label className="shrink-0">New Class:</Label>
                <Input
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  placeholder="e.g. Class 10"
                  className="h-8 w-44"
                />
                <Button
                  type="button"
                  size="sm"
                  className="h-8"
                  disabled={creatingClass || newClassName.trim().length < 2}
                  onClick={() => void handleQuickCreateClass()}
                >
                  {creatingClass ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Create"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-8"
                  onClick={() => setShowAddClass(false)}
                >
                  Cancel
                </Button>
              </div>
            )}

            {showAddSubject && (
              <div className="flex flex-wrap items-center gap-2">
                <Label className="shrink-0">
                  New Subject in{" "}
                  <strong>
                    {classList.find((c) => c._id === effectiveClassId)?.name || "Class"}
                  </strong>
                  :
                </Label>
                <Input
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                  placeholder="e.g. Science, Mathematics"
                  className="h-8 w-48"
                />
                <Button
                  type="button"
                  size="sm"
                  className="h-8"
                  disabled={creatingSubject || !effectiveClassId || newSubjectName.trim().length < 2}
                  onClick={() => void handleQuickCreateSubject()}
                >
                  {creatingSubject ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Create"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-8"
                  disabled={bootstrapping || !effectiveClassId}
                  onClick={() => void handleBootstrapCurriculum("SINGLE_CLASS", effectiveClassId)}
                >
                  Auto-Add Core Subjects
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-8"
                  onClick={() => setShowAddSubject(false)}
                >
                  Cancel
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ===================================================================== */}
      {/* MODE 1: AUTO-SYLLABUS BATCH SETUP (1-Click Internet Syllabus Import) */}
      {/* ===================================================================== */}
      {studioMode === "BATCH_SYLLABUS" && (
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary" />
                Step 1 — Fetch Official Board Syllabus Chapters Automatically
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
                <div className="space-y-1">
                  <Label>Education Board</Label>
                  <select
                    value={BOARD_PRESETS.includes(board) ? board : "CUSTOM"}
                    onChange={(e) => {
                      if (e.target.value !== "CUSTOM") setBoard(e.target.value);
                    }}
                    className="w-full h-9 rounded-lg border border-input bg-background px-2 text-xs md:text-sm"
                  >
                    {BOARD_PRESETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <Label>Class</Label>
                    <button
                      type="button"
                      onClick={() => setShowAddClass((v) => !v)}
                      className="text-[11px] font-medium text-primary hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <Plus className="h-3 w-3" /> New
                    </button>
                  </div>
                  <select
                    value={effectiveClassId}
                    onChange={(e) => {
                      setClassId(e.target.value);
                      setSubjectId("");
                      setDiscoveredChapters([]);
                    }}
                    className="w-full h-9 rounded-lg border border-input bg-background px-2 text-xs md:text-sm"
                  >
                    {classList.length === 0 ? (
                      <option value="">-- No classes yet (click Setup above) --</option>
                    ) : (
                      classList.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name}
                          {c.status && c.status !== "ACTIVE" ? ` (${c.status})` : ""}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <Label>Subject</Label>
                    <button
                      type="button"
                      disabled={!effectiveClassId}
                      onClick={() => setShowAddSubject((v) => !v)}
                      className="text-[11px] font-medium text-primary hover:underline inline-flex items-center gap-0.5 disabled:opacity-40 cursor-pointer"
                    >
                      <Plus className="h-3 w-3" /> New
                    </button>
                  </div>
                  <select
                    value={effectiveSubjectId}
                    onChange={(e) => {
                      setSubjectId(e.target.value);
                      setDiscoveredChapters([]);
                    }}
                    className="w-full h-9 rounded-lg border border-input bg-background px-2 text-xs md:text-sm"
                  >
                    {visibleSubjects.length === 0 ? (
                      <option value="">-- No subjects in this class --</option>
                    ) : (
                      visibleSubjects.map((s) => (
                        <option key={s._id} value={s._id}>
                          {s.name}
                          {s.status && s.status !== "ACTIVE" ? ` (${s.status})` : ""}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div className="space-y-1">
                  <Label>Medium / Language</Label>
                  <Input
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    placeholder="English / Hindi"
                  />
                </div>

                <Button
                  type="button"
                  disabled={discovering || !effectiveClassId || !effectiveSubjectId}
                  onClick={() => void handleDiscoverSyllabus()}
                >
                  {discovering ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Globe className="h-4 w-4" />
                      Fetch Official Syllabus
                    </>
                  )}
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                <span>
                  Quota Saver: Core subjects &amp; web research use <strong>0 AI calls</strong> automatically. Check below only for rare regional state-board subjects.
                </span>
                <label className="inline-flex items-center gap-1.5 cursor-pointer text-foreground">
                  <input
                    type="checkbox"
                    checked={useAiSyllabusRefresh}
                    onChange={(e) => setUseAiSyllabusRefresh(e.target.checked)}
                  />
                  <span>Deep AI Syllabus Lookup (1 cached API call)</span>
                </label>
              </div>

              {effectiveClassId && visibleSubjects.length === 0 && (
                <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span>
                    Selected class has <strong>0 subjects</strong>. Add core board subjects in 1 click or create one manually.
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      className="h-7 text-xs"
                      disabled={bootstrapping}
                      onClick={() => void handleBootstrapCurriculum("SINGLE_CLASS", effectiveClassId)}
                    >
                      <Sparkles className="h-3 w-3" />
                      Auto-Add Core Subjects
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="h-7 text-xs"
                      onClick={() => setShowAddSubject(true)}
                    >
                      <Plus className="h-3 w-3" />
                      Add Subject
                    </Button>
                  </div>
                </div>
              )}

              {discoveredChapters.length > 0 && (
                <div className="space-y-3 border-t border-border pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">
                        Step 2 — Select Chapters to Auto-Generate ({selectedOrders.length} selected, max 10)
                      </p>
                      {discoveredSummary && (
                        <p className="text-xs text-muted-foreground">{discoveredSummary}</p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setSelectedOrders(
                            discoveredChapters
                              .filter((c) => !c.alreadyExists)
                              .slice(0, 10)
                              .map((c) => c.order)
                          )
                        }
                      >
                        Select Missing Chapters
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setSelectedOrders(
                            discoveredChapters.slice(0, 10).map((c) => c.order)
                          )
                        }
                      >
                        Select First 10
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => setSelectedOrders([])}
                      >
                        Clear
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                    {discoveredChapters.map((ch) => {
                      const picked = selectedOrders.includes(ch.order);
                      return (
                        <div
                          key={`${ch.order}-${ch.title}`}
                          onClick={() => toggleOrderSelection(ch.order)}
                          className={cn(
                            "rounded-xl border p-3 text-xs cursor-pointer transition space-y-1.5",
                            picked
                              ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                              : "border-border hover:border-primary/40"
                          )}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2 font-semibold">
                              <input
                                type="checkbox"
                                checked={picked}
                                onChange={() => {}}
                                className="rounded border-input"
                              />
                              <span>
                                Ch {ch.order}: {ch.title}
                              </span>
                            </div>
                            <Badge
                              variant={ch.alreadyExists ? "secondary" : "success"}
                              className="text-[10px] shrink-0"
                            >
                              {ch.alreadyExists
                                ? `In LMS (${ch.noteCount}N/${ch.videoCount}V)`
                                : "New"}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground line-clamp-2">
                            {ch.description}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {ch.keyTopics.slice(0, 3).map((kt, i) => (
                              <Badge key={i} variant="outline" className="text-[10px] py-0">
                                {kt}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {discoveredSources.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                      <span className="font-semibold">Web References:</span>
                      {discoveredSources.slice(0, 4).map((s, idx) => (
                        <a
                          key={idx}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 hover:border-primary hover:text-foreground"
                        >
                          <span className="max-w-[160px] truncate">{s.title}</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-muted/30 p-3">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <select
                        value={generationMode}
                        onChange={(e) =>
                          setGenerationMode(e.target.value as "AI_1GO" | "WEB_FREE")
                        }
                        aria-label="Generation quota mode"
                        className="h-8 rounded-md border border-input bg-background px-2 font-medium"
                      >
                        <option value="AI_1GO">Smart 1-Call AI (~1 req/chapter + Web Backup)</option>
                        <option value="WEB_FREE">100% Free Web Mode (0 AI Quota)</option>
                      </select>
                      <select
                        value={notesLength}
                        onChange={(e) =>
                          setNotesLength(
                            e.target.value as "SHORT" | "MEDIUM" | "DETAILED"
                          )
                        }
                        aria-label="Batch notes length"
                        className="h-8 rounded-md border border-input bg-background px-2"
                      >
                        <option value="SHORT">Notes: Concise</option>
                        <option value="MEDIUM">Notes: Standard</option>
                        <option value="DETAILED">Notes: Comprehensive</option>
                      </select>
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={includeVideos}
                          onChange={(e) => setIncludeVideos(e.target.checked)}
                        />
                        <span>Auto-Attach Real YouTube Lectures</span>
                      </label>
                    </div>
                    <Button
                      type="button"
                      disabled={batchQueueing || selectedOrders.length === 0}
                      onClick={() => void handleBatchQueueSelected()}
                    >
                      {batchQueueing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <Wand2 className="h-4 w-4" />
                          Auto-Build {selectedOrders.length} Chapter(s) in Background
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Batch Job Queue + 1-Click Save All Ready Drafts */}
          <Card>
            <CardHeader className="pb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base">
                  <RefreshCw className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-cyan-500" aria-hidden="true" />
                  Step 3 — Background Queue &amp; One-Click Review Approval ({jobs.length} Jobs)
                </CardTitle>
                <p className="text-xs text-muted-foreground">
                  Click any finished chapter to edit Notes/Questions/Videos inline, or approve all completed drafts in one batch.
                </p>
              </div>
              {readyUnpublishedJobs.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={batchOverwrite}
                      onChange={(e) => setBatchOverwrite(e.target.checked)}
                    />
                    <span>Append/Replace existing</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={batchPublishLive}
                      onChange={(e) => setBatchPublishLive(e.target.checked)}
                    />
                    <span>Publish live</span>
                  </label>
                  <Button
                    type="button"
                    size="sm"
                    disabled={batchPublishing}
                    onClick={() => void handleBatchSaveAllReady()}
                  >
                    {batchPublishing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Save All Ready ({readyUnpublishedJobs.length})
                      </>
                    )}
                  </Button>
                </div>
              )}
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {jobs.length === 0 ? (
                <p className="col-span-full text-xs text-muted-foreground text-center py-6">
                  Fetch official chapters above to populate your curriculum automatically!
                </p>
              ) : (
                jobs.map((job) => (
                  <div
                    key={job._id}
                    className="rounded-xl border border-border p-3 space-y-2 text-xs flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold line-clamp-1">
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
                          className="text-[10px] shrink-0"
                        >
                          {job.status}
                        </Badge>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        {job.input.board} · {job.step} ({job.progress}%)
                      </p>
                      {(job.status === "QUEUED" || job.status === "RUNNING") && (
                        <Progress value={job.progress} className="h-1.5" />
                      )}
                      {job.generatedPayload && (
                        <p className="text-[11px] text-muted-foreground">
                          {job.generatedPayload.questions?.length || 0} Qs ·{" "}
                          {job.generatedPayload.videos?.length || 0} YouTube Videos ·{" "}
                          {job.generatedPayload.webSources?.length || 0} Sources
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      {job.publishedArtifacts?.noteId ? (
                        <Badge variant="secondary" className="text-[10px]">
                          Saved to LMS
                        </Badge>
                      ) : (
                        <span className="text-[11px] text-muted-foreground">
                          {job.status === "DONE" ? "Pending review" : ""}
                        </span>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs"
                        onClick={() => {
                          setActiveJobId(job._id);
                          setStudioMode("CONTENT_STUDIO");
                        }}
                      >
                        Inspect / Edit
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODE 3: TEACHER LESSON PLANNER                                        */}
      {/* ===================================================================== */}
      {studioMode === "LESSON_PLANNER" && (
        <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-4">
          <Card className="h-fit">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                <BookOpen className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-emerald-500" aria-hidden="true" />
                Classroom Lesson Plan Wizard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleGenerateLessonPlan} className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <Label>Class</Label>
                    <button
                      type="button"
                      onClick={() => setShowAddClass((v) => !v)}
                      className="text-[11px] font-medium text-primary hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <Plus className="h-3 w-3" /> New
                    </button>
                  </div>
                  <select
                    value={effectiveClassId}
                    onChange={(e) => {
                      setClassId(e.target.value);
                      setSubjectId("");
                    }}
                    className="w-full h-9 rounded-lg border border-input bg-background px-2.5 text-sm"
                  >
                    {classList.length === 0 ? (
                      <option value="">-- No classes yet --</option>
                    ) : (
                      classList.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name}
                          {c.status && c.status !== "ACTIVE" ? ` (${c.status})` : ""}
                        </option>
                      ))
                    )}
                  </select>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <Label>Subject</Label>
                    <button
                      type="button"
                      disabled={!effectiveClassId}
                      onClick={() => setShowAddSubject((v) => !v)}
                      className="text-[11px] font-medium text-primary hover:underline inline-flex items-center gap-0.5 disabled:opacity-40 cursor-pointer"
                    >
                      <Plus className="h-3 w-3" /> New
                    </button>
                  </div>
                  <select
                    value={effectiveSubjectId}
                    onChange={(e) => setSubjectId(e.target.value)}
                    className="w-full h-9 rounded-lg border border-input bg-background px-2.5 text-sm"
                  >
                    {visibleSubjects.length === 0 ? (
                      <option value="">-- No subjects in this class --</option>
                    ) : (
                      visibleSubjects.map((s) => (
                        <option key={s._id} value={s._id}>
                          {s.name}
                          {s.status && s.status !== "ACTIVE" ? ` (${s.status})` : ""}
                        </option>
                      ))
                    )}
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
      )}

      {/* ===================================================================== */}
      {/* MODE 2: SINGLE CHAPTER STUDIO + 6-TAB INLINE REVIEW & EDIT            */}
      {/* ===================================================================== */}
      {studioMode === "CONTENT_STUDIO" && (
        <div className="grid grid-cols-1 xl:grid-cols-[380px_minmax(0,1fr)] gap-4">
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Single Chapter Generator
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleStartGeneration} className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <Label>Class</Label>
                        <button
                          type="button"
                          onClick={() => setShowAddClass((v) => !v)}
                          className="text-[11px] font-medium text-primary hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                        >
                          <Plus className="h-3 w-3" /> New
                        </button>
                      </div>
                      <select
                        value={effectiveClassId}
                        onChange={(e) => {
                          setClassId(e.target.value);
                          setSubjectId("");
                          setChapterId("");
                        }}
                        className="w-full h-9 rounded-lg border border-input bg-background px-2 text-xs"
                      >
                        {classList.length === 0 ? (
                          <option value="">-- No classes yet --</option>
                        ) : (
                          classList.map((c) => (
                            <option key={c._id} value={c._id}>
                              {c.name}
                              {c.status && c.status !== "ACTIVE" ? ` (${c.status})` : ""}
                            </option>
                          ))
                        )}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <Label>Subject</Label>
                        <button
                          type="button"
                          disabled={!effectiveClassId}
                          onClick={() => setShowAddSubject((v) => !v)}
                          className="text-[11px] font-medium text-primary hover:underline inline-flex items-center gap-0.5 disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="h-3 w-3" /> New
                        </button>
                      </div>
                      <select
                        value={effectiveSubjectId}
                        onChange={(e) => {
                          setSubjectId(e.target.value);
                          setChapterId("");
                        }}
                        className="w-full h-9 rounded-lg border border-input bg-background px-2 text-xs"
                      >
                        {visibleSubjects.length === 0 ? (
                          <option value="">-- No subjects yet --</option>
                        ) : (
                          visibleSubjects.map((s) => (
                            <option key={s._id} value={s._id}>
                              {s.name}
                              {s.status && s.status !== "ACTIVE" ? ` (${s.status})` : ""}
                            </option>
                          ))
                        )}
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
                        if (match) {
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
                      <Label>Board (CBSE/NCERT/JCERT...)</Label>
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
                        <option value="DETAILED">Detailed Board</option>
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
                    <div className="space-y-1">
                      <Label className="text-[11px]">Engine / Quota Mode</Label>
                      <select
                        value={generationMode}
                        onChange={(e) =>
                          setGenerationMode(e.target.value as "AI_1GO" | "WEB_FREE")
                        }
                        className="w-full h-8 rounded-md border border-input bg-background px-2 text-xs font-medium"
                      >
                        <option value="AI_1GO">Smart 1-Call AI (1 req/chapter + Web Backup)</option>
                        <option value="WEB_FREE">100% Free Web Mode (0 AI Quota)</option>
                      </select>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeVideos}
                        onChange={(e) => setIncludeVideos(e.target.checked)}
                      />
                      <span>Attach real YouTube video links automatically</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={generateDiagrams}
                        onChange={(e) => setGenerateDiagrams(e.target.checked)}
                      />
                      <span>Opt-in: Generate diagrams via Pollinations (free tier)</span>
                    </label>
                  </div>

                  <Button type="submit" className="w-full" disabled={submitting}>
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        {generationMode === "WEB_FREE"
                          ? "Generate from Web (0 AI Quota)"
                          : "Generate Complete Chapter (1 AI Call)"}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">
                  <Activity className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-violet-500" aria-hidden="true" />
                  Generation Jobs ({jobs.length})
                </CardTitle>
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

          <Card>
            <CardContent className="p-4 md:p-6 space-y-4">
              {!activeJob ? (
                <div className="py-16 text-center text-sm text-muted-foreground space-y-2">
                  <Wand2 className="h-8 w-8 text-primary/60 mx-auto" />
                  <p className="font-medium text-foreground">
                    Launch a Chapter Draft or Switch to Auto-Syllabus Batch
                  </p>
                  <p className="text-xs max-w-md mx-auto">
                    Pipeline researches Wikipedia, DuckDuckGo, and grounded board sources → builds Outline, Notes HTML, Questions, Draft Test, and real verified YouTube links.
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

                    <div className="flex items-center gap-2">
                      {(activeJob.status === "FAILED" ||
                        activeJob.status === "CANCELLED" ||
                        activeJob.status === "QUEUED") && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => void handleRetryJob(activeJob._id)}
                        >
                          <RefreshCw className="h-4 w-4" />
                          Retry / Run
                        </Button>
                      )}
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
                        Saved &amp; marked reviewed!
                      </span>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" asChild>
                          <Link href="/teacher/notes">Open Notes</Link>
                        </Button>
                        <Button size="sm" variant="outline" asChild>
                          <Link href="/teacher/videos">Open Videos</Link>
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
                        <TabsTrigger value="sources" className="gap-1.5">
                          <Globe className="h-3.5 w-3.5" />
                          Sources ({activeJob.generatedPayload.webSources?.length || 0})
                        </TabsTrigger>
                        <TabsTrigger value="images" className="gap-1.5">
                          <ImageIcon className="h-3.5 w-3.5" />
                          Images ({activeJob.generatedPayload.images?.length || 0})
                        </TabsTrigger>
                      </TabsList>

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

                      <TabsContent value="videos" className="space-y-3">
                        {editVideos.length === 0 ? (
                          <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-2 text-xs">
                            <p className="font-semibold">
                              No direct YouTube links matched yet
                            </p>
                            <p className="text-muted-foreground">
                              Search queries generated for manual YouTube attachment:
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
                                className="rounded-xl border border-border overflow-hidden text-xs space-y-2"
                              >
                                <div className="aspect-video w-full bg-black">
                                  <iframe
                                    src={`https://www.youtube.com/embed/${v.youtubeVideoId}`}
                                    title={v.title}
                                    className="h-full w-full"
                                    allowFullScreen
                                  />
                                </div>
                                <div className="p-2.5 space-y-1.5">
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
                                  <a
                                    href={v.youtubeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[11px] text-primary hover:underline"
                                  >
                                    {v.youtubeUrl}
                                    <ExternalLink className="h-2.5 w-2.5" />
                                  </a>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </TabsContent>

                      <TabsContent value="sources" className="space-y-2.5">
                        {!activeJob.generatedPayload.webSources?.length ? (
                          <p className="text-xs text-muted-foreground py-6 text-center">
                            No external internet excerpts logged for this run.
                          </p>
                        ) : (
                          activeJob.generatedPayload.webSources.map((src, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl border border-border p-3 space-y-1 text-xs"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <a
                                  href={src.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
                                >
                                  {src.title}
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                                <Badge variant="outline" className="text-[10px]">
                                  {src.provider}
                                </Badge>
                              </div>
                              <p className="text-muted-foreground line-clamp-3">
                                {src.snippet}
                              </p>
                            </div>
                          ))
                        )}
                      </TabsContent>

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
