"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Edit,
  Eye,
  Loader2,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/common/empty-state";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { PaginationControls } from "@/components/common/pagination-controls";
import { TEST_STATUS } from "@/constants/roles";
import {
  DesktopViewToggle,
  type DesktopViewMode,
} from "@/components/teacher/desktop-view-toggle";
import type { PaginationMeta } from "@/types";

interface RefDoc {
  _id: string;
  name?: string;
  title?: string;
  classId?: RefDoc | string;
  subjectId?: RefDoc | string;
}

interface QuestionSummary {
  _id: string;
  questionText: string;
  type: string;
  marks: number;
  difficulty: string;
  subjectId: RefDoc | string;
  chapterId?: RefDoc | string;
}

interface TestItem {
  _id: string;
  title: string;
  description: string;
  instructions: string;
  classId: RefDoc | string;
  subjectId: RefDoc | string;
  chapterIds?: Array<RefDoc | string>;
  questionIds: string[];
  questionCount: number;
  totalMarks: number;
  passingMarks: number;
  durationMinutes: number;
  startDate: string;
  endDate: string;
  maxAttempts: number;
  enableNegativeMarking: boolean;
  shuffleQuestions: boolean;
  showResultsImmediately: boolean;
  allowAnswerReview: boolean;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
}

function toLocalDateTimeInput(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

interface TestsManagerProps {
  initialClassId?: string;
  initialSubjectId?: string;
  initialStatus?: string;
  initialSearch?: string;
}

export function TestsManager({
  initialClassId = "",
  initialSubjectId = "",
  initialStatus = "",
  initialSearch = "",
}: TestsManagerProps) {
  const [classes, setClasses] = useState<RefDoc[]>([]);
  const [subjects, setSubjects] = useState<RefDoc[]>([]);
  const [chapters, setChapters] = useState<RefDoc[]>([]);
  const [questionsPool, setQuestionsPool] = useState<QuestionSummary[]>([]);

  const [items, setItems] = useState<TestItem[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [classFilter, setClassFilter] = useState(initialClassId);
  const [subjectFilter, setSubjectFilter] = useState(initialSubjectId);
  const [statusFilter, setStatusFilter] = useState(initialStatus);
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<TestItem | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [instructions, setInstructions] = useState(
    "Read each question carefully. Answers are saved automatically."
  );
  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>([]);
  const [questionChapterFilter, setQuestionChapterFilter] = useState("");
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>([]);
  const [passingMarks, setPassingMarks] = useState("0");
  const [durationMinutes, setDurationMinutes] = useState("30");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [maxAttempts, setMaxAttempts] = useState("1");
  const [enableNegativeMarking, setEnableNegativeMarking] = useState(false);
  const [shuffleQuestions, setShuffleQuestions] = useState(false);
  const [showResultsImmediately, setShowResultsImmediately] = useState(true);
  const [allowAnswerReview, setAllowAnswerReview] = useState(true);
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED" | "ARCHIVED">(
    TEST_STATUS.DRAFT
  );
  const [saving, setSaving] = useState(false);

  const [previewTest, setPreviewTest] = useState<{
    title: string;
    questions: Array<{
      _id: string;
      questionText: string;
      questionImage?: string;
      options: Array<{ id: string; text: string }>;
      correctAnswers: string[];
      marks: number;
    }>;
  } | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<TestItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [viewMode, setViewMode] = useState<DesktopViewMode>("grid");

  useEffect(() => {
    Promise.all([
      fetch("/api/classes?limit=100").then((r) => r.json()),
      fetch("/api/subjects?limit=200").then((r) => r.json()),
      fetch("/api/chapters?limit=1500").then((r) => r.json()),
      fetch("/api/questions?limit=500").then((r) => r.json()),
    ])
      .then(([c, s, ch, q]) => {
        if (c.success) setClasses(c.data);
        if (s.success) setSubjects(s.data);
        if (ch.success) setChapters(ch.data);
        if (q.success) setQuestionsPool(q.data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!dialogOpen || !subjectId) return;
    fetch(`/api/questions?subjectId=${encodeURIComponent(subjectId)}&limit=500`)
      .then((r) => r.json())
      .then((q) => {
        if (q.success && Array.isArray(q.data)) {
          setQuestionsPool((prev) => {
            const merged = new Map(prev.map((item) => [item._id, item]));
            for (const item of q.data as QuestionSummary[]) {
              merged.set(item._id, item);
            }
            return Array.from(merged.values());
          });
        }
      })
      .catch(() => {});
  }, [dialogOpen, subjectId]);

  const fetchTests = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "12",
      });
      if (search.trim()) params.set("search", search.trim());
      if (classFilter) params.set("classId", classFilter);
      if (subjectFilter) params.set("subjectId", subjectFilter);
      if (statusFilter) params.set("status", statusFilter);

      const res = await fetch(`/api/tests?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, subjectFilter, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchTests();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchTests]);

  function openCreate() {
    const now = new Date();
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    setEditing(null);
    setTitle("");
    setDescription("");
    setInstructions(
      "Read each question carefully. Answers are saved automatically."
    );
    const firstClass = classes[0]?._id || "";
    setClassId(firstClass);
    const firstSub =
      subjects.find((s) => {
        const cid = typeof s.classId === "object" ? s.classId?._id : s.classId;
        return cid === firstClass;
      })?._id || "";
    setSubjectId(firstSub);
    setSelectedChapterIds([]);
    setQuestionChapterFilter("");
    setSelectedQuestionIds([]);
    setPassingMarks("0");
    setDurationMinutes("30");
    setStartDate(toLocalDateTimeInput(now));
    setEndDate(toLocalDateTimeInput(nextWeek));
    setMaxAttempts("1");
    setEnableNegativeMarking(false);
    setShuffleQuestions(false);
    setShowResultsImmediately(true);
    setAllowAnswerReview(true);
    setStatus(TEST_STATUS.DRAFT);
    setDialogOpen(true);
  }

  function openEdit(item: TestItem) {
    setEditing(item);
    setTitle(item.title);
    setDescription(item.description || "");
    setInstructions(item.instructions || "");
    setClassId(
      typeof item.classId === "object" ? item.classId._id : item.classId
    );
    setSubjectId(
      typeof item.subjectId === "object" ? item.subjectId._id : item.subjectId
    );
    setSelectedChapterIds(
      (item.chapterIds || []).map((c) => (typeof c === "object" ? c._id : c))
    );
    setQuestionChapterFilter("");
    setSelectedQuestionIds(item.questionIds || []);
    setPassingMarks(String(item.passingMarks));
    setDurationMinutes(String(item.durationMinutes));
    setStartDate(toLocalDateTimeInput(new Date(item.startDate)));
    setEndDate(toLocalDateTimeInput(new Date(item.endDate)));
    setMaxAttempts(String(item.maxAttempts));
    setEnableNegativeMarking(item.enableNegativeMarking);
    setShuffleQuestions(item.shuffleQuestions);
    setShowResultsImmediately(item.showResultsImmediately);
    setAllowAnswerReview(item.allowAnswerReview);
    setStatus(item.status);
    setDialogOpen(true);
  }

  async function openPreview(item: TestItem) {
    const res = await fetch(`/api/tests/${item._id}`);
    const payload = await res.json();
    if (res.ok && payload.success) {
      setPreviewTest({
        title: payload.data.title,
        questions: payload.data.questions || [],
      });
    } else {
      toast.error(payload.message || "Could not load test preview");
    }
  }

  function toggleQuestion(qId: string) {
    setSelectedQuestionIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  }

  function toggleChapterTag(chId: string) {
    setSelectedChapterIds((prev) =>
      prev.includes(chId) ? prev.filter((id) => id !== chId) : [...prev, chId]
    );
  }

  const subjectChapters = chapters.filter((ch) => {
    const sid =
      typeof ch.subjectId === "object" ? ch.subjectId?._id : ch.subjectId;
    return subjectId && sid === subjectId;
  });

  const subjectQuestions = questionsPool.filter((q) => {
    const sid = typeof q.subjectId === "object" ? q.subjectId._id : q.subjectId;
    if (subjectId && sid !== subjectId) return false;
    if (questionChapterFilter) {
      const chid =
        q.chapterId && typeof q.chapterId === "object"
          ? q.chapterId._id
          : q.chapterId;
      return chid === questionChapterFilter;
    }
    return true;
  });

  const computedTotalMarks = questionsPool
    .filter((q) => selectedQuestionIds.includes(q._id))
    .reduce((sum, q) => sum + (q.marks || 0), 0);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!classId || !subjectId) {
      toast.error("Please select class and subject");
      return;
    }

    setSaving(true);
    try {
      const url = editing ? `/api/tests/${editing._id}` : "/api/tests";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          instructions: instructions.trim(),
          classId,
          subjectId,
          chapterIds: selectedChapterIds,
          questionIds: selectedQuestionIds,
          passingMarks: Number(passingMarks) || 0,
          durationMinutes: Number(durationMinutes) || 30,
          startDate: new Date(startDate).toISOString(),
          endDate: new Date(endDate).toISOString(),
          maxAttempts: Number(maxAttempts) || 1,
          enableNegativeMarking,
          shuffleQuestions,
          showResultsImmediately,
          allowAnswerReview,
          status,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not save test");
        return;
      }

      toast.success(editing ? "Test updated" : "Test created");
      setDialogOpen(false);
      void fetchTests();
    } finally {
      setSaving(false);
    }
  }

  async function quickPublish(item: TestItem) {
    const nextStatus =
      item.status === TEST_STATUS.PUBLISHED
        ? TEST_STATUS.DRAFT
        : TEST_STATUS.PUBLISHED;
    const res = await fetch(`/api/tests/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success(`Test ${nextStatus.toLowerCase()}`);
      void fetchTests();
    } else {
      toast.error(payload.message || "Could not update status");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/tests/${deleteTarget._id}`, {
        method: "DELETE",
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not delete test");
        return;
      }
      toast.success("Test deleted");
      setDeleteTarget(null);
      void fetchTests();
    } finally {
      setDeleting(false);
    }
  }

  const classSubjects = subjects.filter((s) => {
    const cid = typeof s.classId === "object" ? s.classId?._id : s.classId;
    return cid === classId;
  });

  const filterSubjects = classFilter
    ? subjects.filter((s) => {
        const cid = typeof s.classId === "object" ? s.classId?._id : s.classId;
        return cid === classFilter;
      })
    : subjects;

  const hasActiveFilters = Boolean(
    search.trim() || classFilter || subjectFilter || statusFilter
  );

  function resetFilters() {
    setSearch("");
    setClassFilter("");
    setSubjectFilter("");
    setStatusFilter("");
    setPage(1);
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-center">
        <div className="min-w-0">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-1.5 md:block">
            <ClipboardCheck className="h-4 w-4 text-primary shrink-0 md:hidden" />
            <ClipboardCheck className="hidden md:inline-block h-4 w-4 text-amber-500 mr-1.5" aria-hidden="true" />
            <span>Test Series Management</span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-none">
            Assemble tests from your question bank, configure timing &amp; negative marking, and publish.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" asChild className="max-md:h-9 max-md:px-2.5 max-md:text-xs">
            <Link
              href={`/teacher/ai-studio?mode=batch${
                classFilter ? `&classId=${encodeURIComponent(classFilter)}` : ""
              }${
                subjectFilter ? `&subjectId=${encodeURIComponent(subjectFilter)}` : ""
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="hidden md:inline">AI Build Test</span>
              <span className="md:hidden">AI</span>
            </Link>
          </Button>
          <DesktopViewToggle value={viewMode} onChange={setViewMode} />
          <Button
            onClick={openCreate}
            disabled={subjects.length === 0}
            className="shrink-0 max-md:h-9 max-md:px-3 max-md:text-xs"
          >
            <Plus className="h-3.5 w-3.5 md:h-4 md:w-4" />
            <span className="md:hidden">Create</span>
            <span className="hidden md:inline">Create Test</span>
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tests..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9 max-md:h-9"
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:flex md:flex-wrap md:items-center">
            <select
              value={classFilter}
              onChange={(e) => {
                setClassFilter(e.target.value);
                setSubjectFilter("");
                setPage(1);
              }}
              aria-label="Filter by class"
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Classes</option>
              {classes.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
            <select
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by subject"
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Subjects</option>
              {filterSubjects.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by status"
              className="col-span-2 sm:col-span-1 h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Statuses</option>
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
            {hasActiveFilters ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="col-span-2 sm:col-span-3 md:col-span-1 h-9 px-2.5 text-xs shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5 mr-1" />
                Reset
              </Button>
            ) : null}
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="space-y-2 md:space-y-3">
          <Skeleton className="h-16 md:h-14 w-full" />
          <Skeleton className="h-16 md:h-14 w-full" />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={ClipboardCheck}
          title="No tests created"
          description="Create an online test and attach questions from your Question Bank."
          action={
            subjects.length > 0 ? (
              <Button onClick={openCreate}>
                <Plus className="h-4 w-4" />
                Create Test
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <div className="md:hidden space-y-2">
            {items.map((t) => {
              const cName =
                typeof t.classId === "object" ? t.classId?.name : "";
              const sName =
                typeof t.subjectId === "object" ? t.subjectId?.name : "";
              return (
                <button
                  key={t._id}
                  type="button"
                  onClick={() => openEdit(t)}
                  aria-label={`Edit test ${t.title}`}
                  className="w-full text-left flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 shadow-sm transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="h-[72px] w-[72px] rounded-lg bg-primary/10 text-primary flex flex-col items-center justify-center shrink-0">
                    <ClipboardCheck className="h-5 w-5" />
                    <span className="text-[11px] font-bold mt-0.5">
                      {t.questionCount} Qs
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1 flex-wrap">
                      {cName ? (
                        <Badge variant="outline" className="max-w-[90px] truncate">
                          {cName}
                        </Badge>
                      ) : null}
                      {sName ? (
                        <Badge variant="secondary" className="max-w-[100px] truncate">
                          {sName}
                        </Badge>
                      ) : null}
                      <Badge
                        variant={
                          t.status === "PUBLISHED"
                            ? "success"
                            : t.status === "ARCHIVED"
                              ? "secondary"
                              : "warning"
                        }
                      >
                        {t.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-semibold leading-tight truncate">
                      {t.title}
                    </p>
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground truncate">
                      <span className="inline-flex items-center gap-1 shrink-0">
                        <Clock className="h-3 w-3" />
                        {t.durationMinutes}m
                      </span>
                      <span>· {t.totalMarks} marks (Pass {t.passingMarks})</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1 truncate">
                      <Calendar className="h-3 w-3 shrink-0" />
                      {format(new Date(t.startDate), "MMM d")} –{" "}
                      {format(new Date(t.endDate), "MMM d, yyyy")}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </button>
              );
            })}
          </div>

          {viewMode === "grid" ? (
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-4">
              {items.map((t) => {
                const cName =
                  typeof t.classId === "object" ? t.classId?.name : "";
                const sName =
                  typeof t.subjectId === "object" ? t.subjectId?.name : "";
                return (
                  <Card
                    key={t._id}
                    className="overflow-hidden flex flex-col justify-between h-full hover:shadow-md transition-all"
                  >
                    <CardContent className="p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap gap-1">
                          {cName ? <Badge variant="outline">{cName}</Badge> : null}
                          {sName ? <Badge variant="secondary">{sName}</Badge> : null}
                        </div>
                        <button
                          type="button"
                          onClick={() => void quickPublish(t)}
                          className="cursor-pointer shrink-0"
                          title="Toggle status"
                        >
                          <Badge
                            variant={
                              t.status === "PUBLISHED"
                                ? "success"
                                : t.status === "ARCHIVED"
                                  ? "secondary"
                                  : "warning"
                            }
                          >
                            {t.status}
                          </Badge>
                        </button>
                      </div>
                      <h3 className="text-sm font-semibold line-clamp-2 leading-snug">
                        {t.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-primary" />
                          {t.durationMinutes}m
                        </span>
                        <span>{t.questionCount} Qs</span>
                        <span>{t.totalMarks} marks</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3 shrink-0" />
                        {format(new Date(t.startDate), "MMM d")} –{" "}
                        {format(new Date(t.endDate), "MMM d, yyyy")}
                      </p>
                    </CardContent>
                    <div className="border-t border-border px-3 py-2 flex items-center gap-1.5 bg-muted/20">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="flex-1 h-8 text-xs"
                        onClick={() => void openPreview(t)}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Preview
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => openEdit(t)}
                        title="Edit"
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => setDeleteTarget(t)}
                        title="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          ) : (
          <Card className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Test Title</TableHead>
                  <TableHead>Class / Subject</TableHead>
                  <TableHead>Questions / Marks</TableHead>
                  <TableHead>Window</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((t) => {
                  const cName =
                    typeof t.classId === "object" ? t.classId?.name : "";
                  const sName =
                    typeof t.subjectId === "object" ? t.subjectId?.name : "";
                  return (
                    <TableRow key={t._id}>
                      <TableCell>
                        <p className="font-medium">{t.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {t.durationMinutes} mins · Max {t.maxAttempts} attempt(s)
                        </p>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="outline">{cName}</Badge>
                          <Badge variant="secondary">{sName}</Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">
                        {t.questionCount} Qs · {t.totalMarks} marks (Pass:{" "}
                        {t.passingMarks})
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {format(new Date(t.startDate), "MMM d")} –{" "}
                        {format(new Date(t.endDate), "MMM d, yyyy")}
                      </TableCell>
                      <TableCell>
                        <button
                          type="button"
                          onClick={() => void quickPublish(t)}
                          className="cursor-pointer"
                        >
                          <Badge
                            variant={
                              t.status === "PUBLISHED"
                                ? "success"
                                : t.status === "ARCHIVED"
                                  ? "secondary"
                                  : "warning"
                            }
                          >
                            {t.status}
                          </Badge>
                        </button>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => void openPreview(t)}
                            title="Preview Test"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(t)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleteTarget(t)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
          )}
        </>
      )}

      <PaginationControls meta={meta} onPageChange={setPage} />

      {/* Create / Edit Test Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Test" : "Create Online Test"}
            </DialogTitle>
            <DialogDescription>
              Configure test timing, rules, and select questions from your bank.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-2.5 md:space-y-4">
            <div className="grid grid-cols-2 gap-2.5 md:gap-4">
              <div className="space-y-1.5 md:space-y-2">
                <Label>Class</Label>
                <select
                  value={classId}
                  onChange={(e) => {
                    const nextCid = e.target.value;
                    setClassId(nextCid);
                    const firstSub =
                      subjects.find((s) => {
                        const cid =
                          typeof s.classId === "object"
                            ? s.classId?._id
                            : s.classId;
                        return cid === nextCid;
                      })?._id || "";
                    setSubjectId(firstSub);
                  }}
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                  required
                >
                  <option value="">Select class</option>
                  {classes.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label>Subject</Label>
                <select
                  value={subjectId}
                  onChange={(e) => setSubjectId(e.target.value)}
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                  required
                >
                  <option value="">Select subject</option>
                  {classSubjects.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5 md:space-y-2">
              <Label>Test Title</Label>
              <Input
                placeholder="e.g. Midterm Assessment — Mathematics"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4">
              <div className="space-y-1.5 md:space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label>Instructions</Label>
                <Textarea
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">
              <div className="space-y-1.5 md:space-y-2">
                <Label>Duration (mins)</Label>
                <Input
                  type="number"
                  min={1}
                  max={360}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label>Passing Marks</Label>
                <Input
                  type="number"
                  step="0.5"
                  min={0}
                  value={passingMarks}
                  onChange={(e) => setPassingMarks(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label>Max Attempts</Label>
                <Input
                  type="number"
                  min={1}
                  max={20}
                  value={maxAttempts}
                  onChange={(e) => setMaxAttempts(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label>Status</Label>
                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(
                      e.target.value as "DRAFT" | "PUBLISHED" | "ARCHIVED"
                    )
                  }
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                >
                  <option value="DRAFT">DRAFT</option>
                  <option value="PUBLISHED">PUBLISHED</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4">
              <div className="space-y-1.5 md:space-y-2">
                <Label>Start Date &amp; Time</Label>
                <Input
                  type="datetime-local"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label>End Date &amp; Time</Label>
                <Input
                  type="datetime-local"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 pt-0.5 md:pt-1">
              <div className="flex items-center gap-2 md:gap-2.5">
                <Switch
                  checked={enableNegativeMarking}
                  onCheckedChange={setEnableNegativeMarking}
                />
                <Label>Enable negative marking</Label>
              </div>
              <div className="flex items-center gap-2 md:gap-2.5">
                <Switch
                  checked={shuffleQuestions}
                  onCheckedChange={setShuffleQuestions}
                />
                <Label>Randomize question order</Label>
              </div>
              <div className="flex items-center gap-2 md:gap-2.5">
                <Switch
                  checked={showResultsImmediately}
                  onCheckedChange={setShowResultsImmediately}
                />
                <Label>Show results immediately</Label>
              </div>
              <div className="flex items-center gap-2 md:gap-2.5">
                <Switch
                  checked={allowAnswerReview}
                  onCheckedChange={setAllowAnswerReview}
                />
                <Label>Allow answer review</Label>
              </div>
            </div>

            {subjectChapters.length > 0 ? (
              <div className="space-y-1.5 md:space-y-2">
                <Label>Chapters Covered (optional)</Label>
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {subjectChapters.map((ch) => {
                    const checked = selectedChapterIds.includes(ch._id);
                    return (
                      <button
                        key={ch._id}
                        type="button"
                        onClick={() => toggleChapterTag(ch._id)}
                        className={`rounded-full border px-2.5 md:px-3 py-1 text-[11px] md:text-xs font-medium transition-colors cursor-pointer ${
                          checked
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background hover:bg-secondary"
                        }`}
                      >
                        {ch.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div className="space-y-1.5 md:space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label>
                  Select Questions ({selectedQuestionIds.length} selected · Total{" "}
                  {computedTotalMarks} marks)
                </Label>
                {subjectChapters.length > 0 ? (
                  <select
                    value={questionChapterFilter}
                    onChange={(e) => setQuestionChapterFilter(e.target.value)}
                    className="h-8 rounded-md border border-input bg-background px-2 text-xs max-w-full"
                  >
                    <option value="">Filter by chapter (All)</option>
                    {subjectChapters.map((ch) => (
                      <option key={ch._id} value={ch._id}>
                        {ch.title}
                      </option>
                    ))}
                  </select>
                ) : null}
              </div>
              <div className="max-h-40 md:max-h-52 overflow-y-auto rounded-lg border border-border p-1.5 md:p-2 space-y-1 md:space-y-1.5">
                {subjectQuestions.length === 0 ? (
                  <p className="p-2.5 md:p-3 text-xs text-muted-foreground">
                    No questions found for this subject. Add questions in the Question Bank first.
                  </p>
                ) : (
                  subjectQuestions.map((q) => (
                    <label
                      key={q._id}
                      className="flex items-start gap-2 md:gap-2.5 rounded-md p-1.5 md:p-2 hover:bg-secondary/60 cursor-pointer"
                    >
                      <Checkbox
                        checked={selectedQuestionIds.includes(q._id)}
                        onCheckedChange={() => toggleQuestion(q._id)}
                        className="mt-0.5"
                      />
                      <div className="flex-1 min-w-0 text-xs">
                        <p className="font-medium text-foreground line-clamp-2 md:line-clamp-none">
                          {q.questionText}
                        </p>
                        <p className="text-muted-foreground">
                          {q.type} · {q.marks} marks · {q.difficulty}
                        </p>
                      </div>
                    </label>
                  ))
                )}
              </div>
            </div>

            <DialogFooter className="max-md:flex-row max-md:flex-wrap max-md:justify-end max-md:gap-1.5">
              {editing ? (
                <>
                  <Button
                    type="button"
                    variant="destructive"
                    className="md:hidden mr-auto"
                    onClick={() => {
                      setDialogOpen(false);
                      setDeleteTarget(editing);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    className="md:hidden"
                    onClick={() => {
                      setDialogOpen(false);
                      void openPreview(editing);
                    }}
                  >
                    <Eye className="h-4 w-4" />
                    Preview
                  </Button>
                </>
              ) : null}
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {editing ? "Save Changes" : "Create Test"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Teacher Preview Dialog */}
      <Dialog
        open={Boolean(previewTest)}
        onOpenChange={(open) => !open && setPreviewTest(null)}
      >
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Test Preview: {previewTest?.title}</DialogTitle>
            <DialogDescription>
              {previewTest?.questions.length || 0} questions configured
            </DialogDescription>
          </DialogHeader>
          <div className="max-h-[60vh] md:max-h-[65vh] overflow-y-auto space-y-2.5 md:space-y-4">
            {previewTest?.questions.map((q, idx) => (
              <div
                key={q._id}
                className="rounded-lg border border-border p-2.5 md:p-4 space-y-1.5 md:space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted-foreground">
                    Question {idx + 1}
                  </span>
                  <Badge variant="outline">{q.marks} marks</Badge>
                </div>
                <p className="text-xs md:text-sm font-medium">{q.questionText}</p>
                {q.questionImage ? (
                  <div className="overflow-hidden rounded-lg border border-border bg-muted/30 max-w-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={q.questionImage}
                      alt={`Question ${idx + 1} visual`}
                      className="max-h-48 w-full object-contain"
                    />
                  </div>
                ) : null}
                <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2">
                  {q.options.map((opt) => {
                    const isAns = q.correctAnswers?.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        className={`rounded-md border px-2.5 md:px-3 py-1 md:py-1.5 text-xs ${
                          isAns
                            ? "border-emerald-500 bg-emerald-500/10 font-medium"
                            : "border-border"
                        }`}
                      >
                        <span className="uppercase font-mono mr-1.5">
                          {opt.id}.
                        </span>
                        {opt.text}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Test"
        description={`Delete "${deleteTarget?.title}"? Tests with existing student attempts cannot be deleted.`}
        loading={deleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
