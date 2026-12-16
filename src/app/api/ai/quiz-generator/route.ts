import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { Note } from "@/models/Note";
import { Subject } from "@/models/Subject";
import { Question } from "@/models/Question";
import { TestAttempt } from "@/models/TestAttempt";
import { getEnrolledClassIds, requireClassAccess, requireOrgContext } from "@/lib/auth/rbac";
import { aiQuizGeneratorSchema } from "@/lib/validations/nextgen";
import { aiRouter, recordAiAuditLog } from "@/lib/ai/router";
import { wrapDelimitedContext } from "@/lib/ai/guardrails";
import { getWeakTopicsForStudent } from "@/services/adaptive-practice";
import { ATTEMPT_STATUS, ROLES, STAFF_ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { isValidObjectId } from "@/lib/utils/sanitize";

const QuizGenResponseSchema = z.object({
  title: z.string().min(2).max(160),
  questions: z
    .array(
      z.object({
        questionText: z.string().min(5).max(3000),
        type: z.enum(["MCQ", "TRUE_FALSE"]).default("MCQ"),
        options: z
          .array(z.object({ id: z.string().min(1), text: z.string().min(1) }))
          .min(2)
          .max(4),
        correctAnswers: z.array(z.string().min(1)).min(1),
        explanation: z.string().min(2).max(2000),
        difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).default("MEDIUM"),
      })
    )
    .min(1)
    .max(12),
});

