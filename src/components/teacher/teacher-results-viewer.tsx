"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { type ColumnDef } from "@tanstack/react-table";
import {
  Award,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  Eye,
  RotateCcw,
  Search,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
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
import { DataTable } from "@/components/tables/data-table";
import { StatCard } from "@/components/common/stat-card";
import { ATTEMPT_STATUS } from "@/constants/roles";
import { downloadCsv } from "@/lib/utils/csv";
import type { PaginationMeta } from "@/types";

interface TestOption {
  _id: string;
  title: string;
}

interface AttemptRow {
  _id: string;
  attemptNumber: number;
  status: string;
  submittedAt?: string;
  timeTakenSeconds: number;
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  isPassed: boolean;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  testId: { _id: string; title: string } | null;
  studentId: {
    _id: string;
    name: string;
    email: string;
    enrollmentNumber?: string;
  } | null;
}

interface ReviewItem {
  questionId: string;
  questionText: string;
  questionImage?: string;
  options: Array<{ id: string; text: string }>;
  selectedOptions: string[];
  correctAnswers: string[];
  isCorrect: boolean;
  isUnanswered: boolean;
  marks: number;
  negativeMarks?: number;
  explanation?: string;
}

interface AttemptSummary {
  totalAttempts: number;
  avgPercentage: number;
  passedCount: number;
  passRate: number;
}

interface TeacherResultsViewerProps {
  initialTestId?: string;
  initialSearch?: string;
  initialPassed?: string;
  initialStatus?: string;
}

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return "0m";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
}

