import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS2_ENGLISH } from "./data/class2/english";
import { CLASS2_MATHEMATICS } from "./data/class2/mathematics";
import { CLASS2_HINDI } from "./data/class2/hindi";
import { CLASS2_EVS } from "./data/class2/evs";
import { CLASS2_COMPUTER } from "./data/class2/computer";

async function seedClass2() {
  await runClassSeed({
    className: "Class 2",
    classSlug: "class-2",
    order: 2,
    description:
      "Class 2 CBSE / NCERT (2026–27) — Foundational stage learning across English (Mridang), Mathematics (Joyful Mathematics), Hindi (Sarangi), EVS (Our World Around Us), Computer & Digital Skills, and General Knowledge.",
    subjects: [CLASS2_ENGLISH, CLASS2_MATHEMATICS, CLASS2_HINDI, CLASS2_EVS, CLASS2_COMPUTER],
    unpublishLegacyChaptersForSubjects: [
      "english",
      "mathematics",
      "hindi",
      "evs",
      "computer-digital-skills",
    ],
    gkSubjectDescription:
      "Class 2 General Knowledge — India, seasons, directions, nature, everyday science, and good habits.",
    gkTestTitle: "Class 2 General Knowledge — Mastery Quiz",
    gkTestDescription:
      "8-question Class 2 GK assessment covering Indian heritage, transport, directions, seasons, and everyday awareness.",
    gkQuestions: [
      {
        text: "How many main cardinal directions are there (North, South, East, West)?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "2" },
          { id: "b", text: "4" },
          { id: "c", text: "6" },
          { id: "d", text: "8" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "There are 4 main cardinal directions: North, South, East, and West.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "In which direction does the Sun appear to rise every morning?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "West" },
          { id: "b", text: "North" },
          { id: "c", text: "East" },
          { id: "d", text: "South" },
        ],
        correctAnswers: ["c"],
        marks: 1,
        negativeMarks: 0,
        explanation: "The Sun always rises in the East and sets in the West.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which is the capital city of India?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Mumbai" },
          { id: "b", text: "New Delhi" },
          { id: "c", text: "Kolkata" },
          { id: "d", text: "Chennai" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "New Delhi is the capital of India.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which part of a plant grows under the soil and absorbs water?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Leaf" },
          { id: "b", text: "Flower" },
          { id: "c", text: "Root" },
          { id: "d", text: "Fruit" },
        ],
        correctAnswers: ["c"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Roots anchor the plant and absorb water and nutrients from the soil.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "What is the national fruit of India?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Apple" },
          { id: "b", text: "Banana" },
          { id: "c", text: "Mango" },
          { id: "d", text: "Orange" },
        ],
        correctAnswers: ["c"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Mango is the national fruit of India.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which vehicle runs on railway tracks?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Train" },
          { id: "b", text: "Ship" },
          { id: "c", text: "Aeroplane" },
          { id: "d", text: "Bicycle" },
        ],
        correctAnswers: ["a"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Trains run on steel railway tracks to carry passengers and goods.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "An owl is awake mostly at night and sleeps during the day.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["true"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Owls are nocturnal birds that hunt and stay active at night.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Select ALL examples of healthy everyday habits:",
        type: QUESTION_TYPES.MULTI_SELECT,
        options: [
          { id: "a", text: "Brushing teeth twice a day" },
          { id: "b", text: "Washing hands before meals" },
          { id: "c", text: "Drinking clean water" },
          { id: "d", text: "Wasting food and water" },
        ],
        correctAnswers: ["a", "b", "c"],
        marks: 2,
        negativeMarks: 0,
        explanation:
          "Good hygiene and conserving resources are healthy habits; wasting food and water is harmful.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
    ],
    notifications: [
      {
        type: NOTIFICATION_TYPES.NOTE,
        title: "Class 2: Full NCERT Mridang, Joyful Maths, Sarangi & EVS Notes Live",
        message:
          "Read complete Class 2 study guides with vocabulary tables, activity boxes, worked number puzzles, and downloadable PDF companions.",
        link: "/student/notes",
      },
      {
        type: NOTIFICATION_TYPES.TEST,
        title: "Class 2 Chapter Quizzes & Mastery Tests Published",
        message:
          "Practise every chapter of English, Mathematics, Hindi, EVS, and GK with instant feedback and explanations.",
        link: "/student/tests",
      },
    ],
  });
}

seedClass2().catch((err) => {
  console.error("Class 2 seed failed:", err);
  process.exit(1);
});
