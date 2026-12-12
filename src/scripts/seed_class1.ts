import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS1_ENGLISH } from "./data/class1/english";
import { CLASS1_MATHEMATICS } from "./data/class1/mathematics";
import { CLASS1_HINDI } from "./data/class1/hindi";
import { CLASS1_EVS } from "./data/class1/evs";
import { CLASS1_COMPUTER } from "./data/class1/computer";

async function seedClass1() {
  await runClassSeed({
    className: "Class 1",
    classSlug: "class-1",
    order: 1,
    description:
      "Class 1 CBSE / NCERT (2026–27) — Complete foundational learning across English (Mridang), Mathematics (Joyful Mathematics), Hindi (Sarangi), EVS (Our World & Surroundings), Computer & Digital Skills, and General Knowledge.",
    subjects: [CLASS1_ENGLISH, CLASS1_MATHEMATICS, CLASS1_HINDI, CLASS1_EVS, CLASS1_COMPUTER],
    unpublishLegacyChaptersForSubjects: [
      "english",
      "mathematics",
      "hindi",
      "evs",
      "computer-digital-skills",
    ],
    gkSubjectDescription:
      "Class 1 General Knowledge — India's national symbols, seasons, days, nature, and everyday smart awareness.",
    gkTestTitle: "Class 1 General Knowledge — Mastery Quiz",
    gkTestDescription:
      "8-question Class 1 GK assessment covering India's national symbols, colours, animals, calendar, and everyday awareness.",
    gkQuestions: [
      {
        text: "What colour is the sky on a clear, sunny day?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Green" },
          { id: "b", text: "Blue" },
          { id: "c", text: "Red" },
          { id: "d", text: "Purple" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "On a clear sunny day, the sky appears bright blue.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which festival is popularly known as the 'Festival of Lights'?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Holi" },
          { id: "b", text: "Diwali" },
          { id: "c", text: "Baisakhi" },
          { id: "d", text: "Onam" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Diwali is celebrated as the Festival of Lights with diyas and lamps.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "How many days are there in one week?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "5 days" },
          { id: "b", text: "6 days" },
          { id: "c", text: "7 days" },
          { id: "d", text: "10 days" },
        ],
        correctAnswers: ["c"],
        marks: 1,
        negativeMarks: 0,
        explanation: "There are 7 days in a week: Monday through Sunday.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which animal is called the 'Ship of the Desert'?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Horse" },
          { id: "b", text: "Camel" },
          { id: "c", text: "Elephant" },
          { id: "d", text: "Zebra" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "A camel can walk easily on hot sand and survive for days without water, so it is called the ship of the desert.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "What is the national bird of India?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Peacock" },
          { id: "b", text: "Parrot" },
          { id: "c", text: "Sparrow" },
          { id: "d", text: "Pigeon" },
        ],
        correctAnswers: ["a"],
        marks: 1,
        negativeMarks: 0,
        explanation: "The Indian peacock is the national bird of India.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "What is the national flower of India?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Sunflower" },
          { id: "b", text: "Lotus" },
          { id: "c", text: "Rose" },
          { id: "d", text: "Marigold" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "The lotus is the national flower of India.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "There are 12 months in a year.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["true"],
        marks: 1,
        negativeMarks: 0,
        explanation: "One calendar year has 12 months from January to December.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Select ALL colours found in India's National Flag (Tiranga):",
        type: QUESTION_TYPES.MULTI_SELECT,
        options: [
          { id: "a", text: "Saffron" },
          { id: "b", text: "White" },
          { id: "c", text: "Green" },
          { id: "d", text: "Black" },
        ],
        correctAnswers: ["a", "b", "c"],
        marks: 2,
        negativeMarks: 0,
        explanation: "India's Tiranga has Saffron on top, White in the middle (with a Navy Blue Ashoka Chakra), and Green at the bottom.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
    ],
    notifications: [
      {
        type: NOTIFICATION_TYPES.NOTE,
        title: "Class 1: Complete NCERT Mridang, Joyful Maths, Sarangi & EVS Notes Live",
        message:
          "Explore all 51 Class 1 chapters with colourful study boxes, phonics & matra tables, worked picture sums, and downloadable PDF companions.",
        link: "/student/notes",
      },
      {
        type: NOTIFICATION_TYPES.TEST,
        title: "Class 1: Interactive Chapter Quizzes & Unit Tests Published",
        message:
          "Test your skills across English, Mathematics, Hindi, EVS, and Class 1 General Knowledge quizzes with instant explanations.",
        link: "/student/tests",
      },
    ],
  });
}

seedClass1().catch((err) => {
  console.error("Class 1 seed failed:", err);
  process.exit(1);
});
