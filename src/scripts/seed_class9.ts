import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS9_ENGLISH } from "./data/class9/english";
import { CLASS9_HINDI } from "./data/class9/hindi";
import { CLASS9_MATHEMATICS } from "./data/class9/mathematics";
import { CLASS9_SCIENCE } from "./data/class9/science";
import { CLASS9_SOCIAL_SCIENCE } from "./data/class9/social-science";
import { CLASS9_SANSKRIT } from "./data/class9/sanskrit";
import { CLASS9_COMPUTER_AI } from "./data/class9/computer-ai";

async function main() {
  await runClassSeed({
    className: "Class 9",
    classSlug: "class-9",
    order: 9,
    description:
      "Secondary stage (NCERT 2026–27 NCF-SE) — English (Kaveri), Hindi (Ganga), Mathematics (Ganita Manjari), Science (Exploration), Social Science (Understanding Society: India & Beyond), Sanskrit (Sharda), Computer Applications & Artificial Intelligence (CBSE 165/417), and General Knowledge.",
    subjects: [
      CLASS9_ENGLISH,
      CLASS9_HINDI,
      CLASS9_MATHEMATICS,
      CLASS9_SCIENCE,
      CLASS9_SOCIAL_SCIENCE,
      CLASS9_SANSKRIT,
      CLASS9_COMPUTER_AI,
    ],
    unpublishLegacyChaptersForSubjects: [
      "english",
      "hindi",
      "mathematics",
      "science",
      "social-science",
      "sanskrit",
      "computer-applications-artificial-intelligence",
    ],
    gkSubjectDescription:
      "Class 9 General Knowledge & Awareness — Indian Constitution, Scientific Milestones, Space Exploration (ISRO), Cultural Heritage, Environment, and World Sports.",
    gkTestTitle: "Class 9 General Knowledge — India, Science, Constitution & Sports Mastery",
    gkTestDescription:
      "Curated 10-question assessment covering Indian Constitutional institutions, ISRO missions, UNESCO heritage, scientific discoveries, and global sporting milestones.",
    gkQuestions: [
      {
        text: "Which ISRO mission made India the first nation in the world to achieve a soft landing near the lunar South Pole in August 2023?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Chandrayaan-1" },
          { id: "b", text: "Chandrayaan-3 (Vikram Lander & Pragyan Rover)" },
          { id: "c", text: "Mangalyaan (MOM)" },
          { id: "d", text: "Aditya-L1" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0,
        explanation:
          "On 23 August 2023 (celebrated as National Space Day), Chandrayaan-3's Vikram lander and Pragyan rover touched down near the lunar South Pole at Shiv Shakti Point.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Who served as the Chairman of the Drafting Committee of the Constitution of India?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Dr. Rajendra Prasad" },
          { id: "b", text: "Dr. B. R. Ambedkar" },
          { id: "c", text: "Sardar Vallabhbhai Patel" },
          { id: "d", text: "Maulana Abul Kalam Azad" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0,
        explanation:
          "Dr. B. R. Ambedkar chaired the seven-member Drafting Committee, while Dr. Rajendra Prasad served as President of the Constituent Assembly.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which Indian physicist won the 1930 Nobel Prize in Physics for discovering the inelastic scattering of light?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Homi J. Bhabha" },
          { id: "b", text: "C. V. Raman" },
          { id: "c", text: "Satyendra Nath Bose" },
          { id: "d", text: "Meghnad Saha" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0,
        explanation:
          "Sir Chandrasekhara Venkata Raman discovered the Raman Effect on 28 February 1928 (commemorated annually as National Science Day).",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "In which Indian state is the Keibul Lamjao National Park—the world's only floating national park—located?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Assam" },
          { id: "b", text: "Manipur (on Loktak Lake)" },
          { id: "c", text: "Kerala" },
          { id: "d", text: "Odisha" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0,
        explanation:
          "Keibul Lamjao National Park floats atop phumdis on Loktak Lake in Manipur and is the last natural habitat of the endemic Sangai brow-antlered deer.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "Who became the youngest-ever undisputed World Chess Champion in December 2024?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Viswanathan Anand" },
          { id: "b", text: "D. Gukesh (Gukesh Dommaraju)" },
          { id: "c", text: "R. Praggnanandhaa" },
          { id: "d", text: "Magnus Carlsen" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0,
        explanation:
          "At age 18, Indian Grandmaster D. Gukesh defeated Ding Liren in Singapore (December 2024) to become the youngest World Chess Champion in history.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which Fundamental Right under the Constitution of India empowers citizens to move the Supreme Court directly if their Fundamental Rights are violated (called the 'heart and soul' of the Constitution by Dr. Ambedkar)?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Right to Property (Article 300A)" },
          { id: "b", text: "Right to Constitutional Remedies (Article 32)" },
          { id: "c", text: "Right against Exploitation (Article 23)" },
          { id: "d", text: "Freedom of Speech (Article 19)" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0,
        explanation:
          "Article 32 guarantees the Right to Constitutional Remedies via writs (Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari).",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "What is the standard atmospheric gas that accounts for roughly 78% of dry air by volume?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Oxygen (O₂)" },
          { id: "b", text: "Nitrogen (N₂)" },
          { id: "c", text: "Argon (Ar)" },
          { id: "d", text: "Carbon dioxide (CO₂)" },
        ],
        correctAnswers: ["b"],
        marks: 1,
        negativeMarks: 0,
        explanation: "Dry Earth atmosphere is ~78% Nitrogen, ~21% Oxygen, ~0.93% Argon, and ~0.04% CO₂.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "The Reserve Bank of India (RBI) is India's central bank responsible for issuing currency notes and regulating monetary policy.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["true"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "True. Established in 1935 (nationalised in 1949), the RBI regulates India's currency, banking system, and UPI/payment oversight.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "India's National Song 'Vande Mataram' was composed by Rabindranath Tagore.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["false"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "False. 'Vande Mataram' (National Song) was written by Bankim Chandra Chatterjee in Anandamath; Rabindranath Tagore composed the National Anthem 'Jana Gana Mana'.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Select ALL Indian UNESCO World Heritage Sites recognised for cultural or natural significance:",
        type: QUESTION_TYPES.MULTI_SELECT,
        options: [
          { id: "a", text: "Dholavira: A Harappan City (Gujarat)" },
          { id: "b", text: "Kaziranga National Park (Assam)" },
          { id: "c", text: "Sun Temple, Konark (Odisha)" },
          { id: "d", text: "Marina Beach Boardwalk (Chennai)" },
        ],
        correctAnswers: ["a", "b", "c"],
        marks: 3,
        negativeMarks: 0,
        explanation:
          "Dholavira, Kaziranga National Park, and Konark Sun Temple are UNESCO World Heritage Sites; Marina Beach is not.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
    ],
    notifications: [
      {
        type: NOTIFICATION_TYPES.NOTE,
        title: "Class 9 NCERT 2026–27 Study Guides Live Across All 6 Subjects",
        message:
          "Explore full textbook-grade notes, tables, worked numericals, and literary analyses for Ganita Manjari, Exploration, Understanding Society, Kaveri, Ganga, and Sharda.",
        link: "/student/notes",
      },
      {
        type: NOTIFICATION_TYPES.BOOK,
        title: "Class 9 Complete Subject Handbooks (PDF) Available",
        message:
          "Download curated NCERT revision handbooks and formula compendiums for Mathematics, Science, Social Science, English, Hindi, and Sanskrit.",
        link: "/student/books",
      },
      {
        type: NOTIFICATION_TYPES.TEST,
        title: "Class 9 Chapter Quizzes, Unit Exams & GK Mastery Tests Open",
        message:
          "Practice MCQ, True/False, and Multi-Select assessments with detailed step-by-step explanations and instant review.",
        link: "/student/tests",
      },
    ],
  });
}

main().catch((err) => {
  console.error("Class 9 seed failed:", err);
  process.exit(1);
});
