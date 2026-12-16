import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ITutorCitation {
  sourceType: "NOTE" | "QUESTION" | "WEB" | "VIDEO";
  sourceId: string;
  title: string;
  href: string;
  snippet: string;
}

export interface ITutorMessage {
  role: "user" | "assistant";
  content: string;
  citations: ITutorCitation[];
  createdAt: Date;
}

export interface ITutorSession extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  title: string;
  subjectId?: mongoose.Types.ObjectId;
  chapterId?: mongoose.Types.ObjectId;
  messages: ITutorMessage[];
  createdAt: Date;
  updatedAt: Date;
}

const TutorCitationSchema = new Schema<ITutorCitation>(
  {
    sourceType: { type: String, enum: ["NOTE", "QUESTION", "WEB", "VIDEO"], required: true },
    sourceId: { type: String, required: true },
    title: { type: String, required: true },
    href: { type: String, required: true },
    snippet: { type: String, default: "" },
  },
  { _id: false }
);

const TutorMessageSchema = new Schema<ITutorMessage>(
  {
    role: { type: String, enum: ["user", "assistant"], required: true },
    content: { type: String, required: true, maxlength: 8000 },
    citations: { type: [TutorCitationSchema], default: [] },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const TutorSessionSchema = new Schema<ITutorSession>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      default: "AI Study Session",
      trim: true,
      maxlength: 140,
    },
    subjectId: { type: Schema.Types.ObjectId, ref: "Subject" },
    chapterId: { type: Schema.Types.ObjectId, ref: "Chapter" },
    messages: { type: [TutorMessageSchema], default: [] },
  },
  { timestamps: true }
);

TutorSessionSchema.index({ organizationId: 1, studentId: 1, updatedAt: -1 });

export const TutorSession: Model<ITutorSession> =
  mongoose.models.TutorSession ||
  mongoose.model<ITutorSession>("TutorSession", TutorSessionSchema);
