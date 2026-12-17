"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Edit,
  HelpCircle,
  Loader2,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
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
import {
  FileUploadField,
  type UploadedFileValue,
} from "@/components/common/file-upload-field";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";
import type { PaginationMeta } from "@/types";

interface RefDoc {
  _id: string;
  name?: string;
  title?: string;
  classId?: RefDoc | string;
  subjectId?: RefDoc | string;
}

interface QuestionOption {
  id: string;
  text: string;
}

interface QuestionItem {
  _id: string;
  questionText: string;
  questionImage?: string;
  type: "MCQ" | "TRUE_FALSE" | "MULTI_SELECT";
  options: QuestionOption[];
  correctAnswers: string[];
  marks: number;
  negativeMarks: number;
  explanation?: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  classId: RefDoc | string;
  subjectId: RefDoc | string;
  chapterId?: RefDoc | string;
}

const DEFAULT_MCQ_OPTIONS: QuestionOption[] = [
  { id: "a", text: "" },
  { id: "b", text: "" },
  { id: "c", text: "" },
  { id: "d", text: "" },
];

const TRUE_FALSE_OPTIONS: QuestionOption[] = [
  { id: "true", text: "True" },
  { id: "false", text: "False" },
];

interface QuestionsManagerProps {
  initialClassId?: string;
  initialSubjectId?: string;
  initialChapterId?: string;
  initialDifficulty?: string;
  initialType?: string;
  initialSearch?: string;
}

