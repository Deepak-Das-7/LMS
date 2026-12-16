import { connectDB } from "@/lib/db/connect";
import { Note } from "@/models/Note";
import { Chapter } from "@/models/Chapter";
import { Enrollment } from "@/models/Enrollment";
import { Notification } from "@/models/Notification";
import { getEnrolledClassIds, requireAuth, requireRole } from "@/lib/auth/rbac";
import { noteSchema } from "@/lib/validations/content";
import {
  ENROLLMENT_STATUS,
  NOTE_TYPES,
  NOTIFICATION_TYPES,
  ROLES,
  STAFF_ROLES,
} from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { buildPaginationMeta, parsePagination } from "@/lib/utils/pagination";
import { escapeRegex, isValidObjectId, sanitizeRichHtml } from "@/lib/utils/sanitize";
import { dispatchOrganizationWebhook } from "@/lib/webhooks/dispatcher";

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    const { searchParams } = new URL(request.url);
    const { page, limit, skip } = parsePagination(searchParams);

    const search = searchParams.get("search")?.trim() || "";
    const classId = searchParams.get("classId")?.trim() || "";
    const subjectId = searchParams.get("subjectId")?.trim() || "";
    const chapterId = searchParams.get("chapterId")?.trim() || "";
    const type = searchParams.get("type")?.trim() || "";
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
    if (type === NOTE_TYPES.PDF || type === NOTE_TYPES.HTML) {
      filter.type = type;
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
        .select("completedNotes")
        .lean();
      completedSet = new Set(
        enrollments.flatMap((e) =>
          (e.completedNotes || []).map((id) => id.toString())
        )
      );
    } else if (publishedParam === "true" || publishedParam === "false") {
      filter.isPublished = publishedParam === "true";
    }

    const [items, total] = await Promise.all([
      Note.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("classId", "name")
        .populate("subjectId", "name")
        .populate("chapterId", "title")
        .lean(),
      Note.countDocuments(filter),
    ]);

    const data = items.map((n) => ({
      ...n,
      _id: n._id.toString(),
      isCompleted: completedSet.has(n._id.toString()),
    }));

    return ok(
      data,
      "Notes fetched successfully",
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
    const parsed = noteSchema.parse(body);

    if (!isValidObjectId(parsed.chapterId)) {
      return fail("Invalid chapter ID", 400);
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

    const doc = await Note.create({
      organizationId: user.organizationId,
      title: parsed.title,
      description: parsed.description,
      type: parsed.type,
      htmlContent:
        parsed.type === NOTE_TYPES.HTML && parsed.htmlContent
          ? sanitizeRichHtml(parsed.htmlContent)
          : undefined,
      fileKey: parsed.type === NOTE_TYPES.PDF ? parsed.fileKey : undefined,
      fileName: parsed.type === NOTE_TYPES.PDF ? parsed.fileName : undefined,
      fileSize: parsed.type === NOTE_TYPES.PDF ? parsed.fileSize : undefined,
      mimeType: parsed.type === NOTE_TYPES.PDF ? parsed.mimeType : undefined,
      thumbnail: parsed.thumbnail || undefined,
      classId: chapter.classId,
      subjectId: chapter.subjectId,
      chapterId: chapter._id,
      isPublished: parsed.isPublished,
      allowDownload: parsed.allowDownload,
      createdBy: user.id,
    });

    if (doc.isPublished) {
      await Notification.create({
        organizationId: user.organizationId,
        classId: chapter.classId,
        type: NOTIFICATION_TYPES.NOTE,
        title: `New Note: ${doc.title}`,
        message: `New study note uploaded in ${chapter.title}.`,
        link: `/student/notes/${doc._id.toString()}`,
        createdBy: user.id,
      });

      void dispatchOrganizationWebhook(user.organizationId, "note.published", {
        noteId: doc._id.toString(),
        title: doc.title,
        type: doc.type,
        classId: chapter.classId.toString(),
        subjectId: chapter.subjectId.toString(),
        chapterId: chapter._id.toString(),
      }).catch(() => {});
    }

    return created(doc, "Note created successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
