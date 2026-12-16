import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { NoteAnnotation } from "@/models/NoteAnnotation";
import { requireAuth, requireClassAccess } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { updateAnnotationSchema } from "@/lib/validations/nextgen";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string; annotationId: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id, annotationId } = await context.params;
    if (!isValidObjectId(id) || !isValidObjectId(annotationId)) {
      return fail("Invalid note or annotation ID", 400);
    }

    const body = await request.json();
    const parsed = updateAnnotationSchema.parse(body);

    await connectDB();
    const annotation = await NoteAnnotation.findOne({
      _id: annotationId,
      noteId: id,
      organizationId: user.organizationId,
    });
    if (!annotation) return fail("Annotation not found", 404);

    await requireClassAccess(user, annotation.classId.toString());

    const isStaff = STAFF_ROLES.includes(user.role);
    const isAuthor = annotation.authorId.toString() === user.id;

    if (annotation.visibility === "PRIVATE" && !isAuthor) {
      return fail("Cannot access private annotation", 403);
    }

    if (parsed.isPinned !== undefined) {
      if (!isStaff) {
        return fail("Only teachers/admins can pin annotations", 403);
      }
      if (annotation.visibility !== "CLASS") {
        return fail("Only class-shared annotations can be pinned", 400);
      }
      annotation.isPinned = parsed.isPinned;
    }

    if (parsed.noteText !== undefined) {
      if (!isAuthor && !isStaff) {
        return fail("You can only edit your own annotation", 403);
      }
      annotation.noteText = parsed.noteText;
    }

    if (parsed.toggleHelpful) {
      const uid = user.id;
      const existingIdx = annotation.helpfulBy.findIndex(
        (entry) => entry.toString() === uid
      );
      if (existingIdx >= 0) {
        annotation.helpfulBy.splice(existingIdx, 1);
      } else {
        annotation.helpfulBy.push(new mongoose.Types.ObjectId(uid));
      }
    }

    await annotation.save();

    const helpfulIds = annotation.helpfulBy.map((entry) => entry.toString());
    return ok(
      {
        _id: annotation._id.toString(),
        noteId: annotation.noteId.toString(),
        classId: annotation.classId.toString(),
        authorId: annotation.authorId.toString(),
        authorName: annotation.authorName,
        authorRole: annotation.authorRole,
        quote: annotation.quote || "",
        noteText: annotation.noteText,
        color: annotation.color,
        visibility: annotation.visibility,
        isPinned: Boolean(annotation.isPinned),
        helpfulCount: helpfulIds.length,
        hasMarkedHelpful: helpfulIds.includes(user.id),
        canDelete: isStaff || isAuthor,
        canPin: isStaff && annotation.visibility === "CLASS",
        createdAt: annotation.createdAt.toISOString(),
      },
      "Annotation updated"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id, annotationId } = await context.params;
    if (!isValidObjectId(id) || !isValidObjectId(annotationId)) {
      return fail("Invalid note or annotation ID", 400);
    }

    await connectDB();
    const annotation = await NoteAnnotation.findOne({
      _id: annotationId,
      noteId: id,
      organizationId: user.organizationId,
    });
    if (!annotation) return fail("Annotation not found", 404);

    const isStaff = STAFF_ROLES.includes(user.role);
    const isAuthor = annotation.authorId.toString() === user.id;
    if (!isStaff && !isAuthor) {
      return fail("You can only delete your own annotation", 403);
    }

    await annotation.deleteOne();
    return ok(null, "Annotation deleted");
  } catch (error) {
    return handleApiError(error);
  }
}
