import { connectDB } from "@/lib/db/connect";
import { Video } from "@/models/Video";
import { Enrollment } from "@/models/Enrollment";
import { requireRole } from "@/lib/auth/rbac";
import { ENROLLMENT_STATUS, ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(request: Request, context: RouteContext) {
  try {
    const user = await requireRole([ROLES.STUDENT]);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid video ID", 400);

    const body = await request.json().catch(() => ({}));
    const completed = body?.completed !== false;

    await connectDB();
    const video = await Video.findOne({
      _id: id,
      organizationId: user.organizationId,
      isPublished: true,
    }).lean();
    if (!video) return fail("Video not found", 404);

    const update = completed
      ? { $addToSet: { completedVideos: video._id } }
      : { $pull: { completedVideos: video._id } };

    const enrollment = await Enrollment.findOneAndUpdate(
      {
        organizationId: user.organizationId,
        studentId: user.id,
        classId: video.classId,
        status: ENROLLMENT_STATUS.ACTIVE,
      },
      update,
      { returnDocument: "after" }
    ).lean();

    if (!enrollment) {
      return fail("You are not enrolled in this class", 403);
    }

    return ok(
      { videoId: id, completed },
      completed
        ? "Lecture marked as completed"
        : "Lecture marked as incomplete"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
