import { z } from "zod";
import { ANNOTATION_COLORS, ANNOTATION_VISIBILITIES } from "@/models/NoteAnnotation";

export const aiTutorPromptSchema = z.object({
  prompt: z.string().trim().min(2, "Ask a question (at least 2 characters)").max(1000),
  sessionId: z.string().optional().or(z.literal("")),
  subjectId: z.string().optional().or(z.literal("")),
  chapterId: z.string().optional().or(z.literal("")),
});

export const createFlashcardSchema = z.object({
  front: z.string().trim().min(2).max(600),
  back: z.string().trim().min(1).max(2000),
  subjectId: z.string().optional().or(z.literal("")),
  chapterId: z.string().optional().or(z.literal("")),
});

export const generateFlashcardsSchema = z.object({
  mode: z.enum(["NOTE", "WRONG_ANSWERS"]),
  noteId: z.string().optional().or(z.literal("")),
  limit: z.coerce.number().int().min(1).max(20).optional().default(8),
});

export const reviewFlashcardSchema = z.object({
  rating: z.enum(["AGAIN", "HARD", "GOOD", "EASY"]),
});

export const createLiveQuizSchema = z.object({
  title: z.string().trim().min(2).max(160),
  classId: z.string().min(1, "Class is required"),
  subjectId: z.string().optional().or(z.literal("")),
  testId: z.string().optional().or(z.literal("")),
  questionDurationSeconds: z.coerce.number().int().min(10).max(120).optional().default(25),
  questionCount: z.coerce.number().int().min(3).max(25).optional().default(10),
});

export const liveQuizActionSchema = z.object({
  action: z.enum(["JOIN", "SUBMIT_ANSWER", "START", "REVEAL", "NEXT", "FINISH"]),
  questionIndex: z.coerce.number().int().min(0).optional(),
  selectedOptions: z.array(z.string()).optional().default([]),
});

export const createAnnotationSchema = z.object({
  quote: z.string().trim().max(400).optional().or(z.literal("")),
  noteText: z.string().trim().min(1, "Write an annotation comment").max(1200),
  color: z.enum(ANNOTATION_COLORS).optional().default("amber"),
  visibility: z.enum(ANNOTATION_VISIBILITIES).optional().default("CLASS"),
});

export const updateAnnotationSchema = z.object({
  toggleHelpful: z.boolean().optional(),
  isPinned: z.boolean().optional(),
  noteText: z.string().trim().min(1).max(1200).optional(),
});
