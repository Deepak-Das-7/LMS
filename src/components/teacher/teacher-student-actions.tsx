"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Eye,
  GraduationCap,
  Pause,
  Pencil,
  PlayCircle,
  Plus,
  RotateCcw,
  Send,
  Trash2,
  UserCheck,
  UserX,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
  ATTEMPT_STATUS,
  ENROLLMENT_STATUS,
  NOTIFICATION_TYPES,
  USER_STATUS,
} from "@/constants/roles";

export interface StudentDetailData {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  status: "ACTIVE" | "INACTIVE";
  enrollmentNumber?: string;
}

export interface StudentEnrollmentRow {
  _id: string;
  classId: string;
  className: string;
  classStatus?: string;
  status: string;
  enrolledAt: string;
  completedNotesCount: number;
  totalNotesCount: number;
  completedVideosCount: number;
  totalVideosCount: number;
}

export interface StudentAttemptRow {
  _id: string;
  testTitle: string;
  attemptNumber: number;
  obtainedMarks: number;
  totalMarks: number;
  percentage: number;
  isPassed: boolean;
  status: string;
  submittedAt?: string;
  timeTakenSeconds: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
}

interface ReviewItem {
  questionId: string;
  questionText: string;
  questionImage?: string;
  type: string;
  options: Array<{ id: string; text: string }>;
  selectedOptions: string[];
  correctAnswers: string[];
  isCorrect: boolean;
  isUnanswered: boolean;
  marks: number;
  negativeMarks?: number;
  explanation?: string;
}

interface TeacherStudentActionsProps {
  student: StudentDetailData;
  enrollments: StudentEnrollmentRow[];
  classes: Array<{ _id: string; name: string }>;
  attempts: StudentAttemptRow[];
}

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return "0m";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
}

