"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Download,
  Edit,
  Eye,
  Library,
  Loader2,
  Lock,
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

export function BooksManager() {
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
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("");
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

  useEffect(() => {
    Promise.all([
      fetch("/api/classes?limit=100").then((r) => r.json()),
      fetch("/api/subjects?limit=100").then((r) => r.json()),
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

      const res = await fetch(`/api/books?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter]);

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

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Books Management</h1>
          <p className="text-sm text-muted-foreground">
            Upload reference books and textbooks with read-only or downloadable permissions.
          </p>
        </div>
        <Button onClick={openCreate} disabled={classes.length === 0}>
          <Plus className="h-4 w-4" />
          Add Book
        </Button>
      </div>

      <Card>
        <CardContent className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by title or author..."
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
        </CardContent>
      </Card>

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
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
        <Card>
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
                      <p className="font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.author} · {item.language}
                      </p>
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

      <PaginationControls meta={meta} onPageChange={setPage} />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Book" : "Add Educational Book"}</DialogTitle>
            <DialogDescription>
              Upload a textbook PDF and configure student download permissions.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="bk-class">Class</Label>
                <select
                  id="bk-class"
                  value={classId}
                  onChange={(e) => {
                    setClassId(e.target.value);
                    setSubjectId("");
                  }}
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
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
              <div className="space-y-2">
                <Label htmlFor="bk-subject">Subject (optional)</Label>
                <select
                  id="bk-subject"
                  value={subjectId}
                  onChange={(e) => setSubjectId(e.target.value)}
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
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

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="bk-title">Book Title</Label>
                <Input
                  id="bk-title"
                  placeholder="e.g. NCERT Mathematics Class 10"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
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

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="bk-pub">Publisher (optional)</Label>
                <Input
                  id="bk-pub"
                  value={publisher}
                  onChange={(e) => setPublisher(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bk-lang">Language</Label>
                <Input
                  id="bk-lang"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bk-desc">Description</Label>
              <Textarea
                id="bk-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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

            <div className="flex flex-wrap gap-6 pt-1">
              <div className="flex items-center gap-2.5">
                <Switch
                  id="bk-published"
                  checked={isPublished}
                  onCheckedChange={setIsPublished}
                />
                <Label htmlFor="bk-published">Publish to students</Label>
              </div>
              <div className="flex items-center gap-2.5">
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
                <div className="flex items-center gap-2.5">
                  <Switch
                    id="bk-dl"
                    checked={allowDownload}
                    onCheckedChange={setAllowDownload}
                  />
                  <Label htmlFor="bk-dl">Allow download</Label>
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
            <iframe
              src={`/api/books/${previewBook._id}/file`}
              title={previewBook.title}
              className="h-[65vh] w-full rounded-lg border border-border"
            />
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
