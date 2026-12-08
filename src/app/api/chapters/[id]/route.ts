import { connectDB } from "@/lib/db/connect";
import { Chapter } from "@/models/Chapter";
import { Subject } from "@/models/Subject";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { requireAuth, requireClassAccess, requireRole } from "@/lib/auth/rbac";
import { chapterUpdateSchema } from "@/lib/validations/academic";
import { ROLES, STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid chapter ID", 400);
    }

    await connectDB();
    const doc = await Chapter.findOne({
      _id: id,
      organizationId: user.organizationId,
    })
      .populate("classId", "name")
      .populate("subjectId", "name")
      .lean();
    if (!doc) {
      return fail("Chapter not found", 404);
    }

    const cid =
      typeof doc.classId === "object" && "_id" in doc.classId
        ? doc.classId._id.toString()
        : String(doc.classId);

    await requireClassAccess(user, cid);

    if (user.role === ROLES.STUDENT && !doc.isPublished) {
      return fail("This chapter is not published yet", 403);
    }

    return ok(doc, "Chapter fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid chapter ID", 400);
    }

    const body = await request.json();
    const parsed = chapterUpdateSchema.parse(body);

    await connectDB();

    const updateData: Record<string, unknown> = { ...parsed };
    if (parsed.subjectId) {
      if (!isValidObjectId(parsed.subjectId)) {
        return fail("Invalid subject ID", 400);
      }
      const sub = await Subject.findOne({
        _id: parsed.subjectId,
        organizationId: user.organizationId,
      })
        .select("_id classId")
        .lean();
      if (!sub) {
        return fail("Target subject not found", 404);
      }
      updateData.classId = sub.classId;
    }

    const updated = await Chapter.findOneAndUpdate(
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

    if (!updated) {
      return fail("Chapter not found", 404);
    }

    return ok(updated, "Chapter updated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid chapter ID", 400);
    }

    await connectDB();

    const [noteCount, videoCount] = await Promise.all([
      Note.countDocuments({ chapterId: id, organizationId: user.organizationId }),
      Video.countDocuments({ chapterId: id, organizationId: user.organizationId }),
    ]);

    if (noteCount > 0 || videoCount > 0) {
      return fail(
        `Cannot delete chapter with ${noteCount} note(s) and ${videoCount} video(s). Delete them first.`,
        409
      );
    }

    const deleted = await Chapter.findOneAndDelete({
      _id: id,
      organizationId: user.organizationId,
    });
    if (!deleted) {
      return fail("Chapter not found", 404);
    }

    return ok({ id }, "Chapter deleted successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
