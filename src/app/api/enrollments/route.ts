import { connectDB } from "@/lib/db/connect";
import { Enrollment } from "@/models/Enrollment";
import { User } from "@/models/User";
import { ClassModel } from "@/models/Class";
import { Notification } from "@/models/Notification";
import { requireAuth, requireRole } from "@/lib/auth/rbac";
import { enrollmentSchema } from "@/lib/validations/academic";
import { NOTIFICATION_TYPES, ROLES, STAFF_ROLES } from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    const { searchParams } = new URL(request.url);
    const studentIdParam = searchParams.get("studentId");
    const classIdParam = searchParams.get("classId");

    await connectDB();

    const filter: Record<string, unknown> = {
      organizationId: user.organizationId,
    };
    if (user.role === ROLES.STUDENT) {
      filter.studentId = user.id;
    } else {
      if (studentIdParam) {
        if (!isValidObjectId(studentIdParam)) return fail("Invalid studentId", 400);
        filter.studentId = studentIdParam;
      }
      if (classIdParam) {
        if (!isValidObjectId(classIdParam)) return fail("Invalid classId", 400);
        filter.classId = classIdParam;
      }
    }

    const items = await Enrollment.find(filter)
      .populate("studentId", "name email enrollmentNumber status")
      .populate("classId", "name status")
      .sort({ createdAt: -1 })
      .lean();

    return ok(items, "Enrollments fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const teacher = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = enrollmentSchema.parse(body);

    if (!isValidObjectId(parsed.studentId) || !isValidObjectId(parsed.classId)) {
      return fail("Invalid student or class ID", 400);
    }

    await connectDB();

    const [student, cls] = await Promise.all([
      User.findOne({
        _id: parsed.studentId,
        organizationId: teacher.organizationId,
        role: ROLES.STUDENT,
      })
        .select("_id name")
        .lean(),
      ClassModel.findOne({
        _id: parsed.classId,
        organizationId: teacher.organizationId,
      })
        .select("_id name")
        .lean(),
    ]);

    if (!student) return fail("Student not found in your organization", 404);
    if (!cls) return fail("Class not found in your organization", 404);

    const existing = await Enrollment.findOne({
      organizationId: teacher.organizationId,
      studentId: parsed.studentId,
      classId: parsed.classId,
    }).lean();

    if (existing) {
      return fail("Student is already enrolled in this class", 409);
    }

    const enrollment = await Enrollment.create({
      organizationId: teacher.organizationId,
      studentId: parsed.studentId,
      classId: parsed.classId,
      status: parsed.status,
      enrolledBy: teacher.id,
    });

    await Notification.create({
      organizationId: teacher.organizationId,
      recipientId: parsed.studentId,
      classId: parsed.classId,
      type: NOTIFICATION_TYPES.SYSTEM,
      title: `Enrolled in ${cls.name}`,
      message: `You have been assigned to ${cls.name}. Access your subjects and materials now.`,
      link: `/student/classes/${cls._id.toString()}`,
      createdBy: teacher.id,
    });

    return created(enrollment, "Student enrolled in class successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
