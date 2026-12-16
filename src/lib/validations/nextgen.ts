import { z } from "zod";
import { ANNOTATION_COLORS, ANNOTATION_VISIBILITIES } from "@/models/NoteAnnotation";

export const aiTutorPromptSchema = z.object({
  prompt: z.string().trim().min(2, "Ask a question (at least 2 characters)").max(1000),
  sessionId: z.string().optional().or(z.literal("")),
  classId: z.string().optional().or(z.literal("")),
  subjectId: z.string().optional().or(z.literal("")),
  chapterId: z.string().optional().or(z.literal("")),
  hintOnly: z.boolean().optional().default(false),
  includeWeb: z.boolean().optional().default(true),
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

export const createAiContentJobSchema = z.object({
  classId: z.string().min(1, "Class is required"),
  subjectId: z.string().min(1, "Subject is required"),
  chapterId: z.string().optional().or(z.literal("")),
  chapterTitle: z.string().trim().min(2, "Chapter topic title is required").max(180),
  language: z.string().trim().min(2).max(40).default("English"),
  board: z.string().trim().min(2).max(80).default("CBSE / NCERT"),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD", "MIXED"]).default("MIXED"),
  notesLength: z.enum(["SHORT", "MEDIUM", "DETAILED"]).default("MEDIUM"),
  mcqCount: z.coerce.number().int().min(0).max(15).default(6),
  tfCount: z.coerce.number().int().min(0).max(8).default(2),
  multiSelectCount: z.coerce.number().int().min(0).max(8).default(2),
  testQuestionCount: z.coerce.number().int().min(1).max(25).default(10),
  includeVideos: z.boolean().default(true),
  generateDiagrams: z.boolean().default(false),
  experimentalAiVideo: z.literal(false).optional().default(false),
  generationMode: z.enum(["AI_1GO", "WEB_FREE"]).optional().default("AI_1GO"),
  idempotencyKey: z.string().trim().max(120).optional().or(z.literal("")),
});

export const publishAiContentJobSchema = z.object({
  overwriteExisting: z.boolean().optional().default(false),
  publishImmediately: z.boolean().optional().default(false),
  payload: z
    .object({
      note: z
        .object({
          title: z.string().trim().min(2).max(180),
          description: z.string().trim().max(2000).default(""),
          htmlContent: z.string().min(10).max(80000),
          thumbnail: z.string().trim().optional().or(z.literal("")),
        })
        .optional(),
      questions: z
        .array(
          z.object({
            questionText: z.string().trim().min(3).max(4000),
            type: z.enum(["MCQ", "TRUE_FALSE", "MULTI_SELECT"]),
            options: z
              .array(z.object({ id: z.string().min(1), text: z.string().min(1) }))
              .min(2),
            correctAnswers: z.array(z.string().min(1)).min(1),
            marks: z.coerce.number().min(0.25).default(1),
            negativeMarks: z.coerce.number().min(0).default(0),
            explanation: z.string().trim().max(3000).default(""),
            difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).default("MEDIUM"),
            questionImage: z.string().trim().optional().or(z.literal("")),
          })
        )
        .optional(),
      test: z
        .object({
          title: z.string().trim().min(2).max(180),
          description: z.string().trim().max(2000).default(""),
          instructions: z.string().trim().max(4000).default(""),
          durationMinutes: z.coerce.number().int().min(1).max(360).default(20),
          passingPercentage: z.coerce.number().min(0).max(100).default(40),
        })
        .optional(),
      videos: z
        .array(
          z.object({
            title: z.string().trim().min(2).max(180),
            description: z.string().trim().max(2000).default(""),
            youtubeUrl: z.string().trim().url(),
            youtubeVideoId: z.string().regex(/^[a-zA-Z0-9_-]{11}$/),
            thumbnail: z.string().trim().optional().or(z.literal("")),
            duration: z.string().trim().max(20).optional().or(z.literal("")),
          })
        )
        .optional(),
    })
    .optional(),
});

export const aiQuizGeneratorSchema = z.object({
  noteId: z.string().optional().or(z.literal("")),
  subjectId: z.string().optional().or(z.literal("")),
  topic: z.string().trim().max(180).optional().or(z.literal("")),
  count: z.coerce.number().int().min(3).max(10).default(5),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD", "MIXED"]).default("MIXED"),
  saveDrafts: z.boolean().optional().default(false),
});

export const aiNoteTransformSchema = z.object({
  mode: z.enum(["SIMPLIFY", "TRANSLATE"]),
  targetLanguage: z.string().trim().min(2).max(40).default("Hindi"),
  readingLevel: z.enum(["ELI5", "REVISION", "STANDARD"]).default("ELI5"),
});

export const aiStudyPlannerSchema = z.object({
  dailyMinutes: z.coerce.number().int().min(15).max(360).default(60),
  focusExam: z.string().trim().max(120).optional().or(z.literal("")),
});

export const aiLessonPlannerSchema = z.object({
  classId: z.string().min(1),
  subjectId: z.string().min(1),
  chapterId: z.string().optional().or(z.literal("")),
  topic: z.string().trim().min(2).max(180),
  durationMinutes: z.coerce.number().int().min(15).max(120).default(40),
  teachingStyle: z.enum(["INTERACTIVE", "LECTURE", "LAB_ACTIVITY"]).default("INTERACTIVE"),
});

export const aiTtsSchema = z.object({
  text: z.string().trim().min(2).max(1800),
  voice: z.string().trim().max(80).optional(),
});

export const syllabusDiscoverSchema = z.object({
  classId: z.string().min(1, "Class is required"),
  subjectId: z.string().min(1, "Subject is required"),
  board: z.string().trim().min(2).max(80).default("CBSE / NCERT"),
  language: z.string().trim().min(2).max(40).default("English"),
  maxChapters: z.coerce.number().int().min(3).max(24).optional().default(16),
  useAiRefresh: z.boolean().optional().default(false),
});

export const batchContentJobsSchema = z.object({
  classId: z.string().min(1, "Class is required"),
  subjectId: z.string().min(1, "Subject is required"),
  board: z.string().trim().min(2).max(80).default("CBSE / NCERT"),
  language: z.string().trim().min(2).max(40).default("English"),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD", "MIXED"]).default("MIXED"),
  notesLength: z.enum(["SHORT", "MEDIUM", "DETAILED"]).default("MEDIUM"),
  mcqCount: z.coerce.number().int().min(0).max(15).default(6),
  tfCount: z.coerce.number().int().min(0).max(8).default(2),
  multiSelectCount: z.coerce.number().int().min(0).max(8).default(2),
  testQuestionCount: z.coerce.number().int().min(1).max(25).default(10),
  includeVideos: z.boolean().default(true),
  generateDiagrams: z.boolean().default(false),
  autoCreateMissingChapters: z.boolean().optional().default(true),
  generationMode: z.enum(["AI_1GO", "WEB_FREE"]).optional().default("AI_1GO"),
  chapters: z
    .array(
      z.object({
        title: z.string().trim().min(2).max(180),
        description: z.string().trim().max(1500).optional().default(""),
        existingChapterId: z.string().optional().or(z.literal("")),
        order: z.coerce.number().int().min(1).optional(),
      })
    )
    .min(1, "Select at least 1 chapter")
    .max(10, "Maximum 10 chapters per background batch"),
});

export const batchPublishJobsSchema = z.object({
  jobIds: z.array(z.string().min(1)).min(1).max(15),
  overwriteExisting: z.boolean().optional().default(false),
  publishImmediately: z.boolean().optional().default(false),
});
