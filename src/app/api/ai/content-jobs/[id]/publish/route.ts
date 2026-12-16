import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { publishAiContentJobSchema } from "@/lib/validations/nextgen";
import { publishReviewedAiJob } from "@/services/ai-content-publish";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(request: Request, context: RouteContext) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid AI job ID", 400);

    const body = await request.json().catch(() => ({}));
    const parsed = publishAiContentJobSchema.parse(body);

    const result = await publishReviewedAiJob({
      staff,
      jobId: id,
      overwriteExisting: parsed.overwriteExisting,
      publishImmediately: parsed.publishImmediately,
      overridePayload: parsed.payload,
    });

    return ok(
      result,
      result.publishedLive
        ? "AI content reviewed and published live to the chapter!"
        : "AI content reviewed and saved safely as drafts (Notes unpublished, Test DRAFT)."
    );
  } catch (error) {
    return handleApiError(error);
  }
}
