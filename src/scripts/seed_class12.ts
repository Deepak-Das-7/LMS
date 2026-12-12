import { runClassSeed } from "./lib/seed-runner";
import { DIFFICULTY_LEVELS, NOTIFICATION_TYPES, QUESTION_TYPES } from "@/constants/roles";
import { CLASS12_PHYSICS } from "./data/class12/physics";
import { CLASS12_CHEMISTRY } from "./data/class12/chemistry";
import { CLASS12_MATHEMATICS } from "./data/class12/mathematics";
import { CLASS12_BIOLOGY } from "./data/class12/biology";
import {
  CLASS12_ENGLISH,
  CLASS12_HINDI,
  CLASS12_SANSKRIT,
} from "./data/class12/languages";
import {
  CLASS12_ACCOUNTANCY,
  CLASS12_BUSINESS_STUDIES,
  CLASS12_ECONOMICS,
} from "./data/class12/commerce";
import {
  CLASS12_HISTORY,
  CLASS12_POLITICAL_SCIENCE,
  CLASS12_GEOGRAPHY,
} from "./data/class12/humanities";
import {
  CLASS12_COMPUTER_SCIENCE,
  CLASS12_PHYSICAL_EDUCATION,
} from "./data/class12/cs-pe";

async function main() {
  await runClassSeed({
    className: "Class 12",
    classSlug: "class-12",
    order: 12,
    description:
      "Senior Secondary Board & Entrance Stage (CBSE / NCERT 2026–27) — Complete mastery across Science (Physics, Chemistry, Mathematics, Biology), Languages (English Core, Hindi Core, Sanskrit Bhaswati), Commerce & Economics (Accountancy, Business Studies, Macroeconomics & IED), Humanities (History, Political Science, Geography), Computer Science (083), Physical Education (048), and General Knowledge.",
    subjects: [
      CLASS12_PHYSICS,
      CLASS12_CHEMISTRY,
      CLASS12_MATHEMATICS,
      CLASS12_BIOLOGY,
      CLASS12_ENGLISH,
      CLASS12_HINDI,
      CLASS12_SANSKRIT,
      CLASS12_ACCOUNTANCY,
      CLASS12_BUSINESS_STUDIES,
      CLASS12_ECONOMICS,
      CLASS12_HISTORY,
      CLASS12_POLITICAL_SCIENCE,
      CLASS12_GEOGRAPHY,
      CLASS12_COMPUTER_SCIENCE,
      CLASS12_PHYSICAL_EDUCATION,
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
      "Class 12 General Knowledge & Current Affairs — Indian Polity & Constitutional Amendments, Space & Deep-Tech (ISRO/Gaganyaan/Aditya-L1), Macroeconomics & Global Institutions, Environment Treaties, and Scientific Milestones.",
    gkTestTitle: "Class 12 General Knowledge & Current Affairs — Board & CUET Mastery",
    gkTestDescription:
      "10-question Class 12 GK & Current Affairs assessment covering Indian Constitutional institutions, ISRO missions, international treaties, Nobel discoveries, and economic governance.",
    gkQuestions: [
      {
        text: "Which ISRO solar observatory mission, launched in September 2023, was successfully inserted into a halo orbit around the Sun-Earth Lagrange point L1?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "Chandrayaan-3" },
          { id: "b", text: "Aditya-L1" },
          { id: "c", text: "XPoSat" },
          { id: "d", text: "AstroSat-2" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0.5,
        explanation:
          "Aditya-L1 is India's first space-based solar observatory, positioned at the Sun-Earth L1 point (~1.5 million km from Earth) to study the solar corona and solar winds continuously.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which Constitutional Amendment Act introduced the Goods and Services Tax (GST) in India, establishing the GST Council under Article 279A?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "86th Constitutional Amendment Act" },
          { id: "b", text: "101st Constitutional Amendment Act, 2016" },
          { id: "c", text: "103rd Constitutional Amendment Act" },
          { id: "d", text: "42nd Constitutional Amendment Act" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0.5,
        explanation:
          "The 101st Constitutional Amendment Act (rolled out on 1 July 2017) created India's unified indirect tax regime and the federal GST Council.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "Who is the ex-officio Chairperson of NITI Aayog, India's premier policy think tank that replaced the Planning Commission in 2015?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "The President of India" },
          { id: "b", text: "The Prime Minister of India" },
          { id: "c", text: "The Union Finance Minister" },
          { id: "d", text: "The Governor of the Reserve Bank of India" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0.5,
        explanation:
          "The Prime Minister serves as the ex-officio Chairperson of NITI Aayog, alongside a Governing Council comprising all State Chief Ministers and UT Lieutenant Governors.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Which international agreements or institutions are correctly paired with their headquarters or core mandate?",
        type: QUESTION_TYPES.MULTI_SELECT,
        options: [
          { id: "a", text: "World Trade Organization (WTO) -> Geneva, Switzerland (global trade rules)" },
          { id: "b", text: "International Monetary Fund (IMF) -> Washington, D.C. (BoP stability & macro surveillance)" },
          { id: "c", text: "International Solar Alliance (ISA) -> Gurugram, India (co-founded by India & France)" },
          { id: "d", text: "United Nations Environment Programme (UNEP) -> Tokyo, Japan" },
        ],
        correctAnswers: ["a", "b", "c"],
        marks: 3,
        negativeMarks: 0.5,
        explanation:
          "UNEP is headquartered in Nairobi, Kenya (not Tokyo); WTO (Geneva), IMF (Washington D.C.), and ISA (Gurugram) are all correctly matched.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "Which Indian classical/statistical pioneer was honoured with the title 'Father of Indian Statistics' and founded the Indian Statistical Institute (ISI), Kolkata?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "C.R. Rao" },
          { id: "b", text: "Prasanta Chandra Mahalanobis" },
          { id: "c", text: "V.K.R.V. Rao" },
          { id: "d", text: "Srinivasa Ramanujan" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0.5,
        explanation:
          "P.C. Mahalanobis founded ISI in 1931 and shaped India's Second Five-Year Plan; his birthday (29 June) is celebrated as National Statistics Day.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
      {
        text: "Under India's Monetary Policy Framework, the Monetary Policy Committee (MPC) is mandated to maintain CPI inflation at:",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "2% +/- 1%" },
          { id: "b", text: "4% +/- 2% (tolerance band of 2% to 6%)" },
          { id: "c", text: "6% +/- 3%" },
          { id: "d", text: "0% strict target" },
        ],
        correctAnswers: ["b"],
        marks: 2,
        negativeMarks: 0.5,
        explanation:
          "The flexible inflation targeting framework sets the RBI-MPC target at 4% Consumer Price Index (CPI) inflation with a +/-2% band.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "The 2024 Nobel Prize in Chemistry recognized pioneering breakthroughs in computational protein design and AI-driven protein structure prediction (AlphaFold).",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["true"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "True. David Baker was awarded half the 2024 Nobel Prize in Chemistry for computational protein design, and Demis Hassabis & John Jumper shared the other half for protein structure prediction.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "Which Writs can the Supreme Court (Article 32) and High Courts (Article 226) issue to enforce Fundamental Rights?",
        type: QUESTION_TYPES.MULTI_SELECT,
        options: [
          { id: "a", text: "Habeas Corpus (to produce a detained person before court)" },
          { id: "b", text: "Mandamus (commanding a public official to perform statutory duty)" },
          { id: "c", text: "Certiorari and Prohibition (preventing or quashing excess jurisdiction of lower courts)" },
          { id: "d", text: "Veto Power (cancelling Parliament's Money Bills directly)" },
        ],
        correctAnswers: ["a", "b", "c"],
        marks: 3,
        negativeMarks: 0.5,
        explanation:
          "The five constitutional writs are Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "Which landmark Indian space milestone was achieved in January 2025 when ISRO's SpaDeX mission linked two satellites autonomously in orbit?",
        type: QUESTION_TYPES.MCQ,
        options: [
          { id: "a", text: "India became the fourth nation to achieve autonomous space docking" },
          { id: "b", text: "First manned landing on Mars" },
          { id: "c", text: "Launch of the International Space Station" },
          { id: "d", text: "First deep-sea nuclear submarine launch" },
        ],
        correctAnswers: ["a"],
        marks: 2,
        negativeMarks: 0.5,
        explanation:
          "With SpaDeX (Space Docking Experiment), India joined the USA, Russia, and China in mastering autonomous orbital docking—critical for Chandrayaan-4 and Bharatiya Antariksh Station.",
        difficulty: DIFFICULTY_LEVELS.MEDIUM,
      },
      {
        text: "The Montreal Protocol (1987) deals with phasing out greenhouse gases like CO2 and methane, whereas the Paris Agreement (2015) deals exclusively with ozone-depleting CFCs.",
        type: QUESTION_TYPES.TRUE_FALSE,
        options: [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ],
        correctAnswers: ["false"],
        marks: 1,
        negativeMarks: 0,
        explanation:
          "False. It is the reverse: Montreal Protocol (1987) phases out ozone-depleting substances (CFCs), while the Paris Agreement (2015) limits global warming and greenhouse gas emissions.",
        difficulty: DIFFICULTY_LEVELS.EASY,
      },
    ],
    notifications: [
      {
        type: NOTIFICATION_TYPES.NOTE,
        title: "Class 12 Complete 2026–27 CBSE/NCERT Curriculum Live",
        message:
          "All 15 Class 12 subjects—Physics, Chemistry, Maths, Biology, English, Hindi, Sanskrit, Accountancy, Business Studies, Economics, History, Political Science, Geography, Computer Science, and Physical Education—are now live with textbook-grade HTML notes, solved examples, and downloadable PDF handbooks.",
        link: "/student/notes",
      },
      {
        type: NOTIFICATION_TYPES.TEST,
        title: "Class 12 Unit Exams & Board Practice Quizzes Published",
        message:
          "Practice chapter-wise quizzes and full unit exams across Science, Commerce, Humanities, Computer Science, Physical Education, Languages, and Class 12 GK & Current Affairs.",
        link: "/student/tests",
      },
      {
        type: NOTIFICATION_TYPES.BOOK,
        title: "Downloadable Class 12 Formula & Revision PDF Compendiums",
        message:
          "Visit the Library to download complete Class 12 study handbooks across all 15 Science, Commerce, Humanities, Languages, CS, and PE subjects.",
        link: "/student/books",
      },
    ],
  });
}

main().catch((err) => {
  console.error("❌ Class 12 seed failed:", err);
  process.exit(1);
});
