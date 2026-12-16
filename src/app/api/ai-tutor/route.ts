import { connectDB } from "@/lib/db/connect";
import { TutorSession } from "@/models/TutorSession";
import { requireOrgContext } from "@/lib/auth/rbac";
import { aiTutorPromptSchema } from "@/lib/validations/nextgen";
import { generateGroundedTutorReply } from "@/services/tutor-rag";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function GET() {
  try {
    const user = await requireOrgContext();
    await connectDB();

    const sessions = await TutorSession.find({
      organizationId: user.organizationId,
      studentId: user.id,
    })
      .sort({ updatedAt: -1 })
      .limit(12)
      .lean();

    return ok(
      {
        sessions: sessions.map((s) => ({
          ...s,
          _id: s._id.toString(),
          subjectId: s.subjectId?.toString() || "",
          chapterId: s.chapterId?.toString() || "",
        })),
      },
      "Tutor sessions loaded"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireOrgContext();
    const rate = checkRateLimit(`ai-tutor:${user.id}`, 15, 60_000);
    if (!rate.allowed) {
      return fail(
        `Too many questions right now. Please wait ${rate.retryAfterSeconds}s.`,
        429
      );
    }

    const body = await request.json();
    const parsed = aiTutorPromptSchema.parse(body);

    const { answer, citations, provider, model, hintModeActive } =
      await generateGroundedTutorReply({
        user,
        prompt: parsed.prompt,
        classId: parsed.classId || undefined,
        subjectId: parsed.subjectId || undefined,
        chapterId: parsed.chapterId || undefined,
        hintOnly: parsed.hintOnly,
        includeWeb: parsed.includeWeb,
      });

    await connectDB();

    const userMsg = {
      role: "user" as const,
      content: parsed.prompt,
      citations: [],
      createdAt: new Date(),
    };
    const assistantMsg = {
      role: "assistant" as const,
      content: answer,
      citations,
      createdAt: new Date(),
    };

    let sessionDoc =
      parsed.sessionId && isValidObjectId(parsed.sessionId)
        ? await TutorSession.findOne({
            _id: parsed.sessionId,
            organizationId: user.organizationId,
            studentId: user.id,
          })
        : null;

    if (!sessionDoc) {
      sessionDoc = await TutorSession.create({
        organizationId: user.organizationId,
        studentId: user.id,
        title: parsed.prompt.slice(0, 70),
        ...(parsed.subjectId && isValidObjectId(parsed.subjectId)
          ? { subjectId: parsed.subjectId }
          : {}),
        ...(parsed.chapterId && isValidObjectId(parsed.chapterId)
          ? { chapterId: parsed.chapterId }
          : {}),
        messages: [userMsg, assistantMsg],
      });
    } else {
      sessionDoc.messages.push(userMsg, assistantMsg);
      await sessionDoc.save();
    }

    return ok(
      {
        sessionId: sessionDoc._id.toString(),
        title: sessionDoc.title,
        reply: answer,
        citations,
        provider,
        model,
        hintModeActive,
        messages: sessionDoc.messages,
      },
      "Tutor response generated"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const user = await requireOrgContext();
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get("sessionId")?.trim() || "";
    if (!isValidObjectId(sessionId)) {
      return fail("Invalid sessionId", 400);
    }

    await connectDB();
    await TutorSession.deleteOne({
      _id: sessionId,
      organizationId: user.organizationId,
      studentId: user.id,
    });

    return ok({ deleted: true }, "Session cleared");
  } catch (error) {
    return handleApiError(error);
  }
}
