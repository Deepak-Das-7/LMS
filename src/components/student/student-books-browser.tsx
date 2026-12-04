"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Eye, Library, Lock, Search } from "lucide-react";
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
import type { PaginationMeta } from "@/types";

interface RefDoc {
  _id: string;
  name: string;
}

interface StudentBook {
  _id: string;
  title: string;
  author: string;
  publisher?: string;
  language: string;
  description: string;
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
  const [page, setPage] = useState(1);

  const [activeBook, setActiveBook] = useState<StudentBook | null>(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/classes?enrolledOnly=true&limit=100").then((r) => r.json()),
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
      if (subjectFilter) params.set("subjectId", subjectFilter);

      const res = await fetch(`/api/books?${params.toString()}`);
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
      void fetchBooks();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchBooks]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Books &amp; Library</h1>
        <p className="text-sm text-muted-foreground">
          Browse textbooks and reference books assigned to your enrolled classes.
        </p>
      </div>

      <Card>
        <CardContent className="p-4 grid gap-3 md:grid-cols-3">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search title or author..."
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
          <select
            value={subjectFilter}
            onChange={(e) => {
              setSubjectFilter(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
          >
            <option value="">All Subjects</option>
            {subjects.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>
        </CardContent>
      </Card>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-52 w-full" />
          <Skeleton className="h-52 w-full" />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={Library}
          title="No books available"
          description="Books published for your enrolled classes will appear here."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((book) => {
            const cName =
              typeof book.classId === "object" ? book.classId.name : "";
            const sName =
              book.subjectId && typeof book.subjectId === "object"
                ? book.subjectId.name
                : "";
            const canDownload = book.allowDownload && !book.isRestricted;

            return (
              <Card key={book._id} className="flex flex-col justify-between overflow-hidden">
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
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {book.coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`/api/uploads?key=${encodeURIComponent(book.coverImage)}`}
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
                          Download
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </CardContent>
              </Card>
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
            <iframe
              src={`/api/books/${activeBook._id}/file#toolbar=${
                activeBook.allowDownload && !activeBook.isRestricted ? 1 : 0
              }`}
              title={activeBook.title}
              className="h-[68vh] w-full rounded-lg border border-border"
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
