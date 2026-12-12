import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS8_ENGLISH } from "./data/class8/english";
import { CLASS8_HINDI } from "./data/class8/hindi";
import { CLASS8_MATHEMATICS } from "./data/class8/mathematics";
import { CLASS8_SCIENCE } from "./data/class8/science";
import { CLASS8_SOCIAL_SCIENCE } from "./data/class8/social-science";
import { CLASS8_SANSKRIT } from "./data/class8/sanskrit";
import { CLASS8_COMPUTER_VOCATIONAL } from "./data/class8/computer-vocational";

async function main() {
  await runClassSeed({
    className: "Class 8",
    classSlug: "class-8",
    order: 8,
    description:
      "Middle stage capstone (NCF-SE / NCERT 2025–26 & 2026–27) — English (Poorvi), Hindi (Malhar), Mathematics (Ganita Prakash Parts I & II), Science (Curiosity), Social Science (Exploring Society: India and Beyond Parts I & II), Sanskrit (Deepakam), Computer Science & Vocational Skills (Kaushal Bodh), and General Knowledge.",
    subjects: [
      CLASS8_ENGLISH,
      CLASS8_HINDI,
      CLASS8_MATHEMATICS,
      CLASS8_SCIENCE,
      CLASS8_SOCIAL_SCIENCE,
      CLASS8_SANSKRIT,
      CLASS8_COMPUTER_VOCATIONAL,
    ],
    unpublishLegacyChaptersForSubjects: [
      "english",
      "hindi",
      "mathematics",
      "science",
      "social-science",
      "sanskrit",
      "computer-science-vocational-skills",
    ],
    gkSubjectDescription:
      "Class 8 General Knowledge — Indian Constitution & Heritage, Space & Science Milestones, World Geography, Current Affairs, Sports, and Logical Awareness.",
    gkTestTitle: "Class 8 General Knowledge — Starter Test",
    gkTestDescription:
      "NCERT-aligned general awareness quiz covering India's Constitution, science pioneers, geography, culture, and global institutions for Class 8.",
    gkQuestions: [
      {
        text: "Who served as the Chairman of the Drafting Committee of the Indian Constitution?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Dr. Rajendra Prasad" },
          { id: "b", text: "Dr. B.R. Ambedkar" },
          { id: "c", text: "Sardar Vallabhbhai Patel" },
          { id: "d", text: "Maulana Abul Kalam Azad" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "Dr. B.R. Ambedkar chaired the seven-member Drafting Committee that shaped the Constitution of India.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "What was the name of India's first solar observatory mission launched by ISRO to Lagrange Point L1 in 2023?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Surya-1" },
          { id: "b", text: "Aditya-L1" },
          { id: "c", text: "Gaganyaan" },
          { id: "d", text: "Mangalyaan-2" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "ISRO's Aditya-L1 mission studies the Sun's corona, solar wind, and flares from the Sun-Earth L1 halo orbit.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which Indian mathematician is famously linked with the number 1729 (the smallest number expressible as the sum of two cubes in two ways)?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Srinivasa Ramanujan" },
          { id: "b", text: "C.V. Raman" },
          { id: "c", text: "Homi J. Bhabha" },
          { id: "d", text: "Satyendra Nath Bose" },
        ],
        correctAnswers: ["a"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "1729 = 1³ + 12³ = 9³ + 10³ is celebrated worldwide as the Hardy–Ramanujan taxicab number.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which Indian state was the first to be recognized globally as 100% organic in agriculture?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Kerala" },
          { id: "b", text: "Sikkim" },
          { id: "c", text: "Punjab" },
          { id: "d", text: "Goa" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "Sikkim became India's (and the world's) first 100% organic state in 2016.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which international organization has its headquarters in Geneva, Switzerland, and coordinates global public health (such as disease eradication)?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "UNESCO" },
          { id: "b", text: "World Health Organization (WHO)" },
          { id: "c", text: "NASA" },
          { id: "d", text: "ASEAN" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "The World Health Organization (WHO), headquartered in Geneva, leads global health cooperation.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "In 2019, the International Astronomical Union named star HD 86081 'Bibha' in honour of pioneering Indian cosmic-ray physicist Dr. Bibha Chowdhuri.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["true"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "True. 'Bibha' means 'beam of light' in Bengali and Sanskrit, honouring her high-altitude meson discoveries.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "The 'Right to Education' (Article 21A) makes free and compulsory schooling a Fundamental Right for all children aged 6 to 14 in India.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["true"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "True. Inserted by the 86th Constitutional Amendment Act, Article 21A guarantees free elementary education for ages 6–14.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Select ALL Indian rivers that flow primarily westward into the Arabian Sea:",
        type: QUESTION_TYPES.MULTI_SELECT,
        options: [
          { id: "a", text: "Narmada" },
          { id: "b", text: "Tapi (Tapti)" },
          { id: "c", text: "Mahi" },
          { id: "d", text: "Godavari" },
        ],
        correctAnswers: ["a", "b", "c"],
        marks: 2,
        negativeMarks: 0,
        explanation:
          "Narmada, Tapi, and Mahi flow westward into the Arabian Sea; Godavari flows eastward into the Bay of Bengal.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
    ],
    notifications: [
      {
        type: NOTIFICATION_TYPES.NOTE,
        title: "Class 8 NCERT Study Guides & PDF Handbooks Published",
        message:
          "Explore full chapter notes, worked math & science numericals, literary & historical analyses, grammar tables, and downloadable PDF handbooks for Poorvi, Malhar, Ganita Prakash, Curiosity, Exploring Society, and Deepakam.",
        link: "/student/notes",
      },
      {
        type: NOTIFICATION_TYPES.TEST,
        title: "Class 8 Chapter Quizzes & Term Unit Exams Now Live",
        message:
          "Practice chapter-wise interactive quizzes (MCQ, True/False & Multi-Select) and Term Unit Exams across all 6 NCERT subjects plus General Knowledge.",
        link: "/student/tests",
      },
    ],
  });
}

main().catch((err) => {
  console.error("Class 8 seed failed:", err);
  process.exit(1);
});
