import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Hash,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { ClassModel } from "@/models/Class";
import { Enrollment } from "@/models/Enrollment";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { TestAttempt } from "@/models/TestAttempt";
import {
  ATTEMPT_STATUS,
  ENTITY_STATUS,
  ROLES,
  STAFF_ROLES,
} from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { isValidObjectId } from "@/lib/utils/sanitize";
import {
  TeacherStudentActions,
  type StudentAttemptRow,
  type StudentEnrollmentRow,
} from "@/components/teacher/teacher-student-actions";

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

  const [enrollments, attempts, activeClasses] = await Promise.all([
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
    ClassModel.find({
      organizationId: user.organizationId,
      status: ENTITY_STATUS.ACTIVE,
    })
      .sort({ order: 1, name: 1 })
      .select("name")
      .lean(),
  ]);

  const enrolledClassIds = enrollments
    .map((e) => {
      const cls = e.classId as unknown as { _id?: { toString(): string } } | null;
      return cls?._id?.toString() || "";
    })
    .filter(Boolean);

  const [publishedNotes, publishedVideos] =
    enrolledClassIds.length > 0
      ? await Promise.all([
          Note.find({
            organizationId: user.organizationId,
            classId: { $in: enrolledClassIds },
            isPublished: true,
          })
            .select("_id classId")
            .lean(),
          Video.find({
            organizationId: user.organizationId,
            classId: { $in: enrolledClassIds },
            isPublished: true,
          })
            .select("_id classId")
            .lean(),
        ])
      : [[], []];

  const notesByClass = new Map<string, Set<string>>();
  for (const n of publishedNotes) {
    const cid = n.classId.toString();
    const set = notesByClass.get(cid) ?? new Set<string>();
    set.add(n._id.toString());
    notesByClass.set(cid, set);
  }

  const videosByClass = new Map<string, Set<string>>();
  for (const v of publishedVideos) {
    const cid = v.classId.toString();
    const set = videosByClass.get(cid) ?? new Set<string>();
    set.add(v._id.toString());
    videosByClass.set(cid, set);
  }

  const serializedEnrollments: StudentEnrollmentRow[] = enrollments.map((enr) => {
    const cls = enr.classId as unknown as {
      _id?: { toString(): string };
      name?: string;
      status?: string;
    } | null;
    const cid = cls?._id?.toString() || "";
    const pubNotes = notesByClass.get(cid) ?? new Set<string>();
    const pubVideos = videosByClass.get(cid) ?? new Set<string>();

    const completedNotesCount = (enr.completedNotes || []).filter((id) =>
      pubNotes.has(id.toString())
    ).length;
    const completedVideosCount = (enr.completedVideos || []).filter((id) =>
      pubVideos.has(id.toString())
    ).length;

    return {
      _id: enr._id.toString(),
      classId: cid,
      className: cls?.name || "Class",
      classStatus: cls?.status,
      status: enr.status,
      enrolledAt: new Date(enr.enrolledAt).toISOString(),
      completedNotesCount,
      totalNotesCount: pubNotes.size,
      completedVideosCount,
      totalVideosCount: pubVideos.size,
    };
  });

  const serializedAttempts: StudentAttemptRow[] = attempts.map((a) => {
    const test = a.testId as unknown as { title?: string } | null;
    return {
      _id: a._id.toString(),
      testTitle: test?.title || "Test",
      attemptNumber: a.attemptNumber,
      obtainedMarks: a.obtainedMarks,
      totalMarks: a.totalMarks,
      percentage: a.percentage,
      isPassed: a.isPassed,
      status: a.status,
      submittedAt: a.submittedAt ? new Date(a.submittedAt).toISOString() : undefined,
      timeTakenSeconds: a.timeTakenSeconds || 0,
      correctCount: a.correctCount || 0,
      incorrectCount: a.incorrectCount || 0,
      unansweredCount: a.unansweredCount || 0,
    };
  });

  const avgPct =
    attempts.length > 0
      ? attempts.reduce((acc, a) => acc + a.percentage, 0) / attempts.length
      : 0;

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-center gap-2 md:gap-3">
        <Button
          variant="outline"
          size="sm"
          className="max-md:h-9 max-md:px-2.5 max-md:text-xs"
          asChild
        >
          <Link href="/teacher/students">
            <ArrowLeft className="h-3.5 w-3.5 md:h-4 md:w-4" />
            Back to Students
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-3 md:p-6 flex flex-col gap-2.5 md:gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-2.5 md:gap-4 min-w-0">
            {student.avatar ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={student.avatar}
                alt={student.name}
                className="h-14 w-14 rounded-xl object-cover border border-border shrink-0"
              />
            ) : (
              <div className="h-14 w-14 rounded-xl bg-primary/10 text-primary font-bold text-lg flex items-center justify-center shrink-0">
                {student.name.trim().charAt(0).toUpperCase() || "S"}
              </div>
            )}
            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-base md:text-2xl font-bold truncate">
                  <UserRound className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-cyan-500" aria-hidden="true" />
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
              <p className="text-[11px] md:text-xs text-muted-foreground">
                Attempts
              </p>
              <p className="text-sm md:text-lg font-bold">{attempts.length}</p>
            </div>
            <div className="rounded-lg border border-border px-2.5 py-1.5 md:px-4 md:py-2 text-center">
              <p className="text-[11px] md:text-xs text-muted-foreground">
                Avg. Score
              </p>
              <p className="text-sm md:text-lg font-bold">{avgPct.toFixed(1)}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <TeacherStudentActions
        student={{
          _id: student._id.toString(),
          name: student.name,
          email: student.email,
          phone: student.phone,
          status: student.status,
          enrollmentNumber: student.enrollmentNumber,
        }}
        enrollments={serializedEnrollments}
        classes={activeClasses.map((c) => ({
          _id: c._id.toString(),
          name: c.name,
        }))}
        attempts={serializedAttempts}
      />
    </div>
  );
}
