import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { AIContentJob, type IAiGeneratedPayload } from "@/models/AIContentJob";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Question } from "@/models/Question";
import { Test } from "@/models/Test";
import { Video } from "@/models/Video";
import { NOTE_TYPES, TEST_STATUS } from "@/constants/roles";
import { sanitizeAiHtmlOutput } from "@/lib/ai/guardrails";
import { recordAiAuditLog } from "@/lib/ai/router";
import { ApiHttpError } from "@/lib/utils/api-response";
import type { SessionUser } from "@/types";

export interface PublishOverridePayload {
  note?: {
    title: string;
    description: string;
    htmlContent: string;
    thumbnail?: string;
  };
  questions?: Array<{
    questionText: string;
    type: "MCQ" | "TRUE_FALSE" | "MULTI_SELECT";
    options: Array<{ id: string; text: string }>;
    correctAnswers: string[];
    marks: number;
    negativeMarks: number;
    explanation: string;
    difficulty: "EASY" | "MEDIUM" | "HARD";
    questionImage?: string;
  }>;
  test?: {
    title: string;
    description: string;
    instructions: string;
    durationMinutes: number;
    passingPercentage: number;
  };
  videos?: Array<{
    title: string;
    description: string;
    youtubeUrl: string;
    youtubeVideoId: string;
    thumbnail?: string;
    duration?: string;
  }>;
}

/**
 * Shared atomic-order publisher used by both single-job publish and batch-publish endpoints.
 * Enforces organizationId scoping, aiGenerated/reviewedBy tags, unique slugs, and overwrite checks.
 */
export async function publishReviewedAiJob(params: {
  staff: SessionUser;
  jobId: string;
  overwriteExisting: boolean;
  publishImmediately: boolean;
  overridePayload?: PublishOverridePayload;
}) {
  const { staff, jobId, overwriteExisting, publishImmediately, overridePayload } = params;
  await connectDB();

  const job = await AIContentJob.findOne({
    _id: jobId,
    organizationId: staff.organizationId,
  });
  if (!job) throw new ApiHttpError("AI Content job not found", 404);
  if (job.status !== "DONE") {
    throw new ApiHttpError(
      "Only completed AI jobs can be reviewed and published",
      400
    );
  }

  const basePayload = (job.generatedPayload || {}) as IAiGeneratedPayload;
  const noteDraft = overridePayload?.note || basePayload.note;
  const questionDrafts =
    overridePayload?.questions || basePayload.questions || [];
  const testDraft = overridePayload?.test || basePayload.test;
  const videoDrafts = overridePayload?.videos || basePayload.videos || [];

  const orgId = staff.organizationId;
  const classId = job.input.classId.toString();
  const subjectId = job.input.subjectId.toString();
  const now = new Date();
  const jobModelStr = String(job.get("model") || "");
  const aiModelTag = jobModelStr
    ? `${job.provider || "ai"}:${jobModelStr}`
    : job.provider || "ai";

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

    if (
      (existingNoteCount > 0 || existingTestCount > 0) &&
      !overwriteExisting
    ) {
      throw new ApiHttpError(
        `Chapter "${job.input.chapterTitle}" already contains ${existingNoteCount} note(s) and ${existingTestCount} test(s). Confirm replace/append before saving.`,
        409
      );
    }
  }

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
      isPublished: Boolean(publishImmediately),
      aiGenerated: true,
      aiModel: aiModelTag,
      reviewedBy: staff.id,
      reviewedAt: now,
      createdBy: staff.id,
    });
    targetChapterId = createdChapter._id.toString();
  } else if (publishImmediately) {
    await Chapter.updateOne(
      { _id: targetChapterId, organizationId: orgId },
      { isPublished: true, reviewedBy: staff.id, reviewedAt: now }
    );
  }

  if (overwriteExisting && targetChapterId) {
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
      isPublished: Boolean(publishImmediately),
      allowDownload: true,
      aiGenerated: true,
      aiModel: aiModelTag,
      reviewedBy: staff.id,
      reviewedAt: now,
      createdBy: staff.id,
    });
    createdNoteId = createdNote._id;
  }

  const createdQuestionIds: mongoose.Types.ObjectId[] = [];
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

  let createdTestId: mongoose.Types.ObjectId | undefined;
  if (testDraft && createdQuestionIds.length > 0) {
    const subsetIds = createdQuestionIds.slice(
      0,
      Math.min(job.input.testQuestionCount, createdQuestionIds.length)
    );
    const totalMarksSum = questionDrafts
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
      status: publishImmediately ? TEST_STATUS.PUBLISHED : TEST_STATUS.DRAFT,
      aiGenerated: true,
      aiModel: aiModelTag,
      reviewedBy: staff.id,
      reviewedAt: now,
      createdBy: staff.id,
    });
    createdTestId = createdTest._id;
  }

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
      isPublished: Boolean(publishImmediately),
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
    model: jobModelStr,
    success: true,
    detail: `Saved ${createdNoteId ? "1 note, " : ""}${createdQuestionIds.length} questions, ${
      createdTestId ? "1 test" : "0 tests"
    }, ${createdVideoIds.length} videos (published=${Boolean(publishImmediately)})`,
  });

  return {
    chapterId: targetChapterId,
    noteId: createdNoteId?.toString(),
    questionCount: createdQuestionIds.length,
    testId: createdTestId?.toString(),
    videoCount: createdVideoIds.length,
    publishedLive: Boolean(publishImmediately),
  };
}
