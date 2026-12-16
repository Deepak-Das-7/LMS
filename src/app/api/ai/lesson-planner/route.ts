import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { aiLessonPlannerSchema } from "@/lib/validations/nextgen";
import { aiRouter, recordAiAuditLog } from "@/lib/ai/router";
import { wrapDelimitedContext } from "@/lib/ai/guardrails";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

const LessonPlanSchema = z.object({
  title: z.string().min(4).max(180),
  objectives: z.array(z.string().min(3)).min(2).max(6),
  hookActivity: z.string().min(10).max(800),
  segments: z
    .array(
      z.object({
        phase: z.string().min(2).max(80),
        minutes: z.coerce.number().int().min(3).max(60),
        teacherActions: z.string().min(5).max(800),
        studentActivity: z.string().min(5).max(800),
      })
    )
    .min(2)
    .max(6),
  homework: z.string().min(5).max(600),
  differentiationTip: z.string().min(5).max(600),
});

export async function POST(request: Request) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = aiLessonPlannerSchema.parse(body);

    if (!isValidObjectId(parsed.classId) || !isValidObjectId(parsed.subjectId)) {
      return fail("Invalid class or subject ID", 400);
    }

    await connectDB();
    const [cls, sub] = await Promise.all([
      ClassModel.findOne({ _id: parsed.classId, organizationId: staff.organizationId })
        .select("name")
        .lean(),
      Subject.findOne({ _id: parsed.subjectId, organizationId: staff.organizationId })
        .select("name")
        .lean(),
    ]);
    if (!cls || !sub) return fail("Class or subject not found", 404);

    if (!aiRouter.hasAnyLlmConfigured()) {
      const mins = parsed.durationMinutes || 40;
      const hookMins = Math.max(5, Math.round(mins * 0.15));
      const explainMins = Math.max(10, Math.round(mins * 0.45));
      const practiceMins = Math.max(8, mins - hookMins - explainMins);

      return ok(
        {
          title: `${cls.name} ${sub.name}: ${parsed.topic} (${parsed.teachingStyle})`,
          objectives: [
            `Define and explain core principles of ${parsed.topic}.`,
            `Solve guided ${cls.name}-level conceptual problems on ${parsed.topic}.`,
            `Connect real-life applications to upcoming board assessments.`,
          ],
          hookActivity: `Ask students a 3-question diagnostic warmup about ${parsed.topic} from everyday observation before introducing formal rules.`,
          segments: [
            {
              phase: "Warm-Up & Prior Check",
              minutes: hookMins,
              teacherActions: `Recap prerequisite concepts and preview ${parsed.topic} objectives on board.`,
              studentActivity: "Discuss prompt questions in pairs and share 1 intuition.",
            },
            {
              phase: "Core Concept Walkthrough",
              minutes: explainMins,
              teacherActions: `Demonstrate definitions, formulas, and 2 worked examples of ${parsed.topic}.`,
              studentActivity: "Follow structured notes and ask clarifying questions.",
            },
            {
              phase: "Guided Practice & Exit Check",
              minutes: practiceMins,
              teacherActions: "Assign quick MCQ/short problems and review common errors.",
              studentActivity: "Solve 3 practice questions independently and self-check.",
            },
          ],
          homework: `Complete chapter study notes reading and attempt a 5-question Practice Lab quiz on "${parsed.topic}".`,
          differentiationTip:
            "Provide visual summary hints and Flashcards SM-2 deck to learners needing reinforcement; challenge fast finishers with Multi-Select questions.",
          aiGenerated: true,
          provider: "local-pedagogy",
          model: "structured-template",
          requiresReview: true,
        },
        "Structured lesson plan prepared (configure LLM keys for custom generative expansion)"
      );
    }

    const ctx = {
      organizationId: staff.organizationId,
      actorId: staff.id,
      actorRole: staff.role,
      task: "ai-lesson-planner",
      targetType: "Subject",
      targetId: sub._id.toString(),
    };

    const res = await aiRouter.generateJSON(ctx, {
      systemPrompt:
        "You are an experienced school pedagogy coach designing structured classroom lesson plans. Output valid JSON only.",
      prompt: `Create a ${parsed.durationMinutes}-minute ${parsed.teachingStyle} classroom lesson plan.\n\n${wrapDelimitedContext(
        "lesson_request",
        `Class: ${cls.name}\nSubject: ${sub.name}\nTopic: ${parsed.topic}`
      )}\n\nReturn JSON:\n{ "title": string, "objectives": string[], "hookActivity": string, "segments": [{ "phase": string, "minutes": number, "teacherActions": string, "studentActivity": string }], "homework": string, "differentiationTip": string }`,
      schema: LessonPlanSchema,
      temperature: 0.3,
      maxTokens: 1800,
    });

    await recordAiAuditLog({
      ctx,
      action: "AI_LESSON_PLANNER",
      provider: res.provider,
      model: res.model,
      tokensUsed: res.usage.totalTokens,
      latencyMs: res.latencyMs,
      success: true,
      cached: res.cached,
      detail: `Lesson plan: ${parsed.topic}`,
    });

    return ok(
      {
        ...res.data,
        aiGenerated: true,
        provider: res.provider,
        model: res.model,
        requiresReview: true,
      },
      "AI Lesson Plan generated for teacher review"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
