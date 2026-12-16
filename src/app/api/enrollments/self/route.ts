import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { Enrollment } from "@/models/Enrollment";
import { Notification } from "@/models/Notification";
import { Organization } from "@/models/Organization";
import { User } from "@/models/User";
import {
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  NOTIFICATION_TYPES,
  ORG_STATUSES,
  ROLES,
  USER_STATUS,
} from "@/constants/roles";
import { requireRole } from "@/lib/auth/rbac";
import { created, fail, handleApiError } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

const selfEnrollSchema = z.object({
  classId: z.string().min(1, "Class ID is required"),
});

export async function POST(request: Request) {
  try {
    const student = await requireRole([ROLES.STUDENT]);
    const body = await request.json();
    const parsed = selfEnrollSchema.parse(body);

    if (!isValidObjectId(parsed.classId)) {
      return fail("Invalid class ID", 400);
    }

    await connectDB();

    const [org, cls, existing] = await Promise.all([
      Organization.findById(student.organizationId).lean(),
      ClassModel.findOne({
        _id: parsed.classId,
        organizationId: student.organizationId,
        status: ENTITY_STATUS.ACTIVE,
      }).lean(),
      Enrollment.findOne({
        organizationId: student.organizationId,
        studentId: student.id,
        classId: parsed.classId,
      }).lean(),
    ]);

    if (!org || org.status !== ORG_STATUSES.ACTIVE) {
      return fail("Organization is not active", 403);
    }
    if (!org.settings?.allowSelfRegistration) {
      return fail(
        "Self-enrollment is disabled for this organization. Ask a teacher to enroll you.",
        403
      );
    }
    if (!cls) {
      return fail("Active class not found in your organization", 404);
    }

    if (existing) {
      if (existing.status === ENROLLMENT_STATUS.ACTIVE) {
        return fail("You are already enrolled in this class", 409);
      }
      if (existing.status === ENROLLMENT_STATUS.SUSPENDED) {
        return fail("Your enrollment request is awaiting teacher approval", 409);
      }
    }

    const status =
      org.settings?.defaultEnrollmentStatus === ENROLLMENT_STATUS.SUSPENDED
        ? ENROLLMENT_STATUS.SUSPENDED
        : ENROLLMENT_STATUS.ACTIVE;

    const enrollment = existing
      ? await Enrollment.findByIdAndUpdate(
          existing._id,
          { status, enrolledAt: new Date() },
          { returnDocument: "after" }
        )
      : await Enrollment.create({
          organizationId: student.organizationId,
          studentId: student.id,
          classId: parsed.classId,
          status,
        });

    if (status === ENROLLMENT_STATUS.ACTIVE) {
      await Notification.create({
        organizationId: student.organizationId,
        recipientId: student.id,
        classId: parsed.classId,
        type: NOTIFICATION_TYPES.SYSTEM,
        title: `Joined ${cls.name}`,
        message: `You are now enrolled in ${cls.name}. Start studying your subjects right away.`,
        link: `/student/classes/${cls._id.toString()}`,
      });
    } else {
      const staffUsers = await User.find({
        organizationId: student.organizationId,
        role: { $in: [ROLES.ADMIN, ROLES.TEACHER] },
        status: USER_STATUS.ACTIVE,
      })
        .select("_id")
        .limit(10)
        .lean();

      await Promise.all([
        Notification.create({
          organizationId: student.organizationId,
          recipientId: student.id,
          type: NOTIFICATION_TYPES.SYSTEM,
          title: `Enrollment requested: ${cls.name}`,
          message: `Your request to join ${cls.name} is pending teacher approval.`,
          link: "/student/classes",
        }),
        ...(staffUsers.length > 0
          ? [
              Notification.insertMany(
                staffUsers.map((st) => ({
                  organizationId: student.organizationId,
                  recipientId: st._id,
                  type: NOTIFICATION_TYPES.SYSTEM,
                  title: `Enrollment Approval Needed`,
                  message: `${student.name} requested enrollment in ${cls.name}.`,
                  link: "/teacher/students?enrollment=SUSPENDED",
                }))
              ),
            ]
          : []),
      ]);
    }

    return created(
      { enrollment, status },
      status === ENROLLMENT_STATUS.ACTIVE
        ? `Successfully joined ${cls.name}`
        : `Enrollment request submitted for ${cls.name}`
    );
  } catch (error) {
    return handleApiError(error);
  }
}
