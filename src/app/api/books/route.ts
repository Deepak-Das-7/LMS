import { connectDB } from "@/lib/db/connect";
import { Book } from "@/models/Book";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Notification } from "@/models/Notification";
import { getEnrolledClassIds, requireAuth, requireRole } from "@/lib/auth/rbac";
import { bookSchema } from "@/lib/validations/content";
import { NOTIFICATION_TYPES, ROLES, STAFF_ROLES } from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { buildPaginationMeta, parsePagination } from "@/lib/utils/pagination";
import { escapeRegex, isValidObjectId } from "@/lib/utils/sanitize";

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    const { searchParams } = new URL(request.url);
    const { page, limit, skip } = parsePagination(searchParams);

    const search = searchParams.get("search")?.trim() || "";
    const classId = searchParams.get("classId")?.trim() || "";
    const subjectId = searchParams.get("subjectId")?.trim() || "";
    const language = searchParams.get("language")?.trim() || "";
    const publishedParam = searchParams.get("isPublished")?.trim() || "";

    await connectDB();

    const filter: Record<string, unknown> = {
      organizationId: user.organizationId,
    };
    if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ title: rx }, { author: rx }, { description: rx }];
    }
    if (classId) {
      if (!isValidObjectId(classId)) return fail("Invalid class ID", 400);
      filter.classId = classId;
    }
    if (subjectId) {
      if (!isValidObjectId(subjectId)) return fail("Invalid subject ID", 400);
      filter.subjectId = subjectId;
    }
    if (language) {
      filter.language = new RegExp(`^${escapeRegex(language)}$`, "i");
    }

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
    } else if (publishedParam === "true" || publishedParam === "false") {
      filter.isPublished = publishedParam === "true";
    }

    const [items, total] = await Promise.all([
      Book.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("classId", "name")
        .populate("subjectId", "name")
        .lean(),
      Book.countDocuments(filter),
    ]);

    return ok(
      items,
      "Books fetched successfully",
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
    const parsed = bookSchema.parse(body);

    if (!isValidObjectId(parsed.classId)) {
      return fail("Invalid class ID", 400);
    }
    if (parsed.subjectId && !isValidObjectId(parsed.subjectId)) {
      return fail("Invalid subject ID", 400);
    }

    await connectDB();

    const cls = await ClassModel.findOne({
      _id: parsed.classId,
      organizationId: user.organizationId,
    })
      .select("_id name")
      .lean();
    if (!cls) return fail("Parent class not found", 404);

    if (parsed.subjectId) {
      const sub = await Subject.findOne({
        _id: parsed.subjectId,
        organizationId: user.organizationId,
      })
        .select("_id")
        .lean();
      if (!sub) return fail("Subject not found", 404);
    }

    const doc = await Book.create({
      organizationId: user.organizationId,
      title: parsed.title,
      author: parsed.author,
      publisher: parsed.publisher || undefined,
      language: parsed.language,
      description: parsed.description,
      coverImage: parsed.coverImage || undefined,
      fileKey: parsed.fileKey,
      fileName: parsed.fileName,
      fileSize: parsed.fileSize,
      mimeType: parsed.mimeType,
      classId: parsed.classId,
      subjectId: parsed.subjectId || undefined,
      allowDownload: parsed.isRestricted ? false : parsed.allowDownload,
      isRestricted: parsed.isRestricted,
      isPublished: parsed.isPublished,
      createdBy: user.id,
    });

    if (doc.isPublished) {
      await Notification.create({
        organizationId: user.organizationId,
        classId: parsed.classId,
        type: NOTIFICATION_TYPES.BOOK,
        title: `New Book Available: ${doc.title}`,
        message: `By ${doc.author} added to ${cls.name}.`,
        link: `/student/books`,
        createdBy: user.id,
      });
    }

    return created(doc, "Book created successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
