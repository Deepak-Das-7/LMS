import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IAiAuditLog extends Omit<Document, "model"> {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  actorId?: mongoose.Types.ObjectId;
  actorRole: string;
  action:
    | "CONTENT_JOB_CREATE"
    | "CONTENT_JOB_COMPLETE"
    | "CONTENT_JOB_FAIL"
    | "CONTENT_JOB_CANCEL"
    | "CONTENT_JOB_PUBLISH"
    | "SYLLABUS_DISCOVER"
    | "BATCH_JOB_CREATE"
    | "AI_TUTOR_QUERY"
    | "AI_TUTOR_REFUSAL"
    | "AI_QUIZ_GENERATE"
    | "AI_FLASHCARDS_GENERATE"
    | "AI_STUDY_PLANNER"
    | "AI_NOTE_TRANSFORM"
    | "AI_LESSON_PLANNER"
    | "AI_TEST_INSIGHTS"
    | "AI_TTS"
    | "AI_QUOTA_BLOCKED";
  provider: string;
  model: string;
  targetType?: string;
  targetId?: string;
  tokensUsed: number;
  latencyMs: number;
  success: boolean;
  cached: boolean;
  detail?: string;
  createdAt: Date;
}

const AIAuditLogSchema = new Schema<IAiAuditLog>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    actorId: { type: Schema.Types.ObjectId, ref: "User" },
    actorRole: { type: String, required: true, trim: true },
    action: { type: String, required: true, trim: true, index: true },
    provider: { type: String, required: true, trim: true },
    model: { type: String, default: "", trim: true },
    targetType: { type: String, trim: true },
    targetId: { type: String, trim: true },
    tokensUsed: { type: Number, default: 0 },
    latencyMs: { type: Number, default: 0 },
    success: { type: Boolean, default: true },
    cached: { type: Boolean, default: false },
    detail: { type: String, trim: true, maxlength: 400 },
  },
  { timestamps: { createdAt: true, updatedAt: false }, suppressReservedKeysWarning: true }
);

AIAuditLogSchema.index({ organizationId: 1, createdAt: -1 });

export const AIAuditLog: Model<IAiAuditLog> =
  mongoose.models.AIAuditLog ||
  mongoose.model<IAiAuditLog>("AIAuditLog", AIAuditLogSchema);
