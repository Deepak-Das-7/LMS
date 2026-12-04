import { z } from "zod";
import { NOTE_TYPES } from "@/constants/roles";
import { extractYouTubeVideoId } from "@/lib/utils/youtube";

export const noteSchema = z
  .object({
    title: z.string().trim().min(2, "Note title is required").max(180),
    description: z.string().trim().max(2000).optional().default(""),
    type: z.enum([NOTE_TYPES.PDF, NOTE_TYPES.HTML]).default(NOTE_TYPES.PDF),
    htmlContent: z.string().optional(),
    fileKey: z.string().optional(),
    fileName: z.string().optional(),
    fileSize: z.number().optional(),
    mimeType: z.string().optional(),
    thumbnail: z.string().optional().or(z.literal("")),
    chapterId: z.string().min(1, "Chapter is required"),
    isPublished: z.boolean().default(false),
    allowDownload: z.boolean().default(true),
  })
  .superRefine((data, ctx) => {
    if (data.type === NOTE_TYPES.PDF && !data.fileKey) {
      ctx.addIssue({
        code: "custom",
        path: ["fileKey"],
        message: "Please upload a PDF file for PDF notes",
      });
    }
    if (
      data.type === NOTE_TYPES.HTML &&
      (!data.htmlContent || data.htmlContent.trim().length < 5)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["htmlContent"],
        message: "HTML note content is required",
      });
    }
  });

export const noteUpdateSchema = z.object({
  title: z.string().trim().min(2).max(180).optional(),
  description: z.string().trim().max(2000).optional(),
  type: z.enum([NOTE_TYPES.PDF, NOTE_TYPES.HTML]).optional(),
  htmlContent: z.string().optional(),
  fileKey: z.string().optional(),
  fileName: z.string().optional(),
  fileSize: z.number().optional(),
  mimeType: z.string().optional(),
  thumbnail: z.string().optional().or(z.literal("")),
  chapterId: z.string().min(1).optional(),
  isPublished: z.boolean().optional(),
  allowDownload: z.boolean().optional(),
});

export const videoSchema = z
  .object({
    title: z.string().trim().min(2, "Video title is required").max(180),
    description: z.string().trim().max(2000).optional().default(""),
    youtubeUrl: z.string().trim().min(5, "YouTube URL is required"),
    thumbnail: z.string().trim().optional().or(z.literal("")),
    sequence: z.coerce.number().int().min(1).default(1),
    duration: z.string().trim().max(20).optional().or(z.literal("")),
    chapterId: z.string().min(1, "Chapter is required"),
    isPublished: z.boolean().default(false),
  })
  .superRefine((data, ctx) => {
    const id = extractYouTubeVideoId(data.youtubeUrl);
    if (!id) {
      ctx.addIssue({
        code: "custom",
        path: ["youtubeUrl"],
        message: "Enter a valid YouTube video URL or 11-character video ID",
      });
    }
  });

export const videoUpdateSchema = z.object({
  title: z.string().trim().min(2).max(180).optional(),
  description: z.string().trim().max(2000).optional(),
  youtubeUrl: z
    .string()
    .trim()
    .refine((v) => Boolean(extractYouTubeVideoId(v)), "Invalid YouTube URL")
    .optional(),
  thumbnail: z.string().trim().optional().or(z.literal("")),
  sequence: z.coerce.number().int().min(1).optional(),
  duration: z.string().trim().max(20).optional().or(z.literal("")),
  chapterId: z.string().min(1).optional(),
  isPublished: z.boolean().optional(),
});

export const bookSchema = z.object({
  title: z.string().trim().min(2, "Book title is required").max(200),
  author: z.string().trim().min(2, "Author name is required").max(120),
  publisher: z.string().trim().max(120).optional().or(z.literal("")),
  language: z.string().trim().min(1).max(40).default("English"),
  description: z.string().trim().max(3000).optional().default(""),
  coverImage: z.string().trim().optional().or(z.literal("")),
  fileKey: z.string().min(1, "Book PDF file is required"),
  fileName: z.string().min(1),
  fileSize: z.number().positive(),
  mimeType: z.string().default("application/pdf"),
  classId: z.string().min(1, "Class is required"),
  subjectId: z.string().optional().or(z.literal("")),
  allowDownload: z.boolean().default(true),
  isRestricted: z.boolean().default(false),
  isPublished: z.boolean().default(false),
});

export const bookUpdateSchema = bookSchema.partial();
