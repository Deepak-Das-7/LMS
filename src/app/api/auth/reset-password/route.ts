import crypto from "crypto";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { resetPasswordSchema } from "@/lib/validations/auth";
import { USER_STATUS } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rl = checkRateLimit(`reset-pw:${ip}`, 8, 15 * 60 * 1000);
    if (!rl.allowed) {
      return fail("Too many password reset attempts. Please try again later.", 429);
    }

    const body = await request.json();
    const parsed = resetPasswordSchema.parse(body);

    await connectDB();
    const tokenHash = crypto
      .createHash("sha256")
      .update(parsed.token)
      .digest("hex");

    const dbUser = await User.findOne({
      resetPasswordTokenHash: tokenHash,
      resetPasswordExpiresAt: { $gt: new Date() },
      status: USER_STATUS.ACTIVE,
    }).select("+resetPasswordTokenHash +resetPasswordExpiresAt");

    if (!dbUser) {
      return fail("Reset link is invalid or has expired", 400);
    }

    dbUser.passwordHash = await bcrypt.hash(parsed.newPassword, 12);
    dbUser.resetPasswordTokenHash = undefined;
    dbUser.resetPasswordExpiresAt = undefined;
    await dbUser.save();

    return ok({ reset: true }, "Password updated! You can now log in.");
  } catch (error) {
    return handleApiError(error);
  }
}
