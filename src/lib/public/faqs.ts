export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export function getPublicFaqs(orgName?: string | null): FaqItem[] {
  const workspaceLabel = orgName || "your coaching institute or school";
  return [
    {
      category: "Enrollment",
      question: "How do students enroll in a class or coaching batch?",
      answer: `Open the Courses catalog or your institute's portal link, select the class you want to join, and complete student registration using your organization code. For ${workspaceLabel}, enrollments either activate immediately or enter teacher approval depending on organization settings.`,
    },
    {
      category: "Study Materials",
      question: "What formats of notes, books, and lectures are included?",
      answer:
        "Chapters combine interactive HTML study notes with colored formula callouts, secure PDF notes (view-only or downloadable per teacher policy), digital reference books, curated YouTube lecture playlists with progress tracking, and spaced-repetition flashcards.",
    },
    {
      category: "Online Tests",
      question: "How do timed online exams and Practice Quiz Lab work?",
      answer:
        "Timed tests support single-choice MCQs, True/False, and Multi-Select questions with automatic answer autosave, page-refresh recovery, mark-for-review navigation, optional negative marking, and instant detailed scorecards. Students can also launch topic-wise practice drills anytime.",
    },
    {
      category: "Multi-Org",
      question: "How do multiple schools or coaching institutes use one LMS?",
      answer:
        "Each school or coaching institute operates inside its own isolated multi-tenant workspace with a dedicated public portal URL (/org/your-slug), custom logo and brand colors, role-based staff accounts, and strict tenant separation for all student data and materials.",
    },
    {
      category: "Preview & Access",
      question: "Can students and parents preview a chapter before registering?",
      answer:
        "Yes. Prospective students and parents can click Preview Sample on published courses in the public catalog to inspect a free sample chapter note excerpt or lecture preview before creating an account.",
    },
    {
      category: "Devices",
      question: "Does EduPulse LMS work on mobile phones, tablets, and laptops?",
      answer:
        "Yes. Every public page, course reader, video lecture, and exam screen adapts automatically across 360px smartphones, tablets, and multi-column desktop screens in both light and dark modes.",
    },
  ];
}
