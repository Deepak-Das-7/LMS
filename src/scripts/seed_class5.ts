import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS5_ENGLISH } from "./data/class5/english";
import { CLASS5_HINDI } from "./data/class5/hindi";
import { CLASS5_MATHEMATICS } from "./data/class5/mathematics";
import { CLASS5_EVS } from "./data/class5/evs";
import { CLASS5_COMPUTER } from "./data/class5/computer";

runClassSeed({
  className: "Class 5",
  classSlug: "class-5",
  order: 5,
  description:
    "Preparatory stage (NCERT NCF-SE 2025–26) — English (Santoor), Hindi (Veena), Mathematics (Maths Mela), EVS (Our Wondrous World), Computer & Digital Skills, and General Knowledge.",
  unpublishLegacyChaptersForSubjects: [
    "english",
    "hindi",
    "mathematics",
    "evs",
    "computer-digital-skills",
  ],
  subjects: [
    CLASS5_ENGLISH,
    CLASS5_HINDI,
    CLASS5_MATHEMATICS,
    CLASS5_EVS,
    CLASS5_COMPUTER,
  ],
  gkSubjectDescription:
    "Class 5 General Awareness — India, Nature, Science Facts, Symbols, and Everyday Wisdom.",
  gkTestTitle: "Class 5 General Knowledge — Starter Test",
  gkTestDescription:
    "Fun and informative GK questions for Class 5 covering Indian heritage, national symbols, geography, and science.",
  gkQuestions: [
    {
      text: "What is the national animal of India?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "Asiatic Lion" },
        { id: "b", text: "Royal Bengal Tiger" },
        { id: "c", text: "Indian Elephant" },
        { id: "d", text: "Snow Leopard" },
      ],
      correctAnswers: ["b"],
      marks: 1,
      negativeMarks: 0,
      explanation:
        "The Royal Bengal Tiger is the national animal of India, symbolizing strength and grace.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      text: "How many spokes are there on the Ashoka Chakra in the centre of the Indian National Flag?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "12" },
        { id: "b", text: "18" },
        { id: "c", text: "24" },
        { id: "d", text: "32" },
      ],
      correctAnswers: ["c"],
      marks: 1,
      negativeMarks: 0,
      explanation:
        "The navy-blue Ashoka Chakra on the white band of the Tiranga has 24 spokes representing 24 hours of progress and righteousness.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      text: "Kaziranga National Park in Assam is world-famous for the conservation of the one-horned rhinoceros.",
      type: QUESTION_TYPES.TRUE_FALSE,
      options: [
        { id: "true", text: "True" },
        { id: "false", text: "False" },
      ],
      correctAnswers: ["true"],
      marks: 1,
      negativeMarks: 0,
      explanation:
        "Kaziranga National Park (a UNESCO World Heritage Site in Assam) shelters the largest population of Indian one-horned rhinoceroses.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      text: "Which is the largest land animal in the world?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "Elephant" },
        { id: "b", text: "Giraffe" },
        { id: "c", text: "Rhinoceros" },
        { id: "d", text: "Hippopotamus" },
      ],
      correctAnswers: ["a"],
      marks: 1,
      negativeMarks: 0,
      explanation:
        "The elephant is the largest living land mammal on Earth.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
    {
      text: "Which Indian city is famous for Living Root Bridges grown from tree roots in Meghalaya?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "Jaipur (Rajasthan)" },
        { id: "b", text: "Cherrapunji / Sohra (Meghalaya)" },
        { id: "c", text: "Jaisalmer (Rajasthan)" },
        { id: "d", text: "Kochi (Kerala)" },
      ],
      correctAnswers: ["b"],
      marks: 1,
      negativeMarks: 0,
      explanation:
        "Living root bridges (Jingkieng Jri) are grown in the wet hills of Meghalaya around Cherrapunji/Sohra and Mawlynnong.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
    },
    {
      text: "Select ALL planets in our Solar System:",
      type: QUESTION_TYPES.MULTI_SELECT,
      options: [
        { id: "a", text: "Mercury" },
        { id: "b", text: "Mars" },
        { id: "c", text: "The Moon" },
        { id: "d", text: "Jupiter" },
      ],
      correctAnswers: ["a", "b", "d"],
      marks: 2,
      negativeMarks: 0,
      explanation:
        "Mercury, Mars, and Jupiter are planets orbiting the Sun, whereas the Moon is Earth's natural satellite.",
      difficulty: DIFFICULTY_LEVELS.EASY,
    },
  ],
  notifications: [
    {
      type: NOTIFICATION_TYPES.NOTE,
      title: "Class 5 NCERT New Curriculum Guides Published",
      message:
        "Explore complete chapter notes, tables, solved examples, and formula sheets for Santoor, Veena, Maths Mela, and Our Wondrous World.",
      link: "/student/notes",
    },
    {
      type: NOTIFICATION_TYPES.BOOK,
      title: "Class 5 Subject Study Handbooks Ready for Download",
      message:
        "Downloadable PDF companion handbooks for English, Hindi, Mathematics, and EVS are now live in Books.",
      link: "/student/books",
    },
    {
      type: NOTIFICATION_TYPES.TEST,
      title: "Class 5 Chapter Quizzes & Term Assessments Live",
      message:
        "Practice 47 chapter quizzes, 8 term unit exams, and the General Knowledge Starter Test with instant explanations.",
      link: "/student/tests",
    },
  ],
}).catch((err) => {
  console.error("Class 5 seed failed:", err);
  process.exit(1);
});
