"use client";

import { Activity, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, ChevronRight, CircleDot, ClipboardCheck, Clock, GraduationCap, Search } from "lucide-react";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/common/empty-state";
import { useUiLocale } from "@/components/common/locale-provider";
import { PaginationControls } from "@/components/common/pagination-controls";

import type { TestAvailability } from "@/services/test-engine";

export interface StudentTestItem {
  _id: string;
  title: string;
  description: string;
  classId: string;
  className: string;
  subjectId: string;
  subjectName: string;
  availability: TestAvailability;
  durationMinutes: number;
  questionCount: number;
  totalMarks: number;
  passingMarks?: number;
  enableNegativeMarking?: boolean;
  chapterNames?: string[];
  startDate?: string;
  endDate: string;
  maxAttempts: number;
  completedAttempts: number;
  inProgress: boolean;
}

const PAGE_SIZE = 18;

export function StudentTestsBrowser({ tests }: { tests: StudentTestItem[] }) {
  const { tp } = useUiLocale();
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);

  const classOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const t of tests) {
      if (t.classId && !map.has(t.classId)) {
        map.set(t.classId, t.className);
      }
    }
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [tests]);

  const subjectOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const t of tests) {
      if (classFilter && t.classId !== classFilter) continue;
      if (t.subjectId && !map.has(t.subjectId)) {
        map.set(t.subjectId, t.subjectName);
      }
    }
    return Array.from(map.entries())
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [tests, classFilter]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tests.filter((t) => {
      if (classFilter && t.classId !== classFilter) return false;
      if (subjectFilter && t.subjectId !== subjectFilter) return false;
      if (statusFilter && t.availability !== statusFilter) return false;
      if (
        q &&
        !t.title.toLowerCase().includes(q) &&
        !t.description.toLowerCase().includes(q) &&
        !t.subjectName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tests, search, classFilter, subjectFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-end">
        <div className="min-w-0">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 md:hidden text-primary shrink-0" />
            <ClipboardCheck className="hidden md:inline-block h-5 w-5 text-amber-500 shrink-0" aria-hidden="true" />
            {tp("studentTestsHeading")}
          </h1>
          <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
            {tp("studentTestsSub")}
          </p>
        </div>
        <Badge variant="secondary" className="w-fit shrink-0">
          {filtered.length} {filtered.length === 1 ? "test" : "tests"}
        </Badge>
      </div>

      {tests.length > 0 ? (
        <Card className="min-w-0">
          <CardContent className="p-2 md:p-4 grid grid-cols-2 gap-1.5 md:gap-3 lg:grid-cols-4 min-w-0">
            <div className="relative col-span-2 lg:col-span-1 max-md:pt-2 min-w-0">
              <Input
                placeholder={`${tp("commonSearch")}...`}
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
                className="h-9 md:h-10 w-full min-w-0 rounded-xl border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-3 text-xs md:text-sm"
              >
                <option value="">{`${tp("filterTypeAll")} ${tp("navClasses")}`}</option>
                {classOptions.map((c) => (
                  <option key={c.id} value={c.id}>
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
                className="h-9 md:h-10 w-full min-w-0 rounded-xl border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-3 text-xs md:text-sm"
              >
                <option value="">{`${tp("filterTypeAll")} ${tp("navSubjects")}`}</option>
                {subjectOptions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative col-span-2 lg:col-span-1 min-w-0">
              <CircleDot className="pointer-events-none absolute left-2 md:left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 md:h-4 md:w-4 text-muted-foreground shrink-0" />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="h-9 md:h-10 w-full min-w-0 rounded-xl border border-input bg-background pl-7 md:pl-8 pr-2 md:pr-3 text-xs md:text-sm"
              >
                <option value="">All Statuses</option>
                <option value="LIVE">Live Now</option>
                <option value="UPCOMING">Upcoming</option>
                <option value="ENDED">Ended</option>
              </select>
            </div>
          </CardContent>
        </Card>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState
          icon={ClipboardCheck}
          title={tests.length === 0 ? "No tests published yet" : "No tests match your filters"}
          description={
            tests.length === 0
              ? "Tests published for your enrolled classes will appear here."
              : "Try clearing a filter or searching another keyword."
          }
        />
      ) : (
        <>
          <div className="grid min-w-0 gap-2 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((test) => {
              const href = `/student/tests/${test._id}`;
              return (
                <div key={test._id} className="min-w-0">
                  {/* Mobile Clickable Horizontal Media Card */}
                  <Link
                    href={href}
                    aria-label={`${test.inProgress ? "Resume" : "Open"} test ${test.title}`}
                    className="md:hidden group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-w-0"
                  >
                    <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                      <ClipboardCheck className="h-6 w-6" />
                      <span className="mt-0.5 text-[10px] font-bold">
                        {test.questionCount} Qs
                      </span>
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1 min-w-0">
                        <span className="rounded-full border border-border px-1.5 py-0 text-[10px] font-medium shrink-0">
                          {test.className}
                        </span>
                        <span
                          className={`rounded-full px-1.5 py-0 text-[10px] font-medium shrink-0 ${test.availability === "LIVE"
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                            : test.availability === "UPCOMING"
                              ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                              : "bg-secondary text-secondary-foreground"
                            }`}
                        >
                          {test.availability}
                        </span>
                        <span className="truncate text-[10px] text-muted-foreground max-w-[100px]">
                          {test.subjectName}
                        </span>
                      </div>
                      <p className="min-w-0 truncate text-sm font-semibold text-foreground">
                        {test.title}
                      </p>
                      <div className="flex items-center gap-2 text-[11px] text-muted-foreground min-w-0 flex-wrap">
                        <span className="inline-flex items-center gap-0.5 shrink-0">
                          <Clock className="h-3 w-3 shrink-0" />
                          {test.durationMinutes}m · {test.totalMarks}m
                        </span>
                        <span className="truncate">
                          · {test.completedAttempts}/{test.maxAttempts} att
                          {test.inProgress ? " (Live)" : ""}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                  </Link>

                  {/* Desktop Card (Unchanged) */}
                  <Card className="hidden md:flex flex-col justify-between h-full">
                    <CardHeader className="pb-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          <Badge variant="outline">{test.className}</Badge>
                          <Badge variant="secondary">{test.subjectName}</Badge>
                        </div>
                        <Badge
                          variant={
                            test.availability === "LIVE"
                              ? "success"
                              : test.availability === "UPCOMING"
                                ? "warning"
                                : "secondary"
                          }
                        >
                          {test.availability}
                        </Badge>
                      </div>
                      <CardTitle className="pt-2 text-lg">{test.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {test.description || "Chapter assessment test."}
                      </p>
                      <div className="space-y-1.5 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5" />
                          <span>
                            {test.durationMinutes} mins · {test.questionCount} Qs ·{" "}
                            {test.totalMarks} marks
                            {test.passingMarks !== undefined ? ` (Pass: ${test.passingMarks})` : ""}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>
                            {test.availability === "UPCOMING" && test.startDate
                              ? `Starts ${format(new Date(test.startDate), "MMM d, yyyy HH:mm")}`
                              : `Ends ${format(new Date(test.endDate), "MMM d, yyyy HH:mm")}`}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span>
                            Attempts: {test.completedAttempts}/{test.maxAttempts}
                            {test.inProgress ? " (1 in progress)" : ""}
                          </span>
                          {test.enableNegativeMarking ? (
                            <Badge variant="warning" className="text-[10px]">
                              Negative Marking
                            </Badge>
                          ) : null}
                        </div>
                        {test.chapterNames && test.chapterNames.length > 0 ? (
                          <p className="truncate text-[11px] text-primary/90">
                            Chapters: {test.chapterNames.slice(0, 3).join(", ")}
                            {test.chapterNames.length > 3
                              ? ` +${test.chapterNames.length - 3}`
                              : ""}
                          </p>
                        ) : null}
                      </div>
                      <Button className="w-full" asChild>
                        <Link href={href}>
                          {test.inProgress ? "Resume Test" : "View Instructions"}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>

          <PaginationControls
            meta={{
              page: safePage,
              limit: PAGE_SIZE,
              total: filtered.length,
              totalPages,
            }}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
