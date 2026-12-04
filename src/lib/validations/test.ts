import { z } from "zod";
import {
  DIFFICULTY_LEVELS,
  QUESTION_TYPES,
  TEST_STATUS,
} from "@/constants/roles";

export const questionOptionSchema = z.object({
  id: z.string().min(1),
  text: z.string().trim().min(1, "Option text cannot be empty"),
});

export const questionSchema = z
  .object({
    questionText: z.string().trim().min(3, "Question text is required").max(4000),
    questionImage: z.string().trim().optional().or(z.literal("")),
    type: z.enum([
      QUESTION_TYPES.MCQ,
      QUESTION_TYPES.TRUE_FALSE,
      QUESTION_TYPES.MULTI_SELECT,
    ]),
    options: z.array(questionOptionSchema).min(2, "At least 2 options required"),
    correctAnswers: z
      .array(z.string().min(1))
      .min(1, "Select at least one correct answer"),
    marks: z.coerce.number().min(0.25, "Marks must be at least 0.25").max(100),
    negativeMarks: z.coerce.number().min(0).max(50).default(0),
    explanation: z.string().trim().max(3000).optional().or(z.literal("")),
    difficulty: z
      .enum([
        DIFFICULTY_LEVELS.EASY,
        DIFFICULTY_LEVELS.MEDIUM,
        DIFFICULTY_LEVELS.HARD,
      ])
      .default(DIFFICULTY_LEVELS.MEDIUM),
    classId: z.string().min(1, "Class is required"),
    subjectId: z.string().min(1, "Subject is required"),
    chapterId: z.string().optional().or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    const optionIds = new Set(data.options.map((o) => o.id));
    for (const ans of data.correctAnswers) {
      if (!optionIds.has(ans)) {
        ctx.addIssue({
          code: "custom",
          path: ["correctAnswers"],
          message: "Correct answer must match one of the provided options",
        });
      }
    }
    if (
      (data.type === QUESTION_TYPES.MCQ ||
        data.type === QUESTION_TYPES.TRUE_FALSE) &&
      data.correctAnswers.length !== 1
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["correctAnswers"],
        message: "Single-choice questions must have exactly one correct answer",
      });
    }
  });

export const questionUpdateSchema = questionSchema.partial();

export const testSchema = z
  .object({
    title: z.string().trim().min(3, "Test title is required").max(180),
    description: z.string().trim().max(2000).optional().default(""),
    instructions: z.string().trim().max(4000).optional().default(""),
    classId: z.string().min(1, "Class is required"),
    subjectId: z.string().min(1, "Subject is required"),
    chapterIds: z.array(z.string()).default([]),
    questionIds: z.array(z.string().min(1)).default([]),
    passingMarks: z.coerce.number().min(0).default(0),
    durationMinutes: z.coerce.number().int().min(1).max(360).default(30),
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
    maxAttempts: z.coerce.number().int().min(1).max(20).default(1),
    enableNegativeMarking: z.boolean().default(false),
    shuffleQuestions: z.boolean().default(false),
    showResultsImmediately: z.boolean().default(true),
    allowAnswerReview: z.boolean().default(true),
    status: z
      .enum([TEST_STATUS.DRAFT, TEST_STATUS.PUBLISHED, TEST_STATUS.ARCHIVED])
      .default(TEST_STATUS.DRAFT),
  })
  .superRefine((data, ctx) => {
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      ctx.addIssue({
        code: "custom",
        path: ["startDate"],
        message: "Valid start and end dates are required",
      });
    } else if (end <= start) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "End date must be after start date",
      });
    }
  });

export const testUpdateSchema = testSchema.partial();

export const saveAnswersSchema = z.object({
  answers: z.array(
    z.object({
      questionId: z.string().min(1),
      selectedOptions: z.array(z.string()),
      markedForReview: z.boolean().default(false),
    })
  ),
});
