"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Layers,
  PlayCircle,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/common/empty-state";
import { PaginationControls } from "@/components/common/pagination-controls";
import { BookmarkButton, useStudentBookmarks } from "@/components/student/bookmark-button";
import { getYouTubeEmbedUrl } from "@/lib/utils/youtube";
import { cn } from "@/lib/utils/cn";
import type { PaginationMeta } from "@/types";

interface RefDoc {
  _id: string;
  name?: string;
  title?: string;
  classId?: RefDoc | string;
  subjectId?: RefDoc | string;
}

interface StudentVideo {
  _id: string;
  title: string;
  description: string;
  youtubeVideoId: string;
  thumbnail?: string;
  sequence: number;
  duration?: string;
  isCompleted?: boolean;
  classId: RefDoc | string;
  subjectId: RefDoc | string;
  chapterId: RefDoc | string;
}

export function StudentVideosBrowser() {
  const searchParams = useSearchParams();
  const initialVideoId = searchParams.get("videoId");
  const initialChapterId = searchParams.get("chapterId") || "";

  const [classes, setClasses] = useState<RefDoc[]>([]);
  const [subjects, setSubjects] = useState<RefDoc[]>([]);
  const [chapters, setChapters] = useState<RefDoc[]>([]);

  const [videos, setVideos] = useState<StudentVideo[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
  });
  const [selectedVideo, setSelectedVideo] = useState<StudentVideo | null>(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [chapterFilter, setChapterFilter] = useState(initialChapterId);
  const [page, setPage] = useState(1);
  const { savedIds, toggleBookmark } = useStudentBookmarks("VIDEO");

  useEffect(() => {
    Promise.all([
      fetch("/api/classes?enrolledOnly=true&limit=100").then((r) => r.json()),
      fetch("/api/subjects?limit=200").then((r) => r.json()),
      fetch("/api/chapters?limit=1500").then((r) => r.json()),
    ])
      .then(([c, s, ch]) => {
        if (c.success) setClasses(c.data);
        if (s.success) setSubjects(s.data);
        if (ch.success) setChapters(ch.data);
      })
      .catch(() => { });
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

      const res = await fetch(`/api/videos?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        const list = payload.data as StudentVideo[];
        setVideos(list);
        if (payload.meta) setMeta(payload.meta);
        if (list.length > 0) {
          const matched =
            (initialVideoId && list.find((v) => v._id === initialVideoId)) ||
            list[0];
          setSelectedVideo(matched);
        } else {
          setSelectedVideo(null);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, subjectFilter, chapterFilter, initialVideoId]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchVideos();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchVideos]);

  async function toggleCompleted(video: StudentVideo) {
    const next = !video.isCompleted;
    const res = await fetch(`/api/videos/${video._id}/complete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: next }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success(payload.message);
      setVideos((prev) =>
        prev.map((v) => (v._id === video._id ? { ...v, isCompleted: next } : v))
      );
      if (selectedVideo?._id === video._id) {
        setSelectedVideo({ ...selectedVideo, isCompleted: next });
      }
    }
  }

  const currentIdx = selectedVideo
    ? videos.findIndex((v) => v._id === selectedVideo._id)
    : -1;

  const visibleSubjects = classFilter
    ? subjects.filter((s) => {
      const cid = typeof s.classId === "object" ? s.classId?._id : s.classId;
      return cid === classFilter;
    })
    : subjects;

  const visibleChapters = chapterFilter
    ? chapters
    : subjectFilter
      ? chapters.filter((ch) => {
        const sid =
          typeof ch.subjectId === "object" ? ch.subjectId?._id : ch.subjectId;
        return sid === subjectFilter;
      })
      : classFilter
        ? chapters.filter((ch) => {
          const cid =
            typeof ch.classId === "object" ? ch.classId?._id : ch.classId;
          return cid === classFilter;
        })
        : chapters;

  return (
    <div className="space-y-3 md:space-y-6">
      <div>
        <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
          <PlayCircle className="h-5 w-5 md:hidden text-primary shrink-0" />
          <PlayCircle className="hidden md:inline-block h-5 w-5 text-rose-500 shrink-0" aria-hidden="true" />
          Video Lectures
        </h1>
        <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
          Watch chapter-wise video playlists and track your completed lectures.
        </p>
      </div>

      <Card className="min-w-0">
        <CardContent className="md:p-4 grid grid-cols-2 gap-1.5 md:gap-3 md:grid-cols-4 min-w-0">
          <div className="relative col-span-2 md:col-span-1 max-md:pt-2  min-w-0">
            <Input
              placeholder="Search lectures..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-8 md:pl-9 h-9 md:h-10 w-full min-w-0 max-md:text-xs"
            />
          </div>

          <div className="relative min-w-0">
            <GraduationCap className="pointer-events-none absolute left-2 md:left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 md:h-4 md:w-4 text-muted-foreground shrink-0" />
            <select
              value={classFilter}
              onChange={(e) => {
                setClassFilter(e.target.value);
                setSubjectFilter("");
                setChapterFilter("");
                setPage(1);
              }}
              className="h-9 md:h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-3 text-xs md:text-sm"
            >
              <option value="">All Classes</option>
              {classes.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="relative min-w-0">
            <BookOpen className="pointer-events-none absolute left-2 md:left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 md:h-4 md:w-4 text-muted-foreground shrink-0" />
            <select
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value);
                setChapterFilter("");
                setPage(1);
              }}
              className="h-9 md:h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-3 text-xs md:text-sm"
            >
              <option value="">All Subjects</option>
              {visibleSubjects.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="relative col-span-2 md:col-span-1 min-w-0">
            <Layers className="pointer-events-none absolute left-2 md:left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 md:h-4 md:w-4 text-muted-foreground shrink-0" />
            <select
              value={chapterFilter}
              onChange={(e) => {
                setChapterFilter(e.target.value);
                setPage(1);
              }}
              className="h-9 md:h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-3 text-xs md:text-sm"
            >
              <option value="">All Chapters</option>
              {visibleChapters.map((ch) => (
                <option key={ch._id} value={ch._id}>
                  {ch.title}
                </option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <Skeleton className="h-56 md:h-[420px] w-full" />
      ) : videos.length === 0 ? (
        <EmptyState
          icon={PlayCircle}
          title="No video lectures found"
          description="No published lectures match your current filter."
        />
      ) : (
        <div className="grid gap-3 md:gap-6 lg:grid-cols-3">
          {/* Player */}
          <Card className="lg:col-span-2 overflow-hidden">
            {selectedVideo ? (
              <>
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={getYouTubeEmbedUrl(selectedVideo.youtubeVideoId)}
                    title={selectedVideo.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <CardContent className="p-3 md:p-5 space-y-2.5 md:space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2 md:gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                        <Badge variant="outline">
                          Lecture #{selectedVideo.sequence}
                        </Badge>
                        {typeof selectedVideo.subjectId === "object" ? (
                          <Badge variant="secondary">
                            {selectedVideo.subjectId.name}
                          </Badge>
                        ) : null}
                        {typeof selectedVideo.chapterId === "object" ? (
                          <Badge variant="secondary">
                            {selectedVideo.chapterId.title}
                          </Badge>
                        ) : null}
                        {selectedVideo.duration ? (
                          <Badge variant="outline">{selectedVideo.duration}</Badge>
                        ) : null}
                      </div>
                      <h2 className="text-base md:text-xl font-bold pt-0.5 md:pt-1">
                        {selectedVideo.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <BookmarkButton
                        itemType="VIDEO"
                        itemId={selectedVideo._id}
                        bookmarked={savedIds.has(selectedVideo._id)}
                        onToggle={toggleBookmark}
                        showLabel
                      />
                      <Button
                        variant={
                          selectedVideo.isCompleted ? "secondary" : "default"
                        }
                        size="sm"
                        onClick={() => void toggleCompleted(selectedVideo)}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {selectedVideo.isCompleted
                          ? "Completed"
                          : "Mark Done"}
                      </Button>
                    </div>
                  </div>

                  {selectedVideo.description ? (
                    <p className="text-xs md:text-sm line-clamp-2 md:line-clamp-none text-muted-foreground">
                      {selectedVideo.description}
                    </p>
                  ) : null}

                  <div className="flex items-center justify-between border-t border-border pt-2.5 md:pt-4 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={currentIdx <= 0}
                      onClick={() =>
                        currentIdx > 0 &&
                        setSelectedVideo(videos[currentIdx - 1])
                      }
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span className="md:hidden">Previous</span>
                      <span className="hidden md:inline">Previous Lecture</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={
                        currentIdx < 0 || currentIdx >= videos.length - 1
                      }
                      onClick={() =>
                        currentIdx < videos.length - 1 &&
                        setSelectedVideo(videos[currentIdx + 1])
                      }
                    >
                      <span className="md:hidden">Next</span>
                      <span className="hidden md:inline">Next Lecture</span>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </>
            ) : null}
          </Card>

          {/* Playlist */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PlayCircle className="h-4 w-4 text-primary" />
                Playlist ({videos.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5 md:space-y-2 max-h-72 md:max-h-[520px] overflow-y-auto">
              {videos.map((v, idx) => {
                const active = selectedVideo?._id === v._id;
                return (
                  <button
                    key={v._id}
                    type="button"
                    onClick={() => setSelectedVideo(v)}
                    className={cn(
                      "w-full flex items-center md:items-start gap-2.5 md:gap-3 rounded-lg border p-2 md:p-2.5 text-left transition-colors cursor-pointer",
                      active
                        ? "border-primary bg-accent/50"
                        : "border-border hover:bg-secondary/60"
                    )}
                  >
                    {/* Mobile Compact Video Thumbnail */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        v.thumbnail ||
                        `https://img.youtube.com/vi/${v.youtubeVideoId}/mqdefault.jpg`
                      }
                      alt=""
                      className="md:hidden h-12 w-20 shrink-0 rounded object-cover border border-border"
                    />
                    <span className="hidden md:inline mt-0.5 text-xs font-mono text-muted-foreground">
                      {idx + 1}.
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs md:text-sm font-medium line-clamp-2">
                        <span className="md:hidden font-mono text-primary mr-1">#{idx + 1}</span>
                        {v.title}
                      </p>
                      <p className="text-[11px] md:text-xs text-muted-foreground mt-0.5">
                        {v.duration || "YouTube"}
                      </p>
                    </div>
                    {v.isCompleted ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                    ) : null}
                  </button>
                );
              })}
            </CardContent>
          </Card>
        </div>
      )}

      {!loading && videos.length > 0 ? (
        <section className="hidden md:block space-y-3 pt-2 border-t border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold flex items-center gap-2">
              <PlayCircle className="h-4 w-4 text-primary" />
              All Lectures on This Page ({videos.length})
            </h2>
            <span className="text-xs text-muted-foreground">
              Click any card to play above
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {videos.map((v) => {
              const active = selectedVideo?._id === v._id;
              const subName =
                typeof v.subjectId === "object" ? v.subjectId?.name : "";
              const chTitle =
                typeof v.chapterId === "object" ? v.chapterId?.title : "";
              return (
                <Card
                  key={v._id}
                  className={cn(
                    "overflow-hidden flex flex-col justify-between transition-all hover:shadow-md h-full",
                    active && "ring-2 ring-primary/50 border-primary/50"
                  )}
                >
                  <div>
                    <div className="relative h-36 w-full bg-black overflow-hidden border-b border-border">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          v.thumbnail ||
                          `https://img.youtube.com/vi/${v.youtubeVideoId}/hqdefault.jpg`
                        }
                        alt={v.title}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-2 top-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                        #{v.sequence}
                      </span>
                      {v.duration ? (
                        <span className="absolute right-2 bottom-2 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-medium text-white">
                          {v.duration}
                        </span>
                      ) : null}
                    </div>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-1.5">
                        {subName ? (
                          <Badge variant="outline" className="max-w-[140px] truncate">
                            {subName}
                          </Badge>
                        ) : (
                          <span />
                        )}
                        {v.isCompleted ? (
                          <Badge variant="success" className="gap-1 shrink-0">
                            <CheckCircle2 className="h-3 w-3" />
                            Done
                          </Badge>
                        ) : null}
                      </div>
                      <CardTitle className="pt-1 text-sm line-clamp-2">
                        {v.title}
                      </CardTitle>
                      {chTitle ? (
                        <p className="text-[11px] text-muted-foreground truncate">
                          {chTitle}
                        </p>
                      ) : null}
                    </CardHeader>
                  </div>
                  <CardContent className="pt-0 flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={active ? "secondary" : "default"}
                      className="flex-1"
                      onClick={() => {
                        setSelectedVideo(v);
                        document
                          .getElementById("dashboard-main-scroll")
                          ?.scrollTo({ top: 0, behavior: "smooth" });
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <PlayCircle className="h-4 w-4" />
                      {active ? "Playing" : "Watch"}
                    </Button>
                    <BookmarkButton
                      itemType="VIDEO"
                      itemId={v._id}
                      bookmarked={savedIds.has(v._id)}
                      onToggle={toggleBookmark}
                    />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      ) : null}

      {!loading && meta.totalPages > 1 ? (
        <PaginationControls meta={meta} onPageChange={setPage} />
      ) : null}
    </div>
  );
}
