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

    const doc = await ClassModel.findOne({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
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
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid class ID", 400);
    }

    const body = await request.json();
    const parsed = classUpdateSchema.parse(body);

    await connectDB();

    const existing = await ClassModel.findOne({
      _id: id,
      organizationId: user.organizationId,
    })
      .select("thumbnail")
      .lean();
    if (!existing) {
      return fail("Class not found", 404);
    }

    const updateData: Record<string, unknown> = { ...parsed };
    if (parsed.name) {
      const baseSlug = slugify(parsed.name);
      if (baseSlug) {
        const collision = await ClassModel.findOne({
          organizationId: user.organizationId,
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

    const updated = await ClassModel.findOneAndUpdate(
      { _id: id, organizationId: user.organizationId },
      updateData,
      {
        returnDocument: "after",
        runValidators: true,
      }
    ).lean();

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
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid class ID", 400);
    }

    await connectDB();
    const cls = await ClassModel.findOne({
      _id: id,
      organizationId: user.organizationId,
    })
      .select("_id thumbnail")
      .lean();
    if (!cls) {
      return fail("Class not found", 404);
    }

    const [subjectCount, enrollmentCount] = await Promise.all([
      Subject.countDocuments({ classId: id, organizationId: user.organizationId }),
      Enrollment.countDocuments({ classId: id, organizationId: user.organizationId }),
    ]);

    if (subjectCount > 0 || enrollmentCount > 0) {
      return fail(
        `Cannot delete class with ${subjectCount} subject(s) and ${enrollmentCount} enrollment(s). Remove or deactivate them first.`,
        409
      );
    }

    await Chapter.deleteMany({ classId: id, organizationId: user.organizationId });
    await ClassModel.findOneAndDelete({
      _id: id,
      organizationId: user.organizationId,
    });
    if (cls.thumbnail) {
      await deleteImageFile(cls.thumbnail).catch(() => {});
    }

    return ok({ id }, "Class deleted successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
