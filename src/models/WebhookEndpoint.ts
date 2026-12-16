import mongoose, { Schema, type Document, type Model } from "mongoose";

export const WEBHOOK_EVENTS = ["test.submitted", "note.published"] as const;
export type WebhookEventName = (typeof WEBHOOK_EVENTS)[number];

export interface IWebhookEndpoint extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  name: string;
  url: string;
  events: WebhookEventName[];
  encryptedSecret: string;
  secretPreview: string;
  isActive: boolean;
  lastDeliveredAt?: Date;
  lastStatusCode?: number;
  lastError?: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const WebhookEndpointSchema = new Schema<IWebhookEndpoint>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: [true, "Organization is required"],
      index: true,
    },
    name: {
      type: String,
      required: [true, "Webhook name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    url: {
      type: String,
      required: [true, "Webhook URL is required"],
      trim: true,
      maxlength: [500, "URL cannot exceed 500 characters"],
    },
    events: {
      type: [String],
      enum: WEBHOOK_EVENTS,
      default: ["test.submitted", "note.published"],
      required: true,
    },
    encryptedSecret: {
      type: String,
      required: true,
      select: false,
    },
    secretPreview: {
      type: String,
      required: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      required: true,
    },
    lastDeliveredAt: {
      type: Date,
    },
    lastStatusCode: {
      type: Number,
    },
    lastError: {
      type: String,
      trim: true,
      maxlength: 300,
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

WebhookEndpointSchema.index({ organizationId: 1, isActive: 1, createdAt: -1 });

export const WebhookEndpoint: Model<IWebhookEndpoint> =
  mongoose.models.WebhookEndpoint ||
  mongoose.model<IWebhookEndpoint>("WebhookEndpoint", WebhookEndpointSchema);
