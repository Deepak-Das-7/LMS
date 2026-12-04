"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Eye,
  Plus,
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
import { USER_STATUS } from "@/constants/roles";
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

export function StudentsManager() {
  const [classes, setClasses] = useState<ClassOption[]>([]);
  const [items, setItems] = useState<StudentRow[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);

  const [enrollTarget, setEnrollTarget] = useState<StudentRow | null>(null);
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

      const res = await fetch(`/api/students?${params.toString()}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data);
        if (payload.meta) setMeta(payload.meta);
      }
    } finally {
      setLoading(false);
    }
  }, [page, search, classFilter, statusFilter]);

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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Student Management</h1>
        <p className="text-sm text-muted-foreground">
          Manage registered students, class enrollments, account status, and performance.
        </p>
      </div>

      <Card>
        <CardContent className="p-4 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or enrollment #..."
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
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
          >
            <option value="">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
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
          icon={Users}
          title="No students found"
          description="Students who register on the portal will appear here for enrollment and tracking."
        />
      ) : (
        <Card>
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
                      {stu.enrollments.map((enr) => (
                        <Badge
                          key={enr.enrollmentId}
                          variant="secondary"
                          className="gap-1 pr-1"
                        >
                          {enr.className}
                          <button
                            type="button"
                            onClick={() => void removeEnrollment(enr.enrollmentId)}
                            className="rounded-full p-0.5 hover:bg-destructive/20 hover:text-destructive cursor-pointer"
                            title="Remove enrollment"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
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
      )}

      <PaginationControls meta={meta} onPageChange={setPage} />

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
          <form onSubmit={handleAssignClass} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="enr-class">Class</Label>
              <select
                id="enr-class"
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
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
            <DialogFooter>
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
