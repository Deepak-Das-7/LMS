import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { aiGateway } from "@/lib/ai/gateway";
import { getOrgQuotaSnapshot } from "@/lib/ai/router";
import { handleApiError, ok } from "@/lib/utils/api-response";

export async function GET() {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const [orgQuota, gatewayHealth] = await Promise.all([
      getOrgQuotaSnapshot(staff.organizationId),
      Promise.resolve(aiGateway.getObservabilitySummary()),
    ]);

    return ok(
      {
        orgQuota,
        gateway: gatewayHealth,
      },
      "AI gateway health snapshot loaded"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
