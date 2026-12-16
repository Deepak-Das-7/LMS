import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { Organization } from "@/models/Organization";
import { requireOrgAdmin } from "@/lib/auth/rbac";
import { ROLES, USER_STATUS } from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";

const createStaffSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(72, "Password cannot exceed 72 characters"),
  role: z.enum([ROLES.TEACHER, ROLES.ADMIN]).default(ROLES.TEACHER),
});

export async function GET() {
  try {
    const admin = await requireOrgAdmin();
    await connectDB();

    const staff = await User.find({
      organizationId: admin.organizationId,
      role: { $in: [ROLES.ADMIN, ROLES.TEACHER] },
    })
      .select("-passwordHash")
      .sort({ role: 1, createdAt: -1 })
      .lean();

    return ok(
      staff.map((s) => ({
        ...s,
        _id: s._id.toString(),
      })),
      "Staff roster fetched successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const admin = await requireOrgAdmin();
    const body = await request.json();
    const parsed = createStaffSchema.parse(body);

    await connectDB();

    const [org, currentStaffCount, existing] = await Promise.all([
      Organization.findById(admin.organizationId).lean(),
      User.countDocuments({
        organizationId: admin.organizationId,
        role: { $in: [ROLES.ADMIN, ROLES.TEACHER] },
      }),
      User.findOne({
        organizationId: admin.organizationId,
        email: parsed.email,
      })
        .select("_id")
        .lean(),
    ]);

    if (!org) {
      return fail("Organization not found", 404);
    }

    const maxTeachers = org.settings?.maxTeachers ?? 25;
    if (currentStaffCount >= maxTeachers) {
      return fail(
        `Organization staff quota reached (${maxTeachers} max teachers/admins)`,
        403
      );
    }

    if (existing) {
      return fail("An account with this email already exists in this organization", 409);
    }

    const passwordHash = await bcrypt.hash(parsed.password, 12);
    const createdStaff = await User.create({
      organizationId: admin.organizationId,
      name: parsed.name,
      email: parsed.email,
      phone: parsed.phone || undefined,
      passwordHash,
      role: parsed.role,
      status: USER_STATUS.ACTIVE,
    });

    return created(
      {
        _id: createdStaff._id.toString(),
        name: createdStaff.name,
        email: createdStaff.email,
        phone: createdStaff.phone,
        role: createdStaff.role,
        status: createdStaff.status,
        createdAt: createdStaff.createdAt,
      },
      `${parsed.role === ROLES.ADMIN ? "Admin" : "Teacher"} added to organization`
    );
  } catch (error) {
    return handleApiError(error);
  }
}
