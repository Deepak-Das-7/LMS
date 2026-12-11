// seed/class9_seed.ts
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
// 2. Curriculum spec for Class 9
// -------------------------------------------------------------
interface Class9SubjectSpec {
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

const CLASS9_CURRICULUM: Class9SubjectSpec[] = [
  // ===========================================================
  // ENGLISH – Kaveri (8 Units, each with Prose + Poem)
  // Source: CBSE Class 9 English Kaveri syllabus 2026-27
  // ===========================================================
  {
    name: "English",
    description: "Kaveri – prose and poetry exploring values, dreams, and identity.",
    chapters: [
      {
        title: "How I Taught My Grandmother to Read",
        description: "Unit 1 – Prose. A story about teaching and learning.",
        htmlContent: `
          <h2>How I Taught My Grandmother to Read</h2>
          <p>A heartwarming story about a granddaughter who teaches her grandmother to read, highlighting the joy of learning at any age.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Theme</span>
            <p>Education has no age bar; determination can overcome any obstacle.</p>
          </div>
        `,
        questions: [
          {
            text: "What does the story highlight?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Teaching and learning" },
              { id: "b", text: "Travel" },
              { id: "c", text: "Cooking" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The story is about teaching a grandmother to read.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Bharat Our Land",
        description: "Unit 1 – Poem. A patriotic poem about India.",
        htmlContent: `
          <h2>Bharat Our Land</h2>
          <p>A poem celebrating the diversity, beauty, and spirit of India.</p>
        `,
        questions: [
          {
            text: "What is the poem about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "India" },
              { id: "b", text: "The moon" },
              { id: "c", text: "The sea" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is ‘Bharat Our Land’.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Pot Maker",
        description: "Unit 2 – Prose. A story about craftsmanship and dignity of labour.",
        htmlContent: `
          <h2>The Pot Maker</h2>
          <p>A story about a pot maker whose craft reflects dedication and skill.</p>
        `,
        questions: [
          {
            text: "What does the pot maker represent?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Dignity of labour" },
              { id: "b", text: "Wealth" },
              { id: "c", text: "Power" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The story honours the pot maker’s craft.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Winds of Change",
        description: "Unit 3 – Prose. A story about transformation.",
        htmlContent: `
          <h2>Winds of Change</h2>
          <p>A narrative about how change affects individuals and communities.</p>
        `,
        questions: [
          {
            text: "What is the central idea of ‘Winds of Change’?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Change" },
              { id: "b", text: "Stagnation" },
              { id: "c", text: "Fear" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title suggests transformation.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Canvas of Soil",
        description: "Unit 3 – Poem. A poem about the earth and farming.",
        htmlContent: `
          <h2>Canvas of Soil</h2>
          <p>A poem that paints the soil as a canvas for life and growth.</p>
        `,
        questions: [
          {
            text: "What does the poem compare soil to?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A canvas" },
              { id: "b", text: "A mirror" },
              { id: "c", text: "A window" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is ‘Canvas of Soil’.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Vitamin-M",
        description: "Unit 4 – Prose. A story about motivation and mindset.",
        htmlContent: `
          <h2>Vitamin-M</h2>
          <p>A story illustrating the importance of motivation (Vitamin-M) in life.</p>
        `,
        questions: [
          {
            text: "What does ‘Vitamin-M’ stand for?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Motivation" },
              { id: "b", text: "Medicine" },
              { id: "c", text: "Money" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "‘M’ stands for motivation.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "I Cannot Remember My Mother",
        description: "Unit 4 – Poem. A poem about memory and longing.",
        htmlContent: `
          <h2>I Cannot Remember My Mother</h2>
          <p>A poignant poem about the fading memories of a mother.</p>
        `,
        questions: [
          {
            text: "What is the poem about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Memory of a mother" },
              { id: "b", text: "A journey" },
              { id: "c", text: "A festival" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title reflects memory of a mother.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The World of Limitless Possibilities",
        description: "Unit 5 – Prose. A story about ambition and potential.",
        htmlContent: `
          <h2>The World of Limitless Possibilities</h2>
          <p>A narrative encouraging readers to dream big and explore endless opportunities.</p>
        `,
        questions: [
          {
            text: "What does the chapter encourage?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Dreaming big" },
              { id: "b", text: "Giving up" },
              { id: "c", text: "Staying limited" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title speaks of limitless possibilities.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Nine Gold Medals",
        description: "Unit 5 – Poem. A poem about sportsmanship.",
        htmlContent: `
          <h2>Nine Gold Medals</h2>
          <p>A poem celebrating the spirit of sportsmanship and helping others.</p>
        `,
        questions: [
          {
            text: "What value does the poem highlight?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Sportsmanship" },
              { id: "b", text: "Competition" },
              { id: "c", text: "Winning at any cost" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem honours true sportsmanship.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Twin Melodies",
        description: "Unit 6 – Prose. A story about music and harmony.",
        htmlContent: `
          <h2>Twin Melodies</h2>
          <p>A story about two musicians and the harmony they create.</p>
        `,
        questions: [
          {
            text: "What is the story about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Music" },
              { id: "b", text: "Painting" },
              { id: "c", text: "Dance" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is ‘Twin Melodies’.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Friend Found in Music",
        description: "Unit 6 – Poem. A poem about friendship through music.",
        htmlContent: `
          <h2>A Friend Found in Music</h2>
          <p>A poem describing how music can become a loyal friend.</p>
        `,
        questions: [
          {
            text: "What becomes a friend in the poem?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Music" },
              { id: "b", text: "A book" },
              { id: "c", text: "A pet" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title says ‘A Friend Found in Music’.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Carrier of Words",
        description: "Unit 7 – Prose. A story about language and communication.",
        htmlContent: `
          <h2>Carrier of Words</h2>
          <p>A narrative about the power of words and the responsibility of those who carry them.</p>
        `,
        questions: [
          {
            text: "What is the chapter about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Words" },
              { id: "b", text: "Numbers" },
              { id: "c", text: "Pictures" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is ‘Carrier of Words’.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Words",
        description: "Unit 7 – Poem. A poem about the impact of words.",
        htmlContent: `
          <h2>Words</h2>
          <p>A short poem on how words can heal or hurt.</p>
        `,
        questions: [
          {
            text: "What does the poem discuss?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "The power of words" },
              { id: "b", text: "The power of money" },
              { id: "c", text: "The power of silence" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is ‘Words’.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Follow That Dream",
        description: "Unit 8 – Prose. A story about pursuing dreams.",
        htmlContent: `
          <h2>Follow That Dream</h2>
          <p>A motivational story about chasing one’s dreams despite obstacles.</p>
        `,
        questions: [
          {
            text: "What does the chapter encourage?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Following dreams" },
              { id: "b", text: "Giving up" },
              { id: "c", text: "Staying idle" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is ‘Follow That Dream’.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Believe in Yourself",
        description: "Unit 8 – Poem. A poem about self-belief.",
        htmlContent: `
          <h2>Believe in Yourself</h2>
          <p>A poem that inspires confidence and self-belief.</p>
        `,
        questions: [
          {
            text: "What is the message of the poem?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Believe in yourself" },
              { id: "b", text: "Doubt yourself" },
              { id: "c", text: "Ignore others" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is ‘Believe in Yourself’.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // HINDI – Ganga (12 Chapters: 7 Prose + 5 Poetry)
  // Source: NCERT Class 9 Hindi Ganga textbook 2026-27
  // ===========================================================
  {
    name: "Hindi",
    description: "Ganga – prose and poetry blending devotion, valour, and modern values.",
    chapters: [
      {
        title: "क्या लिखूँ?",
        description: "गद्य – Chapter 2. An essay on writing.",
        htmlContent: `
          <h2>क्या लिखूँ?</h2>
          <p>यह निबंध लेखन और अभिव्यक्ति की स्वतंत्रता पर आधारित है।</p>
        `,
        questions: [
          {
            text: "पाठ का विषय क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "लेखन" },
              { id: "b", text: "पढ़ाई" },
              { id: "c", text: "खेल" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "‘क्या लिखूँ?’ लेखन पर आधारित है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "मैं और मेरा देश",
        description: "गद्य – Chapter 7. A patriotic essay.",
        htmlContent: `
          <h2>मैं और मेरा देश</h2>
          <p>यह निबंध देशभक्ति और राष्ट्रीय गौरव को व्यक्त करता है।</p>
        `,
        questions: [
          {
            text: "पाठ का मुख्य भाव क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "देशभक्ति" },
              { id: "b", text: "हास्य" },
              { id: "c", text: "प्रकृति" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "‘मैं और मेरा देश’ देशभक्ति पर है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "पद (रैदास)",
        description: "काव्य – Chapter 8. Devotional verses by Raidas.",
        htmlContent: `
          <h2>पद (रैदास)</h2>
          <p>रैदास के पद भक्ति और समानता का संदेश देते हैं।</p>
        `,
        questions: [
          {
            text: "रैदास के पद किस भाव से ओतप्रोत हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "भक्ति" },
              { id: "b", text: "वीरता" },
              { id: "c", text: "हास्य" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "रैदास के पद भक्ति पर आधारित हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "राम-लक्ष्मण-परशुराम संवाद",
        description: "काव्य – A dialogue from the Ramayana.",
        htmlContent: `
          <h2>राम-लक्ष्मण-परशुराम संवाद</h2>
          <p>यह संवाद वीरता और संयम का उदाहरण प्रस्तुत करता है।</p>
        `,
        questions: [
          {
            text: "संवाद किनके बीच है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "राम, लक्ष्मण और परशुराम" },
              { id: "b", text: "राम और सीता" },
              { id: "c", text: "कृष्ण और अर्जुन" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक में तीनों नाम हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "भारती जय विजयी करे",
        description: "काव्य – A patriotic poem.",
        htmlContent: `
          <h2>भारती जय विजयी करे</h2>
          <p>यह कविता भारत माता की जय-जयकार करती है।</p>
        `,
        questions: [
          {
            text: "कविता किसके लिए जयकार करती है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "भारत माता" },
              { id: "b", text: "प्रकृति" },
              { id: "c", text: "नदियाँ" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "‘भारती’ का अर्थ भारत माता है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "झाँसी की रानी",
        description: "काव्य – Poem on Rani Lakshmi Bai.",
        htmlContent: `
          <h2>झाँसी की रानी</h2>
          <p>यह कविता वीरांगना रानी लक्ष्मीबाई की वीरता का वर्णन करती है।</p>
        `,
        questions: [
          {
            text: "कविता किसकी वीरता का वर्णन करती है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "रानी लक्ष्मीबाई" },
              { id: "b", text: "रानी पद्मिनी" },
              { id: "c", text: "रानी अहिल्याबाई" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक ‘झाँसी की रानी’ है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "घर की याद",
        description: "काव्य – Chapter 12. A poem about homesickness.",
        htmlContent: `
          <h2>घर की याद</h2>
          <p>यह कविता घर से दूर रहने वाले व्यक्ति की भावनाओं को व्यक्त करती है।</p>
        `,
        questions: [
          {
            text: "कविता किस भावना को दर्शाती है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "घर की याद" },
              { id: "b", text: "खुशी" },
              { id: "c", text: "क्रोध" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक ‘घर की याद’ है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // MATHEMATICS – Ganita Manjari (Part I: Ch 1–8, Part II: Ch 9–14)
  // Source: NCERT Ganita Manjari 2026-27
  // ===========================================================
  {
    name: "Mathematics",
    description: "Ganita Manjari – coordinates, algebra, number systems, geometry, data, and algorithms.",
    chapters: [
      {
        title: "Orienting Yourself: The Use of Coordinates",
        description: "Chapter 1 – Introduction to coordinates.",
        htmlContent: `
          <h2>Orienting Yourself: The Use of Coordinates</h2>
          <p>Learn how to locate points on a plane using coordinates.</p>
          <p><strong>Example:</strong> Point (3, 4) is 3 units right and 4 units up from the origin.</p>
        `,
        questions: [
          {
            text: "What are the coordinates of the origin?",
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
        title: "Introduction to Linear Polynomials",
        description: "Chapter 2 – Polynomials and their properties.",
        htmlContent: `
          <h2>Introduction to Linear Polynomials</h2>
          <p>A linear polynomial has the form ax + b, where a ≠ 0.</p>
        `,
        questions: [
          {
            text: "Which of these is a linear polynomial?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "x² + 2" },
              { id: "b", text: "3x + 5" },
              { id: "c", text: "x³ - 1" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "3x + 5 has degree 1.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The World of Numbers",
        description: "Chapter 3 – Number systems.",
        htmlContent: `
          <h2>The World of Numbers</h2>
          <p>Numbers include natural, whole, integers, rational, and irrational numbers.</p>
        `,
        questions: [
          {
            text: "Which of these is an irrational number?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "√2" },
              { id: "b", text: "3/4" },
              { id: "c", text: "0.5" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "√2 cannot be expressed as a simple fraction.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Exploring Algebraic Identities",
        description: "Chapter 4 – Algebraic identities.",
        htmlContent: `
          <h2>Exploring Algebraic Identities</h2>
          <p>Learn identities like (a + b)² = a² + 2ab + b².</p>
        `,
        questions: [
          {
            text: "What is (x + 3)²?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "x² + 6x + 9" },
              { id: "b", text: "x² + 9" },
              { id: "c", text: "x² + 3x + 9" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "(x+3)² = x² + 2·x·3 + 3² = x² + 6x + 9.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "I’m Up and Down, and Round and Round",
        description: "Chapter 5 – Circles and their properties.",
        htmlContent: `
          <h2>I’m Up and Down, and Round and Round</h2>
          <p>Explore the geometry of circles – radius, diameter, and chords.</p>
        `,
        questions: [
          {
            text: "What is the longest chord of a circle called?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Radius" },
              { id: "b", text: "Diameter" },
              { id: "c", text: "Arc" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The diameter is the longest chord.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Measuring Space: Perimeter and Area",
        description: "Chapter 6 – Perimeter and area of shapes.",
        htmlContent: `
          <h2>Measuring Space: Perimeter and Area</h2>
          <p>Find the perimeter and area of rectangles, triangles, and circles.</p>
        `,
        questions: [
          {
            text: "What is the area of a rectangle with length 8 cm and breadth 5 cm?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "13 cm²" },
              { id: "b", text: "40 cm²" },
              { id: "c", text: "26 cm²" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Area = 8 × 5 = 40 cm².",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Mathematics of Maybe: Introduction to Probability",
        description: "Chapter 7 – Basic probability.",
        htmlContent: `
          <h2>The Mathematics of Maybe: Introduction to Probability</h2>
          <p>Probability measures the likelihood of an event occurring.</p>
        `,
        questions: [
          {
            text: "What is the probability of getting a head when tossing a fair coin?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "1/4" },
              { id: "b", text: "1/2" },
              { id: "c", text: "1" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A fair coin has two equally likely outcomes.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Predicting What Comes Next: Exploring Sequences and Progressions",
        description: "Chapter 8 – Sequences and progressions.",
        htmlContent: `
          <h2>Predicting What Comes Next</h2>
          <p>Sequences follow a pattern. For example, 2, 4, 6, 8… is an arithmetic progression.</p>
        `,
        questions: [
          {
            text: "What comes next in the sequence: 3, 7, 11, 15, ___?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "18" },
              { id: "b", text: "19" },
              { id: "c", text: "20" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The pattern adds 4 each time, so 15 + 4 = 19.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Propositions and Its Converses",
        description: "Chapter 9 – Logical statements and converses.",
        htmlContent: `
          <h2>Propositions and Its Converses</h2>
          <p>A proposition is a statement that is either true or false. Its converse swaps the hypothesis and conclusion.</p>
        `,
        questions: [
          {
            text: "What is the converse of ‘If it rains, then the ground is wet’?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "If the ground is wet, then it rains" },
              { id: "b", text: "If it does not rain, then the ground is not wet" },
              { id: "c", text: "It rains and the ground is wet" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The converse swaps hypothesis and conclusion.",
            difficulty: DIFFICULTY_LEVELS.MEDIUM,
          },
        ],
      },
      {
        title: "How Quantities Combine: Understanding Data",
        description: "Chapter 10 – Data handling and weighted averages.",
        htmlContent: `
          <h2>How Quantities Combine: Understanding Data</h2>
          <p>Learn how to combine quantities and interpret data using weighted averages.</p>
        `,
        questions: [
          {
            text: "What is a weighted average used for?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Combining quantities with different weights" },
              { id: "b", text: "Simple addition" },
              { id: "c", text: "Multiplication" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Weighted averages account for differing importance.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The World of Algorithms",
        description: "Chapter 11 – Step-by-step procedures.",
        htmlContent: `
          <h2>The World of Algorithms</h2>
          <p>Algorithms are step-by-step methods for solving problems, such as finding the GCD.</p>
        `,
        questions: [
          {
            text: "What is an algorithm?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A step-by-step procedure" },
              { id: "b", text: "A random guess" },
              { id: "c", text: "A type of number" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "An algorithm is a defined sequence of steps.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Quadrilaterals",
        description: "Chapter 12 – Properties of quadrilaterals.",
        htmlContent: `
          <h2>Quadrilaterals</h2>
          <p>A quadrilateral has four sides. Study squares, rectangles, parallelograms, and trapeziums.</p>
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
        title: "Two Variables, One Line",
        description: "Chapter 13 – Linear equations in two variables.",
        htmlContent: `
          <h2>Two Variables, One Line</h2>
          <p>Linear equations in two variables represent straight lines on a graph.</p>
        `,
        questions: [
          {
            text: "What does the equation x + y = 5 represent?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A straight line" },
              { id: "b", text: "A circle" },
              { id: "c", text: "A parabola" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A linear equation in two variables is a straight line.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Math of Space: Surface Area and Volume",
        description: "Chapter 14 – Surface areas and volumes of solids.",
        htmlContent: `
          <h2>Math of Space: Surface Area and Volume</h2>
          <p>Calculate surface areas and volumes of cuboids, cylinders, cones, and spheres.</p>
        `,
        questions: [
          {
            text: "What is the volume of a cube with side 3 cm?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "9 cm³" },
              { id: "b", text: "27 cm³" },
              { id: "c", text: "6 cm³" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Volume of a cube = side³ = 3³ = 27 cm³.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // SCIENCE – Exploration (13 Chapters)
  // Source: NCERT Exploration 2026-27
  // ===========================================================
  {
    name: "Science",
    description: "Exploration – scientific method, cell, tissues, motion, forces, atoms, sound, life, and Earth.",
    chapters: [
      {
        title: "Exploration: Entering the World of Secondary Science",
        description: "Chapter 1 – The scientific method and inquiry.",
        htmlContent: `
          <h2>Exploration: Entering the World of Secondary Science</h2>
          <p>Learn how observation, hypothesis, experimentation, and reasoning form the scientific method.</p>
        `,
        questions: [
          {
            text: "What is the first step of the scientific method?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Observation" },
              { id: "b", text: "Conclusion" },
              { id: "c", text: "Theory" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Scientific inquiry begins with observation.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Cell: The Building Block of Life",
        description: "Chapter 2 – Cell structure and function.",
        htmlContent: `
          <h2>Cell: The Building Block of Life</h2>
          <p>Cells are the basic unit of life. Learn about prokaryotic and eukaryotic cells, and organelles.</p>
        `,
        questions: [
          {
            text: "Which organelle is known as the powerhouse of the cell?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Nucleus" },
              { id: "b", text: "Mitochondria" },
              { id: "c", text: "Ribosome" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Mitochondria produce energy for the cell.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Tissues in Action",
        description: "Chapter 3 – Plant and animal tissues.",
        htmlContent: `
          <h2>Tissues in Action</h2>
          <p>Tissues are groups of similar cells performing a specific function.</p>
        `,
        questions: [
          {
            text: "Which tissue helps in the movement of the body?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Muscular tissue" },
              { id: "b", text: "Nervous tissue" },
              { id: "c", text: "Epithelial tissue" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Muscular tissue is responsible for movement.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Describing Motion Around Us",
        description: "Chapter 4 – Motion and its description.",
        htmlContent: `
          <h2>Describing Motion Around Us</h2>
          <p>Learn about distance, displacement, speed, velocity, and acceleration.</p>
        `,
        questions: [
          {
            text: "What is the SI unit of speed?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "m/s" },
              { id: "b", text: "km/h" },
              { id: "c", text: "m/s²" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Speed is measured in metres per second.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Exploring Mixtures and their Separation",
        description: "Chapter 5 – Mixtures and separation techniques.",
        htmlContent: `
          <h2>Exploring Mixtures and their Separation</h2>
          <p>Mixtures can be separated using filtration, evaporation, distillation, etc.</p>
        `,
        questions: [
          {
            text: "Which method separates a solid from a liquid?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Filtration" },
              { id: "b", text: "Evaporation" },
              { id: "c", text: "Distillation" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Filtration separates insoluble solids from liquids.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "How Forces Affect Motion",
        description: "Chapter 6 – Forces and Newton’s laws.",
        htmlContent: `
          <h2>How Forces Affect Motion</h2>
          <p>Forces cause changes in motion. Learn about Newton’s three laws of motion.</p>
        `,
        questions: [
          {
            text: "What is Newton’s first law of motion also known as?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Law of inertia" },
              { id: "b", text: "Law of acceleration" },
              { id: "c", text: "Law of action-reaction" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Newton’s first law is the law of inertia.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Work, Energy, and Simple Machines",
        description: "Chapter 7 – Work, energy, and machines.",
        htmlContent: `
          <h2>Work, Energy, and Simple Machines</h2>
          <p>Work is done when a force moves an object. Energy is the capacity to do work.</p>
        `,
        questions: [
          {
            text: "What is the SI unit of work?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Joule" },
              { id: "b", text: "Newton" },
              { id: "c", text: "Watt" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Work is measured in joules.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Journey Inside the Atom",
        description: "Chapter 8 – Atomic structure.",
        htmlContent: `
          <h2>Journey Inside the Atom</h2>
          <p>Atoms consist of protons, neutrons, and electrons.</p>
        `,
        questions: [
          {
            text: "Which particle has a negative charge?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Proton" },
              { id: "b", text: "Neutron" },
              { id: "c", text: "Electron" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Electrons carry a negative charge.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Atomic Foundations of Matter",
        description: "Chapter 9 – Atoms and molecules.",
        htmlContent: `
          <h2>Atomic Foundations of Matter</h2>
          <p>Learn about chemical formulae, atomic mass, and the mole concept.</p>
        `,
        questions: [
          {
            text: "What is the chemical formula of water?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "H₂O" },
              { id: "b", text: "CO₂" },
              { id: "c", text: "O₂" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Water is H₂O.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Sound Waves: Characteristics and Applications",
        description: "Chapter 10 – Sound waves.",
        htmlContent: `
          <h2>Sound Waves: Characteristics and Applications</h2>
          <p>Sound is a mechanical wave; learn about frequency, amplitude, and speed.</p>
        `,
        questions: [
          {
            text: "What does frequency measure?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Number of vibrations per second" },
              { id: "b", text: "Loudness" },
              { id: "c", text: "Speed" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Frequency is the number of vibrations per second.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Reproduction: How Life Continues",
        description: "Chapter 11 – Reproduction in plants and animals.",
        htmlContent: `
          <h2>Reproduction: How Life Continues</h2>
          <p>Reproduction ensures the continuity of species. Learn about asexual and sexual reproduction.</p>
        `,
        questions: [
          {
            text: "Which type of reproduction involves two parents?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Sexual reproduction" },
              { id: "b", text: "Asexual reproduction" },
              { id: "c", text: "Binary fission" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Sexual reproduction requires two parents.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Patterns in Life: Diversity and Classification",
        description: "Chapter 12 – Classification of living organisms.",
        htmlContent: `
          <h2>Patterns in Life: Diversity and Classification</h2>
          <p>Living organisms are classified into groups based on similarities.</p>
        `,
        questions: [
          {
            text: "What is classification?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Grouping organisms based on similarities" },
              { id: "b", text: "Naming organisms randomly" },
              { id: "c", text: "Counting organisms" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Classification organises life forms.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Earth as a System: Energy, Matter, and Life",
        description: "Chapter 13 – Earth as an integrated system.",
        htmlContent: `
          <h2>Earth as a System: Energy, Matter, and Life</h2>
          <p>Earth is a system where energy, matter, and life interact.</p>
        `,
        questions: [
          {
            text: "What makes Earth a system?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Interactions of energy, matter, and life" },
              { id: "b", text: "Only water" },
              { id: "c", text: "Only rocks" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Earth’s components interact as a system.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // SOCIAL SCIENCE – Exploring Society: India and Beyond (Parts 1 & 2)
  // Combined chapter list (12 chapters)
  // ===========================================================
  {
    name: "Social Science",
    description: "Exploring Society – resources, history, governance, economy, architecture, and population.",
    chapters: [
      {
        title: "Natural Resources and Their Use",
        description: "Part 1, Chapter 1 – Resources and sustainability.",
        htmlContent: `
          <h2>Natural Resources and Their Use</h2>
          <p>Natural resources like minerals, water, and forests must be used sustainably.</p>
        `,
        questions: [
          {
            text: "Why should we conserve natural resources?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "They are limited" },
              { id: "b", text: "They are unlimited" },
              { id: "c", text: "They are useless" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Natural resources are finite.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Reshaping India’s Political Map",
        description: "Part 1, Chapter 2 – Political changes (11th–17th centuries).",
        htmlContent: `
          <h2>Reshaping India’s Political Map</h2>
          <p>India’s political boundaries changed due to various kingdoms and empires.</p>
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
            explanation: "The title refers to reshaping the political map.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Rise of the Marathas",
        description: "Part 1, Chapter 3 – Maratha empire.",
        htmlContent: `
          <h2>The Rise of the Marathas</h2>
          <p>The Marathas emerged as a powerful force under leaders like Shivaji.</p>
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
        description: "Part 1, Chapter 7 – Land, labour, capital, entrepreneurship.",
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
            explanation: "Land is a factor of production.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "India’s Long Road to Independence",
        description: "Part 2, Chapter 8 – Freedom struggle.",
        htmlContent: `
          <h2>India’s Long Road to Independence</h2>
          <p>The chapter traces India’s struggle for freedom from colonial rule.</p>
        `,
        questions: [
          {
            text: "What does the chapter discuss?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Freedom struggle" },
              { id: "b", text: "Ancient history" },
              { id: "c", text: "Geography" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title refers to the road to independence.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Journey Through Indian Architecture",
        description: "Part 2, Chapter 9 – Indian architecture.",
        htmlContent: `
          <h2>A Journey Through Indian Architecture</h2>
          <p>Explore the rich architectural heritage of India.</p>
        `,
        questions: [
          {
            text: "What does the chapter explore?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Architecture" },
              { id: "b", text: "Music" },
              { id: "c", text: "Dance" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title mentions architecture.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Role of the Judiciary in Our Society",
        description: "Part 2, Chapter 10 – Judiciary and justice.",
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
        title: "Citizenship: Rights and Duties",
        description: "Part 2, Chapter 11 – Rights and responsibilities.",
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
        description: "Part 2, Chapter 12 – Population change.",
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
    ],
  },

  // ===========================================================
  // SANSKRIT – Sharada (11 Lessons, selected 8)
  // Source: NCERT Sharada 2026-27
  // ===========================================================
  {
    name: "Sanskrit",
    description: "Sharada – hymns, ethics, prose, and grammar.",
    chapters: [
      {
        title: "सत्यं शिवं सुन्दरं संस्कृतम्",
        description: "Lesson 1 – A hymn to Sanskrit.",
        htmlContent: `
          <h2>सत्यं शिवं सुन्दरं संस्कृतम्</h2>
          <p>A hymn praising the Sanskrit language as truth, auspiciousness, and beauty.</p>
        `,
        questions: [
          {
            text: "What does the hymn praise?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Sanskrit" },
              { id: "b", text: "Hindi" },
              { id: "c", text: "English" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title praises Sanskrit.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "आत्मवत्सर्वभूतेषु यः पश्यति सः पण्डितः",
        description: "Lesson 3 – The wise see all beings as themselves.",
        htmlContent: `
          <h2>आत्मवत्सर्वभूतेषु यः पश्यति सः पण्डितः</h2>
          <p>This lesson teaches equality and compassion towards all beings.</p>
        `,
        questions: [
          {
            text: "Who is considered wise?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "One who sees all as oneself" },
              { id: "b", text: "One who has wealth" },
              { id: "c", text: "One who is strong" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title defines a wise person.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "एषा सा कृतकबुद्धिः मानवबुद्धेः सहकरी",
        description: "Lesson 5 – Artificial intelligence helping human intelligence.",
        htmlContent: `
          <h2>एषा सा कृतकबुद्धिः मानवबुद्धेः सहकरी</h2>
          <p>This lesson discusses artificial intelligence as a helper to human intelligence.</p>
        `,
        questions: [
          {
            text: "What does the lesson discuss?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Artificial intelligence" },
              { id: "b", text: "Nature" },
              { id: "c", text: "History" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title mentions कृतकबुद्धिः (artificial intelligence).",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "मनःपूतं समाचरेत्",
        description: "Lesson 6 – Act with a pure mind.",
        htmlContent: `
          <h2>मनःपूतं समाचरेत्</h2>
          <p>This lesson emphasises purity of thought and action.</p>
        `,
        questions: [
          {
            text: "What does the lesson emphasise?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Purity of mind" },
              { id: "b", text: "Wealth" },
              { id: "c", text: "Power" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "मनःपूतम् means purity of mind.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "अन्नाद् आनन्दं प्रति",
        description: "Lesson 8 – From food to bliss.",
        htmlContent: `
          <h2>अन्नाद् आनन्दं प्रति</h2>
          <p>This lesson explores the journey from food to happiness.</p>
        `,
        questions: [
          {
            text: "What does the lesson discuss?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Food and bliss" },
              { id: "b", text: "War" },
              { id: "c", text: "Trade" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "अन्नात् means from food; आनन्दम् means bliss.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "कृतं प्रतिकृतं भूयादेष धर्मः सनातनः",
        description: "Lesson 9 – The eternal dharma of reciprocation.",
        htmlContent: `
          <h2>कृतं प्रतिकृतं भूयादेष धर्मः सनातनः</h2>
          <p>This lesson discusses the principle of reciprocation as eternal dharma.</p>
        `,
        questions: [
          {
            text: "What principle is discussed?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Reciprocation" },
              { id: "b", text: "Non-violence" },
              { id: "c", text: "Renunciation" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "कृतं प्रतिकृतम् means returning a favour.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "णमो अरिहंताणम्",
        description: "Lesson 10 – A Prakrit prayer.",
        htmlContent: `
          <h2>णमो अरिहंताणम्</h2>
          <p>A Prakrit prayer from the Jain tradition.</p>
        `,
        questions: [
          {
            text: "Which tradition does the prayer belong to?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Jain" },
              { id: "b", text: "Buddhist" },
              { id: "c", text: "Hindu" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "णमो अरिहंताणम् is a Jain prayer.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "वर्णोच्चारण-शिक्षा",
        description: "Pronunciation lesson (Grammar).",
        htmlContent: `
          <h2>वर्णोच्चारण-शिक्षा</h2>
          <p>A lesson on correct pronunciation of Sanskrit letters.</p>
        `,
        questions: [
          {
            text: "What does the lesson teach?",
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
async function seedClass9() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB for Class 9 seed.");

  const { org, teacher } = await getApexContext();

  // Upsert Class 9 (never deletes anything)
  const clsDoc = await ClassModel.findOneAndUpdate(
    { organizationId: org._id, slug: "class-9" },
    {
      organizationId: org._id,
      name: "Class 9",
      slug: "class-9",
      description:
        "Secondary stage – English (Kaveri), Hindi (Ganga), Mathematics (Ganita Manjari), Science (Exploration), Social Science (Exploring Society), Sanskrit (Sharada), and GK.",
      status: ENTITY_STATUS.ACTIVE,
      order: 9,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );
  console.log(`✅ Class 9 upserted: ${clsDoc._id}`);

  // Enroll the primary demo student in Class 9 (if the student exists)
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
  for (const subSpec of CLASS9_CURRICULUM) {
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
        order: CLASS9_CURRICULUM.indexOf(subSpec) + 1,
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
            title: `Class 9 ${subSpec.name} — ${chSpec.title} Quiz`,
          },
          {
            organizationId: org._id,
            title: `Class 9 ${subSpec.name} — ${chSpec.title} Quiz`,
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
      title: "Class 9 General Knowledge — Starter Test",
    },
    {
      organizationId: org._id,
      title: "Class 9 General Knowledge — Starter Test",
      description: "Basic GK questions for Class 9.",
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

  console.log("✅ Class 9 seeding complete (upsert‑only).");
  console.log("   No existing data was deleted.");
  await mongoose.disconnect();
}

seedClass9().catch((err) => {
  console.error("Class 9 seed failed:", err);
  process.exit(1);
});