export function QuestionsManager({
  initialClassId = "",
  initialSubjectId = "",
  initialChapterId = "",
  initialDifficulty = "",
  initialType = "",
  initialSearch = "",
}: QuestionsManagerProps) {
  const [classes, setClasses] = useState<RefDoc[]>([]);
  const [subjects, setSubjects] = useState<RefDoc[]>([]);
  const [chapters, setChapters] = useState<RefDoc[]>([]);

  const [items, setItems] = useState<QuestionItem[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 15,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [classFilter, setClassFilter] = useState(initialClassId);
  const [subjectFilter, setSubjectFilter] = useState(initialSubjectId);
  const [chapterFilter, setChapterFilter] = useState(initialChapterId);
  const [difficultyFilter, setDifficultyFilter] = useState(initialDifficulty);
  const [typeFilter, setTypeFilter] = useState(initialType);
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<QuestionItem | null>(null);
  const [questionText, setQuestionText] = useState("");
  const [type, setType] = useState<"MCQ" | "TRUE_FALSE" | "MULTI_SELECT">("MCQ");
  const [options, setOptions] = useState<QuestionOption[]>(DEFAULT_MCQ_OPTIONS);
  const [correctAnswers, setCorrectAnswers] = useState<string[]>(["a"]);
  const [marks, setMarks] = useState("1");
  const [negativeMarks, setNegativeMarks] = useState("0");
  const [explanation, setExplanation] = useState("");
  const [difficulty, setDifficulty] = useState<"EASY" | "MEDIUM" | "HARD">("MEDIUM");
  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [chapterId, setChapterId] = useState("");
  const [imageFile, setImageFile] = useState<UploadedFileValue | null>(null);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<QuestionItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/classes?limit=100").then((r) => r.json()),
      fetch("/api/subjects?limit=200").then((r) => r.json()),
      fetch("/api/chapters?limit=1500").then((r) => r.json()),
    ])
      .then(([c, s, ch]) => {
        if (c.success) setClasses(c.data);
        if (s.success) setSubjects(s.data);
        if (ch.success) setChapters(ch.data);
      })
      .catch(() => {});
  }, []);

  const fetchQuestions = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "15",
      });
      if (search.trim()) params.set("search", search.trim());
      if (classFilter) params.set("classId", classFilter);
      if (subjectFilter) params.set("subjectId", subjectFilter);
      if (chapterFilter) params.set("chapterId", chapterFilter);
      if (difficultyFilter) params.set("difficulty", difficultyFilter);
      if (typeFilter) params.set("type", typeFilter);

      const res = await fetch(`/api/questions?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, subjectFilter, chapterFilter, difficultyFilter, typeFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchQuestions();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchQuestions]);

  function openCreate() {
    setEditing(null);
    setQuestionText("");
    setType(QUESTION_TYPES.MCQ);
    setOptions(DEFAULT_MCQ_OPTIONS.map((o) => ({ ...o })));
    setCorrectAnswers(["a"]);
    setMarks("1");
    setNegativeMarks("0");
    setExplanation("");
    setDifficulty(DIFFICULTY_LEVELS.MEDIUM);
    const firstClass = classes[0]?._id || "";
    setClassId(firstClass);
    const firstSub =
      subjects.find((s) => {
        const cid = typeof s.classId === "object" ? s.classId?._id : s.classId;
        return cid === firstClass;
      })?._id || "";
    setSubjectId(firstSub);
    setChapterId("");
    setImageFile(null);
    setDialogOpen(true);
  }

  function openEdit(item: QuestionItem) {
    setEditing(item);
    setQuestionText(item.questionText);
    setType(item.type);
    setOptions(item.options.map((o) => ({ ...o })));
    setCorrectAnswers(item.correctAnswers || []);
    setMarks(String(item.marks));
    setNegativeMarks(String(item.negativeMarks));
    setExplanation(item.explanation || "");
    setDifficulty(item.difficulty);
    setClassId(typeof item.classId === "object" ? item.classId._id : item.classId);
    setSubjectId(
      typeof item.subjectId === "object" ? item.subjectId._id : item.subjectId
    );
    setChapterId(
      item.chapterId
        ? typeof item.chapterId === "object"
          ? item.chapterId._id
          : item.chapterId
        : ""
    );
    setImageFile(
      item.questionImage
        ? {
            fileKey: item.questionImage,
            fileName: "question-image",
            fileSize: 0,
            mimeType: "image/jpeg",
          }
        : null
    );
    setDialogOpen(true);
  }

  function handleTypeChange(nextType: "MCQ" | "TRUE_FALSE" | "MULTI_SELECT") {
    setType(nextType);
    if (nextType === QUESTION_TYPES.TRUE_FALSE) {
      setOptions(TRUE_FALSE_OPTIONS.map((o) => ({ ...o })));
      setCorrectAnswers(["true"]);
    } else {
      if (options.length === 2 && options[0].id === "true") {
        setOptions(DEFAULT_MCQ_OPTIONS.map((o) => ({ ...o })));
      }
      setCorrectAnswers(["a"]);
    }
  }

  function toggleCorrectAnswer(optId: string) {
    if (type === QUESTION_TYPES.MULTI_SELECT) {
      setCorrectAnswers((prev) =>
        prev.includes(optId)
          ? prev.filter((id) => id !== optId)
          : [...prev, optId]
      );
    } else {
      setCorrectAnswers([optId]);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!classId || !subjectId) {
      toast.error("Select a class and subject");
      return;
    }
    const cleanOptions = options.filter((o) => o.text.trim().length > 0);
    if (cleanOptions.length < 2) {
      toast.error("Provide at least 2 non-empty options");
      return;
    }
    if (correctAnswers.length === 0) {
      toast.error("Select at least one correct answer");
      return;
    }

    setSaving(true);
    try {
      const url = editing ? `/api/questions/${editing._id}` : "/api/questions";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionText: questionText.trim(),
          questionImage: imageFile?.fileKey || "",
          type,
          options: cleanOptions,
          correctAnswers,
          marks: Number(marks) || 1,
          negativeMarks: Number(negativeMarks) || 0,
          explanation: explanation.trim(),
          difficulty,
          classId,
          subjectId,
          chapterId: chapterId || "",
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not save question");
        return;
      }

      toast.success(editing ? "Question updated" : "Question created");
      setDialogOpen(false);
      void fetchQuestions();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/questions/${deleteTarget._id}`, {
        method: "DELETE",
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not delete question");
        return;
      }
      toast.success("Question deleted");
      setDeleteTarget(null);
      void fetchQuestions();
    } finally {
      setDeleting(false);
    }
  }

  const classSubjects = subjects.filter((s) => {
    const cid = typeof s.classId === "object" ? s.classId?._id : s.classId;
    return cid === classId;
  });
  const subjectChapters = chapters.filter((ch) => {
    const sid = typeof ch.subjectId === "object" ? ch.subjectId?._id : ch.subjectId;
    return sid === subjectId;
  });

  const filterSubjects = classFilter
    ? subjects.filter((s) => {
        const cid = typeof s.classId === "object" ? s.classId?._id : s.classId;
        return cid === classFilter;
      })
    : subjects;

  const filterChapters = subjectFilter
    ? chapters.filter((ch) => {
        const sid =
          typeof ch.subjectId === "object" ? ch.subjectId?._id : ch.subjectId;
        return sid === subjectFilter;
      })
    : classFilter
      ? chapters.filter((ch) => {
          const cid = typeof ch.classId === "object" ? ch.classId?._id : ch.classId;
          return cid === classFilter;
        })
      : chapters;

  const hasActiveFilters = Boolean(
    search.trim() ||
      classFilter ||
      subjectFilter ||
      chapterFilter ||
      difficultyFilter ||
      typeFilter
  );

  function resetFilters() {
    setSearch("");
    setClassFilter("");
    setSubjectFilter("");
    setChapterFilter("");
    setDifficultyFilter("");
    setTypeFilter("");
    setPage(1);
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-center">
        <div className="min-w-0">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-1.5 md:block">
            <HelpCircle className="h-4 w-4 text-primary shrink-0 md:hidden" />
            <HelpCircle className="hidden md:inline-block h-4 w-4 text-indigo-500 mr-1.5" aria-hidden="true" />
            <span>Question Bank</span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-none">
            Create MCQs, True/False, and Multiple Select questions organized by subject and chapter.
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
              <span className="hidden md:inline">AI Generate Qs</span>
              <span className="md:hidden">AI</span>
            </Link>
          </Button>
          <Button
            onClick={openCreate}
            disabled={subjects.length === 0}
            className="shrink-0 max-md:h-9 max-md:px-3 max-md:text-xs"
          >
            <Plus className="h-3.5 w-3.5 md:h-4 md:w-4" />
            <span className="md:hidden">Add</span>
            <span className="hidden md:inline">Add Question</span>
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search question text..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9 max-md:h-9"
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 md:flex md:flex-wrap md:items-center">
            <select
              value={classFilter}
              onChange={(e) => {
                setClassFilter(e.target.value);
                setSubjectFilter("");
                setChapterFilter("");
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
                setChapterFilter("");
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
              value={chapterFilter}
              onChange={(e) => {
                setChapterFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by chapter"
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm md:max-w-[170px]"
            >
              <option value="">All Chapters</option>
              {filterChapters.map((ch) => (
                <option key={ch._id} value={ch._id}>
                  {ch.title}
                </option>
              ))}
            </select>
            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by question type"
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Types</option>
              <option value={QUESTION_TYPES.MCQ}>MCQ</option>
              <option value={QUESTION_TYPES.TRUE_FALSE}>True/False</option>
              <option value={QUESTION_TYPES.MULTI_SELECT}>Multi-Select</option>
            </select>
            <select
              value={difficultyFilter}
              onChange={(e) => {
                setDifficultyFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by difficulty"
              className="col-span-2 sm:col-span-1 h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Difficulties</option>
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium</option>
              <option value="HARD">Hard</option>
            </select>
            {hasActiveFilters ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="col-span-2 sm:col-span-1 h-9 px-2.5 text-xs shrink-0"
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
          icon={HelpCircle}
          title="No questions in bank"
          description="Add questions here and attach them to online tests."
          action={
            subjects.length > 0 ? (
              <Button onClick={openCreate}>
                <Plus className="h-4 w-4" />
                Add Question
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <div className="md:hidden space-y-2">
            {items.map((q) => {
              const sName =
                typeof q.subjectId === "object" ? q.subjectId?.name : "";
              const chName =
                q.chapterId && typeof q.chapterId === "object"
                  ? q.chapterId.title
                  : "";
              return (
                <button
                  key={q._id}
                  type="button"
                  onClick={() => openEdit(q)}
                  aria-label={`Edit question ${q.questionText.slice(0, 48)}`}
                  className="w-full text-left flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 shadow-sm transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="h-[72px] w-[72px] rounded-lg overflow-hidden bg-primary/10 text-primary flex flex-col items-center justify-center shrink-0">
                    {q.questionImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={q.questionImage}
                        alt="Question diagram"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <>
                        <HelpCircle className="h-5 w-5" />
                        <span className="text-[11px] font-bold mt-0.5">
                          +{q.marks}m
                        </span>
                      </>
                    )}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1 flex-wrap">
                      <Badge variant="outline">{q.type}</Badge>
                      <Badge
                        variant={
                          q.difficulty === "EASY"
                            ? "success"
                            : q.difficulty === "HARD"
                              ? "destructive"
                              : "warning"
                        }
                      >
                        {q.difficulty}
                      </Badge>
                    </div>
                    <p className="text-xs font-semibold leading-snug line-clamp-2">
                      {q.questionText}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {[sName, chName].filter(Boolean).join(" → ")} · +{q.marks}/-{q.negativeMarks}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </button>
              );
            })}
          </div>

          <Card className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Question</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Subject / Chapter</TableHead>
                  <TableHead>Marks</TableHead>
                  <TableHead>Difficulty</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((q) => {
                  const sName =
                    typeof q.subjectId === "object" ? q.subjectId?.name : "";
                  const chName =
                    q.chapterId && typeof q.chapterId === "object"
                      ? q.chapterId.title
                      : "";
                  return (
                    <TableRow key={q._id}>
                      <TableCell className="max-w-md">
                        <div className="flex items-start gap-2.5">
                          {q.questionImage ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={q.questionImage}
                              alt="Question diagram"
                              className="h-10 w-10 rounded border border-border object-cover shrink-0 mt-0.5"
                            />
                          ) : null}
                          <div className="min-w-0">
                            <p className="font-medium line-clamp-2">
                              {q.questionText}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                              <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0" />
                              Answer:{" "}
                              {q.options
                                .filter((o) => q.correctAnswers?.includes(o.id))
                                .map((o) => o.text)
                                .join(", ")}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{q.type}</Badge>
                      </TableCell>
                      <TableCell className="text-xs">
                        <p className="font-medium">{sName}</p>
                        {chName ? (
                          <p className="text-muted-foreground">{chName}</p>
                        ) : null}
                      </TableCell>
                      <TableCell className="text-xs">
                        +{q.marks} / -{q.negativeMarks}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            q.difficulty === "EASY"
                              ? "success"
                              : q.difficulty === "HARD"
                                ? "destructive"
                                : "warning"
                          }
                        >
                          {q.difficulty}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(q)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleteTarget(q)}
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
        </>
      )}

      <PaginationControls meta={meta} onPageChange={setPage} />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Question" : "Create Question"}
            </DialogTitle>
            <DialogDescription>
              Configure options, mark the correct answer(s), and assign marks.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-2.5 md:space-y-4">
            <div className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-4">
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
                    setChapterId("");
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
                  onChange={(e) => {
                    setSubjectId(e.target.value);
                    setChapterId("");
                  }}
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
              <div className="space-y-1.5 md:space-y-2">
                <Label>Chapter (optional)</Label>
                <select
                  value={chapterId}
                  onChange={(e) => setChapterId(e.target.value)}
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                >
                  <option value="">All chapters</option>
                  {subjectChapters.map((ch) => (
                    <option key={ch._id} value={ch._id}>
                      {ch.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">
              <div className="space-y-1.5 md:space-y-2 col-span-2">
                <Label>Question Type</Label>
                <select
                  value={type}
                  onChange={(e) =>
                    handleTypeChange(
                      e.target.value as "MCQ" | "TRUE_FALSE" | "MULTI_SELECT"
                    )
                  }
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                >
                  <option value="MCQ">Multiple Choice (Single)</option>
                  <option value="TRUE_FALSE">True / False</option>
                  <option value="MULTI_SELECT">Multiple Select</option>
                </select>
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label>Difficulty</Label>
                <select
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(e.target.value as "EASY" | "MEDIUM" | "HARD")
                  }
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                >
                  <option value="EASY">Easy</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HARD">Hard</option>
                </select>
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label>Marks</Label>
                <Input
                  type="number"
                  step="0.25"
                  min={0.25}
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5 md:space-y-2">
              <Label>Question Text</Label>
              <Textarea
                placeholder="Enter the question..."
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                required
              />
            </div>

            <FileUploadField
              label="Optional Question Image"
              category="questions"
              accept="image/jpeg,image/png,image/webp"
              value={imageFile}
              onUploaded={setImageFile}
            />

            <div className="space-y-1.5 md:space-y-2">
              <Label>
                Options{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  (check the correct option{type === "MULTI_SELECT" ? "s" : ""})
                </span>
              </Label>
              <div className="space-y-1.5 md:space-y-2">
                {options.map((opt, idx) => (
                  <div key={opt.id} className="flex items-center gap-2 md:gap-2.5">
                    <Checkbox
                      checked={correctAnswers.includes(opt.id)}
                      onCheckedChange={() => toggleCorrectAnswer(opt.id)}
                    />
                    <span className="w-6 text-xs font-mono uppercase text-muted-foreground">
                      {opt.id}
                    </span>
                    <Input
                      value={opt.text}
                      disabled={type === "TRUE_FALSE"}
                      placeholder={`Option ${idx + 1}`}
                      onChange={(e) => {
                        const val = e.target.value;
                        setOptions((prev) =>
                          prev.map((o) =>
                            o.id === opt.id ? { ...o, text: val } : o
                          )
                        );
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-4">
              <div className="space-y-1.5 md:space-y-2">
                <Label>Negative Marks</Label>
                <Input
                  type="number"
                  step="0.25"
                  min={0}
                  value={negativeMarks}
                  onChange={(e) => setNegativeMarks(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 md:space-y-2 md:col-span-2">
                <Label>Answer Explanation (optional)</Label>
                <Input
                  placeholder="Shown in post-test answer review..."
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                />
              </div>
            </div>

            <DialogFooter className="max-md:flex-row max-md:justify-end max-md:gap-2">
              {editing ? (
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
                {editing ? "Save Changes" : "Create Question"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Question"
        description="Delete this question from the question bank?"
        loading={deleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
