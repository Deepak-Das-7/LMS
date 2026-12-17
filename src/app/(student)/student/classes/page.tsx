import mongoose from "mongoose";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  GraduationCap,
  Layers,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/common/empty-state";
import { LocalizedText } from "@/components/common/localized-text";
import { SelfEnrollClassButton } from "@/components/student/self-enroll-class-button";
import { connectDB } from "@/lib/db/connect";
import { Organization } from "@/models/Organization";
import { ClassModel } from "@/models/Class";
import { Enrollment } from "@/models/Enrollment";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import {
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  ROLES,
} from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "My Classes",
};

export default async function StudentClassesPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const [enrollments, allOrgClasses, org] = await Promise.all([
    Enrollment.find({
      organizationId: user.organizationId,
      studentId: user.id,
    })
      .populate("classId")
      .lean(),
    ClassModel.find({
      organizationId: user.organizationId,
      status: ENTITY_STATUS.ACTIVE,
    })
      .sort({ order: 1, name: 1 })
      .lean(),
    Organization.findById(user.organizationId).select("settings").lean(),
  ]);

  const activeEnrollments = enrollments.filter(
    (e) => e.status === ENROLLMENT_STATUS.ACTIVE
  );
  const pendingEnrollments = enrollments.filter(
    (e) => e.status === ENROLLMENT_STATUS.SUSPENDED
  );
  const enrolledClassIdSet = new Set(
    enrollments
      .map((e) => {
        const c = e.classId as unknown as { _id?: { toString(): string } } | null;
        return c?._id?.toString() || "";
      })
      .filter(Boolean)
  );

  const completedNoteIds = new Set(
    activeEnrollments.flatMap((e) =>
      (e.completedNotes || []).map((id) => id.toString())
    )
  );
  const completedVideoIds = new Set(
    activeEnrollments.flatMap((e) =>
      (e.completedVideos || []).map((id) => id.toString())
    )
  );

  const activeClasses = activeEnrollments
    .map((e) => e.classId as unknown as {
      _id: { toString(): string };
      name: string;
      description: string;
      thumbnail?: string;
      status: string;
      order?: number;
    } | null)
    .filter((c): c is NonNullable<typeof c> => Boolean(c && c.status === ENTITY_STATUS.ACTIVE))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.name.localeCompare(b.name));

  const orgObjectId = new mongoose.Types.ObjectId(user.organizationId);
  const allClassIds = allOrgClasses.map((c) => c._id);

  const [subjectCounts, chapterCounts, notes, videos] = await Promise.all([
    Subject.aggregate<{ _id: string; count: number }>([
      {
        $match: {
          organizationId: orgObjectId,
          classId: { $in: allClassIds },
          status: ENTITY_STATUS.ACTIVE,
        },
      },
      { $group: { _id: "$classId", count: { $sum: 1 } } },
    ]),
    Chapter.aggregate<{ _id: string; count: number }>([
      {
        $match: {
          organizationId: orgObjectId,
          classId: { $in: allClassIds },
          isPublished: true,
        },
      },
      { $group: { _id: "$classId", count: { $sum: 1 } } },
    ]),
    Note.find({
      organizationId: user.organizationId,
      classId: { $in: activeClasses.map((c) => c._id.toString()) },
      isPublished: true,
    })
      .select("_id classId")
      .lean(),
    Video.find({
      organizationId: user.organizationId,
      classId: { $in: activeClasses.map((c) => c._id.toString()) },
      isPublished: true,
    })
      .select("_id classId")
      .lean(),
  ]);

  const subCountMap = new Map(subjectCounts.map((s) => [s._id.toString(), s.count]));
  const chCountMap = new Map(chapterCounts.map((c) => [c._id.toString(), c.count]));

  const allowSelfEnroll = org?.settings?.allowSelfRegistration ?? true;
  const requiresApproval =
    org?.settings?.defaultEnrollmentStatus === ENROLLMENT_STATUS.SUSPENDED;
  const discoverableClasses = allOrgClasses.filter(
    (c) => !enrolledClassIdSet.has(c._id.toString())
  );

  return (
    <div className="space-y-4 md:space-y-6">
      <div>
        <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
          <GraduationCap className="h-5 w-5 md:hidden text-primary shrink-0" />
          <GraduationCap className="hidden md:inline-block h-5 w-5 text-violet-500 shrink-0" aria-hidden="true" />
          <LocalizedText id="studentMyClassesHeading" />
        </h1>
        <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
          <LocalizedText id="studentMyClassesSub" />
        </p>
      </div>

      {activeClasses.length === 0 ? (
        <EmptyState
          icon={GraduationCap}
          title="No active class enrollments"
          description={
            allowSelfEnroll
              ? "Join an available class below or ask your teacher to enroll you."
              : "You are not enrolled in any active class yet. Please ask your teacher to assign your class."
          }
        />
      ) : (
        <div className="grid gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {activeClasses.map((cls) => {
            const cid = cls._id.toString();
            const subCount = subCountMap.get(cid) ?? 0;
            const chCount = chCountMap.get(cid) ?? 0;
            const clsNotes = notes.filter((n) => n.classId.toString() === cid);
            const clsVideos = videos.filter((v) => v.classId.toString() === cid);
            const doneCount =
              clsNotes.filter((n) => completedNoteIds.has(n._id.toString())).length +
              clsVideos.filter((v) => completedVideoIds.has(v._id.toString())).length;
            const totalCount = clsNotes.length + clsVideos.length;
            const pct =
              totalCount > 0 ? Math.min(100, Math.round((doneCount / totalCount) * 100)) : 0;
            const href = `/student/classes/${cid}`;

            return (
              <div key={cid}>
                {/* Mobile Horizontal Media-Object Clickable Card */}
                <Link
                  href={href}
                  aria-label={`Open ${cls.name} (${subCount} subjects, ${pct}% done)`}
                  className="md:hidden group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {cls.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cls.thumbnail}
                      alt={cls.name}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover border border-border"
                    />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                      <GraduationCap className="h-6 w-6" />
                      <span className="text-[10px] font-bold mt-0.5">{pct}%</span>
                    </div>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0 text-[11px] font-medium text-secondary-foreground">
                        <BookOpen className="h-3 w-3 text-primary" />
                        {subCount} Sub · {chCount} Ch
                      </span>
                      <span className="text-[10px] font-semibold text-primary">
                        {pct}%
                      </span>
                    </div>
                    <p className="truncate text-sm font-semibold text-foreground">
                      {cls.name}
                    </p>
                    <Progress value={pct} className="h-1.5" />
                    <p className="line-clamp-1 text-[11px] text-muted-foreground">
                      {doneCount}/{totalCount} study items completed
                    </p>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                    aria-hidden="true"
                  />
                </Link>

                {/* Desktop Card */}
                <Card className="hidden md:flex flex-col justify-between overflow-hidden transition-all hover:shadow-md h-full">
                  {cls.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cls.thumbnail}
                      alt={cls.name}
                      className="h-36 w-full object-cover border-b border-border"
                    />
                  ) : null}
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Badge variant="secondary">
                          <BookOpen className="mr-1 h-3 w-3" />
                          {subCount} {subCount === 1 ? "Subject" : "Subjects"}
                        </Badge>
                        <Badge variant="outline">
                          <Layers className="mr-1 h-3 w-3" />
                          {chCount} Ch
                        </Badge>
                      </div>
                    </div>
                    <CardTitle className="pt-3 text-xl">{cls.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {cls.description ||
                        "Explore subjects, chapter notes, video lectures, and tests."}
                    </p>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          Completion ({doneCount}/{totalCount})
                        </span>
                        <span className="font-semibold text-primary">{pct}%</span>
                      </div>
                      <Progress value={pct} className="h-2" />
                    </div>
                    <Button className="w-full" asChild>
                      <Link href={href}>
                        Open Class
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      )}

      {pendingEnrollments.length > 0 ? (
        <Card className="border-amber-500/30 bg-amber-500/5">
          <CardContent className="p-3 md:p-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs md:text-sm">
              <Clock className="h-4 w-4 text-amber-600 shrink-0" />
              <span className="font-medium">
                Pending Teacher Approval:
              </span>
              <span className="text-muted-foreground">
                {pendingEnrollments
                  .map((e) => {
                    const cls = e.classId as unknown as { name?: string } | null;
                    return cls?.name || "Class";
                  })
                  .join(", ")}
              </span>
            </div>
            <Badge variant="warning">Awaiting Review</Badge>
          </CardContent>
        </Card>
      ) : null}

      {allowSelfEnroll && discoverableClasses.length > 0 ? (
        <section className="space-y-2.5 md:space-y-4 pt-2 border-t border-border">
          <div>
            <h2 className="text-base md:text-xl font-bold tracking-tight flex items-center gap-2">
              <GraduationCap className="h-4 w-4 md:h-5 md:w-5 text-primary" />
              Explore Available Classes ({discoverableClasses.length})
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              {requiresApproval
                ? "Request enrollment to wait for your teacher's approval."
                : "Join additional classes in your organization instantly."}
            </p>
          </div>
          <div className="grid gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {discoverableClasses.map((cls) => {
              const cid = cls._id.toString();
              const subCount = subCountMap.get(cid) ?? 0;
              const chCount = chCountMap.get(cid) ?? 0;
              return (
                <Card key={cid} className="flex flex-col justify-between">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline">
                        {subCount} Subjects · {chCount} Chapters
                      </Badge>
                    </div>
                    <CardTitle className="pt-1.5 text-base md:text-lg">
                      {cls.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">
                      {cls.description || "Structured subjects, notes, video lectures, and tests."}
                    </p>
                    <SelfEnrollClassButton
                      classId={cid}
                      classNameLabel={cls.name}
                      requiresApproval={requiresApproval}
                    />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
