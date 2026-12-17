"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Bot,
  Brain,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Languages,
  List,
  Loader2,
  Maximize2,
  Minimize2,
  Printer,
  Sparkles,
  Type,
} from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookmarkButton, useStudentBookmarks } from "@/components/student/bookmark-button";
import { NoteAnnotationsPanel } from "@/components/learning/note-annotations-panel";
import { useUiLocale } from "@/components/common/locale-provider";
import { cn } from "@/lib/utils/cn";

export interface NoteDetailData {
  _id: string;
  title: string;
  description: string;
  type: "PDF" | "HTML";
  htmlContent?: string;
  fileName?: string;
  fileSize?: number;
  allowDownload: boolean;
  isCompleted: boolean;
  updatedAt: string;
  className: string;
  subjectId: string;
  subjectName: string;
  chapterId: string;
  chapterTitle: string;
  organizationName?: string;
}

export interface SiblingNoteItem {
  _id: string;
  title: string;
  type: "PDF" | "HTML";
  isCompleted: boolean;
}

interface TocHeading {
  id: string;
  level: 2 | 3;
  text: string;
}

function addHeadingAnchorsAndExtractToc(html: string): {
  processedHtml: string;
  headings: TocHeading[];
} {
  const headings: TocHeading[] = [];
  let counter = 0;

  const processedHtml = html.replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
    (_match, tag: string, attrs: string, inner: string) => {
      counter += 1;
      const plainText = inner.replace(/<[^>]+>/g, "").trim();
      const id = `note-sec-${counter}`;
      const level = tag.toLowerCase() === "h2" ? 2 : 3;
      if (plainText) {
        headings.push({ id, level, text: plainText });
      }
      const cleanAttrs = attrs.replace(/\sid\s*=\s*["'][^"']*["']/gi, "");
      return `<${tag}${cleanAttrs} id="${id}">${inner}</${tag}>`;
    }
  );

  return { processedHtml, headings };
}

