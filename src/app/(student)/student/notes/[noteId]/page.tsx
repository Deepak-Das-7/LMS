import { notFound, redirect } from "next/navigation";
import { connectDB } from "@/lib/db/connect";
import { Note } from "@/models/Note";
import { Enrollment } from "@/models/Enrollment";
import { ENROLLMENT_STATUS, ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { isValidObjectId } from "@/lib/utils/sanitize";
import {
  ProfessionalNoteViewer,
  type NoteDetailData,
  type SiblingNoteItem,
} from "@/components/learning/professional-note-viewer";

export const metadata = {
  title: "Read Study Note",
};

export default async function StudentNoteReaderPage(props: {
  params: Promise<{ noteId: string }>;
}) {
  const user = await requirePageRole([ROLES.STUDENT]);
  const { noteId } = await props.params;
  if (!isValidObjectId(noteId)) notFound();

  await connectDB();

  const note = await Note.findOne({
    _id: noteId,
    organizationId: user.organizationId,
    isPublished: true,
  })
    .populate("classId", "name")
    .populate("subjectId", "name")
    .populate("chapterId", "title")
    .lean();

  if (!note) notFound();

  const cls = note.classId as unknown as {
    _id: { toString(): string };
    name: string;
  };
  const sub = note.subjectId as unknown as {
    _id: { toString(): string };
    name: string;
  };
  const ch = note.chapterId as unknown as {
    _id: { toString(): string };
    title: string;
  };

  const enrollment = await Enrollment.findOne({
    organizationId: user.organizationId,
    studentId: user.id,
    classId: cls._id.toString(),
    status: ENROLLMENT_STATUS.ACTIVE,
  }).lean();

  if (!enrollment) {
    redirect("/student/notes");
  }

  const completedSet = new Set(
    (enrollment.completedNotes || []).map((id) => id.toString())
  );

  const siblings = await Note.find({
    organizationId: user.organizationId,
    chapterId: ch._id.toString(),
    isPublished: true,
  })
    .sort({ createdAt: 1 })
    .select("title type")
    .lean();

  const noteData: NoteDetailData = {
    _id: note._id.toString(),
    title: note.title,
    description: note.description,
    type: note.type,
    htmlContent: note.htmlContent,
    fileName: note.fileName,
    fileSize: note.fileSize,
    allowDownload: note.allowDownload,
    isCompleted: completedSet.has(note._id.toString()),
    updatedAt: note.updatedAt.toISOString(),
    className: cls.name,
    subjectId: sub._id.toString(),
    subjectName: sub.name,
    chapterId: ch._id.toString(),
    chapterTitle: ch.title,
    organizationName: user.organizationName,
  };

  const siblingItems: SiblingNoteItem[] = siblings.map((s) => ({
    _id: s._id.toString(),
    title: s.title,
    type: s.type,
    isCompleted: completedSet.has(s._id.toString()),
  }));

  return (
    <ProfessionalNoteViewer note={noteData} siblingNotes={siblingItems} />
  );
}
