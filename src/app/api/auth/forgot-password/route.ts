import crypto from "crypto";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { Organization } from "@/models/Organization";
import { forgotPasswordSchema } from "@/lib/validations/auth";
import { getSiteBaseUrl } from "@/config/site";
import { ORG_STATUSES, USER_STATUS } from "@/constants/roles";
import { sendPasswordResetEmail } from "@/lib/email/mailer";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rl = checkRateLimit(`forgot-pw:${ip}`, 5, 15 * 60 * 1000);
    if (!rl.allowed) {
      return fail("Too many password reset requests. Please try again later.", 429);
    }

    const body = await request.json();
    const parsed = forgotPasswordSchema.parse(body);

    await connectDB();

    let orgId: string | null = null;
    let orgName = "EduPulse LMS";
    if (parsed.organizationSlug) {
      const org = await Organization.findOne({
        slug: parsed.organizationSlug,
        status: ORG_STATUSES.ACTIVE,
      })
        .select("_id name")
        .lean();
      if (org) {
        orgId = org._id.toString();
        orgName = org.name;
      }
    }

    const userFilter: Record<string, unknown> = {
      email: parsed.email,
      status: USER_STATUS.ACTIVE,
    };
    if (orgId) userFilter.organizationId = orgId;

    const candidates = await User.find(userFilter).limit(2);

    // Only dispatch when user match is unambiguous within requested scope (prevent account enumeration)
    if (candidates.length === 1) {
      const targetUser = candidates[0];
      if (!orgId && targetUser.organizationId) {
        const orgDoc = await Organization.findById(targetUser.organizationId)
          .select("name")
          .lean();
        if (orgDoc) orgName = orgDoc.name;
      }

      const rawToken = crypto.randomBytes(24).toString("hex");
      targetUser.resetPasswordTokenHash = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");
      targetUser.resetPasswordExpiresAt = new Date(Date.now() + 60 * 60 * 1000);
      await targetUser.save();

      const baseUrl = getSiteBaseUrl().replace(/\/+$/, "");
      const resetUrl = `${baseUrl}/reset-password?token=${encodeURIComponent(rawToken)}`;

      await sendPasswordResetEmail({
        to: targetUser.email,
        name: targetUser.name,
        orgName,
        resetUrl,
      });
    }

    return ok(
      { requested: true },
      "If an active account matches that email and organization, password reset instructions have been processed."
    );
  } catch (error) {
    return handleApiError(error);
  }
}
