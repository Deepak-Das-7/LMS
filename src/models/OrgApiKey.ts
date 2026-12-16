import mongoose, { Schema, type Document, type Model } from "mongoose";

export const API_KEY_SCOPES = [
  "catalog:read",
  "analytics:read",
  "webhooks:write",
] as const;
export type ApiKeyScope = (typeof API_KEY_SCOPES)[number];

export interface IOrgApiKey extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  name: string;
  keyPrefix: string;
  keyHash: string;
  scopes: ApiKeyScope[];
  isActive: boolean;
  lastUsedAt?: Date;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const OrgApiKeySchema = new Schema<IOrgApiKey>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: [true, "Organization is required"],
      index: true,
    },
    name: {
      type: String,
      required: [true, "API key label is required"],
      trim: true,
      maxlength: [100, "Label cannot exceed 100 characters"],
    },
    keyPrefix: {
      type: String,
      required: true,
      trim: true,
    },
    keyHash: {
      type: String,
      required: true,
      unique: true,
      select: false,
    },
    scopes: {
      type: [String],
      enum: API_KEY_SCOPES,
      default: ["catalog:read"],
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      required: true,
    },
    lastUsedAt: {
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

OrgApiKeySchema.index({ organizationId: 1, isActive: 1, createdAt: -1 });

export const OrgApiKey: Model<IOrgApiKey> =
  mongoose.models.OrgApiKey ||
  mongoose.model<IOrgApiKey>("OrgApiKey", OrgApiKeySchema);
