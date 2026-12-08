import { connectDB } from "@/lib/db/connect";
import { Enrollment } from "@/models/Enrollment";
import { requireRole } from "@/lib/auth/rbac";
import { enrollmentUpdateSchema } from "@/lib/validations/academic";
import { STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid enrollment ID", 400);
    }

    const body = await request.json();
    const parsed = enrollmentUpdateSchema.parse(body);

    await connectDB();

    const updated = await Enrollment.findOneAndUpdate(
      { _id: id, organizationId: user.organizationId },
      { status: parsed.status },
      { returnDocument: "after", runValidators: true }
    ).lean();

    if (!updated) {
      return fail("Enrollment not found", 404);
    }

    return ok(updated, "Enrollment updated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid enrollment ID", 400);
    }

    await connectDB();

    const deleted = await Enrollment.findOneAndDelete({
      _id: id,
      organizationId: user.organizationId,
    });
    if (!deleted) {
      return fail("Enrollment not found", 404);
    }

    return ok({ id }, "Enrollment removed successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
