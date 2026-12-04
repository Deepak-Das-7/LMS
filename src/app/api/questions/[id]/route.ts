import { connectDB } from "@/lib/db/connect";
import { Question } from "@/models/Question";
import { Test } from "@/models/Test";
import { requireRole } from "@/lib/auth/rbac";
import { questionUpdateSchema } from "@/lib/validations/test";
import { STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";
import { recomputeTestTotalMarks } from "@/services/test-engine";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid question ID", 400);

    await connectDB();
    const doc = await Question.findById(id)
      .select("+correctAnswers")
      .populate("classId", "name")
      .populate("subjectId", "name")
      .populate("chapterId", "title")
      .lean();

    if (!doc) return fail("Question not found", 404);
    return ok(doc, "Question fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid question ID", 400);

    const body = await request.json();
    const parsed = questionUpdateSchema.parse(body);

    await connectDB();

    const updateData: Record<string, unknown> = { ...parsed };
    if (parsed.chapterId === "") {
      updateData.chapterId = undefined;
    }

    const updated = await Question.findByIdAndUpdate(id, updateData, {
      returnDocument: "after",
      runValidators: true,
    })
      .select("+correctAnswers")
      .lean();

    if (!updated) return fail("Question not found", 404);

    if (parsed.marks !== undefined) {
      const affectedTests = await Test.find({ questionIds: id })
        .select("_id")
        .lean();
      await Promise.all(
        affectedTests.map((t) => recomputeTestTotalMarks(t._id.toString()))
      );
    }

    return ok(updated, "Question updated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid question ID", 400);

    await connectDB();
    const deleted = await Question.findByIdAndDelete(id).lean();
    if (!deleted) return fail("Question not found", 404);

    const affectedTests = await Test.find({ questionIds: id })
      .select("_id")
      .lean();
    if (affectedTests.length > 0) {
      await Test.updateMany({ questionIds: id }, { $pull: { questionIds: id } });
      await Promise.all(
        affectedTests.map((t) => recomputeTestTotalMarks(t._id.toString()))
      );
    }

    return ok({ id }, "Question deleted successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
