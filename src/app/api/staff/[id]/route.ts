import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { requireOrgAdmin } from "@/lib/auth/rbac";
import { ROLES, USER_STATUS } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

const updateStaffSchema = z.object({
  status: z.enum([USER_STATUS.ACTIVE, USER_STATUS.INACTIVE]).optional(),
  role: z.enum([ROLES.TEACHER, ROLES.ADMIN]).optional(),
});

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const admin = await requireOrgAdmin();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid staff ID", 400);
    }

    if (id === admin.id) {
      return fail("You cannot modify your own role or active status here", 400);
    }

    const body = await request.json();
    const parsed = updateStaffSchema.parse(body);

    await connectDB();

    const updated = await User.findOneAndUpdate(
      {
        _id: id,
        organizationId: admin.organizationId,
        role: { $in: [ROLES.ADMIN, ROLES.TEACHER] },
      },
      parsed,
      { returnDocument: "after", runValidators: true }
    )
      .select("-passwordHash")
      .lean();

    if (!updated) {
      return fail("Staff member not found in your organization", 404);
    }

    return ok(
      { ...updated, _id: updated._id.toString() },
      "Staff account updated"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
