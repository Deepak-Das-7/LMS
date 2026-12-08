import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import mongoose from "mongoose";
import { auth } from "@/lib/auth/auth";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { Organization } from "@/models/Organization";
import { ClassModel } from "@/models/Class";
import { Enrollment } from "@/models/Enrollment";
import {
  ENROLLMENT_STATUS,
  ORG_ADMIN_ROLES,
  ORG_SLUG_COOKIE,
  ORG_STATUSES,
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
 * Fetches the authenticated user from Auth.js session and verifies:
 * 1) User is still ACTIVE in MongoDB.
 * 2) Active Organization context is valid and ACTIVE (never trusting client organizationId overrides for non-super-admins).
 */
export async function getActiveSessionUser(): Promise<SessionUser | null> {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }

  await connectDB();
  const dbUser = await User.findById(session.user.id)
    .select("name email role status avatar enrollmentNumber organizationId")
    .lean();

  if (!dbUser || dbUser.status !== USER_STATUS.ACTIVE) {
    return null;
  }

  let activeOrg = null;

  if (dbUser.role === ROLES.SUPER_ADMIN) {
    let preferredSlug: string | undefined;
    try {
      const cookieStore = await cookies();
      preferredSlug = cookieStore.get(ORG_SLUG_COOKIE)?.value?.trim().toLowerCase();
    } catch {
      preferredSlug = undefined;
    }

    if (preferredSlug) {
      activeOrg = await Organization.findOne({
        slug: preferredSlug,
        status: ORG_STATUSES.ACTIVE,
      }).lean();
    }
    if (!activeOrg && session.user.organizationId) {
      activeOrg = await Organization.findOne({
        _id: session.user.organizationId,
        status: ORG_STATUSES.ACTIVE,
      }).lean();
    }
    if (!activeOrg) {
      activeOrg = await Organization.findOne({ status: ORG_STATUSES.ACTIVE })
        .sort({ createdAt: 1 })
        .lean();
    }
  } else {
    if (!dbUser.organizationId) {
      return null;
    }
    activeOrg = await Organization.findOne({
      _id: dbUser.organizationId,
      status: ORG_STATUSES.ACTIVE,
    }).lean();

    if (!activeOrg) {
      return null;
    }
  }

  return {
    id: dbUser._id.toString(),
    name: dbUser.name,
    email: dbUser.email,
    role: dbUser.role,
    status: dbUser.status,
    image: dbUser.avatar || null,
    enrollmentNumber: dbUser.enrollmentNumber,
    organizationId: activeOrg?._id.toString() || "",
    organizationSlug: activeOrg?.slug || "",
    organizationName: activeOrg?.name || "Platform",
    organizationPlan: activeOrg?.plan,
    organizationLogo: activeOrg?.logo || null,
    organizationPrimaryColor: activeOrg?.primaryColor || "#2563eb",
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

/** API Guard: requires active user AND a bound active organization */
export async function requireOrgContext(): Promise<SessionUser> {
  const user = await requireAuth();
  if (!user.organizationId) {
    throw new ApiHttpError("No active organization selected", 403);
  }
  return user;
}

/** API Guard: requires one of the allowed roles (and active organization unless SUPER_ADMIN on platform routes) */
export async function requireRole(
  allowedRoles: UserRole[]
): Promise<SessionUser> {
  const user = await requireAuth();
  if (!allowedRoles.includes(user.role)) {
    throw new ApiHttpError("You do not have permission to perform this action", 403);
  }
  if (user.role !== ROLES.SUPER_ADMIN && !user.organizationId) {
    throw new ApiHttpError("Organization access denied", 403);
  }
  return user;
}

/** API Guard: requires Organization Admin or Super Admin */
export async function requireOrgAdmin(): Promise<SessionUser> {
  return requireRole(ORG_ADMIN_ROLES);
}

/** API Guard: requires Platform Super Admin */
export async function requireSuperAdmin(): Promise<SessionUser> {
  return requireRole([ROLES.SUPER_ADMIN]);
}

/** Verifies a document belongs to the user's active organization. */
export function assertSameOrg(
  docOrgId: mongoose.Types.ObjectId | string | undefined | null,
  userOrgId: string
): void {
  if (!docOrgId || docOrgId.toString() !== userOrgId) {
    throw new ApiHttpError("Cross-organization access denied", 403);
  }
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
  studentId: string,
  organizationId: string
): Promise<mongoose.Types.ObjectId[]> {
  await connectDB();
  const enrollments = await Enrollment.find({
    organizationId,
    studentId,
    status: ENROLLMENT_STATUS.ACTIVE,
  })
    .select("classId")
    .lean();

  return enrollments.map((e) => e.classId);
}

/** Ensures a class belongs to the active organization and a student is actively enrolled (staff bypasses enrollment check within same org). */
export async function requireClassAccess(
  user: SessionUser,
  classId: string
): Promise<void> {
  await connectDB();
  const cls = await ClassModel.findOne({
    _id: classId,
    organizationId: user.organizationId,
  })
    .select("_id")
    .lean();

  if (!cls) {
    throw new ApiHttpError("Class not found in your organization", 404);
  }

  if (STAFF_ROLES.includes(user.role)) {
    return;
  }
  if (user.role !== ROLES.STUDENT) {
    throw new ApiHttpError("Forbidden", 403);
  }

  const enrollment = await Enrollment.findOne({
    organizationId: user.organizationId,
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
