"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Edit,
  Layers,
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
import type { PaginationMeta } from "@/types";

interface RefItem {
  _id: string;
  name: string;
  classId?: RefItem | string;
}

interface ChapterItem {
  _id: string;
  title: string;
  description: string;
  order: number;
  isPublished: boolean;
  classId: RefItem | string;
  subjectId: RefItem | string;
  noteCount: number;
  videoCount: number;
}

export function ChaptersManager() {
  const [classes, setClasses] = useState<RefItem[]>([]);
  const [subjects, setSubjects] = useState<RefItem[]>([]);
  const [items, setItems] = useState<ChapterItem[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<ChapterItem | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [order, setOrder] = useState("1");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<ChapterItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/classes?limit=100").then((r) => r.json()),
      fetch("/api/subjects?limit=200").then((r) => r.json()),
    ])
      .then(([clsRes, subRes]) => {
        if (clsRes.success) setClasses(clsRes.data);
        if (subRes.success) setSubjects(subRes.data);
      })
      .catch(() => {});
  }, []);

  const filteredSubjects = classFilter
    ? subjects.filter((s) => {
        const cid = typeof s.classId === "object" ? s.classId?._id : s.classId;
        return cid === classFilter;
      })
    : subjects;

  const fetchChapters = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "20",
      });
      if (search.trim()) params.set("search", search.trim());
      if (classFilter) params.set("classId", classFilter);
      if (subjectFilter) params.set("subjectId", subjectFilter);

      const res = await fetch(`/api/chapters?${params.toString()}`);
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
      void fetchChapters();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchChapters]);

  function openCreate() {
    setEditing(null);
    setTitle("");
    setDescription("");
    setSubjectId(subjectFilter || filteredSubjects[0]?._id || "");
    setOrder(String(items.length + 1));
    setIsPublished(true);
    setDialogOpen(true);
  }

  function openEdit(item: ChapterItem) {
    setEditing(item);
    setTitle(item.title);
    setDescription(item.description || "");
    const sid =
      typeof item.subjectId === "object" ? item.subjectId._id : item.subjectId;
    setSubjectId(sid);
    setOrder(String(item.order));
    setIsPublished(item.isPublished);
    setDialogOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!subjectId) {
      toast.error("Please select a subject");
      return;
    }
    setSaving(true);
    try {
      const url = editing ? `/api/chapters/${editing._id}` : "/api/chapters";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          subjectId,
          order: Number(order) || 1,
          isPublished,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not save chapter");
        return;
      }

      toast.success(editing ? "Chapter updated" : "Chapter created");
      setDialogOpen(false);
      void fetchChapters();
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(item: ChapterItem) {
    const res = await fetch(`/api/chapters/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !item.isPublished }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success(
        !item.isPublished ? "Chapter published" : "Chapter unpublished"
      );
      void fetchChapters();
    }
  }

  async function moveChapter(index: number, direction: -1 | 1) {
    if (!subjectFilter) {
      toast.info("Filter by a specific subject first to reorder its chapters");
      return;
    }
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= items.length) return;

    const reordered = [...items];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);
    setItems(reordered);

    const res = await fetch("/api/chapters/reorder", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subjectId: subjectFilter,
        orderedChapterIds: reordered.map((c) => c._id),
      }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success("Chapter order updated");
      void fetchChapters();
    } else {
      toast.error(payload.message || "Failed to reorder chapters");
      void fetchChapters();
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/chapters/${deleteTarget._id}`, {
        method: "DELETE",
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Failed to delete chapter");
        return;
      }
      toast.success("Chapter deleted");
      setDeleteTarget(null);
      void fetchChapters();
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-center">
        <div className="min-w-0">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-1.5 md:block">
            <Layers className="h-4 w-4 text-primary shrink-0 md:hidden" />
            <span>Chapter Management</span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-none">
            Create chapters inside subjects, control publishing, and reorder sequence.
          </p>
        </div>
        <Button
          onClick={openCreate}
          disabled={subjects.length === 0}
          className="shrink-0 max-md:h-9 max-md:px-3 max-md:text-xs"
        >
          <Plus className="h-3.5 w-3.5 md:h-4 md:w-4" />
          <span className="md:hidden">Add</span>
          <span className="hidden md:inline">Add Chapter</span>
        </Button>
      </div>

      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search chapters..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9 max-md:h-9"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 md:contents">
            <select
              value={classFilter}
              onChange={(e) => {
                setClassFilter(e.target.value);
                setSubjectFilter("");
                setPage(1);
              }}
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
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Subjects</option>
              {filteredSubjects.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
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
          icon={Layers}
          title="No chapters found"
          description="Select a subject and add chapters to organize notes and videos."
          action={
            subjects.length > 0 ? (
              <Button onClick={openCreate}>
                <Plus className="h-4 w-4" />
                Add Chapter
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
                typeof item.subjectId === "object" ? item.subjectId.name : "";
              return (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => openEdit(item)}
                  aria-label={`Edit chapter ${item.title}`}
                  className="w-full text-left flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 shadow-sm transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="h-[72px] w-[72px] rounded-lg bg-primary/10 text-primary flex flex-col items-center justify-center shrink-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wide opacity-80">
                      CH
                    </span>
                    <span className="text-lg font-bold leading-tight">
                      #{item.order}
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
                        variant={item.isPublished ? "success" : "warning"}
                      >
                        {item.isPublished ? "Published" : "Draft"}
                      </Badge>
                    </div>
                    <p className="text-sm font-semibold leading-tight flex items-center gap-1">
                      <Layers className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">{item.title}</span>
                    </p>
                    {item.description ? (
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {item.description}
                      </p>
                    ) : null}
                    <p className="text-[11px] text-muted-foreground">
                      {item.noteCount} notes · {item.videoCount} videos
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
                  <TableHead>Order</TableHead>
                  <TableHead>Chapter</TableHead>
                  <TableHead>Class / Subject</TableHead>
                  <TableHead>Content</TableHead>
                  <TableHead>Published</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item, idx) => {
                  const cName =
                    typeof item.classId === "object" ? item.classId.name : "";
                  const sName =
                    typeof item.subjectId === "object" ? item.subjectId.name : "";
                  return (
                    <TableRow key={item._id}>
                      <TableCell className="font-mono text-xs">
                        <div className="flex items-center gap-1">
                          <span>#{item.order}</span>
                          {subjectFilter ? (
                            <div className="flex">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7"
                                disabled={idx === 0}
                                onClick={() => void moveChapter(idx, -1)}
                                aria-label="Move up"
                              >
                                <ArrowUp className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7"
                                disabled={idx === items.length - 1}
                                onClick={() => void moveChapter(idx, 1)}
                                aria-label="Move down"
                              >
                                <ArrowDown className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          ) : null}
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{item.title}</p>
                        {item.description ? (
                          <p className="text-xs text-muted-foreground line-clamp-1 max-w-md">
                            {item.description}
                          </p>
                        ) : null}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="outline">{cName}</Badge>
                          <Badge variant="secondary">{sName}</Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {item.noteCount} notes · {item.videoCount} videos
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
        </>
      )}

      <PaginationControls meta={meta} onPageChange={setPage} />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Chapter" : "Create Chapter"}
            </DialogTitle>
            <DialogDescription>
              Chapters belong to a subject and hold notes and video lectures.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-2.5 md:space-y-4">
            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="ch-subject">Subject</Label>
              <select
                id="ch-subject"
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
                className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                required
              >
                <option value="">Select subject</option>
                {subjects.map((s) => {
                  const cName =
                    typeof s.classId === "object" ? s.classId?.name : "";
                  return (
                    <option key={s._id} value={s._id}>
                      {cName ? `${cName} — ${s.name}` : s.name}
                    </option>
                  );
                })}
              </select>
            </div>
            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="ch-title">Chapter Title</Label>
              <Input
                id="ch-title"
                placeholder="e.g. Real Numbers"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="ch-desc">Description</Label>
              <Textarea
                id="ch-desc"
                placeholder="Chapter objectives and summary..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5 md:gap-4 items-center">
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="ch-order">Sequence Order</Label>
                <Input
                  id="ch-order"
                  type="number"
                  min={1}
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2.5 md:gap-3 pt-4 md:pt-5">
                <Switch
                  id="ch-pub"
                  checked={isPublished}
                  onCheckedChange={setIsPublished}
                />
                <Label htmlFor="ch-pub">Publish to students</Label>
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
                {editing ? "Save Changes" : "Create Chapter"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Chapter"
        description={`Delete "${deleteTarget?.title}"? Chapters containing notes or videos cannot be deleted until emptied.`}
        loading={deleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
