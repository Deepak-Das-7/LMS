import { connectDB } from "@/lib/db/connect";
import { ensureModelsRegistered } from "@/models";
import { AIContentJob } from "@/models/AIContentJob";
import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid AI job ID", 400);

    await connectDB();
    ensureModelsRegistered();
    const job = await AIContentJob.findOne({
      _id: id,
      organizationId: staff.organizationId,
    })
      .populate("input.classId", "name")
      .populate("input.subjectId", "name")
      .populate("input.chapterId", "title")
      .lean();

    if (!job) return fail("AI Content job not found", 404);

    return ok(
      {
        ...job,
        _id: job._id.toString(),
        organizationId: job.organizationId.toString(),
        createdBy: job.createdBy.toString(),
      },
      "AI job loaded"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
