"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Search,
} from "lucide-react";
import { toast } from "sonner";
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
  thumbnail?: string;
  allowDownload: boolean;
  isCompleted?: boolean;
  classId: RefDoc | string;
  subjectId: RefDoc | string;
  chapterId: RefDoc | string;
}

export function StudentNotesBrowser() {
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
  const [page, setPage] = useState(1);

  const [activeNote, setActiveNote] = useState<StudentNote | null>(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/classes?enrolledOnly=true&limit=100").then((r) => r.json()),
      fetch("/api/subjects?limit=100").then((r) => r.json()),
      fetch("/api/chapters?limit=200").then((r) => r.json()),
    ])
      .then(([c, s, ch]) => {
        if (c.success) setClasses(c.data);
        if (s.success) setSubjects(s.data);
        if (ch.success) setChapters(ch.data);
      })
      .catch(() => {});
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

      const res = await fetch(`/api/notes?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);

        if (initialNoteId) {
          const found = (payload.data as StudentNote[]).find(
            (n) => n._id === initialNoteId
          );
          if (found) setActiveNote(found);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, subjectFilter, chapterFilter, initialNoteId]);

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
      if (activeNote?._id === note._id) {
        setActiveNote({ ...activeNote, isCompleted: next });
      }
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Study Notes</h1>
        <p className="text-sm text-muted-foreground">
          Read PDF and HTML notes for your enrolled classes, download allowed PDFs, and mark completed.
        </p>
      </div>

      <Card>
        <CardContent className="p-4 grid gap-3 md:grid-cols-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search notes..."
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
              setSubjectFilter("");
              setChapterFilter("");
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
              setChapterFilter("");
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
          <select
            value={chapterFilter}
            onChange={(e) => {
              setChapterFilter(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
          >
            <option value="">All Chapters</option>
            {chapters.map((ch) => (
              <option key={ch._id} value={ch._id}>
                {ch.title}
              </option>
            ))}
          </select>
        </CardContent>
      </Card>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-44 w-full" />
          <Skeleton className="h-44 w-full" />
          <Skeleton className="h-44 w-full" />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No notes found"
          description="Try clearing filters or wait for your teacher to publish notes for your enrolled classes."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((note) => {
            const sName =
              typeof note.subjectId === "object" ? note.subjectId?.name : "";
            const chName =
              typeof note.chapterId === "object" ? note.chapterId?.title : "";
            return (
              <Card
                key={note._id}
                className="flex flex-col justify-between overflow-hidden transition-all hover:shadow-md"
              >
                {note.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`/api/uploads?key=${encodeURIComponent(note.thumbnail)}`}
                    alt={note.title}
                    className="h-32 w-full object-cover border-b border-border"
                  />
                ) : null}
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline">{note.type}</Badge>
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
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => setActiveNote(note)}
                    >
                      <Eye className="h-4 w-4" />
                      Read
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
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <PaginationControls meta={meta} onPageChange={setPage} />

      <Dialog
        open={Boolean(activeNote)}
        onOpenChange={(open) => !open && setActiveNote(null)}
      >
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{activeNote?.title}</DialogTitle>
            <DialogDescription>{activeNote?.description}</DialogDescription>
          </DialogHeader>
          {activeNote?.type === "PDF" ? (
            <iframe
              src={`/api/notes/${activeNote._id}/file`}
              title={activeNote.title}
              className="h-[65vh] w-full rounded-lg border border-border"
            />
          ) : (
            <div
              className="prose prose-sm dark:prose-invert max-w-none rounded-lg border border-border p-4 max-h-[65vh] overflow-y-auto"
              dangerouslySetInnerHTML={{
                __html: activeNote?.htmlContent || "",
              }}
            />
          )}
          <div className="flex flex-wrap justify-between gap-2 pt-2">
            <Button
              variant={activeNote?.isCompleted ? "secondary" : "outline"}
              onClick={() => activeNote && void toggleCompleted(activeNote)}
            >
              <CheckCircle2 className="h-4 w-4" />
              {activeNote?.isCompleted ? "Completed" : "Mark as Completed"}
            </Button>
            {activeNote?.type === "PDF" && activeNote.allowDownload ? (
              <Button asChild>
                <a href={`/api/notes/${activeNote._id}/file?download=1`}>
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
              </Button>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
