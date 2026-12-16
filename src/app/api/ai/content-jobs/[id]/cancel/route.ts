import { connectDB } from "@/lib/db/connect";
import { AIContentJob } from "@/models/AIContentJob";
import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { recordAiAuditLog } from "@/lib/ai/router";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(_request: Request, context: RouteContext) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid AI job ID", 400);

    await connectDB();
    const job = await AIContentJob.findOne({
      _id: id,
      organizationId: staff.organizationId,
    });
    if (!job) return fail("AI Content job not found", 404);

    if (job.status === "DONE") {
      return fail("Completed job cannot be cancelled", 400);
    }

    job.status = "CANCELLED";
    job.step = "CANCELLED";
    await job.save();

    await recordAiAuditLog({
      ctx: {
        organizationId: staff.organizationId,
        actorId: staff.id,
        actorRole: staff.role,
        task: "ai-content-studio",
        targetType: "AIContentJob",
        targetId: job._id.toString(),
      },
      action: "CONTENT_JOB_CANCEL",
      provider: "router",
      model: String(job.get("model") || ""),
      success: true,
      detail: "Job cancelled by staff",
    });

    return ok(
      { _id: job._id.toString(), status: job.status },
      "AI generation job cancelled"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
