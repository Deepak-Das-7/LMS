import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Calendar,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Hash,
  Mail,
  Phone,
  XCircle,
} from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { Enrollment } from "@/models/Enrollment";
import { TestAttempt } from "@/models/TestAttempt";
import { ATTEMPT_STATUS, ROLES, STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { isValidObjectId } from "@/lib/utils/sanitize";

export const metadata = {
  title: "Student Profile",
};

export default async function TeacherStudentDetailPage(props: {
  params: Promise<{ studentId: string }>;
}) {
  const user = await requirePageRole(STAFF_ROLES);
  const { studentId } = await props.params;
  if (!isValidObjectId(studentId) || !user.organizationId) notFound();

  await connectDB();
  const student = await User.findOne({
    _id: studentId,
    organizationId: user.organizationId,
    role: ROLES.STUDENT,
  })
    .select("-passwordHash")
    .lean();

  if (!student) notFound();

  const [enrollments, attempts] = await Promise.all([
    Enrollment.find({
      studentId,
      organizationId: user.organizationId,
    })
      .populate("classId", "name status")
      .sort({ createdAt: -1 })
      .lean(),
    TestAttempt.find({
      studentId,
      organizationId: user.organizationId,
      status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
    })
      .populate("testId", "title totalMarks passingMarks")
      .sort({ submittedAt: -1 })
      .lean(),
  ]);

  const avgPct =
    attempts.length > 0
      ? attempts.reduce((acc, a) => acc + a.percentage, 0) / attempts.length
      : 0;

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-center gap-2 md:gap-3">
        <Button variant="outline" size="sm" className="max-md:h-9 max-md:px-2.5 max-md:text-xs" asChild>
          <Link href="/teacher/students">
            <ArrowLeft className="h-3.5 w-3.5 md:h-4 md:w-4" />
            Back to Students
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-3 md:p-6 flex flex-col gap-2.5 md:gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-2.5 md:block min-w-0">
            <div className="md:hidden h-14 w-14 rounded-lg bg-primary/10 text-primary font-bold text-lg flex items-center justify-center shrink-0">
              {student.name.trim().charAt(0).toUpperCase() || "S"}
            </div>
            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-base md:text-2xl font-bold truncate">
                  {student.name}
                </h1>
                <Badge
                  variant={student.status === "ACTIVE" ? "success" : "secondary"}
                >
                  {student.status}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 md:gap-4 text-xs md:text-sm text-muted-foreground">
                <span className="flex items-center gap-1 min-w-0">
                  <Mail className="h-3.5 w-3.5 md:h-4 md:w-4 shrink-0" />
                  <span className="truncate">{student.email}</span>
                </span>
                {student.phone ? (
                  <span className="flex items-center gap-1 shrink-0">
                    <Phone className="h-3.5 w-3.5 md:h-4 md:w-4 shrink-0" />
                    {student.phone}
                  </span>
                ) : null}
                {student.enrollmentNumber ? (
                  <span className="inline-flex items-center gap-1 font-mono shrink-0">
                    <Hash className="h-3 w-3 md:hidden" />
                    <span className="hidden md:inline">#</span>
                    {student.enrollmentNumber}
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 md:flex md:gap-4 shrink-0">
            <div className="rounded-lg border border-border px-2.5 py-1.5 md:px-4 md:py-2 text-center">
              <p className="text-[11px] md:text-xs text-muted-foreground">Attempts</p>
              <p className="text-sm md:text-lg font-bold">{attempts.length}</p>
            </div>
            <div className="rounded-lg border border-border px-2.5 py-1.5 md:px-4 md:py-2 text-center">
              <p className="text-[11px] md:text-xs text-muted-foreground">Avg. Score</p>
              <p className="text-sm md:text-lg font-bold">{avgPct.toFixed(1)}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 md:gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5 md:gap-2">
              <GraduationCap className="h-4 w-4 text-primary shrink-0" />
              Enrolled Classes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {enrollments.length === 0 ? (
              <p className="text-xs md:text-sm text-muted-foreground">
                Not enrolled in any classes.
              </p>
            ) : (
              <div className="space-y-2 md:space-y-2.5">
                {enrollments.map((enr) => {
                  const cls = enr.classId as unknown as {
                    name?: string;
                    status?: string;
                  } | null;
                  return (
                    <div
                      key={enr._id.toString()}
                      className="flex items-center justify-between gap-2 rounded-lg border border-border p-2 md:p-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm font-medium truncate">
                          {cls?.name || "Class"}
                        </p>
                        <p className="text-[11px] md:text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3 shrink-0 md:hidden" />
                          Enrolled {format(new Date(enr.enrolledAt), "MMM d, yyyy")}
                        </p>
                      </div>
                      <Badge variant="outline" className="shrink-0">{enr.status}</Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5 md:gap-2">
              <Award className="h-4 w-4 text-primary shrink-0" />
              Test History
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
                  {attempts.map((a) => {
                    const test = a.testId as unknown as {
                      title?: string;
                    } | null;
                    return (
                      <div
                        key={a._id.toString()}
                        className="flex items-center gap-2.5 rounded-lg border border-border p-2"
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
                              <span className="truncate">{test?.title || "Test"}</span>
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
                              #{a.attemptNumber} · {a.obtainedMarks}/{a.totalMarks} ({a.percentage.toFixed(1)}%)
                            </span>
                            <span>
                              {a.submittedAt
                                ? format(new Date(a.submittedAt), "MMM d, yyyy")
                                : "—"}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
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
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {attempts.map((a) => {
                        const test = a.testId as unknown as {
                          title?: string;
                        } | null;
                        return (
                          <TableRow key={a._id.toString()}>
                            <TableCell className="font-medium">
                              {test?.title || "Test"}
                            </TableCell>
                            <TableCell>#{a.attemptNumber}</TableCell>
                            <TableCell>
                              {a.obtainedMarks}/{a.totalMarks} ({a.percentage.toFixed(1)}%)
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={a.isPassed ? "success" : "destructive"}
                              >
                                {a.isPassed ? "Passed" : "Failed"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground">
                              {a.submittedAt
                                ? format(new Date(a.submittedAt), "MMM d, yyyy")
                                : "—"}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
