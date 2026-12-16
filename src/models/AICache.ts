import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IAiCache extends Omit<Document, "model"> {
  _id: mongoose.Types.ObjectId;
  cacheKey: string;
  task: string;
  provider: string;
  model: string;
  payload: unknown;
  expiresAt: Date;
  createdAt: Date;
}

const AICacheSchema = new Schema<IAiCache>(
  {
    cacheKey: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    task: { type: String, required: true, trim: true },
    provider: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },
    payload: { type: Schema.Types.Mixed, required: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true, suppressReservedKeysWarning: true }
);

AICacheSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const AICache: Model<IAiCache> =
  mongoose.models.AICache ||
  mongoose.model<IAiCache>("AICache", AICacheSchema);
