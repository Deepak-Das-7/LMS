import {
  type StudioChapterOption,
  type StudioClassOption,
  type StudioSubjectOption,
} from "@/components/teacher/ai-content-studio";
import { AiContentStudioLoader } from "@/components/teacher/ai-content-studio-loader";
import { connectDB } from "@/lib/db/connect";
import { ensureModelsRegistered } from "@/models";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { AIContentJob } from "@/models/AIContentJob";
import { getOrgQuotaSnapshot } from "@/lib/ai/router";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "AI Content Studio",
};

export default async function TeacherAiStudioPage({
  searchParams,
}: {
  searchParams: Promise<{
    classId?: string;
    subjectId?: string;
    chapterId?: string;
    board?: string;
    mode?: string;
  }>;
}) {
  const user = await requirePageRole(STAFF_ROLES);
  const params = await searchParams;
  await connectDB();
  ensureModelsRegistered();

  const [classDocs, subjectDocs, chapterDocs, jobDocs, quota] = await Promise.all([
    ClassModel.find({
      organizationId: user.organizationId,
    })
      .sort({ order: 1, name: 1 })
      .select("_id name status")
      .lean(),
    Subject.find({
      organizationId: user.organizationId,
    })
      .sort({ order: 1, name: 1 })
      .select("_id name classId status")
      .lean(),
    Chapter.find({ organizationId: user.organizationId })
      .sort({ order: 1, createdAt: 1 })
      .select("_id title subjectId")
      .lean(),
    AIContentJob.find({ organizationId: user.organizationId })
      .populate("input.classId", "name")
      .populate("input.subjectId", "name")
      .populate("input.chapterId", "title")
      .sort({ createdAt: -1 })
      .limit(20)
      .lean(),
    getOrgQuotaSnapshot(user.organizationId),
  ]);

  const classes: StudioClassOption[] = classDocs.map((c) => ({
    _id: c._id.toString(),
    name: c.name,
    status: c.status,
  }));

  const subjects: StudioSubjectOption[] = subjectDocs.map((s) => ({
    _id: s._id.toString(),
    name: s.name,
    classId: s.classId?.toString() || "",
    status: s.status,
  }));

  const chapters: StudioChapterOption[] = chapterDocs.map((ch) => ({
    _id: ch._id.toString(),
    title: ch.title,
    subjectId: ch.subjectId?.toString() || "",
  }));

  const initialJobs = JSON.parse(
    JSON.stringify(
      jobDocs.map((j) => ({
        ...j,
        _id: j._id.toString(),
        organizationId: j.organizationId.toString(),
        createdBy: j.createdBy.toString(),
      }))
    )
  );

  const initialMode =
    params.mode === "batch"
      ? "BATCH_SYLLABUS"
      : params.mode === "lesson"
        ? "LESSON_PLANNER"
        : params.chapterId
          ? "CONTENT_STUDIO"
          : "BATCH_SYLLABUS";

  return (
    <AiContentStudioLoader
      classes={classes}
      subjects={subjects}
      chapters={chapters}
      organizationName={user.organizationName}
      organizationSlug={user.organizationSlug}
      initialJobs={initialJobs}
      initialQuota={quota}
      initialClassId={params.classId || ""}
      initialSubjectId={params.subjectId || ""}
      initialChapterId={params.chapterId || ""}
      initialBoard={params.board || ""}
      initialMode={initialMode}
    />
  );
}
