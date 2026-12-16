import mongoose from "mongoose";
import {
  AiTutorChat,
  type TutorChapterOption,
  type TutorClassOption,
  type TutorSessionItem,
  type TutorSubjectOption,
} from "@/components/student/ai-tutor-chat";
import { connectDB } from "@/lib/db/connect";
import { ensureModelsRegistered } from "@/models";
import { ClassModel } from "@/models/Class";
import { Enrollment } from "@/models/Enrollment";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { TutorSession } from "@/models/TutorSession";
import { ENROLLMENT_STATUS, ENTITY_STATUS, ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "AI Study Tutor",
};

export default async function StudentAiTutorPage({
  searchParams,
}: {
  searchParams: Promise<{ subjectId?: string; chapterId?: string; prompt?: string }>;
}) {
  const user = await requirePageRole([ROLES.STUDENT]);
  const params = await searchParams;

  await connectDB();
  ensureModelsRegistered();

  const enrollments = await Enrollment.find({
    organizationId: user.organizationId,
    studentId: user.id,
    status: ENROLLMENT_STATUS.ACTIVE,
  })
    .select("classId")
    .lean();

  const classObjectIds = enrollments.map(
    (e) => new mongoose.Types.ObjectId(e.classId.toString())
  );

  const [classDocs, subjectDocs, chapterDocs, sessionDocs] = await Promise.all([
    classObjectIds.length > 0
      ? ClassModel.find({
          _id: { $in: classObjectIds },
          organizationId: user.organizationId,
          status: ENTITY_STATUS.ACTIVE,
        })
          .sort({ order: 1, name: 1 })
          .select("_id name aiTutorEnabled")
          .lean()
      : [],
    classObjectIds.length > 0
      ? Subject.find({
          organizationId: user.organizationId,
          classId: { $in: classObjectIds },
          status: ENTITY_STATUS.ACTIVE,
        })
          .populate("classId", "name")
          .sort({ order: 1, name: 1 })
          .lean()
      : [],
    classObjectIds.length > 0
      ? Chapter.find({
          organizationId: user.organizationId,
          classId: { $in: classObjectIds },
          isPublished: true,
        })
          .sort({ order: 1, createdAt: 1 })
          .select("_id title subjectId")
          .lean()
      : [],
    TutorSession.find({
      organizationId: user.organizationId,
      studentId: user.id,
    })
      .sort({ updatedAt: -1 })
      .limit(10)
      .lean(),
  ]);

  const classes: TutorClassOption[] = classDocs.map((c) => ({
    _id: c._id.toString(),
    name: c.name,
    aiTutorEnabled: c.aiTutorEnabled !== false,
  }));

  const subjects: TutorSubjectOption[] = subjectDocs.map((s) => {
    const cls = s.classId as unknown as {
      _id?: { toString(): string };
      name?: string;
    } | null;
    return {
      _id: s._id.toString(),
      name: s.name,
      classId: cls?._id?.toString() || "",
      className: cls?.name || "Class",
    };
  });

  const chapters: TutorChapterOption[] = chapterDocs.map((ch) => ({
    _id: ch._id.toString(),
    title: ch.title,
    subjectId: ch.subjectId.toString(),
  }));

  const initialSessions: TutorSessionItem[] = sessionDocs.map((s) => ({
    _id: s._id.toString(),
    title: s.title,
    subjectId: s.subjectId?.toString() || "",
    chapterId: s.chapterId?.toString() || "",
    messages: (s.messages || []).map((m) => ({
      role: m.role,
      content: m.content,
      citations: m.citations || [],
      createdAt: m.createdAt ? new Date(m.createdAt).toISOString() : undefined,
    })),
    updatedAt: s.updatedAt ? new Date(s.updatedAt).toISOString() : undefined,
  }));

  return (
    <AiTutorChat
      portalRole="STUDENT"
      classes={classes}
      subjects={subjects}
      chapters={chapters}
      initialSessions={initialSessions}
      defaultSubjectId={params.subjectId || ""}
      defaultChapterId={params.chapterId || ""}
      defaultPrompt={params.prompt || ""}
    />
  );
}
