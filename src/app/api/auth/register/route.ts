import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { ClassModel } from "@/models/Class";
import { Enrollment } from "@/models/Enrollment";
import { Notification } from "@/models/Notification";
import { registerSchema } from "@/lib/validations/auth";
import {
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  NOTIFICATION_TYPES,
  ROLES,
  USER_STATUS,
} from "@/constants/roles";
import { created, fail, handleApiError } from "@/lib/utils/api-response";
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

    const existing = await User.findOne({ email: parsed.email }).select("_id").lean();
    if (existing) {
      return fail("An account with this email already exists", 409, [
        { field: "email", message: "Email is already registered" },
      ]);
    }

    let validClassId: string | undefined;
    if (parsed.classId && parsed.classId.trim() !== "") {
      if (!isValidObjectId(parsed.classId)) {
        return fail("Invalid class selected", 400);
      }
      const cls = await ClassModel.findOne({
        _id: parsed.classId,
        status: ENTITY_STATUS.ACTIVE,
      })
        .select("_id")
        .lean();
      if (!cls) {
        return fail("Selected class is not available", 400);
      }
      validClassId = cls._id.toString();
    }

    const passwordHash = await bcrypt.hash(parsed.password, 12);

    const user = await User.create({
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
        studentId: user._id,
        classId: validClassId,
        status: ENROLLMENT_STATUS.ACTIVE,
        enrolledBy: user._id,
      });
    }

    await Notification.create({
      recipientId: user._id,
      type: NOTIFICATION_TYPES.SYSTEM,
      title: "Welcome to EduPulse LMS!",
      message: validClassId
        ? "Your student account is ready and you have been enrolled in your selected class."
        : "Your student account is ready. Browse classes or contact your teacher for class enrollment.",
      link: "/student/classes",
    });

    return created(
      {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        enrollmentNumber: user.enrollmentNumber,
      },
      "Student registered successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
