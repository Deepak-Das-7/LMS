import { connectDB } from "@/lib/db/connect";
import { Flashcard } from "@/models/Flashcard";
import { requireOrgContext } from "@/lib/auth/rbac";
import { createFlashcardSchema } from "@/lib/validations/nextgen";
import { created, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function GET(request: Request) {
  try {
    const user = await requireOrgContext();
    const { searchParams } = new URL(request.url);
    const dueOnly = searchParams.get("dueOnly") === "1";
    const subjectId = searchParams.get("subjectId")?.trim() || "";

    await connectDB();

    const now = new Date();
    const baseFilter: Record<string, unknown> = {
      organizationId: user.organizationId,
      studentId: user.id,
    };
    if (subjectId && isValidObjectId(subjectId)) {
      baseFilter.subjectId = subjectId;
    }

    const queryFilter = dueOnly
      ? { ...baseFilter, nextReviewAt: { $lte: now } }
      : baseFilter;

    const [items, total, dueNow, mastered] = await Promise.all([
      Flashcard.find(queryFilter)
        .populate("subjectId", "name")
        .populate("chapterId", "title")
        .sort({ nextReviewAt: 1, createdAt: -1 })
        .limit(100)
        .lean(),
      Flashcard.countDocuments(baseFilter),
      Flashcard.countDocuments({ ...baseFilter, nextReviewAt: { $lte: now } }),
      Flashcard.countDocuments({ ...baseFilter, repetitions: { $gte: 2 }, intervalDays: { $gte: 6 } }),
    ]);

    return ok(
      {
        items: items.map((c) => ({
          ...c,
          _id: c._id.toString(),
          sourceId: c.sourceId?.toString(),
        })),
        stats: { total, dueNow, mastered },
        serverNowMs: now.getTime(),
      },
      "Flashcards fetched"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireOrgContext();
    const body = await request.json();
    const parsed = createFlashcardSchema.parse(body);

    await connectDB();

    const card = await Flashcard.create({
      organizationId: user.organizationId,
      studentId: user.id,
      front: parsed.front,
      back: parsed.back,
      sourceType: "MANUAL",
      ...(parsed.subjectId && isValidObjectId(parsed.subjectId)
        ? { subjectId: parsed.subjectId }
        : {}),
      ...(parsed.chapterId && isValidObjectId(parsed.chapterId)
        ? { chapterId: parsed.chapterId }
        : {}),
      nextReviewAt: new Date(),
    });

    return created(
      { ...card.toObject(), _id: card._id.toString() },
      "Flashcard added to spaced repetition queue"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
