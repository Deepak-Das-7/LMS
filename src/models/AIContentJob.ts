import mongoose, { Schema, type Document, type Model } from "mongoose";

export const AI_JOB_STATUSES = [
  "QUEUED",
  "RUNNING",
  "DONE",
  "FAILED",
  "CANCELLED",
] as const;
export type AiJobStatus = (typeof AI_JOB_STATUSES)[number];

export interface IAiJobInput {
  classId: mongoose.Types.ObjectId;
  subjectId: mongoose.Types.ObjectId;
  chapterId?: mongoose.Types.ObjectId;
  chapterTitle: string;
  language: string;
  board: string;
  difficulty: "EASY" | "MEDIUM" | "HARD" | "MIXED";
  notesLength: "SHORT" | "MEDIUM" | "DETAILED";
  mcqCount: number;
  tfCount: number;
  multiSelectCount: number;
  testQuestionCount: number;
  includeVideos: boolean;
  generateDiagrams: boolean;
  experimentalAiVideo: boolean;
  generationMode?: "AI_1GO" | "WEB_FREE";
}

export interface IAiGeneratedOutline {
  chapterTitle: string;
  summary: string;
  learningObjectives: string[];
  sections: Array<{ heading: string; keyPoints: string[] }>;
}

export interface IAiGeneratedQuestionDraft {
  questionText: string;
  type: "MCQ" | "TRUE_FALSE" | "MULTI_SELECT";
  options: Array<{ id: string; text: string }>;
  correctAnswers: string[];
  marks: number;
  negativeMarks: number;
  explanation: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  questionImage?: string;
}

export interface IAiGeneratedVideoDraft {
  title: string;
  description: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  thumbnail?: string;
  duration?: string;
}

export interface IAiGeneratedPayload {
  outline?: IAiGeneratedOutline;
  note?: {
    title: string;
    description: string;
    htmlContent: string;
    thumbnail?: string;
  };
  questions?: IAiGeneratedQuestionDraft[];
  test?: {
    title: string;
    description: string;
    instructions: string;
    durationMinutes: number;
    passingPercentage: number;
  };
  videos?: IAiGeneratedVideoDraft[];
  suggestedVideoQueries?: string[];
  images?: Array<{ label: string; prompt: string; url: string }>;
  webSources?: Array<{
    title: string;
    url: string;
    snippet: string;
    provider: string;
  }>;
}

export interface IAiContentJob extends Omit<Document, "model"> {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  status: AiJobStatus;
  input: IAiJobInput;
  step: string;
  progress: number;
  generatedPayload?: IAiGeneratedPayload;
  provider?: string;
  model?: string;
  tokenUsage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  error?: string;
  idempotencyKey?: string;
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  publishedArtifacts?: {
    chapterId?: mongoose.Types.ObjectId;
    noteId?: mongoose.Types.ObjectId;
    questionIds?: mongoose.Types.ObjectId[];
    testId?: mongoose.Types.ObjectId;
    videoIds?: mongoose.Types.ObjectId[];
  };
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const AiContentJobSchema = new Schema<IAiContentJob>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: AI_JOB_STATUSES,
      default: "QUEUED",
      required: true,
      index: true,
    },
    input: {
      classId: { type: Schema.Types.ObjectId, ref: "Class", required: true },
      subjectId: { type: Schema.Types.ObjectId, ref: "Subject", required: true },
      chapterId: { type: Schema.Types.ObjectId, ref: "Chapter" },
      chapterTitle: { type: String, required: true, trim: true, maxlength: 180 },
      language: { type: String, default: "English", trim: true, maxlength: 40 },
      board: { type: String, default: "CBSE / NCERT", trim: true, maxlength: 80 },
      difficulty: {
        type: String,
        enum: ["EASY", "MEDIUM", "HARD", "MIXED"],
        default: "MIXED",
      },
      notesLength: {
        type: String,
        enum: ["SHORT", "MEDIUM", "DETAILED"],
        default: "MEDIUM",
      },
      mcqCount: { type: Number, default: 6, min: 0, max: 20 },
      tfCount: { type: Number, default: 2, min: 0, max: 10 },
      multiSelectCount: { type: Number, default: 2, min: 0, max: 10 },
      testQuestionCount: { type: Number, default: 10, min: 1, max: 30 },
      includeVideos: { type: Boolean, default: true },
      generateDiagrams: { type: Boolean, default: false },
      experimentalAiVideo: { type: Boolean, default: false },
      generationMode: {
        type: String,
        enum: ["AI_1GO", "WEB_FREE"],
        default: "AI_1GO",
      },
    },
    step: { type: String, default: "QUEUED" },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    generatedPayload: { type: Schema.Types.Mixed },
    provider: { type: String, trim: true },
    model: { type: String, trim: true },
    tokenUsage: {
      promptTokens: { type: Number, default: 0 },
      completionTokens: { type: Number, default: 0 },
      totalTokens: { type: Number, default: 0 },
    },
    error: { type: String, trim: true, maxlength: 1000 },
    idempotencyKey: { type: String, trim: true, maxlength: 120 },
    reviewedBy: { type: Schema.Types.ObjectId, ref: "User" },
    reviewedAt: { type: Date },
    publishedArtifacts: {
      chapterId: { type: Schema.Types.ObjectId, ref: "Chapter" },
      noteId: { type: Schema.Types.ObjectId, ref: "Note" },
      questionIds: [{ type: Schema.Types.ObjectId, ref: "Question" }],
      testId: { type: Schema.Types.ObjectId, ref: "Test" },
      videoIds: [{ type: Schema.Types.ObjectId, ref: "Video" }],
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true, suppressReservedKeysWarning: true }
);

AiContentJobSchema.index({ organizationId: 1, status: 1, createdAt: -1 });
AiContentJobSchema.index(
  { organizationId: 1, idempotencyKey: 1 },
  {
    unique: true,
    partialFilterExpression: {
      idempotencyKey: { $type: "string" },
    },
  }
);

export const AIContentJob: Model<IAiContentJob> =
  mongoose.models.AIContentJob ||
  mongoose.model<IAiContentJob>("AIContentJob", AiContentJobSchema);
