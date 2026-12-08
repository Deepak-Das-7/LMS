import { connectDB } from "@/lib/db/connect";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { ClassModel } from "@/models/Class";
import { requireAuth, requireClassAccess, requireRole } from "@/lib/auth/rbac";
import { subjectUpdateSchema } from "@/lib/validations/academic";
import { STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";
import { slugify } from "@/lib/utils/slug";
import { deleteImageFile } from "@/lib/storage";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid subject ID", 400);
    }

    await connectDB();
    const doc = await Subject.findOne({
      _id: id,
      organizationId: user.organizationId,
    })
      .populate("classId", "name")
      .lean();
    if (!doc) {
      return fail("Subject not found", 404);
    }

    const cid =
      typeof doc.classId === "object" && "_id" in doc.classId
        ? doc.classId._id.toString()
        : String(doc.classId);
    await requireClassAccess(user, cid);

    return ok(doc, "Subject fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid subject ID", 400);
    }

    const body = await request.json();
    const parsed = subjectUpdateSchema.parse(body);

    await connectDB();

    const existing = await Subject.findOne({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!existing) {
      return fail("Subject not found", 404);
    }

    const targetClassId = parsed.classId || existing.classId.toString();
    if (parsed.classId) {
      if (!isValidObjectId(parsed.classId)) {
        return fail("Invalid class ID", 400);
      }
      const cls = await ClassModel.findOne({
        _id: parsed.classId,
        organizationId: user.organizationId,
      })
        .select("_id")
        .lean();
      if (!cls) {
        return fail("Target class not found", 404);
      }
    }

    const updateData: Record<string, unknown> = { ...parsed };
    if (parsed.name) {
      const baseSlug = slugify(parsed.name);
      if (baseSlug) {
        const collision = await Subject.findOne({
          organizationId: user.organizationId,
          classId: targetClassId,
          slug: baseSlug,
          _id: { $ne: id },
        })
          .select("_id")
          .lean();
        if (!collision) {
          updateData.slug = baseSlug;
        }
      }
    }

    const updated = await Subject.findOneAndUpdate(
      { _id: id, organizationId: user.organizationId },
      updateData,
      {
        returnDocument: "after",
        runValidators: true,
      }
    )
      .populate("classId", "name")
      .lean();

    if (parsed.classId && parsed.classId !== existing.classId.toString()) {
      await Chapter.updateMany(
        { subjectId: id, organizationId: user.organizationId },
        { classId: parsed.classId }
      );
    }
    if (
      parsed.thumbnail !== undefined &&
      existing.thumbnail &&
      parsed.thumbnail !== existing.thumbnail
    ) {
      await deleteImageFile(existing.thumbnail).catch(() => {});
    }

    return ok(updated, "Subject updated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid subject ID", 400);
    }

    await connectDB();
    const chapterCount = await Chapter.countDocuments({
      subjectId: id,
      organizationId: user.organizationId,
    });
    if (chapterCount > 0) {
      return fail(
        `Cannot delete subject with ${chapterCount} chapter(s). Delete chapters first.`,
        409
      );
    }

    const deleted = await Subject.findOneAndDelete({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!deleted) {
      return fail("Subject not found", 404);
    }

    if (deleted.thumbnail) {
      await deleteImageFile(deleted.thumbnail).catch(() => {});
    }

    return ok({ id }, "Subject deleted successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
