"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, ClipboardCheck, Clock, Search } from "lucide-react";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/common/empty-state";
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
  endDate: string;
  maxAttempts: number;
  completedAttempts: number;
  inProgress: boolean;
}

const PAGE_SIZE = 18;

export function StudentTestsBrowser({ tests }: { tests: StudentTestItem[] }) {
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
    <div className="space-y-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Online Test Series</h1>
          <p className="text-sm text-muted-foreground">
            Attempt scheduled assessments for your enrolled classes and review your scores.
          </p>
        </div>
        <Badge variant="secondary" className="w-fit">
          {filtered.length} {filtered.length === 1 ? "test" : "tests"}
        </Badge>
      </div>

      {tests.length > 0 ? (
        <Card>
          <CardContent className="p-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search test title or subject..."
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
                setPage(1);
              }}
              className="h-11 sm:h-10 rounded-xl border border-input bg-background px-3 text-base sm:text-sm"
            >
              <option value="">All Enrolled Classes</option>
              {classOptions.map((c) => (
                <option key={c.id} value={c.id}>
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
              className="h-11 sm:h-10 rounded-xl border border-input bg-background px-3 text-base sm:text-sm"
            >
              <option value="">All Subjects</option>
              {subjectOptions.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="h-11 sm:h-10 rounded-xl border border-input bg-background px-3 text-base sm:text-sm"
            >
              <option value="">All Statuses</option>
              <option value="LIVE">Live Now</option>
              <option value="UPCOMING">Upcoming</option>
              <option value="ENDED">Ended</option>
            </select>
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
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((test) => (
              <Card key={test._id} className="flex flex-col justify-between">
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
                        {test.durationMinutes} mins · {test.questionCount} questions ·{" "}
                        {test.totalMarks} marks
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Ends {format(new Date(test.endDate), "MMM d, yyyy HH:mm")}</span>
                    </div>
                    <p>
                      Attempts: {test.completedAttempts}/{test.maxAttempts}
                      {test.inProgress ? " (1 in progress)" : ""}
                    </p>
                  </div>
                  <Button className="w-full" asChild>
                    <Link href={`/student/tests/${test._id}`}>
                      {test.inProgress ? "Resume Test" : "View Instructions"}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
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
