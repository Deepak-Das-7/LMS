import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { WebhookEndpoint } from "@/models/WebhookEndpoint";
import { assertSameOrg, requireOrgAdmin } from "@/lib/auth/rbac";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

const patchSchema = z.object({
  isActive: z.boolean(),
});

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireOrgAdmin();
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid webhook ID", 400);

    const parsed = patchSchema.parse(await request.json());
    await connectDB();

    const doc = await WebhookEndpoint.findById(id);
    if (!doc) return fail("Webhook endpoint not found", 404);
    assertSameOrg(doc.organizationId, user.organizationId);

    doc.isActive = parsed.isActive;
    await doc.save();

    return ok({ _id: doc._id.toString(), isActive: doc.isActive }, "Webhook updated");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireOrgAdmin();
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid webhook ID", 400);

    await connectDB();
    const doc = await WebhookEndpoint.findById(id);
    if (!doc) return fail("Webhook endpoint not found", 404);
    assertSameOrg(doc.organizationId, user.organizationId);

    await WebhookEndpoint.findByIdAndDelete(id);
    return ok({ deleted: true }, "Webhook endpoint removed");
  } catch (error) {
    return handleApiError(error);
  }
}
