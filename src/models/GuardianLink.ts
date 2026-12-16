import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IGuardianLink extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  guardianName: string;
  guardianEmail?: string;
  tokenHash: string;
  isActive: boolean;
  expiresAt: Date;
  lastAccessedAt?: Date;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const GuardianLinkSchema = new Schema<IGuardianLink>(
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
    guardianName: {
      type: String,
      required: [true, "Guardian name is required"],
      trim: true,
      maxlength: [100, "Guardian name cannot exceed 100 characters"],
    },
    guardianEmail: {
      type: String,
      lowercase: true,
      trim: true,
      maxlength: 140,
    },
    tokenHash: {
      type: String,
      required: true,
      unique: true,
      select: false,
    },
    isActive: {
      type: Boolean,
      default: true,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    lastAccessedAt: {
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

GuardianLinkSchema.index({ organizationId: 1, studentId: 1, isActive: 1 });

export const GuardianLink: Model<IGuardianLink> =
  mongoose.models.GuardianLink ||
  mongoose.model<IGuardianLink>("GuardianLink", GuardianLinkSchema);
