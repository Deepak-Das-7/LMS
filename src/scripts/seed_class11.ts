import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS11_PHYSICS } from "./data/class11/physics";
import { CLASS11_CHEMISTRY } from "./data/class11/chemistry";
import { CLASS11_MATHEMATICS } from "./data/class11/mathematics";
import { CLASS11_BIOLOGY } from "./data/class11/biology";
import { CLASS11_ENGLISH, CLASS11_HINDI, CLASS11_SANSKRIT } from "./data/class11/languages";
import {
  CLASS11_ACCOUNTANCY,
  CLASS11_BUSINESS_STUDIES,
  CLASS11_ECONOMICS,
} from "./data/class11/commerce";
import {
  CLASS11_HISTORY,
  CLASS11_POLITICAL_SCIENCE,
  CLASS11_GEOGRAPHY,
} from "./data/class11/humanities";
import {
  CLASS11_COMPUTER_SCIENCE,
  CLASS11_PHYSICAL_EDUCATION,
} from "./data/class11/cs-pe";

async function seedClass11() {
  await runClassSeed({
    className: "Class 11",
    classSlug: "class-11",
    order: 11,
    description:
      "Class 11 Senior Secondary (CBSE / NCERT 2026–27) — Complete Science, Commerce, Humanities, Language & Elective curriculum across Physics, Chemistry, Mathematics, Biology, English, Hindi, Sanskrit, Accountancy, Business Studies, Economics, History, Political Science, Geography, Computer Science, Physical Education, and General Knowledge.",
    subjects: [
      CLASS11_PHYSICS,
      CLASS11_CHEMISTRY,
      CLASS11_MATHEMATICS,
      CLASS11_BIOLOGY,
      CLASS11_ENGLISH,
      CLASS11_HINDI,
      CLASS11_SANSKRIT,
      CLASS11_ACCOUNTANCY,
      CLASS11_BUSINESS_STUDIES,
      CLASS11_ECONOMICS,
      CLASS11_HISTORY,
      CLASS11_POLITICAL_SCIENCE,
      CLASS11_GEOGRAPHY,
      CLASS11_COMPUTER_SCIENCE,
      CLASS11_PHYSICAL_EDUCATION,
    ],
    unpublishLegacyChaptersForSubjects: [
      "physics",
      "chemistry",
      "mathematics",
      "biology",
      "english",
      "hindi",
      "sanskrit",
      "accountancy",
      "business-studies",
      "economics",
      "history",
      "political-science",
      "geography",
      "computer-science",
      "physical-education",
    ],
    gkSubjectDescription:
      "Class 11 General Knowledge & Academic Awareness — Fundamental Physics Constants, Economic Institutions, Indian Heritage, and Competitive Exam Facts.",
    gkTestTitle: "Class 11 General Knowledge & Foundation Aptitude Test",
    gkTestDescription:
      "Curated Class 11 multi-disciplinary assessment spanning scientific constants, RBI/SEBI finance, Indian literature, and national institutions.",
    gkQuestions: [
      {
        text: "How many base physical quantities are defined in the International System of Units (SI)?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "5" },
          { id: "b", text: "7" },
          { id: "c", text: "9" },
          { id: "d", text: "11" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0.5,
        explanation:
          "There are 7 SI base quantities: length (m), mass (kg), time (s), electric current (A), temperature (K), amount of substance (mol), and luminous intensity (cd).",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "What is the approximate numerical value of Avogadro's constant (N_A)?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "6.022 x 10^20 mol^-1" },
          { id: "b", text: "6.022 x 10^23 mol^-1" },
          { id: "c", text: "1.602 x 10^-19 mol^-1" },
          { id: "d", text: "8.314 mol^-1" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0.5,
        explanation: "One mole of any substance contains approximately 6.022 x 10^23 elementary entities.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which regulatory body oversees India's capital markets and protects investor interests?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "TRAI" },
          { id: "b", text: "IRDAI" },
          { id: "c", text: "SEBI" },
          { id: "d", text: "FSSAI" },
        ],
        correctAnswers: ["c"],
        marks: 2,
        negativeMarks: 0.5,
        explanation: "The Securities and Exchange Board of India (SEBI) regulates stock exchanges and securities markets.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "In Double-Entry Accounting, the fundamental Accounting Equation is:",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Assets = Liabilities - Capital" },
          { id: "b", text: "Assets = Liabilities + Capital" },
          { id: "c", text: "Capital = Assets + Liabilities" },
          { id: "d", text: "Revenue = Assets + Expenses" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0.5,
        explanation: "Resources owned (Assets) are financed by claims of outsiders (Liabilities) plus owners (Capital).",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Who wrote 'The Portrait of a Lady' featured in NCERT Class 11 Hornbill?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Khushwant Singh" },
          { id: "b", text: "Vikram Seth" },
          { id: "c", text: "Ruskin Bond" },
          { id: "d", text: "R. K. Narayan" },
        ],
        correctAnswers: ["a"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Khushwant Singh authored the biographical memoir 'The Portrait of a Lady'.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "For any thermodynamic cyclic process, the net change in internal energy (Delta U) is zero.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["true"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "True. Internal energy U is a state function; returning to the initial state makes Delta U = 0.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "Select ALL valid accounting conventions studied in Class 11 Accountancy:",
        type: QUESTION_TYPES.MULTI_SELECT,
        options: [
          { id: "a", text: "Going Concern Assumption" },
          { id: "b", text: "Accrual Basis of Accounting" },
          { id: "c", text: "Conservatism / Prudence Principle" },
          { id: "d", text: "Personal Expense Mixing Assumption" },
        ],
        correctAnswers: ["a", "b", "c"],
        marks: 3,
        negativeMarks: 0.5,
        explanation:
          "Business Entity Principle strictly separates personal expenses from business books, while Going Concern, Accrual, and Conservatism are core GAAP pillars.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
    ],
    notifications: [
      {
        type: NOTIFICATION_TYPES.NOTE,
        title: "Class 11 Senior Secondary Notes Live Across Science, Commerce, Humanities & Electives",
        message:
          "Explore full NCERT derivations, organic mechanisms, calculus, biology, accounting, world history, polity, geography, Python programming, physical education, and language guides.",
        link: "/student/notes",
      },
      {
        type: NOTIFICATION_TYPES.BOOK,
        title: "Class 11 Comprehensive Reference Handbooks (PDF) Available",
        message:
          "Download formula sheets and revision companions across all 15 Class 11 CBSE subjects including Computer Science, Physical Education, History, Political Science & Geography.",
        link: "/student/books",
      },
      {
        type: NOTIFICATION_TYPES.TEST,
        title: "Class 11 Chapter Quizzes & Competitive Unit Tests Active",
        message:
          "Test yourself with CBSE, JEE & NEET foundation MCQs, True/False, and Multi-Select assessments.",
        link: "/student/tests",
      },
    ],
  });
}

seedClass11().catch((err) => {
  console.error("Class 11 seed failed:", err);
  process.exit(1);
});
