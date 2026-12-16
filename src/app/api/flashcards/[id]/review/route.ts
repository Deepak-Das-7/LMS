import { connectDB } from "@/lib/db/connect";
import { Flashcard } from "@/models/Flashcard";
import { requireOrgContext } from "@/lib/auth/rbac";
import { reviewFlashcardSchema } from "@/lib/validations/nextgen";
import { computeSm2Schedule } from "@/services/spaced-repetition";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(request: Request, context: RouteContext) {
  try {
    const user = await requireOrgContext();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid flashcard ID", 400);
    }

    const body = await request.json();
    const parsed = reviewFlashcardSchema.parse(body);

    await connectDB();

    const card = await Flashcard.findOne({
      _id: id,
      organizationId: user.organizationId,
      studentId: user.id,
    });
    if (!card) {
      return fail("Flashcard not found", 404);
    }

    const now = new Date();
    const next = computeSm2Schedule(
      {
        easeFactor: card.easeFactor,
        intervalDays: card.intervalDays,
        repetitions: card.repetitions,
        lapses: card.lapses,
      },
      parsed.rating,
      now
    );

    card.easeFactor = next.easeFactor;
    card.intervalDays = next.intervalDays;
    card.repetitions = next.repetitions;
    card.lapses = next.lapses;
    card.nextReviewAt = next.nextReviewAt;
    card.lastReviewedAt = now;
    await card.save();

    return ok(
      { ...card.toObject(), _id: card._id.toString() },
      `Scheduled next review in ${next.intervalDays} day(s)`
    );
  } catch (error) {
    return handleApiError(error);
  }
}
