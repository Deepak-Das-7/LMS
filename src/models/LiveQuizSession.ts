import mongoose, { Schema, type Document, type Model } from "mongoose";

export const LIVE_QUIZ_STATUSES = [
  "LOBBY",
  "ACTIVE",
  "QUESTION_ENDED",
  "FINISHED",
] as const;
export type LiveQuizStatus = (typeof LIVE_QUIZ_STATUSES)[number];

export interface ILiveQuizAnswer {
  questionIndex: number;
  selectedOptions: string[];
  isCorrect: boolean;
  pointsAwarded: number;
  answeredAt: Date;
}

export interface ILiveQuizParticipant {
  studentId: mongoose.Types.ObjectId;
  name: string;
  score: number;
  streak: number;
  correctCount: number;
  answers: ILiveQuizAnswer[];
  joinedAt: Date;
}

export interface ILiveQuizSession extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  code: string;
  title: string;
  classId: mongoose.Types.ObjectId;
  subjectId?: mongoose.Types.ObjectId;
  testId?: mongoose.Types.ObjectId;
  hostId: mongoose.Types.ObjectId;
  questionIds: mongoose.Types.ObjectId[];
  questionDurationSeconds: number;
  status: LiveQuizStatus;
  currentQuestionIndex: number;
  questionStartedAt?: Date;
  participants: ILiveQuizParticipant[];
  createdAt: Date;
  updatedAt: Date;
}

const LiveQuizAnswerSchema = new Schema<ILiveQuizAnswer>(
  {
    questionIndex: { type: Number, required: true, min: 0 },
    selectedOptions: { type: [String], default: [] },
    isCorrect: { type: Boolean, default: false },
    pointsAwarded: { type: Number, default: 0 },
    answeredAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const LiveQuizParticipantSchema = new Schema<ILiveQuizParticipant>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    score: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    correctCount: { type: Number, default: 0 },
    answers: { type: [LiveQuizAnswerSchema], default: [] },
    joinedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const LiveQuizSessionSchema = new Schema<ILiveQuizSession>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    code: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
      minlength: 6,
      maxlength: 8,
    },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    classId: { type: Schema.Types.ObjectId, ref: "Class", required: true },
    subjectId: { type: Schema.Types.ObjectId, ref: "Subject" },
    testId: { type: Schema.Types.ObjectId, ref: "Test" },
    hostId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    questionIds: {
      type: [{ type: Schema.Types.ObjectId, ref: "Question" }],
      required: true,
      validate: {
        validator: (v: mongoose.Types.ObjectId[]) =>
          Array.isArray(v) && v.length > 0,
        message: "At least one question is required",
      },
    },
    questionDurationSeconds: { type: Number, default: 25, min: 10, max: 120 },
    status: {
      type: String,
      enum: LIVE_QUIZ_STATUSES,
      default: "LOBBY",
      required: true,
    },
    currentQuestionIndex: { type: Number, default: 0, min: 0 },
    questionStartedAt: { type: Date },
    participants: { type: [LiveQuizParticipantSchema], default: [] },
  },
  { timestamps: true }
);

LiveQuizSessionSchema.index({ code: 1 }, { unique: true });
LiveQuizSessionSchema.index({ organizationId: 1, status: 1, createdAt: -1 });

export const LiveQuizSession: Model<ILiveQuizSession> =
  mongoose.models.LiveQuizSession ||
  mongoose.model<ILiveQuizSession>("LiveQuizSession", LiveQuizSessionSchema);
