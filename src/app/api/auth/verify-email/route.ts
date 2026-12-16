import crypto from "crypto";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { requireAuth } from "@/lib/auth/rbac";
import { getSiteBaseUrl } from "@/config/site";
import { sendVerificationEmail } from "@/lib/email/mailer";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { checkRateLimit } from "@/lib/utils/rate-limit";

function sha256(raw: string): string {
  return crypto.createHash("sha256").update(raw).digest("hex");
}

export async function POST() {
  try {
    const sessionUser = await requireAuth();
    const rl = checkRateLimit(`verify-email:${sessionUser.id}`, 5, 15 * 60 * 1000);
    if (!rl.allowed) {
      return fail("Too many verification requests. Please wait a few minutes.", 429);
    }

    await connectDB();
    const dbUser = await User.findById(sessionUser.id);
    if (!dbUser) return fail("User not found", 404);
    if (dbUser.emailVerified) {
      return ok({ alreadyVerified: true }, "Email is already verified");
    }

    const token = crypto.randomBytes(24).toString("hex");
    dbUser.emailVerifyTokenHash = sha256(token);
    dbUser.emailVerifyExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await dbUser.save();

    const baseUrl = getSiteBaseUrl().replace(/\/+$/, "");
    const verifyUrl = `${baseUrl}/verify-email?token=${encodeURIComponent(token)}`;

    const delivery = await sendVerificationEmail({
      to: dbUser.email,
      name: dbUser.name,
      orgName: sessionUser.organizationName || "EduPulse LMS",
      verifyUrl,
    });

    return ok(
      {
        sent: delivery.sent,
        provider: delivery.provider,
        detail: delivery.detail,
      },
      delivery.sent
        ? "Verification email sent! Check your inbox."
        : "Verification token prepared (configure RESEND_API_KEY + EMAIL_FROM to send live emails)."
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get("token")?.trim() || "";
    if (!token || token.length < 16) {
      return fail("Invalid verification token", 400);
    }

    await connectDB();
    const tokenHash = sha256(token);
    const dbUser = await User.findOne({
      emailVerifyTokenHash: tokenHash,
      emailVerifyExpiresAt: { $gt: new Date() },
    }).select("+emailVerifyTokenHash +emailVerifyExpiresAt");

    if (!dbUser) {
      if (searchParams.get("format") === "redirect") {
        return NextResponse.redirect(new URL("/verify-email?status=invalid", request.url));
      }
      return fail("Verification link is invalid or has expired", 400);
    }

    dbUser.emailVerified = true;
    dbUser.emailVerifiedAt = new Date();
    dbUser.emailVerifyTokenHash = undefined;
    dbUser.emailVerifyExpiresAt = undefined;
    await dbUser.save();

    if (searchParams.get("format") === "redirect") {
      return NextResponse.redirect(new URL("/verify-email?status=success", request.url));
    }

    return ok({ verified: true }, "Email verified successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
