import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, GraduationCap, Mail, Phone } from "lucide-react";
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
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" asChild>
          <Link href="/teacher/students">
            <ArrowLeft className="h-4 w-4" />
            Back to Students
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold">{student.name}</h1>
              <Badge
                variant={student.status === "ACTIVE" ? "success" : "secondary"}
              >
                {student.status}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Mail className="h-4 w-4" />
                {student.email}
              </span>
              {student.phone ? (
                <span className="flex items-center gap-1.5">
                  <Phone className="h-4 w-4" />
                  {student.phone}
                </span>
              ) : null}
              {student.enrollmentNumber ? (
                <span className="font-mono">#{student.enrollmentNumber}</span>
              ) : null}
            </div>
          </div>

          <div className="flex gap-4">
            <div className="rounded-lg border border-border px-4 py-2 text-center">
              <p className="text-xs text-muted-foreground">Attempts</p>
              <p className="text-lg font-bold">{attempts.length}</p>
            </div>
            <div className="rounded-lg border border-border px-4 py-2 text-center">
              <p className="text-xs text-muted-foreground">Avg. Score</p>
              <p className="text-lg font-bold">{avgPct.toFixed(1)}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-primary" />
              Enrolled Classes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {enrollments.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Not enrolled in any classes.
              </p>
            ) : (
              <div className="space-y-2.5">
                {enrollments.map((enr) => {
                  const cls = enr.classId as unknown as {
                    name?: string;
                    status?: string;
                  } | null;
                  return (
                    <div
                      key={enr._id.toString()}
                      className="flex items-center justify-between rounded-lg border border-border p-3"
                    >
                      <div>
                        <p className="text-sm font-medium">
                          {cls?.name || "Class"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Enrolled {format(new Date(enr.enrolledAt), "MMM d, yyyy")}
                        </p>
                      </div>
                      <Badge variant="outline">{enr.status}</Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              Test History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {attempts.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No test attempts submitted yet.
              </p>
            ) : (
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
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
