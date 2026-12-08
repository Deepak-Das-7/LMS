import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db/connect";
import { Organization } from "@/models/Organization";
import { User } from "@/models/User";
import { ClassModel } from "@/models/Class";
import { Enrollment } from "@/models/Enrollment";
import { Notification } from "@/models/Notification";
import { registerSchema } from "@/lib/validations/auth";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import {
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  NOTIFICATION_TYPES,
  ORG_SLUG_COOKIE,
  ORG_STATUSES,
  ROLES,
  USER_STATUS,
} from "@/constants/roles";
import { fail, handleApiError } from "@/lib/utils/api-response";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";
import { isValidObjectId } from "@/lib/utils/sanitize";

function generateEnrollmentNumber(): string {
  const year = new Date().getFullYear().toString().slice(-2);
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `STU${year}${rand}`;
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`register:${ip}`, 10, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many registration attempts. Please try again later.",
          errors: [],
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json();
    const parsed = registerSchema.parse(body);

    await connectDB();

    let targetOrg = null;
    if (parsed.organizationId) {
      if (!isValidObjectId(parsed.organizationId)) {
        return fail("Invalid organization ID", 400);
      }
      targetOrg = await Organization.findOne({
        _id: parsed.organizationId,
        status: ORG_STATUSES.ACTIVE,
      }).lean();
    } else if (parsed.organizationSlug) {
      targetOrg = await Organization.findOne({
        slug: parsed.organizationSlug.toLowerCase(),
        status: ORG_STATUSES.ACTIVE,
      }).lean();
    } else {
      const resolved = await resolvePublicOrganization({ request });
      if (resolved) {
        targetOrg = await Organization.findOne({
          _id: resolved.id,
          status: ORG_STATUSES.ACTIVE,
        }).lean();
      }
    }

    if (!targetOrg) {
      return fail(
        "Organization not found or inactive. Please check your organization code.",
        404,
        [{ field: "organizationSlug", message: "Organization not found or inactive" }]
      );
    }

    if (targetOrg.settings?.allowSelfRegistration === false) {
      return fail(
        "Self-registration is disabled for this organization. Please contact your organization administrator.",
        403
      );
    }

    const maxStudents = targetOrg.settings?.maxStudents ?? 500;
    const currentStudents = await User.countDocuments({
      organizationId: targetOrg._id,
      role: ROLES.STUDENT,
    });
    if (currentStudents >= maxStudents) {
      return fail(
        "This organization has reached its maximum student capacity.",
        403
      );
    }

    const existing = await User.findOne({
      organizationId: targetOrg._id,
      email: parsed.email,
    })
      .select("_id")
      .lean();
    if (existing) {
      return fail(
        "An account with this email already exists in this organization",
        409,
        [{ field: "email", message: "Email is already registered in this organization" }]
      );
    }

    let validClassId: string | undefined;
    if (parsed.classId && parsed.classId.trim() !== "") {
      if (!isValidObjectId(parsed.classId)) {
        return fail("Invalid class selected", 400);
      }
      const cls = await ClassModel.findOne({
        _id: parsed.classId,
        organizationId: targetOrg._id,
        status: ENTITY_STATUS.ACTIVE,
      })
        .select("_id")
        .lean();
      if (!cls) {
        return fail("Selected class is not available in this organization", 400);
      }
      validClassId = cls._id.toString();
    }

    const passwordHash = await bcrypt.hash(parsed.password, 12);

    const user = await User.create({
      organizationId: targetOrg._id,
      name: parsed.name,
      email: parsed.email,
      phone: parsed.phone || undefined,
      passwordHash,
      role: ROLES.STUDENT,
      status: USER_STATUS.ACTIVE,
      enrollmentNumber: generateEnrollmentNumber(),
    });

    if (validClassId) {
      await Enrollment.create({
        organizationId: targetOrg._id,
        studentId: user._id,
        classId: validClassId,
        status:
          targetOrg.settings?.defaultEnrollmentStatus || ENROLLMENT_STATUS.ACTIVE,
        enrolledBy: user._id,
      });
    }

    await Notification.create({
      organizationId: targetOrg._id,
      recipientId: user._id,
      type: NOTIFICATION_TYPES.SYSTEM,
      title: `Welcome to ${targetOrg.name}!`,
      message: validClassId
        ? "Your student account is ready and you have been enrolled in your selected class."
        : "Your student account is ready. Browse classes or contact your teacher for class enrollment.",
      link: "/student/classes",
    });

    const response = NextResponse.json(
      {
        success: true,
        message: "Student registered successfully",
        data: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          enrollmentNumber: user.enrollmentNumber,
          organizationId: targetOrg._id.toString(),
          organizationSlug: targetOrg.slug,
        },
      },
      { status: 201 }
    );

    response.cookies.set(ORG_SLUG_COOKIE, targetOrg.slug, {
      path: "/",
      sameSite: "lax",
      httpOnly: false,
    });

    return response;
  } catch (error) {
    return handleApiError(error);
  }
}
