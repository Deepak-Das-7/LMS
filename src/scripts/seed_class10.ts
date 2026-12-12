import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS10_MATHEMATICS } from "./data/class10/mathematics";
import { CLASS10_SCIENCE } from "./data/class10/science";
import {
  CLASS10_HISTORY,
  CLASS10_GEOGRAPHY,
  CLASS10_POLITICAL_SCIENCE,
  CLASS10_ECONOMICS,
} from "./data/class10/social-science";
import { CLASS10_FIRST_FLIGHT, CLASS10_FOOTPRINTS } from "./data/class10/english";
import {
  CLASS10_HINDI_COURSE_A,
  CLASS10_HINDI_COURSE_B,
  CLASS10_SANSKRIT,
} from "./data/class10/hindi-sanskrit";
import { CLASS10_COMPUTER_AI } from "./data/class10/computer-ai";

async function seedClass10() {
  await runClassSeed({
    className: "Class 10",
    classSlug: "class-10",
    order: 10,
    description:
      "Class 10 CBSE Board Curriculum (NCERT 2026–27) — Complete board mastery across Mathematics, Science, Social Science (History, Geography, Political Science, Economics), English (First Flight & Footprints Without Feet), Hindi (Course A & B), Sanskrit (Shemushi), Computer Applications & Artificial Intelligence (CBSE 165/417), and General Knowledge.",
    subjects: [
      CLASS10_MATHEMATICS,
      CLASS10_SCIENCE,
      CLASS10_HISTORY,
      CLASS10_GEOGRAPHY,
      CLASS10_POLITICAL_SCIENCE,
      CLASS10_ECONOMICS,
      CLASS10_FIRST_FLIGHT,
      CLASS10_FOOTPRINTS,
      CLASS10_HINDI_COURSE_A,
      CLASS10_HINDI_COURSE_B,
      CLASS10_SANSKRIT,
      CLASS10_COMPUTER_AI,
    ],
    unpublishLegacyChaptersForSubjects: [
      "mathematics",
      "science",
      "social-science-history",
      "social-science-geography",
      "social-science-political-science",
      "social-science-economics",
      "english-first-flight",
      "english-footprints-without-feet",
      "hindi-kshitij-kritika-course-a",
      "hindi-sparsh-sanchayan-course-b",
      "sanskrit-shemushi-part-2",
      "computer-applications-artificial-intelligence",
    ],
    archiveLegacySubjectSlugs: ["english", "hindi", "social-science"],
    gkSubjectDescription:
      "Class 10 General Knowledge — Indian Constitution, Scientific Discoveries, Global Institutions, Economics, and Board-Level Awareness.",
    gkTestTitle: "Class 10 General Knowledge & Board Awareness — Practice Test",
    gkTestDescription:
      "Assessment covering Indian polity, RBI/monetary institutions, ISRO missions, international treaties, and science milestones.",
    gkQuestions: [
      {
        text: "Which Constitutional Amendment Act gave constitutional status to Panchayati Raj Institutions in India (1992)?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "42nd Amendment" },
          { id: "b", text: "73rd Amendment" },
          { id: "c", text: "86th Amendment" },
          { id: "d", text: "101st Amendment" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0.5,
        explanation:
          "The 73rd Constitutional Amendment Act (1992) established the three-tier Panchayati Raj rural local self-government system.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "Who is known as the 'Missile Man of India' and also served as the 11th President of India?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Vikram Sarabhai" },
          { id: "b", text: "Dr. A. P. J. Abdul Kalam" },
          { id: "c", text: "Satish Dhawan" },
          { id: "d", text: "Homi J. Bhabha" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "Dr. A. P. J. Abdul Kalam led India's Integrated Guided Missile Development Programme and served as President (2002–2007).",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which institution issues currency notes in India and supervises formal sector credit?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "SEBI" },
          { id: "b", text: "Reserve Bank of India (RBI)" },
          { id: "c", text: "NITI Aayog" },
          { id: "d", text: "State Bank of India" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "The Reserve Bank of India (RBI) issues currency on behalf of the central government and supervises banks.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "The Bretton Woods Conference (1944) led to the creation of which twin international institutions?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "WTO and UNESCO" },
          { id: "b", text: "IMF and World Bank (IBRD)" },
          { id: "c", text: "NATO and ASEAN" },
          { id: "d", text: "WHO and UNICEF" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0.5,
        explanation:
          "The International Monetary Fund (IMF) and World Bank were established as the Bretton Woods twins in 1944.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "Which Indian solar mission was successfully inserted into a halo orbit around Lagrange point L1 in January 2024?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Aditya-L1" },
          { id: "b", text: "Gaganyaan-1" },
          { id: "c", text: "Astrosat" },
          { id: "d", text: "Shukrayaan" },
        ],
        correctAnswers: ["a"],
        marks: 2,
        negativeMarks: 0,
        explanation:
          "ISRO's Aditya-L1 continuously observes the Sun's photosphere, chromosphere, and corona from Sun-Earth L1.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "What is the pH value of pure neutral distilled water at 25°C?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "0" },
          { id: "b", text: "5" },
          { id: "c", text: "7" },
          { id: "d", text: "14" },
        ],
        correctAnswers: ["c"],
        marks: 1,
        negativeMarks: 0,
        explanation: "On the pH scale (0–14), 7 indicates strict neutrality.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Under CBSE Class 10 Board guidelines, both Mathematics Standard and Mathematics Basic follow the exact same NCERT textbook chapters.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["true"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "True. Both papers share identical NCERT chapters and differ only in question difficulty and conceptual depth.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Select ALL rivers that drain eastwards into the Bay of Bengal:",
        type: QUESTION_TYPES.MULTI_SELECT,
        options: [
          { id: "a", text: "Godavari" },
          { id: "b", text: "Krishna" },
          { id: "c", text: "Mahanadi" },
          { id: "d", text: "Narmada" },
        ],
        correctAnswers: ["a", "b", "c"],
        marks: 3,
        negativeMarks: 0.5,
        explanation:
          "Godavari, Krishna, and Mahanadi flow east into the Bay of Bengal; Narmada flows west into the Arabian Sea.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
    ],
    notifications: [
      {
        type: NOTIFICATION_TYPES.NOTE,
        title: "Class 10 Board Study Guides & Formula Books Live Across All Subjects",
        message:
          "Access full NCERT Class 10 notes, derivations, balanced equations, maps, literary analyses, and downloadable PDF handbooks across Maths, Science, SST, English, Hindi & Sanskrit.",
        link: "/student/notes",
      },
      {
        type: NOTIFICATION_TYPES.BOOK,
        title: "Class 10 Board Revision Handbooks (PDF) Published",
        message:
          "Download complete subject handbooks including theorems, physics/chemistry formula compendiums, and history timelines.",
        link: "/student/books",
      },
      {
        type: NOTIFICATION_TYPES.TEST,
        title: "Class 10 Chapter Quizzes & Full Subject Mock Tests Open",
        message:
          "Practise board-level MCQs, True/False, and Multi-Select questions with negative marking and worked solutions.",
        link: "/student/tests",
      },
    ],
  });
}

seedClass10().catch((err) => {
  console.error("Class 10 seed failed:", err);
  process.exit(1);
});
