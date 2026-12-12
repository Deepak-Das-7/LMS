import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS7_ENGLISH } from "./data/class7/english";
import { CLASS7_HINDI } from "./data/class7/hindi";
import { CLASS7_MATHEMATICS } from "./data/class7/mathematics";
import { CLASS7_SCIENCE } from "./data/class7/science";
import { CLASS7_SOCIAL_SCIENCE } from "./data/class7/social-science";
import { CLASS7_SANSKRIT } from "./data/class7/sanskrit";
import { CLASS7_COMPUTER_VOCATIONAL } from "./data/class7/computer-vocational";

async function main() {
  await runClassSeed({
    className: "Class 7",
    classSlug: "class-7",
    order: 7,
    description:
      "Middle stage (NCF-SE / NCERT 2025–26) — English (Poorvi), Hindi (Malhar), Mathematics (Ganita Prakash Parts I & II), Science (Curiosity), Social Science (Exploring Society: India and Beyond), Sanskrit (Deepakam), Computer Science & Vocational Skills (Kaushal Bodh), and General Knowledge.",
    subjects: [
      CLASS7_ENGLISH,
      CLASS7_HINDI,
      CLASS7_MATHEMATICS,
      CLASS7_SCIENCE,
      CLASS7_SOCIAL_SCIENCE,
      CLASS7_SANSKRIT,
      CLASS7_COMPUTER_VOCATIONAL,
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
      "Class 7 General Knowledge — Indian Heritage, Constitution, Science & Space, Geography, Sports, and Everyday Awareness.",
    gkTestTitle: "Class 7 General Knowledge — Starter Test",
    gkTestDescription:
      "NCERT-aligned general awareness quiz covering India's national symbols, science facts, geography, and current knowledge for Class 7.",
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
        explanation: "The Royal Bengal Tiger (Panthera tigris) is the national animal of India.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which is the largest planet in our solar system?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Earth" },
          { id: "b", text: "Jupiter" },
          { id: "c", text: "Saturn" },
          { id: "d", text: "Neptune" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Jupiter is the largest planet in the solar system by both mass and volume.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Who composed India's national anthem 'Jana Gana Mana'?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Rabindranath Tagore" },
          { id: "b", text: "Bankim Chandra Chatterjee" },
          { id: "c", text: "Sarojini Naidu" },
          { id: "d", text: "Subramania Bharati" },
        ],
        correctAnswers: ["a"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Rabindranath Tagore composed 'Jana Gana Mana', adopted as India's national anthem in 1950.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "How many continents are there on Earth?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "5" },
          { id: "b", text: "6" },
          { id: "c", text: "7" },
          { id: "d", text: "8" },
        ],
        correctAnswers: ["c"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "There are 7 continents: Asia, Africa, North America, South America, Antarctica, Europe, and Australia.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "What is the chemical formula of pure water?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "H2O" },
          { id: "b", text: "CO2" },
          { id: "c", text: "O2" },
          { id: "d", text: "NaCl" },
        ],
        correctAnswers: ["a"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Each water molecule contains two hydrogen atoms bonded to one oxygen atom (H₂O).",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which Indian city hosts the National War Memorial near India Gate?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Mumbai" },
          { id: "b", text: "New Delhi" },
          { id: "c", text: "Bengaluru" },
          { id: "d", text: "Jaipur" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "The National War Memorial is situated near India Gate in New Delhi, honouring fallen soldiers since Independence.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "ISRO's Chandrayaan-3 mission successfully achieved a soft landing near the Moon's south polar region in August 2023.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["true"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "True. On 23 August 2023, India became the first country to soft-land near the lunar south pole (celebrated as National Space Day).",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Select ALL classical dance forms recognized in India:",
        type: QUESTION_TYPES.MULTI_SELECT,
        options: [
          { id: "a", text: "Kathak" },
          { id: "b", text: "Bharatanatyam" },
          { id: "c", text: "Odissi" },
          { id: "d", text: "Waltz" },
        ],
        correctAnswers: ["a", "b", "c"],
        marks: 2,
        negativeMarks: 0,
        explanation:
          "Kathak, Bharatanatyam, and Odissi are classical Indian dance traditions; Waltz is a European ballroom dance.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
    ],
    notifications: [
      {
        type: NOTIFICATION_TYPES.NOTE,
        title: "Class 7 NCERT Study Guides & PDF Handbooks Published",
        message:
          "Explore full chapter notes, worked math & science examples, grammar tables, and downloadable revision handbooks for Poorvi, Malhar, Ganita Prakash, Curiosity, Exploring Society, and Deepakam.",
        link: "/student/notes",
      },
      {
        type: NOTIFICATION_TYPES.TEST,
        title: "Class 7 Chapter Quizzes & Unit Exams Now Live",
        message:
          "Practice chapter-wise interactive quizzes (MCQ, True/False & Multi-Select) and Term Unit Exams across all 6 subjects plus General Knowledge.",
        link: "/student/tests",
      },
    ],
  });
}

main().catch((err) => {
  console.error("Class 7 seed failed:", err);
  process.exit(1);
});
