import { after } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { ensureModelsRegistered } from "@/models";
import { AIContentJob } from "@/models/AIContentJob";
import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { resetProviderCircuits } from "@/lib/ai/router";
import { runAiContentJob } from "@/services/ai-content-studio";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(_request: Request, context: RouteContext) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid AI job ID", 400);

    await connectDB();
    ensureModelsRegistered();

    const job = await AIContentJob.findOne({
      _id: id,
      organizationId: staff.organizationId,
    });
    if (!job) return fail("AI Content job not found", 404);
    if (job.status === "RUNNING") {
      return fail("Job is already running", 400);
    }

    job.status = "QUEUED";
    job.step = "QUEUED";
    job.progress = 0;
    job.error = undefined;
    await job.save();

    // Clear any transient cooldowns on manual retry so teachers can immediately re-run after key/model recovery
    resetProviderCircuits();

    const jobIdStr = job._id.toString();
    after(async () => {
      await runAiContentJob(jobIdStr);
    });

    return ok(
      { _id: jobIdStr, status: job.status, step: job.step, progress: 0 },
      "AI job re-queued for execution",
      202
    );
  } catch (error) {
    return handleApiError(error);
  }
}
