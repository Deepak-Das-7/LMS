import { connectDB } from "@/lib/db/connect";
import { Question } from "@/models/Question";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { requireRole } from "@/lib/auth/rbac";
import { questionSchema } from "@/lib/validations/test";
import { STAFF_ROLES } from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { buildPaginationMeta, parsePagination } from "@/lib/utils/pagination";
import { escapeRegex, isValidObjectId } from "@/lib/utils/sanitize";

export async function GET(request: Request) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { searchParams } = new URL(request.url);
    const { page, limit, skip } = parsePagination(searchParams, 12, 500);

    const search = searchParams.get("search")?.trim() || "";
    const classId = searchParams.get("classId")?.trim() || "";
    const subjectId = searchParams.get("subjectId")?.trim() || "";
    const chapterId = searchParams.get("chapterId")?.trim() || "";
    const difficulty = searchParams.get("difficulty")?.trim() || "";
    const type = searchParams.get("type")?.trim() || "";

    await connectDB();

    const filter: Record<string, unknown> = {
      organizationId: user.organizationId,
    };
    if (search) {
      filter.questionText = new RegExp(escapeRegex(search), "i");
    }
    if (classId) {
      if (!isValidObjectId(classId)) return fail("Invalid class ID", 400);
      filter.classId = classId;
    }
    if (subjectId) {
      if (!isValidObjectId(subjectId)) return fail("Invalid subject ID", 400);
      filter.subjectId = subjectId;
    }
    if (chapterId) {
      if (!isValidObjectId(chapterId)) return fail("Invalid chapter ID", 400);
      filter.chapterId = chapterId;
    }
    if (difficulty) filter.difficulty = difficulty;
    if (type) filter.type = type;

    const [items, total] = await Promise.all([
      Question.find(filter)
        .select("+correctAnswers")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("classId", "name")
        .populate("subjectId", "name")
        .populate("chapterId", "title")
        .lean(),
      Question.countDocuments(filter),
    ]);

    return ok(
      items,
      "Questions fetched successfully",
      200,
      buildPaginationMeta(page, limit, total)
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = questionSchema.parse(body);

    if (!isValidObjectId(parsed.classId) || !isValidObjectId(parsed.subjectId)) {
      return fail("Invalid class or subject ID", 400);
    }
    if (parsed.chapterId && !isValidObjectId(parsed.chapterId)) {
      return fail("Invalid chapter ID", 400);
    }

    await connectDB();

    const subject = await Subject.findOne({
      _id: parsed.subjectId,
      classId: parsed.classId,
      organizationId: user.organizationId,
    })
      .select("_id")
      .lean();
    if (!subject) {
      return fail("Subject does not belong to selected class", 400);
    }

    if (parsed.chapterId) {
      const ch = await Chapter.findOne({
        _id: parsed.chapterId,
        subjectId: parsed.subjectId,
        organizationId: user.organizationId,
      })
        .select("_id")
        .lean();
      if (!ch) {
        return fail("Chapter does not belong to selected subject", 400);
      }
    }

    const doc = await Question.create({
      organizationId: user.organizationId,
      questionText: parsed.questionText,
      questionImage: parsed.questionImage || undefined,
      type: parsed.type,
      options: parsed.options,
      correctAnswers: parsed.correctAnswers,
      marks: parsed.marks,
      negativeMarks: parsed.negativeMarks,
      explanation: parsed.explanation || undefined,
      difficulty: parsed.difficulty,
      classId: parsed.classId,
      subjectId: parsed.subjectId,
      chapterId: parsed.chapterId || undefined,
      createdBy: user.id,
    });

    return created(doc, "Question created successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
