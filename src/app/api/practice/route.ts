import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { Question } from "@/models/Question";
import { getEnrolledClassIds, requireAuth } from "@/lib/auth/rbac";
import {
  DIFFICULTY_LEVELS,
  QUESTION_TYPES,
  ROLES,
  type DifficultyLevel,
  type QuestionType,
} from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    if (!user.organizationId || !isValidObjectId(user.organizationId)) {
      return fail("Invalid organization context", 400);
    }

    const { searchParams } = new URL(request.url);
    const classId = searchParams.get("classId")?.trim() || "";
    const subjectId = searchParams.get("subjectId")?.trim() || "";
    const chapterId = searchParams.get("chapterId")?.trim() || "";
    const difficulty = searchParams.get("difficulty")?.trim() || "";
    const type = searchParams.get("type")?.trim() || "";
    const rawLimit = Number(searchParams.get("limit") || 10);
    const limit = Number.isFinite(rawLimit)
      ? Math.min(25, Math.max(1, Math.floor(rawLimit)))
      : 10;

    await connectDB();

    const match: Record<string, unknown> = {
      organizationId: new mongoose.Types.ObjectId(user.organizationId),
    };

    if (user.role === ROLES.STUDENT) {
      const enrolledIds = await getEnrolledClassIds(user.id, user.organizationId);
      if (enrolledIds.length === 0) {
        return ok({ items: [], totalAvailable: 0 }, "Enroll in a class to unlock practice drills");
      }
      if (classId) {
        if (!isValidObjectId(classId)) return fail("Invalid class ID", 400);
        if (!enrolledIds.some((e) => e.toString() === classId)) {
          return fail("You are not enrolled in this class", 403);
        }
        match.classId = new mongoose.Types.ObjectId(classId);
      } else {
        match.classId = {
          $in: enrolledIds.map((id) => new mongoose.Types.ObjectId(id.toString())),
        };
      }
    } else if (classId) {
      if (!isValidObjectId(classId)) return fail("Invalid class ID", 400);
      match.classId = new mongoose.Types.ObjectId(classId);
    }

    if (subjectId) {
      if (!isValidObjectId(subjectId)) return fail("Invalid subject ID", 400);
      match.subjectId = new mongoose.Types.ObjectId(subjectId);
    }

    if (chapterId) {
      if (!isValidObjectId(chapterId)) return fail("Invalid chapter ID", 400);
      match.chapterId = new mongoose.Types.ObjectId(chapterId);
    }

    if (
      difficulty &&
      Object.values(DIFFICULTY_LEVELS).includes(difficulty as DifficultyLevel)
    ) {
      match.difficulty = difficulty;
    }

    if (
      type &&
      Object.values(QUESTION_TYPES).includes(type as QuestionType)
    ) {
      match.type = type;
    }

    const [totalAvailable, sampled] = await Promise.all([
      Question.countDocuments(match),
      Question.aggregate([
        { $match: match },
        { $sample: { size: limit } },
        {
          $lookup: {
            from: "subjects",
            localField: "subjectId",
            foreignField: "_id",
            as: "subjectDoc",
          },
        },
        {
          $lookup: {
            from: "chapters",
            localField: "chapterId",
            foreignField: "_id",
            as: "chapterDoc",
          },
        },
        {
          $project: {
            _id: { $toString: "$_id" },
            questionText: 1,
            questionImage: 1,
            type: 1,
            options: 1,
            correctAnswers: 1,
            marks: 1,
            negativeMarks: 1,
            explanation: 1,
            difficulty: 1,
            subjectName: {
              $ifNull: [{ $arrayElemAt: ["$subjectDoc.name", 0] }, "Subject"],
            },
            chapterTitle: {
              $ifNull: [{ $arrayElemAt: ["$chapterDoc.title", 0] }, ""],
            },
          },
        },
      ]),
    ]);

    return ok(
      { items: sampled, totalAvailable },
      "Practice questions fetched successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
