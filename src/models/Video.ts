import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IVideo extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  thumbnail?: string;
  sequence: number;
  duration?: string;
  classId: mongoose.Types.ObjectId;
  subjectId: mongoose.Types.ObjectId;
  chapterId: mongoose.Types.ObjectId;
  isPublished: boolean;
  aiGenerated?: boolean;
  aiModel?: string;
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const VideoSchema = new Schema<IVideo>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: [true, "Organization is required"],
      index: true,
    },
    title: {
      type: String,
      required: [true, "Video title is required"],
      trim: true,
      maxlength: [180, "Title cannot exceed 180 characters"],
    },
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    youtubeUrl: {
      type: String,
      required: [true, "YouTube URL is required"],
      trim: true,
    },
    youtubeVideoId: {
      type: String,
      required: [true, "YouTube Video ID is required"],
      trim: true,
      match: [/^[a-zA-Z0-9_-]{11}$/, "Invalid YouTube video ID"],
    },
    thumbnail: {
      type: String,
      trim: true,
    },
    sequence: {
      type: Number,
      default: 1,
      required: true,
    },
    duration: {
      type: String,
      trim: true,
      maxlength: 20,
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

VideoSchema.index({ organizationId: 1, chapterId: 1, sequence: 1, isPublished: 1 });
VideoSchema.index({ organizationId: 1, classId: 1, subjectId: 1, isPublished: 1 });
VideoSchema.index({ title: "text", description: "text" });

export const Video: Model<IVideo> =
  mongoose.models.Video || mongoose.model<IVideo>("Video", VideoSchema);
