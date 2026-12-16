import mongoose, { Schema, type Document, type Model } from "mongoose";
import {
  ENROLLMENT_STATUS,
  REVISION_CONFIDENCE,
  type EnrollmentStatus,
  type RevisionConfidence,
} from "@/constants/roles";

export interface IChapterConfidenceEntry {
  chapterId: mongoose.Types.ObjectId;
  status: RevisionConfidence;
  updatedAt: Date;
}

export interface IEnrollment extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  classId: mongoose.Types.ObjectId;
  status: EnrollmentStatus;
  enrolledBy?: mongoose.Types.ObjectId;
  completedVideos: mongoose.Types.ObjectId[];
  completedNotes: mongoose.Types.ObjectId[];
  chapterConfidence?: IChapterConfidenceEntry[];
  enrolledAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const EnrollmentSchema = new Schema<IEnrollment>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: [true, "Organization is required"],
      index: true,
    },
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Student is required"],
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: "Class",
      required: [true, "Class is required"],
    },
    status: {
      type: String,
      enum: Object.values(ENROLLMENT_STATUS),
      default: ENROLLMENT_STATUS.ACTIVE,
      required: true,
    },
    enrolledBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    completedVideos: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
      },
    ],
    completedNotes: [
      {
        type: Schema.Types.ObjectId,
        ref: "Note",
      },
    ],
    chapterConfidence: [
      {
        chapterId: {
          type: Schema.Types.ObjectId,
          ref: "Chapter",
          required: true,
        },
        status: {
          type: String,
          enum: Object.values(REVISION_CONFIDENCE),
          required: true,
        },
        updatedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    enrolledAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

EnrollmentSchema.index(
  { organizationId: 1, studentId: 1, classId: 1 },
  { unique: true }
);
EnrollmentSchema.index({ organizationId: 1, classId: 1, status: 1 });
EnrollmentSchema.index({ organizationId: 1, studentId: 1, status: 1 });

export const Enrollment: Model<IEnrollment> =
  mongoose.models.Enrollment ||
  mongoose.model<IEnrollment>("Enrollment", EnrollmentSchema);
