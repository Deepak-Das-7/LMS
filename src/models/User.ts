import mongoose, { Schema, type Document, type Model } from "mongoose";
import { ROLES, USER_STATUS, type UserRole, type UserStatus } from "@/constants/roles";

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId?: mongoose.Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  enrollmentNumber?: string;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      index: true,
      required: function (this: IUser) {
        return this.role !== ROLES.SUPER_ADMIN;
      },
    },
    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"],
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: Object.values(ROLES),
      default: ROLES.STUDENT,
      required: true,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 20,
    },
    avatar: {
      type: String,
      trim: true,
    },
    enrollmentNumber: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: Object.values(USER_STATUS),
      default: USER_STATUS.ACTIVE,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

UserSchema.index({ organizationId: 1, email: 1 }, { unique: true });
UserSchema.index(
  { organizationId: 1, enrollmentNumber: 1 },
  {
    unique: true,
    partialFilterExpression: { enrollmentNumber: { $type: "string" } },
  }
);
UserSchema.index({ organizationId: 1, role: 1, status: 1 });
UserSchema.index({ name: "text", email: "text", enrollmentNumber: "text" });

export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
