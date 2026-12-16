import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { AIContentJob } from "@/models/AIContentJob";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Question } from "@/models/Question";
import { Test } from "@/models/Test";
import { Video } from "@/models/Video";
import { requireRole } from "@/lib/auth/rbac";
import { NOTE_TYPES, STAFF_ROLES, TEST_STATUS } from "@/constants/roles";
import { publishAiContentJobSchema } from "@/lib/validations/nextgen";
import { sanitizeAiHtmlOutput } from "@/lib/ai/guardrails";
import { recordAiAuditLog } from "@/lib/ai/router";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(request: Request, context: RouteContext) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid AI job ID", 400);

    const body = await request.json().catch(() => ({}));
    const parsed = publishAiContentJobSchema.parse(body);

    await connectDB();

    const job = await AIContentJob.findOne({
      _id: id,
      organizationId: staff.organizationId,
    });
    if (!job) return fail("AI Content job not found", 404);
    if (job.status !== "DONE") {
      return fail("Only completed AI jobs can be reviewed and published", 400);
    }

    const basePayload = job.generatedPayload || {};
    const noteDraft = parsed.payload?.note || basePayload.note;
    const questionDrafts = parsed.payload?.questions || basePayload.questions || [];
    const testDraft = parsed.payload?.test || basePayload.test;
    const videoDrafts = parsed.payload?.videos || basePayload.videos || [];

    const orgId = staff.organizationId;
    const classId = job.input.classId.toString();
    const subjectId = job.input.subjectId.toString();
    const now = new Date();
    const jobModelStr = String(job.get("model") || "");
    const aiModelTag = jobModelStr
      ? `${job.provider || "ai"}:${jobModelStr}`
      : job.provider || "ai";

    // Guardrail: never silently overwrite or duplicate content inside an existing chapter without confirmation
    let targetChapterId = job.input.chapterId?.toString();
    if (targetChapterId) {
      const [existingNoteCount, existingTestCount] = await Promise.all([
        Note.countDocuments({
          organizationId: orgId,
          chapterId: targetChapterId,
        }),
        Test.countDocuments({
          organizationId: orgId,
          chapterIds: targetChapterId,
        }),
      ]);

      if ((existingNoteCount > 0 || existingTestCount > 0) && !parsed.overwriteExisting) {
        return fail(
          `Selected chapter already contains ${existingNoteCount} note(s) and ${existingTestCount} test(s). Check "Confirm replace / append to existing chapter content" before saving.`,
          409
        );
      }
    }

    // 1) Resolve or insert Chapter strictly under organizationId + subjectId
    if (!targetChapterId) {
      const existingChapterCount = await Chapter.countDocuments({
        organizationId: orgId,
        subjectId,
      });
      const createdChapter = await Chapter.create({
        organizationId: orgId,
        title: job.input.chapterTitle,
        description: basePayload.outline?.summary || "",
        order: existingChapterCount + 1,
        classId,
        subjectId,
        isPublished: Boolean(parsed.publishImmediately),
        aiGenerated: true,
        aiModel: aiModelTag,
        reviewedBy: staff.id,
        reviewedAt: now,
        createdBy: staff.id,
      });
      targetChapterId = createdChapter._id.toString();
    }

    // Optional clean replacement of previous AI drafts inside this chapter when overwrite confirmed
    if (parsed.overwriteExisting && targetChapterId) {
      await Promise.all([
        Note.deleteMany({
          organizationId: orgId,
          chapterId: targetChapterId,
          aiGenerated: true,
        }),
        Question.deleteMany({
          organizationId: orgId,
          chapterId: targetChapterId,
          aiGenerated: true,
        }),
      ]);
    }

    // 2) Insert Note (type HTML, defaults isPublished=false pending explicit release)
    let createdNoteId: mongoose.Types.ObjectId | undefined;
    if (noteDraft?.htmlContent) {
      const safeHtml = sanitizeAiHtmlOutput(noteDraft.htmlContent);
      const createdNote = await Note.create({
        organizationId: orgId,
        title: noteDraft.title,
        description: noteDraft.description || "",
        type: NOTE_TYPES.HTML,
        htmlContent: safeHtml,
        ...(noteDraft.thumbnail ? { thumbnail: noteDraft.thumbnail } : {}),
        classId,
        subjectId,
        chapterId: targetChapterId,
        isPublished: Boolean(parsed.publishImmediately),
        allowDownload: true,
        aiGenerated: true,
        aiModel: aiModelTag,
        reviewedBy: staff.id,
        reviewedAt: now,
        createdBy: staff.id,
      });
      createdNoteId = createdNote._id;
    }

    // 3) Insert Questions in order
    const createdQuestionIds: mongoose.Types.ObjectId[] = [];
    let totalMarksSum = 0;

    for (const q of questionDrafts) {
      const validOptionIds = new Set(q.options.map((o) => o.id));
      const cleanCorrect = q.correctAnswers.filter((a) => validOptionIds.has(a));
      const doc = await Question.create({
        organizationId: orgId,
        questionText: q.questionText,
        ...(q.questionImage ? { questionImage: q.questionImage } : {}),
        type: q.type,
        options: q.options,
        correctAnswers:
          cleanCorrect.length > 0 ? cleanCorrect : [q.options[0].id],
        marks: q.marks || 1,
        negativeMarks: q.negativeMarks || 0,
        explanation: q.explanation || "",
        difficulty: q.difficulty || "MEDIUM",
        classId,
        subjectId,
        chapterId: targetChapterId,
        aiGenerated: true,
        aiModel: aiModelTag,
        reviewedBy: staff.id,
        reviewedAt: now,
        createdBy: staff.id,
      });
      createdQuestionIds.push(doc._id);
    }

    // 4) Insert Test (status DRAFT by default)
    let createdTestId: mongoose.Types.ObjectId | undefined;
    if (testDraft && createdQuestionIds.length > 0) {
      const subsetIds = createdQuestionIds.slice(
        0,
        Math.min(job.input.testQuestionCount, createdQuestionIds.length)
      );
      totalMarksSum = questionDrafts
        .slice(0, subsetIds.length)
        .reduce((acc, q) => acc + (q.marks || 1), 0);
      const passingMarks = Math.max(
        1,
        Math.round((totalMarksSum * (testDraft.passingPercentage || 40)) / 100)
      );

      const createdTest = await Test.create({
        organizationId: orgId,
        title: testDraft.title,
        description: testDraft.description || "",
        instructions:
          testDraft.instructions ||
          "Review carefully before starting. AI-generated draft assessment.",
        classId,
        subjectId,
        chapterIds: [targetChapterId],
        questionIds: subsetIds,
        totalMarks: totalMarksSum,
        passingMarks,
        durationMinutes: testDraft.durationMinutes || 20,
        startDate: now,
        endDate: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
        maxAttempts: 2,
        enableNegativeMarking: false,
        shuffleQuestions: true,
        showResultsImmediately: true,
        allowAnswerReview: true,
        status: parsed.publishImmediately ? TEST_STATUS.PUBLISHED : TEST_STATUS.DRAFT,
        aiGenerated: true,
        aiModel: aiModelTag,
        reviewedBy: staff.id,
        reviewedAt: now,
        createdBy: staff.id,
      });
      createdTestId = createdTest._id;
    }

    // 5) Insert real verified Videos (valid 11-char youtubeVideoId only)
    const createdVideoIds: mongoose.Types.ObjectId[] = [];
    const existingVidCount = await Video.countDocuments({
      organizationId: orgId,
      chapterId: targetChapterId,
    });

    for (let idx = 0; idx < videoDrafts.length; idx += 1) {
      const v = videoDrafts[idx];
      if (!/^[a-zA-Z0-9_-]{11}$/.test(v.youtubeVideoId)) continue;
      const vidDoc = await Video.create({
        organizationId: orgId,
        title: v.title,
        description: v.description || "",
        youtubeUrl: v.youtubeUrl,
        youtubeVideoId: v.youtubeVideoId,
        ...(v.thumbnail ? { thumbnail: v.thumbnail } : {}),
        sequence: existingVidCount + idx + 1,
        ...(v.duration ? { duration: v.duration } : {}),
        classId,
        subjectId,
        chapterId: targetChapterId,
        isPublished: Boolean(parsed.publishImmediately),
        aiGenerated: true,
        aiModel: aiModelTag,
        reviewedBy: staff.id,
        reviewedAt: now,
        createdBy: staff.id,
      });
      createdVideoIds.push(vidDoc._id);
    }

    job.reviewedBy = new mongoose.Types.ObjectId(staff.id);
    job.reviewedAt = now;
    job.publishedArtifacts = {
      chapterId: new mongoose.Types.ObjectId(targetChapterId),
      ...(createdNoteId ? { noteId: createdNoteId } : {}),
      questionIds: createdQuestionIds,
      ...(createdTestId ? { testId: createdTestId } : {}),
      videoIds: createdVideoIds,
    };
    await job.save();

    await recordAiAuditLog({
      ctx: {
        organizationId: orgId,
        actorId: staff.id,
        actorRole: staff.role,
        task: "ai-content-publish",
        targetType: "Chapter",
        targetId: targetChapterId,
      },
      action: "CONTENT_JOB_PUBLISH",
      provider: job.provider || "router",
      model: String(job.get("model") || ""),
      success: true,
      detail: `Saved ${createdNoteId ? "1 note, " : ""}${createdQuestionIds.length} questions, ${createdTestId ? "1 test" : "0 tests"}, ${createdVideoIds.length} videos (published=${Boolean(
        parsed.publishImmediately
      )})`,
    });

    return ok(
      {
        chapterId: targetChapterId,
        noteId: createdNoteId?.toString(),
        questionCount: createdQuestionIds.length,
        testId: createdTestId?.toString(),
        videoCount: createdVideoIds.length,
        publishedLive: Boolean(parsed.publishImmediately),
      },
      parsed.publishImmediately
        ? "AI content reviewed and published live to the chapter!"
        : "AI content reviewed and saved safely as drafts (Notes unpublished, Test DRAFT)."
    );
  } catch (error) {
    return handleApiError(error);
  }
}
