import crypto from "crypto";
import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { GuardianLink } from "@/models/GuardianLink";
import { User } from "@/models/User";
import { assertSameOrg, requireOrgContext } from "@/lib/auth/rbac";
import { ROLES, STAFF_ROLES } from "@/constants/roles";
import { getSiteBaseUrl } from "@/config/site";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

const createGuardianSchema = z.object({
  guardianName: z
    .string()
    .trim()
    .min(2, "Guardian name must be at least 2 characters")
    .max(100),
  guardianEmail: z
    .string()
    .trim()
    .email("Enter a valid guardian email")
    .toLowerCase()
    .optional()
    .or(z.literal("")),
  studentId: z.string().trim().optional(),
  expiresDays: z.coerce.number().int().min(7).max(365).optional(),
});

export async function GET(request: Request) {
  try {
    const user = await requireOrgContext();
    const { searchParams } = new URL(request.url);
    const isStaff = STAFF_ROLES.includes(user.role);
    const targetStudentId =
      isStaff && searchParams.get("studentId")?.trim()
        ? searchParams.get("studentId")!.trim()
        : user.id;

    if (!isValidObjectId(targetStudentId)) {
      return fail("Invalid student ID", 400);
    }

    await connectDB();
    const links = await GuardianLink.find({
      organizationId: user.organizationId,
      studentId: targetStudentId,
      isActive: true,
    })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    return ok(
      links.map((l) => ({
        ...l,
        _id: l._id.toString(),
        organizationId: l.organizationId.toString(),
        studentId: l.studentId.toString(),
        createdBy: l.createdBy.toString(),
      })),
      "Guardian access links fetched"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireOrgContext();
    const body = await request.json();
    const parsed = createGuardianSchema.parse(body);
    const isStaff = STAFF_ROLES.includes(user.role);

    const targetStudentId =
      isStaff && parsed.studentId?.trim() ? parsed.studentId.trim() : user.id;
    if (!isValidObjectId(targetStudentId)) {
      return fail("Invalid student ID", 400);
    }

    await connectDB();
    const student = await User.findById(targetStudentId)
      .select("organizationId role")
      .lean();
    if (!student || student.role !== ROLES.STUDENT) {
      return fail("Student account not found", 404);
    }
    assertSameOrg(student.organizationId, user.organizationId);

    const activeCount = await GuardianLink.countDocuments({
      organizationId: user.organizationId,
      studentId: targetStudentId,
      isActive: true,
    });
    if (activeCount >= 5) {
      return fail(
        "Maximum of 5 active parent/guardian invite links allowed per student. Revoke an existing link first.",
        400
      );
    }

    const rawToken = crypto.randomBytes(24).toString("base64url");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expiresDays = parsed.expiresDays ?? 90;
    const expiresAt = new Date(Date.now() + expiresDays * 24 * 60 * 60 * 1000);

    const linkDoc = await GuardianLink.create({
      organizationId: user.organizationId,
      studentId: targetStudentId,
      guardianName: parsed.guardianName,
      ...(parsed.guardianEmail ? { guardianEmail: parsed.guardianEmail } : {}),
      tokenHash,
      isActive: true,
      expiresAt,
      createdBy: user.id,
    });

    const baseUrl = getSiteBaseUrl().replace(/\/+$/, "");
    const shareUrl = `${baseUrl}/guardian/${encodeURIComponent(rawToken)}`;

    return created(
      {
        _id: linkDoc._id.toString(),
        guardianName: linkDoc.guardianName,
        guardianEmail: linkDoc.guardianEmail,
        expiresAt: linkDoc.expiresAt,
        shareUrl,
      },
      "Read-only guardian progress link created"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
