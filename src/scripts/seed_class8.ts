// seed/class8_seed.ts
import mongoose from "mongoose";
import { Organization } from "@/models/Organization";
import { User, type IUser } from "@/models/User";
import { ClassModel, type IClass } from "@/models/Class";
import { Subject, type ISubject } from "@/models/Subject";
import { Chapter, type IChapter } from "@/models/Chapter";
import { Enrollment } from "@/models/Enrollment";
import { Note } from "@/models/Note";
import { Question } from "@/models/Question";
import { Test } from "@/models/Test";
import { slugify } from "@/lib/utils/slug";
import {
  DIFFICULTY_LEVELS,
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  NOTE_TYPES,
  QUESTION_TYPES,
  ROLES,
  TEST_STATUS,
} from "@/constants/roles";

// -------------------------------------------------------------
// 1. Helper – find the Apex Academy organisation and teacher
// -------------------------------------------------------------
async function getApexContext() {
  const org = await Organization.findOne({ slug: "apex-academy" });
  if (!org) throw new Error("Apex Academy organisation not found. Run the base seed first.");
  const teacher = await User.findOne({
    organizationId: org._id,
    role: ROLES.TEACHER,
    email: "teacher@edupulse.local",
  });
  if (!teacher) throw new Error("Apex teacher not found. Run the base seed first.");
  return { org, teacher };
}

// -------------------------------------------------------------
// 2. Curriculum spec for Class 8
// -------------------------------------------------------------
interface Class8SubjectSpec {
  name: string;
  description: string;
  chapters: Array<{
    title: string;
    description: string;
    htmlContent: string;
    questions: Array<{
      text: string;
      type: QUESTION_TYPES.MCQ | QUESTION_TYPES.TRUE_FALSE;
      options: Array<{ id: string; text: string }>;
      correctAnswers: string[];
      marks: number;
      negativeMarks: number;
      explanation: string;
      difficulty: DIFFICULTY_LEVELS;
    }>;
  }>;
}

