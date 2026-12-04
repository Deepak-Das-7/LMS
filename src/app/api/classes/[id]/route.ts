import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Enrollment } from "@/models/Enrollment";
import { requireAuth, requireClassAccess, requireRole } from "@/lib/auth/rbac";
import { classUpdateSchema } from "@/lib/validations/academic";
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
      return fail("Invalid class ID", 400);
    }

    await requireClassAccess(user, id);
    await connectDB();

    const doc = await ClassModel.findById(id).lean();
    if (!doc) {
      return fail("Class not found", 404);
    }

    return ok(doc, "Class fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid class ID", 400);
    }

    const body = await request.json();
    const parsed = classUpdateSchema.parse(body);

    await connectDB();

    const existing = await ClassModel.findById(id).select("thumbnail").lean();
    if (!existing) {
      return fail("Class not found", 404);
    }

    const updateData: Record<string, unknown> = { ...parsed };
    if (parsed.name) {
      const baseSlug = slugify(parsed.name);
      if (baseSlug) {
        const collision = await ClassModel.findOne({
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

    const updated = await ClassModel.findByIdAndUpdate(id, updateData, {
      returnDocument: "after",
      runValidators: true,
    }).lean();

    if (!updated) {
      return fail("Class not found", 404);
    }

    if (
      parsed.thumbnail !== undefined &&
      existing.thumbnail &&
      parsed.thumbnail !== existing.thumbnail
    ) {
      await deleteImageFile(existing.thumbnail).catch(() => {});
    }

    return ok(updated, "Class updated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid class ID", 400);
    }

    await connectDB();
    const cls = await ClassModel.findById(id).select("_id thumbnail").lean();
    if (!cls) {
      return fail("Class not found", 404);
    }

    const [subjectCount, enrollmentCount] = await Promise.all([
      Subject.countDocuments({ classId: id }),
      Enrollment.countDocuments({ classId: id }),
    ]);

    if (subjectCount > 0 || enrollmentCount > 0) {
      return fail(
        `Cannot delete class with ${subjectCount} subject(s) and ${enrollmentCount} enrollment(s). Remove or deactivate them first.`,
        409
      );
    }

    await Chapter.deleteMany({ classId: id });
    await ClassModel.findByIdAndDelete(id);
    if (cls.thumbnail) {
      await deleteImageFile(cls.thumbnail).catch(() => {});
    }

    return ok({ id }, "Class deleted successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
