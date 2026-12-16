import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { getTeacherAnalyticsV2 } from "@/services/analytics";
import { handleApiError, ok } from "@/lib/utils/api-response";

export async function GET(request: Request) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { searchParams } = new URL(request.url);
    const testId = searchParams.get("testId") || undefined;

    const data = await getTeacherAnalyticsV2(user.organizationId, testId);
    return ok(data, "Teacher analytics 2.0 loaded");
  } catch (error) {
    return handleApiError(error);
  }
}
