import { connectDB } from "@/lib/db/connect";
import { Note } from "@/models/Note";
import { requireClassAccess, requireOrgContext } from "@/lib/auth/rbac";
import { aiNoteTransformSchema } from "@/lib/validations/nextgen";
import { aiRouter, recordAiAuditLog } from "@/lib/ai/router";
import {
  sanitizeAiHtmlOutput,
  wrapDelimitedContext,
} from "@/lib/ai/guardrails";
import { ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(request: Request, context: RouteContext) {
  try {
    const user = await requireOrgContext();
    const rate = checkRateLimit(`ai-note-transform:${user.id}`, 10, 60_000);
    if (!rate.allowed) {
      return fail(
        `AI Simplify/Translate limit reached. Try again in ${rate.retryAfterSeconds}s.`,
        429
      );
    }

    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid note ID", 400);

    const body = await request.json();
    const parsed = aiNoteTransformSchema.parse(body);

    await connectDB();
    const note = await Note.findOne({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!note) return fail("Note not found", 404);

    await requireClassAccess(user, note.classId.toString());
    if (user.role === ROLES.STUDENT && !note.isPublished) {
      return fail("Note is not published", 403);
    }

    const plainSource = (note.htmlContent || note.description || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 9000);

    if (!plainSource) {
      return fail("Note has no text content to simplify or translate", 400);
    }

    if (!aiRouter.hasAnyLlmConfigured()) {
      const sentences = plainSource
        .split(/(?<=[.!?])\s+/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 25)
        .slice(0, 10);

      const fallbackHtml = sanitizeAiHtmlOutput(
        `<h3>${
          parsed.mode === "TRANSLATE"
            ? `Study Key Takeaways (${note.title})`
            : parsed.readingLevel === "REVISION"
              ? `1-Minute Revision Digest: ${note.title}`
              : `Quick Simple Breakdown: ${note.title}`
        }</h3>
        <p><em>Prepared deterministically from your note content (configure a free Gemini/Groq API key in <code>.env.local</code> for full natural translation &amp; ELI5 rewrites).</em></p>
        <ul>${sentences.map((s) => `<li>${s}</li>`).join("")}</ul>`
      );

      return ok(
        {
          mode: parsed.mode,
          label:
            parsed.mode === "TRANSLATE"
              ? `Key Takeaways Digest (${parsed.targetLanguage} requires LLM key)`
              : `Quick Revision Digest (${parsed.readingLevel})`,
          aiGenerated: true,
          provider: "local-digest",
          model: "extractive",
          htmlContent: fallbackHtml,
        },
        "Prepared study note digest"
      );
    }

    const ctx = {
      organizationId: user.organizationId,
      actorId: user.id,
      actorRole: user.role,
      task:
        parsed.mode === "TRANSLATE"
          ? `ai-note-translate:${parsed.targetLanguage}`
          : `ai-note-simplify:${parsed.readingLevel}`,
      targetType: "Note",
      targetId: note._id.toString(),
    };

    const instruction =
      parsed.mode === "TRANSLATE"
        ? `Translate and clearly adapt the educational study note inside <lms_context> into natural ${parsed.targetLanguage}. Keep technical formulas and key symbols accurate alongside ${parsed.targetLanguage} explanations. Return clean semantic HTML using <h3>, <p>, <ul>, <li>, <strong> ONLY.`
        : parsed.readingLevel === "REVISION"
          ? "Distill the educational note inside <lms_context> into a ultra-crisp 1-minute exam revision cheat sheet with bullet points, key formulas, and common pitfalls. Return semantic HTML using <h3>, <p>, <ul>, <li>, <strong> ONLY."
          : "Explain the educational note inside <lms_context> in friendly, super-simple everyday language (ELI5 / intuition-first) with relatable analogies and clear examples while preserving accuracy. Return semantic HTML using <h3>, <p>, <ul>, <li>, <strong> ONLY.";

    const res = await aiRouter.generateText(ctx, {
      systemPrompt:
        "You are an educational clarity specialist. Never output <script>, <style>, or <iframe> tags. Return clean sanitized HTML fragment only.",
      prompt: `${instruction}\n\n${wrapDelimitedContext(
        "note_content",
        `Title: ${note.title}\n\n${plainSource}`
      )}`,
      temperature: 0.25,
      maxTokens: 2200,
    });

    const sanitizedHtml = sanitizeAiHtmlOutput(res.data);

    await recordAiAuditLog({
      ctx,
      action: "AI_NOTE_TRANSFORM",
      provider: res.provider,
      model: res.model,
      tokensUsed: res.usage.totalTokens,
      latencyMs: res.latencyMs,
      success: true,
      cached: res.cached,
      detail: `${parsed.mode} (${parsed.mode === "TRANSLATE" ? parsed.targetLanguage : parsed.readingLevel})`,
    });

    return ok(
      {
        mode: parsed.mode,
        label:
          parsed.mode === "TRANSLATE"
            ? `Translated (${parsed.targetLanguage})`
            : `Simplified (${parsed.readingLevel})`,
        aiGenerated: true,
        provider: res.provider,
        model: res.model,
        htmlContent: sanitizedHtml,
      },
      "Study note adapted cleanly"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
