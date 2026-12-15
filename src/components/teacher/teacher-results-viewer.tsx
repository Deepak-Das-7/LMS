"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import {
  Award,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Eye,
  Users,
} from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  options: Array<{ id: string; text: string }>;
  selectedOptions: string[];
  correctAnswers: string[];
  isCorrect: boolean;
  isUnanswered: boolean;
  marks: number;
  explanation?: string;
}

export function TeacherResultsViewer() {
  const [tests, setTests] = useState<TestOption[]>([]);
  const [items, setItems] = useState<AttemptRow[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 15,
    total: 0,
    totalPages: 1,
  });
  const [testFilter, setTestFilter] = useState("");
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
      });
      if (testFilter) params.set("testId", testFilter);

      const res = await fetch(`/api/attempts?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, testFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchResults();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchResults]);

  const openReview = useCallback(async (row: AttemptRow) => {
    setDetailAttempt(row);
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

  const columns = useMemo<ColumnDef<AttemptRow>[]>(
    () => [
      {
        accessorFn: (row) => row.studentId?.name || "Student",
        id: "student",
        header: "Student",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">
              {row.original.studentId?.name || "Student"}
            </p>
            <p className="text-xs text-muted-foreground">
              {row.original.studentId?.email}
            </p>
          </div>
        ),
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
            <p className="text-xs text-muted-foreground">
              Attempt #{row.original.attemptNumber}
            </p>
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

  const avgPct =
    items.length > 0
      ? items.reduce((s, r) => s + r.percentage, 0) / items.length
      : 0;
  const passRate =
    items.length > 0
      ? (items.filter((r) => r.isPassed).length / items.length) * 100
      : 0;

  return (
    <div className="space-y-3 md:space-y-6">
      <div>
        <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-1.5 md:block">
          <BarChart3 className="h-4 w-4 text-primary shrink-0 md:hidden" />
          <span>Test Results &amp; Submissions</span>
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-none">
          Monitor student scores, sort submissions, and inspect individual answer sheets.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4">
        <StatCard
          title="Total Submissions"
          value={meta.total}
          icon={Users}
          tone="primary"
        />
        <StatCard
          title="Average Score (Page)"
          value={`${avgPct.toFixed(1)}%`}
          icon={Award}
          tone="violet"
        />
        <div className="col-span-2 md:col-span-1">
          <StatCard
            title="Pass Rate (Page)"
            value={`${passRate.toFixed(0)}%`}
            icon={CheckCircle2}
            tone="emerald"
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-col md:flex-row gap-2 md:gap-3 md:items-center">
          <select
            value={testFilter}
            onChange={(e) => {
              setTestFilter(e.target.value);
              setPage(1);
            }}
            className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm w-full md:w-auto md:min-w-[240px]"
          >
            <option value="">All Tests</option>
            {tests.map((t) => (
              <option key={t._id} value={t._id}>
                {t.title}
              </option>
            ))}
          </select>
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
          title="No test submissions yet"
          description="Submitted student attempts will appear here with scores and detailed answer breakdowns."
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
                  </div>
                  <p className="text-sm font-semibold leading-tight truncate">
                    {row.studentId?.name || "Student"}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {row.testId?.title || "Test"}
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {row.obtainedMarks}/{row.totalMarks} · {row.correctCount}✓{" "}
                    {row.incorrectCount}✗ ·{" "}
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
            <DialogTitle>
              {detailAttempt?.studentId?.name} — {detailAttempt?.testId?.title}
            </DialogTitle>
            <DialogDescription>
              Score: {detailAttempt?.obtainedMarks}/{detailAttempt?.totalMarks} (
              {detailAttempt?.percentage.toFixed(1)}%)
            </DialogDescription>
          </DialogHeader>
          {loadingDetail ? (
            <Skeleton className="h-48 md:h-60 w-full" />
          ) : (
            <div className="max-h-[60vh] md:max-h-[65vh] overflow-y-auto space-y-2.5 md:space-y-3">
              {review.map((r, idx) => (
                <div
                  key={r.questionId}
                  className="rounded-lg border border-border p-2.5 md:p-4 space-y-1.5 md:space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-muted-foreground">
                      Q{idx + 1}
                    </span>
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
                  <p className="text-xs md:text-sm font-medium">{r.questionText}</p>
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
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
