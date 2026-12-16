import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { Enrollment } from "@/models/Enrollment";
import { requireRole } from "@/lib/auth/rbac";
import {
  ENROLLMENT_STATUS,
  ROLES,
  STAFF_ROLES,
  USER_STATUS,
  type EnrollmentStatus,
} from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { buildPaginationMeta, parsePagination } from "@/lib/utils/pagination";
import { escapeRegex, isValidObjectId } from "@/lib/utils/sanitize";

export async function GET(request: Request) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { searchParams } = new URL(request.url);
    const { page, limit, skip } = parsePagination(searchParams);

    const search = searchParams.get("search")?.trim() || "";
    const status = searchParams.get("status")?.trim() || "";
    const classId = searchParams.get("classId")?.trim() || "";
    const enrollmentStatus = searchParams.get("enrollmentStatus")?.trim() || "";

    await connectDB();

    const filter: Record<string, unknown> = {
      organizationId: user.organizationId,
      role: ROLES.STUDENT,
    };

    if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ name: rx }, { email: rx }, { enrollmentNumber: rx }];
    }
    if (
      status &&
      (status === USER_STATUS.ACTIVE || status === USER_STATUS.INACTIVE)
    ) {
      filter.status = status;
    }

    if (classId) {
      if (!isValidObjectId(classId)) {
        return fail("Invalid class ID filter", 400);
      }
      const enrQuery: Record<string, unknown> = {
        organizationId: user.organizationId,
        classId,
      };
      if (
        enrollmentStatus &&
        enrollmentStatus !== "UNENROLLED" &&
        Object.values(ENROLLMENT_STATUS).includes(
          enrollmentStatus as (typeof ENROLLMENT_STATUS)[keyof typeof ENROLLMENT_STATUS]
        )
      ) {
        enrQuery.status = enrollmentStatus;
      }
      const enrollmentsForClass = await Enrollment.find(enrQuery)
        .select("studentId")
        .lean();
      filter._id = { $in: enrollmentsForClass.map((e) => e.studentId) };
    } else if (enrollmentStatus === "UNENROLLED") {
      const enrolledStudentIds = await Enrollment.distinct("studentId", {
        organizationId: user.organizationId,
      });
      filter._id = { $nin: enrolledStudentIds };
    } else if (
      enrollmentStatus &&
      Object.values(ENROLLMENT_STATUS).includes(
        enrollmentStatus as EnrollmentStatus
      )
    ) {
      const matchingStudentIds = await Enrollment.distinct("studentId", {
        organizationId: user.organizationId,
        status: enrollmentStatus as EnrollmentStatus,
      });
      filter._id = { $in: matchingStudentIds };
    }

    const [students, total] = await Promise.all([
      User.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select("-passwordHash")
        .lean(),
      User.countDocuments(filter),
    ]);

    const studentIds = students.map((s) => s._id);
    const enrollments = await Enrollment.find({
      organizationId: user.organizationId,
      studentId: { $in: studentIds },
    })
      .populate("classId", "name status")
      .lean();

    const enrMap = new Map<
      string,
      Array<{
        enrollmentId: string;
        classId: string;
        className: string;
        status: string;
      }>
    >();

    for (const enr of enrollments) {
      const sid = enr.studentId.toString();
      const cls = enr.classId as unknown as {
        _id?: { toString(): string };
        name?: string;
      } | null;
      if (!cls?._id) continue;
      const list = enrMap.get(sid) ?? [];
      list.push({
        enrollmentId: enr._id.toString(),
        classId: cls._id.toString(),
        className: cls.name || "Class",
        status: enr.status,
      });
      enrMap.set(sid, list);
    }

    const data = students.map((s) => ({
      ...s,
      _id: s._id.toString(),
      enrollments: enrMap.get(s._id.toString()) ?? [],
    }));

    return ok(
      data,
      "Students fetched successfully",
      200,
      buildPaginationMeta(page, limit, total)
    );
  } catch (error) {
    return handleApiError(error);
  }
}
