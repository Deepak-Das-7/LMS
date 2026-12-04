"use client";

import { useCallback, useEffect, useState } from "react";
import { BookOpen, Edit, Loader2, Plus, Search, Trash2 } from "lucide-react";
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

export function SubjectsManager() {
  const [classes, setClasses] = useState<ClassRef[]>([]);
  const [items, setItems] = useState<SubjectItem[]>([]);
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
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Subject Management
          </h1>
          <p className="text-sm text-muted-foreground">
            Assign subjects to classes and manage active curriculum tracks.
          </p>
        </div>
        <Button onClick={openCreate} disabled={classes.length === 0}>
          <Plus className="h-4 w-4" />
          Add Subject
        </Button>
      </div>

      <Card>
        <CardContent className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search subjects..."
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
        <Card>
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
                    <TableCell>{item.chapterCount}</TableCell>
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
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="sub-class">Class</Label>
              <select
                id="sub-class"
                value={classId}
                onChange={(e) => setClassId(e.target.value)}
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
              <Label htmlFor="sub-name">Subject Name</Label>
              <Input
                id="sub-name"
                placeholder="e.g. Mathematics"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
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
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="sub-order">Order</Label>
                <Input
                  id="sub-order"
                  type="number"
                  min={0}
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sub-status">Status</Label>
                <select
                  id="sub-status"
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as "ACTIVE" | "INACTIVE")
                  }
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>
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
