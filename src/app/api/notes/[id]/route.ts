import { connectDB } from "@/lib/db/connect";
import { Note } from "@/models/Note";
import { Chapter } from "@/models/Chapter";
import { Notification } from "@/models/Notification";
import { requireAuth, requireClassAccess, requireRole } from "@/lib/auth/rbac";
import { noteUpdateSchema } from "@/lib/validations/content";
import { deleteImageFile, deletePdfFile } from "@/lib/storage";
import {
  NOTE_TYPES,
  NOTIFICATION_TYPES,
  ROLES,
  STAFF_ROLES,
} from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId, sanitizeRichHtml } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid note ID", 400);

    await connectDB();
    const note = await Note.findOne({
      _id: id,
      organizationId: user.organizationId,
    })
      .populate("classId", "name")
      .populate("subjectId", "name")
      .populate("chapterId", "title")
      .lean();
    if (!note) return fail("Note not found", 404);

    const cid =
      typeof note.classId === "object" && "_id" in note.classId
        ? note.classId._id.toString()
        : String(note.classId);
    await requireClassAccess(user, cid);

    if (user.role === ROLES.STUDENT && !note.isPublished) {
      return fail("This note is not published", 403);
    }

    return ok(note, "Note fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid note ID", 400);

    const body = await request.json();
    const parsed = noteUpdateSchema.parse(body);

    await connectDB();
    const existing = await Note.findOne({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!existing) return fail("Note not found", 404);

    const updateData: Record<string, unknown> = { ...parsed };
    if (parsed.htmlContent !== undefined) {
      updateData.htmlContent = sanitizeRichHtml(parsed.htmlContent);
    }

    if (parsed.chapterId) {
      if (!isValidObjectId(parsed.chapterId)) return fail("Invalid chapter ID", 400);
      const chapter = await Chapter.findOne({
        _id: parsed.chapterId,
        organizationId: user.organizationId,
      })
        .select("_id classId subjectId")
        .lean();
      if (!chapter) return fail("Target chapter not found", 404);
      updateData.classId = chapter.classId;
      updateData.subjectId = chapter.subjectId;
    }

    if (
      parsed.fileKey &&
      existing.fileKey &&
      parsed.fileKey !== existing.fileKey
    ) {
      await deletePdfFile(existing.fileKey).catch(() => {});
    }
    if (
      parsed.thumbnail !== undefined &&
      existing.thumbnail &&
      parsed.thumbnail !== existing.thumbnail
    ) {
      await deleteImageFile(existing.thumbnail).catch(() => {});
    }

    const updated = await Note.findOneAndUpdate(
      { _id: id, organizationId: user.organizationId },
      updateData,
      {
        returnDocument: "after",
        runValidators: true,
      }
    )
      .populate("classId", "name")
      .populate("subjectId", "name")
      .populate("chapterId", "title")
      .lean();

    if (!existing.isPublished && updated?.isPublished) {
      await Notification.create({
        organizationId: user.organizationId,
        classId: updated.classId,
        type: NOTIFICATION_TYPES.NOTE,
        title: `New Note Published: ${updated.title}`,
        message: "A new study note is now available.",
        link: `/student/notes/${updated._id.toString()}`,
        createdBy: user.id,
      });
    }

    return ok(updated, "Note updated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid note ID", 400);

    await connectDB();
    const existing = await Note.findOneAndDelete({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!existing) return fail("Note not found", 404);

    if (existing.type === NOTE_TYPES.PDF && existing.fileKey) {
      await deletePdfFile(existing.fileKey).catch(() => {});
    }
    if (existing.thumbnail) {
      await deleteImageFile(existing.thumbnail).catch(() => {});
    }

    return ok({ id }, "Note deleted successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
