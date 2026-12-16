import mongoose, { Schema, type Document, type Model } from "mongoose";
import { TEST_STATUS, type TestStatus } from "@/constants/roles";

export interface ITest extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  instructions: string;
  classId: mongoose.Types.ObjectId;
  subjectId: mongoose.Types.ObjectId;
  chapterIds: mongoose.Types.ObjectId[];
  questionIds: mongoose.Types.ObjectId[];
  totalMarks: number;
  passingMarks: number;
  durationMinutes: number;
  startDate: Date;
  endDate: Date;
  maxAttempts: number;
  enableNegativeMarking: boolean;
  shuffleQuestions: boolean;
  showResultsImmediately: boolean;
  allowAnswerReview: boolean;
  status: TestStatus;
  aiGenerated?: boolean;
  aiModel?: string;
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const TestSchema = new Schema<ITest>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: [true, "Organization is required"],
      index: true,
    },
    title: {
      type: String,
      required: [true, "Test title is required"],
      trim: true,
      maxlength: [180, "Title cannot exceed 180 characters"],
    },
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    instructions: {
      type: String,
      default:
        "Read each question carefully. Your answers are saved automatically. The test will auto-submit when the timer expires.",
      trim: true,
      maxlength: [4000, "Instructions cannot exceed 4000 characters"],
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
    chapterIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "Chapter",
      },
    ],
    questionIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "Question",
      },
    ],
    totalMarks: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    passingMarks: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    durationMinutes: {
      type: Number,
      required: true,
      min: [1, "Duration must be at least 1 minute"],
      max: [360, "Duration cannot exceed 360 minutes"],
      default: 30,
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: Date,
      required: [true, "End date is required"],
    },
    maxAttempts: {
      type: Number,
      required: true,
      min: [1, "Maximum attempts must be at least 1"],
      max: [20, "Maximum attempts cannot exceed 20"],
      default: 1,
    },
    enableNegativeMarking: {
      type: Boolean,
      default: false,
      required: true,
    },
    shuffleQuestions: {
      type: Boolean,
      default: false,
      required: true,
    },
    showResultsImmediately: {
      type: Boolean,
      default: true,
      required: true,
    },
    allowAnswerReview: {
      type: Boolean,
      default: true,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(TEST_STATUS),
      default: TEST_STATUS.DRAFT,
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

TestSchema.index({ organizationId: 1, classId: 1, status: 1, startDate: 1, endDate: 1 });
TestSchema.index({ organizationId: 1, subjectId: 1, status: 1 });
TestSchema.index({ title: "text", description: "text" });

export const Test: Model<ITest> =
  mongoose.models.Test || mongoose.model<ITest>("Test", TestSchema);
