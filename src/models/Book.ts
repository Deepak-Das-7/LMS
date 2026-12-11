import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IBook extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  title: string;
  author: string;
  publisher?: string;
  language: string;
  description: string;
  coverImage?: string;
  fileKey: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  classId: mongoose.Types.ObjectId;
  subjectId?: mongoose.Types.ObjectId;
  allowDownload: boolean;
  isRestricted: boolean;
  isPublished: boolean;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema = new Schema<IBook>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: [true, "Organization is required"],
      index: true,
    },
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    author: {
      type: String,
      required: [true, "Author is required"],
      trim: true,
      maxlength: [120, "Author cannot exceed 120 characters"],
    },
    publisher: {
      type: String,
      trim: true,
      maxlength: [120, "Publisher cannot exceed 120 characters"],
    },
    language: {
      type: String,
      default: "English",
      trim: true,
      maxlength: [40, "Language cannot exceed 40 characters"],
    },
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: [3000, "Description cannot exceed 3000 characters"],
    },
    coverImage: {
      type: String,
      trim: true,
    },
    fileKey: {
      type: String,
      required: [true, "PDF file is required"],
      trim: true,
    },
    fileName: {
      type: String,
      required: true,
      trim: true,
    },
    fileSize: {
      type: Number,
      required: true,
    },
    mimeType: {
      type: String,
      required: true,
      default: "application/pdf",
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: "Class",
      required: [true, "Class is required"],
    },
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: "Subject",
    },
    allowDownload: {
      type: Boolean,
      default: true,
      required: true,
    },
    isRestricted: {
      type: Boolean,
      default: false,
      required: true,
    },
    isPublished: {
      type: Boolean,
      default: false,
      required: true,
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

BookSchema.index({ organizationId: 1, classId: 1, isPublished: 1 });
BookSchema.index({ organizationId: 1, classId: 1, subjectId: 1, isPublished: 1 });
BookSchema.index(
  { title: "text", author: "text", description: "text" },
  { language_override: "textSearchLanguage" }
);

export const Book: Model<IBook> =
  mongoose.models.Book || mongoose.model<IBook>("Book", BookSchema);
