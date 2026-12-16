import crypto from "crypto";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { connectDB } from "@/lib/db/connect";
import { ensureModelsRegistered } from "@/models";
import { GuardianLink } from "@/models/GuardianLink";
import { Organization } from "@/models/Organization";
import { User } from "@/models/User";
import { Enrollment } from "@/models/Enrollment";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { TestAttempt } from "@/models/TestAttempt";
import {
  ATTEMPT_STATUS,
  ENROLLMENT_STATUS,
  ORG_STATUSES,
  ROLES,
  USER_STATUS,
} from "@/constants/roles";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Parent & Guardian Progress Portal",
  robots: { index: false, follow: false },
};

export default async function GuardianProgressPage(props: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await props.params;
  if (!token || token.length < 16) {
    notFound();
  }

  await connectDB();
  ensureModelsRegistered();

  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  const linkDoc = await GuardianLink.findOne({
    tokenHash,
    isActive: true,
    expiresAt: { $gt: new Date() },
  });

  if (!linkDoc) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
        <Card className="max-w-md w-full text-center">
          <CardHeader>
            <CardTitle>Guardian Link Expired or Revoked</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>
              This read-only progress link is no longer active. Please ask the student or institute teacher to generate a fresh guardian access link.
            </p>
            <Button asChild>
              <Link href="/">Return to Portal</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const [org, student] = await Promise.all([
    Organization.findOne({
      _id: linkDoc.organizationId,
      status: ORG_STATUSES.ACTIVE,
    })
      .select("name slug primaryColor contactEmail")
      .lean(),
    User.findOne({
      _id: linkDoc.studentId,
      organizationId: linkDoc.organizationId,
      role: ROLES.STUDENT,
      status: USER_STATUS.ACTIVE,
    })
      .select("name enrollmentNumber")
      .lean(),
  ]);

  if (!org || !student) {
    notFound();
  }

  linkDoc.lastAccessedAt = new Date();
  await linkDoc.save().catch(() => {});

  const [enrollments, attempts] = await Promise.all([
    Enrollment.find({
      organizationId: linkDoc.organizationId,
      studentId: student._id,
      status: ENROLLMENT_STATUS.ACTIVE,
    })
      .populate("classId", "name")
      .lean(),
    TestAttempt.find({
      organizationId: linkDoc.organizationId,
      studentId: student._id,
      status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
    })
      .sort({ submittedAt: -1 })
      .limit(15)
      .populate("testId", "title showResultsImmediately")
      .lean(),
  ]);

  const classIds = enrollments.map((e) => e.classId);
  const [notes, videos] = await Promise.all([
    Note.find({
      organizationId: linkDoc.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .select("_id classId")
      .lean(),
    Video.find({
      organizationId: linkDoc.organizationId,
      classId: { $in: classIds },
      isPublished: true,
    })
      .select("_id classId")
      .lean(),
  ]);

  const classProgressRows = enrollments.map((enr) => {
    const cls = enr.classId as unknown as {
      _id?: { toString(): string };
      name?: string;
    } | null;
    const cid = cls?._id?.toString() || "";
    const clsNotes = notes.filter((n) => n.classId.toString() === cid);
    const clsVideos = videos.filter((v) => v.classId.toString() === cid);
    const doneNoteIds = new Set(
      (enr.completedNotes || []).map((id) => id.toString())
    );
    const doneVideoIds = new Set(
      (enr.completedVideos || []).map((id) => id.toString())
    );
    const done =
      clsNotes.filter((n) => doneNoteIds.has(n._id.toString())).length +
      clsVideos.filter((v) => doneVideoIds.has(v._id.toString())).length;
    const total = clsNotes.length + clsVideos.length;
    const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
    return {
      classId: cid,
      className: cls?.name || "Class",
      done,
      total,
      pct,
    };
  });

  const visibleAttempts = attempts.filter((a) => {
    const test = a.testId as unknown as { showResultsImmediately?: boolean } | null;
    return test?.showResultsImmediately !== false;
  });

  const avgScore =
    visibleAttempts.length > 0
      ? visibleAttempts.reduce((acc, a) => acc + a.percentage, 0) /
        visibleAttempts.length
      : 0;

  return (
    <div className="min-h-screen bg-background py-6 md:py-12 px-3 md:px-6">
      <div className="mx-auto max-w-4xl space-y-5">
        <div className="rounded-2xl border border-border bg-card p-4 md:p-6 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="gap-1">
                <Building2 className="h-3 w-3 text-primary" />
                {org.name}
              </Badge>
              <Badge variant="success" className="gap-1">
                <ShieldCheck className="h-3 w-3" />
                Read-Only Guardian View
              </Badge>
            </div>
            <span className="text-xs text-muted-foreground">
              Valid until {format(new Date(linkDoc.expiresAt), "MMM d, yyyy")}
            </span>
          </div>

          <div>
            <h1 className="text-xl md:text-3xl font-extrabold tracking-tight flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary shrink-0" />
              {student.name} — Academic Progress
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              Shared with {linkDoc.guardianName}
              {student.enrollmentNumber
                ? ` · Enrollment #${student.enrollmentNumber}`
                : ""}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 md:gap-4 pt-1">
            <div className="rounded-xl bg-muted/40 p-3 text-center">
              <p className="text-lg md:text-2xl font-bold text-primary">
                {classProgressRows.length}
              </p>
              <p className="text-[11px] text-muted-foreground">Active Classes</p>
            </div>
            <div className="rounded-xl bg-muted/40 p-3 text-center">
              <p className="text-lg md:text-2xl font-bold text-primary">
                {visibleAttempts.length}
              </p>
              <p className="text-[11px] text-muted-foreground">Submitted Tests</p>
            </div>
            <div className="rounded-xl bg-muted/40 p-3 text-center">
              <p className="text-lg md:text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {avgScore.toFixed(1)}%
              </p>
              <p className="text-[11px] text-muted-foreground">Average Score</p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              Course Completion by Class
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {classProgressRows.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No active class enrollments yet.
              </p>
            ) : (
              classProgressRows.map((row) => (
                <div
                  key={row.classId}
                  className="rounded-xl border border-border p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold">{row.className}</span>
                    <span className="text-xs font-medium text-muted-foreground">
                      {row.done}/{row.total} items ({row.pct}%)
                    </span>
                  </div>
                  <Progress value={row.pct} />
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              Recent Online Test Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {visibleAttempts.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No graded test results available yet.
              </p>
            ) : (
              visibleAttempts.map((a) => {
                const test = a.testId as unknown as { title?: string } | null;
                return (
                  <div
                    key={a._id.toString()}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border p-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold truncate">
                        {test?.title || "Assessment"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Attempt #{a.attemptNumber} ·{" "}
                        {a.submittedAt
                          ? format(new Date(a.submittedAt), "MMM d, yyyy")
                          : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-bold text-foreground">
                        {a.obtainedMarks}/{a.totalMarks} ({a.percentage.toFixed(0)}%)
                      </span>
                      <Badge variant={a.isPassed ? "success" : "destructive"} className="gap-1">
                        {a.isPassed ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <XCircle className="h-3 w-3" />
                        )}
                        {a.isPassed ? "Passed" : "Needs Review"}
                      </Badge>
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground px-1">
          <span>
            Provided safely by {org.name} on {siteConfig.name}.
          </span>
          <Link
            href={`/contact?org=${encodeURIComponent(org.slug)}`}
            className="text-primary font-medium hover:underline"
          >
            Contact {org.name} Support →
          </Link>
        </div>
      </div>
    </div>
  );
}
