import { connectDB } from "@/lib/db/connect";
import { Video } from "@/models/Video";
import { Chapter } from "@/models/Chapter";
import { Enrollment } from "@/models/Enrollment";
import { Notification } from "@/models/Notification";
import { getEnrolledClassIds, requireAuth, requireRole } from "@/lib/auth/rbac";
import { videoSchema } from "@/lib/validations/content";
import {
  ENROLLMENT_STATUS,
  NOTIFICATION_TYPES,
  ROLES,
  STAFF_ROLES,
} from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { buildPaginationMeta, parsePagination } from "@/lib/utils/pagination";
import { escapeRegex, isValidObjectId } from "@/lib/utils/sanitize";
import {
  extractYouTubeVideoId,
  getYouTubeThumbnailUrl,
} from "@/lib/utils/youtube";

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    const { searchParams } = new URL(request.url);
    const { page, limit, skip } = parsePagination(searchParams);

    const search = searchParams.get("search")?.trim() || "";
    const classId = searchParams.get("classId")?.trim() || "";
    const subjectId = searchParams.get("subjectId")?.trim() || "";
    const chapterId = searchParams.get("chapterId")?.trim() || "";
    const publishedParam = searchParams.get("isPublished")?.trim() || "";

    await connectDB();

    const filter: Record<string, unknown> = {
      organizationId: user.organizationId,
    };
    if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ title: rx }, { description: rx }];
    }
    if (classId) {
      if (!isValidObjectId(classId)) return fail("Invalid class ID", 400);
      filter.classId = classId;
    }
    if (subjectId) {
      if (!isValidObjectId(subjectId)) return fail("Invalid subject ID", 400);
      filter.subjectId = subjectId;
    }
    if (chapterId) {
      if (!isValidObjectId(chapterId)) return fail("Invalid chapter ID", 400);
      filter.chapterId = chapterId;
    }

    let completedSet = new Set<string>();
    if (user.role === ROLES.STUDENT) {
      const enrolledIds = await getEnrolledClassIds(user.id, user.organizationId);
      if (classId) {
        if (!enrolledIds.some((e) => e.toString() === classId)) {
          return fail("You are not enrolled in this class", 403);
        }
      } else {
        filter.classId = { $in: enrolledIds };
      }
      filter.isPublished = true;

      const enrollments = await Enrollment.find({
        organizationId: user.organizationId,
        studentId: user.id,
        status: ENROLLMENT_STATUS.ACTIVE,
      })
        .select("completedVideos")
        .lean();
      completedSet = new Set(
        enrollments.flatMap((e) =>
          (e.completedVideos || []).map((id) => id.toString())
        )
      );
    } else if (publishedParam === "true" || publishedParam === "false") {
      filter.isPublished = publishedParam === "true";
    }

    const [items, total] = await Promise.all([
      Video.find(filter)
        .sort({ sequence: 1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("classId", "name")
        .populate("subjectId", "name")
        .populate("chapterId", "title")
        .lean(),
      Video.countDocuments(filter),
    ]);

    const data = items.map((v) => ({
      ...v,
      _id: v._id.toString(),
      isCompleted: completedSet.has(v._id.toString()),
    }));

    return ok(
      data,
      "Videos fetched successfully",
      200,
      buildPaginationMeta(page, limit, total)
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = videoSchema.parse(body);

    if (!isValidObjectId(parsed.chapterId)) {
      return fail("Invalid chapter ID", 400);
    }

    const youtubeVideoId = extractYouTubeVideoId(parsed.youtubeUrl);
    if (!youtubeVideoId) {
      return fail("Invalid YouTube URL", 400);
    }

    await connectDB();

    const chapter = await Chapter.findOne({
      _id: parsed.chapterId,
      organizationId: user.organizationId,
    })
      .select("_id classId subjectId title")
      .lean();
    if (!chapter) {
      return fail("Parent chapter not found", 404);
    }

    const doc = await Video.create({
      organizationId: user.organizationId,
      title: parsed.title,
      description: parsed.description,
      youtubeUrl: parsed.youtubeUrl,
      youtubeVideoId,
      thumbnail:
        parsed.thumbnail || getYouTubeThumbnailUrl(youtubeVideoId),
      sequence: parsed.sequence,
      duration: parsed.duration || undefined,
      classId: chapter.classId,
      subjectId: chapter.subjectId,
      chapterId: chapter._id,
      isPublished: parsed.isPublished,
      createdBy: user.id,
    });

    if (doc.isPublished) {
      await Notification.create({
        organizationId: user.organizationId,
        classId: chapter.classId,
        type: NOTIFICATION_TYPES.VIDEO,
        title: `New Video Lecture: ${doc.title}`,
        message: `New video lecture added to ${chapter.title}.`,
        link: `/student/videos?videoId=${doc._id.toString()}`,
        createdBy: user.id,
      });
    }

    return created(doc, "Video lecture created successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
