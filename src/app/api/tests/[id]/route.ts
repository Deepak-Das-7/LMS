import { connectDB } from "@/lib/db/connect";
import { Test } from "@/models/Test";
import { Question } from "@/models/Question";
import { TestAttempt } from "@/models/TestAttempt";
import { Notification } from "@/models/Notification";
import { requireAuth, requireClassAccess, requireRole } from "@/lib/auth/rbac";
import { testUpdateSchema } from "@/lib/validations/test";
import {
  NOTIFICATION_TYPES,
  ROLES,
  STAFF_ROLES,
  TEST_STATUS,
} from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid test ID", 400);

    await connectDB();

    const test = await Test.findOne({
      _id: id,
      organizationId: user.organizationId,
    })
      .populate("classId", "name")
      .populate("subjectId", "name")
      .populate("chapterIds", "title")
      .lean();
    if (!test) return fail("Test not found", 404);

    const cid =
      typeof test.classId === "object" && "_id" in test.classId
        ? test.classId._id.toString()
        : String(test.classId);
    await requireClassAccess(user, cid);

    if (user.role === ROLES.STUDENT) {
      if (test.status !== TEST_STATUS.PUBLISHED) {
        return fail("This test is not published", 403);
      }
      // Never leak questions/answers on test metadata GET for students
      return ok(
        {
          ...test,
          questionCount: test.questionIds.length,
          questionIds: undefined,
        },
        "Test fetched successfully"
      );
    }

    // Teachers/admins receive full questions with answers for preview/editing
    const questions = await Question.find({
      _id: { $in: test.questionIds },
      organizationId: user.organizationId,
    })
      .select("+correctAnswers")
      .lean();
    const qMap = new Map(questions.map((q) => [q._id.toString(), q]));
    const orderedQuestions = test.questionIds
      .map((qid) => qMap.get(qid.toString()))
      .filter(Boolean);

    return ok(
      {
        ...test,
        questions: orderedQuestions,
      },
      "Test fetched successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid test ID", 400);

    const body = await request.json();
    const parsed = testUpdateSchema.parse(body);

    await connectDB();
    const existing = await Test.findOne({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!existing) return fail("Test not found", 404);

    const updateData: Record<string, unknown> = { ...parsed };
    if (parsed.startDate) updateData.startDate = new Date(parsed.startDate);
    if (parsed.endDate) updateData.endDate = new Date(parsed.endDate);

    let questionIds = existing.questionIds.map((qid) => qid.toString());

    if (parsed.questionIds) {
      const candidateIds = parsed.questionIds.filter((qid) =>
        isValidObjectId(qid)
      );
      const questions = candidateIds.length
        ? await Question.find({
            _id: { $in: candidateIds },
            organizationId: user.organizationId,
          })
            .select("_id marks")
            .lean()
        : [];
      questionIds = questions.map((q) => q._id.toString());
      updateData.questionIds = questionIds;
      updateData.totalMarks = Number(
        questions.reduce((sum, q) => sum + (q.marks || 0), 0).toFixed(2)
      );
    }

    const nextStatus = parsed.status ?? existing.status;
    if (nextStatus === TEST_STATUS.PUBLISHED && questionIds.length === 0) {
      return fail("Add at least one question before publishing", 400);
    }

    const updated = await Test.findOneAndUpdate(
      { _id: id, organizationId: user.organizationId },
      updateData,
      {
        returnDocument: "after",
        runValidators: true,
      }
    )
      .populate("classId", "name")
      .populate("subjectId", "name")
      .lean();

    if (
      existing.status !== TEST_STATUS.PUBLISHED &&
      updated?.status === TEST_STATUS.PUBLISHED
    ) {
      await Notification.create({
        organizationId: user.organizationId,
        classId: updated.classId,
        type: NOTIFICATION_TYPES.TEST,
        title: `New Test Published: ${updated.title}`,
        message: `Duration: ${updated.durationMinutes} mins · Total Marks: ${updated.totalMarks}.`,
        link: `/student/tests/${updated._id.toString()}`,
        createdBy: user.id,
      });
    }

    return ok(updated, "Test updated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid test ID", 400);

    await connectDB();
    const attemptCount = await TestAttempt.countDocuments({
      testId: id,
      organizationId: user.organizationId,
    });
    if (attemptCount > 0) {
      return fail(
        `Cannot delete test with ${attemptCount} student attempt(s). Archive it instead.`,
        409
      );
    }

    const deleted = await Test.findOneAndDelete({
      _id: id,
      organizationId: user.organizationId,
    });
    if (!deleted) return fail("Test not found", 404);

    return ok({ id }, "Test deleted successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
