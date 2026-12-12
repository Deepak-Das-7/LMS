import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS4_ENGLISH } from "./data/class4/english";
import { CLASS4_MATHEMATICS } from "./data/class4/mathematics";
import { CLASS4_HINDI } from "./data/class4/hindi";
import { CLASS4_EVS } from "./data/class4/evs";
import { CLASS4_COMPUTER } from "./data/class4/computer";

async function seedClass4() {
  await runClassSeed({
    className: "Class 4",
    classSlug: "class-4",
    order: 4,
    description:
      "Class 4 CBSE / NCERT (2026–27 NCF-SE) — Preparatory stage covering English (Santoor), Mathematics (Maths Mela), Hindi (Veena), EVS (Our Wondrous World), Computer & Digital Skills, and General Knowledge.",
    subjects: [CLASS4_ENGLISH, CLASS4_MATHEMATICS, CLASS4_HINDI, CLASS4_EVS, CLASS4_COMPUTER],
    unpublishLegacyChaptersForSubjects: [
      "english",
      "mathematics",
      "hindi",
      "evs",
      "computer-digital-skills",
    ],
    gkSubjectDescription:
      "Class 4 General Knowledge — Indian geography, solar system, inventions, civics, and everyday science.",
    gkTestTitle: "Class 4 General Knowledge — Mastery Quiz",
    gkTestDescription:
      "8-question Class 4 GK quiz on India, planets, famous scientists, Braille, and environmental care.",
    gkQuestions: [
      {
        text: "Who invented the Braille script so visually impaired people can read by touch?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Louis Braille" },
          { id: "b", text: "Thomas Edison" },
          { id: "c", text: "Alexander Graham Bell" },
          { id: "d", text: "Albert Einstein" },
        ],
        correctAnswers: ["a"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Louis Braille developed the six-dot raised tactile Braille writing system.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which planet is known as the 'Red Planet'?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Venus" },
          { id: "b", text: "Mars" },
          { id: "c", text: "Mercury" },
          { id: "d", text: "Jupiter" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Mars looks reddish due to iron oxide dust on its surface.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which harvest festival is famously celebrated in Kerala with floral Pookkalam and boat races?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Bihu" },
          { id: "b", text: "Onam" },
          { id: "c", text: "Lohri" },
          { id: "d", text: "Pongal" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Onam is Kerala's harvest festival known for Pookkalam, Sadya, and Vallam Kali boat races.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which medicinal tree is known in India as 'Sarva Roga Nivarini' for its antibacterial leaves and bark?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Neem" },
          { id: "b", text: "Cactus" },
          { id: "c", text: "Pine" },
          { id: "d", text: "Palm" },
        ],
        correctAnswers: ["a"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Neem leaves, twigs, and oil have traditional medicinal and natural pesticidal uses.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "In which Indian state is the Pink City Jaipur located?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Gujarat" },
          { id: "b", text: "Madhya Pradesh" },
          { id: "c", text: "Rajasthan" },
          { id: "d", text: "Maharashtra" },
        ],
        correctAnswers: ["c"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Jaipur is the capital of Rajasthan.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "How many minutes are there in 2 hours and 15 minutes?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "115 minutes" },
          { id: "b", text: "125 minutes" },
          { id: "c", text: "135 minutes" },
          { id: "d", text: "145 minutes" },
        ],
        correctAnswers: ["c"],
        marks: 1,
        negativeMarks: 0,
        explanation: "2 * 60 + 15 = 120 + 15 = 135 minutes.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "A leap year occurs once every 4 years (with century rules) and has 366 days.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["true"],
        marks: 1,
        negativeMarks: 0,
        explanation: "In a leap year, February has 29 days, making the year 366 days long.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Select ALL sources of clean, renewable energy:",
        type: QUESTION_TYPES.MULTI_SELECT,
        options: [
          { id: "a", text: "Solar energy" },
          { id: "b", text: "Wind energy" },
          { id: "c", text: "Coal" },
          { id: "d", text: "Hydroelectric water flow" },
        ],
        correctAnswers: ["a", "b", "d"],
        marks: 2,
        negativeMarks: 0,
        explanation: "Solar, wind, and hydro energy are renewable; coal is a non-renewable fossil fuel.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
    ],
    notifications: [
      {
        type: NOTIFICATION_TYPES.NOTE,
        title: "Class 4: Complete NCERT Santoor, Maths Mela, Veena & Our Wondrous World Notes",
        message:
          "Explore full chapter guides, symmetry/measurement worked sums, grammar tables, and downloadable PDF companions across all Class 4 subjects.",
        link: "/student/notes",
      },
      {
        type: NOTIFICATION_TYPES.TEST,
        title: "Class 4 Chapter & Unit Quizzes Live",
        message:
          "Practise every chapter across English, Maths, Hindi, EVS, and GK with detailed answer explanations.",
        link: "/student/tests",
      },
    ],
  });
}

seedClass4().catch((err) => {
  console.error("Class 4 seed failed:", err);
  process.exit(1);
});
