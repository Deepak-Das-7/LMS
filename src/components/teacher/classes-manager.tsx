"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronRight,
  Edit,
  GraduationCap,
  Loader2,
  Plus,
  Search,
  Trash2,
  Users,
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

interface ClassItem {
  _id: string;
  name: string;
  slug: string;
  description: string;
  thumbnail?: string;
  status: "ACTIVE" | "INACTIVE";
  order: number;
  aiTutorEnabled?: boolean;
  subjectCount: number;
  studentCount: number;
}

export function ClassesManager() {
  const [items, setItems] = useState<ClassItem[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<ClassItem | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [order, setOrder] = useState("1");
  const [status, setStatus] = useState<"ACTIVE" | "INACTIVE">("ACTIVE");
  const [aiTutorEnabled, setAiTutorEnabled] = useState(true);
  const [thumbnailFile, setThumbnailFile] = useState<UploadedFileValue | null>(
    null
  );
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<ClassItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [viewMode, setViewMode] = useState<DesktopViewMode>("grid");

  const fetchClasses = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "12",
      });
      if (search.trim()) params.set("search", search.trim());
      if (statusFilter) params.set("status", statusFilter);

      const res = await fetch(`/api/classes?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      } else {
        toast.error(payload.message || "Failed to load classes");
      }
    } catch {
      toast.error("Network error loading classes");
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchClasses();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchClasses]);

  function openCreate() {
    setEditing(null);
    setName("");
    setDescription("");
    setOrder(String(meta.total + 1));
    setStatus(ENTITY_STATUS.ACTIVE);
    setAiTutorEnabled(true);
    setThumbnailFile(null);
    setDialogOpen(true);
  }

  function openEdit(item: ClassItem) {
    setEditing(item);
    setName(item.name);
    setDescription(item.description || "");
    setOrder(String(item.order ?? 0));
    setStatus(item.status);
    setAiTutorEnabled(item.aiTutorEnabled !== false);
    setThumbnailFile(
      item.thumbnail
        ? {
            fileKey: item.thumbnail,
            fileName: "class-thumbnail",
            fileSize: 0,
            mimeType: "image/jpeg",
          }
        : null
    );
    setDialogOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) {
      toast.error("Class name must be at least 2 characters");
      return;
    }

    setSaving(true);
    try {
      const url = editing ? `/api/classes/${editing._id}` : "/api/classes";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          thumbnail: thumbnailFile?.fileKey || "",
          order: Number(order) || 0,
          status,
          aiTutorEnabled,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not save class");
        return;
      }

      toast.success(editing ? "Class updated" : "Class created");
      setDialogOpen(false);
      void fetchClasses();
    } catch {
      toast.error("Error saving class");
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(item: ClassItem) {
    const nextStatus =
      item.status === ENTITY_STATUS.ACTIVE
        ? ENTITY_STATUS.INACTIVE
        : ENTITY_STATUS.ACTIVE;
    const res = await fetch(`/api/classes/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success(`Class ${nextStatus.toLowerCase()}`);
      void fetchClasses();
    } else {
      toast.error(payload.message || "Failed to update status");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/classes/${deleteTarget._id}`, {
        method: "DELETE",
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Failed to delete class");
        return;
      }
      toast.success("Class deleted");
      setDeleteTarget(null);
      void fetchClasses();
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-center">
        <div className="min-w-0">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-1.5 md:block">
            <GraduationCap className="h-4 w-4 text-primary shrink-0 md:hidden" />
            <GraduationCap className="hidden md:inline-block h-4 w-4 text-violet-500 mr-1.5" aria-hidden="true" />
            <span>Class Management</span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-none">
            Create classes, manage their status, and monitor enrolled students.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <DesktopViewToggle value={viewMode} onChange={setViewMode} />
          <Button
            onClick={openCreate}
            className="shrink-0 max-md:h-9 max-md:px-3 max-md:text-xs"
          >
            <Plus className="h-3.5 w-3.5 md:h-4 md:w-4" />
            <span className="md:hidden">Add</span>
            <span className="hidden md:inline">Add Class</span>
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search classes..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9 max-md:h-9"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
          >
            <option value="">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </CardContent>
      </Card>

      {loading ? (
        <div className="space-y-2 md:space-y-3">
          <Skeleton className="h-16 md:h-14 w-full" />
          <Skeleton className="h-16 md:h-14 w-full" />
          <Skeleton className="h-16 md:h-14 w-full" />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={GraduationCap}
          title="No classes found"
          description="Create your first academic class (e.g. Class 10) to start adding subjects and enrolling students."
          action={
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              Create Class
            </Button>
          }
        />
      ) : (
        <>
          <div className="md:hidden space-y-2">
            {items.map((item) => (
              <button
                key={item._id}
                type="button"
                onClick={() => openEdit(item)}
                aria-label={`Edit class ${item.name}`}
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
                    <GraduationCap className="h-6 w-6" />
                  )}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Badge variant="outline" className="font-mono">
                      #{item.order}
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
                    <GraduationCap className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span className="truncate">{item.name}</span>
                  </p>
                  {item.description ? (
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {item.description}
                    </p>
                  ) : null}
                  <p className="text-[11px] text-muted-foreground">
                    {item.subjectCount} subjects · {item.studentCount} students
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
              </button>
            ))}
          </div>

          {viewMode === "grid" ? (
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-4">
              {items.map((item) => (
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
                      <div className="h-20 w-full bg-gradient-to-r from-primary/12 via-accent/35 to-card border-b border-border flex items-center px-4">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                          <GraduationCap className="h-5 w-5" />
                        </span>
                      </div>
                    )}
                    <CardContent className="p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="outline" className="font-mono text-xs">
                          #{item.order}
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
                        {item.description || "Structured academic class and syllabus track."}
                      </p>
                      <div className="flex items-center gap-3 text-xs pt-1">
                        <Link
                          href={`/teacher/subjects?classId=${item._id}`}
                          className="font-medium text-primary hover:underline inline-flex items-center gap-1"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          {item.subjectCount} Subjects
                        </Link>
                        <Link
                          href={`/teacher/students?classId=${item._id}`}
                          className="font-medium text-muted-foreground hover:text-primary hover:underline inline-flex items-center gap-1"
                        >
                          <Users className="h-3.5 w-3.5" />
                          {item.studentCount} Students
                        </Link>
                      </div>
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
                      aria-label="Delete class"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
          <Card className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Class Name</TableHead>
                  <TableHead>Subjects</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item._id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      #{item.order}
                    </TableCell>
                    <TableCell>
                      <p className="font-medium">{item.name}</p>
                      {item.description ? (
                        <p className="text-xs text-muted-foreground line-clamp-1 max-w-md">
                          {item.description}
                        </p>
                      ) : null}
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/teacher/subjects?classId=${item._id}`}
                        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                      >
                        {item.subjectCount}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/teacher/students?classId=${item._id}`}
                        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                      >
                        {item.studentCount}
                      </Link>
                    </TableCell>
                    <TableCell>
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
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          asChild
                          title="Manage subjects in class"
                        >
                          <Link href={`/teacher/subjects?classId=${item._id}`}>
                            <BookOpen className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          asChild
                          title="View class students"
                        >
                          <Link href={`/teacher/students?classId=${item._id}`}>
                            <Users className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEdit(item)}
                          aria-label="Edit class"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive"
                          onClick={() => setDeleteTarget(item)}
                          aria-label="Delete class"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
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
            <DialogTitle>{editing ? "Edit Class" : "Create New Class"}</DialogTitle>
            <DialogDescription>
              Organize subjects, chapters, and student enrollments under this class.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-2.5 md:space-y-4">
            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="cls-name">Class Name</Label>
              <Input
                id="cls-name"
                placeholder="e.g. Class 10"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="cls-desc">Description</Label>
              <Textarea
                id="cls-desc"
                placeholder="Curriculum summary..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <FileUploadField
              label="Class Thumbnail (optional)"
              category="thumbnails"
              accept="image/jpeg,image/png,image/webp"
              value={thumbnailFile}
              onUploaded={setThumbnailFile}
            />
            <div className="grid grid-cols-2 gap-2.5 md:gap-4">
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="cls-order">Display Order</Label>
                <Input
                  id="cls-order"
                  type="number"
                  min={0}
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="cls-status">Status</Label>
                <select
                  id="cls-status"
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
            <label className="flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs md:text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={aiTutorEnabled}
                onChange={(e) => setAiTutorEnabled(e.target.checked)}
              />
              <span>Allow Students to use AI Tutor in this Class</span>
            </label>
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
                    <Link href={`/teacher/subjects?classId=${editing._id}`}>
                      <BookOpen className="h-4 w-4" />
                      Subjects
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
                {editing ? "Save Changes" : "Create Class"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Class"
        description={`Are you sure you want to delete "${deleteTarget?.name}"? Classes with existing subjects or enrollments cannot be deleted until emptied.`}
        loading={deleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
