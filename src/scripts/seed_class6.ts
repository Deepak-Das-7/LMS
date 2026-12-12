import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS6_ENGLISH } from "./data/class6/english";
import { CLASS6_HINDI } from "./data/class6/hindi";
import { CLASS6_MATHEMATICS } from "./data/class6/mathematics";
import { CLASS6_SCIENCE } from "./data/class6/science";
import { CLASS6_SOCIAL_SCIENCE } from "./data/class6/social-science";
import { CLASS6_SANSKRIT } from "./data/class6/sanskrit";
import { CLASS6_COMPUTER_VOCATIONAL } from "./data/class6/computer-vocational";

async function seedClass6() {
  await runClassSeed({
    className: "Class 6",
    classSlug: "class-6",
    order: 6,
    description:
      "Class 6 Middle Stage (NCF-SE / NCERT 2025–26 & 2026–27) — Complete curriculum across English (Poorvi), Hindi (Malhar), Mathematics (Ganita Prakash), Science (Curiosity), Social Science (Exploring Society: India and Beyond), Sanskrit (Deepakam), Computer Science & Vocational Skills (Kaushal Bodh), and General Knowledge.",
    subjects: [
      CLASS6_ENGLISH,
      CLASS6_HINDI,
      CLASS6_MATHEMATICS,
      CLASS6_SCIENCE,
      CLASS6_SOCIAL_SCIENCE,
      CLASS6_SANSKRIT,
      CLASS6_COMPUTER_VOCATIONAL,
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
      "Class 6 General Knowledge — Ancient Indian Civilisation, Space, Oceans & Continents, Civics, Health & Nutrition, and National Symbols.",
    gkTestTitle: "Class 6 General Knowledge — Mastery Quiz",
    gkTestDescription:
      "10-question Class 6 GK assessment covering Harappan heritage, space exploration, nutrition, continents/oceans, and Indian civic life.",
    gkQuestions: [
      {
        text: "Which ancient Harappan city in Gujarat is famous for its water reservoirs and UNESCO World Heritage status?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Dholavira" },
          { id: "b", text: "Taxila" },
          { id: "c", text: "Ujjain" },
          { id: "d", text: "Kashi" },
        ],
        correctAnswers: ["a"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "Dholavira (Kutch, Gujarat) is renowned for advanced Harappan town planning and stepped water reservoirs.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "Which planet is closest in distance to the Sun?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Venus" },
          { id: "b", text: "Mercury" },
          { id: "c", text: "Mars" },
          { id: "d", text: "Earth" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Mercury is the innermost planet in our solar system.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which vitamin is primarily obtained when human skin is exposed to morning sunlight and strengthens bones?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Vitamin A" },
          { id: "b", text: "Vitamin C" },
          { id: "c", text: "Vitamin D" },
          { id: "d", text: "Vitamin K" },
        ],
        correctAnswers: ["c"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Vitamin D helps the body absorb calcium for strong bones and teeth.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which is the largest ocean on Earth?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Atlantic Ocean" },
          { id: "b", text: "Indian Ocean" },
          { id: "c", text: "Pacific Ocean" },
          { id: "d", text: "Arctic Ocean" },
        ],
        correctAnswers: ["c"],
        marks: 1,
        negativeMarks: 0,
        explanation: "The Pacific Ocean covers nearly one-third of Earth's surface and is the largest ocean.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which organ of rural local self-government consists of all adult voters in a village?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Municipal Corporation" },
          { id: "b", text: "Gram Sabha" },
          { id: "c", text: "High Court" },
          { id: "d", text: "Lok Sabha" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "The Gram Sabha includes all adult residents of a village panchayat area.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "What is the standard normal human body temperature on the Celsius scale?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "32°C" },
          { id: "b", text: "37°C" },
          { id: "c", text: "42°C" },
          { id: "d", text: "98.6°C" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Normal human body temperature is about 37°C (98.6°F).",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "The Prime Meridian (0° longitude) passes through Greenwich near London.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["true"],
        marks: 1,
        negativeMarks: 0,
        explanation: "True. Greenwich defines 0° longitude, the international reference line for time zones.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Select ALL Indian spices noted in Ayurveda and kitchen traditions for soothing digestion or colds:",
        type: QUESTION_TYPES.MULTI_SELECT,
        options: [
          { id: "a", text: "Turmeric (Haldi)" },
          { id: "b", text: "Ginger (Adrak)" },
          { id: "c", text: "Tulsi / Black Pepper" },
          { id: "d", text: "Plastic granules" },
        ],
        correctAnswers: ["a", "b", "c"],
        marks: 2,
        negativeMarks: 0,
        explanation: "Turmeric, ginger, and black pepper/tulsi are traditional healing culinary herbs and spices.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
    ],
    notifications: [
      {
        type: NOTIFICATION_TYPES.NOTE,
        title: "Class 6: Complete NCERT Poorvi, Malhar, Ganita Prakash, Curiosity & Deepakam Live",
        message:
          "Read detailed study guides, worked problems, experiments, Sanskrit grammar tables, and downloadable PDF companions for every Class 6 chapter.",
        link: "/student/notes",
      },
      {
        type: NOTIFICATION_TYPES.TEST,
        title: "Class 6 Chapter Quizzes & Unit Exams Open",
        message:
          "Test your understanding across all 6 subjects plus General Knowledge with instant feedback.",
        link: "/student/tests",
      },
    ],
  });
}

seedClass6().catch((err) => {
  console.error("Class 6 seed failed:", err);
  process.exit(1);
});
