// seed/class7_seed.ts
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
// 2. Curriculum spec for Class 7
// -------------------------------------------------------------
interface Class7SubjectSpec {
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

const CLASS7_CURRICULUM: Class7SubjectSpec[] = [
  // ===========================================================
  // ENGLISH – Poorvi (5 Units, 15 Chapters)
  // Source: PW Class 7 English Poorvi notes
  // ===========================================================
  {
    name: "English",
    description: "Poorvi – fables, humour, discoveries, adventure, and bravery.",
    chapters: [
      {
        title: "The Day the River Spoke",
        description: "Unit 1 – Learning Together. A story about a talking river.",
        htmlContent: `
          <h2>The Day the River Spoke</h2>
          <p>This story imagines a river that speaks, teaching lessons about nature and responsibility.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Theme</span>
            <p>Respect for nature and listening to its voice.</p>
          </div>
        `,
        questions: [
          {
            text: "What does the river do in the story?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "It speaks" },
              { id: "b", text: "It dries up" },
              { id: "c", text: "It floods" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title says the river spoke.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Try Again",
        description: "Unit 1 – Learning Together. A poem about perseverance.",
        htmlContent: `
          <h2>Try Again</h2>
          <p>A motivational poem that encourages never giving up after failure.</p>
        `,
        questions: [
          {
            text: "What is the central message of 'Try Again'?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Never give up" },
              { id: "b", text: "Give up easily" },
              { id: "c", text: "Avoid trying" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem motivates perseverance.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Three Days to See",
        description: "Unit 2 – Wit and Humour. An excerpt from Helen Keller’s essay.",
        htmlContent: `
          <h2>Three Days to See</h2>
          <p>Helen Keller imagines what she would do if she could see for three days.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Value</span>
            <p>Gratitude for our senses and appreciation of life.</p>
          </div>
        `,
        questions: [
          {
            text: "Who wrote 'Three Days to See'?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Helen Keller" },
              { id: "b", text: "Rabindranath Tagore" },
              { id: "c", text: "Ruskin Bond" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The essay is by Helen Keller.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Animals, Birds, and Dr. Dolittle",
        description: "Unit 2 – Wit and Humour. A humorous excerpt about talking to animals.",
        htmlContent: `
          <h2>Animals, Birds, and Dr. Dolittle</h2>
          <p>Dr. Dolittle can talk to animals, leading to funny situations.</p>
        `,
        questions: [
          {
            text: "What special ability does Dr. Dolittle have?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Talking to animals" },
              { id: "b", text: "Flying" },
              { id: "c", text: "Invisibility" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "He can communicate with animals.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Funny Man",
        description: "Unit 2 – Wit and Humour. A humorous story about a funny man.",
        htmlContent: `
          <h2>A Funny Man</h2>
          <p>A light-hearted story about a man who makes everyone laugh.</p>
        `,
        questions: [
          {
            text: "What is the story about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A funny man" },
              { id: "b", text: "A sad man" },
              { id: "c", text: "A brave man" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'A Funny Man'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Say the Right Thing",
        description: "Unit 3 – Dreams and Discoveries. About communication and empathy.",
        htmlContent: `
          <h2>Say the Right Thing</h2>
          <p>This chapter teaches the importance of using kind and appropriate words.</p>
        `,
        questions: [
          {
            text: "What does the chapter teach?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Using kind words" },
              { id: "b", text: "Using harsh words" },
              { id: "c", text: "Staying silent" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The chapter emphasises saying the right thing.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "My Brother’s Great Invention",
        description: "Unit 3 – Dreams and Discoveries. A story about a creative invention.",
        htmlContent: `
          <h2>My Brother’s Great Invention</h2>
          <p>A story about a brother who creates an interesting invention.</p>
        `,
        questions: [
          {
            text: "What is the story about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "An invention" },
              { id: "b", text: "A journey" },
              { id: "c", text: "A festival" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title mentions an invention.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Paper Boats",
        description: "Unit 3 – Dreams and Discoveries. A poem about paper boats.",
        htmlContent: `
          <h2>Paper Boats</h2>
          <p>A poem describing the joy of floating paper boats.</p>
        `,
        questions: [
          {
            text: "What does the poem describe?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Paper boats" },
              { id: "b", text: "Aeroplanes" },
              { id: "c", text: "Cars" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'Paper Boats'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "North, South, East, West",
        description: "Unit 4 – Travel and Adventure. A poem about directions.",
        htmlContent: `
          <h2>North, South, East, West</h2>
          <p>A poem that introduces the four cardinal directions.</p>
        `,
        questions: [
          {
            text: "Which direction is NOT mentioned in the title?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "North" },
              { id: "b", text: "South" },
              { id: "c", text: "Up" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title lists North, South, East, West.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Tunnel",
        description: "Unit 4 – Travel and Adventure. A story about a tunnel adventure.",
        htmlContent: `
          <h2>The Tunnel</h2>
          <p>A story involving a tunnel that leads to an adventure.</p>
        `,
        questions: [
          {
            text: "What is the story about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A tunnel adventure" },
              { id: "b", text: "A mountain climb" },
              { id: "c", text: "A sea voyage" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'The Tunnel'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Travel",
        description: "Unit 4 – Travel and Adventure. A poem about the joy of travel.",
        htmlContent: `
          <h2>Travel</h2>
          <p>A poem celebrating the experiences and freedom of travelling.</p>
        `,
        questions: [
          {
            text: "What does the poem celebrate?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Travel" },
              { id: "b", text: "Staying home" },
              { id: "c", text: "Sleeping" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'Travel'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Conquering the Summit",
        description: "Unit 5 – Bravehearts. A story about mountaineering and determination.",
        htmlContent: `
          <h2>Conquering the Summit</h2>
          <p>A story about the challenges and triumph of climbing a mountain.</p>
        `,
        questions: [
          {
            text: "What is the story about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Climbing a mountain" },
              { id: "b", text: "Swimming" },
              { id: "c", text: "Cycling" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title mentions a summit.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Homage to Our Brave Soldiers",
        description: "Unit 5 – Bravehearts. A tribute to soldiers.",
        htmlContent: `
          <h2>A Homage to Our Brave Soldiers</h2>
          <p>A chapter paying respect to the courage and sacrifice of soldiers.</p>
        `,
        questions: [
          {
            text: "Who is honoured in this chapter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Soldiers" },
              { id: "b", text: "Farmers" },
              { id: "c", text: "Teachers" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title mentions brave soldiers.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "My Dear Soldiers",
        description: "Unit 5 – Bravehearts. A poem about soldiers.",
        htmlContent: `
          <h2>My Dear Soldiers</h2>
          <p>A poem expressing gratitude and admiration for soldiers.</p>
        `,
        questions: [
          {
            text: "What does the poem express?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Gratitude to soldiers" },
              { id: "b", text: "Fear of soldiers" },
              { id: "c", text: "Anger at soldiers" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem thanks soldiers.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Rani Abbakka",
        description: "Unit 5 – Bravehearts. The story of a brave queen.",
        htmlContent: `
          <h2>Rani Abbakka</h2>
          <p>The story of Rani Abbakka, a fearless queen who fought invaders.</p>
        `,
        questions: [
          {
            text: "Who is the chapter about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Rani Abbakka" },
              { id: "b", text: "Rani Lakshmi Bai" },
              { id: "c", text: "Kittur Chennamma" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is 'Rani Abbakka'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // HINDI – Malhar (10 Chapters)
  // Source: NCERT Malhar book chapter list
  // ===========================================================
  {
    name: "Hindi",
    description: "Malhar – stories, poems, and grammar.",
    chapters: [
      {
        title: "माँ कह एक कहानी",
        description: "Chapter 1 – A story told by mother.",
        htmlContent: `
          <h2>माँ कह एक कहानी</h2>
          <p>यह पाठ माँ द्वारा सुनाई गई कहानी पर आधारित है।</p>
        `,
        questions: [
          {
            text: "कहानी कौन सुना रही है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "माँ" },
              { id: "b", text: "पिता" },
              { id: "c", text: "दादी" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक में माँ का उल्लेख है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "तीन बुद्धिमान",
        description: "Chapter 2 – Story of three wise people.",
        htmlContent: `
          <h2>तीन बुद्धिमान</h2>
          <p>यह कहानी तीन बुद्धिमान व्यक्तियों की है।</p>
        `,
        questions: [
          {
            text: "कहानी में कितने बुद्धिमान हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "दो" },
              { id: "b", text: "तीन" },
              { id: "c", text: "चार" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'तीन बुद्धिमान' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "फूल और काँटा",
        description: "Chapter 3 – Poem about a flower and a thorn.",
        htmlContent: `
          <h2>फूल और काँटा</h2>
          <p>यह कविता फूल और काँटे के बीच के संबंध को दर्शाती है।</p>
        `,
        questions: [
          {
            text: "कविता में किन दो चीज़ों का उल्लेख है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "फूल और काँटा" },
              { id: "b", text: "पेड़ और पत्ता" },
              { id: "c", text: "नदी और पहाड़" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'फूल और काँटा' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "पानी रे पानी",
        description: "Chapter 4 – Essay about water.",
        htmlContent: `
          <h2>पानी रे पानी</h2>
          <p>यह निबंध पानी के महत्व और संरक्षण पर केंद्रित है।</p>
        `,
        questions: [
          {
            text: "पाठ का विषय क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "पानी" },
              { id: "b", text: "हवा" },
              { id: "c", text: "मिट्टी" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'पानी रे पानी' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "नहीं होना बीमार",
        description: "Chapter 5 – Story about staying healthy.",
        htmlContent: `
          <h2>नहीं होना बीमार</h2>
          <p>यह कहानी स्वास्थ्य और बीमारी से बचाव पर आधारित है।</p>
        `,
        questions: [
          {
            text: "पाठ किसके बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "स्वास्थ्य" },
              { id: "b", text: "धन" },
              { id: "c", text: "शिक्षा" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'नहीं होना बीमार' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "गिरिधर कविराय की कंडलिया",
        description: "Chapter 6 – Couplets of Giridhar Kaviray.",
        htmlContent: `
          <h2>गिरिधर कविराय की कंडलिया</h2>
          <p>यह पाठ गिरिधर कविराय की कंडलियों पर आधारित है।</p>
        `,
        questions: [
          {
            text: "कंडलिया किसकी हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "गिरिधर कविराय" },
              { id: "b", text: "सूरदास" },
              { id: "c", text: "तुलसीदास" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक में गिरिधर कविराय का नाम है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "वर्षा-बहार",
        description: "Chapter 7 – Poem about the beauty of rain.",
        htmlContent: `
          <h2>वर्षा-बहार</h2>
          <p>यह कविता वर्षा ऋतु के सौंदर्य का वर्णन करती है।</p>
        `,
        questions: [
          {
            text: "कविता किस ऋतु के बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "वर्षा" },
              { id: "b", text: "ग्रीष्म" },
              { id: "c", text: "शीत" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'वर्षा-बहार' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "बिरजू महाराज के साक्षात्कार",
        description: "Chapter 8 – Interview with Birju Maharaj.",
        htmlContent: `
          <h2>बिरजू महाराज के साक्षात्कार</h2>
          <p>यह पाठ कथक नृत्य के प्रसिद्ध कलाकार बिरजू महाराज के साक्षात्कार पर आधारित है।</p>
        `,
        questions: [
          {
            text: "बिरजू महाराज किस कला से जुड़े हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "कथक नृत्य" },
              { id: "b", text: "गायन" },
              { id: "c", text: "चित्रकला" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "बिरजू महाराज कथक नर्तक हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "चिड़िया",
        description: "Chapter 9 – Poem about a bird.",
        htmlContent: `
          <h2>चिड़िया</h2>
          <p>यह कविता एक चिड़िया के बारे में है।</p>
        `,
        questions: [
          {
            text: "कविता किसके बारे में है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "चिड़िया" },
              { id: "b", text: "तोता" },
              { id: "c", text: "कबूतर" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शीर्षक 'चिड़िया' है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "मीरा के पद",
        description: "Chapter 10 – Devotional verses of Meera.",
        htmlContent: `
          <h2>मीरा के पद</h2>
          <p>यह पाठ मीराबाई के भक्ति पदों पर आधारित है।</p>
        `,
        questions: [
          {
            text: "मीरा किसकी भक्त थीं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "कृष्ण" },
              { id: "b", text: "राम" },
              { id: "c", text: "शिव" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "मीरा कृष्ण की भक्त थीं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // MATHEMATICS – Ganita Prakash (15 Chapters)
  // Source: Google Play Class 7 Maths NCERT Solution list
  // ===========================================================
  {
    name: "Mathematics",
    description: "Ganita Prakash – large numbers, expressions, fractions, integers, geometry, and constructions.",
    chapters: [
      {
        title: "Large Numbers Around Us",
        description: "Reading, writing, and comparing large numbers.",
        htmlContent: `
          <h2>Large Numbers Around Us</h2>
          <p>Numbers can be very large. We use place value to read and write them.</p>
          <p><strong>Example:</strong> 7,45,23,891 is read as “seven crore forty-five lakh twenty-three thousand eight hundred ninety-one”.</p>
        `,
        questions: [
          {
            text: "What is the place value of 5 in 7,45,23,891?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "5" },
              { id: "b", text: "5,00,000" },
              { id: "c", text: "50,00,000" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "5 is in the lakhs place, so its value is 5,00,000.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Arithmetic Expressions",
        description: "BODMAS and order of operations.",
        htmlContent: `
          <h2>Arithmetic Expressions</h2>
          <p>We use BODMAS to evaluate expressions: Brackets, Orders, Division, Multiplication, Addition, Subtraction.</p>
        `,
        questions: [
          {
            text: "What is the value of 2 + 3 × 4?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "20" },
              { id: "b", text: "14" },
              { id: "c", text: "24" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Multiplication first: 3 × 4 = 12, then 2 + 12 = 14.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Peek Beyond the Point",
        description: "Introduction to decimals and place value.",
        htmlContent: `
          <h2>A Peek Beyond the Point</h2>
          <p>Decimals represent fractions with denominators 10, 100, etc.</p>
          <p><strong>Example:</strong> 0.5 = 5/10; 0.25 = 25/100.</p>
        `,
        questions: [
          {
            text: "What is 0.5 as a fraction?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "1/2" },
              { id: "b", text: "1/4" },
              { id: "c", text: "3/4" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "0.5 equals 5/10, which simplifies to 1/2.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Expressions Using Letter-Numbers",
        description: "Introduction to algebra and variables.",
        htmlContent: `
          <h2>Expressions Using Letter-Numbers</h2>
          <p>Letters represent unknown numbers. For example, x + 5 means a number plus 5.</p>
        `,
        questions: [
          {
            text: "What does 'x + 3' represent?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A number plus 3" },
              { id: "b", text: "A number times 3" },
              { id: "c", text: "A number minus 3" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "x is a variable; x + 3 means add 3 to it.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Parallel and Intersecting Lines",
        description: "Types of lines and angles formed.",
        htmlContent: `
          <h2>Parallel and Intersecting Lines</h2>
          <p>Parallel lines never meet; intersecting lines cross at a point.</p>
        `,
        questions: [
          {
            text: "What are lines that never meet called?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Parallel lines" },
              { id: "b", text: "Intersecting lines" },
              { id: "c", text: "Curved lines" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Parallel lines never intersect.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Number Play",
        description: "Divisibility rules and number games.",
        htmlContent: `
          <h2>Number Play</h2>
          <p>Divisibility rules help us check if a number is divisible by another without actual division.</p>
          <p><strong>Example:</strong> A number is divisible by 3 if the sum of its digits is divisible by 3.</p>
        `,
        questions: [
          {
            text: "Is 123 divisible by 3?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Yes" },
              { id: "b", text: "No" },
              { id: "c", text: "Cannot say" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "1+2+3=6, which is divisible by 3.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Tale of Three Intersecting Lines",
        description: "Triangles and their properties.",
        htmlContent: `
          <h2>A Tale of Three Intersecting Lines</h2>
          <p>Three intersecting lines form a triangle. We study triangle properties.</p>
        `,
        questions: [
          {
            text: "How many sides does a triangle have?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "2" },
              { id: "b", text: "3" },
              { id: "c", text: "4" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A triangle has three sides.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Working with Fractions",
        description: "Operations on fractions.",
        htmlContent: `
          <h2>Working with Fractions</h2>
          <p>We add, subtract, multiply, and divide fractions.</p>
          <p><strong>Example:</strong> 1/2 + 1/4 = 2/4 + 1/4 = 3/4.</p>
        `,
        questions: [
          {
            text: "What is 1/2 + 1/4?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "2/6" },
              { id: "b", text: "3/4" },
              { id: "c", text: "1/6" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "1/2 = 2/4, so 2/4 + 1/4 = 3/4.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Geometric Twins",
        description: "Congruence of triangles.",
        htmlContent: `
          <h2>Geometric Twins</h2>
          <p>Two triangles are congruent if they have the same shape and size.</p>
        `,
        questions: [
          {
            text: "What does congruent mean?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Same shape and size" },
              { id: "b", text: "Same shape, different size" },
              { id: "c", text: "Different shape" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Congruent figures are identical in shape and size.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Operations with Integers",
        description: "Addition, subtraction, multiplication, and division of integers.",
        htmlContent: `
          <h2>Operations with Integers</h2>
          <p>Integers include positive and negative numbers. Rules for operations apply.</p>
        `,
        questions: [
          {
            text: "What is (-3) + 5?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "-2" },
              { id: "b", text: "2" },
              { id: "c", text: "8" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "-3 + 5 = 2.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Finding Common Ground",
        description: "LCM and HCF.",
        htmlContent: `
          <h2>Finding Common Ground</h2>
          <p>LCM is the least common multiple; HCF is the highest common factor.</p>
        `,
        questions: [
          {
            text: "What is the LCM of 4 and 6?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "12" },
              { id: "b", text: "24" },
              { id: "c", text: "6" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Multiples of 4: 4,8,12; multiples of 6: 6,12; LCM=12.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Another Peek Beyond the Point",
        description: "More on decimals and their operations.",
        htmlContent: `
          <h2>Another Peek Beyond the Point</h2>
          <p>We perform operations with decimals, such as addition and subtraction.</p>
        `,
        questions: [
          {
            text: "What is 0.25 + 0.5?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "0.75" },
              { id: "b", text: "0.30" },
              { id: "c", text: "0.55" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "0.25 + 0.50 = 0.75.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Connecting the Dots",
        description: "Data handling and graphs.",
        htmlContent: `
          <h2>Connecting the Dots</h2>
          <p>We represent data using pictographs, bar graphs, and line graphs.</p>
        `,
        questions: [
          {
            text: "What is a bar graph used for?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Showing data with bars" },
              { id: "b", text: "Showing data with circles" },
              { id: "c", text: "Showing data with lines only" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Bar graphs use bars to represent data.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Constructions and Tilings",
        description: "Geometric constructions and tessellations.",
        htmlContent: `
          <h2>Constructions and Tilings</h2>
          <p>We construct shapes using a compass and ruler, and explore tiling patterns.</p>
        `,
        questions: [
          {
            text: "What is a tiling?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A pattern of shapes that covers a surface without gaps" },
              { id: "b", text: "A type of triangle" },
              { id: "c", text: "A measurement tool" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Tiling (tessellation) covers a plane with shapes.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Finding the Unknown",
        description: "Solving simple equations.",
        htmlContent: `
          <h2>Finding the Unknown</h2>
          <p>We solve equations to find the value of an unknown variable.</p>
          <p><strong>Example:</strong> x + 5 = 12, so x = 7.</p>
        `,
        questions: [
          {
            text: "Solve: x + 5 = 12. What is x?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "5" },
              { id: "b", text: "7" },
              { id: "c", text: "17" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "x = 12 - 5 = 7.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // SCIENCE – Curiosity (12 Chapters)
  // Source: Zenodo Curiosity contents
  // ===========================================================
  {
    name: "Science",
    description: "Curiosity – science, substances, electricity, metals, life processes, and astronomy.",
    chapters: [
      {
        title: "The Ever-Evolving World of Science",
        description: "Introduction to science and its evolving nature.",
        htmlContent: `
          <h2>The Ever-Evolving World of Science</h2>
          <p>Science is always changing as we discover new things.</p>
        `,
        questions: [
          {
            text: "What is science?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A way of understanding the world" },
              { id: "b", text: "A fixed set of facts" },
              { id: "c", text: "Only experiments" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Science is a dynamic process of understanding.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Exploring Substances: Acidic, Basic, and Neutral",
        description: "Acids, bases, and indicators.",
        htmlContent: `
          <h2>Exploring Substances: Acidic, Basic, and Neutral</h2>
          <p>Substances can be acidic (lemon), basic (soap), or neutral (water).</p>
        `,
        questions: [
          {
            text: "What is lemon juice?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Acidic" },
              { id: "b", text: "Basic" },
              { id: "c", text: "Neutral" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Lemon juice contains citric acid.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Electricity: Circuits and their Components",
        description: "Simple circuits, conductors, and insulators.",
        htmlContent: `
          <h2>Electricity: Circuits and their Components</h2>
          <p>A circuit is a path for electricity. Conductors allow electricity to pass; insulators do not.</p>
        `,
        questions: [
          {
            text: "Which of these is a conductor?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Copper" },
              { id: "b", text: "Rubber" },
              { id: "c", text: "Wood" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Copper is a metal and conducts electricity.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The World of Metals and Non-metals",
        description: "Properties of metals and non-metals.",
        htmlContent: `
          <h2>The World of Metals and Non-metals</h2>
          <p>Metals are shiny, malleable, and good conductors; non-metals are not.</p>
        `,
        questions: [
          {
            text: "Which is a property of metals?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Malleability" },
              { id: "b", text: "Brittleness" },
              { id: "c", text: "Poor conductivity" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Metals can be hammered into sheets (malleable).",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Changes Around Us: Physical and Chemical",
        description: "Physical vs. chemical changes.",
        htmlContent: `
          <h2>Changes Around Us: Physical and Chemical</h2>
          <p>Physical changes do not form new substances; chemical changes do.</p>
        `,
        questions: [
          {
            text: "Is burning paper a physical or chemical change?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Physical" },
              { id: "b", text: "Chemical" },
              { id: "c", text: "Both" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Burning forms new substances (ash, smoke).",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Adolescence: A Stage of Growth and Change",
        description: "Puberty and adolescence.",
        htmlContent: `
          <h2>Adolescence: A Stage of Growth and Change</h2>
          <p>Adolescence is the transition from childhood to adulthood.</p>
        `,
        questions: [
          {
            text: "What is adolescence?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A stage of growth" },
              { id: "b", text: "A disease" },
              { id: "c", text: "An emotion" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Adolescence is a developmental stage.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Heat Transfer in Nature",
        description: "Conduction, convection, and radiation.",
        htmlContent: `
          <h2>Heat Transfer in Nature</h2>
          <p>Heat transfers by conduction (solids), convection (fluids), and radiation (no medium).</p>
        `,
        questions: [
          {
            text: "How does heat from the sun reach Earth?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Conduction" },
              { id: "b", text: "Convection" },
              { id: "c", text: "Radiation" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Heat travels through space by radiation.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Measurement of Time and Motion",
        description: "Units of time and types of motion.",
        htmlContent: `
          <h2>Measurement of Time and Motion</h2>
          <p>We measure time in seconds, minutes, hours. Motion can be linear, circular, etc.</p>
        `,
        questions: [
          {
            text: "What is the SI unit of time?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Second" },
              { id: "b", text: "Minute" },
              { id: "c", text: "Hour" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The SI unit of time is the second.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Life Processes in Animals",
        description: "Nutrition, respiration, and circulation in animals.",
        htmlContent: `
          <h2>Life Processes in Animals</h2>
          <p>Animals perform life processes like digestion, respiration, and circulation.</p>
        `,
        questions: [
          {
            text: "Which process helps animals get oxygen?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Respiration" },
              { id: "b", text: "Digestion" },
              { id: "c", text: "Excretion" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Respiration is the process of taking in oxygen.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Life Processes in Plants",
        description: "Photosynthesis, respiration, and transport in plants.",
        htmlContent: `
          <h2>Life Processes in Plants</h2>
          <p>Plants make food through photosynthesis and transport water and nutrients.</p>
        `,
        questions: [
          {
            text: "What process do plants use to make food?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Photosynthesis" },
              { id: "b", text: "Respiration" },
              { id: "c", text: "Transpiration" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Photosynthesis uses sunlight to make food.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Light: Shadows and Reflections",
        description: "Properties of light, shadows, and reflection.",
        htmlContent: `
          <h2>Light: Shadows and Reflections</h2>
          <p>Light travels in straight lines, forms shadows, and reflects off surfaces.</p>
        `,
        questions: [
          {
            text: "What forms when light is blocked?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Shadow" },
              { id: "b", text: "Rainbow" },
              { id: "c", text: "Reflection" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A shadow is formed when light is blocked.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Earth, Moon, and the Sun",
        description: "Movements and phenomena of celestial bodies.",
        htmlContent: `
          <h2>Earth, Moon, and the Sun</h2>
          <p>The Earth rotates and revolves; the Moon orbits Earth; the Sun is our star.</p>
        `,
        questions: [
          {
            text: "What causes day and night?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Earth's rotation" },
              { id: "b", text: "Moon's orbit" },
              { id: "c", text: "Sun's movement" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Earth's rotation on its axis causes day and night.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // SOCIAL SCIENCE – Exploring Society: India and Beyond (13 Chapters)
  // Combined from Parts 1 & 2
  // ===========================================================
  {
    name: "Social Science",
    description: "Exploring Society – geography, history, civics, and economics.",
    chapters: [
      {
        title: "Geographical Diversity of India",
        description: "Physical divisions and diversity of India.",
        htmlContent: `
          <h2>Geographical Diversity of India</h2>
          <p>India has mountains, plains, plateaus, deserts, coasts, and islands.</p>
        `,
        questions: [
          {
            text: "Which of these is a physical division of India?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Himalayas" },
              { id: "b", text: "Sahara" },
              { id: "c", text: "Amazon" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The Himalayas are a major physical division.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Understanding the Weather",
        description: "Elements of weather and meteorology.",
        htmlContent: `
          <h2>Understanding the Weather</h2>
          <p>Weather is the day-to-day state of the atmosphere: temperature, humidity, rainfall, etc.</p>
        `,
        questions: [
          {
            text: "What is weather?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Day-to-day atmospheric conditions" },
              { id: "b", text: "Long-term climate" },
              { id: "c", text: "Only rainfall" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Weather refers to short-term atmospheric conditions.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Climates of India",
        description: "Monsoon and climatic regions.",
        htmlContent: `
          <h2>Climates of India</h2>
          <p>India has a monsoon climate with regional variations.</p>
        `,
        questions: [
          {
            text: "What is the main climate of India?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Monsoon" },
              { id: "b", text: "Desert" },
              { id: "c", text: "Polar" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "India is known for its monsoon climate.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "New Beginnings: Cities and States",
        description: "Harappan civilisation and early states.",
        htmlContent: `
          <h2>New Beginnings: Cities and States</h2>
          <p>Early cities like Harappa and Mohenjo-daro emerged in the Indus Valley.</p>
        `,
        questions: [
          {
            text: "Which was an early city of the Indus Valley?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Harappa" },
              { id: "b", text: "Delhi" },
              { id: "c", text: "Mumbai" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Harappa was a major Indus Valley city.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Rise of Empires",
        description: "Mauryan and Gupta empires.",
        htmlContent: `
          <h2>The Rise of Empires</h2>
          <p>The Mauryan and Gupta empires were powerful ancient Indian empires.</p>
        `,
        questions: [
          {
            text: "Which empire was founded by Chandragupta Maurya?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Mauryan Empire" },
              { id: "b", text: "Gupta Empire" },
              { id: "c", text: "Mughal Empire" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Chandragupta Maurya founded the Mauryan Empire.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Age of Reorganisation",
        description: "Medieval reorganisation and regional states.",
        htmlContent: `
          <h2>The Age of Reorganisation</h2>
          <p>After the Gupta era, India saw the rise of regional states and the Delhi Sultanate.</p>
        `,
        questions: [
          {
            text: "What period is known as the age of reorganisation?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Medieval period" },
              { id: "b", text: "Ancient period" },
              { id: "c", text: "Modern period" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The medieval period saw reorganisation of states.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Gupta Era: An Age of Tireless Creativity",
        description: "Achievements of the Gupta period.",
        htmlContent: `
          <h2>The Gupta Era: An Age of Tireless Creativity</h2>
          <p>The Gupta era was a golden age of art, science, and literature.</p>
        `,
        questions: [
          {
            text: "The Gupta era is known for:",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Creativity and achievements" },
              { id: "b", text: "Only wars" },
              { id: "c", text: "Decline of culture" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The Gupta period was a golden age.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "How the Land Becomes Sacred",
        description: "Sacred geography and pilgrimage.",
        htmlContent: `
          <h2>How the Land Becomes Sacred</h2>
          <p>Certain places become sacred due to religious and cultural significance.</p>
        `,
        questions: [
          {
            text: "What makes a place sacred?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Religious and cultural importance" },
              { id: "b", text: "Its size" },
              { id: "c", text: "Its population" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Sacredness comes from religious significance.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "From Rulers to the Ruled: Types of Government",
        description: "Monarchy, democracy, and other forms.",
        htmlContent: `
          <h2>From Rulers to the Ruled: Types of Government</h2>
          <p>Governments can be monarchies, democracies, etc.</p>
        `,
        questions: [
          {
            text: "In a democracy, who holds power?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "The people" },
              { id: "b", text: "A king" },
              { id: "c", text: "A dictator" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Democracy means rule by the people.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Constitution of India: An Introduction",
        description: "Basics of the Indian Constitution.",
        htmlContent: `
          <h2>The Constitution of India: An Introduction</h2>
          <p>The Constitution is the supreme law of India, laying down rights and duties.</p>
        `,
        questions: [
          {
            text: "What is the Constitution?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "The supreme law of the land" },
              { id: "b", text: "A storybook" },
              { id: "c", text: "A history book" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The Constitution is the fundamental law.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "From Barter to Money",
        description: "Evolution of money and trade.",
        htmlContent: `
          <h2>From Barter to Money</h2>
          <p>Trade evolved from barter to the use of money.</p>
        `,
        questions: [
          {
            text: "What is barter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Exchange of goods without money" },
              { id: "b", text: "Use of coins" },
              { id: "c", text: "Use of paper notes" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Barter is direct exchange of goods.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Understanding Markets",
        description: "Types of markets and their functions.",
        htmlContent: `
          <h2>Understanding Markets</h2>
          <p>Markets are places where buyers and sellers meet.</p>
        `,
        questions: [
          {
            text: "What is a market?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A place for buying and selling" },
              { id: "b", text: "A government office" },
              { id: "c", text: "A school" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Markets facilitate exchange.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Infrastructure: Engine of India’s Development",
        description: "Role of infrastructure in development.",
        htmlContent: `
          <h2>Infrastructure: Engine of India’s Development</h2>
          <p>Roads, railways, and communication are key infrastructure.</p>
        `,
        questions: [
          {
            text: "What is infrastructure?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Basic facilities like roads and power" },
              { id: "b", text: "Only buildings" },
              { id: "c", text: "Only technology" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Infrastructure includes basic facilities.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // SANSKRIT – Deepakam (12 Chapters + Grammar)
  // Source: EduRev Deepakam chapter list
  // ===========================================================
  {
    name: "Sanskrit",
    description: "Deepakam – verses, prose, grammar, and moral stories.",
    chapters: [
      {
        title: "वन्दे भारतमातरम्",
        description: "Chapter 1 – Patriotic poem.",
        htmlContent: `
          <h2>वन्दे भारतमातरम्</h2>
          <p>A patriotic Sanskrit poem praising India.</p>
        `,
        questions: [
          {
            text: "What is the chapter about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Patriotism" },
              { id: "b", text: "Friendship" },
              { id: "c", text: "Nature" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "वन्दे भारतमातरम् means 'I bow to Mother India'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "नित्यं पिबामः सुभाषितरसम्",
        description: "Chapter 2 – Subhashitas (wise sayings).",
        htmlContent: `
          <h2>नित्यं पिबामः सुभाषितरसम्</h2>
          <p>A collection of moral Sanskrit aphorisms.</p>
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
        title: "मित्राय नमः",
        description: "Chapter 3 – Story about friendship.",
        htmlContent: `
          <h2>मित्राय नमः</h2>
          <p>A prose narrative about the value of friendship.</p>
        `,
        questions: [
          {
            text: "What theme does the chapter explore?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Friendship" },
              { id: "b", text: "War" },
              { id: "c", text: "Wealth" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "मित्राय नमः means 'salutations to a friend'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "न लभ्यते चेत् आम्लं द्राक्षाफलम्",
        description: "Chapter 4 – The fox and the grapes.",
        htmlContent: `
          <h2>न लभ्यते चेत् आम्लं द्राक्षाफलम्</h2>
          <p>A Sanskrit version of the fox and the grapes fable.</p>
        `,
        questions: [
          {
            text: "What is the story about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A fox and grapes" },
              { id: "b", text: "A lion and mouse" },
              { id: "c", text: "A crow and pitcher" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title mentions grapes.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "सेवा हि परमो धर्मः",
        description: "Chapter 5 – Service is the highest duty.",
        htmlContent: `
          <h2>सेवा हि परमो धर्मः</h2>
          <p>This chapter teaches that service to others is the highest dharma.</p>
        `,
        questions: [
          {
            text: "What is the highest duty according to the chapter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Service" },
              { id: "b", text: "Wealth" },
              { id: "c", text: "Fame" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "सेवा (service) is the highest dharma.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "क्रीडाम वयं श्लोकान्त्याक्षरीम्",
        description: "Chapter 6 – A Sanskrit word game.",
        htmlContent: `
          <h2>क्रीडाम वयं श्लोकान्त्याक्षरीम्</h2>
          <p>An activity-based chapter on the game of Antyakshari using shlokas.</p>
        `,
        questions: [
          {
            text: "What game is played in this chapter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Antyakshari" },
              { id: "b", text: "Chess" },
              { id: "c", text: "Hide and seek" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "श्लोकान्त्याक्षरीम् refers to Antyakshari with shlokas.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "ईशावास्यम् इदं सर्वम्",
        description: "Chapter 7 – From the Ishavasyopanishad.",
        htmlContent: `
          <h2>ईशावास्यम् इदं सर्वम्</h2>
          <p>A philosophical verse from the Ishavasyopanishad.</p>
        `,
        questions: [
          {
            text: "What is the chapter based on?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Upanishadic philosophy" },
              { id: "b", text: "A story" },
              { id: "c", text: "Grammar" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "It is from the Ishavasyopanishad.",
            difficulty: DIFFICULTY_LEVELS.MEDIUM,
          },
        ],
      },
      {
        title: "हितं मनोहारि च दुर्लभं वचः",
        description: "Chapter 8 – On beneficial and pleasing speech.",
        htmlContent: `
          <h2>हितं मनोहारि च दुर्लभं वचः</h2>
          <p>This chapter discusses the rarity of speech that is both beneficial and pleasing.</p>
        `,
        questions: [
          {
            text: "What is rare according to the chapter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Speech that is both good and pleasant" },
              { id: "b", text: "Wealth" },
              { id: "c", text: "Friends" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title says such speech is rare.",
            difficulty: DIFFICULTY_LEVELS.MEDIUM,
          },
        ],
      },
      {
        title: "अन्नाद् भवन्ति भूतानि",
        description: "Chapter 9 – From the Bhagavad Gita.",
        htmlContent: `
          <h2>अन्नाद् भवन्ति भूतानि</h2>
          <p>This verse discusses the cycle of food, rain, sacrifice, and action.</p>
        `,
        questions: [
          {
            text: "What does the verse discuss?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "The cycle of food and life" },
              { id: "b", text: "War" },
              { id: "c", text: "Trade" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "अन्नाद् भवन्ति भूतानि means beings arise from food.",
            difficulty: DIFFICULTY_LEVELS.MEDIUM,
          },
        ],
      },
      {
        title: "दशमः कः ?",
        description: "Chapter 10 – The story of ten travellers.",
        htmlContent: `
          <h2>दशमः कः ?</h2>
          <p>A humorous story of ten travellers who forget to count themselves.</p>
        `,
        questions: [
          {
            text: "What is the story about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Ten travellers counting" },
              { id: "b", text: "A king’s court" },
              { id: "c", text: "A forest adventure" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "दशमः कः means 'Who is the tenth?'.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "द्वीपेषु रम्यः द्वीपोऽण्डमानः",
        description: "Chapter 11 – The Andaman Islands.",
        htmlContent: `
          <h2>द्वीपेषु रम्यः द्वीपोऽण्डमानः</h2>
          <p>A prose description of the beauty of the Andaman Islands.</p>
        `,
        questions: [
          {
            text: "Which islands are described?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Andaman Islands" },
              { id: "b", text: "Lakshadweep" },
              { id: "c", text: "Maldives" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "अण्डमानः refers to the Andaman Islands.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "वीराङ्गना पन्नाधाया",
        description: "Chapter 12 – The story of Panna Dhai.",
        htmlContent: `
          <h2>वीराङ्गना पन्नाधाया</h2>
          <p>The story of Panna Dhai, who sacrificed her son to save the prince.</p>
        `,
        questions: [
          {
            text: "Who is the chapter about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Panna Dhai" },
              { id: "b", text: "Rani Lakshmi Bai" },
              { id: "c", text: "Meera Bai" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "पन्नाधाया refers to Panna Dhai.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "वर्णमात्रा-परिचयः (Grammar)",
        description: "Grammar – Sanskrit alphabet and vowel markers.",
        htmlContent: `
          <h2>वर्णमात्रा-परिचयः</h2>
          <p>Introduction to the Sanskrit alphabet and matras (vowel markers).</p>
        `,
        questions: [
          {
            text: "What does this grammar section cover?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Alphabet and vowel markers" },
              { id: "b", text: "Verb conjugations" },
              { id: "c", text: "Noun declensions" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "वर्णमात्रा refers to letters and matras.",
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
async function seedClass7() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB for Class 7 seed.");

  const { org, teacher } = await getApexContext();

  // Upsert Class 7 (never deletes anything)
  const clsDoc = await ClassModel.findOneAndUpdate(
    { organizationId: org._id, slug: "class-7" },
    {
      organizationId: org._id,
      name: "Class 7",
      slug: "class-7",
      description:
        "Middle stage – English (Poorvi), Hindi (Malhar), Mathematics (Ganita Prakash), Science (Curiosity), Social Science (Exploring Society), Sanskrit (Deepakam), and GK.",
      status: ENTITY_STATUS.ACTIVE,
      order: 7,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );
  console.log(`✅ Class 7 upserted: ${clsDoc._id}`);

  // Enroll the primary demo student in Class 7 (if the student exists)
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
  for (const subSpec of CLASS7_CURRICULUM) {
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
        order: CLASS7_CURRICULUM.indexOf(subSpec) + 1,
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
            title: `Class 7 ${subSpec.name} — ${chSpec.title} Quiz`,
          },
          {
            organizationId: org._id,
            title: `Class 7 ${subSpec.name} — ${chSpec.title} Quiz`,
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
      title: "Class 7 General Knowledge — Starter Test",
    },
    {
      organizationId: org._id,
      title: "Class 7 General Knowledge — Starter Test",
      description: "Basic GK questions for Class 7.",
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

  console.log("✅ Class 7 seeding complete (upsert‑only).");
  console.log("   No existing data was deleted.");
  await mongoose.disconnect();
}

seedClass7().catch((err) => {
  console.error("Class 7 seed failed:", err);
  process.exit(1);
});