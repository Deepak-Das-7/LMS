import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { Chapter } from "@/models/Chapter";
import { Enrollment } from "@/models/Enrollment";
import { requireRole } from "@/lib/auth/rbac";
import {
  ENROLLMENT_STATUS,
  REVISION_CONFIDENCE,
  ROLES,
} from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

const confidenceSchema = z.object({
  status: z
    .enum([
      REVISION_CONFIDENCE.NEEDS_REVISION,
      REVISION_CONFIDENCE.PRACTICED,
      REVISION_CONFIDENCE.MASTERED,
    ])
    .nullable(),
});

export async function POST(request: Request, context: RouteContext) {
  try {
    const user = await requireRole([ROLES.STUDENT]);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid chapter ID", 400);

    const rawBody = await request.json().catch(() => null);
    const parsed = confidenceSchema.safeParse(rawBody);
    if (!parsed.success) {
      return fail(
        "Invalid revision confidence status",
        400,
        parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        }))
      );
    }

    await connectDB();
    const chapter = await Chapter.findOne({
      _id: id,
      organizationId: user.organizationId,
      isPublished: true,
    }).lean();
    if (!chapter) return fail("Chapter not found", 404);

    const enrollmentFilter = {
      organizationId: user.organizationId,
      studentId: user.id,
      classId: chapter.classId,
      status: ENROLLMENT_STATUS.ACTIVE,
    };

    const existing = await Enrollment.findOne(enrollmentFilter).select("_id").lean();
    if (!existing) {
      return fail("You are not enrolled in this class", 403);
    }

    await Enrollment.updateOne(enrollmentFilter, {
      $pull: { chapterConfidence: { chapterId: chapter._id } },
    });

    const nextStatus = parsed.data.status;
    if (nextStatus !== null) {
      await Enrollment.updateOne(enrollmentFilter, {
        $push: {
          chapterConfidence: {
            chapterId: chapter._id,
            status: nextStatus,
            updatedAt: new Date(),
          },
        },
      });
    }

    return ok(
      { chapterId: id, status: nextStatus },
      nextStatus
        ? "Chapter revision confidence updated"
        : "Chapter revision confidence cleared"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