const CLASS8_CURRICULUM: Class8SubjectSpec[] = [
  // ===========================================================
  // ENGLISH – Poorvi (5 Units, 15 Chapters)
  // Source: cleducate.in Class 8 English syllabus 2025-26
  // ===========================================================
  {
    name: "English",
    description: "Poorvi – wit and wisdom, values, mystery, environment, and science.",
    chapters: [
      {
        title: "The Wit that Won Hearts",
        description: "Unit 1 – Wit and Wisdom. A story about cleverness and humour.",
        htmlContent: `
          <h2>The Wit that Won Hearts</h2>
          <p>This story shows how quick wit and humour can solve difficult situations and win people over.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Theme</span>
            <p>Intelligence and humour are powerful tools.</p>
          </div>
        `,
        questions: [
          {
            text: "What quality helps win hearts in the story?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Wit" },
              { id: "b", text: "Strength" },
              { id: "c", text: "Wealth" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title highlights 'wit' as the winning quality.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Concrete Example",
        description: "Unit 1 – Wit and Wisdom. A poem illustrating a point.",
        htmlContent: `
          <h2>A Concrete Example</h2>
          <p>A poem that uses a concrete example to convey a larger message.</p>
        `,
        questions: [
          {
            text: "What does the poem use to make its point?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A concrete example" },
              { id: "b", text: "A fantasy" },
              { id: "c", text: "A dream" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title says 'A Concrete Example'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Wisdom Paves the Way",
        description: "Unit 1 – Wit and Wisdom. A non-fiction piece on wisdom.",
        htmlContent: `
          <h2>Wisdom Paves the Way</h2>
          <p>Wisdom helps us navigate life’s challenges and find the right path.</p>
        `,
        questions: [
          {
            text: "What does wisdom do according to the title?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Paves the way" },
              { id: "b", text: "Blocks the way" },
              { id: "c", text: "Ends the way" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'Wisdom Paves the Way'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Tale of Valour: Major Somnath Sharma and the Battle of Badgam",
        description: "Unit 2 – Values and Dispositions. A story of bravery.",
        htmlContent: `
          <h2>A Tale of Valour</h2>
          <p>The story of Major Somnath Sharma, who displayed extraordinary courage in the Battle of Badgam.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Value</span>
            <p>Bravery and sacrifice for the nation.</p>
          </div>
        `,
        questions: [
          {
            text: "Who is the central figure of the chapter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Major Somnath Sharma" },
              { id: "b", text: "Bhagat Singh" },
              { id: "c", text: "Subhas Chandra Bose" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title names Major Somnath Sharma.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Somebody’s Mother",
        description: "Unit 2 – Values and Dispositions. A poem about compassion.",
        htmlContent: `
          <h2>Somebody’s Mother</h2>
          <p>A poem that teaches kindness and empathy towards the elderly.</p>
        `,
        questions: [
          {
            text: "What value does the poem emphasise?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Compassion" },
              { id: "b", text: "Competition" },
              { id: "c", text: "Indifference" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem is about caring for somebody’s mother.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Verghese Kurien — I Too Had a Dream",
        description: "Unit 2 – Values and Dispositions. The story of the Milkman of India.",
        htmlContent: `
          <h2>Verghese Kurien — I Too Had a Dream</h2>
          <p>The inspiring story of Dr. Verghese Kurien, who revolutionised India’s dairy industry through the White Revolution.</p>
        `,
        questions: [
          {
            text: "What revolution is Verghese Kurien associated with?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "White Revolution" },
              { id: "b", text: "Green Revolution" },
              { id: "c", text: "Blue Revolution" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "He led the White Revolution in India.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Case of the Fifth Word",
        description: "Unit 3 – Mystery and Magic. A detective-style story.",
        htmlContent: `
          <h2>The Case of the Fifth Word</h2>
          <p>A mystery involving clues and the significance of a fifth word.</p>
        `,
        questions: [
          {
            text: "What genre does the chapter belong to?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Mystery" },
              { id: "b", text: "Comedy" },
              { id: "c", text: "Romance" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title suggests a mystery case.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Magic Brush of Dreams",
        description: "Unit 3 – Mystery and Magic. A poem about imagination.",
        htmlContent: `
          <h2>The Magic Brush of Dreams</h2>
          <p>A poem that explores the power of imagination and dreams.</p>
        `,
        questions: [
          {
            text: "What does the magic brush create?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Dreams" },
              { id: "b", text: "Reality" },
              { id: "c", text: "Problems" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title mentions 'Brush of Dreams'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Spectacular Wonders",
        description: "Unit 3 – Mystery and Magic. A non-fiction piece on natural wonders.",
        htmlContent: `
          <h2>Spectacular Wonders</h2>
          <p>Explores amazing natural and man-made wonders of the world.</p>
        `,
        questions: [
          {
            text: "What does the chapter describe?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Wonders" },
              { id: "b", text: "Ordinary things" },
              { id: "c", text: "Daily routines" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'Spectacular Wonders'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Cherry Tree",
        description: "Unit 4 – Environment. A story about planting and nurturing a tree.",
        htmlContent: `
          <h2>The Cherry Tree</h2>
          <p>A story about a cherry tree and the care it receives.</p>
        `,
        questions: [
          {
            text: "What kind of tree is central to the story?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Cherry tree" },
              { id: "b", text: "Mango tree" },
              { id: "c", text: "Neem tree" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'The Cherry Tree'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Harvest Hymn",
        description: "Unit 4 – Environment. A poem about harvest and gratitude.",
        htmlContent: `
          <h2>Harvest Hymn</h2>
          <p>A hymn giving thanks for the harvest and nature’s bounty.</p>
        `,
        questions: [
          {
            text: "What is the poem about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Harvest" },
              { id: "b", text: "Rain" },
              { id: "c", text: "Snow" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'Harvest Hymn'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Waiting for the Rain",
        description: "Unit 4 – Environment. A non-fiction piece about rain and farming.",
        htmlContent: `
          <h2>Waiting for the Rain</h2>
          <p>Discusses the importance of rain for agriculture and life.</p>
        `,
        questions: [
          {
            text: "What is everyone waiting for?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Rain" },
              { id: "b", text: "Snow" },
              { id: "c", text: "Sun" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'Waiting for the Rain'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Feathered Friend",
        description: "Unit 5 – Science and Curiosity. A story about a bird.",
        htmlContent: `
          <h2>Feathered Friend</h2>
          <p>A story about a special bird and its relationship with humans.</p>
        `,
        questions: [
          {
            text: "What kind of creature is featured?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A bird" },
              { id: "b", text: "A fish" },
              { id: "c", text: "A dog" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title says 'Feathered Friend'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Magnifying Glass",
        description: "Unit 5 – Science and Curiosity. A poem about scientific observation.",
        htmlContent: `
          <h2>Magnifying Glass</h2>
          <p>A poem that encourages looking closely at the world through a magnifying glass.</p>
        `,
        questions: [
          {
            text: "What tool does the poem focus on?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Magnifying glass" },
              { id: "b", text: "Telescope" },
              { id: "c", text: "Microscope" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'Magnifying Glass'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Bibha Chowdhuri: The Beam of Light That Lit the Path for Women in Indian Science",
        description: "Unit 5 – Science and Curiosity. A biographical piece on a pioneering scientist.",
        htmlContent: `
          <h2>Bibha Chowdhuri</h2>
          <p>The story of Bibha Chowdhuri, an Indian physicist who overcame barriers to contribute to science.</p>
        `,
        questions: [
          {
            text: "What field did Bibha Chowdhuri work in?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Physics" },
              { id: "b", text: "Biology" },
              { id: "c", text: "Chemistry" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "She was a physicist.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // HINDI – Malhar (10 Chapters)
  // Source: collegedunia.com, noteswave.in
  // ===========================================================
  {
    name: "Hindi",
    description: "Malhar – poems, stories, letters, and one-act plays.",
    chapters: [
      {
        title: "स्वदेश (कविता)",
        description: "Chapter 1 – Patriotic poem about one’s country.",
        htmlContent: `
          <h2>स्वदेश</h2>
          <p>यह कविता देशभक्ति और मातृभूमि के प्रति प्रेम को व्यक्त करती है।</p>
        `,
        questions: [
          {
            text: "कविता का मुख्य भाव क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "देशभक्ति" },
              { id: "b", text: "प्रकृति" },
              { id: "c", text: "हास्य" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "स्वदेश का अर्थ है अपना देश, और कविता देशभक्ति पर है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "दो गौरैया (कहानी)",
        description: "Chapter 2 – Story about two sparrows.",
        htmlContent: `
          <h2>दो गौरैया</h2>
          <p>यह कहानी दो गौरैया और उनके जीवन पर आधारित है।</p>
        `,
        questions: [
          {
            text: "कहानी में कितनी गौरैया हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "एक" },
              { id: "b", text: "दो" },
              { id: "c", text: "तीन" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'दो गौरैया' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "एक आशीर्वाद (कहानी)",
        description: "Chapter 3 – Story about a blessing.",
        htmlContent: `
          <h2>एक आशीर्वाद</h2>
          <p>यह कहानी एक आशीर्वाद और उसके प्रभाव पर आधारित है।</p>
        `,
        questions: [
          {
            text: "पाठ का विषय क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "आशीर्वाद" },
              { id: "b", text: "श्राप" },
              { id: "c", text: "यात्रा" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'एक आशीर्वाद' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "हरिद्वार (पत्र)",
        description: "Chapter 4 – A letter describing Haridwar.",
        htmlContent: `
          <h2>हरिद्वार</h2>
          <p>यह पत्र हरिद्वार की यात्रा और वहाँ के दृश्यों का वर्णन करता है।</p>
        `,
        questions: [
          {
            text: "पाठ का प्रकार क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "पत्र" },
              { id: "b", text: "कविता" },
              { id: "c", text: "नाटक" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक में '(पत्र)' लिखा है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "कबीर के दोहे",
        description: "Chapter 5 – Couplets of Kabir.",
        htmlContent: `
          <h2>कबीर के दोहे</h2>
          <p>कबीर के दोहे जीवन, सत्य, और आध्यात्मिकता पर आधारित हैं।</p>
        `,
        questions: [
          {
            text: "कबीर के दोहे किस पर आधारित हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "नैतिक और आध्यात्मिक शिक्षा" },
              { id: "b", text: "विज्ञान" },
              { id: "c", text: "खेल" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "कबीर के दोहे आध्यात्मिक और नैतिक होते हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "एक टोकरी भर मिट्टी",
        description: "Chapter 6 – A story about a basketful of soil.",
        htmlContent: `
          <h2>एक टोकरी भर मिट्टी</h2>
          <p>यह कहानी मिट्टी और उससे जुड़े जीवन के महत्व पर आधारित है।</p>
        `,
        questions: [
          {
            text: "टोकरी में क्या भरा है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "मिट्टी" },
              { id: "b", text: "पानी" },
              { id: "c", text: "फल" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'एक टोकरी भर मिट्टी' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "मत बाँधो (कविता)",
        description: "Chapter 7 – Poem about freedom and not binding.",
        htmlContent: `
          <h2>मत बाँधो</h2>
          <p>यह कविता स्वतंत्रता और व्यक्तिगत सोच का सम्मान करने की बात करती है।</p>
        `,
        questions: [
          {
            text: "कविता किस बात पर जोर देती है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "स्वतंत्रता" },
              { id: "b", text: "बंधन" },
              { id: "c", text: "डर" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "मत बाँधो का अर्थ है स्वतंत्र रहने दो।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "नए मेहमान (एकांकी)",
        description: "Chapter 8 – A one-act play about new guests.",
        htmlContent: `
          <h2>नए मेहमान</h2>
          <p>यह एकांकी नए मेहमानों के आगमन और उससे जुड़ी घटनाओं पर आधारित है।</p>
        `,
        questions: [
          {
            text: "पाठ का प्रकार क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "एकांकी" },
              { id: "b", text: "कविता" },
              { id: "c", text: "निबंध" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक में '(एकांकी)' लिखा है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "आदमी का अनुपात (कविता)",
        description: "Chapter 9 – Poem about the worth of a human being.",
        htmlContent: `
          <h2>आदमी का अनुपात</h2>
          <p>यह कविता मनुष्य के मूल्य और अनुपात पर विचार करती है।</p>
        `,
        questions: [
          {
            text: "कविता किस पर आधारित है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "मनुष्य का मूल्य" },
              { id: "b", text: "धन" },
              { id: "c", text: "शक्ति" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'आदमी का अनुपात' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "एक कहानी यह भी (कहानी)",
        description: "Chapter 10 – Another story.",
        htmlContent: `
          <h2>एक कहानी यह भी</h2>
          <p>यह एक और कहानी है जो जीवन के किसी पहलू को दर्शाती है।</p>
        `,
        questions: [
          {
            text: "पाठ का विषय क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "एक कहानी" },
              { id: "b", text: "कविता" },
              { id: "c", text: "नाटक" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'एक कहानी यह भी' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // MATHEMATICS – Ganita Prakash (14 Chapters)
  // Source: EduRev Class 8 Ganita Prakash chapter list
  // ===========================================================
  {
    name: "Mathematics",
    description: "Ganita Prakash – squares, exponents, rational numbers, geometry, algebra, and data.",
    chapters: [
      {
        title: "A Square and A Cube",
        description: "Squares, cubes, and their properties.",
        htmlContent: `
          <h2>A Square and A Cube</h2>
          <p>Learn about perfect squares, square roots, cubes, and cube roots.</p>
          <p><strong>Example:</strong> 5² = 25; 3³ = 27.</p>
        `,
        questions: [
          {
            text: "What is 7²?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "14" },
              { id: "b", text: "49" },
              { id: "c", text: "21" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "7 × 7 = 49.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Power Play",
        description: "Exponents and powers.",
        htmlContent: `
          <h2>Power Play</h2>
          <p>Exponents represent repeated multiplication.</p>
          <p><strong>Example:</strong> 2⁴ = 2 × 2 × 2 × 2 = 16.</p>
        `,
        questions: [
          {
            text: "What is 2⁵?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "10" },
              { id: "b", text: "32" },
              { id: "c", text: "25" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "2 × 2 × 2 × 2 × 2 = 32.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Story of Numbers",
        description: "Rational numbers and their operations.",
        htmlContent: `
          <h2>A Story of Numbers</h2>
          <p>Rational numbers can be written as p/q, where q ≠ 0.</p>
        `,
        questions: [
          {
            text: "Which of these is a rational number?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "√2" },
              { id: "b", text: "3/4" },
              { id: "c", text: "π" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "3/4 is a rational number.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Quadrilaterals",
        description: "Properties and types of quadrilaterals.",
        htmlContent: `
          <h2>Quadrilaterals</h2>
          <p>A quadrilateral has four sides. Types include square, rectangle, parallelogram, rhombus, and trapezium.</p>
        `,
        questions: [
          {
            text: "How many sides does a quadrilateral have?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "3" },
              { id: "b", text: "4" },
              { id: "c", text: "5" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Quadrilaterals have four sides.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Number Play",
        description: "Divisibility and factorization.",
        htmlContent: `
          <h2>Number Play</h2>
          <p>Divisibility rules help determine factors without actual division.</p>
        `,
        questions: [
          {
            text: "Is 256 divisible by 4?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Yes" },
              { id: "b", text: "No" },
              { id: "c", text: "Cannot say" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The last two digits (56) are divisible by 4.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "We Distribute, Yet Things Multiply",
        description: "Algebraic identities and expansion.",
        htmlContent: `
          <h2>We Distribute, Yet Things Multiply</h2>
          <p>Learn algebraic identities like (a+b)² = a² + 2ab + b².</p>
        `,
        questions: [
          {
            text: "What is (x + 2)²?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "x² + 4" },
              { id: "b", text: "x² + 4x + 4" },
              { id: "c", text: "x² + 2x + 4" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "(x+2)² = x² + 2·x·2 + 2² = x² + 4x + 4.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Proportional Reasoning–1",
        description: "Direct and inverse proportions.",
        htmlContent: `
          <h2>Proportional Reasoning–1</h2>
          <p>Direct proportion: as one increases, the other increases. Inverse: as one increases, the other decreases.</p>
        `,
        questions: [
          {
            text: "If x and y are directly proportional and x doubles, what happens to y?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Doubles" },
              { id: "b", text: "Halves" },
              { id: "c", text: "Remains same" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "In direct proportion, both increase together.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Fractions in Disguise",
        description: "Rational numbers and percentages.",
        htmlContent: `
          <h2>Fractions in Disguise</h2>
          <p>Fractions can be represented as decimals and percentages.</p>
        `,
        questions: [
          {
            text: "What is 1/4 as a percentage?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "20%" },
              { id: "b", text: "25%" },
              { id: "c", text: "50%" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "1/4 = 0.25 = 25%.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Baudhāyana-Pythagoras Theorem",
        description: "Right triangles and the Pythagoras theorem.",
        htmlContent: `
          <h2>The Baudhāyana-Pythagoras Theorem</h2>
          <p>In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides.</p>
          <p><strong>Example:</strong> If legs are 3 and 4, hypotenuse = √(3²+4²) = 5.</p>
        `,
        questions: [
          {
            text: "In a right triangle with legs 6 and 8, what is the hypotenuse?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "10" },
              { id: "b", text: "12" },
              { id: "c", text: "14" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "√(6²+8²) = √(36+64) = √100 = 10.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Proportional Reasoning–2",
        description: "Scale factors and similarity.",
        htmlContent: `
          <h2>Proportional Reasoning–2</h2>
          <p>Similar figures have proportional sides and equal angles.</p>
        `,
        questions: [
          {
            text: "If two triangles are similar, their corresponding sides are:",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Equal" },
              { id: "b", text: "Proportional" },
              { id: "c", text: "Unrelated" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Similar triangles have proportional sides.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Exploring Some Geometric Themes",
        description: "Geometric constructions and angles.",
        htmlContent: `
          <h2>Exploring Some Geometric Themes</h2>
          <p>Construct angles and shapes using compass and ruler.</p>
        `,
        questions: [
          {
            text: "Which tool is used to draw a circle?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Compass" },
              { id: "b", text: "Ruler" },
              { id: "c", text: "Protractor" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A compass draws circles.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Tales by Dots and Lines",
        description: "Coordinate geometry and graphs.",
        htmlContent: `
          <h2>Tales by Dots and Lines</h2>
          <p>Plot points on a Cartesian plane and interpret graphs.</p>
        `,
        questions: [
          {
            text: "What is the coordinates of the origin?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "(0,0)" },
              { id: "b", text: "(1,1)" },
              { id: "c", text: "(0,1)" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The origin is at (0,0).",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Algebra Play",
        description: "Algebraic expressions and equations.",
        htmlContent: `
          <h2>Algebra Play</h2>
          <p>Simplify expressions and solve linear equations.</p>
        `,
        questions: [
          {
            text: "Solve: 2x + 3 = 11. What is x?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "4" },
              { id: "b", text: "5" },
              { id: "c", text: "7" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "2x = 8, so x = 4.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Area",
        description: "Area calculations for various shapes.",
        htmlContent: `
          <h2>Area</h2>
          <p>Find the area of rectangles, triangles, parallelograms, and trapeziums.</p>
          <p><strong>Example:</strong> Area of rectangle = length × breadth.</p>
        `,
        questions: [
          {
            text: "What is the area of a rectangle with length 7 cm and breadth 4 cm?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "11 cm²" },
              { id: "b", text: "28 cm²" },
              { id: "c", text: "22 cm²" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "7 × 4 = 28 cm².",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // SCIENCE – Curiosity (13 Chapters)
  // Source: cleducate.in Class 8 Science syllabus 2025-26
  // ===========================================================
  {
    name: "Science",
    description: "Curiosity – investigative science, living world, matter, forces, light, and environment.",
    chapters: [
      {
        title: "Exploring the Investigative World of Science",
        description: "Introduction to scientific inquiry.",
        htmlContent: `
          <h2>Exploring the Investigative World of Science</h2>
          <p>Science is about asking questions, observing, and experimenting.</p>
        `,
        questions: [
          {
            text: "What is the first step in scientific inquiry?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Asking a question" },
              { id: "b", text: "Concluding" },
              { id: "c", text: "Experimenting" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Scientific inquiry begins with a question.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Invisible Living World: Beyond Our Naked Eye",
        description: "Microorganisms and their world.",
        htmlContent: `
          <h2>The Invisible Living World</h2>
          <p>Microorganisms like bacteria, viruses, and fungi are too small to see without a microscope.</p>
        `,
        questions: [
          {
            text: "Which instrument is used to see microorganisms?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Microscope" },
              { id: "b", text: "Telescope" },
              { id: "c", text: "Magnifying glass" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A microscope magnifies tiny organisms.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Health: The Ultimate Treasure",
        description: "Health, hygiene, and disease prevention.",
        htmlContent: `
          <h2>Health: The Ultimate Treasure</h2>
          <p>Good health is essential for a happy life. Hygiene and balanced diet keep us healthy.</p>
        `,
        questions: [
          {
            text: "What is essential for good health?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Balanced diet" },
              { id: "b", text: "Junk food" },
              { id: "c", text: "Lack of sleep" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A balanced diet is crucial for health.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Particulate Nature of Matter",
        description: "Matter is made of particles.",
        htmlContent: `
          <h2>Particulate Nature of Matter</h2>
          <p>All matter is made up of tiny particles that are in constant motion.</p>
        `,
        questions: [
          {
            text: "Matter is made up of:",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Particles" },
              { id: "b", text: "Energy" },
              { id: "c", text: "Light" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Matter is particulate in nature.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Nature of Matter: Elements, Compounds, and Mixtures",
        description: "Classification of matter.",
        htmlContent: `
          <h2>Nature of Matter</h2>
          <p>Elements are pure substances; compounds are chemically combined; mixtures are physically combined.</p>
        `,
        questions: [
          {
            text: "Which of these is a compound?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Oxygen" },
              { id: "b", text: "Water" },
              { id: "c", text: "Air" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Water (H₂O) is a compound.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Force and Pressure",
        description: "Forces and pressure in daily life.",
        htmlContent: `
          <h2>Force and Pressure</h2>
          <p>Force is a push or pull; pressure is force per unit area.</p>
        `,
        questions: [
          {
            text: "What is pressure?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Force per unit area" },
              { id: "b", text: "Force only" },
              { id: "c", text: "Area only" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Pressure = Force / Area.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Friction",
        description: "Friction and its effects.",
        htmlContent: `
          <h2>Friction</h2>
          <p>Friction opposes motion between surfaces in contact.</p>
        `,
        questions: [
          {
            text: "What does friction do?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Opposes motion" },
              { id: "b", text: "Increases motion" },
              { id: "c", text: "Has no effect" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Friction opposes relative motion.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Sound",
        description: "Production and propagation of sound.",
        htmlContent: `
          <h2>Sound</h2>
          <p>Sound is produced by vibrations and travels as waves.</p>
        `,
        questions: [
          {
            text: "Sound travels fastest in:",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Solids" },
              { id: "b", text: "Liquids" },
              { id: "c", text: "Gases" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Sound travels fastest in solids.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Electricity: Magnetic and Heating Effects",
        description: "Effects of electric current.",
        htmlContent: `
          <h2>Electricity: Magnetic and Heating Effects</h2>
          <p>Electric current produces heat and magnetic effects.</p>
        `,
        questions: [
          {
            text: "What effect does current have on a wire?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Heating effect" },
              { id: "b", text: "Cooling effect" },
              { id: "c", text: "No effect" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Current causes heating.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Light",
        description: "Reflection and refraction of light.",
        htmlContent: `
          <h2>Light</h2>
          <p>Light reflects off surfaces and refracts when passing through media.</p>
        `,
        questions: [
          {
            text: "What is bouncing of light from a surface called?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Reflection" },
              { id: "b", text: "Refraction" },
              { id: "c", text: "Absorption" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Bouncing of light is reflection.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Some Natural Phenomena",
        description: "Earthquakes, lightning, and cyclones.",
        htmlContent: `
          <h2>Some Natural Phenomena</h2>
          <p>Natural phenomena like earthquakes and lightning have scientific explanations.</p>
        `,
        questions: [
          {
            text: "What causes lightning?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Electric discharge" },
              { id: "b", text: "Wind" },
              { id: "c", text: "Rain" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Lightning is an electric discharge.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Environment: Our Life Support System",
        description: "Ecosystems and environmental balance.",
        htmlContent: `
          <h2>The Environment: Our Life Support System</h2>
          <p>The environment provides air, water, food, and shelter. We must protect it.</p>
        `,
        questions: [
          {
            text: "Why is the environment important?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "It supports life" },
              { id: "b", text: "It is decorative" },
              { id: "c", text: "It is not important" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The environment is our life support system.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Our Home: Earth, a Unique Life Sustaining Planet",
        description: "Earth’s uniqueness and habitability.",
        htmlContent: `
          <h2>Our Home: Earth</h2>
          <p>Earth is unique because it supports life – it has water, air, and a suitable temperature.</p>
        `,
        questions: [
          {
            text: "What makes Earth unique?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "It supports life" },
              { id: "b", text: "It is the largest planet" },
              { id: "c", text: "It has no atmosphere" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Earth is the only known planet with life.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // SOCIAL SCIENCE – Exploring Society: India and Beyond (15 Chapters: Part 1 + Part 2)
  // Source: thebookmasters.in, cbseprepmaster.com, studyless.in
  // ===========================================================
  {
    name: "Social Science",
    description: "Exploring Society – resources, history, governance, economy, population, and culture.",
    chapters: [
      {
        title: "Natural Resources and Their Use",
        description: "Part 1, Chapter 1 – Resources and sustainability.",
        htmlContent: `
          <h2>Natural Resources and Their Use</h2>
          <p>Natural resources like water, soil, and forests must be used sustainably.</p>
        `,
        questions: [
          {
            text: "Why should we use natural resources carefully?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "They are limited" },
              { id: "b", text: "They are unlimited" },
              { id: "c", text: "They are useless" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Natural resources are finite and need conservation.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Reshaping India’s Political Map",
        description: "Part 1, Chapter 2 – Political changes in Indian history.",
        htmlContent: `
          <h2>Reshaping India’s Political Map</h2>
          <p>India’s political boundaries have changed over time due to various dynasties and events.</p>
        `,
        questions: [
          {
            text: "What does the chapter discuss?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Political map changes" },
              { id: "b", text: "Physical features" },
              { id: "c", text: "Climate" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title refers to reshaping of the political map.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Rise of the Marathas",
        description: "Part 1, Chapter 3 – Maratha empire.",
        htmlContent: `
          <h2>The Rise of the Marathas</h2>
          <p>The Marathas emerged as a powerful force in Indian history under leaders like Shivaji.</p>
        `,
        questions: [
          {
            text: "Who is a prominent Maratha leader?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Shivaji" },
              { id: "b", text: "Akbar" },
              { id: "c", text: "Ashoka" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Shivaji is a key Maratha figure.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Colonial Era in India",
        description: "Part 1, Chapter 4 – Colonial rule.",
        htmlContent: `
          <h2>The Colonial Era in India</h2>
          <p>The chapter covers the arrival of European powers and the establishment of colonial rule.</p>
        `,
        questions: [
          {
            text: "Which European power colonised India?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "British" },
              { id: "b", text: "French" },
              { id: "c", text: "Portuguese" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The British established colonial rule in India.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Universal Franchise and India’s Electoral System",
        description: "Part 1, Chapter 5 – Elections and voting.",
        htmlContent: `
          <h2>Universal Franchise and India’s Electoral System</h2>
          <p>Universal adult franchise means every adult citizen has the right to vote.</p>
        `,
        questions: [
          {
            text: "What is universal franchise?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Right to vote for all adults" },
              { id: "b", text: "Right to vote for some" },
              { id: "c", text: "No voting rights" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Universal franchise grants voting rights to all adults.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Parliamentary System: Legislature and Executive",
        description: "Part 1, Chapter 6 – Parliament and government.",
        htmlContent: `
          <h2>The Parliamentary System</h2>
          <p>India has a parliamentary system where the legislature and executive are interconnected.</p>
        `,
        questions: [
          {
            text: "Which branch makes laws?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Legislature" },
              { id: "b", text: "Executive" },
              { id: "c", text: "Judiciary" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The legislature makes laws.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Factors of Production",
        description: "Part 1, Chapter 7 – Land, labour, capital, and entrepreneurship.",
        htmlContent: `
          <h2>Factors of Production</h2>
          <p>The four factors of production are land, labour, capital, and entrepreneurship.</p>
        `,
        questions: [
          {
            text: "Which is a factor of production?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Land" },
              { id: "b", text: "Money" },
              { id: "c", text: "Gold" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Land is one of the factors of production.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "World Geography: Some Glimpses",
        description: "Part 2, Chapter 1 – Overview of world geography.",
        htmlContent: `
          <h2>World Geography: Some Glimpses</h2>
          <p>An introduction to continents, oceans, and major geographical features.</p>
        `,
        questions: [
          {
            text: "How many continents are there?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "5" },
              { id: "b", text: "7" },
              { id: "c", text: "9" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "There are 7 continents.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Citizenship: Rights and Duties",
        description: "Part 2, Chapter 5 – Rights and responsibilities of citizens.",
        htmlContent: `
          <h2>Citizenship: Rights and Duties</h2>
          <p>Citizens have fundamental rights and duties towards the nation.</p>
        `,
        questions: [
          {
            text: "What is a fundamental right?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Right to equality" },
              { id: "b", text: "Right to drive" },
              { id: "c", text: "Right to shop" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Right to equality is a fundamental right.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Dynamics of Population",
        description: "Part 2, Chapter 6 – Population change and structure.",
        htmlContent: `
          <h2>Dynamics of Population</h2>
          <p>Population changes due to births, deaths, and migration.</p>
        `,
        questions: [
          {
            text: "What causes population change?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Births, deaths, migration" },
              { id: "b", text: "Only births" },
              { id: "c", text: "Only deaths" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Population dynamics involve births, deaths, and migration.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "India’s Urban Landscape",
        description: "Part 2, Chapter 7 – Urbanisation in India.",
        htmlContent: `
          <h2>India’s Urban Landscape</h2>
          <p>Urbanisation brings opportunities and challenges like slums and pollution.</p>
        `,
        questions: [
          {
            text: "What is urbanisation?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Growth of cities" },
              { id: "b", text: "Growth of villages" },
              { id: "c", text: "Decline of cities" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Urbanisation is the increase in urban population.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Cultural Currents: 13th to 17th Centuries",
        description: "Part 2, Chapter 8 – Cultural developments in medieval India.",
        htmlContent: `
          <h2>Cultural Currents: 13th to 17th Centuries</h2>
          <p>This period saw the blending of cultures, Sufi and Bhakti movements, and architectural achievements.</p>
        `,
        questions: [
          {
            text: "What movements flourished in this period?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Sufi and Bhakti" },
              { id: "b", text: "Only Sufi" },
              { id: "c", text: "Only Bhakti" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Both Sufi and Bhakti movements were prominent.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Role of the Judiciary in Our Society",
        description: "Part 2 – The judiciary and justice.",
        htmlContent: `
          <h2>The Role of the Judiciary in Our Society</h2>
          <p>The judiciary interprets laws and ensures justice.</p>
        `,
        questions: [
          {
            text: "What is the role of the judiciary?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "To interpret laws" },
              { id: "b", text: "To make laws" },
              { id: "c", text: "To enforce laws" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The judiciary interprets laws.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Understanding Inequality",
        description: "Part 2 – Social inequality and discrimination.",
        htmlContent: `
          <h2>Understanding Inequality</h2>
          <p>Inequality exists in society based on caste, gender, and economic status. The chapter discusses ways to address it.</p>
        `,
        questions: [
          {
            text: "What is inequality?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Unequal treatment" },
              { id: "b", text: "Equal treatment" },
              { id: "c", text: "Fairness" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Inequality means unequal treatment or opportunities.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // SANSKRIT – Deepakam (13 Chapters)
  // Source: EduRev Deepakam chapter list
  // ===========================================================
  {
    name: "Sanskrit",
    description: "Deepakam – Vedic hymns, subhashitas, prose, grammar, and phonetics.",
    chapters: [
      {
        title: "संगच्छध्वं संवदध्वम्",
        description: "Chapter 1 – Vedic hymn on unity.",
        htmlContent: `
          <h2>संगच्छध्वं संवदध्वम्</h2>
          <p>A Rigvedic hymn emphasising unity and collective speech.</p>
        `,
        questions: [
          {
            text: "What does the hymn emphasise?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Unity" },
              { id: "b", text: "Conflict" },
              { id: "c", text: "Silence" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The hymn is about unity and harmony.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "अल्पानामपि वस्तूनां संहतिः कार्यसाधिका",
        description: "Chapter 2 – Even small things united can accomplish great tasks.",
        htmlContent: `
          <h2>अल्पानामपि वस्तूनां संहतिः कार्यसाधिका</h2>
          <p>This chapter teaches that unity gives strength even to small things.</p>
        `,
        questions: [
          {
            text: "What is the moral of the chapter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Unity is strength" },
              { id: "b", text: "Small things are useless" },
              { id: "c", text: "Work alone" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title says unity of small things accomplishes tasks.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "सुभाषितरसं पीत्वा जीवनं सफलं कुरु",
        description: "Chapter 3 – Subhashitas for a successful life.",
        htmlContent: `
          <h2>सुभाषितरसं पीत्वा जीवनं सफलं कुरु</h2>
          <p>Subhashitas (wise sayings) guide us to live a meaningful life.</p>
        `,
        questions: [
          {
            text: "What are subhashitas?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Wise sayings" },
              { id: "b", text: "Stories" },
              { id: "c", text: "Poems" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Subhashitas are moral aphorisms.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "प्रणम्यो देशभक्तोऽयं गोपबन्धुर्महामनाः",
        description: "Chapter 4 – Tribute to Gopabandhu Das.",
        htmlContent: `
          <h2>प्रणम्यो देशभक्तोऽयं गोपबन्धुर्महामनाः</h2>
          <p>A biographical tribute to the freedom fighter Gopabandhu Das.</p>
        `,
        questions: [
          {
            text: "Who is the chapter about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Gopabandhu Das" },
              { id: "b", text: "Gandhi" },
              { id: "c", text: "Nehru" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title mentions Gopabandhu.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "गीता सुगीता कर्तव्या",
        description: "Chapter 5 – Selected shlokas from the Bhagavad Gita.",
        htmlContent: `
          <h2>गीता सुगीता कर्तव्या</h2>
          <p>Selected verses from the Gita with meaning and application.</p>
        `,
        questions: [
          {
            text: "Which text are the shlokas from?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Bhagavad Gita" },
              { id: "b", text: "Ramayana" },
              { id: "c", text: "Mahabharata" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "गीता refers to the Bhagavad Gita.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "डिजिभारतम् - युगपरिवर्तनम्",
        description: "Chapter 6 – Digital India in Sanskrit.",
        htmlContent: `
          <h2>डिजिभारतम् - युगपरिवर्तनम्</h2>
          <p>Digital India described in Sanskrit prose.</p>
        `,
        questions: [
          {
            text: "What modern concept is presented in Sanskrit?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Digital India" },
              { id: "b", text: "Space travel" },
              { id: "c", text: "Robotics" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "डिजिभारतम् means Digital India.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "मञ्जुलमञ्जूषा सुन्दरसुरभाषा",
        description: "Chapter 7 – The beauty of Sanskrit language.",
        htmlContent: `
          <h2>मञ्जुलमञ्जूषा सुन्दरसुरभाषा</h2>
          <p>A lyrical celebration of the Sanskrit language.</p>
        `,
        questions: [
          {
            text: "What is the chapter about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Beauty of Sanskrit" },
              { id: "b", text: "Grammar rules" },
              { id: "c", text: "History" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title praises the beautiful Sanskrit language.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "पश्यत कोणमैशान्यं भारतस्य मनोहरम्",
        description: "Chapter 8 – The northeast direction of India.",
        htmlContent: `
          <h2>पश्यत कोणमैशान्यं भारतस्य मनोहरम्</h2>
          <p>A geographical and cultural description of Northeast India.</p>
        `,
        questions: [
          {
            text: "Which region is described?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Northeast India" },
              { id: "b", text: "South India" },
              { id: "c", text: "West India" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "ऐशान्यम् refers to the northeast.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "कोऽरुक्?",
        description: "Chapter 9 – Who is healthy? A dialogue on health.",
        htmlContent: `
          <h2>कोऽरुक्?</h2>
          <p>A conversational chapter on health and wellness.</p>
        `,
        questions: [
          {
            text: "What does 'कोऽरुक्' mean?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Who is healthy?" },
              { id: "b", text: "Who is sick?" },
              { id: "c", text: "Who is happy?" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title asks 'Who is healthy?'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "सन्निमित्ते वरं त्यागः (क-भागः)",
        description: "Chapter 10 – Noble sacrifice, part 1.",
        htmlContent: `
          <h2>सन्निमित्ते वरं त्यागः (क-भागः)</h2>
          <p>First part of a story about selfless sacrifice.</p>
        `,
        questions: [
          {
            text: "What is the theme of the story?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Sacrifice" },
              { id: "b", text: "Greed" },
              { id: "c", text: "Fear" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "त्यागः means sacrifice.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "सन्निमित्ते वरं त्यागः (ख-भागः)",
        description: "Chapter 11 – Noble sacrifice, part 2.",
        htmlContent: `
          <h2>सन्निमित्ते वरं त्यागः (ख-भागः)</h2>
          <p>Conclusion of the story reinforcing selfless sacrifice.</p>
        `,
        questions: [
          {
            text: "What does the second part conclude?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "The value of sacrifice" },
              { id: "b", text: "The value of wealth" },
              { id: "c", text: "The value of power" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The story concludes with the importance of sacrifice.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "सम्यग्वर्णप्रयोगेण ब्रह्मलोके महीयते",
        description: "Chapter 12 – Correct pronunciation leads to spiritual elevation.",
        htmlContent: `
          <h2>सम्यग्वर्णप्रयोगेण ब्रह्मलोके महीयते</h2>
          <p>Proper articulation of Sanskrit letters is emphasised.</p>
        `,
        questions: [
          {
            text: "What does the chapter focus on?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Correct pronunciation" },
              { id: "b", text: "Grammar" },
              { id: "c", text: "Literature" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "वर्णप्रयोग means use of letters/pronunciation.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "वर्णोच्चारण-शिक्षा १",
        description: "Chapter 13 – Phonetics and pronunciation.",
        htmlContent: `
          <h2>वर्णोच्चारण-शिक्षा १</h2>
          <p>Detailed phonetics lesson on the pronunciation of Sanskrit varnas.</p>
        `,
        questions: [
          {
            text: "What does the chapter teach?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Pronunciation" },
              { id: "b", text: "Writing" },
              { id: "c", text: "Translation" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "वर्णोच्चारण means pronunciation of letters.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },
];

// -------------------------------------------------------------
// 3. Seed function
// -------------------------------------------------------------
async function seedClass8() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB for Class 8 seed.");

  const { org, teacher } = await getApexContext();

  // Upsert Class 8 (never deletes anything)
  const clsDoc = await ClassModel.findOneAndUpdate(
    { organizationId: org._id, slug: "class-8" },
    {
      organizationId: org._id,
      name: "Class 8",
      slug: "class-8",
      description:
        "Middle stage – English (Poorvi), Hindi (Malhar), Mathematics (Ganita Prakash), Science (Curiosity), Social Science (Exploring Society), Sanskrit (Deepakam), and GK.",
      status: ENTITY_STATUS.ACTIVE,
      order: 8,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );
  console.log(`✅ Class 8 upserted: ${clsDoc._id}`);

  // Enroll the primary demo student in Class 8 (if the student exists)
  const student = await User.findOne({
    organizationId: org._id,
    email: "student@edupulse.local",
  });
  if (student) {
    await Enrollment.findOneAndUpdate(
      { organizationId: org._id, studentId: student._id, classId: clsDoc._id },
      {
        organizationId: org._id,
        studentId: student._id,
        classId: clsDoc._id,
        status: ENROLLMENT_STATUS.ACTIVE,
        enrolledBy: teacher._id,
      },
      { upsert: true }
    );
  }

  // Loop over subjects and chapters
  for (const subSpec of CLASS8_CURRICULUM) {
    const subSlug = slugify(subSpec.name);
    const subDoc = await Subject.findOneAndUpdate(
      { organizationId: org._id, classId: clsDoc._id, slug: subSlug },
      {
        organizationId: org._id,
        name: subSpec.name,
        slug: subSlug,
        description: subSpec.description,
        classId: clsDoc._id,
        status: ENTITY_STATUS.ACTIVE,
        order: CLASS8_CURRICULUM.indexOf(subSpec) + 1,
        createdBy: teacher._id,
      },
      { upsert: true, returnDocument: "after" }
    );
    console.log(`  📚 Subject: ${subDoc.name}`);

    for (let chIdx = 0; chIdx < subSpec.chapters.length; chIdx++) {
      const chSpec = subSpec.chapters[chIdx];
      const chDoc = await Chapter.findOneAndUpdate(
        {
          organizationId: org._id,
          subjectId: subDoc._id,
          title: chSpec.title,
        },
        {
          organizationId: org._id,
          title: chSpec.title,
          description: chSpec.description,
          order: chIdx + 1,
          classId: clsDoc._id,
          subjectId: subDoc._id,
          isPublished: true,
          createdBy: teacher._id,
        },
        { upsert: true, returnDocument: "after" }
      );

      // HTML Note (upsert)
      await Note.findOneAndUpdate(
        {
          organizationId: org._id,
          chapterId: chDoc._id,
          title: `${chSpec.title} — Notes`,
        },
        {
          organizationId: org._id,
          title: `${chSpec.title} — Notes`,
          description: chSpec.description,
          type: NOTE_TYPES.HTML,
          htmlContent: chSpec.htmlContent,
          classId: clsDoc._id,
          subjectId: subDoc._id,
          chapterId: chDoc._id,
          isPublished: true,
          allowDownload: true,
          createdBy: teacher._id,
        },
        { upsert: true }
      );

      // Questions (upsert by chapter + text)
      const questionIds: mongoose.Types.ObjectId[] = [];
      for (const q of chSpec.questions) {
        const qDoc = await Question.findOneAndUpdate(
          {
            organizationId: org._id,
            chapterId: chDoc._id,
            questionText: q.text,
          },
          {
            organizationId: org._id,
            questionText: q.text,
            type: q.type,
            options: q.options,
            correctAnswers: q.correctAnswers,
            marks: q.marks,
            negativeMarks: q.negativeMarks,
            explanation: q.explanation,
            difficulty: q.difficulty,
            classId: clsDoc._id,
            subjectId: subDoc._id,
            chapterId: chDoc._id,
            createdBy: teacher._id,
          },
          { upsert: true, returnDocument: "after" }
        );
        questionIds.push(qDoc._id);
      }

      // One quiz test per chapter (upsert by title)
      if (questionIds.length > 0) {
        await Test.findOneAndUpdate(
          {
            organizationId: org._id,
            title: `Class 8 ${subSpec.name} — ${chSpec.title} Quiz`,
          },
          {
            organizationId: org._id,
            title: `Class 8 ${subSpec.name} — ${chSpec.title} Quiz`,
            description: `Quick check on ${chSpec.title} (${subSpec.name}).`,
            instructions: "Answer all questions. No negative marking.",
            classId: clsDoc._id,
            subjectId: subDoc._id,
            chapterIds: [chDoc._id],
            questionIds,
            totalMarks: questionIds.length,
            passingMarks: Math.max(1, Math.ceil(questionIds.length / 2)),
            durationMinutes: 10,
            startDate: new Date(),
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            maxAttempts: 3,
            enableNegativeMarking: false,
            shuffleQuestions: false,
            showResultsImmediately: true,
            allowAnswerReview: true,
            status: TEST_STATUS.PUBLISHED,
            createdBy: teacher._id,
          },
          { upsert: true }
        );
      }
    }
  }

  // -----------------------------------------------------------
  // GK test series (no separate chapters – just tests)
  // -----------------------------------------------------------
  const gkSubject = await Subject.findOneAndUpdate(
    { organizationId: org._id, classId: clsDoc._id, slug: "general-knowledge" },
    {
      organizationId: org._id,
      name: "General Knowledge",
      slug: "general-knowledge",
      description: "GK – India, the world, and everyday awareness.",
      classId: clsDoc._id,
      status: ENTITY_STATUS.ACTIVE,
      order: 10,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const gkQs = [
    {
      text: "What is the national animal of India?",
      options: [
        { id: "a", text: "Lion" },
        { id: "b", text: "Tiger" },
        { id: "c", text: "Elephant" },
      ],
      correctAnswers: ["b"],
      explanation: "The tiger is the national animal of India.",
    },
    {
      text: "Which is the largest planet in our solar system?",
      options: [
        { id: "a", text: "Earth" },
        { id: "b", text: "Jupiter" },
        { id: "c", text: "Saturn" },
      ],
      correctAnswers: ["b"],
      explanation: "Jupiter is the largest planet.",
    },
    {
      text: "Who wrote the Indian national anthem?",
      options: [
        { id: "a", text: "Rabindranath Tagore" },
        { id: "b", text: "Bankim Chandra Chatterjee" },
        { id: "c", text: "Mahatma Gandhi" },
      ],
      correctAnswers: ["a"],
      explanation: "Rabindranath Tagore wrote 'Jana Gana Mana'.",
    },
    {
      text: "How many continents are there?",
      options: [
        { id: "a", text: "5" },
        { id: "b", text: "7" },
        { id: "c", text: "9" },
      ],
      correctAnswers: ["b"],
      explanation: "There are 7 continents.",
    },
    {
      text: "What is the chemical symbol for water?",
      options: [
        { id: "a", text: "H2O" },
        { id: "b", text: "CO2" },
        { id: "c", text: "O2" },
      ],
      correctAnswers: ["a"],
      explanation: "Water is H₂O.",
    },
  ];

  const gkQuestionIds: mongoose.Types.ObjectId[] = [];
  for (const gq of gkQs) {
    const qDoc = await Question.findOneAndUpdate(
      {
        organizationId: org._id,
        subjectId: gkSubject._id,
        questionText: gq.text,
      },
      {
        organizationId: org._id,
        questionText: gq.text,
        type: QUESTION_TYPES.MCQ,
        options: gq.options,
        correctAnswers: gq.correctAnswers,
        marks: 1,
        negativeMarks: 0,
        explanation: gq.explanation,
        difficulty: DIFFICULTY_LEVELS.EASY,
        classId: clsDoc._id,
        subjectId: gkSubject._id,
        createdBy: teacher._id,
      },
      { upsert: true, returnDocument: "after" }
    );
    gkQuestionIds.push(qDoc._id);
  }

  await Test.findOneAndUpdate(
    {
      organizationId: org._id,
      title: "Class 8 General Knowledge — Starter Test",
    },
    {
      organizationId: org._id,
      title: "Class 8 General Knowledge — Starter Test",
      description: "Basic GK questions for Class 8.",
      instructions: "Answer all 5 questions. 1 mark each.",
      classId: clsDoc._id,
      subjectId: gkSubject._id,
      chapterIds: [],
      questionIds: gkQuestionIds,
      totalMarks: gkQuestionIds.length,
      passingMarks: 3,
      durationMinutes: 10,
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      maxAttempts: 2,
      enableNegativeMarking: false,
      shuffleQuestions: false,
      showResultsImmediately: true,
      allowAnswerReview: true,
      status: TEST_STATUS.PUBLISHED,
      createdBy: teacher._id,
    },
    { upsert: true }
  );

  console.log("✅ Class 8 seeding complete (upsert‑only).");
  console.log("   No existing data was deleted.");
  await mongoose.disconnect();
}

seedClass8().catch((err) => {
  console.error("Class 8 seed failed:", err);
  process.exit(1);
});