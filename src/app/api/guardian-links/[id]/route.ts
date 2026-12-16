import { connectDB } from "@/lib/db/connect";
import { GuardianLink } from "@/models/GuardianLink";
import { assertSameOrg, requireOrgContext } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireOrgContext();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid guardian link ID", 400);
    }

    await connectDB();
    const linkDoc = await GuardianLink.findById(id);
    if (!linkDoc) {
      return fail("Guardian link not found", 404);
    }

    assertSameOrg(linkDoc.organizationId, user.organizationId);
    const isStaff = STAFF_ROLES.includes(user.role);
    if (!isStaff && linkDoc.studentId.toString() !== user.id) {
      return fail("Forbidden", 403);
    }

    await GuardianLink.findByIdAndDelete(id);
    return ok({ deleted: true }, "Guardian access link revoked");
  } catch (error) {
    return handleApiError(error);
  }
}
