import mongoose, { Schema, type Document, type Model } from "mongoose";

export const ANNOTATION_COLORS = ["amber", "sky", "emerald", "rose"] as const;
export type AnnotationColor = (typeof ANNOTATION_COLORS)[number];

export const ANNOTATION_VISIBILITIES = ["CLASS", "PRIVATE"] as const;
export type AnnotationVisibility = (typeof ANNOTATION_VISIBILITIES)[number];

export interface INoteAnnotation extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  noteId: mongoose.Types.ObjectId;
  classId: mongoose.Types.ObjectId;
  authorId: mongoose.Types.ObjectId;
  authorName: string;
  authorRole: string;
  quote?: string;
  noteText: string;
  color: AnnotationColor;
  visibility: AnnotationVisibility;
  isPinned: boolean;
  helpfulBy: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const NoteAnnotationSchema = new Schema<INoteAnnotation>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    noteId: {
      type: Schema.Types.ObjectId,
      ref: "Note",
      required: true,
      index: true,
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    authorId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    authorName: { type: String, required: true, trim: true, maxlength: 120 },
    authorRole: { type: String, required: true, trim: true },
    quote: { type: String, default: "", trim: true, maxlength: 400 },
    noteText: { type: String, required: true, trim: true, maxlength: 1200 },
    color: {
      type: String,
      enum: ANNOTATION_COLORS,
      default: "amber",
      required: true,
    },
    visibility: {
      type: String,
      enum: ANNOTATION_VISIBILITIES,
      default: "CLASS",
      required: true,
    },
    isPinned: { type: Boolean, default: false },
    helpfulBy: {
      type: [{ type: Schema.Types.ObjectId, ref: "User" }],
      default: [],
    },
  },
  { timestamps: true }
);

NoteAnnotationSchema.index({
  organizationId: 1,
  noteId: 1,
  isPinned: -1,
  createdAt: -1,
});

export const NoteAnnotation: Model<INoteAnnotation> =
  mongoose.models.NoteAnnotation ||
  mongoose.model<INoteAnnotation>("NoteAnnotation", NoteAnnotationSchema);
