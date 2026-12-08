import { connectDB } from "@/lib/db/connect";
import { Book } from "@/models/Book";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Notification } from "@/models/Notification";
import { requireAuth, requireClassAccess, requireRole } from "@/lib/auth/rbac";
import { bookUpdateSchema } from "@/lib/validations/content";
import { deleteImageFile, deletePdfFile } from "@/lib/storage";
import { NOTIFICATION_TYPES, ROLES, STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid book ID", 400);

    await connectDB();
    const book = await Book.findOne({
      _id: id,
      organizationId: user.organizationId,
    })
      .populate("classId", "name")
      .populate("subjectId", "name")
      .lean();
    if (!book) return fail("Book not found", 404);

    const cid =
      typeof book.classId === "object" && "_id" in book.classId
        ? book.classId._id.toString()
        : String(book.classId);
    await requireClassAccess(user, cid);

    if (user.role === ROLES.STUDENT && !book.isPublished) {
      return fail("This book is not published", 403);
    }

    return ok(book, "Book fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid book ID", 400);

    const body = await request.json();
    const parsed = bookUpdateSchema.parse(body);

    await connectDB();
    const existing = await Book.findOne({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!existing) return fail("Book not found", 404);

    if (parsed.classId) {
      if (!isValidObjectId(parsed.classId)) return fail("Invalid class ID", 400);
      const cls = await ClassModel.findOne({
        _id: parsed.classId,
        organizationId: user.organizationId,
      })
        .select("_id")
        .lean();
      if (!cls) return fail("Parent class not found", 404);
    }
    if (parsed.subjectId) {
      if (!isValidObjectId(parsed.subjectId)) return fail("Invalid subject ID", 400);
      const sub = await Subject.findOne({
        _id: parsed.subjectId,
        organizationId: user.organizationId,
      })
        .select("_id")
        .lean();
      if (!sub) return fail("Subject not found", 404);
    }

    const updateData: Record<string, unknown> = { ...parsed };
    if (parsed.subjectId === "") {
      updateData.subjectId = undefined;
    }
    if (parsed.isRestricted === true) {
      updateData.allowDownload = false;
    }

    if (parsed.fileKey && existing.fileKey !== parsed.fileKey) {
      await deletePdfFile(existing.fileKey).catch(() => {});
    }
    if (
      parsed.coverImage !== undefined &&
      existing.coverImage &&
      parsed.coverImage !== existing.coverImage
    ) {
      await deleteImageFile(existing.coverImage).catch(() => {});
    }

    const updated = await Book.findOneAndUpdate(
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

    if (!existing.isPublished && updated?.isPublished) {
      await Notification.create({
        organizationId: user.organizationId,
        classId: updated.classId,
        type: NOTIFICATION_TYPES.BOOK,
        title: `New Book Published: ${updated.title}`,
        message: `By ${updated.author} is now available in your library.`,
        link: `/student/books`,
        createdBy: user.id,
      });
    }

    return ok(updated, "Book updated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid book ID", 400);

    await connectDB();
    const existing = await Book.findOneAndDelete({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!existing) return fail("Book not found", 404);

    if (existing.fileKey) {
      await deletePdfFile(existing.fileKey).catch(() => {});
    }
    if (existing.coverImage) {
      await deleteImageFile(existing.coverImage).catch(() => {});
    }

    return ok({ id }, "Book deleted successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
