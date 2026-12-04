import { redirect } from "next/navigation";
import mongoose from "mongoose";
import { auth } from "@/lib/auth/auth";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { Enrollment } from "@/models/Enrollment";
import {
  ENROLLMENT_STATUS,
  ROLES,
  STAFF_ROLES,
  USER_STATUS,
  type UserRole,
} from "@/constants/roles";
import { ApiHttpError } from "@/lib/utils/api-response";
import type { SessionUser } from "@/types";

export function getDashboardPathForRole(role: UserRole): string {
  return STAFF_ROLES.includes(role)
    ? "/teacher/dashboard"
    : "/student/dashboard";
}

/**
 * Fetches the authenticated user from Auth.js session and confirms
 * the account is still ACTIVE in MongoDB.
 */
export async function getActiveSessionUser(): Promise<SessionUser | null> {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }

  await connectDB();
  const dbUser = await User.findById(session.user.id)
    .select("name email role status avatar enrollmentNumber")
    .lean();

  if (!dbUser || dbUser.status !== USER_STATUS.ACTIVE) {
    return null;
  }

  return {
    id: dbUser._id.toString(),
    name: dbUser.name,
    email: dbUser.email,
    role: dbUser.role,
    status: dbUser.status,
    image: dbUser.avatar || null,
    enrollmentNumber: dbUser.enrollmentNumber,
  };
}

/** API Guard: requires any active authenticated user */
export async function requireAuth(): Promise<SessionUser> {
  const user = await getActiveSessionUser();
  if (!user) {
    throw new ApiHttpError("Authentication required", 401);
  }
  return user;
}

/** API Guard: requires one of the allowed roles */
export async function requireRole(
  allowedRoles: UserRole[]
): Promise<SessionUser> {
  const user = await requireAuth();
  if (!allowedRoles.includes(user.role)) {
    throw new ApiHttpError("You do not have permission to perform this action", 403);
  }
  return user;
}

/** Server Component Page Guard */
export async function requirePageRole(
  allowedRoles: UserRole[]
): Promise<SessionUser> {
  const user = await getActiveSessionUser();
  if (!user) {
    redirect("/login");
  }
  if (!allowedRoles.includes(user.role)) {
    redirect(getDashboardPathForRole(user.role));
  }
  return user;
}

export async function getEnrolledClassIds(
  studentId: string
): Promise<mongoose.Types.ObjectId[]> {
  await connectDB();
  const enrollments = await Enrollment.find({
    studentId,
    status: ENROLLMENT_STATUS.ACTIVE,
  })
    .select("classId")
    .lean();

  return enrollments.map((e) => e.classId);
}

/** Ensures a student is actively enrolled in a class (staff bypasses). */
export async function requireClassAccess(
  user: SessionUser,
  classId: string
): Promise<void> {
  if (STAFF_ROLES.includes(user.role)) {
    return;
  }
  if (user.role !== ROLES.STUDENT) {
    throw new ApiHttpError("Forbidden", 403);
  }
  await connectDB();
  const enrollment = await Enrollment.findOne({
    studentId: user.id,
    classId,
    status: ENROLLMENT_STATUS.ACTIVE,
  })
    .select("_id")
    .lean();

  if (!enrollment) {
    throw new ApiHttpError("You are not enrolled in this class", 403);
  }
}
