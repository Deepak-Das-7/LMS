import mongoose, { Schema, type Document, type Model } from "mongoose";

export const FLASHCARD_SOURCES = ["MANUAL", "NOTE", "WRONG_ANSWER"] as const;
export type FlashcardSource = (typeof FLASHCARD_SOURCES)[number];

export interface IFlashcard extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  front: string;
  back: string;
  sourceType: FlashcardSource;
  sourceId?: mongoose.Types.ObjectId;
  subjectId?: mongoose.Types.ObjectId;
  chapterId?: mongoose.Types.ObjectId;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  nextReviewAt: Date;
  lastReviewedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const FlashcardSchema = new Schema<IFlashcard>(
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
    front: {
      type: String,
      required: true,
      trim: true,
      maxlength: 600,
    },
    back: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    sourceType: {
      type: String,
      enum: FLASHCARD_SOURCES,
      default: "MANUAL",
      required: true,
    },
    sourceId: { type: Schema.Types.ObjectId },
    subjectId: { type: Schema.Types.ObjectId, ref: "Subject" },
    chapterId: { type: Schema.Types.ObjectId, ref: "Chapter" },
    easeFactor: { type: Number, default: 2.5, min: 1.3 },
    intervalDays: { type: Number, default: 0, min: 0 },
    repetitions: { type: Number, default: 0, min: 0 },
    lapses: { type: Number, default: 0, min: 0 },
    nextReviewAt: { type: Date, default: Date.now, index: true },
    lastReviewedAt: { type: Date },
  },
  { timestamps: true }
);

FlashcardSchema.index({ organizationId: 1, studentId: 1, nextReviewAt: 1 });
FlashcardSchema.index({ organizationId: 1, studentId: 1, subjectId: 1 });

export const Flashcard: Model<IFlashcard> =
  mongoose.models.Flashcard ||
  mongoose.model<IFlashcard>("Flashcard", FlashcardSchema);
