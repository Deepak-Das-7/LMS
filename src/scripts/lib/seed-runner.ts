import mongoose from "mongoose";
import { Organization } from "@/models/Organization";
import { User } from "@/models/User";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Enrollment } from "@/models/Enrollment";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Book } from "@/models/Book";
import { Question } from "@/models/Question";
import { Test } from "@/models/Test";
import { TestAttempt } from "@/models/TestAttempt";
import { Notification } from "@/models/Notification";
import { slugify } from "@/lib/utils/slug";
import {
  ATTEMPT_STATUS,
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  NOTE_TYPES,
  NOTIFICATION_TYPES,
  ROLES,
  TEST_STATUS,
  type DifficultyLevel,
  type NotificationType,
  type QuestionType,
} from "@/constants/roles";
import { ensureCloudPdf, type PdfSection } from "./pdf-builder";

export interface SeedQuestionOptionSpec {
  id: string;
  text: string;
}

export interface SeedQuestionSpec {
  text: string;
  type: QuestionType;
  options: SeedQuestionOptionSpec[];
  correctAnswers: string[];
  marks: number;
  negativeMarks: number;
  explanation: string;
  difficulty: DifficultyLevel;
}

export interface SeedExtraNoteSpec {
  title: string;
  description: string;
  htmlContent: string;
}

export interface SeedPdfNoteSpec {
  title: string;
  description: string;
  fileName: string;
  sections: PdfSection[];
}

export interface SeedVideoSpec {
  title: string;
  description: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  duration?: string;
}

export interface SeedChapterSpec {
  title: string;
  description: string;
  htmlContent: string;
  extraNotes?: SeedExtraNoteSpec[];
  pdfNote?: SeedPdfNoteSpec;
  videos?: SeedVideoSpec[];
  questions: SeedQuestionSpec[];
}

export interface SeedBookSpec {
  title: string;
  author: string;
  publisher?: string;
  language?: string;
  description: string;
  fileName: string;
  allowDownload?: boolean;
  isRestricted?: boolean;
  sections: PdfSection[];
}

export interface SeedUnitTestSpec {
  title: string;
  description: string;
  instructions?: string;
  durationMinutes?: number;
  maxAttempts?: number;
  enableNegativeMarking?: boolean;
  chapterTitles?: string[];
}

export interface SeedSubjectSpec {
  name: string;
  description: string;
  chapters: SeedChapterSpec[];
  books?: SeedBookSpec[];
  unitTests?: SeedUnitTestSpec[];
}

export interface SeedNotificationSpec {
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
}

export interface SeedClassConfig {
  className: string;
  classSlug: string;
  order: number;
  description: string;
  subjects: SeedSubjectSpec[];
  gkSubjectDescription?: string;
  gkQuestions?: SeedQuestionSpec[];
  gkTestTitle?: string;
  gkTestDescription?: string;
  notifications?: SeedNotificationSpec[];
  /**
   * Optional list of subject slugs whose mismatched legacy chapters (not in current
   * NCERT syllabus) should be unpublished (`isPublished: false`) cleanly on re-seed.
   */
  unpublishLegacyChaptersForSubjects?: string[];
  /**
   * Optional list of legacy combined subject slugs replaced by finer-grained subjects
   * (e.g., `english` -> `english-first-flight` + `english-footprints-without-feet`).
   */
  archiveLegacySubjectSlugs?: string[];
}

async function getApexContext() {
  const org = await Organization.findOne({ slug: "apex-academy" });
  if (!org) {
    throw new Error(
      "Apex Academy organisation not found. Run `npm run seed` first."
    );
  }
  const teacher = await User.findOne({
    organizationId: org._id,
    role: ROLES.TEACHER,
    email: "teacher@edupulse.local",
  });
  if (!teacher) {
    throw new Error("Apex teacher not found. Run `npm run seed` first.");
  }
  return { org, teacher };
}

function clampText(text: string, maxLen: number): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxLen) return trimmed;
  return `${trimmed.slice(0, maxLen - 3).trim()}...`;
}

