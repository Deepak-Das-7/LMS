import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Enrollment } from "@/models/Enrollment";
import {
  getActiveSessionUser,
  getEnrolledClassIds,
  requireRole,
} from "@/lib/auth/rbac";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { classSchema } from "@/lib/validations/academic";
import {
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  ROLES,
  STAFF_ROLES,
} from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { buildPaginationMeta, parsePagination } from "@/lib/utils/pagination";
import { escapeRegex } from "@/lib/utils/sanitize";
import { slugify } from "@/lib/utils/slug";

export async function GET(request: Request) {
  try {
    await connectDB();
    const user = await getActiveSessionUser();
    const { searchParams } = new URL(request.url);
    const { page, limit, skip } = parsePagination(searchParams);

    const search = searchParams.get("search")?.trim() || "";
    const status = searchParams.get("status")?.trim() || "";
    const enrolledOnly = searchParams.get("enrolledOnly") === "true";
    const requestedOrgSlug = searchParams.get("orgSlug")?.trim().toLowerCase();

    let organizationId = user?.organizationId;
    if (!user) {
      const publicOrg = await resolvePublicOrganization({
        orgSlug: requestedOrgSlug,
        request,
      });
      organizationId = publicOrg?.id;
    }

    if (!organizationId) {
      return ok([], "Classes fetched successfully", 200, buildPaginationMeta(page, limit, 0));
    }

    const filter: Record<string, unknown> = { organizationId };

    if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ name: rx }, { description: rx }];
    }

    if (!user || user.role === ROLES.STUDENT) {
      filter.status = ENTITY_STATUS.ACTIVE;
      if (user?.role === ROLES.STUDENT && enrolledOnly) {
        const classIds = await getEnrolledClassIds(user.id, organizationId);
        filter._id = { $in: classIds };
      }
    } else if (status) {
      filter.status = status;
    }

    const [items, total] = await Promise.all([
      ClassModel.find(filter)
        .sort({ order: 1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ClassModel.countDocuments(filter),
    ]);

    const classIds = items.map((c) => c._id);
    const [subjectCounts, enrollmentCounts] = await Promise.all([
      Subject.aggregate<{ _id: string; count: number }>([
        { $match: { classId: { $in: classIds } } },
        { $group: { _id: "$classId", count: { $sum: 1 } } },
      ]),
      Enrollment.aggregate<{ _id: string; count: number }>([
        { $match: { classId: { $in: classIds }, status: ENROLLMENT_STATUS.ACTIVE } },
        { $group: { _id: "$classId", count: { $sum: 1 } } },
      ]),
    ]);

    const subMap = new Map(subjectCounts.map((x) => [x._id.toString(), x.count]));
    const enrMap = new Map(enrollmentCounts.map((x) => [x._id.toString(), x.count]));

    const data = items.map((c) => ({
      ...c,
      _id: c._id.toString(),
      createdBy: c.createdBy.toString(),
      subjectCount: subMap.get(c._id.toString()) ?? 0,
      studentCount: enrMap.get(c._id.toString()) ?? 0,
    }));

    return ok(
      data,
      "Classes fetched successfully",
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
    const parsed = classSchema.parse(body);

    await connectDB();

    const baseSlug = slugify(parsed.name) || `class-${Date.now()}`;
    let slug = baseSlug;
    let suffix = 1;
    while (
      await ClassModel.exists({ organizationId: user.organizationId, slug })
    ) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const existingOrder = parsed.order ?? 0;

    const doc = await ClassModel.create({
      organizationId: user.organizationId,
      name: parsed.name,
      slug,
      description: parsed.description,
      thumbnail: parsed.thumbnail || undefined,
      status: parsed.status,
      order: existingOrder,
      aiTutorEnabled: parsed.aiTutorEnabled ?? true,
      createdBy: user.id,
    });

    if (!doc) {
      return fail("Failed to create class", 500);
    }

    return created(doc, "Class created successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
