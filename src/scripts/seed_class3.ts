import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS3_ENGLISH } from "./data/class3/english";
import { CLASS3_MATHEMATICS } from "./data/class3/mathematics";
import { CLASS3_HINDI } from "./data/class3/hindi";
import { CLASS3_EVS } from "./data/class3/evs";
import { CLASS3_COMPUTER } from "./data/class3/computer";

runClassSeed({
  className: "Class 3",
  classSlug: "class-3",
  order: 3,
  description:
    "NCERT Class 3 Foundation Curriculum — Santoor (English), Maths Mela (Mathematics), Veena (Hindi), Our Wondrous World (EVS), Computer & Digital Skills, and General Knowledge.",
  subjects: [CLASS3_ENGLISH, CLASS3_MATHEMATICS, CLASS3_HINDI, CLASS3_EVS, CLASS3_COMPUTER],
  unpublishLegacyChaptersForSubjects: [
    "english",
    "mathematics",
    "hindi",
    "evs",
    "computer-digital-skills",
  ],
  gkSubjectDescription:
    "Class 3 General Knowledge — India, space, nature, national symbols, festivals, and everyday awareness.",
  gkTestTitle: "Class 3 General Knowledge — Awareness & Discovery Quiz",
  gkTestDescription:
    "Interactive 8-question GK assessment covering India's national symbols, planets, festivals, directions, and everyday science.",
  gkQuestions: [
    {
      text: "What is the capital city of India?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "Mumbai" },
        { id: "b", text: "New Delhi" },
        { id: "c", text: "Bengaluru" },
        { id: "d", text: "Kolkata" },
      ],
      correctAnswers: ["b"],
      marks: 1,
      negativeMarks: 0,
      explanation: "New Delhi is the capital of India.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      text: "Which is the national bird of India?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "Indian Peacock" },
        { id: "b", text: "Sparrow" },
        { id: "c", text: "Parrot" },
        { id: "d", text: "Pigeon" },
      ],
      correctAnswers: ["a"],
      marks: 1,
      negativeMarks: 0,
      explanation: "The Indian Peacock (Mayur) is the national bird of India.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      text: "How many colours are there in a natural rainbow (VIBGYOR)?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "Five" },
        { id: "b", text: "Six" },
        { id: "c", text: "Seven" },
        { id: "d", text: "Ten" },
      ],
      correctAnswers: ["c"],
      marks: 1,
      negativeMarks: 0,
      explanation: "A rainbow has 7 colours: Violet, Indigo, Blue, Green, Yellow, Orange, and Red.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      text: "Which planet in our Solar System is popularly known as the 'Red Planet'?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "Earth" },
        { id: "b", text: "Mars" },
        { id: "c", text: "Saturn" },
        { id: "d", text: "Venus" },
      ],
      correctAnswers: ["b"],
      marks: 1,
      negativeMarks: 0,
      explanation: "Mars looks reddish because of iron oxide (rust-like dust) on its surface.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      text: "What is the name of India's space agency that launched the Chandrayaan missions to the Moon?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "NCERT" },
        { id: "b", text: "ISRO" },
        { id: "c", text: "RBI" },
        { id: "d", text: "UNESCO" },
      ],
      correctAnswers: ["b"],
      marks: 1,
      negativeMarks: 0,
      explanation: "ISRO (Indian Space Research Organisation) designed and launched the Chandrayaan missions.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      text: "The Sun rises in the West and sets in the East.",
      type: QUESTION_TYPES.TRUE_FALSE,
      options: [
        { id: "true", text: "True" },
        { id: "false", text: "False" },
      ],
      correctAnswers: ["false"],
      marks: 1,
      negativeMarks: 0,
      explanation: "Because Earth rotates from west to east, the Sun appears to rise in the East and set in the West.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      text: "Select ALL Indian National Festivals:",
      type: QUESTION_TYPES.MULTI_SELECT,
      options: [
        { id: "a", text: "Republic Day (26 January)" },
        { id: "b", text: "Independence Day (15 August)" },
        { id: "c", text: "Gandhi Jayanti (2 October)" },
        { id: "d", text: "Children's Day (14 November)" },
      ],
      correctAnswers: ["a", "b", "c"],
      marks: 2,
      negativeMarks: 0,
      explanation: "Republic Day, Independence Day, and Gandhi Jayanti are India's three official National Festivals.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      text: "Which colours appear on the Indian National Flag (Tiranga) along with the navy blue Ashoka Chakra?",
      type: QUESTION_TYPES.MULTI_SELECT,
      options: [
        { id: "a", text: "Saffron (top)" },
        { id: "b", text: "White (middle)" },
        { id: "c", text: "Green (bottom)" },
        { id: "d", text: "Purple" },
      ],
      correctAnswers: ["a", "b", "c"],
      marks: 2,
      negativeMarks: 0,
      explanation: "The Tiranga has three horizontal bands: Saffron at the top, White in the middle, and Green at the bottom.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
  ],
  notifications: [
    {
      type: NOTIFICATION_TYPES.NOTE,
      title: "Class 3: Complete NCERT Notes & Study Handbooks Live",
      message:
        "All 49 chapters across Santoor English, Maths Mela, Veena Hindi, and Our Wondrous World EVS now include illustrated notes, tables, solved exercises, and downloadable PDF handbooks.",
      link: "/student/notes",
    },
    {
      type: NOTIFICATION_TYPES.TEST,
      title: "Class 3: Chapter Quizzes, Term Unit Exams & GK Challenge Ready",
      message:
        "Practice with 204 interactive questions across chapter quizzes, Term I & II Unit Tests, and the Class 3 General Knowledge Quiz.",
      link: "/student/tests",
    },
  ],
}).catch((err) => {
  console.error("Class 3 seed failed:", err);
  process.exit(1);
});
