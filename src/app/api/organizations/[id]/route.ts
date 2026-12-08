import { connectDB } from "@/lib/db/connect";
import { Organization } from "@/models/Organization";
import {
  assertSameOrg,
  requireOrgAdmin,
  requireRole,
} from "@/lib/auth/rbac";
import { updateOrgSchema } from "@/lib/validations/organization";
import { ROLES, STAFF_ROLES } from "@/constants/roles";
import {
  getOrganizationUsage,
  updateOrganizationById,
} from "@/services/organization";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid organization ID", 400);
    }

    if (user.role !== ROLES.SUPER_ADMIN) {
      assertSameOrg(id, user.organizationId);
    }

    await connectDB();
    const org = await Organization.findById(id).lean();
    if (!org) {
      return fail("Organization not found", 404);
    }

    const usage = await getOrganizationUsage(id);
    return ok(
      { ...org, _id: org._id.toString(), usage },
      "Organization fetched successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireOrgAdmin();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid organization ID", 400);
    }

    const isSuperAdmin = user.role === ROLES.SUPER_ADMIN;
    if (!isSuperAdmin) {
      assertSameOrg(id, user.organizationId);
    }

    const body = await request.json();
    const parsed = updateOrgSchema.parse(body);

    const updated = await updateOrganizationById(id, parsed, isSuperAdmin);
    const usage = await getOrganizationUsage(id);

    return ok(
      { ...updated, _id: updated._id.toString(), usage },
      "Organization updated successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
