import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { Question } from "@/models/Question";
import { getEnrolledClassIds, requireOrgContext } from "@/lib/auth/rbac";
import {
  getWeakTopicsForStudent,
  stepAdaptiveDifficulty,
} from "@/services/adaptive-practice";
import {
  DIFFICULTY_LEVELS,
  ROLES,
  type DifficultyLevel,
} from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

const adaptiveCheckSchema = z.object({
  questionId: z.string().min(1),
  selectedOptions: z.array(z.string()).min(1),
  currentDifficulty: z.enum([
    DIFFICULTY_LEVELS.EASY,
    DIFFICULTY_LEVELS.MEDIUM,
    DIFFICULTY_LEVELS.HARD,
  ]),
  streak: z.coerce.number().int().min(0).default(0),
});

export async function GET(request: Request) {
  try {
    const user = await requireOrgContext();
    const { searchParams } = new URL(request.url);
    const subjectId = searchParams.get("subjectId")?.trim() || "";
    const chapterId = searchParams.get("chapterId")?.trim() || "";
    const difficultyParam = searchParams.get("difficulty")?.trim() || "";
    const focusWeak = searchParams.get("focusWeak") !== "0";
    const excludeRaw = searchParams.get("exclude")?.trim() || "";

    await connectDB();

    const enrolledIds =
      user.role === ROLES.STUDENT
        ? await getEnrolledClassIds(user.id, user.organizationId)
        : [];

    if (user.role === ROLES.STUDENT && enrolledIds.length === 0) {
      return ok(
        {
          weakTopics: [],
          recommendedDifficulty: DIFFICULTY_LEVELS.MEDIUM,
          question: null,
        },
        "Enroll in a class to unlock adaptive practice"
      );
    }

    const { weakTopics, recommendedDifficulty } = await getWeakTopicsForStudent({
      organizationId: user.organizationId,
      studentId: user.id,
      allowedClassIds: enrolledIds,
    });

    const targetDifficulty: DifficultyLevel = Object.values(
      DIFFICULTY_LEVELS
    ).includes(difficultyParam as DifficultyLevel)
      ? (difficultyParam as DifficultyLevel)
      : recommendedDifficulty;

    const excludeIds = excludeRaw
      .split(",")
      .map((s) => s.trim())
      .filter(isValidObjectId)
      .map((id) => new mongoose.Types.ObjectId(id));

    const baseMatch: Record<string, unknown> = {
      organizationId: new mongoose.Types.ObjectId(user.organizationId),
      ...(user.role === ROLES.STUDENT
        ? {
            classId: {
              $in: enrolledIds.map((id) => new mongoose.Types.ObjectId(id.toString())),
            },
          }
        : {}),
      ...(excludeIds.length > 0 ? { _id: { $nin: excludeIds } } : {}),
    };

    if (subjectId && isValidObjectId(subjectId)) {
      baseMatch.subjectId = new mongoose.Types.ObjectId(subjectId);
    } else if (focusWeak && weakTopics.length > 0) {
      const weakIds = weakTopics
        .slice(0, 2)
        .map((w) => new mongoose.Types.ObjectId(w.subjectId));
      baseMatch.subjectId = { $in: weakIds };
    }

    if (chapterId && isValidObjectId(chapterId)) {
      baseMatch.chapterId = new mongoose.Types.ObjectId(chapterId);
    }

    const queryCandidate = async (matchObj: Record<string, unknown>) => {
      const docs = await Question.aggregate([
        { $match: matchObj },
        { $sample: { size: 1 } },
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
            marks: 1,
            difficulty: 1,
            subjectName: {
              $ifNull: [{ $arrayElemAt: ["$subjectDoc.name", 0] }, "Subject"],
            },
            chapterTitle: {
              $ifNull: [{ $arrayElemAt: ["$chapterDoc.title", 0] }, ""],
            },
          },
        },
      ]);
      return docs[0] || null;
    };

    // 1. Exact target difficulty + weak topic scope
    let question = await queryCandidate({ ...baseMatch, difficulty: targetDifficulty });
    // 2. Relax difficulty within same subject/weak topic
    if (!question) {
      question = await queryCandidate(baseMatch);
    }
    // 3. Relax weak-topic restriction across all enrolled subjects (still avoiding excludes)
    if (!question && !subjectId) {
      const broadMatch: Record<string, unknown> = {
        organizationId: new mongoose.Types.ObjectId(user.organizationId),
        ...(user.role === ROLES.STUDENT
          ? {
              classId: {
                $in: enrolledIds.map((id) => new mongoose.Types.ObjectId(id.toString())),
              },
            }
          : {}),
        ...(excludeIds.length > 0 ? { _id: { $nin: excludeIds } } : {}),
      };
      question =
        (await queryCandidate({ ...broadMatch, difficulty: targetDifficulty })) ||
        (await queryCandidate(broadMatch));
    }

    return ok(
      {
        weakTopics,
        targetDifficulty,
        question,
      },
      "Adaptive practice question fetched"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireOrgContext();
    const body = await request.json();
    const parsed = adaptiveCheckSchema.parse(body);

    if (!isValidObjectId(parsed.questionId)) {
      return fail("Invalid question ID", 400);
    }

    await connectDB();

    const q = await Question.findOne({
      _id: parsed.questionId,
      organizationId: user.organizationId,
    })
      .select("+correctAnswers options explanation difficulty marks")
      .lean();

    if (!q) {
      return fail("Question not found", 404);
    }

    const correct = q.correctAnswers || [];
    const selected = parsed.selectedOptions || [];
    const isCorrect =
      selected.length === correct.length &&
      selected.every((s) => correct.includes(s));

    const nextStreak = isCorrect ? parsed.streak + 1 : 0;
    const nextDifficulty = stepAdaptiveDifficulty(
      parsed.currentDifficulty,
      nextStreak,
      isCorrect
    );

    const xpAwarded = isCorrect
      ? 10 +
        (q.difficulty === DIFFICULTY_LEVELS.HARD
          ? 10
          : q.difficulty === DIFFICULTY_LEVELS.MEDIUM
            ? 5
            : 0)
      : 0;

    return ok(
      {
        isCorrect,
        correctAnswers: correct,
        explanation: q.explanation || "",
        nextStreak,
        nextDifficulty,
        xpAwarded,
      },
      isCorrect ? "Correct answer!" : "Reviewed solution"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
