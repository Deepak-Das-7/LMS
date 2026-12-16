"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileText,
  Filter,
  Layers,
  PlayCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/common/empty-state";
import { useUiLocale } from "@/components/common/locale-provider";
import { ChapterConfidenceControl } from "@/components/student/chapter-confidence-control";
import { REVISION_CONFIDENCE, type RevisionConfidence } from "@/constants/roles";
import { CONFIDENCE_META } from "@/lib/student/confidence";
import { cn } from "@/lib/utils/cn";

export interface SubjectChapterCardItem {
  _id: string;
  orderNumber: number;
  title: string;
  description?: string;
  noteCount: number;
  videoCount: number;
  totalCount: number;
  pct: number;
  confidence: RevisionConfidence | null;
}

type ConfidenceFilterKey = "ALL" | RevisionConfidence | "UNTAGGED";

export function SubjectChaptersBrowser({
  chapters,
}: {
  chapters: SubjectChapterCardItem[];
}) {
  const { locale, tp } = useUiLocale();
  const [confidenceByChapter, setConfidenceByChapter] = useState<
    Record<string, RevisionConfidence | null>
  >(() =>
    Object.fromEntries(chapters.map((c) => [c._id, c.confidence]))
  );
  const [filter, setFilter] = useState<ConfidenceFilterKey>("ALL");

  const counts = useMemo(() => {
    const map: Record<ConfidenceFilterKey, number> = {
      ALL: chapters.length,
      [REVISION_CONFIDENCE.NEEDS_REVISION]: 0,
      [REVISION_CONFIDENCE.PRACTICED]: 0,
      [REVISION_CONFIDENCE.MASTERED]: 0,
      UNTAGGED: 0,
    };
    for (const ch of chapters) {
      const st = confidenceByChapter[ch._id] ?? null;
      if (!st) {
        map.UNTAGGED += 1;
      } else {
        map[st] += 1;
      }
    }
    return map;
  }, [chapters, confidenceByChapter]);

  const filtered = useMemo(() => {
    if (filter === "ALL") return chapters;
    return chapters.filter((ch) => {
      const st = confidenceByChapter[ch._id] ?? null;
      if (filter === "UNTAGGED") return st === null;
      return st === filter;
    });
  }, [chapters, confidenceByChapter, filter]);

  const filterChips: Array<{ key: ConfidenceFilterKey; label: string }> = [
    { key: "ALL", label: tp("revFilterAll") },
    { key: REVISION_CONFIDENCE.NEEDS_REVISION, label: tp("revNeedsRevision") },
    { key: REVISION_CONFIDENCE.PRACTICED, label: tp("revPracticed") },
    { key: REVISION_CONFIDENCE.MASTERED, label: tp("revMastered") },
    { key: "UNTAGGED", label: tp("revUntagged") },
  ];

  return (
    <div className="space-y-3 md:space-y-4">
      <div
        role="group"
        aria-label={tp("revFilterLabel")}
        className="flex items-center gap-1.5 overflow-x-auto pb-1"
      >
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground shrink-0 pr-1">
          <Filter className="h-3.5 w-3.5 text-primary" />
          <span className="hidden sm:inline">{tp("revFilterLabel")}</span>
        </span>
        {filterChips.map((chip) => {
          const active = filter === chip.key;
          return (
            <button
              key={chip.key}
              type="button"
              onClick={() => setFilter(chip.key)}
              aria-pressed={active}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium shrink-0 min-h-9 md:min-h-8 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-2xs"
                  : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <span>{chip.label}</span>
              <span className="text-[10px] opacity-80">({counts[chip.key]})</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Layers}
          title={tp("revNoMatchTitle")}
          description={tp("revNoMatchDesc")}
          action={
            <Button variant="outline" size="sm" onClick={() => setFilter("ALL")}>
              {tp("revShowAllBtn")}
            </Button>
          }
        />
      ) : (
        <div className="space-y-2 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-4">
          {filtered.map((ch) => {
            const href = `/student/chapters/${ch._id}`;
            const currentConfidence = confidenceByChapter[ch._id] ?? null;
            const confidenceInfo = currentConfidence
              ? CONFIDENCE_META[currentConfidence]
              : null;

            return (
              <div key={ch._id}>
                {/* Mobile Clickable Media-Object Chapter Card */}
                <Link
                  href={href}
                  aria-label={`Study Chapter ${ch.orderNumber}: ${ch.title} (${ch.pct}% done)`}
                  className="md:hidden group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                    <span className="text-[10px] font-semibold uppercase tracking-wider opacity-80">
                      Ch
                    </span>
                    <span className="text-lg font-bold leading-none">
                      {ch.orderNumber}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {ch.title}
                      </p>
                      <span className="text-[10px] font-semibold text-primary shrink-0">
                        {ch.pct}%
                      </span>
                    </div>
                    <Progress value={ch.pct} className="h-1.5" />
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="h-3 w-3 text-primary" />
                        {ch.noteCount} {ch.noteCount === 1 ? "Note" : "Notes"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <PlayCircle className="h-3 w-3 text-violet-500" />
                        {ch.videoCount} {ch.videoCount === 1 ? "Video" : "Videos"}
                      </span>
                      {confidenceInfo ? (
                        <Badge
                          variant={confidenceInfo.badgeVariant}
                          className="text-[10px] py-0 px-1.5"
                        >
                          {locale === "en"
                            ? confidenceInfo.shortLabel
                            : tp(confidenceInfo.labelKey)}
                        </Badge>
                      ) : null}
                    </div>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                    aria-hidden="true"
                  />
                </Link>

                {/* Desktop Card */}
                <Card className="hidden md:flex md:flex-col md:justify-between hover:shadow-md transition-all h-full">
                  <CardContent className="p-5 flex flex-col justify-between gap-3.5 h-full">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="secondary">Chapter {ch.orderNumber}</Badge>
                        {ch.totalCount > 0 && ch.pct === 100 ? (
                          <Badge variant="success" className="gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            Done
                          </Badge>
                        ) : (
                          <span className="text-xs font-semibold text-primary">
                            {ch.pct}%
                          </span>
                        )}
                      </div>
                      <h2 className="text-base font-semibold leading-snug line-clamp-2">
                        {ch.title}
                      </h2>
                      {ch.description ? (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {ch.description}
                        </p>
                      ) : null}
                    </div>
                    <div className="space-y-3 pt-1">
                      <Progress value={ch.pct} className="h-1.5" />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <FileText className="h-3.5 w-3.5 text-primary" />
                          {ch.noteCount} notes
                        </span>
                        <span className="flex items-center gap-1">
                          <PlayCircle className="h-3.5 w-3.5 text-violet-500" />
                          {ch.videoCount} videos
                        </span>
                      </div>
                      <ChapterConfidenceControl
                        chapterId={ch._id}
                        initialStatus={currentConfidence}
                        compact
                        onStatusChange={(next) =>
                          setConfidenceByChapter((prev) => ({
                            ...prev,
                            [ch._id]: next,
                          }))
                        }
                      />
                      <Button asChild className="w-full" size="sm">
                        <Link href={href}>
                          {tp("revStudyChapter")}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
