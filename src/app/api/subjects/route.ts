import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { getEnrolledClassIds, requireAuth, requireRole } from "@/lib/auth/rbac";
import { subjectSchema } from "@/lib/validations/academic";
import { ENTITY_STATUS, ROLES, STAFF_ROLES } from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { buildPaginationMeta, parsePagination } from "@/lib/utils/pagination";
import { escapeRegex, isValidObjectId } from "@/lib/utils/sanitize";
import { slugify } from "@/lib/utils/slug";

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    const { searchParams } = new URL(request.url);
    const { page, limit, skip } = parsePagination(searchParams, 12, 500);

    const search = searchParams.get("search")?.trim() || "";
    const classId = searchParams.get("classId")?.trim() || "";
    const status = searchParams.get("status")?.trim() || "";

    await connectDB();

    const filter: Record<string, unknown> = {
      organizationId: user.organizationId,
    };

    if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ name: rx }, { description: rx }];
    }

    if (classId) {
      if (!isValidObjectId(classId)) {
        return fail("Invalid class ID filter", 400);
      }
      filter.classId = classId;
    }

    if (user.role === ROLES.STUDENT) {
      const enrolledIds = await getEnrolledClassIds(user.id, user.organizationId);
      if (classId) {
        const isEnrolled = enrolledIds.some((eid) => eid.toString() === classId);
        if (!isEnrolled) {
          return fail("You are not enrolled in this class", 403);
        }
      } else {
        filter.classId = { $in: enrolledIds };
      }
      filter.status = ENTITY_STATUS.ACTIVE;
    } else if (status) {
      filter.status = status;
    }

    const [items, total] = await Promise.all([
      Subject.find(filter)
        .sort({ order: 1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("classId", "name status")
        .lean(),
      Subject.countDocuments(filter),
    ]);

    const subjectIds = items.map((s) => s._id);
    const chapterCounts = await Chapter.aggregate<{ _id: string; count: number }>([
      {
        $match: {
          organizationId: new mongoose.Types.ObjectId(user.organizationId),
          subjectId: { $in: subjectIds },
          ...(user.role === ROLES.STUDENT ? { isPublished: true } : {}),
        },
      },
      { $group: { _id: "$subjectId", count: { $sum: 1 } } },
    ]);
    const chMap = new Map(chapterCounts.map((c) => [c._id.toString(), c.count]));

    const data = items.map((s) => ({
      ...s,
      _id: s._id.toString(),
      chapterCount: chMap.get(s._id.toString()) ?? 0,
    }));

    return ok(
      data,
      "Subjects fetched successfully",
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
    const parsed = subjectSchema.parse(body);

    if (!isValidObjectId(parsed.classId)) {
      return fail("Invalid class ID", 400);
    }

    await connectDB();

    const cls = await ClassModel.findOne({
      _id: parsed.classId,
      organizationId: user.organizationId,
    })
      .select("_id")
      .lean();
    if (!cls) {
      return fail("Parent class not found", 404);
    }

    const baseSlug = slugify(parsed.name) || `subject-${Date.now()}`;
    let slug = baseSlug;
    let suffix = 1;
    while (
      await Subject.exists({
        organizationId: user.organizationId,
        classId: parsed.classId,
        slug,
      })
    ) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const doc = await Subject.create({
      organizationId: user.organizationId,
      name: parsed.name,
      slug,
      description: parsed.description,
      thumbnail: parsed.thumbnail || undefined,
      classId: parsed.classId,
      status: parsed.status,
      order: parsed.order,
      createdBy: user.id,
    });

    return created(doc, "Subject created successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
