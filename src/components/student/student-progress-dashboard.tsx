"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  FileText,
  Flame,
  Layers,
  Library,
  PlayCircle,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useUiLocale } from "@/components/common/locale-provider";
import { type StudentScorePoint } from "@/components/dashboard/student-progress-chart";
import type { RevisionConfidence } from "@/constants/roles";
import { CONFIDENCE_META, CONFIDENCE_OPTIONS } from "@/lib/student/confidence";
import { cn } from "@/lib/utils/cn";

const LazyStudentProgressChart = dynamic(
  () =>
    import("@/components/dashboard/student-progress-chart").then(
      (mod) => mod.StudentProgressChart
    ),
  {
    ssr: false,
    loading: () => <Skeleton className="h-64 w-full rounded-2xl" />,
  }
);

export interface ChapterProgressRow {
  _id: string;
  title: string;
  doneItems: number;
  totalItems: number;
  pct: number;
  confidence?: RevisionConfidence | null;
}

export interface SubjectProgressRow {
  _id: string;
  name: string;
  classId: string;
  className: string;
  doneNotes: number;
  totalNotes: number;
  doneVideos: number;
  totalVideos: number;
  bookCount: number;
  pct: number;
  chapters: ChapterProgressRow[];
}

export interface ClassFilterOption {
  _id: string;
  name: string;
}