function validateQuestionSpec(q: SeedQuestionSpec, contextLabel: string) {
  if (!q.options || q.options.length < 2) {
    throw new Error(
      `[seed-runner] Invalid question in ${contextLabel}: "${q.text}" must have at least 2 options.`
    );
  }
  if (!q.correctAnswers || q.correctAnswers.length < 1) {
    throw new Error(
      `[seed-runner] Invalid question in ${contextLabel}: "${q.text}" must have at least 1 correctAnswer.`
    );
  }
  const optionIds = new Set(q.options.map((o) => o.id));
  for (const ans of q.correctAnswers) {
    if (!optionIds.has(ans)) {
      throw new Error(
        `[seed-runner] Invalid correctAnswer "${ans}" in ${contextLabel} for "${q.text}".`
      );
    }
  }
}

export async function runClassSeed(config: SeedClassConfig): Promise<void> {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log(`Connected to MongoDB for ${config.className} seed.`);

  try {
    const { org, teacher } = await getApexContext();
    try {
      const bookIndexes = await Book.collection.indexes();
      for (const idx of bookIndexes) {
        if (
          idx.name &&
          idx.weights &&
          (idx as { language_override?: string }).language_override !==
            "textSearchLanguage"
        ) {
          await Book.collection.dropIndex(idx.name);
        }
      }
    } catch {
      // Collection may not exist yet
    }
    await Book.syncIndexes();

    // 1. Upsert ClassModel
    const clsDoc = await ClassModel.findOneAndUpdate(
      { organizationId: org._id, slug: config.classSlug },
      {
        organizationId: org._id,
        name: config.className,
        slug: config.classSlug,
        description: config.description,
        status: ENTITY_STATUS.ACTIVE,
        order: config.order,
        createdBy: teacher._id,
      },
      { upsert: true, returnDocument: "after" }
    );
    console.log(`✅ ${config.className} upserted: ${clsDoc._id}`);

    // 2. Enroll demo students in Apex Academy into this class
    const demoStudents = await User.find({
      organizationId: org._id,
      email: { $in: ["student@edupulse.local", "shared@demo.local"] },
    });
    for (const stu of demoStudents) {
      await Enrollment.findOneAndUpdate(
        { organizationId: org._id, studentId: stu._id, classId: clsDoc._id },
        {
          organizationId: org._id,
          studentId: stu._id,
          classId: clsDoc._id,
          status: ENROLLMENT_STATUS.ACTIVE,
          enrolledBy: teacher._id,
        },
        { upsert: true }
      );
    }

    const stats = {
      subjects: 0,
      chapters: 0,
      notes: 0,
      videos: 0,
      books: 0,
      questions: 0,
      tests: 0,
      notifications: 0,
    };

    const endDate = new Date(Date.now() + 180 * 24 * 60 * 60 * 1000);
    let firstPublishedTest: {
      testId: mongoose.Types.ObjectId;
      questions: Array<{ id: mongoose.Types.ObjectId; firstAns: string[]; marks: number }>;
      totalMarks: number;
    } | null = null;
    let firstNoteId: mongoose.Types.ObjectId | null = null;

    // Optionally deactivate legacy combined subjects replaced by dedicated subject specs
    if (config.archiveLegacySubjectSlugs?.length) {
      const legacySubjects = await Subject.find({
        organizationId: org._id,
        classId: clsDoc._id,
        slug: { $in: config.archiveLegacySubjectSlugs },
      }).select("_id");
      const legacySubjectIds = legacySubjects.map((s) => s._id);
      if (legacySubjectIds.length > 0) {
        await Promise.all([
          Subject.updateMany(
            { _id: { $in: legacySubjectIds } },
            { $set: { status: ENTITY_STATUS.INACTIVE } }
          ),
          Chapter.updateMany(
            { organizationId: org._id, subjectId: { $in: legacySubjectIds } },
            { $set: { isPublished: false } }
          ),
          Note.updateMany(
            { organizationId: org._id, subjectId: { $in: legacySubjectIds } },
            { $set: { isPublished: false } }
          ),
          Book.updateMany(
            { organizationId: org._id, subjectId: { $in: legacySubjectIds } },
            { $set: { isPublished: false } }
          ),
          Video.updateMany(
            { organizationId: org._id, subjectId: { $in: legacySubjectIds } },
            { $set: { isPublished: false } }
          ),
          Test.updateMany(
            { organizationId: org._id, subjectId: { $in: legacySubjectIds } },
            { $set: { status: TEST_STATUS.ARCHIVED } }
          ),
        ]);
      }
    }

    // 3. Subjects & Chapters
    for (let sIdx = 0; sIdx < config.subjects.length; sIdx++) {
      const subSpec = config.subjects[sIdx];
      const subSlug = slugify(subSpec.name);
      const subDoc = await Subject.findOneAndUpdate(
        { organizationId: org._id, classId: clsDoc._id, slug: subSlug },
        {
          organizationId: org._id,
          name: subSpec.name,
          slug: subSlug,
          description: subSpec.description,
          classId: clsDoc._id,
          status: ENTITY_STATUS.ACTIVE,
          order: sIdx + 1,
          createdBy: teacher._id,
        },
        { upsert: true, returnDocument: "after" }
      );
      stats.subjects += 1;
      console.log(`  📚 Subject: ${subDoc.name}`);

      // Optionally hide stale mismatched legacy chapters for replaced curricula
      if (config.unpublishLegacyChaptersForSubjects?.includes(subSlug)) {
        const keepSet = subSpec.chapters.map((c) => c.title);
        await Chapter.updateMany(
          {
            organizationId: org._id,
            subjectId: subDoc._id,
            title: { $nin: keepSet },
          },
          { $set: { isPublished: false } }
        );
      }

      const subjectQuestionIdsByChapterTitle = new Map<
        string,
        Array<{ id: mongoose.Types.ObjectId; firstAns: string[]; marks: number }>
      >();
      const allSubjectQuestionIds: mongoose.Types.ObjectId[] = [];
      let allSubjectTotalMarks = 0;
      const allSubjectChapterIds: mongoose.Types.ObjectId[] = [];

      for (let chIdx = 0; chIdx < subSpec.chapters.length; chIdx++) {
        const chSpec = subSpec.chapters[chIdx];
        const chDoc = await Chapter.findOneAndUpdate(
          {
            organizationId: org._id,
            subjectId: subDoc._id,
            title: chSpec.title,
          },
          {
            organizationId: org._id,
            title: chSpec.title,
            description: chSpec.description,
            order: chIdx + 1,
            classId: clsDoc._id,
            subjectId: subDoc._id,
            isPublished: true,
            createdBy: teacher._id,
          },
          { upsert: true, returnDocument: "after" }
        );
        stats.chapters += 1;
        allSubjectChapterIds.push(chDoc._id);

        // Primary HTML Note (upgrades existing "<title> — Notes" in place cleanly)
        const noteTitle = clampText(`${chSpec.title} — Notes`, 175);
        const mainNote = await Note.findOneAndUpdate(
          {
            organizationId: org._id,
            chapterId: chDoc._id,
            title: noteTitle,
          },
          {
            organizationId: org._id,
            title: noteTitle,
            description: chSpec.description,
            type: NOTE_TYPES.HTML,
            htmlContent: chSpec.htmlContent,
            classId: clsDoc._id,
            subjectId: subDoc._id,
            chapterId: chDoc._id,
            isPublished: true,
            allowDownload: true,
            createdBy: teacher._id,
          },
          { upsert: true, returnDocument: "after" }
        );
        stats.notes += 1;
        if (!firstNoteId) firstNoteId = mainNote._id;

        // Extra HTML notes (e.g., solved examples / revision sheet)
        if (chSpec.extraNotes?.length) {
          for (const extra of chSpec.extraNotes) {
            await Note.findOneAndUpdate(
              {
                organizationId: org._id,
                chapterId: chDoc._id,
                title: extra.title,
              },
              {
                organizationId: org._id,
                title: extra.title,
                description: extra.description,
                type: NOTE_TYPES.HTML,
                htmlContent: extra.htmlContent,
                classId: clsDoc._id,
                subjectId: subDoc._id,
                chapterId: chDoc._id,
                isPublished: true,
                allowDownload: true,
                createdBy: teacher._id,
              },
              { upsert: true }
            );
            stats.notes += 1;
          }
        }

        // Optional downloadable PDF note per chapter
        if (chSpec.pdfNote) {
          const existingPdf = await Note.findOne({
            organizationId: org._id,
            chapterId: chDoc._id,
            title: chSpec.pdfNote.title,
          });
          const uploadedMeta = await ensureCloudPdf({
            category: "notes",
            fileName: chSpec.pdfNote.fileName,
            title: chSpec.pdfNote.title,
            subtitle: `${config.className} | ${subSpec.name} — ${chSpec.title}`,
            sections: chSpec.pdfNote.sections,
            existingFileKey: existingPdf?.fileKey,
            organizationSlug: org.slug,
          });
          if (!existingPdf) {
            const pdfMeta = uploadedMeta ?? {
              fileKey: `orgs/${org.slug}/notes/${chSpec.pdfNote.fileName}`,
              fileName: chSpec.pdfNote.fileName,
              mimeType: "application/pdf",
              fileSize: 1024,
            };
            await Note.create({
              organizationId: org._id,
              title: chSpec.pdfNote.title,
              description: chSpec.pdfNote.description,
              type: NOTE_TYPES.PDF,
              fileKey: pdfMeta.fileKey,
              fileName: pdfMeta.fileName,
              fileSize: pdfMeta.fileSize,
              mimeType: pdfMeta.mimeType,
              classId: clsDoc._id,
              subjectId: subDoc._id,
              chapterId: chDoc._id,
              isPublished: true,
              allowDownload: true,
              createdBy: teacher._id,
            });
          } else if (uploadedMeta?.uploaded) {
            existingPdf.set({
              fileKey: uploadedMeta.fileKey,
              fileName: uploadedMeta.fileName,
              fileSize: uploadedMeta.fileSize,
              mimeType: uploadedMeta.mimeType,
              description: chSpec.pdfNote.description,
              isPublished: true,
            });
            await existingPdf.save();
          }
          stats.notes += 1;
        }

        // Optional curated videos
        if (chSpec.videos?.length) {
          for (let vIdx = 0; vIdx < chSpec.videos.length; vIdx++) {
            const vid = chSpec.videos[vIdx];
            if (!/^[a-zA-Z0-9_-]{11}$/.test(vid.youtubeVideoId)) continue;
            await Video.findOneAndUpdate(
              {
                organizationId: org._id,
                chapterId: chDoc._id,
                title: vid.title,
              },
              {
                organizationId: org._id,
                title: vid.title,
                description: vid.description,
                youtubeUrl: vid.youtubeUrl,
                youtubeVideoId: vid.youtubeVideoId,
                thumbnail: `https://img.youtube.com/vi/${vid.youtubeVideoId}/hqdefault.jpg`,
                sequence: vIdx + 1,
                duration: vid.duration || "10:00",
                classId: clsDoc._id,
                subjectId: subDoc._id,
                chapterId: chDoc._id,
                isPublished: true,
                createdBy: teacher._id,
              },
              { upsert: true }
            );
            stats.videos += 1;
          }
        }

        // Chapter Questions
        const chapterQIds: mongoose.Types.ObjectId[] = [];
        const chapterQMeta: Array<{
          id: mongoose.Types.ObjectId;
          firstAns: string[];
          marks: number;
        }> = [];
        let chapterTotalMarks = 0;

        for (const q of chSpec.questions) {
          validateQuestionSpec(q, `${config.className} > ${subSpec.name} > ${chSpec.title}`);
          const qDoc = await Question.findOneAndUpdate(
            {
              organizationId: org._id,
              chapterId: chDoc._id,
              questionText: q.text,
            },
            {
              organizationId: org._id,
              questionText: q.text,
              type: q.type,
              options: q.options,
              correctAnswers: q.correctAnswers,
              marks: q.marks,
              negativeMarks: q.negativeMarks,
              explanation: q.explanation,
              difficulty: q.difficulty,
              classId: clsDoc._id,
              subjectId: subDoc._id,
              chapterId: chDoc._id,
              createdBy: teacher._id,
            },
            { upsert: true, returnDocument: "after" }
          );
          chapterQIds.push(qDoc._id);
          allSubjectQuestionIds.push(qDoc._id);
          chapterTotalMarks += q.marks;
          allSubjectTotalMarks += q.marks;
          chapterQMeta.push({
            id: qDoc._id,
            firstAns: q.correctAnswers,
            marks: q.marks,
          });
          stats.questions += 1;
        }
        subjectQuestionIdsByChapterTitle.set(chSpec.title, chapterQMeta);

        // Chapter Quiz
        const quizTitle = clampText(
          `${config.className} ${subSpec.name} — ${chSpec.title} Quiz`,
          175
        );
        if (chapterQIds.length > 0) {
          const hasNegative = chSpec.questions.some((q) => q.negativeMarks > 0);
          const quizDoc = await Test.findOneAndUpdate(
            {
              organizationId: org._id,
              title: quizTitle,
            },
            {
              organizationId: org._id,
              title: quizTitle,
              description: `NCERT concept & practice quiz on ${chSpec.title} (${subSpec.name}).`,
              instructions:
                "Read each question carefully. Select the best option(s) and review the detailed solutions after submission.",
              classId: clsDoc._id,
              subjectId: subDoc._id,
              chapterIds: [chDoc._id],
              questionIds: chapterQIds,
              totalMarks: chapterTotalMarks,
              passingMarks: Math.max(1, Math.ceil(chapterTotalMarks * 0.4)),
              durationMinutes: Math.max(10, chapterQIds.length * 2),
              startDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
              endDate,
              maxAttempts: 5,
              enableNegativeMarking: hasNegative,
              shuffleQuestions: false,
              showResultsImmediately: true,
              allowAnswerReview: true,
              status: TEST_STATUS.PUBLISHED,
              createdBy: teacher._id,
            },
            { upsert: true, returnDocument: "after" }
          );
          stats.tests += 1;

          if (!firstPublishedTest) {
            firstPublishedTest = {
              testId: quizDoc._id,
              questions: chapterQMeta,
              totalMarks: chapterTotalMarks,
            };
          }
        }
      }

      // Subject Books (PDF study handbooks)
      if (subSpec.books?.length) {
        for (const book of subSpec.books) {
          const existingBook = await Book.findOne({
            organizationId: org._id,
            classId: clsDoc._id,
            title: book.title,
          });
          const uploadedMeta = await ensureCloudPdf({
            category: "books",
            fileName: book.fileName,
            title: book.title,
            subtitle: `${config.className} | ${subSpec.name} — NCERT Reference Guide`,
            sections: book.sections,
            existingFileKey: existingBook?.fileKey,
            organizationSlug: org.slug,
          });
          if (!existingBook) {
            const pdfMeta = uploadedMeta ?? {
              fileKey: `orgs/${org.slug}/books/${book.fileName}`,
              fileName: book.fileName,
              mimeType: "application/pdf",
              fileSize: 2048,
            };
            await Book.create({
              organizationId: org._id,
              title: book.title,
              author: book.author,
              publisher: book.publisher || "EduPulse NCERT Study Series",
              language: book.language || "English",
              description: book.description,
              fileKey: pdfMeta.fileKey,
              fileName: pdfMeta.fileName,
              fileSize: pdfMeta.fileSize,
              mimeType: pdfMeta.mimeType,
              classId: clsDoc._id,
              subjectId: subDoc._id,
              allowDownload: book.allowDownload ?? true,
              isRestricted: book.isRestricted ?? false,
              isPublished: true,
              createdBy: teacher._id,
            });
          } else if (uploadedMeta?.uploaded) {
            existingBook.set({
              fileKey: uploadedMeta.fileKey,
              fileName: uploadedMeta.fileName,
              fileSize: uploadedMeta.fileSize,
              mimeType: uploadedMeta.mimeType,
              description: book.description,
              isPublished: true,
            });
            await existingBook.save();
          }
          stats.books += 1;
        }
      }

      // Subject Unit / Comprehensive Tests
      if (subSpec.unitTests?.length) {
        for (const ut of subSpec.unitTests) {
          const targetQMeta = ut.chapterTitles?.length
            ? ut.chapterTitles.flatMap(
                (t) => subjectQuestionIdsByChapterTitle.get(t) ?? []
              )
            : Array.from(subjectQuestionIdsByChapterTitle.values()).flat();

          const qIds = targetQMeta.map((q) => q.id).slice(0, 40);
          const totalMarks = targetQMeta
            .slice(0, 40)
            .reduce((acc, q) => acc + q.marks, 0);
          if (qIds.length === 0) continue;

          await Test.findOneAndUpdate(
            { organizationId: org._id, title: ut.title },
            {
              organizationId: org._id,
              title: ut.title,
              description: ut.description,
              instructions:
                ut.instructions ||
                "Attempt all questions within the allotted time. Instant evaluation enabled.",
              classId: clsDoc._id,
              subjectId: subDoc._id,
              chapterIds: allSubjectChapterIds,
              questionIds: qIds,
              totalMarks,
              passingMarks: Math.max(1, Math.ceil(totalMarks * 0.4)),
              durationMinutes: ut.durationMinutes ?? Math.max(15, qIds.length * 2),
              startDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
              endDate,
              maxAttempts: ut.maxAttempts ?? 3,
              enableNegativeMarking: ut.enableNegativeMarking ?? false,
              shuffleQuestions: true,
              showResultsImmediately: true,
              allowAnswerReview: true,
              status: TEST_STATUS.PUBLISHED,
              createdBy: teacher._id,
            },
            { upsert: true }
          );
          stats.tests += 1;
        }
      } else if (allSubjectQuestionIds.length >= 6) {
        // Auto-create a comprehensive subject mock exam per core subject
        const qIds = allSubjectQuestionIds.slice(0, 30);
        const cappedMarks = Array.from(subjectQuestionIdsByChapterTitle.values())
          .flat()
          .slice(0, 30)
          .reduce((acc, q) => acc + q.marks, 0);
        const finalMarks = cappedMarks || allSubjectTotalMarks;
        await Test.findOneAndUpdate(
          {
            organizationId: org._id,
            title: `${config.className} ${subSpec.name} — Comprehensive Mastery Test`,
          },
          {
            organizationId: org._id,
            title: `${config.className} ${subSpec.name} — Comprehensive Mastery Test`,
            description: `Full-syllabus revision test spanning chapters of ${config.className} ${subSpec.name}.`,
            instructions:
              "This comprehensive exam tests conceptual clarity across all chapters. Instant answer review is enabled.",
            classId: clsDoc._id,
            subjectId: subDoc._id,
            chapterIds: allSubjectChapterIds,
            questionIds: qIds,
            totalMarks: finalMarks,
            passingMarks: Math.max(1, Math.ceil(finalMarks * 0.4)),
            durationMinutes: Math.min(90, Math.max(20, qIds.length * 2)),
            startDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
            endDate,
            maxAttempts: 3,
            enableNegativeMarking: false,
            shuffleQuestions: true,
            showResultsImmediately: true,
            allowAnswerReview: true,
            status: TEST_STATUS.PUBLISHED,
            createdBy: teacher._id,
          },
          { upsert: true }
        );
        stats.tests += 1;
      }
    }

    // 4. General Knowledge Test Series (optional)
    if (config.gkQuestions?.length) {
      const gkSubject = await Subject.findOneAndUpdate(
        {
          organizationId: org._id,
          classId: clsDoc._id,
          slug: "general-knowledge",
        },
        {
          organizationId: org._id,
          name: "General Knowledge",
          slug: "general-knowledge",
          description:
            config.gkSubjectDescription ||
            `${config.className} General Awareness — India, Science, Heritage, and Everyday Knowledge.`,
          classId: clsDoc._id,
          status: ENTITY_STATUS.ACTIVE,
          order: config.subjects.length + 1,
          createdBy: teacher._id,
        },
        { upsert: true, returnDocument: "after" }
      );
      stats.subjects += 1;

      const gkQIds: mongoose.Types.ObjectId[] = [];
      let gkTotalMarks = 0;
      for (const gq of config.gkQuestions) {
        validateQuestionSpec(gq, `${config.className} > GK`);
        const qDoc = await Question.findOneAndUpdate(
          {
            organizationId: org._id,
            subjectId: gkSubject._id,
            questionText: gq.text,
          },
          {
            organizationId: org._id,
            questionText: gq.text,
            type: gq.type,
            options: gq.options,
            correctAnswers: gq.correctAnswers,
            marks: gq.marks,
            negativeMarks: gq.negativeMarks,
            explanation: gq.explanation,
            difficulty: gq.difficulty,
            classId: clsDoc._id,
            subjectId: gkSubject._id,
            createdBy: teacher._id,
          },
          { upsert: true, returnDocument: "after" }
        );
        gkQIds.push(qDoc._id);
        gkTotalMarks += gq.marks;
        stats.questions += 1;
      }

      const gkTitle =
        config.gkTestTitle || `${config.className} General Knowledge — Practice Test`;
      await Test.findOneAndUpdate(
        { organizationId: org._id, title: gkTitle },
        {
          organizationId: org._id,
          title: gkTitle,
          description:
            config.gkTestDescription ||
            `General Knowledge and awareness assessment for ${config.className}.`,
          instructions: `Answer all ${gkQIds.length} questions carefully.`,
          classId: clsDoc._id,
          subjectId: gkSubject._id,
          chapterIds: [],
          questionIds: gkQIds,
          totalMarks: gkTotalMarks,
          passingMarks: Math.max(1, Math.ceil(gkTotalMarks * 0.5)),
          durationMinutes: Math.max(10, gkQIds.length * 2),
          startDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
          endDate,
          maxAttempts: 3,
          enableNegativeMarking: false,
          shuffleQuestions: true,
          showResultsImmediately: true,
          allowAnswerReview: true,
          status: TEST_STATUS.PUBLISHED,
          createdBy: teacher._id,
        },
        { upsert: true }
      );
      stats.tests += 1;
    }

    // 5. Notifications (idempotent per class & title)
    const notificationsToSeed: SeedNotificationSpec[] = config.notifications
      ?.length
      ? config.notifications
      : [
          {
            type: NOTIFICATION_TYPES.NOTE,
            title: `${config.className}: Full NCERT Study Guides Published`,
            message: `Explore comprehensive chapter notes, worked examples, and key formulas for all ${config.className} subjects.`,
            link: "/student/notes",
          },
          {
            type: NOTIFICATION_TYPES.TEST,
            title: `${config.className}: Chapter & Mastery Quizzes Live`,
            message: `Practice with ${stats.questions}+ NCERT-aligned questions across ${stats.tests} interactive quizzes.`,
            link: "/student/tests",
          },
        ];

    for (const notif of notificationsToSeed) {
      const exists = await Notification.findOne({
        organizationId: org._id,
        classId: clsDoc._id,
        title: notif.title,
      });
      if (!exists) {
        await Notification.create({
          organizationId: org._id,
          classId: clsDoc._id,
          type: notif.type,
          title: notif.title,
          message: notif.message,
          link: notif.link || "/student/classes",
          createdBy: teacher._id,
        });
      }
      stats.notifications += 1;
    }

    // 6. Seed 1 completed demo attempt + 1 note completion for primary student (if none exists)
    const primaryStudent = demoStudents.find(
      (s) => s.email === "student@edupulse.local"
    );
    if (primaryStudent && firstNoteId) {
      await Enrollment.findOneAndUpdate(
        {
          organizationId: org._id,
          studentId: primaryStudent._id,
          classId: clsDoc._id,
        },
        { $addToSet: { completedNotes: firstNoteId } }
      );
    }
    if (primaryStudent && firstPublishedTest) {
      const existingAttemptCount = await TestAttempt.countDocuments({
        organizationId: org._id,
        testId: firstPublishedTest.testId,
        studentId: primaryStudent._id,
      });
      if (existingAttemptCount === 0) {
        const qList = firstPublishedTest.questions;
        const now = new Date();
        await TestAttempt.create({
          organizationId: org._id,
          testId: firstPublishedTest.testId,
          studentId: primaryStudent._id,
          attemptNumber: 1,
          questionOrder: qList.map((q) => q.id),
          answers: qList.map((q) => ({
            questionId: q.id,
            selectedOptions: q.firstAns,
            markedForReview: false,
          })),
          status: ATTEMPT_STATUS.SUBMITTED,
          startedAt: new Date(now.getTime() - 15 * 60 * 1000),
          expiresAt: new Date(now.getTime() + 15 * 60 * 1000),
          submittedAt: new Date(now.getTime() - 5 * 60 * 1000),
          timeTakenSeconds: 180,
          totalQuestions: qList.length,
          attemptedCount: qList.length,
          correctCount: qList.length,
          incorrectCount: 0,
          unansweredCount: 0,
          totalMarks: firstPublishedTest.totalMarks,
          obtainedMarks: firstPublishedTest.totalMarks,
          percentage: 100,
          isPassed: true,
        });
      }
    }

    console.log(`✅ ${config.className} seeding complete (upsert-only):`);
    console.log(
      `   Subjects: ${stats.subjects} | Chapters: ${stats.chapters} | Notes: ${stats.notes} | Books: ${stats.books} | Videos: ${stats.videos} | Questions: ${stats.questions} | Tests: ${stats.tests}`
    );
  } finally {
    await mongoose.disconnect();
  }
}
