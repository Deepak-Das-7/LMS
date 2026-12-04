"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Download,
  Edit,
  Eye,
  FileText,
  Loader2,
  Plus,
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
import { NOTE_TYPES } from "@/constants/roles";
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

export function NotesManager() {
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
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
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

  useEffect(() => {
    Promise.all([
      fetch("/api/classes?limit=100").then((r) => r.json()),
      fetch("/api/subjects?limit=100").then((r) => r.json()),
      fetch("/api/chapters?limit=200").then((r) => r.json()),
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

      const res = await fetch(`/api/notes?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, subjectFilter]);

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

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notes Management</h1>
          <p className="text-sm text-muted-foreground">
            Upload PDF study notes or author HTML notes assigned to chapters.
          </p>
        </div>
        <Button onClick={openCreate} disabled={chapters.length === 0}>
          <Plus className="h-4 w-4" />
          Add Note
        </Button>
      </div>

      <Card>
        <CardContent className="p-4 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search notes..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9"
            />
          </div>
          <select
            value={classFilter}
            onChange={(e) => {
              setClassFilter(e.target.value);
              setSubjectFilter("");
              setPage(1);
            }}
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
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
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
          >
            <option value="">All Subjects</option>
            {filteredSubjects.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>
        </CardContent>
      </Card>

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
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
        <Card>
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
                      <Badge variant="outline">{item.type}</Badge>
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
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="note-ch">Chapter</Label>
              <select
                id="note-ch"
                value={chapterId}
                onChange={(e) => setChapterId(e.target.value)}
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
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

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2 space-y-2">
                <Label htmlFor="note-title">Title</Label>
                <Input
                  id="note-title"
                  placeholder="e.g. Chapter 1 Formula Sheet"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="note-type">Format</Label>
                <select
                  id="note-type"
                  value={type}
                  onChange={(e) => setType(e.target.value as "PDF" | "HTML")}
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="PDF">PDF Upload</option>
                  <option value="HTML">HTML Note</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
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
              <div className="space-y-2">
                <Label htmlFor="note-html">HTML Note Content</Label>
                <Textarea
                  id="note-html"
                  className="min-h-[160px] font-mono text-xs"
                  placeholder="<h2>Key Concepts</h2><p>Write formatted HTML notes...</p>"
                  value={htmlContent}
                  onChange={(e) => setHtmlContent(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="flex flex-wrap gap-6 pt-1">
              <div className="flex items-center gap-2.5">
                <Switch
                  id="note-pub"
                  checked={isPublished}
                  onCheckedChange={setIsPublished}
                />
                <Label htmlFor="note-pub">Publish to students</Label>
              </div>
              {type === "PDF" ? (
                <div className="flex items-center gap-2.5">
                  <Switch
                    id="note-dl"
                    checked={allowDownload}
                    onCheckedChange={setAllowDownload}
                  />
                  <Label htmlFor="note-dl">Allow PDF download</Label>
                </div>
              ) : null}
            </div>

            <DialogFooter>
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
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{previewNote?.title}</DialogTitle>
            <DialogDescription>{previewNote?.description}</DialogDescription>
          </DialogHeader>
          {previewNote?.type === "PDF" ? (
            <iframe
              src={`/api/notes/${previewNote._id}/file`}
              title={previewNote.title}
              className="h-[65vh] w-full rounded-lg border border-border"
            />
          ) : (
            <div
              className="prose prose-sm dark:prose-invert max-w-none rounded-lg border border-border p-4 max-h-[65vh] overflow-y-auto"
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
