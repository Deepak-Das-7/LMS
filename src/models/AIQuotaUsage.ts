import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IProviderUsageCounter {
  requests: number;
  tokens: number;
  failures: number;
}

export interface IAiQuotaUsage extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  dateKey: string; // YYYY-MM-DD (UTC)
  totalRequests: number;
  totalTokens: number;
  byProvider: Record<string, IProviderUsageCounter>;
  updatedAt: Date;
  createdAt: Date;
}

const AIQuotaUsageSchema = new Schema<IAiQuotaUsage>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    dateKey: {
      type: String,
      required: true,
      trim: true,
    },
    totalRequests: { type: Number, default: 0, min: 0 },
    totalTokens: { type: Number, default: 0, min: 0 },
    byProvider: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

AIQuotaUsageSchema.index({ organizationId: 1, dateKey: 1 }, { unique: true });

export const AIQuotaUsage: Model<IAiQuotaUsage> =
  mongoose.models.AIQuotaUsage ||
  mongoose.model<IAiQuotaUsage>("AIQuotaUsage", AIQuotaUsageSchema);
