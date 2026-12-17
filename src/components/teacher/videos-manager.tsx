"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Edit,
  Loader2,
  PlayCircle,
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
  extractYouTubeVideoId,
  getYouTubeEmbedUrl,
} from "@/lib/utils/youtube";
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

interface VideoItem {
  _id: string;
  title: string;
  description: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  thumbnail?: string;
  sequence: number;
  duration?: string;
  classId: RefDoc | string;
  subjectId: RefDoc | string;
  chapterId: RefDoc | string;
  isPublished: boolean;
}

interface VideosManagerProps {
  initialClassId?: string;
  initialSubjectId?: string;
  initialChapterId?: string;
  initialPublished?: string;
  initialSearch?: string;
}

export function VideosManager({
  initialClassId = "",
  initialSubjectId = "",
  initialChapterId = "",
  initialPublished = "",
  initialSearch = "",
}: VideosManagerProps) {
  const [classes, setClasses] = useState<RefDoc[]>([]);
  const [subjects, setSubjects] = useState<RefDoc[]>([]);
  const [chapters, setChapters] = useState<RefDoc[]>([]);
  const [items, setItems] = useState<VideoItem[]>([]);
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
  const [publishedFilter, setPublishedFilter] = useState(initialPublished);
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<VideoItem | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [chapterId, setChapterId] = useState("");
  const [sequence, setSequence] = useState("1");
  const [duration, setDuration] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const [previewVideo, setPreviewVideo] = useState<VideoItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<VideoItem | null>(null);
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

  const fetchVideos = useCallback(async () => {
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
      if (publishedFilter) params.set("isPublished", publishedFilter);

      const res = await fetch(`/api/videos?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, subjectFilter, chapterFilter, publishedFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchVideos();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchVideos]);

  function openCreate() {
    setEditing(null);
    setTitle("");
    setDescription("");
    setYoutubeUrl("");
    setChapterId(chapters[0]?._id || "");
    setSequence(String(items.length + 1));
    setDuration("");
    setIsPublished(true);
    setDialogOpen(true);
  }

  function openEdit(item: VideoItem) {
    setEditing(item);
    setTitle(item.title);
    setDescription(item.description || "");
    setYoutubeUrl(item.youtubeUrl);
    const chId =
      typeof item.chapterId === "object" ? item.chapterId._id : item.chapterId;
    setChapterId(chId);
    setSequence(String(item.sequence));
    setDuration(item.duration || "");
    setIsPublished(item.isPublished);
    setDialogOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const ytId = extractYouTubeVideoId(youtubeUrl);
    if (!ytId) {
      toast.error("Please enter a valid YouTube link");
      return;
    }
    if (!chapterId) {
      toast.error("Please select a chapter");
      return;
    }

    setSaving(true);
    try {
      const url = editing ? `/api/videos/${editing._id}` : "/api/videos";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          youtubeUrl: youtubeUrl.trim(),
          chapterId,
          sequence: Number(sequence) || 1,
          duration: duration.trim(),
          isPublished,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not save video lecture");
        return;
      }

      toast.success(editing ? "Video updated" : "Video added");
      setDialogOpen(false);
      void fetchVideos();
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(item: VideoItem) {
    const res = await fetch(`/api/videos/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !item.isPublished }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success(
        !item.isPublished ? "Video published" : "Video unpublished"
      );
      void fetchVideos();
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/videos/${deleteTarget._id}`, {
        method: "DELETE",
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Failed to delete video");
        return;
      }
      toast.success("Video deleted");
      setDeleteTarget(null);
      void fetchVideos();
    } finally {
      setDeleting(false);
    }
  }

  const detectedVideoId = extractYouTubeVideoId(youtubeUrl);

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
      publishedFilter
  );

  function resetFilters() {
    setSearch("");
    setClassFilter("");
    setSubjectFilter("");
    setChapterFilter("");
    setPublishedFilter("");
    setPage(1);
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-center">
        <div className="min-w-0">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-1.5 md:block">
            <PlayCircle className="h-4 w-4 text-primary shrink-0 md:hidden" />
            <PlayCircle className="hidden md:inline-block h-4 w-4 text-rose-500 mr-1.5" aria-hidden="true" />
            <span>Video Lecture Management</span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-none">
            Add YouTube video lectures organized by class, subject, and chapter sequence.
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
              <span className="hidden md:inline">AI YouTube Finder</span>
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
            <span className="hidden md:inline">Add Video Lecture</span>
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search video lectures..."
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
          icon={PlayCircle}
          title="No video lectures found"
          description="Add YouTube links to build chapter-wise video playlists for your students."
          action={
            chapters.length > 0 ? (
              <Button onClick={openCreate}>
                <Plus className="h-4 w-4" />
                Add Video Lecture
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
                  aria-label={`Edit video lecture ${item.title}`}
                  className="w-full text-left flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 shadow-sm transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="h-[72px] w-24 rounded-lg overflow-hidden bg-muted border border-border relative shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        item.thumbnail ||
                        `https://img.youtube.com/vi/${item.youtubeVideoId}/hqdefault.jpg`
                      }
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
                      <PlayCircle className="h-5 w-5 text-white drop-shadow" />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1 flex-wrap">
                      <Badge variant="outline" className="font-mono">
                        #{item.sequence}
                      </Badge>
                      <Badge
                        variant={item.isPublished ? "success" : "warning"}
                      >
                        {item.isPublished ? "Published" : "Draft"}
                      </Badge>
                      {item.duration ? (
                        <Badge variant="secondary">{item.duration}</Badge>
                      ) : null}
                    </div>
                    <p className="text-xs font-semibold leading-snug line-clamp-2">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {[cName, sName, chName].filter(Boolean).join(" → ")}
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
                      <div className="relative h-32 w-full bg-black border-b border-border overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={
                            item.thumbnail ||
                            `https://img.youtube.com/vi/${item.youtubeVideoId}/hqdefault.jpg`
                          }
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-2 top-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                          #{item.sequence}
                        </span>
                        {item.duration ? (
                          <span className="absolute right-2 bottom-2 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-medium text-white">
                            {item.duration}
                          </span>
                        ) : null}
                      </div>
                      <CardContent className="p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          {sName ? (
                            <Badge variant="outline" className="max-w-[130px] truncate">
                              {sName}
                            </Badge>
                          ) : (
                            <span />
                          )}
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
                          {[cName, chName].filter(Boolean).join(" → ")}
                        </p>
                      </CardContent>
                    </div>
                    <div className="border-t border-border px-3 py-2 flex items-center gap-1.5 bg-muted/20">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="flex-1 h-8 text-xs"
                        onClick={() => setPreviewVideo(item)}
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        Watch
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
                  <TableHead>Seq</TableHead>
                  <TableHead>Lecture</TableHead>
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
                      <TableCell className="font-mono text-xs">
                        #{item.sequence}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={
                              item.thumbnail ||
                              `https://img.youtube.com/vi/${item.youtubeVideoId}/hqdefault.jpg`
                            }
                            alt={item.title}
                            className="h-11 w-18 rounded object-cover border border-border shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-medium truncate max-w-xs">
                              {item.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              ID: {item.youtubeVideoId}
                              {item.duration ? ` · ${item.duration}` : ""}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {cName} → {sName} →{" "}
                        <span className="text-foreground font-medium">
                          {chName}
                        </span>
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
                            onClick={() => setPreviewVideo(item)}
                            title="Watch preview"
                          >
                            <PlayCircle className="h-4 w-4" />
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
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Video Lecture" : "Add YouTube Video Lecture"}
            </DialogTitle>
            <DialogDescription>
              Paste any YouTube watch, share, or embed URL. The video ID will be extracted automatically.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-2.5 md:space-y-4">
            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="vid-ch">Chapter</Label>
              <select
                id="vid-ch"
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

            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="vid-url">YouTube URL</Label>
              <Input
                id="vid-url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                required
              />
              {detectedVideoId ? (
                <p className="text-xs text-emerald-600 dark:text-emerald-400">
                  Valid YouTube Video ID detected: {detectedVideoId}
                </p>
              ) : youtubeUrl ? (
                <p className="text-xs text-destructive">
                  Could not extract a valid 11-character YouTube video ID
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="vid-title">Lecture Title</Label>
              <Input
                id="vid-title"
                placeholder="e.g. Lecture 1: Euclid's Division Lemma"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="vid-desc">Description</Label>
              <Textarea
                id="vid-desc"
                placeholder="Topics explained in this lecture..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 md:gap-4">
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="vid-seq">Sequence</Label>
                <Input
                  id="vid-seq"
                  type="number"
                  min={1}
                  value={sequence}
                  onChange={(e) => setSequence(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="vid-dur">Duration (optional)</Label>
                <Input
                  id="vid-dur"
                  placeholder="e.g. 18:45"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-2.5">
              <Switch
                id="vid-pub"
                checked={isPublished}
                onCheckedChange={setIsPublished}
              />
              <Label htmlFor="vid-pub">Publish to students</Label>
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
                      setPreviewVideo(editing);
                    }}
                  >
                    <PlayCircle className="h-4 w-4" />
                    Watch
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
                {editing ? "Save Changes" : "Add Video"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(previewVideo)}
        onOpenChange={(open) => !open && setPreviewVideo(null)}
      >
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{previewVideo?.title}</DialogTitle>
            <DialogDescription>{previewVideo?.description}</DialogDescription>
          </DialogHeader>
          {previewVideo ? (
            <div className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-black">
              <iframe
                src={getYouTubeEmbedUrl(previewVideo.youtubeVideoId)}
                title={previewVideo.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Video Lecture"
        description={`Delete "${deleteTarget?.title}"?`}
        loading={deleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
