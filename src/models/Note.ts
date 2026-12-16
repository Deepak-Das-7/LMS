import mongoose, { Schema, type Document, type Model } from "mongoose";
import { NOTE_TYPES, type NoteType } from "@/constants/roles";

export interface INote extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  type: NoteType;
  htmlContent?: string;
  fileKey?: string;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  thumbnail?: string;
  classId: mongoose.Types.ObjectId;
  subjectId: mongoose.Types.ObjectId;
  chapterId: mongoose.Types.ObjectId;
  isPublished: boolean;
  allowDownload: boolean;
  aiGenerated?: boolean;
  aiModel?: string;
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  embedding?: number[];
  embeddingModel?: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const NoteSchema = new Schema<INote>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: [true, "Organization is required"],
      index: true,
    },
    title: {
      type: String,
      required: [true, "Note title is required"],
      trim: true,
      maxlength: [180, "Title cannot exceed 180 characters"],
    },
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    type: {
      type: String,
      enum: Object.values(NOTE_TYPES),
      required: true,
      default: NOTE_TYPES.PDF,
    },
    htmlContent: {
      type: String,
    },
    fileKey: {
      type: String,
      trim: true,
    },
    fileName: {
      type: String,
      trim: true,
    },
    fileSize: {
      type: Number,
    },
    mimeType: {
      type: String,
      trim: true,
    },
    thumbnail: {
      type: String,
      trim: true,
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: "Class",
      required: [true, "Class is required"],
    },
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: "Subject",
      required: [true, "Subject is required"],
    },
    chapterId: {
      type: Schema.Types.ObjectId,
      ref: "Chapter",
      required: [true, "Chapter is required"],
    },
    isPublished: {
      type: Boolean,
      default: false,
      required: true,
    },
    allowDownload: {
      type: Boolean,
      default: true,
      required: true,
    },
    aiGenerated: {
      type: Boolean,
      default: false,
    },
    aiModel: {
      type: String,
      trim: true,
    },
    reviewedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    reviewedAt: {
      type: Date,
    },
    embedding: {
      type: [Number],
      select: false,
    },
    embeddingModel: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

NoteSchema.index({ organizationId: 1, chapterId: 1, isPublished: 1, createdAt: -1 });
NoteSchema.index({ organizationId: 1, classId: 1, subjectId: 1, isPublished: 1 });
NoteSchema.index({ title: "text", description: "text" });

export const Note: Model<INote> =
  mongoose.models.Note || mongoose.model<INote>("Note", NoteSchema);
