import mongoose from "mongoose";
import {
  StudentPracticePlayground,
  type PracticeChapterOption,
  type PracticeClassOption,
  type PracticeSubjectOption,
} from "@/components/student/student-practice-playground";
import { connectDB } from "@/lib/db/connect";
import { Enrollment } from "@/models/Enrollment";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Question } from "@/models/Question";
import { ENROLLMENT_STATUS, ENTITY_STATUS, ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Practice Quiz Playground",
};

export default async function StudentPracticePage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const enrollments = await Enrollment.find({
    organizationId: user.organizationId,
    studentId: user.id,
    status: ENROLLMENT_STATUS.ACTIVE,
  })
    .populate("classId", "name status")
    .lean();

  const classes: PracticeClassOption[] = enrollments
    .map((e) => {
      const cls = e.classId as unknown as {
        _id?: { toString(): string };
        name?: string;
        status?: string;
      } | null;
      return cls?._id && cls.status === ENTITY_STATUS.ACTIVE
        ? { _id: cls._id.toString(), name: cls.name || "Class" }
        : null;
    })
    .filter((c): c is PracticeClassOption => Boolean(c));

  const classObjectIds = classes.map((c) => new mongoose.Types.ObjectId(c._id));
  const orgObjectId = user.organizationId
    ? new mongoose.Types.ObjectId(user.organizationId)
    : null;

  const [subjectDocs, chapterDocs, questionAgg] =
    classObjectIds.length > 0 && orgObjectId
      ? await Promise.all([
          Subject.find({
            organizationId: user.organizationId,
            classId: { $in: classObjectIds },
            status: ENTITY_STATUS.ACTIVE,
          })
            .populate("classId", "name")
            .sort({ order: 1, name: 1 })
            .lean(),
          Chapter.find({
            organizationId: user.organizationId,
            classId: { $in: classObjectIds },
            isPublished: true,
          })
            .sort({ order: 1, createdAt: 1 })
            .select("_id title subjectId")
            .lean(),
          Question.aggregate<{ _id: string; count: number }>([
            {
              $match: {
                organizationId: orgObjectId,
                classId: { $in: classObjectIds },
              },
            },
            { $group: { _id: "$subjectId", count: { $sum: 1 } } },
          ]),
        ])
      : [[], [], []];

  const qMap = new Map(questionAgg.map((q) => [q._id.toString(), q.count]));

  const subjects: PracticeSubjectOption[] = subjectDocs.map((s) => {
    const cls = s.classId as unknown as {
      _id?: { toString(): string };
      name?: string;
    } | null;
    const sid = s._id.toString();
    return {
      _id: sid,
      name: s.name,
      classId: cls?._id?.toString() || "",
      className: cls?.name || "Class",
      questionCount: qMap.get(sid) ?? 0,
    };
  });

  const chapterRows: PracticeChapterOption[] = chapterDocs.map((ch) => ({
    _id: ch._id.toString(),
    title: ch.title,
    subjectId: ch.subjectId.toString(),
  }));

  const totalBankQuestions = subjects.reduce((sum, s) => sum + s.questionCount, 0);

  return (
    <StudentPracticePlayground
      classes={classes}
      subjects={subjects}
      chapters={chapterRows}
      totalBankQuestions={totalBankQuestions}
    />
  );
}