export async function POST(request: Request) {
  try {
    const user = await requireOrgContext();
    const rate = checkRateLimit(`ai-quiz:${user.id}`, 8, 60_000);
    if (!rate.allowed) {
      return fail(
        `Quiz generator rate limit reached. Try again in ${rate.retryAfterSeconds}s.`,
        429
      );
    }

    const body = await request.json();
    const parsed = aiQuizGeneratorSchema.parse(body);

    const isStaff = STAFF_ROLES.includes(user.role);
    if (parsed.saveDrafts && !isStaff) {
      return fail("Only teachers and admins can save questions to the official bank", 403);
    }

    await connectDB();

    if (user.role === ROLES.STUDENT) {
      const hasInProgress = await TestAttempt.exists({
        organizationId: user.organizationId,
        studentId: user.id,
        status: ATTEMPT_STATUS.IN_PROGRESS,
      });
      if (hasInProgress) {
        return fail(
          "AI Quiz Generator is paused while you have an IN_PROGRESS test attempt.",
          403
        );
      }
    }

    let sourceTitle = parsed.topic || "Practice Drill";
    let contextText = "";
    let targetClassId = "";
    let targetSubjectId = parsed.subjectId || "";
    let targetChapterId = "";

    if (parsed.noteId) {
      if (!isValidObjectId(parsed.noteId)) return fail("Invalid note ID", 400);
      const note = await Note.findOne({
        _id: parsed.noteId,
        organizationId: user.organizationId,
      }).lean();
      if (!note) return fail("Note not found", 404);
      await requireClassAccess(user, note.classId.toString());
      if (user.role === ROLES.STUDENT && !note.isPublished) {
        return fail("Cannot generate quiz from an unpublished note", 403);
      }
      sourceTitle = note.title;
      targetClassId = note.classId.toString();
      targetSubjectId = note.subjectId.toString();
      targetChapterId = note.chapterId.toString();
      contextText = (note.htmlContent || note.description || "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .slice(0, 7500);
    } else if (parsed.subjectId) {
      if (!isValidObjectId(parsed.subjectId)) return fail("Invalid subject ID", 400);
      const sub = await Subject.findOne({
        _id: parsed.subjectId,
        organizationId: user.organizationId,
      }).lean();
      if (!sub) return fail("Subject not found", 404);
      await requireClassAccess(user, sub.classId.toString());
      sourceTitle = parsed.topic ? `${sub.name}: ${parsed.topic}` : sub.name;
      targetClassId = sub.classId.toString();
      const notes = await Note.find({
        organizationId: user.organizationId,
        subjectId: sub._id,
        ...(user.role === ROLES.STUDENT ? { isPublished: true } : {}),
      })
        .select("title description htmlContent")
        .limit(4)
        .lean();
      contextText = notes
        .map(
          (n) =>
            `${n.title}: ${(n.htmlContent || n.description || "")
              .replace(/<[^>]+>/g, " ")
              .slice(0, 1500)}`
        )
        .join("\n\n");
    } else if (user.role === ROLES.STUDENT) {
      const enrolledIds = await getEnrolledClassIds(user.id, user.organizationId);
      const weak = await getWeakTopicsForStudent({
        organizationId: user.organizationId,
        studentId: user.id,
        allowedClassIds: enrolledIds,
      });
      if (weak.weakTopics[0]) {
        targetSubjectId = weak.weakTopics[0].subjectId;
        sourceTitle = `Weak Topic Focus: ${weak.weakTopics[0].subjectName}`;
        const notes = await Note.find({
          organizationId: user.organizationId,
          subjectId: targetSubjectId,
          isPublished: true,
        })
          .select("title description htmlContent classId")
          .limit(3)
          .lean();
        targetClassId = notes[0]?.classId?.toString() || "";
        contextText = notes
          .map(
            (n) =>
              `${n.title}: ${(n.htmlContent || n.description || "")
                .replace(/<[^>]+>/g, " ")
                .slice(0, 1500)}`
          )
          .join("\n\n");
      }
    }

    if (!contextText.trim()) {
      return fail(
        "Select a study note or subject with published study content first.",
        400
      );
    }

    const ctx = {
      organizationId: user.organizationId,
      actorId: user.id,
      actorRole: user.role,
      task: "ai-quiz-generator",
      targetType: parsed.noteId ? "Note" : "Subject",
      targetId: parsed.noteId || targetSubjectId,
    };

    if (!aiRouter.hasAnyLlmConfigured()) {
      // Zero-key local synthesis from note excerpts or matching QBank items
      const bankQs = await Question.find({
        organizationId: user.organizationId,
        ...(targetSubjectId && isValidObjectId(targetSubjectId)
          ? { subjectId: targetSubjectId }
          : {}),
        ...(targetChapterId && isValidObjectId(targetChapterId)
          ? { chapterId: targetChapterId }
          : {}),
      })
        .select("+correctAnswers questionText type options explanation difficulty")
        .limit(parsed.count)
        .lean();

      const fallbackQuestions =
        bankQs.length > 0
          ? bankQs.map((q) => ({
              questionText: q.questionText,
              type: (q.type === "TRUE_FALSE" ? "TRUE_FALSE" : "MCQ") as
                | "MCQ"
                | "TRUE_FALSE",
              options: q.options.slice(0, 4),
              correctAnswers: q.correctAnswers || [q.options[0]?.id || "a"],
              explanation:
                q.explanation ||
                "Reviewed from your organization's syllabus Question Bank.",
              difficulty: q.difficulty,
            }))
          : contextText
              .split(/(?<=[.!?])\s+/)
              .map((s) => s.trim())
              .filter((s) => s.length >= 30)
              .slice(0, Math.min(parsed.count, 5))
              .map((fact) => ({
                questionText: `True or False (${sourceTitle}): ${fact.slice(0, 240)}`,
                type: "TRUE_FALSE" as const,
                options: [
                  { id: "true", text: "True" },
                  { id: "false", text: "False" },
                ],
                correctAnswers: ["true"],
                explanation: `From course material: ${fact.slice(0, 260)}`,
                difficulty: "MEDIUM" as const,
              }));

      return ok(
        {
          title: `${sourceTitle} — Quick Drill`,
          aiGenerated: true,
          provider: "local-synthesizer",
          model: "extractive-qbank",
          savedDraftIds: [],
          questions: fallbackQuestions,
        },
        "Quick study quiz prepared (upgradeable with Gemini/Groq keys)"
      );
    }

    const aiRes = await aiRouter.generateJSON(ctx, {
      systemPrompt:
        "You are an exam assessment author. Create clear, unambiguous multiple-choice or true/false practice questions grounded strictly inside <lms_context>. Output JSON only.",
      prompt: `Generate ${parsed.count} practice questions (difficulty: ${parsed.difficulty}) from the study content below.
Topic: ${sourceTitle}

${wrapDelimitedContext("quiz_source", contextText)}

Return JSON:
{
  "title": string,
  "questions": [
    {
      "questionText": string,
      "type": "MCQ" | "TRUE_FALSE",
      "options": [{ "id": "a", "text": string }, ...],
      "correctAnswers": ["a"],
      "explanation": string,
      "difficulty": "EASY" | "MEDIUM" | "HARD"
    }
  ]
}`,
      schema: QuizGenResponseSchema,
      temperature: 0.3,
      maxTokens: 2400,
    });

    let savedDraftIds: string[] = [];
    if (parsed.saveDrafts && isStaff && targetClassId && targetSubjectId) {
      const createdDocs = await Promise.all(
        aiRes.data.questions.map((q) => {
          const validIds = new Set(q.options.map((o) => o.id));
          const correct = q.correctAnswers.filter((a) => validIds.has(a));
          return Question.create({
            organizationId: user.organizationId,
            questionText: q.questionText,
            type: q.type,
            options: q.options,
            correctAnswers: correct.length > 0 ? correct : [q.options[0].id],
            marks: 1,
            negativeMarks: 0,
            explanation: q.explanation,
            difficulty: q.difficulty,
            classId: targetClassId,
            subjectId: targetSubjectId,
            ...(targetChapterId ? { chapterId: targetChapterId } : {}),
            aiGenerated: true,
            aiModel: `${aiRes.provider}:${aiRes.model}`,
            createdBy: user.id,
          });
        })
      );
      savedDraftIds = createdDocs.map((d) => d._id.toString());
    }

    await recordAiAuditLog({
      ctx,
      action: "AI_QUIZ_GENERATE",
      provider: aiRes.provider,
      model: aiRes.model,
      tokensUsed: aiRes.usage.totalTokens,
      latencyMs: aiRes.latencyMs,
      success: true,
      cached: aiRes.cached,
      detail: `Generated ${aiRes.data.questions.length} AI quiz items (savedDrafts=${Boolean(
        parsed.saveDrafts
      )})`,
    });

    return ok(
      {
        title: aiRes.data.title,
        aiGenerated: true,
        provider: aiRes.provider,
        model: aiRes.model,
        savedDraftIds,
        questions: aiRes.data.questions,
      },
      "AI Practice Quiz generated cleanly"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
