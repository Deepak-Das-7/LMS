"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  Download,
  Eye,
  GraduationCap,
  Hash,
  Mail,
  Plus,
  RotateCcw,
  Search,
  UserCheck,
  UserX,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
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
import { ENROLLMENT_STATUS, USER_STATUS } from "@/constants/roles";
import { downloadCsv } from "@/lib/utils/csv";
import type { PaginationMeta } from "@/types";

interface ClassOption {
  _id: string;
  name: string;
}

interface StudentRow {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  enrollmentNumber?: string;
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
  enrollments: Array<{
    enrollmentId: string;
    classId: string;
    className: string;
    status: string;
  }>;
}

interface StudentsManagerProps {
  initialEnrollmentFilter?: string;
  initialClassId?: string;
  initialStatusFilter?: string;
  initialSearch?: string;
}

export function StudentsManager({
  initialEnrollmentFilter = "",
  initialClassId = "",
  initialStatusFilter = "",
  initialSearch = "",
}: StudentsManagerProps) {
  const [classes, setClasses] = useState<ClassOption[]>([]);
  const [items, setItems] = useState<StudentRow[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [classFilter, setClassFilter] = useState(initialClassId);
  const [statusFilter, setStatusFilter] = useState(initialStatusFilter);
  const [enrollmentFilter, setEnrollmentFilter] = useState(
    initialEnrollmentFilter
  );
  const [page, setPage] = useState(1);

  const [enrollTarget, setEnrollTarget] = useState<StudentRow | null>(null);
  const [mobileStudentId, setMobileStudentId] = useState<string | null>(null);
  const mobileStudent = mobileStudentId
    ? items.find((item) => item._id === mobileStudentId) ?? null
    : null;
  const [selectedClassId, setSelectedClassId] = useState("");
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    fetch("/api/classes?limit=100")
      .then((r) => r.json())
      .then((p) => {
        if (p.success) setClasses(p.data);
      })
      .catch(() => {});
  }, []);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "12",
      });
      if (search.trim()) params.set("search", search.trim());
      if (classFilter) params.set("classId", classFilter);
      if (statusFilter) params.set("status", statusFilter);
      if (enrollmentFilter) params.set("enrollmentStatus", enrollmentFilter);

      const res = await fetch(`/api/students?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, statusFilter, enrollmentFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchStudents();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchStudents]);

  async function toggleStudentStatus(stu: StudentRow) {
    const nextStatus =
      stu.status === USER_STATUS.ACTIVE
        ? USER_STATUS.INACTIVE
        : USER_STATUS.ACTIVE;
    const res = await fetch(`/api/students/${stu._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success(`Student account ${nextStatus.toLowerCase()}`);
      void fetchStudents();
    } else {
      toast.error(payload.message || "Failed to update student");
    }
  }

  async function handleAssignClass(e: React.FormEvent) {
    e.preventDefault();
    if (!enrollTarget || !selectedClassId) return;
    setEnrolling(true);
    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: enrollTarget._id,
          classId: selectedClassId,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not assign class");
        return;
      }
      toast.success("Class enrollment added");
      setEnrollTarget(null);
      setSelectedClassId("");
      void fetchStudents();
    } finally {
      setEnrolling(false);
    }
  }

  async function removeEnrollment(enrollmentId: string) {
    const res = await fetch(`/api/enrollments/${enrollmentId}`, {
      method: "DELETE",
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success("Enrollment removed");
      void fetchStudents();
    } else {
      toast.error(payload.message || "Could not remove enrollment");
    }
  }

  async function updateEnrollmentStatus(
    enrollmentId: string,
    status: "ACTIVE" | "SUSPENDED" | "COMPLETED"
  ) {
    const res = await fetch(`/api/enrollments/${enrollmentId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success(`Enrollment marked ${status.toLowerCase()}`);
      void fetchStudents();
    } else {
      toast.error(payload.message || "Could not update enrollment");
    }
  }

  const hasActiveFilters = Boolean(
    search.trim() || classFilter || statusFilter || enrollmentFilter
  );

  function resetFilters() {
    setSearch("");
    setClassFilter("");
    setStatusFilter("");
    setEnrollmentFilter("");
    setPage(1);
  }

  function handleExportCsv() {
    downloadCsv(
      "students-roster",
      ["Name", "Email", "Enrollment #", "Phone", "Status", "Enrolled Classes", "Joined"],
      items.map((stu) => [
        stu.name,
        stu.email,
        stu.enrollmentNumber || "",
        stu.phone || "",
        stu.status,
        stu.enrollments.map((e) => `${e.className} (${e.status})`).join("; "),
        format(new Date(stu.createdAt), "yyyy-MM-dd"),
      ])
    );
    toast.success(`Exported ${items.length} student row(s)`);
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-center">
        <div>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-1.5 md:block">
            <Users className="h-4 w-4 text-primary shrink-0 md:hidden" />
            <Users className="hidden md:inline-block h-4 w-4 text-cyan-500 mr-1.5" aria-hidden="true" />
            <span>Student Management</span>
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 md:line-clamp-none">
            Manage registered students, class enrollments, account status, and performance.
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

      <Card>
        <CardContent className="p-2.5 md:p-4 flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or enrollment #..."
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
              value={classFilter}
              onChange={(e) => {
                setClassFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by class"
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Classes</option>
              {classes.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
            <select
              value={enrollmentFilter}
              onChange={(e) => {
                setEnrollmentFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by enrollment status"
              className="h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Enrollments</option>
              <option value="UNENROLLED">Unenrolled</option>
              <option value={ENROLLMENT_STATUS.ACTIVE}>Active Enrollment</option>
              <option value={ENROLLMENT_STATUS.SUSPENDED}>Pending / Paused</option>
              <option value={ENROLLMENT_STATUS.COMPLETED}>Completed</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by account status"
              className="col-span-2 sm:col-span-1 h-9 md:h-10 rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
            >
              <option value="">All Account Statuses</option>
              <option value="ACTIVE">Active Account</option>
              <option value="INACTIVE">Inactive Account</option>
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
          icon={Users}
          title="No students found"
          description="Students who register on the portal will appear here for enrollment and tracking."
        />
      ) : (
        <>
          <div className="md:hidden space-y-2">
            {items.map((stu) => (
              <button
                key={stu._id}
                type="button"
                onClick={() => setMobileStudentId(stu._id)}
                aria-label={`Manage student ${stu.name}`}
                className="w-full text-left flex items-center gap-2.5 rounded-xl border border-border bg-card p-2.5 shadow-sm transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="h-[72px] w-[72px] rounded-lg bg-primary/10 text-primary font-bold text-xl flex items-center justify-center shrink-0">
                  {stu.name.trim().charAt(0).toUpperCase() || "S"}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1 flex-wrap">
                    <Badge
                      variant={stu.status === "ACTIVE" ? "success" : "secondary"}
                    >
                      {stu.status}
                    </Badge>
                    {stu.enrollmentNumber ? (
                      <Badge variant="outline" className="font-mono">
                        #{stu.enrollmentNumber}
                      </Badge>
                    ) : null}
                    <Badge variant="secondary">
                      {stu.enrollments.length}{" "}
                      {stu.enrollments.length === 1 ? "class" : "classes"}
                    </Badge>
                  </div>
                  <p className="text-sm font-semibold leading-tight truncate">
                    {stu.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate flex items-center gap-1">
                    <Mail className="h-3 w-3 shrink-0" />
                    <span className="truncate">{stu.email}</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {stu.enrollments.length > 0
                      ? stu.enrollments.map((e) => e.className).join(", ")
                      : "No classes assigned"}{" "}
                    · {format(new Date(stu.createdAt), "MMM d, yyyy")}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
              </button>
            ))}
          </div>

          <Card className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Enrollment #</TableHead>
                  <TableHead>Enrolled Classes</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((stu) => (
                  <TableRow key={stu._id}>
                    <TableCell>
                      <p className="font-medium">{stu.name}</p>
                      <p className="text-xs text-muted-foreground">{stu.email}</p>
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {stu.enrollmentNumber || "—"}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {stu.enrollments.map((enr) => {
                          const isPending =
                            enr.status === ENROLLMENT_STATUS.SUSPENDED;
                          const isCompleted =
                            enr.status === ENROLLMENT_STATUS.COMPLETED;
                          return (
                            <Badge
                              key={enr.enrollmentId}
                              variant={
                                isPending
                                  ? "warning"
                                  : isCompleted
                                    ? "success"
                                    : "secondary"
                              }
                              className="gap-1 pr-1"
                            >
                              <span>
                                {enr.className}
                                {isPending
                                  ? " (Pending)"
                                  : isCompleted
                                    ? " (Done)"
                                    : ""}
                              </span>
                              {isPending ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    void updateEnrollmentStatus(
                                      enr.enrollmentId,
                                      ENROLLMENT_STATUS.ACTIVE
                                    )
                                  }
                                  className="rounded-full p-0.5 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 cursor-pointer"
                                  title="Approve enrollment"
                                >
                                  <Check className="h-3 w-3" />
                                </button>
                              ) : null}
                              <button
                                type="button"
                                onClick={() => void removeEnrollment(enr.enrollmentId)}
                                className="rounded-full p-0.5 hover:bg-destructive/20 hover:text-destructive cursor-pointer"
                                title="Remove enrollment"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </Badge>
                          );
                        })}
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 px-2 text-xs"
                          onClick={() => {
                            setEnrollTarget(stu);
                            setSelectedClassId(classes[0]?._id || "");
                          }}
                        >
                          <Plus className="h-3 w-3" />
                          Assign
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={stu.status === "ACTIVE" ? "success" : "secondary"}
                      >
                        {stu.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {format(new Date(stu.createdAt), "MMM d, yyyy")}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" asChild title="View Profile">
                          <Link href={`/teacher/students/${stu._id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => void toggleStudentStatus(stu)}
                          title={
                            stu.status === "ACTIVE"
                              ? "Deactivate student"
                              : "Activate student"
                          }
                        >
                          {stu.status === "ACTIVE" ? (
                            <UserX className="h-4 w-4 text-amber-600" />
                          ) : (
                            <UserCheck className="h-4 w-4 text-emerald-600" />
                          )}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </>
      )}

      <PaginationControls meta={meta} onPageChange={setPage} />

      <Dialog
        open={Boolean(mobileStudent)}
        onOpenChange={(open) => !open && setMobileStudentId(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 flex-wrap">
              <span>{mobileStudent?.name}</span>
              {mobileStudent ? (
                <Badge
                  variant={
                    mobileStudent.status === "ACTIVE" ? "success" : "secondary"
                  }
                >
                  {mobileStudent.status}
                </Badge>
              ) : null}
            </DialogTitle>
            <DialogDescription className="space-y-0.5">
              <span className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{mobileStudent?.email}</span>
              </span>
              {mobileStudent?.enrollmentNumber ? (
                <span className="flex items-center gap-1.5 font-mono text-xs">
                  <Hash className="h-3.5 w-3.5 shrink-0" />
                  {mobileStudent.enrollmentNumber}
                </span>
              ) : null}
            </DialogDescription>
          </DialogHeader>

          {mobileStudent ? (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-primary" />
                  Enrolled Classes
                </p>
                {mobileStudent.enrollments.length === 0 ? (
                  <p className="text-xs text-muted-foreground">
                    Not enrolled in any classes yet.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {mobileStudent.enrollments.map((enr) => {
                      const isPending =
                        enr.status === ENROLLMENT_STATUS.SUSPENDED;
                      const isCompleted =
                        enr.status === ENROLLMENT_STATUS.COMPLETED;
                      return (
                        <Badge
                          key={enr.enrollmentId}
                          variant={
                            isPending
                              ? "warning"
                              : isCompleted
                                ? "success"
                                : "secondary"
                          }
                          className="gap-1 pr-1"
                        >
                          <span>
                            {enr.className}
                            {isPending
                              ? " (Pending)"
                              : isCompleted
                                ? " (Done)"
                                : ""}
                          </span>
                          {isPending ? (
                            <button
                              type="button"
                              onClick={() =>
                                void updateEnrollmentStatus(
                                  enr.enrollmentId,
                                  ENROLLMENT_STATUS.ACTIVE
                                )
                              }
                              className="rounded-full p-0.5 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 cursor-pointer"
                              title="Approve enrollment"
                            >
                              <Check className="h-3 w-3" />
                            </button>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => void removeEnrollment(enr.enrollmentId)}
                            className="rounded-full p-0.5 hover:bg-destructive/20 hover:text-destructive cursor-pointer"
                            title="Remove enrollment"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setMobileStudentId(null);
                    setEnrollTarget(mobileStudent);
                    setSelectedClassId(classes[0]?._id || "");
                  }}
                >
                  <Plus className="h-4 w-4" />
                  Assign Class
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => void toggleStudentStatus(mobileStudent)}
                >
                  {mobileStudent.status === "ACTIVE" ? (
                    <>
                      <UserX className="h-4 w-4 text-amber-600" />
                      Deactivate
                    </>
                  ) : (
                    <>
                      <UserCheck className="h-4 w-4 text-emerald-600" />
                      Activate
                    </>
                  )}
                </Button>
              </div>
            </div>
          ) : null}

          <DialogFooter className="max-md:flex-row max-md:justify-end max-md:gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setMobileStudentId(null)}
            >
              Close
            </Button>
            {mobileStudent ? (
              <Button asChild>
                <Link href={`/teacher/students/${mobileStudent._id}`}>
                  <Eye className="h-4 w-4" />
                  Full Profile
                </Link>
              </Button>
            ) : null}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(enrollTarget)}
        onOpenChange={(open) => !open && setEnrollTarget(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Class Enrollment</DialogTitle>
            <DialogDescription>
              Enroll {enrollTarget?.name} into an active class.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAssignClass} className="space-y-2.5 md:space-y-4">
            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="enr-class">Class</Label>
              <select
                id="enr-class"
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 md:px-3 text-xs md:text-sm"
                required
              >
                <option value="">Select class</option>
                {classes.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <DialogFooter className="max-md:flex-row max-md:justify-end max-md:gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEnrollTarget(null)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={enrolling}>
                {enrolling ? "Assigning..." : "Enroll Student"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
