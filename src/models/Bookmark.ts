import mongoose, { Schema, type Document, type Model } from "mongoose";

export const BOOKMARK_ITEM_TYPES = ["NOTE", "VIDEO", "BOOK"] as const;
export type BookmarkItemType = (typeof BOOKMARK_ITEM_TYPES)[number];

export interface IBookmark extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  itemType: BookmarkItemType;
  itemId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const BookmarkSchema = new Schema<IBookmark>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    itemType: {
      type: String,
      enum: BOOKMARK_ITEM_TYPES,
      required: true,
    },
    itemId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
  },
  { timestamps: true }
);

BookmarkSchema.index(
  { organizationId: 1, studentId: 1, itemType: 1, itemId: 1 },
  { unique: true }
);
BookmarkSchema.index({ organizationId: 1, studentId: 1, createdAt: -1 });

export const Bookmark: Model<IBookmark> =
  mongoose.models.Bookmark ||
  mongoose.model<IBookmark>("Bookmark", BookmarkSchema);
