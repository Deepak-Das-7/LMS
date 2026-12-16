import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { batchPublishJobsSchema } from "@/lib/validations/nextgen";
import { publishReviewedAiJob } from "@/services/ai-content-publish";
import { handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function POST(request: Request) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = batchPublishJobsSchema.parse(body);

    const published: Array<{ jobId: string; chapterId: string; questionCount: number }> = [];
    const skipped: Array<{ jobId: string; reason: string }> = [];

    for (const jobId of parsed.jobIds) {
      if (!isValidObjectId(jobId)) {
        skipped.push({ jobId, reason: "Invalid ID" });
        continue;
      }
      try {
        const res = await publishReviewedAiJob({
          staff,
          jobId,
          overwriteExisting: parsed.overwriteExisting,
          publishImmediately: parsed.publishImmediately,
        });
        published.push({
          jobId,
          chapterId: res.chapterId,
          questionCount: res.questionCount,
        });
      } catch (err) {
        skipped.push({
          jobId,
          reason: err instanceof Error ? err.message : "Could not save draft",
        });
      }
    }

    return ok(
      { published, skipped },
      `Saved ${published.length} chapter pack(s)${
        skipped.length > 0 ? ` (${skipped.length} skipped)` : ""
      }`
    );
  } catch (error) {
    return handleApiError(error);
  }
}
