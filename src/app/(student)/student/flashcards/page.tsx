import mongoose from "mongoose";
import {
  FlashcardsDeck,
  type FlashcardItem,
  type FlashcardSubjectOption,
} from "@/components/student/flashcards-deck";
import { connectDB } from "@/lib/db/connect";
import { Enrollment } from "@/models/Enrollment";
import { Subject } from "@/models/Subject";
import { Flashcard } from "@/models/Flashcard";
import { ENROLLMENT_STATUS, ENTITY_STATUS, ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Spaced Repetition Flashcards",
};

export default async function StudentFlashcardsPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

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

  const now = new Date();
  const baseFilter = {
    organizationId: user.organizationId,
    studentId: user.id,
  };

  const [subjectDocs, cardDocs, total, dueNow, mastered] = await Promise.all([
    classObjectIds.length > 0
      ? Subject.find({
          organizationId: user.organizationId,
          classId: { $in: classObjectIds },
          status: ENTITY_STATUS.ACTIVE,
        })
          .sort({ order: 1, name: 1 })
          .select("_id name")
          .lean()
      : [],
    Flashcard.find({ ...baseFilter, nextReviewAt: { $lte: now } })
      .populate("subjectId", "name")
      .populate("chapterId", "title")
      .sort({ nextReviewAt: 1, createdAt: -1 })
      .limit(100)
      .lean(),
    Flashcard.countDocuments(baseFilter),
    Flashcard.countDocuments({ ...baseFilter, nextReviewAt: { $lte: now } }),
    Flashcard.countDocuments({
      ...baseFilter,
      repetitions: { $gte: 2 },
      intervalDays: { $gte: 6 },
    }),
  ]);

  const initialCards: FlashcardItem[] = cardDocs.map((c) => {
    const sub = c.subjectId as unknown as {
      _id?: { toString(): string };
      name?: string;
    } | null;
    const ch = c.chapterId as unknown as { title?: string } | null;
    return {
      _id: c._id.toString(),
      front: c.front,
      back: c.back,
      sourceType: c.sourceType,
      subjectId: sub?._id?.toString() || "",
      subjectName: sub?.name || "",
      chapterTitle: ch?.title || "",
      easeFactor: c.easeFactor,
      intervalDays: c.intervalDays,
      repetitions: c.repetitions,
      lapses: c.lapses,
      nextReviewAt: new Date(c.nextReviewAt).toISOString(),
    };
  });

  const subjects: FlashcardSubjectOption[] = subjectDocs.map((s) => ({
    _id: s._id.toString(),
    name: s.name,
  }));

  return (
    <FlashcardsDeck
      initialCards={initialCards}
      initialStats={{ total, dueNow, mastered }}
      subjects={subjects}
      initialNowMs={now.getTime()}
    />
  );
}
