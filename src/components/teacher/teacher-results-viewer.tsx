"use client";

import { useCallback, useEffect, useState } from "react";
import { BarChart3, Eye } from "lucide-react";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/common/empty-state";
import { PaginationControls } from "@/components/common/pagination-controls";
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

  async function openReview(row: AttemptRow) {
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
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Test Results &amp; Submissions
        </h1>
        <p className="text-sm text-muted-foreground">
          Monitor student scores, pass/fail outcomes, and review individual answer sheets.
        </p>
      </div>

      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row gap-3 sm:items-center">
          <select
            value={testFilter}
            onChange={(e) => {
              setTestFilter(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm min-w-[240px]"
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
        <div className="space-y-3">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={BarChart3}
          title="No test submissions yet"
          description="Submitted student attempts will appear here with scores and detailed answer breakdowns."
        />
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Test</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Accuracy</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead className="text-right">Review</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((row) => (
                <TableRow key={row._id}>
                  <TableCell>
                    <p className="font-medium">
                      {row.studentId?.name || "Student"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {row.studentId?.email}
                    </p>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{row.testId?.title || "Test"}</p>
                    <p className="text-xs text-muted-foreground">
                      Attempt #{row.attemptNumber}
                    </p>
                  </TableCell>
                  <TableCell className="font-medium">
                    {row.obtainedMarks}/{row.totalMarks} (
                    {row.percentage.toFixed(1)}%)
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {row.correctCount}✓ · {row.incorrectCount}✗ ·{" "}
                    {row.unansweredCount} skipped
                  </TableCell>
                  <TableCell>
                    <Badge variant={row.isPassed ? "success" : "destructive"}>
                      {row.isPassed ? "Passed" : "Failed"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {row.submittedAt
                      ? format(new Date(row.submittedAt), "MMM d, HH:mm")
                      : "—"}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => void openReview(row)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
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
            <Skeleton className="h-60 w-full" />
          ) : (
            <div className="max-h-[65vh] overflow-y-auto space-y-3">
              {review.map((r, idx) => (
                <div
                  key={r.questionId}
                  className="rounded-lg border border-border p-4 space-y-2"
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
                  <p className="text-sm font-medium">{r.questionText}</p>
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {r.options.map((opt) => {
                      const isSelected = r.selectedOptions.includes(opt.id);
                      const isCorrect = r.correctAnswers.includes(opt.id);
                      return (
                        <div
                          key={opt.id}
                          className={`rounded-md border px-3 py-1.5 text-xs ${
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
