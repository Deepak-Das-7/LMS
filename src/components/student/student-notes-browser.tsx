"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Layers,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/common/empty-state";
import { useUiLocale } from "@/components/common/locale-provider";
import { PaginationControls } from "@/components/common/pagination-controls";
import { BookmarkButton, useStudentBookmarks } from "@/components/student/bookmark-button";
import type { PaginationMeta } from "@/types";

interface RefDoc {
  _id: string;
  name?: string;
  title?: string;
  classId?: RefDoc | string;
  subjectId?: RefDoc | string;
}

interface StudentNote {
  _id: string;
  title: string;
  description: string;
  type: "PDF" | "HTML";
  htmlContent?: string;
  fileSize?: number;
  thumbnail?: string;
  allowDownload: boolean;
  isCompleted?: boolean;
  classId: RefDoc | string;
  subjectId: RefDoc | string;
  chapterId: RefDoc | string;
}

export function StudentNotesBrowser() {
  const { tp } = useUiLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialNoteId = searchParams.get("noteId");

  const [classes, setClasses] = useState<RefDoc[]>([]);
  const [subjects, setSubjects] = useState<RefDoc[]>([]);
  const [chapters, setChapters] = useState<RefDoc[]>([]);

  const [items, setItems] = useState<StudentNote[]>([]);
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
  const [chapterFilter, setChapterFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [page, setPage] = useState(1);
  const { savedIds, toggleBookmark } = useStudentBookmarks("NOTE");

  useEffect(() => {
    if (initialNoteId) {
      router.replace(`/student/notes/${initialNoteId}`);
    }
  }, [initialNoteId, router]);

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

      const res = await fetch(`/api/notes?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, subjectFilter, chapterFilter, typeFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchNotes();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchNotes]);

  async function toggleCompleted(note: StudentNote) {
    const next = !note.isCompleted;
    const res = await fetch(`/api/notes/${note._id}/complete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: next }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success(payload.message);
      setItems((prev) =>
        prev.map((n) => (n._id === note._id ? { ...n, isCompleted: next } : n))
      );
    }
  }

  const visibleSubjects = classFilter
    ? subjects.filter((s) => {
      const cid = typeof s.classId === "object" ? s.classId?._id : s.classId;
      return cid === classFilter;
    })
    : subjects;

  const visibleChapters = subjectFilter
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

  return (
    <div className="space-y-3 md:space-y-6">
      <div>
        <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
          <FileText className="h-5 w-5 md:hidden text-primary shrink-0" />
          <FileText className="hidden md:inline-block h-5 w-5 text-sky-500 shrink-0" aria-hidden="true" />
          {tp("studentNotesHeading")}
        </h1>
        <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
          {tp("studentNotesSub")}
        </p>
      </div>

      <Card className="min-w-0">
        <CardContent className="p-2.5 md:p-4 grid grid-cols-2 gap-2 md:gap-3 md:grid-cols-5 min-w-0">
          <div className="relative col-span-2 md:col-span-1 max-md:pt-2 min-w-0">            <Input
            placeholder={`${tp("commonSearch")}...`}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-9 w-full min-w-0"
          />
          </div>

          <div className="relative min-w-0">
            <GraduationCap className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground shrink-0" />
            <select
              value={classFilter}
              onChange={(e) => {
                setClassFilter(e.target.value);
                setSubjectFilter("");
                setChapterFilter("");
                setPage(1);
              }}
              className="h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-8 pr-2.5 md:pr-3 text-xs md:text-sm"
            >
              <option value="">{`${tp("filterTypeAll")} ${tp("navClasses")}`}</option>
              {classes.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="relative min-w-0">
            <BookOpen className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground shrink-0" />
            <select
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value);
                setChapterFilter("");
                setPage(1);
              }}
              className="h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-8 pr-2.5 md:pr-3 text-xs md:text-sm"
            >
              <option value="">{`${tp("filterTypeAll")} ${tp("navSubjects")}`}</option>
              {visibleSubjects.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="relative min-w-0">
            <Layers className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground shrink-0" />
            <select
              value={chapterFilter}
              onChange={(e) => {
                setChapterFilter(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-8 pr-2.5 md:pr-3 text-xs md:text-sm"
            >
              <option value="">{tp("revFilterAll")}</option>
              {visibleChapters.map((ch) => (
                <option key={ch._id} value={ch._id}>
                  {ch.title}
                </option>
              ))}
            </select>
          </div>

          <div className="relative min-w-0">
            <FileText className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground shrink-0" />
            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-8 pr-2.5 md:pr-3 text-xs md:text-sm"
            >
              <option value="">All Formats</option>
              <option value="PDF">PDF Only</option>
              <option value="HTML">HTML Notes</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="grid gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <Skeleton className="h-24 md:h-44 w-full" />
          <Skeleton className="h-24 md:h-44 w-full" />
          <Skeleton className="h-24 md:h-44 w-full" />
          <Skeleton className="h-24 md:h-44 w-full" />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No notes found"
          description="Try clearing filters or wait for your teacher to publish notes for your enrolled classes."
        />
      ) : (
        <div className="grid min-w-0 gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((note) => {
            const sName =
              typeof note.subjectId === "object" ? note.subjectId?.name : "";
            const chName =
              typeof note.chapterId === "object" ? note.chapterId?.title : "";
            const href = `/student/notes/${note._id}`;
            return (
              <div key={note._id} className="min-w-0">
                {/* Mobile Clickable Horizontal Media Card */}
                <Link
                  href={href}
                  aria-label={`Read note ${note.title} (${sName || "Study Note"})`}
                  className="md:hidden group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-w-0"
                >
                  {note.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={note.thumbnail}
                      alt={note.title}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover border border-border"
                    />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                      <FileText className="h-6 w-6" />
                      <span className="mt-0.5 text-[10px] font-bold">{note.type}</span>
                    </div>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1 min-w-0">
                      <span className="rounded-full border border-border px-1.5 py-0 text-[10px] font-medium shrink-0">
                        {note.type}
                      </span>
                      {note.isCompleted ? (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/15 px-1.5 py-0 text-[10px] font-medium text-emerald-700 dark:text-emerald-400 shrink-0">
                          <CheckCircle2 className="h-2.5 w-2.5 shrink-0" />
                          Done
                        </span>
                      ) : null}
                      {sName ? (
                        <span className="truncate text-[10px] font-medium text-muted-foreground max-w-[120px]">
                          · {sName}
                        </span>
                      ) : null}
                    </div>
                    <p className="min-w-0 truncate text-sm font-semibold text-foreground">
                      {note.title}
                    </p>
                    <p className="min-w-0 line-clamp-1 text-xs text-muted-foreground">
                      {chName || note.description || "Chapter study material."}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                </Link>

                {/* Desktop Card (Unchanged) */}
                <Card className="hidden md:flex flex-col justify-between overflow-hidden transition-all hover:shadow-md h-full">
                  {note.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={note.thumbnail}
                      alt={note.title}
                      className="h-32 w-full object-cover border-b border-border"
                    />
                  ) : null}
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline">
                        {note.type}
                        {note.type === "PDF" && note.fileSize
                          ? ` · ${Math.max(1, Math.round(note.fileSize / 1024))} KB`
                          : ""}
                      </Badge>
                      {note.isCompleted ? (
                        <Badge variant="success" className="gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          Done
                        </Badge>
                      ) : null}
                    </div>
                    <CardTitle className="pt-2 text-base">{note.title}</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {sName} · {chName}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {note.description || "Chapter study material."}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" className="flex-1" asChild>
                        <Link href={href}>
                          <Eye className="h-4 w-4" />
                          Read Note
                        </Link>
                      </Button>
                      {note.type === "PDF" && note.allowDownload ? (
                        <Button size="sm" variant="outline" asChild>
                          <a href={`/api/notes/${note._id}/file?download=1`}>
                            <Download className="h-4 w-4" />
                          </a>
                        </Button>
                      ) : null}
                      <Button
                        size="sm"
                        variant={note.isCompleted ? "secondary" : "outline"}
                        onClick={() => void toggleCompleted(note)}
                        title="Toggle completed"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </Button>
                      <BookmarkButton
                        itemType="NOTE"
                        itemId={note._id}
                        bookmarked={savedIds.has(note._id)}
                        onToggle={toggleBookmark}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      )}

      <PaginationControls meta={meta} onPageChange={setPage} />
    </div>
  );
}
