"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronRight,
  Edit,
  Layers,
  Loader2,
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
import { ENTITY_STATUS } from "@/constants/roles";
import {
  DesktopViewToggle,
  type DesktopViewMode,
} from "@/components/teacher/desktop-view-toggle";
import type { PaginationMeta } from "@/types";

interface ClassRef {
  _id: string;
  name: string;
}

interface SubjectItem {
  _id: string;
  name: string;
  description: string;
  thumbnail?: string;
  status: "ACTIVE" | "INACTIVE";
  order: number;
  classId: ClassRef | string;
  chapterCount: number;
}

interface SubjectsManagerProps {
  initialClassId?: string;
  initialSearch?: string;
}

export function SubjectsManager({
  initialClassId = "",
  initialSearch = "",
}: SubjectsManagerProps) {
  const [classes, setClasses] = useState<ClassRef[]>([]);
  const [items, setItems] = useState<SubjectItem[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [classFilter, setClassFilter] = useState(initialClassId);
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<SubjectItem | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [classId, setClassId] = useState("");
  const [order, setOrder] = useState("1");
  const [status, setStatus] = useState<"ACTIVE" | "INACTIVE">("ACTIVE");
  const [thumbnailFile, setThumbnailFile] = useState<UploadedFileValue | null>(
    null
  );
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<SubjectItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [viewMode, setViewMode] = useState<DesktopViewMode>("grid");

  useEffect(() => {
    fetch("/api/classes?limit=100")
      .then((r) => r.json())
      .then((p) => {
        if (p.success) setClasses(p.data);
      })
      .catch(() => {});
  }, []);

  const fetchSubjects = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "12",
      });
      if (search.trim()) params.set("search", search.trim());
      if (classFilter) params.set("classId", classFilter);

      const res = await fetch(`/api/subjects?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      } else {
        toast.error(payload.message || "Failed to load subjects");
      }
    } catch {
      toast.error("Network error loading subjects");
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchSubjects();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchSubjects]);

  function openCreate() {
    setEditing(null);
    setName("");
    setDescription("");
    setClassId(classFilter || classes[0]?._id || "");
    setOrder("1");
    setStatus(ENTITY_STATUS.ACTIVE);
    setThumbnailFile(null);
    setDialogOpen(true);
  }

  function openEdit(item: SubjectItem) {
    setEditing(item);
    setName(item.name);
    setDescription(item.description || "");
    const cid =
      typeof item.classId === "object" ? item.classId._id : item.classId;
    setClassId(cid);
    setOrder(String(item.order ?? 1));
    setStatus(item.status);
    setThumbnailFile(
      item.thumbnail
        ? {
            fileKey: item.thumbnail,
            fileName: "subject-thumbnail",
            fileSize: 0,
            mimeType: "image/jpeg",
          }
        : null
    );
    setDialogOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!classId) {
      toast.error("Please select a class");
      return;
    }
    setSaving(true);
    try {
      const url = editing ? `/api/subjects/${editing._id}` : "/api/subjects";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          thumbnail: thumbnailFile?.fileKey || "",
          classId,
          order: Number(order) || 0,
          status,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not save subject");
        return;
      }

      toast.success(editing ? "Subject updated" : "Subject created");
      setDialogOpen(false);
      void fetchSubjects();
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(item: SubjectItem) {
    const nextStatus =
      item.status === ENTITY_STATUS.ACTIVE
        ? ENTITY_STATUS.INACTIVE
        : ENTITY_STATUS.ACTIVE;
    const res = await fetch(`/api/subjects/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success(`Subject ${nextStatus.toLowerCase()}`);
      void fetchSubjects();
    } else {
      toast.error(payload.message || "Failed to update status");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/subjects/${deleteTarget._id}`, {
        method: "DELETE",
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Failed to delete subject");
        return;
      }
      toast.success("Subject deleted");
      setDeleteTarget(null);
      void fetchSubjects();
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-center">
        <div className="min-w-0">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-1.5 md:block">
            <BookOpen className="h-4 w-4 text-primary shrink-0 md:hidden" />
            <BookOpen className="hidden md:inline-block h-4 w-4 text-emerald-500 mr-1.5" aria-hidden="true" />
            <span>Subject Management</span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-none">
            Assign subjects to classes and manage active curriculum tracks.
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
            <span className="hidden md:inline">Add Subject</span>
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search subjects..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9 max-md:h-9"
            />
          </div>
          <div className="flex items-center gap-2">
            <select
              value={classFilter}
              onChange={(e) => {
                setClassFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by class"
              className="flex-1 md:flex-none h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Classes</option>
              {classes.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
            {search.trim() || classFilter ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearch("");
                  setClassFilter("");
                  setPage(1);
                }}
                className="h-9 px-2.5 text-xs shrink-0"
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
          icon={BookOpen}
          title="No subjects found"
          description={
            classes.length === 0
              ? "Create a class first before adding subjects."
              : "Add a subject (e.g. Mathematics, Science) to a class."
          }
          action={
            classes.length > 0 ? (
              <Button onClick={openCreate}>
                <Plus className="h-4 w-4" />
                Add Subject
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <div className="md:hidden space-y-2">
            {items.map((item) => {
              const className =
                typeof item.classId === "object" && item.classId
                  ? item.classId.name
                  : "Class";
              return (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => openEdit(item)}
                  aria-label={`Edit subject ${item.name}`}
                  className="w-full text-left flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 shadow-sm transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="h-[72px] w-[72px] rounded-lg overflow-hidden bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    {item.thumbnail ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.thumbnail}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <BookOpen className="h-6 w-6" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Badge variant="outline" className="max-w-[140px] truncate">
                        {className}
                      </Badge>
                      <Badge
                        variant={
                          item.status === "ACTIVE" ? "success" : "secondary"
                        }
                      >
                        {item.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-semibold leading-tight flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </p>
                    {item.description ? (
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {item.description}
                      </p>
                    ) : null}
                    <p className="text-[11px] text-muted-foreground">
                      {item.chapterCount} chapters · Order #{item.order}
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
                const className =
                  typeof item.classId === "object" && item.classId
                    ? item.classId.name
                    : "Class";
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
                          alt={item.name}
                          className="h-32 w-full object-cover border-b border-border"
                        />
                      ) : (
                        <div className="h-20 w-full bg-gradient-to-r from-violet-500/12 via-accent/30 to-card border-b border-border flex items-center justify-between px-4">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                            <BookOpen className="h-5 w-5" />
                          </span>
                          <Badge variant="outline">{className}</Badge>
                        </div>
                      )}
                      <CardContent className="p-4 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="outline" className="truncate max-w-[140px]">
                            {className}
                          </Badge>
                          <button
                            type="button"
                            onClick={() => void toggleStatus(item)}
                            className="cursor-pointer"
                            title="Click to toggle status"
                          >
                            <Badge
                              variant={
                                item.status === "ACTIVE" ? "success" : "secondary"
                              }
                            >
                              {item.status}
                            </Badge>
                          </button>
                        </div>
                        <h3 className="text-base font-semibold truncate">{item.name}</h3>
                        <p className="text-xs text-muted-foreground line-clamp-2 min-h-[2rem]">
                          {item.description || "Manage chapters, notes, and lectures for this subject."}
                        </p>
                        <Link
                          href={`/teacher/chapters?subjectId=${item._id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline pt-1"
                        >
                          <Layers className="h-3.5 w-3.5" />
                          {item.chapterCount} Chapters →
                        </Link>
                      </CardContent>
                    </div>
                    <div className="border-t border-border px-4 py-2.5 flex items-center justify-between gap-2 bg-muted/20">
                      <Button variant="outline" size="sm" onClick={() => openEdit(item)} className="flex-1">
                        <Edit className="h-3.5 w-3.5" />
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => setDeleteTarget(item)}
                        aria-label="Delete subject"
                      >
                        <Trash2 className="h-4 w-4" />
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
                  <TableHead>Subject</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead>Chapters</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => {
                  const className =
                    typeof item.classId === "object" && item.classId
                      ? item.classId.name
                      : "Class";
                  return (
                    <TableRow key={item._id}>
                      <TableCell>
                        <p className="font-medium">{item.name}</p>
                        {item.description ? (
                          <p className="text-xs text-muted-foreground line-clamp-1 max-w-md">
                            {item.description}
                          </p>
                        ) : null}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{className}</Badge>
                      </TableCell>
                      <TableCell>
                        <Link
                          href={`/teacher/chapters?subjectId=${item._id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {item.chapterCount}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <button
                          type="button"
                          onClick={() => void toggleStatus(item)}
                          className="cursor-pointer"
                        >
                          <Badge
                            variant={
                              item.status === "ACTIVE" ? "success" : "secondary"
                            }
                          >
                            {item.status}
                          </Badge>
                        </button>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            asChild
                            title="Manage chapters"
                          >
                            <Link href={`/teacher/chapters?subjectId=${item._id}`}>
                              <Layers className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(item)}
                            aria-label="Edit subject"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleteTarget(item)}
                            aria-label="Delete subject"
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Subject" : "Add New Subject"}
            </DialogTitle>
            <DialogDescription>
              Every subject belongs to a specific class.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-2.5 md:space-y-4">
            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="sub-class">Class</Label>
              <select
                id="sub-class"
                value={classId}
                onChange={(e) => setClassId(e.target.value)}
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
              <Label htmlFor="sub-name">Subject Name</Label>
              <Input
                id="sub-name"
                placeholder="e.g. Mathematics"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="sub-desc">Description</Label>
              <Textarea
                id="sub-desc"
                placeholder="Topics covered in this subject..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <FileUploadField
              label="Subject Thumbnail (optional)"
              category="thumbnails"
              accept="image/jpeg,image/png,image/webp"
              value={thumbnailFile}
              onUploaded={setThumbnailFile}
            />
            <div className="grid grid-cols-2 gap-2.5 md:gap-4">
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="sub-order">Order</Label>
                <Input
                  id="sub-order"
                  type="number"
                  min={0}
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="sub-status">Status</Label>
                <select
                  id="sub-status"
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as "ACTIVE" | "INACTIVE")
                  }
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>
            </div>
            <DialogFooter className="max-md:flex-wrap max-md:justify-end max-md:gap-2">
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
                    asChild
                  >
                    <Link href={`/teacher/chapters?subjectId=${editing._id}`}>
                      <Layers className="h-4 w-4" />
                      Chapters
                    </Link>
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
                {editing ? "Save Changes" : "Create Subject"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Subject"
        description={`Delete "${deleteTarget?.name}"? Subjects with existing chapters cannot be deleted until chapters are removed.`}
        loading={deleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
