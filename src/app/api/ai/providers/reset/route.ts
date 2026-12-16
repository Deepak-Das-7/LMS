import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { getOrgQuotaSnapshot, resetProviderCircuits } from "@/lib/ai/router";
import { handleApiError, ok } from "@/lib/utils/api-response";

export async function POST() {
  try {
    const staff = await requireRole(STAFF_ROLES);
    resetProviderCircuits();
    const quota = await getOrgQuotaSnapshot(staff.organizationId);
    return ok(quota, "AI provider cooldowns reset. Ready to test live providers.");
  } catch (error) {
    return handleApiError(error);
  }
}
