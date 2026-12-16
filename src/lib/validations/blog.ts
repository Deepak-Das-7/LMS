import { z } from "zod";
import { BLOG_POST_STATUSES } from "@/models/BlogPost";

export const blogPostSchema = z.object({
  title: z
    .string()
    .trim()
    .min(4, "Title must be at least 4 characters")
    .max(180, "Title cannot exceed 180 characters"),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .max(120)
    .optional()
    .or(z.literal("")),
  excerpt: z
    .string()
    .trim()
    .min(10, "Summary excerpt must be at least 10 characters")
    .max(400, "Excerpt cannot exceed 400 characters"),
  contentHtml: z
    .string()
    .trim()
    .min(20, "Article body must be at least 20 characters")
    .max(60_000, "Article content is too large"),
  coverImage: z.string().trim().max(1000).optional().or(z.literal("")),
  category: z.string().trim().min(2).max(60).optional(),
  tags: z.array(z.string().trim().min(1).max(32)).max(10).optional(),
  status: z
    .enum([BLOG_POST_STATUSES.DRAFT, BLOG_POST_STATUSES.PUBLISHED])
    .optional(),
});

export type BlogPostInput = z.infer<typeof blogPostSchema>;
