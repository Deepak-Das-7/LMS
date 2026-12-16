import mongoose, { Schema, type Document, type Model } from "mongoose";

export const BLOG_POST_STATUSES = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
} as const;

export type BlogPostStatus =
  (typeof BLOG_POST_STATUSES)[keyof typeof BLOG_POST_STATUSES];

export interface IBlogPost extends Document {
  _id: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  excerpt: string;
  contentHtml: string;
  coverImage?: string;
  category: string;
  tags: string[];
  authorName: string;
  status: BlogPostStatus;
  publishedAt?: Date;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema = new Schema<IBlogPost>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: [true, "Organization is required"],
      index: true,
    },
    title: {
      type: String,
      required: [true, "Article title is required"],
      trim: true,
      maxlength: [180, "Title cannot exceed 180 characters"],
    },
    slug: {
      type: String,
      required: [true, "Article slug is required"],
      lowercase: true,
      trim: true,
    },
    excerpt: {
      type: String,
      required: [true, "Article excerpt is required"],
      trim: true,
      maxlength: [400, "Excerpt cannot exceed 400 characters"],
    },
    contentHtml: {
      type: String,
      required: [true, "Article content is required"],
    },
    coverImage: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      default: "Announcements",
      trim: true,
      maxlength: [60, "Category cannot exceed 60 characters"],
    },
    tags: {
      type: [String],
      default: [],
    },
    authorName: {
      type: String,
      required: true,
      trim: true,
      maxlength: [100, "Author name cannot exceed 100 characters"],
    },
    status: {
      type: String,
      enum: Object.values(BLOG_POST_STATUSES),
      default: BLOG_POST_STATUSES.DRAFT,
      required: true,
    },
    publishedAt: {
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

BlogPostSchema.index({ organizationId: 1, slug: 1 }, { unique: true });
BlogPostSchema.index({ organizationId: 1, status: 1, publishedAt: -1 });
BlogPostSchema.index({ title: "text", excerpt: "text", tags: "text" });

export const BlogPost: Model<IBlogPost> =
  mongoose.models.BlogPost || mongoose.model<IBlogPost>("BlogPost", BlogPostSchema);
