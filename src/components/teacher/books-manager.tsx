"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ChevronRight,
  Download,
  Edit,
  Eye,
  Library,
  Loader2,
  Lock,
  Plus,
  RotateCcw,
  Search,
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
import {
  DesktopViewToggle,
  type DesktopViewMode,
} from "@/components/teacher/desktop-view-toggle";
import type { PaginationMeta } from "@/types";

interface RefDoc {
  _id: string;
  name: string;
  classId?: RefDoc | string;
}

interface BookItem {
  _id: string;
  title: string;
  author: string;
  publisher?: string;
  language: string;
  description: string;
  coverImage?: string;
  fileKey: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  classId: RefDoc | string;
  subjectId?: RefDoc | string;
  allowDownload: boolean;
  isRestricted: boolean;
  isPublished: boolean;
}

interface BooksManagerProps {
  initialClassId?: string;
  initialSubjectId?: string;
  initialLanguage?: string;
  initialPublished?: string;
  initialSearch?: string;
}

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function BooksManager({
  initialClassId = "",
  initialSubjectId = "",
  initialLanguage = "",
  initialPublished = "",
  initialSearch = "",
}: BooksManagerProps) {
  const [classes, setClasses] = useState<RefDoc[]>([]);
  const [subjects, setSubjects] = useState<RefDoc[]>([]);
  const [items, setItems] = useState<BookItem[]>([]);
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
  const [languageFilter, setLanguageFilter] = useState(initialLanguage);
  const [publishedFilter, setPublishedFilter] = useState(initialPublished);
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<BookItem | null>(null);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publisher, setPublisher] = useState("");
  const [language, setLanguage] = useState("English");
  const [description, setDescription] = useState("");
  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [pdfFile, setPdfFile] = useState<UploadedFileValue | null>(null);
  const [coverFile, setCoverFile] = useState<UploadedFileValue | null>(null);
  const [allowDownload, setAllowDownload] = useState(true);
  const [isRestricted, setIsRestricted] = useState(false);
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const [previewBook, setPreviewBook] = useState<BookItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BookItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [viewMode, setViewMode] = useState<DesktopViewMode>("grid");

  useEffect(() => {
    Promise.all([
      fetch("/api/classes?limit=100").then((r) => r.json()),
      fetch("/api/subjects?limit=200").then((r) => r.json()),
    ])
      .then(([c, s]) => {
        if (c.success) setClasses(c.data);
        if (s.success) setSubjects(s.data);
      })
      .catch(() => {});
  }, []);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "12",
      });
      if (search.trim()) params.set("search", search.trim());
      if (classFilter) params.set("classId", classFilter);
      if (subjectFilter) params.set("subjectId", subjectFilter);
      if (languageFilter) params.set("language", languageFilter);
      if (publishedFilter) params.set("isPublished", publishedFilter);

      const res = await fetch(`/api/books?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, subjectFilter, languageFilter, publishedFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchBooks();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchBooks]);

  function openCreate() {
    setEditing(null);
    setTitle("");
    setAuthor("");
    setPublisher("");
    setLanguage("English");
    setDescription("");
    setClassId(classes[0]?._id || "");
    setSubjectId("");
    setPdfFile(null);
    setCoverFile(null);
    setAllowDownload(true);
    setIsRestricted(false);
    setIsPublished(true);
    setDialogOpen(true);
  }

  function openEdit(item: BookItem) {
    setEditing(item);
    setTitle(item.title);
    setAuthor(item.author);
    setPublisher(item.publisher || "");
    setLanguage(item.language || "English");
    setDescription(item.description || "");
    setClassId(typeof item.classId === "object" ? item.classId._id : item.classId);
    setSubjectId(
      item.subjectId
        ? typeof item.subjectId === "object"
          ? item.subjectId._id
          : item.subjectId
        : ""
    );
    setPdfFile({
      fileKey: item.fileKey,
      fileName: item.fileName,
      fileSize: item.fileSize,
      mimeType: item.mimeType,
    });
    setCoverFile(
      item.coverImage
        ? {
            fileKey: item.coverImage,
            fileName: "cover-image",
            fileSize: 0,
            mimeType: "image/jpeg",
          }
        : null
    );
    setAllowDownload(item.allowDownload);
    setIsRestricted(item.isRestricted);
    setIsPublished(item.isPublished);
    setDialogOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!classId || !pdfFile) {
      toast.error("Please select a class and upload the book PDF");
      return;
    }

    setSaving(true);
    try {
      const url = editing ? `/api/books/${editing._id}` : "/api/books";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          author: author.trim(),
          publisher: publisher.trim(),
          language: language.trim(),
          description: description.trim(),
          classId,
          subjectId: subjectId || "",
          coverImage: coverFile?.fileKey || "",
          ...pdfFile,
          allowDownload: isRestricted ? false : allowDownload,
          isRestricted,
          isPublished,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not save book");
        return;
      }

      toast.success(editing ? "Book updated" : "Book added");
      setDialogOpen(false);
      void fetchBooks();
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(item: BookItem) {
    const res = await fetch(`/api/books/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !item.isPublished }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success(!item.isPublished ? "Book published" : "Book unpublished");
      void fetchBooks();
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/books/${deleteTarget._id}`, {
        method: "DELETE",
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Failed to delete book");
        return;
      }
      toast.success("Book deleted");
      setDeleteTarget(null);
      void fetchBooks();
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

  const languageOptions = Array.from(
    new Set([
      "English",
      "Hindi",
      "Sanskrit",
      ...items.map((i) => i.language).filter(Boolean),
    ])
  );

  const hasActiveFilters = Boolean(
    search.trim() ||
      classFilter ||
      subjectFilter ||
      languageFilter ||
      publishedFilter
  );

  function resetFilters() {
    setSearch("");
    setClassFilter("");
    setSubjectFilter("");
    setLanguageFilter("");
    setPublishedFilter("");
    setPage(1);
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-center">
        <div className="min-w-0">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-1.5 md:block">
            <Library className="h-4 w-4 text-primary shrink-0 md:hidden" />
            <Library className="hidden md:inline-block h-4 w-4 text-teal-500 mr-1.5" aria-hidden="true" />
            <span>Books Management</span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-none">
            Upload reference books and textbooks with read-only or downloadable permissions.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <DesktopViewToggle value={viewMode} onChange={setViewMode} />
          <Button
            onClick={openCreate}
            disabled={classes.length === 0}
            className="shrink-0 max-md:h-9 max-md:px-3 max-md:text-xs"
          >
            <Plus className="h-3.5 w-3.5 md:h-4 md:w-4" />
            <span className="md:hidden">Add</span>
            <span className="hidden md:inline">Add Book</span>
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by title or author..."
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
              value={languageFilter}
              onChange={(e) => {
                setLanguageFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by language"
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Languages</option>
              {languageOptions.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
            <select
              value={publishedFilter}
              onChange={(e) => {
                setPublishedFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by publish status"
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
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
          icon={Library}
          title="No books uploaded"
          description="Upload textbook PDFs and assign them to classes and subjects."
          action={
            classes.length > 0 ? (
              <Button onClick={openCreate}>
                <Plus className="h-4 w-4" />
                Add Book
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <div className="md:hidden space-y-2">
            {items.map((item) => {
              const cName =
                typeof item.classId === "object" ? item.classId.name : "";
              const sName =
                item.subjectId && typeof item.subjectId === "object"
                  ? item.subjectId.name
                  : "";
              const readOnly = item.isRestricted || !item.allowDownload;
              return (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => openEdit(item)}
                  aria-label={`Edit book ${item.title}`}
                  className="w-full text-left flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 shadow-sm transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="h-[72px] w-[72px] rounded-lg overflow-hidden bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    {item.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Library className="h-6 w-6" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1 flex-wrap">
                      {cName ? (
                        <Badge variant="outline" className="max-w-[95px] truncate">
                          {cName}
                        </Badge>
                      ) : null}
                      <Badge variant={readOnly ? "warning" : "outline"}>
                        {readOnly ? "Read Only" : "Download"}
                      </Badge>
                      <Badge
                        variant={item.isPublished ? "success" : "warning"}
                      >
                        {item.isPublished ? "Published" : "Draft"}
                      </Badge>
                    </div>
                    <p className="text-sm font-semibold leading-tight flex items-center gap-1">
                      <Library className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">{item.title}</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {item.author} · {item.language}
                      {sName ? ` · ${sName}` : ""}
                    </p>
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
                  typeof item.classId === "object" ? item.classId.name : "";
                const sName =
                  item.subjectId && typeof item.subjectId === "object"
                    ? item.subjectId.name
                    : "";
                const readOnly = item.isRestricted || !item.allowDownload;
                return (
                  <Card
                    key={item._id}
                    className="overflow-hidden flex flex-col justify-between h-full hover:shadow-md transition-all"
                  >
                    <div>
                      {item.coverImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.coverImage}
                          alt={item.title}
                          className="h-36 w-full object-cover border-b border-border"
                        />
                      ) : (
                        <div className="h-20 w-full bg-gradient-to-r from-emerald-500/12 via-accent/30 to-card border-b border-border flex items-center justify-between px-4">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                            <Library className="h-5 w-5" />
                          </span>
                          <Badge variant={readOnly ? "warning" : "outline"}>
                            {readOnly ? "Read Only" : "Download"}
                          </Badge>
                        </div>
                      )}
                      <CardContent className="p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap gap-1">
                            {cName ? <Badge variant="outline">{cName}</Badge> : null}
                            {sName ? <Badge variant="secondary">{sName}</Badge> : null}
                          </div>
                          <button
                            type="button"
                            onClick={() => void togglePublish(item)}
                            className="cursor-pointer shrink-0"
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
                        <p className="text-xs text-muted-foreground truncate">
                          {item.author} · {item.language}
                          {item.fileSize ? ` · ${formatBytes(item.fileSize)}` : ""}
                        </p>
                      </CardContent>
                    </div>
                    <div className="border-t border-border px-3 py-2 flex items-center gap-1.5 bg-muted/20">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="flex-1 h-8 text-xs"
                        onClick={() => setPreviewBook(item)}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Read
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8" asChild title="Download">
                        <a href={`/api/books/${item._id}/file?download=1`}>
                          <Download className="h-3.5 w-3.5" />
                        </a>
                      </Button>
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
                  <TableHead>Book</TableHead>
                  <TableHead>Class / Subject</TableHead>
                  <TableHead>Access</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => {
                  const cName =
                    typeof item.classId === "object" ? item.classId.name : "";
                  const sName =
                    item.subjectId && typeof item.subjectId === "object"
                      ? item.subjectId.name
                      : "";
                  return (
                    <TableRow key={item._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {item.coverImage ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={item.coverImage}
                              alt={item.title}
                              className="h-11 w-8 rounded object-cover border border-border shrink-0"
                            />
                          ) : null}
                          <div className="min-w-0">
                            <p className="font-medium truncate max-w-xs">
                              {item.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {item.author}
                              {item.publisher ? ` · ${item.publisher}` : ""} ·{" "}
                              {item.language}
                              {item.fileSize
                                ? ` · ${formatBytes(item.fileSize)}`
                                : ""}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="outline">{cName}</Badge>
                          {sName ? <Badge variant="secondary">{sName}</Badge> : null}
                        </div>
                      </TableCell>
                      <TableCell>
                        {item.isRestricted || !item.allowDownload ? (
                          <Badge variant="warning" className="gap-1">
                            <Lock className="h-3 w-3" />
                            Read Only
                          </Badge>
                        ) : (
                          <Badge variant="outline">Downloadable</Badge>
                        )}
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
                            onClick={() => setPreviewBook(item)}
                            title="Read PDF"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" asChild title="Download">
                            <a href={`/api/books/${item._id}/file?download=1`}>
                              <Download className="h-4 w-4" />
                            </a>
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(item)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleteTarget(item)}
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Book" : "Add Educational Book"}</DialogTitle>
            <DialogDescription>
              Upload a textbook PDF and configure student download permissions.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-2.5 md:space-y-4">
            <div className="grid grid-cols-2 gap-2.5 md:gap-4">
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="bk-class">Class</Label>
                <select
                  id="bk-class"
                  value={classId}
                  onChange={(e) => {
                    setClassId(e.target.value);
                    setSubjectId("");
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
                <Label htmlFor="bk-subject">Subject (optional)</Label>
                <select
                  id="bk-subject"
                  value={subjectId}
                  onChange={(e) => setSubjectId(e.target.value)}
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                >
                  <option value="">General / All Subjects</option>
                  {classSubjects.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-4">
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="bk-title">Book Title</Label>
                <Input
                  id="bk-title"
                  placeholder="e.g. NCERT Mathematics Class 10"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="bk-author">Author</Label>
                <Input
                  id="bk-author"
                  placeholder="e.g. R.D. Sharma"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 md:gap-4">
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="bk-pub">Publisher (optional)</Label>
                <Input
                  id="bk-pub"
                  value={publisher}
                  onChange={(e) => setPublisher(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="bk-lang">Language</Label>
                <Input
                  id="bk-lang"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="bk-desc">Description</Label>
              <Textarea
                id="bk-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-4">
              <FileUploadField
                label="Book PDF (max 25 MB)"
                category="books"
                accept="application/pdf,.pdf"
                value={pdfFile}
                onUploaded={setPdfFile}
              />
              <FileUploadField
                label="Cover Image (optional)"
                category="thumbnails"
                accept="image/jpeg,image/png,image/webp"
                value={coverFile}
                onUploaded={setCoverFile}
              />
            </div>

            <div className="flex flex-wrap gap-3 md:gap-6 pt-0.5 md:pt-1">
              <div className="flex items-center gap-2 md:gap-2.5">
                <Switch
                  id="bk-published"
                  checked={isPublished}
                  onCheckedChange={setIsPublished}
                />
                <Label htmlFor="bk-published">Publish to students</Label>
              </div>
              <div className="flex items-center gap-2 md:gap-2.5">
                <Switch
                  id="bk-restricted"
                  checked={isRestricted}
                  onCheckedChange={(checked) => {
                    setIsRestricted(checked);
                    if (checked) setAllowDownload(false);
                  }}
                />
                <Label htmlFor="bk-restricted">Copyright restricted (no download)</Label>
              </div>
              {!isRestricted ? (
                <div className="flex items-center gap-2 md:gap-2.5">
                  <Switch
                    id="bk-dl"
                    checked={allowDownload}
                    onCheckedChange={setAllowDownload}
                  />
                  <Label htmlFor="bk-dl">Allow download</Label>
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
                      setPreviewBook(editing);
                    }}
                  >
                    <Eye className="h-4 w-4" />
                    Read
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
                {editing ? "Save Changes" : "Add Book"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(previewBook)}
        onOpenChange={(open) => !open && setPreviewBook(null)}
      >
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{previewBook?.title}</DialogTitle>
            <DialogDescription>
              {previewBook?.author} · {previewBook?.language}
            </DialogDescription>
          </DialogHeader>
          {previewBook ? (
            <>
              <iframe
                src={`/api/books/${previewBook._id}/file`}
                title={previewBook.title}
                className="h-[55vh] md:h-[65vh] w-full rounded-lg border border-border"
              />
              <div className="flex justify-end">
                <Button variant="outline" size="sm" asChild>
                  <a href={`/api/books/${previewBook._id}/file?download=1`}>
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Book"
        description={`Delete "${deleteTarget?.title}" permanently?`}
        loading={deleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
