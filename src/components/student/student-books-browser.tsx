"use client";

import { useCallback, useEffect, useState } from "react";
import { BookOpen, ChevronRight, Download, ExternalLink, Eye, GraduationCap, Languages, Library, Lock, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/common/empty-state";
import { PaginationControls } from "@/components/common/pagination-controls";
import { BookmarkButton, useStudentBookmarks } from "@/components/student/bookmark-button";
import type { PaginationMeta } from "@/types";

interface RefDoc {
  _id: string;
  name: string;
  classId?: RefDoc | string;
}

interface StudentBook {
  _id: string;
  title: string;
  author: string;
  publisher?: string;
  language: string;
  description: string;
  fileSize?: number;
  coverImage?: string;
  allowDownload: boolean;
  isRestricted: boolean;
  classId: RefDoc | string;
  subjectId?: RefDoc | string;
}

export function StudentBooksBrowser() {
  const [classes, setClasses] = useState<RefDoc[]>([]);
  const [subjects, setSubjects] = useState<RefDoc[]>([]);
  const [items, setItems] = useState<StudentBook[]>([]);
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
  const [languageFilter, setLanguageFilter] = useState("");
  const [page, setPage] = useState(1);

  const [activeBook, setActiveBook] = useState<StudentBook | null>(null);
  const { savedIds, toggleBookmark } = useStudentBookmarks("BOOK");

  useEffect(() => {
    Promise.all([
      fetch("/api/classes?enrolledOnly=true&limit=100").then((r) => r.json()),
      fetch("/api/subjects?limit=200").then((r) => r.json()),
    ])
      .then(([c, s]) => {
        if (c.success) setClasses(c.data);
        if (s.success) setSubjects(s.data);
      })
      .catch(() => { });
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

      const res = await fetch(`/api/books?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, subjectFilter, languageFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchBooks();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchBooks]);

  const visibleSubjects = classFilter
    ? subjects.filter((s) => {
      const cid = typeof s.classId === "object" ? s.classId?._id : s.classId;
      return cid === classFilter;
    })
    : subjects;

  return (
    <div className="space-y-3 md:space-y-6">
      <div>
        <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
          <Library className="h-5 w-5 md:hidden text-primary shrink-0" />
          <Library className="hidden md:inline-block h-5 w-5 text-teal-500 shrink-0" aria-hidden="true" />
          Books &amp; Library
        </h1>
        <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
          Browse textbooks and reference books assigned to your enrolled classes.
        </p>
      </div>

      <Card className="min-w-0">
        <CardContent className="md:p-4 grid grid-cols-2 gap-1.5 md:gap-3 md:grid-cols-4 min-w-0">
          <div className="relative col-span-2 md:col-span-1 min-w-0 max-md:pt-2">
            <Input
              placeholder="Search title or author..."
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
            <Languages className="pointer-events-none absolute left-2 md:left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 md:h-4 md:w-4 text-muted-foreground shrink-0" />
            <select
              value={languageFilter}
              onChange={(e) => {
                setLanguageFilter(e.target.value);
                setPage(1);
              }}
              className="h-9 md:h-10 w-full min-w-0 rounded-lg border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-3 text-xs md:text-sm"
            >
              <option value="">All Languages</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Sanskrit">Sanskrit</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="grid gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <Skeleton className="h-24 md:h-52 w-full" />
          <Skeleton className="h-24 md:h-52 w-full" />
          <Skeleton className="h-24 md:h-52 w-full" />
          <Skeleton className="h-24 md:h-52 w-full" />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={Library}
          title="No books available"
          description="Books published for your enrolled classes will appear here."
        />
      ) : (
        <div className="grid min-w-0 gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((book) => {
            const cName =
              typeof book.classId === "object" ? book.classId.name : "";
            const sName =
              book.subjectId && typeof book.subjectId === "object"
                ? book.subjectId.name
                : "";
            const canDownload = book.allowDownload && !book.isRestricted;

            return (
              <div key={book._id} className="min-w-0">
                {/* Mobile Clickable Horizontal Media Card */}
                <button
                  type="button"
                  onClick={() => setActiveBook(book)}
                  aria-label={`Read book ${book.title} by ${book.author}`}
                  className="md:hidden group w-full min-w-0 text-left flex items-center gap-3 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  {book.coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover border border-border"
                    />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      <Library className="h-7 w-7" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1 min-w-0">
                      <span className="rounded-full border border-border px-1.5 py-0 text-[10px] font-medium shrink-0">
                        {cName}
                      </span>
                      {sName ? (
                        <span className="rounded-full bg-secondary px-1.5 py-0 text-[10px] font-medium text-secondary-foreground truncate max-w-[110px]">
                          {sName}
                        </span>
                      ) : null}
                      {!canDownload ? (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-500/15 px-1.5 py-0 text-[10px] font-medium text-amber-700 dark:text-amber-400 shrink-0">
                          <Lock className="h-2.5 w-2.5 shrink-0" />
                          View
                        </span>
                      ) : null}
                    </div>
                    <p className="min-w-0 truncate text-sm font-semibold text-foreground">
                      {book.title}
                    </p>
                    <p className="min-w-0 truncate text-[11px] text-muted-foreground">
                      By {book.author} · {book.language}
                    </p>
                    <p className="min-w-0 line-clamp-1 text-xs text-muted-foreground">
                      {book.description || "Reference book PDF."}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                </button>

                {/* Desktop Card (Unchanged) */}
                <Card className="hidden md:flex flex-col justify-between overflow-hidden h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        <Badge variant="outline">{cName}</Badge>
                        {sName ? <Badge variant="secondary">{sName}</Badge> : null}
                      </div>
                      {!canDownload ? (
                        <Badge variant="warning" className="gap-1 shrink-0">
                          <Lock className="h-3 w-3" />
                          Read Only
                        </Badge>
                      ) : null}
                    </div>
                    <CardTitle className="pt-2 text-lg">{book.title}</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      By {book.author} · {book.language}
                      {book.publisher ? ` · ${book.publisher}` : ""}
                      {book.fileSize
                        ? ` · ${(book.fileSize / (1024 * 1024)).toFixed(1)} MB`
                        : ""}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {book.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="h-40 w-full rounded-lg object-cover border border-border"
                      />
                    ) : null}
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {book.description || "Reference book PDF."}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => setActiveBook(book)}
                      >
                        <Eye className="h-4 w-4" />
                        Read Book
                      </Button>
                      {canDownload ? (
                        <Button size="sm" variant="outline" asChild>
                          <a href={`/api/books/${book._id}/file?download=1`}>
                            <Download className="h-4 w-4" />
                            <span className="hidden 2xl:inline">Download</span>
                          </a>
                        </Button>
                      ) : null}
                      <BookmarkButton
                        itemType="BOOK"
                        itemId={book._id}
                        bookmarked={savedIds.has(book._id)}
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

      <Dialog
        open={Boolean(activeBook)}
        onOpenChange={(open) => !open && setActiveBook(null)}
      >
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{activeBook?.title}</DialogTitle>
            <DialogDescription>
              {activeBook?.author} · {activeBook?.publisher || activeBook?.language}
            </DialogDescription>
          </DialogHeader>
          {activeBook ? (
            <div className="space-y-2.5">
              <div className="flex flex-wrap justify-end gap-2">
                <Button size="sm" variant="outline" asChild>
                  <a
                    href={`/api/books/${activeBook._id}/file`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open in New Tab
                  </a>
                </Button>
                {activeBook.allowDownload && !activeBook.isRestricted ? (
                  <Button size="sm" variant="outline" asChild>
                    <a href={`/api/books/${activeBook._id}/file?download=1`}>
                      <Download className="h-4 w-4" />
                      Download PDF
                    </a>
                  </Button>
                ) : null}
              </div>
              <iframe
                src={`/api/books/${activeBook._id}/file#toolbar=${activeBook.allowDownload && !activeBook.isRestricted ? 1 : 0
                  }`}
                title={activeBook.title}
                className="h-[60vh] md:h-[68vh] w-full rounded-lg border border-border"
              />
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
