import { connectDB } from "@/lib/db/connect";
import { Flashcard } from "@/models/Flashcard";
import { requireOrgContext } from "@/lib/auth/rbac";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireOrgContext();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid flashcard ID", 400);
    }

    await connectDB();

    const deleted = await Flashcard.findOneAndDelete({
      _id: id,
      organizationId: user.organizationId,
      studentId: user.id,
    });
    if (!deleted) {
      return fail("Flashcard not found", 404);
    }

    return ok({ deleted: true }, "Flashcard removed");
  } catch (error) {
    return handleApiError(error);
  }
}
