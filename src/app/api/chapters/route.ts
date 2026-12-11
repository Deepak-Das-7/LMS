import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { Chapter } from "@/models/Chapter";
import { Subject } from "@/models/Subject";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { getEnrolledClassIds, requireAuth, requireRole } from "@/lib/auth/rbac";
import { chapterSchema } from "@/lib/validations/academic";
import { ROLES, STAFF_ROLES } from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { buildPaginationMeta, parsePagination } from "@/lib/utils/pagination";
import { escapeRegex, isValidObjectId } from "@/lib/utils/sanitize";

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    const { searchParams } = new URL(request.url);
    const { page, limit, skip } = parsePagination(searchParams, 12, 1500);

    const search = searchParams.get("search")?.trim() || "";
    const classId = searchParams.get("classId")?.trim() || "";
    const subjectId = searchParams.get("subjectId")?.trim() || "";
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
      Chapter.find(filter)
        .sort({ order: 1, createdAt: 1 })
        .skip(skip)
        .limit(limit)
        .populate("classId", "name")
        .populate("subjectId", "name")
        .lean(),
      Chapter.countDocuments(filter),
    ]);

    const chapterIds = items.map((c) => c._id);
    const contentFilter = {
      organizationId: new mongoose.Types.ObjectId(user.organizationId),
      ...(user.role === ROLES.STUDENT ? { isPublished: true } : {}),
    };

    const [noteCounts, videoCounts] = await Promise.all([
      Note.aggregate<{ _id: string; count: number }>([
        { $match: { chapterId: { $in: chapterIds }, ...contentFilter } },
        { $group: { _id: "$chapterId", count: { $sum: 1 } } },
      ]),
      Video.aggregate<{ _id: string; count: number }>([
        { $match: { chapterId: { $in: chapterIds }, ...contentFilter } },
        { $group: { _id: "$chapterId", count: { $sum: 1 } } },
      ]),
    ]);

    const nMap = new Map(noteCounts.map((x) => [x._id.toString(), x.count]));
    const vMap = new Map(videoCounts.map((x) => [x._id.toString(), x.count]));

    const data = items.map((c) => ({
      ...c,
      _id: c._id.toString(),
      noteCount: nMap.get(c._id.toString()) ?? 0,
      videoCount: vMap.get(c._id.toString()) ?? 0,
    }));

    return ok(
      data,
      "Chapters fetched successfully",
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
    const parsed = chapterSchema.parse(body);

    if (!isValidObjectId(parsed.subjectId)) {
      return fail("Invalid subject ID", 400);
    }

    await connectDB();

    const subject = await Subject.findOne({
      _id: parsed.subjectId,
      organizationId: user.organizationId,
    })
      .select("_id classId")
      .lean();
    if (!subject) {
      return fail("Parent subject not found", 404);
    }

    let order = parsed.order;
    if (!order || order <= 0) {
      const count = await Chapter.countDocuments({
        subjectId: parsed.subjectId,
        organizationId: user.organizationId,
      });
      order = count + 1;
    }

    const doc = await Chapter.create({
      organizationId: user.organizationId,
      title: parsed.title,
      description: parsed.description,
      order,
      classId: subject.classId,
      subjectId: subject._id,
      isPublished: parsed.isPublished,
      createdBy: user.id,
    });

    return created(doc, "Chapter created successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