export function ProfessionalNoteViewer({
  note,
  siblingNotes,
}: {
  note: NoteDetailData;
  siblingNotes: SiblingNoteItem[];
}) {
  const { tp } = useUiLocale();
  const [completed, setCompleted] = useState(note.isCompleted);
  const [toggling, setToggling] = useState(false);
  const [generatingCards, setGeneratingCards] = useState(false);
  const [zenMode, setZenMode] = useState(false);
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const { savedIds, toggleBookmark } = useStudentBookmarks("NOTE");
  const [transforming, setTransforming] = useState(false);
  const [adaptedHtml, setAdaptedHtml] = useState<{ label: string; htmlContent: string; provider: string } | null>(null);
  const [targetLang, setTargetLang] = useState("Hindi");

  async function handleGenerateFlashcards() {
    setGeneratingCards(true);
    try {
      const res = await fetch("/api/flashcards/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "NOTE", noteId: note._id, limit: 8 }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not extract flashcards");
        return;
      }
      toast.success(
        payload.message || "Flashcards generated! Review them in Flashcards Deck."
      );
    } finally {
      setGeneratingCards(false);
    }
  }

  async function handleTransformNote(mode: "SIMPLIFY" | "TRANSLATE", readingLevel: "ELI5" | "REVISION" = "ELI5") {
    setTransforming(true);
    try {
      const res = await fetch(`/api/ai/notes/${note._id}/transform`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          readingLevel,
          targetLanguage: targetLang,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not adapt study note");
        return;
      }
      setAdaptedHtml({
        label: payload.data.label,
        htmlContent: payload.data.htmlContent,
        provider: payload.data.provider,
      });
      toast.success(payload.data.label);
    } finally {
      setTransforming(false);
    }
  }

  const { processedHtml, headings } = useMemo(() => {
    if (note.type !== "HTML" || !note.htmlContent) {
      return { processedHtml: "", headings: [] as TocHeading[] };
    }
    return addHeadingAnchorsAndExtractToc(note.htmlContent);
  }, [note.type, note.htmlContent]);

  async function toggleCompleted() {
    setToggling(true);
    const next = !completed;
    try {
      const res = await fetch(`/api/notes/${note._id}/complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: next }),
      });
      const payload = await res.json();
      if (res.ok && payload.success) {
        setCompleted(next);
        toast.success(payload.message);
      } else {
        toast.error(payload.message || "Could not update completion");
      }
    } finally {
      setToggling(false);
    }
  }

  const textSizeClass =
    fontSize === "sm"
      ? "text-sm"
      : fontSize === "lg"
        ? "text-lg"
        : "text-base";

  const showSidebar =
    !zenMode && (headings.length > 0 || siblingNotes.length > 1);

  return (
    <div className="space-y-3 md:space-y-5">
      {/* Top Toolbar */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-2 md:gap-3 rounded-xl border border-border bg-card px-2.5 py-2 md:px-4 md:py-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-1 md:gap-2 min-w-0">
          <Button variant="ghost" size="sm" asChild className="-ml-1">
            <Link href="/student/notes">
              <ArrowLeft className="h-4 w-4" />
              <span className="md:hidden">{tp("navNotes")}</span>
              <span className="hidden md:inline">{tp("noteAllNotes")}</span>
            </Link>
          </Button>
          <span className="text-muted-foreground hidden md:inline">/</span>
          <Button variant="ghost" size="sm" asChild className="hidden md:inline-flex">
            <Link href={`/student/chapters/${note.chapterId}`}>
              {note.chapterTitle}
            </Link>
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
          {note.type === "HTML" ? (
            <>
              <div className="flex items-center rounded-lg border border-border bg-background p-0.5">
                <Type className="mx-1.5 md:mx-2 h-3.5 w-3.5 text-muted-foreground hidden md:block" />
                {(["sm", "md", "lg"] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setFontSize(sz)}
                    className={cn(
                      "rounded-md px-2 py-1 text-[11px] md:text-xs font-medium uppercase cursor-pointer transition-colors",
                      fontSize === sz
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {sz}
                  </button>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.print()}
                title={tp("printRevisionSheet")}
              >
                <Printer className="h-4 w-4" />
                <span className="md:hidden">{tp("printLabelShort")}</span>
                <span className="hidden md:inline">{tp("printSavePdf")}</span>
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" asChild>
                <a
                  href={`/api/notes/${note._id}/file`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span className="md:hidden">Open</span>
                  <span className="hidden md:inline">Open Tab</span>
                </a>
              </Button>
              {note.allowDownload ? (
                <Button variant="outline" size="sm" asChild>
                  <a href={`/api/notes/${note._id}/file?download=1`}>
                    <Download className="h-4 w-4" />
                    <span className="md:hidden">PDF</span>
                    <span className="hidden md:inline">Download PDF</span>
                  </a>
                </Button>
              ) : null}
            </>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={() => setZenMode((prev) => !prev)}
            title={zenMode ? "Show outline sidebar" : "Expand reading view"}
          >
            {zenMode ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
            <span className="hidden md:inline">
              {zenMode ? tp("noteExitFocus") : tp("noteFocusView")}
            </span>
          </Button>

          <BookmarkButton
            itemType="NOTE"
            itemId={note._id}
            bookmarked={savedIds.has(note._id)}
            onToggle={toggleBookmark}
            showLabel
          />

          <Button
            size="sm"
            variant={completed ? "secondary" : "default"}
            disabled={toggling}
            onClick={() => void toggleCompleted()}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span className="md:hidden">
              {completed ? tp("noteCompleted") : tp("noteMarkDoneShort")}
            </span>
            <span className="hidden md:inline">
              {completed ? tp("noteCompleted") : tp("noteMarkCompleted")}
            </span>
          </Button>
          {note.type === "HTML" && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={generatingCards}
              onClick={() => void handleGenerateFlashcards()}
              title={tp("noteFlashcards")}
            >
              {generatingCards ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Brain className="h-4 w-4 text-primary" />
              )}
              <span className="hidden lg:inline">{tp("noteFlashcards")}</span>
            </Button>
          )}
          <Button variant="outline" size="sm" asChild title={tp("noteAskAiTutor")}>
            <Link
              href={`/student/ai-tutor?subjectId=${encodeURIComponent(
                note.subjectId
              )}&chapterId=${encodeURIComponent(
                note.chapterId
              )}&prompt=${encodeURIComponent(`Explain key concepts from ${note.title}`)}`}
            >
              <Bot className="h-4 w-4 text-primary" />
              <span className="hidden lg:inline">{tp("noteAskAiTutor")}</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Main Reader Grid */}
      <div
        className={cn(
          "grid gap-3 md:gap-6",
          showSidebar ? "xl:grid-cols-[minmax(0,1fr)_300px]" : "grid-cols-1"
        )}
      >
        <div className="space-y-4 min-w-0">
        {/* Print-only Multi-Tenant Header Attribution */}
        <div className="hidden print:block border-b border-slate-300 pb-2 mb-3 text-xs text-slate-600">
          <div className="flex items-center justify-between gap-4">
            <span className="font-semibold text-slate-900">
              {note.organizationName || "EduPulse LMS"} · Print-Ready Study Sheet
            </span>
            <span>
              {note.className} · {note.subjectName} · {note.chapterTitle}
            </span>
          </div>
        </div>

        {/* Document Canvas */}
        <Card className="overflow-hidden border-border/80 shadow-sm print:border-0 print:shadow-none">
          {/* Document Header Banner */}
          <div className="border-b border-border bg-gradient-to-r from-primary/10 via-accent/35 to-card px-3.5 py-3.5 md:px-10 md:py-6">
            <div className="flex flex-wrap items-center gap-1.5 md:gap-2 mb-2 md:mb-3">
              <Badge variant="outline">{note.className}</Badge>
              <Badge variant="secondary">{note.subjectName}</Badge>
              <Badge variant="outline" className="max-md:max-w-[160px] truncate">{note.chapterTitle}</Badge>
              <Badge variant={note.type === "PDF" ? "warning" : "default"}>
                {note.type} Note
              </Badge>
              {completed ? (
                <Badge variant="success" className="gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  Completed
                </Badge>
              ) : null}
            </div>
            <h1 className="text-lg md:text-3xl font-extrabold tracking-tight">
              <FileText className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-sky-500" aria-hidden="true" />
              {note.title}
            </h1>
            {note.description ? (
              <p className="mt-1 md:mt-2 text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground max-w-3xl">
                {note.description}
              </p>
            ) : null}
            <p className="mt-2 md:mt-3 text-[11px] md:text-xs text-muted-foreground">
              Last updated {format(new Date(note.updatedAt), "MMMM d, yyyy")}
              {note.type === "PDF" && note.fileSize
                ? ` · PDF (${Math.max(1, Math.round(note.fileSize / 1024))} KB)`
                : ""}
            </p>
          </div>

          <CardContent className={note.type === "PDF" ? "p-2 md:p-5" : "p-3 md:p-10"}>
            {note.type === "PDF" ? (
              <iframe
                src={`/api/notes/${note._id}/file`}
                title={note.title}
                className="h-[65vh] md:h-[80vh] w-full rounded-lg border border-border bg-white"
              />
            ) : (
              <article
                className={cn(
                  "lms-note-prose max-w-4xl mx-auto",
                  textSizeClass
                )}
                dangerouslySetInnerHTML={{ __html: processedHtml }}
              />
            )}
          </CardContent>
        </Card>

        {note.type === "HTML" && (
          <Card
            className={cn(
              "border-primary/25 bg-primary/5 print:border-slate-300 print:bg-white",
              !adaptedHtml && "print:hidden"
            )}
          >
            <CardHeader className="print:hidden p-3.5 pb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-sm flex items-center gap-2">
                <Languages className="h-4 w-4 text-primary" />
                AI Simplify &amp; Language Companion
              </CardTitle>
              <div className="flex flex-wrap items-center gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={transforming}
                  onClick={() => void handleTransformNote("SIMPLIFY", "ELI5")}
                >
                  {transforming ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5 text-primary" />}
                  Simplify (ELI5)
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={transforming}
                  onClick={() => void handleTransformNote("SIMPLIFY", "REVISION")}
                >
                  1-Min Cheat Sheet
                </Button>
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  aria-label="Target language"
                  className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                >
                  <option value="Hindi">Hindi</option>
                  <option value="Bengali">Bengali</option>
                  <option value="Tamil">Tamil</option>
                  <option value="Telugu">Telugu</option>
                  <option value="Marathi">Marathi</option>
                  <option value="Spanish">Spanish</option>
                </select>
                <Button
                  type="button"
                  size="sm"
                  disabled={transforming}
                  onClick={() => void handleTransformNote("TRANSLATE")}
                >
                  Translate
                </Button>
              </div>
            </CardHeader>
            {adaptedHtml && (
              <CardContent className="p-3.5 pt-1 space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{adaptedHtml.label}</Badge>
                  <Badge variant="outline">AI Adapted · {adaptedHtml.provider}</Badge>
                </div>
                <article
                  className="lms-note-prose rounded-xl border border-border bg-card p-4 text-xs md:text-sm"
                  dangerouslySetInnerHTML={{ __html: adaptedHtml.htmlContent }}
                />
              </CardContent>
            )}
          </Card>
        )}

        <div className="print:hidden">
          <NoteAnnotationsPanel noteId={note._id} />
        </div>
        </div>

        {/* Sticky Outline & Chapter Notes Sidebar */}
        {showSidebar ? (
          <aside className="print:hidden space-y-3 md:space-y-5 xl:sticky xl:top-20 xl:self-start">
            {headings.length > 0 ? (
              <Card>
                <CardHeader className="pb-2 md:pb-3">
                  <CardTitle className="text-xs md:text-sm flex items-center gap-2">
                    <List className="h-4 w-4 text-primary" />
                    {tp("noteOnThisPage")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1 text-xs md:text-sm">
                  {headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className={cn(
                        "block rounded-md px-2 py-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground truncate",
                        h.level === 3 ? "pl-4 text-[11px] md:text-xs" : "font-medium"
                      )}
                    >
                      {h.text}
                    </a>
                  ))}
                </CardContent>
              </Card>
            ) : null}

            {siblingNotes.length > 0 ? (
              <Card>
                <CardHeader className="pb-2 md:pb-3">
                  <CardTitle className="text-xs md:text-sm flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-primary" />
                    {tp("noteChapterNotes", { count: siblingNotes.length })}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1.5 md:space-y-2">
                  {siblingNotes.map((sib) => {
                    const isCurrent = sib._id === note._id;
                    return (
                      <Link
                        key={sib._id}
                        href={`/student/notes/${sib._id}`}
                        className={cn(
                          "flex items-center justify-between gap-2 rounded-lg border p-2 md:p-2.5 text-xs transition-colors min-h-10",
                          isCurrent
                            ? "border-primary bg-accent/60 font-semibold"
                            : "border-border hover:bg-secondary/60"
                        )}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="h-3.5 w-3.5 shrink-0 text-primary" />
                          <span className="line-clamp-2">{sib.title}</span>
                        </div>
                        {sib.isCompleted ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        ) : null}
                      </Link>
                    );
                  })}
                </CardContent>
              </Card>
            ) : null}
          </aside>
        ) : null}
      </div>
    </div>
  );
}
