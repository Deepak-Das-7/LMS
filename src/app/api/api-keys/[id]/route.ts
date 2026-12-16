import { connectDB } from "@/lib/db/connect";
import { OrgApiKey } from "@/models/OrgApiKey";
import { assertSameOrg, requireOrgAdmin } from "@/lib/auth/rbac";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireOrgAdmin();
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid API key ID", 400);

    await connectDB();
    const doc = await OrgApiKey.findById(id);
    if (!doc) return fail("API key not found", 404);
    assertSameOrg(doc.organizationId, user.organizationId);

    await OrgApiKey.findByIdAndDelete(id);
    return ok({ deleted: true }, "API key revoked");
  } catch (error) {
    return handleApiError(error);
  }
}
