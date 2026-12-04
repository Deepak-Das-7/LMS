import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { requireAuth } from "@/lib/auth/rbac";
import {
  changePasswordSchema,
  updateProfileSchema,
} from "@/lib/validations/auth";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";

export async function GET() {
  try {
    const sessionUser = await requireAuth();
    await connectDB();

    const user = await User.findById(sessionUser.id)
      .select("-passwordHash")
      .lean();
    if (!user) return fail("User not found", 404);

    return ok(user, "Profile fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const sessionUser = await requireAuth();
    const body = await request.json();

    await connectDB();

    if (body?.action === "changePassword") {
      const parsed = changePasswordSchema.parse(body);
      const user = await User.findById(sessionUser.id).select("+passwordHash");
      if (!user) return fail("User not found", 404);

      const matches = await bcrypt.compare(
        parsed.currentPassword,
        user.passwordHash
      );
      if (!matches) {
        return fail("Current password is incorrect", 400, [
          { field: "currentPassword", message: "Current password is incorrect" },
        ]);
      }

      user.passwordHash = await bcrypt.hash(parsed.newPassword, 12);
      await user.save();

      return ok({ updated: true }, "Password updated successfully");
    }

    const parsed = updateProfileSchema.parse(body);
    const updated = await User.findByIdAndUpdate(
      sessionUser.id,
      {
        name: parsed.name,
        phone: parsed.phone || undefined,
        avatar: parsed.avatar || undefined,
      },
      { returnDocument: "after", runValidators: true }
    )
      .select("-passwordHash")
      .lean();

    if (!updated) return fail("User not found", 404);

    return ok(updated, "Profile updated successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