export function StudentProgressDashboard({
  classes,
  completedClasses = [],
  subjectRows,
  totalCompletedNotes,
  totalNotes,
  totalCompletedVideos,
  totalVideos,
  totalBooks,
  avgScore,
  passedCount,
  totalAttempts,
  chartPoints,
}: {
  classes: ClassFilterOption[];
  completedClasses?: ClassFilterOption[];
  subjectRows: SubjectProgressRow[];
  totalCompletedNotes: number;
  totalNotes: number;
  totalCompletedVideos: number;
  totalVideos: number;
  totalBooks: number;
  avgScore: number;
  passedCount: number;
  totalAttempts: number;
  chartPoints: StudentScorePoint[];
}) {
  const { tp } = useUiLocale();
  const [classFilter, setClassFilter] = useState("");
  const [expandedSubjectId, setExpandedSubjectId] = useState<string | null>(null);
  const [confidenceFilter, setConfidenceFilter] = useState<"ALL" | RevisionConfidence>("ALL");

  const visibleSubjects = useMemo(() => {
    if (!classFilter) return subjectRows;
    return subjectRows.filter((s) => s.classId === classFilter);
  }, [subjectRows, classFilter]);

  const sortedByNeedsFocus = useMemo(() => {
    const incomplete = visibleSubjects.filter(
      (s) => s.totalNotes + s.totalVideos > 0 && s.pct < 100
    );
    return [...incomplete].sort((a, b) => a.pct - b.pct);
  }, [visibleSubjects]);

  const recommendedSubject = sortedByNeedsFocus[0];

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
            <TrendingUp className="h-5 w-5 md:hidden text-primary shrink-0" />
            <TrendingUp className="hidden md:inline-block h-5 w-5 text-emerald-500 shrink-0" aria-hidden="true" />
            {tp("progressPageTitle")}
          </h1>
          <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
            {tp("progressPageDesc")}
          </p>
        </div>

        {classes.length > 1 ? (
          <select
            aria-label="Filter progress by class"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm shrink-0"
          >
            <option value="">{tp("progressClassFilterAll")}</option>
            {classes.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-2 md:gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-2.5 md:p-5 flex items-center justify-between gap-2">
            <div className="min-w-0 pt-2">
              <p className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground font-medium truncate">
                {tp("progressNotesLabel")}
              </p>
              <p className="text-lg md:text-2xl font-bold mt-0.5 md:mt-1">
                {totalCompletedNotes} / {totalNotes}
              </p>
            </div>
            <FileText className="h-5 w-5 md:h-6 md:w-6 text-primary shrink-0" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-2.5 md:p-5 flex items-center justify-between gap-2">
            <div className="min-w-0 pt-2">
              <p className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground font-medium truncate">
                {tp("progressVideosLabel")}
              </p>
              <p className="text-lg md:text-2xl font-bold mt-0.5 md:mt-1">
                {totalCompletedVideos} / {totalVideos}
              </p>
            </div>
            <PlayCircle className="h-5 w-5 md:h-6 md:w-6 text-violet-500 shrink-0" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-2.5 md:p-5 flex items-center justify-between gap-2">
            <div className="min-w-0 pt-2">
              <p className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground font-medium truncate">
                {tp("progressBooksReady")}
              </p>
              <p className="text-lg md:text-2xl font-bold mt-0.5 md:mt-1">
                {totalBooks}
              </p>
            </div>
            <Library className="h-5 w-5 md:h-6 md:w-6 text-amber-500 shrink-0" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-2.5 md:p-5 flex items-center justify-between gap-2">
            <div className="min-w-0 pt-2">
              <p className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground font-medium truncate">
                {tp("progressAvgScore")}
              </p>
              <p className="text-lg md:text-2xl font-bold mt-0.5 md:mt-1">
                {avgScore.toFixed(1)}%{" "}
                <span className="text-[11px] md:text-xs font-normal text-muted-foreground">
                  ({passedCount}/{totalAttempts})
                </span>
              </p>
            </div>
            <Award className="h-5 w-5 md:h-6 md:w-6 text-emerald-500 shrink-0" />
          </CardContent>
        </Card>
      </div>

      {recommendedSubject ? (
        <Card className="border-primary/25 bg-primary/5 pt-2">
          <CardContent className="p-3 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-2.5 min-w-0">
              <Sparkles className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs md:text-sm font-semibold truncate">
                  {tp("progressNextFocus", {
                    subject: recommendedSubject.name,
                    pct: recommendedSubject.pct,
                  })}
                </p>
                <p className="text-[11px] md:text-xs text-muted-foreground">
                  {recommendedSubject.className} ·{" "}
                  {tp("progressRemainingItems", {
                    notes: recommendedSubject.totalNotes - recommendedSubject.doneNotes,
                    videos: recommendedSubject.totalVideos - recommendedSubject.doneVideos,
                  })}
                </p>
              </div>
            </div>
            <Button size="sm" asChild className="shrink-0 self-start md:self-auto">
              <Link href={`/student/subjects/${recommendedSubject._id}`}>
                {tp("progressResumeSubject")}
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : null}

      <LazyStudentProgressChart data={chartPoints} />

      {completedClasses.length > 0 ? (
        <Card className="border-emerald-500/30 bg-emerald-500/5">
          <CardContent className="p-3 md:p-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <Award className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs md:text-sm font-semibold text-foreground">
                  {tp("progressCertUnlockedTitle")}
                </p>
                <p className="text-[11px] md:text-xs text-muted-foreground">
                  {tp("progressCertUnlockedDesc")}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {completedClasses.map((cls) => (
                <Button key={cls._id} size="sm" variant="outline" asChild>
                  <a href={`/api/certificates?classId=${cls._id}`}>
                    <Award className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    {cls.name} PDF
                  </a>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid grid-cols-2 gap-2 md:gap-4 md:grid-cols-4">
        {[
          {
            title: tp("milestoneFirstTitle"),
            desc: tp("milestoneFirstDesc"),
            unlocked: totalCompletedNotes + totalCompletedVideos >= 1,
            progressLabel: tp("milestoneDoneCount", {
              count: Math.min(1, totalCompletedNotes + totalCompletedVideos),
            }),
            icon: Sparkles,
            tone: "text-primary bg-primary/10",
          },
          {
            title: tp("milestoneNoteTitle"),
            desc: tp("milestoneNoteDesc"),
            unlocked: totalCompletedNotes >= 5,
            progressLabel: tp("milestoneNotesCount", {
              count: Math.min(5, totalCompletedNotes),
            }),
            icon: FileText,
            tone: "text-emerald-600 bg-emerald-500/12",
          },
          {
            title: tp("milestoneVideoTitle"),
            desc: tp("milestoneVideoDesc"),
            unlocked: totalCompletedVideos >= 5,
            progressLabel: tp("milestoneVideosCount", {
              count: Math.min(5, totalCompletedVideos),
            }),
            icon: Flame,
            tone: "text-amber-600 bg-amber-500/12",
          },
          {
            title: tp("milestoneHonorTitle"),
            desc: tp("milestoneHonorDesc"),
            unlocked: passedCount >= 1 && avgScore >= 75,
            progressLabel:
              totalAttempts > 0
                ? tp("milestoneAvgLabel", { pct: avgScore.toFixed(0) })
                : tp("milestoneNoTestsYet"),
            icon: Trophy,
            tone: "text-violet-600 bg-violet-500/12",
          },
        ].map((badgeItem) => {
          const BadgeIcon = badgeItem.icon;
          return (
            <Card
              key={badgeItem.title}
              className={cn(
                badgeItem.unlocked
                  ? "border-primary/30 bg-card"
                  : "opacity-75 bg-muted/20",
                "pt-2"
              )}
            >
              <CardContent className="p-3 md:p-4 flex items-start gap-2.5 md:gap-3">
                <div
                  className={`flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-xl ${badgeItem.tone}`}
                >
                  <BadgeIcon className="h-4 w-4 md:h-5 md:w-5" />
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-xs md:text-sm font-semibold truncate">
                      {badgeItem.title}
                    </p>
                    <Badge
                      variant={badgeItem.unlocked ? "success" : "outline"}
                      className="text-[10px] shrink-0"
                    >
                      {badgeItem.unlocked ? tp("milestoneEarned") : badgeItem.progressLabel}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground line-clamp-2">
                    {badgeItem.desc}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            {tp("progressBreakdownTitle")}
          </CardTitle>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setConfidenceFilter("ALL")}
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium cursor-pointer transition-colors ${confidenceFilter === "ALL"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
            >
              {tp("revFilterAllTopics")}
            </button>
            {CONFIDENCE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setConfidenceFilter(opt.value)}
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium cursor-pointer transition-colors ${confidenceFilter === opt.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
              >
                {tp(opt.labelKey)}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          {visibleSubjects.length === 0 ? (
            <EmptyState
              icon={CheckCircle2}
              title={tp("progressNoSubjectsTitle")}
              description={tp("progressNoSubjectsDesc")}
            />
          ) : (
            <div className="space-y-2 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-4">
              {visibleSubjects.map((row) => {
                const isExpanded = expandedSubjectId === row._id;
                return (
                  <div
                    key={row._id}
                    className={
                      isExpanded
                        ? "space-y-1.5 md:col-span-2 lg:col-span-3"
                        : "space-y-1.5"
                    }
                  >
                    {/* Mobile Clickable Media Progress Card */}
                    <Link
                      href={`/student/subjects/${row._id}`}
                      aria-label={`Study ${row.name} (${row.pct}% completed)`}
                      className="md:hidden group flex items-center gap-3 rounded-xl bg-muted/40 border border-border/60 p-2.5 transition-colors hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <BookOpen className="h-4 w-4" />
                        <span className="text-[10px] font-bold mt-0.5">{row.pct}%</span>
                      </div>
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-xs font-semibold text-foreground">
                            {row.name}
                          </p>
                          <span className="shrink-0 rounded-full border border-border px-1.5 py-0 text-[10px] text-muted-foreground">
                            {row.className}
                          </span>
                        </div>
                        <Progress value={row.pct} className="h-1.5" />
                        <p className="text-[11px] text-muted-foreground truncate">
                          {tp("progressNotesVideosSummary", {
                            doneNotes: row.doneNotes,
                            totalNotes: row.totalNotes,
                            doneVideos: row.doneVideos,
                            totalVideos: row.totalVideos,
                          })}{" "}
                          · {row.chapters.length} ch
                        </p>
                      </div>
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </Link>

                    {/* Desktop Card with Expandable Chapters */}
                    <div className="hidden md:flex md:flex-col md:justify-between h-full rounded-2xl border border-border/60 bg-muted/30 p-4 space-y-2.5 transition-colors hover:bg-muted/50">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{row.name}</span>
                          <Badge variant="outline">{row.className}</Badge>
                          <Badge variant="secondary">
                            {tp("progressChaptersCountBadge", {
                              count: row.chapters.length,
                            })}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-muted-foreground">
                            {tp("progressNotesVideosSummary", {
                              doneNotes: row.doneNotes,
                              totalNotes: row.totalNotes,
                              doneVideos: row.doneVideos,
                              totalVideos: row.totalVideos,
                            })}
                            {row.bookCount > 0 ? ` · ${row.bookCount} books` : ""}
                          </span>
                          <Badge variant={row.pct === 100 ? "success" : "secondary"}>
                            {row.pct}%
                          </Badge>
                        </div>
                      </div>
                      <Progress value={row.pct} />
                      <div className="flex items-center justify-between gap-2">
                        {row.chapters.length > 0 ? (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSubjectId(isExpanded ? null : row._id)
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer"
                          >
                            <Layers className="h-3.5 w-3.5 text-primary" />
                            {isExpanded
                              ? tp("progressHideChapters")
                              : tp("progressShowChapters")}
                            {isExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        ) : (
                          <span />
                        )}
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/student/subjects/${row._id}`}>
                            {tp("progressContinueStudying")}
                          </Link>
                        </Button>
                      </div>

                      {isExpanded && row.chapters.length > 0 ? (
                        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 pt-2 border-t border-border/60">
                          {row.chapters
                            .filter(
                              (ch) =>
                                confidenceFilter === "ALL" ||
                                ch.confidence === confidenceFilter
                            )
                            .map((ch) => {
                              const confMeta = ch.confidence
                                ? CONFIDENCE_META[ch.confidence]
                                : null;
                              return (
                                <Link
                                  key={ch._id}
                                  href={`/student/chapters/${ch._id}`}
                                  className="rounded-xl border border-border bg-card p-2.5 space-y-1.5 hover:border-primary/40 transition"
                                >
                                  <div className="flex items-center justify-between gap-2 text-xs">
                                    <span className="font-medium truncate">{ch.title}</span>
                                    <span className="font-semibold text-primary shrink-0">
                                      {ch.pct}%
                                    </span>
                                  </div>
                                  <Progress value={ch.pct} className="h-1.5" />
                                  <div className="flex items-center justify-between gap-1.5">
                                    <p className="text-[11px] text-muted-foreground">
                                      {tp("progressChapterItemsDone", {
                                        done: ch.doneItems,
                                        total: ch.totalItems,
                                      })}
                                    </p>
                                    {confMeta ? (
                                      <Badge
                                        variant={confMeta.badgeVariant}
                                        className="text-[10px] py-0 px-1.5 shrink-0"
                                      >
                                        {tp(confMeta.labelKey)}
                                      </Badge>
                                    ) : null}
                                  </div>
                                </Link>
                              );
                            })}
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
