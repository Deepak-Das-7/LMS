import { connectDB } from "@/lib/db/connect";
import { Chapter } from "@/models/Chapter";
import { requireRole } from "@/lib/auth/rbac";
import { chapterReorderSchema } from "@/lib/validations/academic";
import { STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function PATCH(request: Request) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = chapterReorderSchema.parse(body);

    if (!isValidObjectId(parsed.subjectId)) {
      return fail("Invalid subject ID", 400);
    }
    for (const id of parsed.orderedChapterIds) {
      if (!isValidObjectId(id)) {
        return fail("Invalid chapter ID in list", 400);
      }
    }

    await connectDB();

    const ops = parsed.orderedChapterIds.map((chapterId, index) => ({
      updateOne: {
        filter: {
          _id: chapterId,
          subjectId: parsed.subjectId,
          organizationId: user.organizationId,
        },
        update: { $set: { order: index + 1 } },
      },
    }));

    await Chapter.bulkWrite(ops);

    return ok(
      { orderedChapterIds: parsed.orderedChapterIds },
      "Chapters reordered successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