export function TeacherResultsViewer({
  initialTestId = "",
  initialSearch = "",
  initialPassed = "",
  initialStatus = "",
}: TeacherResultsViewerProps) {
  const [tests, setTests] = useState<TestOption[]>([]);
  const [items, setItems] = useState<AttemptRow[]>([]);
  const [summary, setSummary] = useState<AttemptSummary>({
    totalAttempts: 0,
    avgPercentage: 0,
    passedCount: 0,
    passRate: 0,
  });
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 15,
    total: 0,
    totalPages: 1,
  });
  const [testFilter, setTestFilter] = useState(initialTestId);
  const [search, setSearch] = useState(initialSearch);
  const [passedFilter, setPassedFilter] = useState(initialPassed);
  const [statusFilter, setStatusFilter] = useState(initialStatus);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const [detailAttempt, setDetailAttempt] = useState<AttemptRow | null>(null);
  const [review, setReview] = useState<ReviewItem[]>([]);
  const [loadingDetail, setLoadingDetail] = useState(false);

  useEffect(() => {
    fetch("/api/tests?limit=100")
      .then((r) => r.json())
      .then((p) => {
        if (p.success) setTests(p.data);
      })
      .catch(() => {});
  }, []);

  const fetchResults = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "15",
        withSummary: "1",
      });
      if (testFilter) params.set("testId", testFilter);
      if (search.trim()) params.set("search", search.trim());
      if (passedFilter) params.set("passed", passedFilter);
      if (statusFilter) params.set("status", statusFilter);

      const res = await fetch(`/api/attempts?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        if (Array.isArray(payload.data)) {
          setItems(payload.data);
        } else {
          setItems(payload.data?.items || []);
          if (payload.data?.summary) {
            setSummary(payload.data.summary);
          }
        }
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, testFilter, search, passedFilter, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchResults();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchResults]);

  const openReview = useCallback(async (row: AttemptRow) => {
    setDetailAttempt(row);
    setReview([]);
    setLoadingDetail(true);
    try {
      const res = await fetch(`/api/attempts/${row._id}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setReview(payload.data.review || []);
      }
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  const hasActiveFilters = Boolean(
    testFilter || search.trim() || passedFilter || statusFilter
  );

  function resetFilters() {
    setTestFilter("");
    setSearch("");
    setPassedFilter("");
    setStatusFilter("");
    setPage(1);
  }

  const columns = useMemo<ColumnDef<AttemptRow>[]>(
    () => [
      {
        accessorFn: (row) => row.studentId?.name || "Student",
        id: "student",
        header: "Student",
        cell: ({ row }) => {
          const stu = row.original.studentId;
          return (
            <div>
              {stu?._id ? (
                <Link
                  href={`/teacher/students/${stu._id}`}
                  className="font-medium hover:text-primary hover:underline"
                >
                  {stu.name || "Student"}
                </Link>
              ) : (
                <p className="font-medium">Student</p>
              )}
              <p className="text-xs text-muted-foreground">
                {stu?.email}
                {stu?.enrollmentNumber ? ` · #${stu.enrollmentNumber}` : ""}
              </p>
            </div>
          );
        },
      },
      {
        accessorFn: (row) => row.testId?.title || "Test",
        id: "test",
        header: "Test",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">
              {row.original.testId?.title || "Test"}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span>Attempt #{row.original.attemptNumber}</span>
              <span>· {formatDuration(row.original.timeTakenSeconds)}</span>
              {row.original.status === ATTEMPT_STATUS.AUTO_SUBMITTED ? (
                <Badge variant="outline" className="text-[10px] py-0 px-1.5">
                  Auto
                </Badge>
              ) : null}
            </div>
          </div>
        ),
      },
      {
        accessorKey: "percentage",
        header: "Score",
        cell: ({ row }) => (
          <span className="font-medium">
            {row.original.obtainedMarks}/{row.original.totalMarks} (
            {row.original.percentage.toFixed(1)}%)
          </span>
        ),
      },
      {
        id: "accuracy",
        header: "Breakdown",
        enableSorting: false,
        cell: ({ row }) => (
          <span className="text-xs text-muted-foreground">
            {row.original.correctCount}✓ · {row.original.incorrectCount}✗ ·{" "}
            {row.original.unansweredCount} skipped
          </span>
        ),
      },
      {
        accessorKey: "isPassed",
        header: "Status",
        cell: ({ row }) => (
          <Badge variant={row.original.isPassed ? "success" : "destructive"}>
            {row.original.isPassed ? "Passed" : "Failed"}
          </Badge>
        ),
      },
      {
        accessorKey: "submittedAt",
        header: "Submitted",
        cell: ({ row }) => (
          <span className="text-xs text-muted-foreground">
            {row.original.submittedAt
              ? format(new Date(row.original.submittedAt), "MMM d, HH:mm")
              : "—"}
          </span>
        ),
      },
      {
        id: "actions",
        header: "Review",
        enableSorting: false,
        cell: ({ row }) => (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => void openReview(row.original)}
            aria-label="Review submission"
          >
            <Eye className="h-4 w-4" />
          </Button>
        ),
      },
    ],
    [openReview]
  );

  function handleExportCsv() {
    downloadCsv(
      "test-results-export",
      [
        "Student Name",
        "Student Email",
        "Enrollment #",
        "Test Title",
        "Attempt #",
        "Obtained Marks",
        "Total Marks",
        "Percentage",
        "Outcome",
        "Submission Mode",
        "Time Taken",
        "Correct",
        "Incorrect",
        "Unanswered",
        "Submitted At",
      ],
      items.map((r) => [
        r.studentId?.name || "Student",
        r.studentId?.email || "",
        r.studentId?.enrollmentNumber || "",
        r.testId?.title || "Test",
        r.attemptNumber,
        r.obtainedMarks,
        r.totalMarks,
        r.percentage.toFixed(1),
        r.isPassed ? "Passed" : "Failed",
        r.status,
        formatDuration(r.timeTakenSeconds),
        r.correctCount,
        r.incorrectCount,
        r.unansweredCount,
        r.submittedAt ? format(new Date(r.submittedAt), "yyyy-MM-dd HH:mm") : "",
      ])
    );
    toast.success(`Exported ${items.length} result row(s)`);
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-center">
        <div>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-1.5 md:block">
            <BarChart3 className="h-4 w-4 text-primary shrink-0 md:hidden" />
            <BarChart3 className="hidden md:inline-block h-4 w-4 text-amber-500 mr-1.5" aria-hidden="true" />
            <span>Test Results &amp; Submissions</span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-none">
            Monitor aggregated test performance, filter attempts, and inspect full answer sheets.
          </p>
        </div>
        {items.length > 0 ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            className="hidden md:inline-flex shrink-0"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4">
        <StatCard
          title="Total Submissions"
          value={summary.totalAttempts || meta.total}
          subtitle="Across matching filters"
          icon={Users}
          tone="primary"
        />
        <StatCard
          title="Average Score"
          value={`${summary.avgPercentage.toFixed(1)}%`}
          subtitle="Filtered cohort mean"
          icon={Award}
          tone="violet"
        />
        <div className="col-span-2 md:col-span-1">
          <StatCard
            title="Pass Rate"
            value={`${summary.passRate}%`}
            subtitle={`${summary.passedCount} passed overall`}
            icon={CheckCircle2}
            tone="emerald"
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search student name, email, or enrollment #..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9 max-md:h-9"
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:contents">
            <select
              value={testFilter}
              onChange={(e) => {
                setTestFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by test"
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm md:max-w-[220px]"
            >
              <option value="">All Tests</option>
              {tests.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.title}
                </option>
              ))}
            </select>
            <select
              value={passedFilter}
              onChange={(e) => {
                setPassedFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by pass or fail"
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Outcomes</option>
              <option value="true">Passed Only</option>
              <option value="false">Failed Only</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by submission mode"
              className="col-span-2 sm:col-span-1 h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Modes</option>
              <option value={ATTEMPT_STATUS.SUBMITTED}>Submitted</option>
              <option value={ATTEMPT_STATUS.AUTO_SUBMITTED}>Auto-Submitted</option>
            </select>
            {hasActiveFilters ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="col-span-2 sm:col-span-3 md:col-span-1 h-9 px-2.5 text-xs shrink-0"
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
          icon={BarChart3}
          title="No test submissions found"
          description="Try clearing filters or wait until students complete an assessment."
        />
      ) : (
        <>
          <div className="md:hidden space-y-2">
            {items.map((row) => (
              <button
                key={row._id}
                type="button"
                onClick={() => void openReview(row)}
                aria-label={`Review submission from ${row.studentId?.name || "Student"}`}
                className="w-full text-left flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 shadow-sm transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div
                  className={
                    row.isPassed
                      ? "h-[72px] w-[72px] rounded-lg bg-emerald-500/10 text-emerald-600 flex flex-col items-center justify-center shrink-0"
                      : "h-[72px] w-[72px] rounded-lg bg-destructive/10 text-destructive flex flex-col items-center justify-center shrink-0"
                  }
                >
                  <span className="text-base font-bold leading-none">
                    {Math.round(row.percentage)}%
                  </span>
                  <span className="text-[10px] font-semibold uppercase mt-1">
                    {row.isPassed ? "Passed" : "Failed"}
                  </span>
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1 flex-wrap">
                    <Badge variant="outline">#{row.attemptNumber}</Badge>
                    <Badge variant={row.isPassed ? "success" : "destructive"}>
                      {row.isPassed ? "Passed" : "Failed"}
                    </Badge>
                    {row.status === ATTEMPT_STATUS.AUTO_SUBMITTED ? (
                      <Badge variant="secondary">Auto</Badge>
                    ) : null}
                  </div>
                  <p className="text-sm font-semibold leading-tight truncate">
                    {row.studentId?.name || "Student"}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {row.testId?.title || "Test"}
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {row.obtainedMarks}/{row.totalMarks} · {row.correctCount}✓{" "}
                    {row.incorrectCount}✗ · {formatDuration(row.timeTakenSeconds)} ·{" "}
                    {row.submittedAt
                      ? format(new Date(row.submittedAt), "MMM d")
                      : "—"}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <DataTable columns={columns} data={items} />
          </div>
        </>
      )}

      <PaginationControls meta={meta} onPageChange={setPage} />

      <Dialog
        open={Boolean(detailAttempt)}
        onOpenChange={(open) => !open && setDetailAttempt(null)}
      >
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex flex-wrap items-center gap-2">
              <span>
                {detailAttempt?.studentId?.name} — {detailAttempt?.testId?.title}
              </span>
              {detailAttempt ? (
                <Badge
                  variant={detailAttempt.isPassed ? "success" : "destructive"}
                >
                  {detailAttempt.isPassed ? "Passed" : "Failed"}
                </Badge>
              ) : null}
              {detailAttempt?.status === ATTEMPT_STATUS.AUTO_SUBMITTED ? (
                <Badge variant="outline">Auto-Submitted</Badge>
              ) : null}
            </DialogTitle>
            <DialogDescription className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>
                  Score: {detailAttempt?.obtainedMarks}/{detailAttempt?.totalMarks} (
                  {detailAttempt?.percentage.toFixed(1)}%)
                </span>
                {detailAttempt ? (
                  <>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {formatDuration(detailAttempt.timeTakenSeconds)}
                    </span>
                    <span>
                      {detailAttempt.correctCount}✓ · {detailAttempt.incorrectCount}✗ ·{" "}
                      {detailAttempt.unansweredCount} skipped
                    </span>
                  </>
                ) : null}
              </span>
              {detailAttempt?.studentId?._id ? (
                <Link
                  href={`/teacher/students/${detailAttempt.studentId._id}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  Student Profile
                  <ExternalLink className="h-3 w-3" />
                </Link>
              ) : null}
            </DialogDescription>
          </DialogHeader>
          {loadingDetail ? (
            <Skeleton className="h-48 md:h-60 w-full" />
          ) : (
            <div className="max-h-[60vh] md:max-h-[65vh] overflow-y-auto space-y-2.5 md:space-y-3 pr-1">
              {review.map((r, idx) => (
                <div
                  key={r.questionId}
                  className="rounded-lg border border-border p-2.5 md:p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-semibold">Q{idx + 1}</span>
                      <span>+{r.marks} marks</span>
                      {r.negativeMarks ? (
                        <span className="text-destructive">
                          -{r.negativeMarks} wrong
                        </span>
                      ) : null}
                    </div>
                    <Badge
                      variant={
                        r.isUnanswered
                          ? "secondary"
                          : r.isCorrect
                            ? "success"
                            : "destructive"
                      }
                    >
                      {r.isUnanswered
                        ? "Unanswered"
                        : r.isCorrect
                          ? "Correct"
                          : "Incorrect"}
                    </Badge>
                  </div>
                  <p className="text-xs md:text-sm font-medium whitespace-pre-wrap">
                    {r.questionText}
                  </p>
                  {r.questionImage ? (
                    <div className="overflow-hidden rounded-lg border border-border bg-muted/30 max-w-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={r.questionImage}
                        alt={`Question ${idx + 1} visual`}
                        className="max-h-48 w-full object-contain"
                      />
                    </div>
                  ) : null}
                  <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2">
                    {r.options.map((opt) => {
                      const isSelected = r.selectedOptions.includes(opt.id);
                      const isCorrect = r.correctAnswers.includes(opt.id);
                      return (
                        <div
                          key={opt.id}
                          className={`rounded-md border px-2.5 md:px-3 py-1 md:py-1.5 text-xs ${
                            isCorrect
                              ? "border-emerald-500 bg-emerald-500/10"
                              : isSelected
                                ? "border-destructive bg-destructive/10"
                                : "border-border"
                          }`}
                        >
                          <span className="uppercase font-mono mr-1.5">
                            {opt.id}.
                          </span>
                          {opt.text}
                          {isSelected ? " (Selected)" : ""}
                        </div>
                      );
                    })}
                  </div>
                  {r.explanation ? (
                    <div className="rounded-md bg-muted/50 px-2.5 py-2 text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground">
                        Explanation:{" "}
                      </span>
                      {r.explanation}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
