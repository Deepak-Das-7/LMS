import mongoose, { Schema, type Document, type Model } from "mongoose";
import { ATTEMPT_STATUS, type AttemptStatus } from "@/constants/roles";

export interface IAttemptAnswer {
  questionId: mongoose.Types.ObjectId;
  selectedOptions: string[];
  markedForReview: boolean;
}

export interface ITestAttempt extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  testId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  attemptNumber: number;
  questionOrder: mongoose.Types.ObjectId[];
  answers: IAttemptAnswer[];
  status: AttemptStatus;
  startedAt: Date;
  expiresAt: Date;
  submittedAt?: Date;
  timeTakenSeconds: number;
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  isPassed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AttemptAnswerSchema = new Schema<IAttemptAnswer>(
  {
    questionId: {
      type: Schema.Types.ObjectId,
      ref: "Question",
      required: true,
    },
    selectedOptions: {
      type: [String],
      default: [],
    },
    markedForReview: {
      type: Boolean,
      default: false,
    },
  },
  { _id: false }
);

const TestAttemptSchema = new Schema<ITestAttempt>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: [true, "Organization is required"],
      index: true,
    },
    testId: {
      type: Schema.Types.ObjectId,
      ref: "Test",
      required: true,
    },
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    attemptNumber: {
      type: Number,
      required: true,
      min: 1,
    },
    questionOrder: [
      {
        type: Schema.Types.ObjectId,
        ref: "Question",
      },
    ],
    answers: {
      type: [AttemptAnswerSchema],
      default: [],
    },
    status: {
      type: String,
      enum: Object.values(ATTEMPT_STATUS),
      default: ATTEMPT_STATUS.IN_PROGRESS,
      required: true,
    },
    startedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    submittedAt: {
      type: Date,
    },
    timeTakenSeconds: {
      type: Number,
      default: 0,
    },
    totalQuestions: {
      type: Number,
      default: 0,
    },
    attemptedCount: {
      type: Number,
      default: 0,
    },
    correctCount: {
      type: Number,
      default: 0,
    },
    incorrectCount: {
      type: Number,
      default: 0,
    },
    unansweredCount: {
      type: Number,
      default: 0,
    },
    totalMarks: {
      type: Number,
      default: 0,
    },
    obtainedMarks: {
      type: Number,
      default: 0,
    },
    percentage: {
      type: Number,
      default: 0,
    },
    isPassed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

TestAttemptSchema.index(
  { organizationId: 1, testId: 1, studentId: 1, attemptNumber: 1 },
  { unique: true }
);
TestAttemptSchema.index({ organizationId: 1, studentId: 1, status: 1, submittedAt: -1 });
TestAttemptSchema.index({ organizationId: 1, testId: 1, status: 1, submittedAt: -1 });

export const TestAttempt: Model<ITestAttempt> =
  mongoose.models.TestAttempt ||
  mongoose.model<ITestAttempt>("TestAttempt", TestAttemptSchema);