export function TeacherStudentActions({
  student,
  enrollments,
  classes,
  attempts,
}: TeacherStudentActionsProps) {
  const router = useRouter();

  // Edit profile state
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState(student.name);
  const [editPhone, setEditPhone] = useState(student.phone || "");
  const [editStatus, setEditStatus] = useState<"ACTIVE" | "INACTIVE">(
    student.status
  );
  const [savingProfile, setSavingProfile] = useState(false);

  // Assign class state
  const [assignOpen, setAssignOpen] = useState(false);
  const enrolledClassSet = new Set(enrollments.map((e) => e.classId));
  const availableClasses = classes.filter((c) => !enrolledClassSet.has(c._id));
  const [assignClassId, setAssignClassId] = useState(
    availableClasses[0]?._id || classes[0]?._id || ""
  );
  const [assignStatus, setAssignStatus] = useState<"ACTIVE" | "SUSPENDED">(
    ENROLLMENT_STATUS.ACTIVE
  );
  const [assigning, setAssigning] = useState(false);

  // Direct notification state
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [notifyTitle, setNotifyTitle] = useState("");
  const [notifyMessage, setNotifyMessage] = useState("");
  const [notifyType, setNotifyType] = useState("SYSTEM");
  const [notifyLink, setNotifyLink] = useState("/student/dashboard");
  const [sendingNotify, setSendingNotify] = useState(false);

  // Attempt review modal state
  const [reviewAttempt, setReviewAttempt] = useState<StudentAttemptRow | null>(
    null
  );
  const [reviewItems, setReviewItems] = useState<ReviewItem[]>([]);
  const [loadingReview, setLoadingReview] = useState(false);

  const [busyId, setBusyId] = useState<string | null>(null);

  async function handleToggleAccountStatus() {
    const nextStatus =
      student.status === USER_STATUS.ACTIVE
        ? USER_STATUS.INACTIVE
        : USER_STATUS.ACTIVE;
    setBusyId("status");
    try {
      const res = await fetch(`/api/students/${student._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Failed to update student status");
        return;
      }
      toast.success(`Student account marked ${nextStatus.toLowerCase()}`);
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch(`/api/students/${student._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editName.trim(),
          phone: editPhone.trim(),
          status: editStatus,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Failed to update profile");
        return;
      }
      toast.success("Student profile updated");
      setEditOpen(false);
      router.refresh();
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleAssignClass(e: React.FormEvent) {
    e.preventDefault();
    if (!assignClassId) return;
    setAssigning(true);
    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: student._id,
          classId: assignClassId,
          status: assignStatus,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not assign class");
        return;
      }
      toast.success("Class enrollment saved");
      setAssignOpen(false);
      router.refresh();
    } finally {
      setAssigning(false);
    }
  }

  async function handleUpdateEnrollment(
    enrollmentId: string,
    status: "ACTIVE" | "SUSPENDED" | "COMPLETED"
  ) {
    setBusyId(enrollmentId);
    try {
      const res = await fetch(`/api/enrollments/${enrollmentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not update enrollment");
        return;
      }
      toast.success(`Enrollment marked ${status.toLowerCase()}`);
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function handleRemoveEnrollment(enrollmentId: string) {
    setBusyId(enrollmentId);
    try {
      const res = await fetch(`/api/enrollments/${enrollmentId}`, {
        method: "DELETE",
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not remove enrollment");
        return;
      }
      toast.success("Enrollment removed");
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function handleSendNotification(e: React.FormEvent) {
    e.preventDefault();
    setSendingNotify(true);
    try {
      const res = await fetch("/api/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: notifyTitle.trim(),
          message: notifyMessage.trim(),
          type: notifyType,
          targetScope: "STUDENT",
          recipientId: student._id,
          link: notifyLink.trim() || undefined,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not send notification");
        return;
      }
      toast.success(`Alert sent to ${student.name}`);
      setNotifyOpen(false);
      setNotifyTitle("");
      setNotifyMessage("");
    } finally {
      setSendingNotify(false);
    }
  }

  const openAttemptReview = useCallback(async (att: StudentAttemptRow) => {
    setReviewAttempt(att);
    setReviewItems([]);
    setLoadingReview(true);
    try {
      const res = await fetch(`/api/attempts/${att._id}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setReviewItems(payload.data?.review || []);
      } else {
        toast.error(payload.message || "Could not load answer sheet");
      }
    } finally {
      setLoadingReview(false);
    }
  }, []);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="max-md:h-9 max-md:text-xs"
          onClick={() => {
            setEditName(student.name);
            setEditPhone(student.phone || "");
            setEditStatus(student.status);
            setEditOpen(true);
          }}
        >
          <Pencil className="h-3.5 w-3.5 mr-1.5" />
          Edit Profile
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="max-md:h-9 max-md:text-xs"
          onClick={() => {
            setAssignClassId(availableClasses[0]?._id || classes[0]?._id || "");
            setAssignStatus(ENROLLMENT_STATUS.ACTIVE);
            setAssignOpen(true);
          }}
        >
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          Assign Class
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="max-md:h-9 max-md:text-xs"
          onClick={() => setNotifyOpen(true)}
        >
          <Bell className="h-3.5 w-3.5 mr-1.5" />
          Send Alert
        </Button>

        <Button
          type="button"
          variant={student.status === USER_STATUS.ACTIVE ? "outline" : "default"}
          size="sm"
          className="max-md:h-9 max-md:text-xs"
          disabled={busyId === "status"}
          onClick={() => void handleToggleAccountStatus()}
        >
          {student.status === USER_STATUS.ACTIVE ? (
            <>
              <UserX className="h-3.5 w-3.5 mr-1.5 text-amber-600" />
              Deactivate
            </>
          ) : (
            <>
              <UserCheck className="h-3.5 w-3.5 mr-1.5" />
              Activate
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-3 md:gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-1.5 md:gap-2">
              <GraduationCap className="h-4 w-4 text-primary shrink-0" />
              <span>Enrolled Classes</span>
            </CardTitle>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 px-2 text-xs"
              onClick={() => {
                setAssignClassId(availableClasses[0]?._id || classes[0]?._id || "");
                setAssignOpen(true);
              }}
            >
              <Plus className="h-3.5 w-3.5 mr-1" />
              Add
            </Button>
          </CardHeader>
          <CardContent>
            {enrollments.length === 0 ? (
              <div className="space-y-2 py-2">
                <p className="text-xs md:text-sm text-muted-foreground">
                  Not enrolled in any classes yet.
                </p>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setAssignClassId(classes[0]?._id || "");
                    setAssignOpen(true);
                  }}
                >
                  <Plus className="h-3.5 w-3.5 mr-1" />
                  Assign First Class
                </Button>
              </div>
            ) : (
              <div className="space-y-2.5 md:space-y-3">
                {enrollments.map((enr) => {
                  const totalItems = enr.totalNotesCount + enr.totalVideosCount;
                  const completedItems =
                    enr.completedNotesCount + enr.completedVideosCount;
                  const progressPct =
                    totalItems > 0
                      ? Math.min(100, Math.round((completedItems / totalItems) * 100))
                      : 0;
                  const isPending = enr.status === ENROLLMENT_STATUS.SUSPENDED;
                  const isCompleted = enr.status === ENROLLMENT_STATUS.COMPLETED;

                  return (
                    <div
                      key={enr._id}
                      className="rounded-lg border border-border p-2.5 md:p-3 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs md:text-sm font-semibold truncate">
                            {enr.className}
                          </p>
                          <p className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                            <Calendar className="h-3 w-3 shrink-0" />
                            Joined {format(new Date(enr.enrolledAt), "MMM d, yyyy")}
                          </p>
                        </div>
                        <Badge
                          variant={
                            isPending
                              ? "warning"
                              : isCompleted
                                ? "success"
                                : "secondary"
                          }
                          className="shrink-0"
                        >
                          {isPending ? "PENDING" : enr.status}
                        </Badge>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="h-3 w-3 text-primary" />
                            Notes {enr.completedNotesCount}/{enr.totalNotesCount} ·{" "}
                            <PlayCircle className="h-3 w-3 text-violet-600" />
                            Videos {enr.completedVideosCount}/{enr.totalVideosCount}
                          </span>
                          <span className="font-semibold text-foreground">
                            {progressPct}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        {isPending ? (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="h-7 px-2 text-[11px]"
                            disabled={busyId === enr._id}
                            onClick={() =>
                              void handleUpdateEnrollment(
                                enr._id,
                                ENROLLMENT_STATUS.ACTIVE
                              )
                            }
                          >
                            <Check className="h-3 w-3 mr-1 text-emerald-600" />
                            Approve
                          </Button>
                        ) : null}

                        {enr.status === ENROLLMENT_STATUS.ACTIVE ? (
                          <>
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              className="h-7 px-2 text-[11px]"
                              disabled={busyId === enr._id}
                              onClick={() =>
                                void handleUpdateEnrollment(
                                  enr._id,
                                  ENROLLMENT_STATUS.COMPLETED
                                )
                              }
                            >
                              <CheckCircle2 className="h-3 w-3 mr-1 text-emerald-600" />
                              Complete
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              className="h-7 px-2 text-[11px]"
                              disabled={busyId === enr._id}
                              onClick={() =>
                                void handleUpdateEnrollment(
                                  enr._id,
                                  ENROLLMENT_STATUS.SUSPENDED
                                )
                              }
                            >
                              <Pause className="h-3 w-3 mr-1 text-amber-600" />
                              Pause
                            </Button>
                          </>
                        ) : null}

                        {isCompleted ? (
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            className="h-7 px-2 text-[11px]"
                            disabled={busyId === enr._id}
                            onClick={() =>
                              void handleUpdateEnrollment(
                                enr._id,
                                ENROLLMENT_STATUS.ACTIVE
                              )
                            }
                          >
                            <RotateCcw className="h-3 w-3 mr-1" />
                            Reactivate
                          </Button>
                        ) : null}

                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          className="h-7 px-2 text-[11px] text-destructive hover:text-destructive ml-auto"
                          disabled={busyId === enr._id}
                          onClick={() => void handleRemoveEnrollment(enr._id)}
                        >
                          <Trash2 className="h-3 w-3 mr-1" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 md:gap-2">
                <Award className="h-4 w-4 text-primary shrink-0" />
                Test History
              </span>
              {attempts.length > 0 ? (
                <span className="text-xs font-normal text-muted-foreground">
                  Tap an attempt to inspect answers
                </span>
              ) : null}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {attempts.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground">
                No test attempts submitted yet.
              </p>
            ) : (
              <>
                <div className="md:hidden space-y-2">
                  {attempts.map((a) => (
                    <button
                      key={a._id}
                      type="button"
                      onClick={() => void openAttemptReview(a)}
                      className="w-full text-left flex items-center gap-2.5 rounded-lg border border-border p-2 transition hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div
                        className={
                          a.isPassed
                            ? "h-12 w-12 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0"
                            : "h-12 w-12 rounded-lg bg-destructive/10 text-destructive flex items-center justify-center shrink-0"
                        }
                      >
                        {a.isPassed ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          <XCircle className="h-5 w-5" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <p className="text-xs font-semibold truncate flex items-center gap-1">
                            <ClipboardList className="h-3 w-3 text-primary shrink-0" />
                            <span className="truncate">{a.testTitle}</span>
                          </p>
                          <Badge
                            variant={a.isPassed ? "success" : "destructive"}
                            className="shrink-0"
                          >
                            {a.isPassed ? "Passed" : "Failed"}
                          </Badge>
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
                          <span>
                            #{a.attemptNumber} · {a.obtainedMarks}/{a.totalMarks} (
                            {a.percentage.toFixed(1)}%)
                          </span>
                          <span>
                            {a.submittedAt
                              ? format(new Date(a.submittedAt), "MMM d, yyyy")
                              : "—"}
                          </span>
                        </div>
                      </div>
                      <Eye className="h-4 w-4 text-muted-foreground shrink-0" />
                    </button>
                  ))}
                </div>

                <div className="hidden md:block">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Test</TableHead>
                        <TableHead>Attempt</TableHead>
                        <TableHead>Score</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Review</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {attempts.map((a) => (
                        <TableRow key={a._id}>
                          <TableCell>
                            <p className="font-medium">{a.testTitle}</p>
                            <p className="text-[11px] text-muted-foreground">
                              {a.correctCount}✓ · {a.incorrectCount}✗ ·{" "}
                              {a.unansweredCount} skipped ·{" "}
                              {formatDuration(a.timeTakenSeconds)}
                            </p>
                          </TableCell>
                          <TableCell>
                            <span>#{a.attemptNumber}</span>
                            {a.status === ATTEMPT_STATUS.AUTO_SUBMITTED ? (
                              <Badge variant="outline" className="ml-1.5 text-[10px]">
                                Auto
                              </Badge>
                            ) : null}
                          </TableCell>
                          <TableCell>
                            {a.obtainedMarks}/{a.totalMarks} ({a.percentage.toFixed(1)}%)
                          </TableCell>
                          <TableCell>
                            <Badge variant={a.isPassed ? "success" : "destructive"}>
                              {a.isPassed ? "Passed" : "Failed"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">
                            {a.submittedAt
                              ? format(new Date(a.submittedAt), "MMM d, yyyy")
                              : "—"}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => void openAttemptReview(a)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              Inspect
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Edit Student Profile Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Student Profile</DialogTitle>
            <DialogDescription>
              Update contact details or account access status for {student.name}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveProfile} className="space-y-3 md:space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="stu-edit-name">Full Name</Label>
              <Input
                id="stu-edit-name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                required
                minLength={2}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="stu-edit-phone">Phone Number</Label>
              <Input
                id="stu-edit-phone"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                placeholder="Optional contact phone"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="stu-edit-status">Account Status</Label>
              <select
                id="stu-edit-status"
                value={editStatus}
                onChange={(e) =>
                  setEditStatus(e.target.value as "ACTIVE" | "INACTIVE")
                }
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                <option value={USER_STATUS.ACTIVE}>ACTIVE</option>
                <option value={USER_STATUS.INACTIVE}>INACTIVE</option>
              </select>
            </div>
            <DialogFooter className="max-md:flex-row max-md:justify-end max-md:gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={savingProfile}>
                {savingProfile ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Assign Class Enrollment Dialog */}
      <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Class Enrollment</DialogTitle>
            <DialogDescription>
              Enroll {student.name} into a class or approve pending access.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAssignClass} className="space-y-3 md:space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="stu-assign-class">Class</Label>
              <select
                id="stu-assign-class"
                value={assignClassId}
                onChange={(e) => setAssignClassId(e.target.value)}
                required
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                <option value="">Select class</option>
                {classes.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                    {enrolledClassSet.has(c._id) ? " (already linked)" : ""}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="stu-assign-status">Enrollment Status</Label>
              <select
                id="stu-assign-status"
                value={assignStatus}
                onChange={(e) =>
                  setAssignStatus(e.target.value as "ACTIVE" | "SUSPENDED")
                }
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                <option value={ENROLLMENT_STATUS.ACTIVE}>Active (Immediate Access)</option>
                <option value={ENROLLMENT_STATUS.SUSPENDED}>Pending / Paused</option>
              </select>
            </div>
            <DialogFooter className="max-md:flex-row max-md:justify-end max-md:gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setAssignOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={assigning}>
                {assigning ? "Saving..." : "Enroll Student"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Send Direct Alert Dialog */}
      <Dialog open={notifyOpen} onOpenChange={setNotifyOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Direct Alert to {student.name}</DialogTitle>
            <DialogDescription>
              This message appears directly in the student&apos;s dashboard &amp; notifications inbox.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSendNotification} className="space-y-3 md:space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="stu-msg-type">Notification Category</Label>
              <select
                id="stu-msg-type"
                value={notifyType}
                onChange={(e) => setNotifyType(e.target.value)}
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                <option value={NOTIFICATION_TYPES.SYSTEM}>General / Feedback</option>
                <option value={NOTIFICATION_TYPES.TEST}>Test Reminder</option>
                <option value={NOTIFICATION_TYPES.RESULT}>Result Feedback</option>
                <option value={NOTIFICATION_TYPES.NOTE}>Study Material Reminder</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="stu-msg-title">Title</Label>
              <Input
                id="stu-msg-title"
                value={notifyTitle}
                onChange={(e) => setNotifyTitle(e.target.value)}
                placeholder="e.g., Great progress in Physics mock test"
                required
                minLength={2}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="stu-msg-body">Message</Label>
              <Textarea
                id="stu-msg-body"
                value={notifyMessage}
                onChange={(e) => setNotifyMessage(e.target.value)}
                placeholder="Write constructive feedback or instructions..."
                rows={3}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="stu-msg-link">Destination Link (optional)</Label>
              <Input
                id="stu-msg-link"
                value={notifyLink}
                onChange={(e) => setNotifyLink(e.target.value)}
                placeholder="/student/tests"
              />
            </div>
            <DialogFooter className="max-md:flex-row max-md:justify-end max-md:gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setNotifyOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={sendingNotify}>
                <Send className="h-3.5 w-3.5 mr-1.5" />
                {sendingNotify ? "Sending..." : "Send Alert"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Answer Sheet Review Dialog */}
      <Dialog
        open={Boolean(reviewAttempt)}
        onOpenChange={(open) => !open && setReviewAttempt(null)}
      >
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex flex-wrap items-center gap-2">
              <span>{reviewAttempt?.testTitle}</span>
              {reviewAttempt ? (
                <Badge
                  variant={reviewAttempt.isPassed ? "success" : "destructive"}
                >
                  {reviewAttempt.isPassed ? "Passed" : "Failed"}
                </Badge>
              ) : null}
              {reviewAttempt?.status === ATTEMPT_STATUS.AUTO_SUBMITTED ? (
                <Badge variant="outline">Auto-Submitted</Badge>
              ) : null}
            </DialogTitle>
            <DialogDescription className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>
                Score: {reviewAttempt?.obtainedMarks}/{reviewAttempt?.totalMarks} (
                {reviewAttempt?.percentage.toFixed(1)}%)
              </span>
              {reviewAttempt ? (
                <>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDuration(reviewAttempt.timeTakenSeconds)}
                  </span>
                  <span>
                    {reviewAttempt.correctCount}✓ · {reviewAttempt.incorrectCount}✗ ·{" "}
                    {reviewAttempt.unansweredCount} skipped
                  </span>
                </>
              ) : null}
            </DialogDescription>
          </DialogHeader>

          {loadingReview ? (
            <Skeleton className="h-52 w-full" />
          ) : reviewItems.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4">
              No question-level details recorded for this attempt.
            </p>
          ) : (
            <div className="max-h-[60vh] md:max-h-[65vh] overflow-y-auto space-y-2.5 md:space-y-3 pr-1">
              {reviewItems.map((r, idx) => (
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
                        alt={`Question ${idx + 1} diagram`}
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
                          className={`rounded-md border px-2.5 py-1.5 text-xs ${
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
    </>
  );
}
