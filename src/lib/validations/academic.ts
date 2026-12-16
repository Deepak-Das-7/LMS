import { z } from "zod";
import { ENROLLMENT_STATUS, ENTITY_STATUS, USER_STATUS } from "@/constants/roles";

export const classSchema = z.object({
  name: z.string().trim().min(2, "Class name must be at least 2 characters").max(120),
  description: z.string().trim().max(2000).optional().default(""),
  thumbnail: z.string().trim().optional().or(z.literal("")),
  status: z.enum([ENTITY_STATUS.ACTIVE, ENTITY_STATUS.INACTIVE]).default(ENTITY_STATUS.ACTIVE),
  order: z.coerce.number().int().min(0).default(0),
  aiTutorEnabled: z.boolean().optional().default(true),
});

export const classUpdateSchema = classSchema.partial();

export const subjectSchema = z.object({
  name: z.string().trim().min(2, "Subject name must be at least 2 characters").max(120),
  description: z.string().trim().max(2000).optional().default(""),
  thumbnail: z.string().trim().optional().or(z.literal("")),
  classId: z.string().min(1, "Class is required"),
  status: z.enum([ENTITY_STATUS.ACTIVE, ENTITY_STATUS.INACTIVE]).default(ENTITY_STATUS.ACTIVE),
  order: z.coerce.number().int().min(0).default(0),
  aiTutorEnabled: z.boolean().optional().default(true),
});

export const subjectUpdateSchema = subjectSchema.partial();

export const chapterSchema = z.object({
  title: z.string().trim().min(2, "Chapter title must be at least 2 characters").max(160),
  description: z.string().trim().max(2000).optional().default(""),
  subjectId: z.string().min(1, "Subject is required"),
  order: z.coerce.number().int().min(0).default(1),
  isPublished: z.boolean().default(false),
});

export const chapterUpdateSchema = chapterSchema.partial();

export const chapterReorderSchema = z.object({
  subjectId: z.string().min(1),
  orderedChapterIds: z.array(z.string().min(1)).min(1),
});

export const studentUpdateSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  phone: z.string().trim().max(20).optional(),
  status: z.enum([USER_STATUS.ACTIVE, USER_STATUS.INACTIVE]).optional(),
});

export const enrollmentSchema = z.object({
  studentId: z.string().min(1, "Student is required"),
  classId: z.string().min(1, "Class is required"),
  status: z
    .enum([
      ENROLLMENT_STATUS.ACTIVE,
      ENROLLMENT_STATUS.SUSPENDED,
      ENROLLMENT_STATUS.COMPLETED,
    ])
    .default(ENROLLMENT_STATUS.ACTIVE),
});

export const enrollmentUpdateSchema = z.object({
  status: z.enum([
    ENROLLMENT_STATUS.ACTIVE,
    ENROLLMENT_STATUS.SUSPENDED,
    ENROLLMENT_STATUS.COMPLETED,
  ]),
});
