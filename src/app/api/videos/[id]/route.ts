import { connectDB } from "@/lib/db/connect";
import { Video } from "@/models/Video";
import { Chapter } from "@/models/Chapter";
import { Notification } from "@/models/Notification";
import { requireAuth, requireClassAccess, requireRole } from "@/lib/auth/rbac";
import { videoUpdateSchema } from "@/lib/validations/content";
import { NOTIFICATION_TYPES, ROLES, STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";
import {
  extractYouTubeVideoId,
  getYouTubeThumbnailUrl,
} from "@/lib/utils/youtube";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid video ID", 400);

    await connectDB();
    const video = await Video.findOne({
      _id: id,
      organizationId: user.organizationId,
    })
      .populate("classId", "name")
      .populate("subjectId", "name")
      .populate("chapterId", "title")
      .lean();
    if (!video) return fail("Video not found", 404);

    const cid =
      typeof video.classId === "object" && "_id" in video.classId
        ? video.classId._id.toString()
        : String(video.classId);
    await requireClassAccess(user, cid);

    if (user.role === ROLES.STUDENT && !video.isPublished) {
      return fail("This video is not published", 403);
    }

    return ok(video, "Video fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid video ID", 400);

    const body = await request.json();
    const parsed = videoUpdateSchema.parse(body);

    await connectDB();
    const existing = await Video.findOne({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!existing) return fail("Video not found", 404);

    const updateData: Record<string, unknown> = { ...parsed };

    if (parsed.youtubeUrl) {
      const ytId = extractYouTubeVideoId(parsed.youtubeUrl);
      if (!ytId) return fail("Invalid YouTube URL", 400);
      updateData.youtubeVideoId = ytId;
      if (!parsed.thumbnail) {
        updateData.thumbnail = getYouTubeThumbnailUrl(ytId);
      }
    }

    if (parsed.chapterId) {
      if (!isValidObjectId(parsed.chapterId)) return fail("Invalid chapter ID", 400);
      const chapter = await Chapter.findOne({
        _id: parsed.chapterId,
        organizationId: user.organizationId,
      })
        .select("_id classId subjectId")
        .lean();
      if (!chapter) return fail("Target chapter not found", 404);
      updateData.classId = chapter.classId;
      updateData.subjectId = chapter.subjectId;
    }

    const updated = await Video.findOneAndUpdate(
      { _id: id, organizationId: user.organizationId },
      updateData,
      {
        returnDocument: "after",
        runValidators: true,
      }
    )
      .populate("classId", "name")
      .populate("subjectId", "name")
      .populate("chapterId", "title")
      .lean();

    if (!existing.isPublished && updated?.isPublished) {
      await Notification.create({
        organizationId: user.organizationId,
        classId: updated.classId,
        type: NOTIFICATION_TYPES.VIDEO,
        title: `New Video Published: ${updated.title}`,
        message: "A new video lecture is ready to watch.",
        link: `/student/videos?videoId=${updated._id.toString()}`,
        createdBy: user.id,
      });
    }

    return ok(updated, "Video updated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid video ID", 400);

    await connectDB();
    const deleted = await Video.findOneAndDelete({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!deleted) return fail("Video not found", 404);

    return ok({ id }, "Video deleted successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
