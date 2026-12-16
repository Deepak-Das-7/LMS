import mongoose, { Schema, type Document, type Model } from "mongoose";
import {
  DIFFICULTY_LEVELS,
  QUESTION_TYPES,
  type DifficultyLevel,
  type QuestionType,
} from "@/constants/roles";

export interface IQuestionOption {
  id: string;
  text: string;
}

export interface IQuestion extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  questionText: string;
  questionImage?: string;
  type: QuestionType;
  options: IQuestionOption[];
  correctAnswers: string[];
  marks: number;
  negativeMarks: number;
  explanation?: string;
  difficulty: DifficultyLevel;
  classId: mongoose.Types.ObjectId;
  subjectId: mongoose.Types.ObjectId;
  chapterId?: mongoose.Types.ObjectId;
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

const QuestionOptionSchema = new Schema<IQuestionOption>(
  {
    id: { type: String, required: true },
    text: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const QuestionSchema = new Schema<IQuestion>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: [true, "Organization is required"],
      index: true,
    },
    questionText: {
      type: String,
      required: [true, "Question text is required"],
      trim: true,
      maxlength: [4000, "Question text cannot exceed 4000 characters"],
    },
    questionImage: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      enum: Object.values(QUESTION_TYPES),
      default: QUESTION_TYPES.MCQ,
      required: true,
    },
    options: {
      type: [QuestionOptionSchema],
      required: true,
      validate: {
        validator: (v: IQuestionOption[]) => Array.isArray(v) && v.length >= 2,
        message: "A question must have at least 2 options",
      },
    },
    correctAnswers: {
      type: [String],
      required: true,
      select: false,
      validate: {
        validator: (v: string[]) => Array.isArray(v) && v.length >= 1,
        message: "At least one correct answer is required",
      },
    },
    marks: {
      type: Number,
      required: true,
      min: [0.25, "Marks must be positive"],
      default: 1,
    },
    negativeMarks: {
      type: Number,
      required: true,
      min: [0, "Negative marks cannot be less than 0"],
      default: 0,
    },
    explanation: {
      type: String,
      trim: true,
      maxlength: [3000, "Explanation cannot exceed 3000 characters"],
    },
    difficulty: {
      type: String,
      enum: Object.values(DIFFICULTY_LEVELS),
      default: DIFFICULTY_LEVELS.MEDIUM,
      required: true,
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

QuestionSchema.index({ organizationId: 1, classId: 1, subjectId: 1, chapterId: 1 });
QuestionSchema.index({ organizationId: 1, subjectId: 1, chapterId: 1, difficulty: 1 });
QuestionSchema.index({ questionText: "text" });

export const Question: Model<IQuestion> =
  mongoose.models.Question ||
  mongoose.model<IQuestion>("Question", QuestionSchema);
