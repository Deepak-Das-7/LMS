"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Download,
  Edit,
  Eye,
  FileText,
  Globe,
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
import {
  FileUploadField,
  type UploadedFileValue,
} from "@/components/common/file-upload-field";
import { NOTE_TYPES } from "@/constants/roles";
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

interface NoteItem {
  _id: string;
  title: string;
  description: string;
  type: "PDF" | "HTML";
  htmlContent?: string;
  fileKey?: string;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  thumbnail?: string;
  classId: RefDoc | string;
  subjectId: RefDoc | string;
  chapterId: RefDoc | string;
  isPublished: boolean;
  allowDownload: boolean;
}

interface NotesManagerProps {
  initialClassId?: string;
  initialSubjectId?: string;
  initialChapterId?: string;
  initialType?: string;
  initialPublished?: string;
  initialSearch?: string;
}

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function NotesManager({
  initialClassId = "",
  initialSubjectId = "",
  initialChapterId = "",
  initialType = "",
  initialPublished = "",
  initialSearch = "",
}: NotesManagerProps) {
  const [classes, setClasses] = useState<RefDoc[]>([]);
  const [subjects, setSubjects] = useState<RefDoc[]>([]);
  const [chapters, setChapters] = useState<RefDoc[]>([]);

  const [items, setItems] = useState<NoteItem[]>([]);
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
  const [chapterFilter, setChapterFilter] = useState(initialChapterId);
  const [typeFilter, setTypeFilter] = useState(initialType);
  const [publishedFilter, setPublishedFilter] = useState(initialPublished);
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<NoteItem | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"PDF" | "HTML">("PDF");
  const [htmlContent, setHtmlContent] = useState("");
  const [chapterId, setChapterId] = useState("");
  const [pdfFile, setPdfFile] = useState<UploadedFileValue | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<UploadedFileValue | null>(
    null
  );
  const [isPublished, setIsPublished] = useState(true);
  const [allowDownload, setAllowDownload] = useState(true);
  const [saving, setSaving] = useState(false);

  const [previewNote, setPreviewNote] = useState<NoteItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<NoteItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [viewMode, setViewMode] = useState<DesktopViewMode>("grid");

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

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "12",
      });
      if (search.trim()) params.set("search", search.trim());
      if (classFilter) params.set("classId", classFilter);
      if (subjectFilter) params.set("subjectId", subjectFilter);
      if (chapterFilter) params.set("chapterId", chapterFilter);
      if (typeFilter) params.set("type", typeFilter);
      if (publishedFilter) params.set("isPublished", publishedFilter);

      const res = await fetch(`/api/notes?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, subjectFilter, chapterFilter, typeFilter, publishedFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchNotes();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchNotes]);

  function openCreate() {
    setEditing(null);
    setTitle("");
    setDescription("");
    setType(NOTE_TYPES.PDF);
    setHtmlContent("");
    setPdfFile(null);
    setThumbnailFile(null);
    setChapterId(chapters[0]?._id || "");
    setIsPublished(true);
    setAllowDownload(true);
    setDialogOpen(true);
  }

  function openEdit(item: NoteItem) {
    setEditing(item);
    setTitle(item.title);
    setDescription(item.description || "");
    setType(item.type);
    setHtmlContent(item.htmlContent || "");
    setPdfFile(
      item.fileKey
        ? {
            fileKey: item.fileKey,
            fileName: item.fileName || "note.pdf",
            fileSize: item.fileSize || 0,
            mimeType: item.mimeType || "application/pdf",
          }
        : null
    );
    setThumbnailFile(
      item.thumbnail
        ? {
            fileKey: item.thumbnail,
            fileName: "note-thumbnail",
            fileSize: 0,
            mimeType: "image/jpeg",
          }
        : null
    );
    const chId =
      typeof item.chapterId === "object" ? item.chapterId._id : item.chapterId;
    setChapterId(chId);
    setIsPublished(item.isPublished);
    setAllowDownload(item.allowDownload);
    setDialogOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!chapterId) {
      toast.error("Please select a chapter");
      return;
    }
    if (type === NOTE_TYPES.PDF && !pdfFile) {
      toast.error("Please upload a PDF file");
      return;
    }

    setSaving(true);
    try {
      const url = editing ? `/api/notes/${editing._id}` : "/api/notes";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          type,
          chapterId,
          thumbnail: thumbnailFile?.fileKey || "",
          isPublished,
          allowDownload,
          ...(type === NOTE_TYPES.PDF && pdfFile ? pdfFile : { htmlContent }),
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not save note");
        return;
      }

      toast.success(editing ? "Note updated" : "Note created");
      setDialogOpen(false);
      void fetchNotes();
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(item: NoteItem) {
    const res = await fetch(`/api/notes/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !item.isPublished }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success(!item.isPublished ? "Note published" : "Note unpublished");
      void fetchNotes();
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/notes/${deleteTarget._id}`, {
        method: "DELETE",
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not delete note");
        return;
      }
      toast.success("Note deleted");
      setDeleteTarget(null);
      void fetchNotes();
    } finally {
      setDeleting(false);
    }
  }

  const filteredSubjects = classFilter
    ? subjects.filter((s) => {
        const cid = typeof s.classId === "object" ? s.classId?._id : s.classId;
        return cid === classFilter;
      })
    : subjects;

  const filteredChapters = subjectFilter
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
      typeFilter ||
      publishedFilter
  );

  function resetFilters() {
    setSearch("");
    setClassFilter("");
    setSubjectFilter("");
    setChapterFilter("");
    setTypeFilter("");
    setPublishedFilter("");
    setPage(1);
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-center">
        <div className="min-w-0">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-1.5 md:block">
            <FileText className="h-4 w-4 text-primary shrink-0 md:hidden" />
            <FileText className="hidden md:inline-block h-4 w-4 text-sky-500 mr-1.5" aria-hidden="true" />
            <span>Notes Management</span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-none">
            Upload PDF study notes or author HTML notes assigned to chapters.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" asChild className="max-md:h-9 max-md:px-2.5 max-md:text-xs">
            <Link
              href={`/teacher/ai-studio?mode=batch${
                classFilter ? `&classId=${encodeURIComponent(classFilter)}` : ""
              }${
                subjectFilter ? `&subjectId=${encodeURIComponent(subjectFilter)}` : ""
              }${
                chapterFilter ? `&chapterId=${encodeURIComponent(chapterFilter)}` : ""
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="hidden md:inline">AI Auto-Notes</span>
              <span className="md:hidden">AI</span>
            </Link>
          </Button>
          <DesktopViewToggle value={viewMode} onChange={setViewMode} />
          <Button
            onClick={openCreate}
            disabled={chapters.length === 0}
            className="shrink-0 max-md:h-9 max-md:px-3 max-md:text-xs"
          >
            <Plus className="h-3.5 w-3.5 md:h-4 md:w-4" />
            <span className="md:hidden">Add</span>
            <span className="hidden md:inline">Add Note</span>
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search notes..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9 max-md:h-9"
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:flex md:flex-wrap md:items-center">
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
              {filteredSubjects.map((s) => (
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
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm md:max-w-[180px]"
            >
              <option value="">All Chapters</option>
              {filteredChapters.map((ch) => (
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
              aria-label="Filter by note format"
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Formats</option>
              <option value={NOTE_TYPES.PDF}>PDF</option>
              <option value={NOTE_TYPES.HTML}>HTML</option>
            </select>
            <select
              value={publishedFilter}
              onChange={(e) => {
                setPublishedFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by publish status"
              className="col-span-2 sm:col-span-1 h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Statuses</option>
              <option value="true">Published</option>
              <option value="false">Draft</option>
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
          icon={FileText}
          title="No notes found"
          description="Upload PDF notes or write HTML revision notes for your chapters."
          action={
            chapters.length > 0 ? (
              <Button onClick={openCreate}>
                <Plus className="h-4 w-4" />
                Add Note
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <div className="md:hidden space-y-2">
            {items.map((item) => {
              const cName =
                typeof item.classId === "object" ? item.classId?.name : "";
              const sName =
                typeof item.subjectId === "object" ? item.subjectId?.name : "";
              const chName =
                typeof item.chapterId === "object" ? item.chapterId?.title : "";
              return (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => openEdit(item)}
                  aria-label={`Edit note ${item.title}`}
                  className="w-full text-left flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 shadow-sm transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="h-[72px] w-[72px] rounded-lg overflow-hidden bg-primary/10 text-primary flex flex-col items-center justify-center shrink-0">
                    {item.thumbnail ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    ) : item.type === "HTML" ? (
                      <>
                        <Globe className="h-5 w-5" />
                        <span className="text-[10px] font-semibold mt-0.5">
                          HTML
                        </span>
                      </>
                    ) : (
                      <>
                        <FileText className="h-5 w-5" />
                        <span className="text-[10px] font-semibold mt-0.5">
                          PDF
                        </span>
                      </>
                    )}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1 flex-wrap">
                      <Badge variant="outline">{item.type}</Badge>
                      {item.type === "PDF" && item.fileSize ? (
                        <Badge variant="secondary" className="text-[10px]">
                          {formatBytes(item.fileSize)}
                        </Badge>
                      ) : null}
                      <Badge
                        variant={item.isPublished ? "success" : "warning"}
                      >
                        {item.isPublished ? "Published" : "Draft"}
                      </Badge>
                    </div>
                    <p className="text-sm font-semibold leading-tight flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">{item.title}</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {[cName, sName, chName].filter(Boolean).join(" → ")}
                    </p>
                    {item.description ? (
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {item.description}
                      </p>
                    ) : null}
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </button>
              );
            })}
          </div>

          {viewMode === "grid" ? (
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-4">
              {items.map((item) => {
                const cName =
                  typeof item.classId === "object" ? item.classId?.name : "";
                const sName =
                  typeof item.subjectId === "object" ? item.subjectId?.name : "";
                const chName =
                  typeof item.chapterId === "object" ? item.chapterId?.title : "";
                return (
                  <Card
                    key={item._id}
                    className="overflow-hidden flex flex-col justify-between h-full hover:shadow-md transition-all"
                  >
                    <div>
                      {item.thumbnail ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="h-28 w-full object-cover border-b border-border"
                        />
                      ) : null}
                      <CardContent className="p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <Badge variant="outline">{item.type}</Badge>
                            {item.type === "PDF" && item.fileSize ? (
                              <span className="text-[11px] text-muted-foreground">
                                {formatBytes(item.fileSize)}
                              </span>
                            ) : null}
                          </div>
                          <button
                            type="button"
                            onClick={() => void togglePublish(item)}
                            className="cursor-pointer"
                            title="Toggle publish status"
                          >
                            <Badge variant={item.isPublished ? "success" : "warning"}>
                              {item.isPublished ? "Published" : "Draft"}
                            </Badge>
                          </button>
                        </div>
                        <h3 className="text-sm font-semibold line-clamp-2 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {[cName, sName, chName].filter(Boolean).join(" → ")}
                        </p>
                        {item.description ? (
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {item.description}
                          </p>
                        ) : null}
                      </CardContent>
                    </div>
                    <div className="border-t border-border px-3 py-2 flex items-center gap-1.5 bg-muted/20">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="flex-1 h-8 text-xs"
                        onClick={() => setPreviewNote(item)}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Preview
                      </Button>
                      {item.type === "PDF" ? (
                        <Button variant="ghost" size="icon" className="h-8 w-8" asChild title="Download">
                          <a href={`/api/notes/${item._id}/file?download=1`}>
                            <Download className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                      ) : null}
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => openEdit(item)}
                        title="Edit"
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => setDeleteTarget(item)}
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
                  <TableHead>Note</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => {
                  const cName =
                    typeof item.classId === "object" ? item.classId?.name : "";
                  const sName =
                    typeof item.subjectId === "object" ? item.subjectId?.name : "";
                  const chName =
                    typeof item.chapterId === "object" ? item.chapterId?.title : "";

                  return (
                    <TableRow key={item._id}>
                      <TableCell>
                        <p className="font-medium">{item.title}</p>
                        {item.description ? (
                          <p className="text-xs text-muted-foreground line-clamp-1 max-w-md">
                            {item.description}
                          </p>
                        ) : null}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          <Badge variant="outline">{item.type}</Badge>
                          {item.type === "PDF" && item.fileSize ? (
                            <span className="text-[11px] text-muted-foreground">
                              {formatBytes(item.fileSize)}
                            </span>
                          ) : null}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-xs text-muted-foreground">
                          {cName} → {sName} →{" "}
                          <span className="text-foreground font-medium">
                            {chName}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <button
                          type="button"
                          onClick={() => void togglePublish(item)}
                          className="cursor-pointer"
                        >
                          <Badge
                            variant={item.isPublished ? "success" : "warning"}
                          >
                            {item.isPublished ? "Published" : "Draft"}
                          </Badge>
                        </button>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setPreviewNote(item)}
                            title="Preview"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {item.type === "PDF" ? (
                            <Button variant="ghost" size="icon" asChild title="Download">
                              <a href={`/api/notes/${item._id}/file?download=1`}>
                                <Download className="h-4 w-4" />
                              </a>
                            </Button>
                          ) : null}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(item)}
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleteTarget(item)}
                            title="Delete"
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

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Note" : "Add New Note"}</DialogTitle>
            <DialogDescription>
              Upload a PDF document or create formatted HTML study notes.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-2.5 md:space-y-4">
            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="note-ch">Chapter</Label>
              <select
                id="note-ch"
                value={chapterId}
                onChange={(e) => setChapterId(e.target.value)}
                className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                required
              >
                <option value="">Select chapter</option>
                {chapters.map((ch) => {
                  const cName =
                    typeof ch.classId === "object" ? ch.classId?.name : "";
                  const sName =
                    typeof ch.subjectId === "object" ? ch.subjectId?.name : "";
                  return (
                    <option key={ch._id} value={ch._id}>
                      {[cName, sName, ch.title].filter(Boolean).join(" — ")}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3 md:gap-4">
              <div className="md:col-span-2 space-y-1.5 md:space-y-2">
                <Label htmlFor="note-title">Title</Label>
                <Input
                  id="note-title"
                  placeholder="e.g. Chapter 1 Formula Sheet"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="note-type">Format</Label>
                <select
                  id="note-type"
                  value={type}
                  onChange={(e) => setType(e.target.value as "PDF" | "HTML")}
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                >
                  <option value="PDF">PDF Upload</option>
                  <option value="HTML">HTML Note</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="note-desc">Description</Label>
              <Textarea
                id="note-desc"
                placeholder="Brief overview of what these notes cover..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <FileUploadField
              label="Optional Thumbnail Image"
              category="thumbnails"
              accept="image/jpeg,image/png,image/webp"
              value={thumbnailFile}
              onUploaded={setThumbnailFile}
            />

            {type === "PDF" ? (
              <FileUploadField
                label="Upload PDF File (max 25 MB)"
                category="notes"
                accept="application/pdf,.pdf"
                value={pdfFile}
                onUploaded={setPdfFile}
                helperText="Select a PDF document to upload"
              />
            ) : (
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="note-html">HTML Note Content</Label>
                <Textarea
                  id="note-html"
                  className="min-h-[120px] md:min-h-[160px] font-mono text-xs"
                  placeholder="<h2>Key Concepts</h2><p>Write formatted HTML notes...</p>"
                  value={htmlContent}
                  onChange={(e) => setHtmlContent(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="flex flex-wrap gap-4 md:gap-6 pt-0.5 md:pt-1">
              <div className="flex items-center gap-2 md:gap-2.5">
                <Switch
                  id="note-pub"
                  checked={isPublished}
                  onCheckedChange={setIsPublished}
                />
                <Label htmlFor="note-pub">Publish to students</Label>
              </div>
              {type === "PDF" ? (
                <div className="flex items-center gap-2 md:gap-2.5">
                  <Switch
                    id="note-dl"
                    checked={allowDownload}
                    onCheckedChange={setAllowDownload}
                  />
                  <Label htmlFor="note-dl">Allow PDF download</Label>
                </div>
              ) : null}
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
                      setPreviewNote(editing);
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
                {editing ? "Save Changes" : "Save Note"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog
        open={Boolean(previewNote)}
        onOpenChange={(open) => !open && setPreviewNote(null)}
      >
        <DialogContent className="max-w-5xl">
          <DialogHeader>
            <DialogTitle>{previewNote?.title}</DialogTitle>
            <DialogDescription>{previewNote?.description}</DialogDescription>
          </DialogHeader>
          {previewNote?.type === "PDF" ? (
            <>
              <iframe
                src={`/api/notes/${previewNote._id}/file`}
                title={previewNote.title}
                className="h-[60vh] md:h-[75vh] w-full rounded-lg border border-border bg-white"
              />
              <div className="flex justify-end">
                <Button variant="outline" size="sm" asChild>
                  <a href={`/api/notes/${previewNote._id}/file?download=1`}>
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                </Button>
              </div>
            </>
          ) : (
            <div
              className="lms-note-prose rounded-lg border border-border p-3 md:p-8 max-h-[70vh] md:max-h-[75vh] overflow-y-auto"
              dangerouslySetInnerHTML={{
                __html: previewNote?.htmlContent || "",
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Note"
        description={`Delete "${deleteTarget?.title}" permanently?`}
        loading={deleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
