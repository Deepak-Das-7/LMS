// seed/class3_seed.ts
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
// 2. Curriculum spec for Class 3
// -------------------------------------------------------------
interface Class3SubjectSpec {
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

const CLASS3_CURRICULUM: Class3SubjectSpec[] = [
  // ===========================================================
  // ENGLISH – Santoor (Units 1–3 covered; selected chapters)
  // Sources: Extramarks Class 3 syllabus 2026-27, EduStud syllabus
  // ===========================================================
  {
    name: "English",
    description: "Santoor – reading, writing, and grammar through stories and poems.",
    chapters: [
      {
        title: "Colours",
        description: "Unit 1 – Fun with Friends. Poem about colours around us.",
        htmlContent: `
          <h2>Colours</h2>
          <p>This poem describes the many colours we see in nature and around us.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Key Words</span>
            <p>Red, yellow, green, blue, colourful, rainbow.</p>
          </div>
          <p><strong>Activity:</strong> Name three things that are red and three that are green.</p>
        `,
        questions: [
          {
            text: "Which colour is the sky on a clear day?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Green" },
              { id: "b", text: "Blue" },
              { id: "c", text: "Red" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The sky appears blue on a clear day.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Badal and Moti",
        description: "Unit 1 – Fun with Friends. Story of a boy and his dog.",
        htmlContent: `
          <h2>Badal and Moti</h2>
          <p>Badal and his dog Moti are best friends. They play together and take care of each other.</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">Moral</span>
            <p>True friendship means caring and sharing.</p>
          </div>
          <p><strong>New words:</strong> friend, care, play, together.</p>
        `,
        questions: [
          {
            text: "Who is Badal’s best friend?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Moti" },
              { id: "b", text: "Ravi" },
              { id: "c", text: "Sita" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Moti is Badal’s dog and best friend.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Best Friends",
        description: "Unit 1 – Fun with Friends. Story about friendship.",
        htmlContent: `
          <h2>Best Friends</h2>
          <p>Two children become best friends. They help each other in school and at play.</p>
          <p><strong>New words:</strong> best, friend, help, share.</p>
        `,
        questions: [
          {
            text: "What do best friends do?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Help each other" },
              { id: "b", text: "Fight always" },
              { id: "c", text: "Never talk" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Best friends help and care for each other.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Out in the Garden",
        description: "Unit 2 – Toys and Games. Poem about a garden.",
        htmlContent: `
          <h2>Out in the Garden</h2>
          <p>The poem describes flowers, butterflies, and birds in a garden.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Key Lines</span>
            <p>Out in the garden,<br/>What do I see?<br/>Pretty flowers,<br/>And a busy bee.</p>
          </div>
        `,
        questions: [
          {
            text: "What do we see in the garden according to the poem?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Flowers and bees" },
              { id: "b", text: "Cars and buses" },
              { id: "c", text: "Books and pens" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem mentions flowers and a busy bee.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Talking Toys",
        description: "Unit 2 – Toys and Games. Story about toys that talk.",
        htmlContent: `
          <h2>Talking Toys</h2>
          <p>In this story, toys come alive and talk to each other.</p>
          <p><strong>New words:</strong> toys, talk, play, fun.</p>
        `,
        questions: [
          {
            text: "What do the toys do in the story?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "They talk" },
              { id: "b", text: "They sleep" },
              { id: "c", text: "They run away" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The toys talk in the story.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Paper Boats",
        description: "Unit 2 – Toys and Games. Story about making paper boats.",
        htmlContent: `
          <h2>Paper Boats</h2>
          <p>Children make paper boats and sail them in water.</p>
          <p><strong>New words:</strong> paper, boat, sail, water.</p>
          <div class="note-box note-box-amber">
            <span class="note-box-title">Activity</span>
            <p>Make a paper boat and float it in a bowl of water.</p>
          </div>
        `,
        questions: [
          {
            text: "What do children make with paper?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Aeroplanes" },
              { id: "b", text: "Boats" },
              { id: "c", text: "Cars" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "They make paper boats.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Big Laddoo",
        description: "Unit 3 – Good Food. Story about a big sweet.",
        htmlContent: `
          <h2>The Big Laddoo</h2>
          <p>A big laddoo is shared among friends and family.</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">Moral</span>
            <p>Sharing makes food taste better.</p>
          </div>
          <p><strong>New words:</strong> laddoo, sweet, share, big.</p>
        `,
        questions: [
          {
            text: "What is a laddoo?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A sweet" },
              { id: "b", text: "A vegetable" },
              { id: "c", text: "A fruit" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A laddoo is a sweet dish.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Thank God",
        description: "Unit 3 – Good Food. Poem about gratitude for food.",
        htmlContent: `
          <h2>Thank God</h2>
          <p>The poem teaches us to be thankful for the food we eat.</p>
          <p><strong>New words:</strong> thank, food, God, grateful.</p>
        `,
        questions: [
          {
            text: "What should we do before eating?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Say thank you" },
              { id: "b", text: "Throw food" },
              { id: "c", text: "Run away" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "We should be grateful and say thank you.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Madhu’s Wish",
        description: "Unit 3 – Good Food. Story about a girl’s wish.",
        htmlContent: `
          <h2>Madhu’s Wish</h2>
          <p>Madhu wishes for something special. The story teaches us about contentment.</p>
        `,
        questions: [
          {
            text: "What is the story about?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Madhu’s wish" },
              { id: "b", text: "Madhu’s pet" },
              { id: "c", text: "Madhu’s school" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The title is ‘Madhu’s Wish’.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // MATHEMATICS – Maths Mela (14 chapters)
  // Source: MTG NCERT Buddy, Extramarks 2026-27
  // ===========================================================
  {
    name: "Mathematics",
    description: "Maths Mela – numbers up to 999, shapes, measurement, money, and data.",
    chapters: [
      {
        title: "What’s in a Name?",
        description: "Numbers, counting, and patterns.",
        htmlContent: `
          <h2>What’s in a Name?</h2>
          <p>Numbers help us count and name things.</p>
          <ul>
            <li>Counting forward: 1, 2, 3, 4…</li>
            <li>Counting backward: 10, 9, 8…</li>
          </ul>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Activity</span>
            <p>Count the letters in your name. How many letters are there?</p>
          </div>
        `,
        questions: [
          {
            text: "What comes after 7?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "6" },
              { id: "b", text: "8" },
              { id: "c", text: "9" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "8 comes after 7.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Toy Joy",
        description: "Shapes and spatial understanding.",
        htmlContent: `
          <h2>Toy Joy</h2>
          <p>Toys come in many shapes: round, square, triangular.</p>
          <ul>
            <li><strong>Circle</strong> – a ball.</li>
            <li><strong>Square</strong> – a block.</li>
            <li><strong>Triangle</strong> – a musical triangle.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which shape is a ball?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Square" },
              { id: "b", text: "Circle" },
              { id: "c", text: "Triangle" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A ball is round like a circle.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Double Century",
        description: "Numbers up to 200 – place value.",
        htmlContent: `
          <h2>Double Century</h2>
          <p>Numbers from 100 to 200 have hundreds, tens, and ones.</p>
          <p><strong>Example:</strong> 153 = 1 hundred + 5 tens + 3 ones.</p>
          <table>
            <tr><th>Hundreds</th><th>Tens</th><th>Ones</th><th>Number</th></tr>
            <tr><td>1</td><td>2</td><td>5</td><td>125</td></tr>
          </table>
        `,
        questions: [
          {
            text: "What is 1 hundred + 4 tens + 6 ones?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "146" },
              { id: "b", text: "164" },
              { id: "c", text: "1046" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "100 + 40 + 6 = 146.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Vacation with My Nani Maa",
        description: "Addition and subtraction up to 200.",
        htmlContent: `
          <h2>Vacation with My Nani Maa</h2>
          <p>Add and subtract numbers while packing for a trip.</p>
          <p><strong>Example:</strong> 125 + 45 = 170.</p>
          <p><strong>Example:</strong> 170 – 45 = 125.</p>
        `,
        questions: [
          {
            text: "What is 135 + 25?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "150" },
              { id: "b", text: "160" },
              { id: "c", text: "170" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "135 + 25 = 160.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Fun with Shapes",
        description: "2D and 3D shapes and their properties.",
        htmlContent: `
          <h2>Fun with Shapes</h2>
          <p>We learn about shapes around us.</p>
          <ul>
            <li><strong>2D shapes</strong> – circle, square, triangle, rectangle.</li>
            <li><strong>3D shapes</strong> – cube, cuboid, cylinder, sphere, cone.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which of these is a 3D shape?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Circle" },
              { id: "b", text: "Square" },
              { id: "c", text: "Cube" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A cube is a three-dimensional shape.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "House of Hundreds – I",
        description: "Numbers up to 999 – hundreds, tens, ones.",
        htmlContent: `
          <h2>House of Hundreds – I</h2>
          <p>Numbers beyond 200 are formed with hundreds, tens, and ones.</p>
          <p><strong>Example:</strong> 345 = 3 hundreds + 4 tens + 5 ones.</p>
        `,
        questions: [
          {
            text: "What is 4 hundreds + 2 tens + 7 ones?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "427" },
              { id: "b", text: "472" },
              { id: "c", text: "247" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "400 + 20 + 7 = 427.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Raksha Bandhan",
        description: "Multiplication as repeated addition.",
        htmlContent: `
          <h2>Raksha Bandhan</h2>
          <p>Multiplication helps us add equal groups quickly.</p>
          <p>If one rakhi costs ₹5, then 3 rakhis cost 5 + 5 + 5 = 15, or 5 × 3 = 15.</p>
        `,
        questions: [
          {
            text: "What is 4 × 3?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "7" },
              { id: "b", text: "12" },
              { id: "c", text: "15" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "4 × 3 = 12.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Fair Share",
        description: "Division as equal sharing.",
        htmlContent: `
          <h2>Fair Share</h2>
          <p>Division means sharing equally.</p>
          <p><strong>Example:</strong> 12 sweets shared among 4 children = 12 ÷ 4 = 3 each.</p>
        `,
        questions: [
          {
            text: "If 15 apples are shared equally among 3 children, how many does each get?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "3" },
              { id: "b", text: "5" },
              { id: "c", text: "6" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "15 ÷ 3 = 5.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "House of Hundreds – II",
        description: "Comparing and ordering numbers up to 999.",
        htmlContent: `
          <h2>House of Hundreds – II</h2>
          <p>We compare numbers using greater than (&gt;), less than (&lt;), and equal to (=).</p>
          <p><strong>Example:</strong> 456 &gt; 398.</p>
        `,
        questions: [
          {
            text: "Which is greater: 521 or 512?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "521" },
              { id: "b", text: "512" },
              { id: "c", text: "Both are equal" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "521 is greater than 512.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Fun at Class Party!",
        description: "Measurement of length and weight.",
        htmlContent: `
          <h2>Fun at Class Party!</h2>
          <p>We measure things using standard units:</p>
          <ul>
            <li><strong>Length</strong> – centimetres (cm), metres (m).</li>
            <li><strong>Weight</strong> – grams (g), kilograms (kg).</li>
          </ul>
        `,
        questions: [
          {
            text: "What unit is used to measure the length of a pencil?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Kilograms" },
              { id: "b", text: "Centimetres" },
              { id: "c", text: "Litres" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Centimetres measure length.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Filling and Lifting",
        description: "Measurement of capacity.",
        htmlContent: `
          <h2>Filling and Lifting</h2>
          <p>Capacity is measured in millilitres (ml) and litres (l).</p>
          <p><strong>Example:</strong> A water bottle holds 1 litre. A spoon holds about 5 ml.</p>
        `,
        questions: [
          {
            text: "Which unit measures the capacity of a bucket?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Centimetres" },
              { id: "b", text: "Kilograms" },
              { id: "c", text: "Litres" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Litres measure capacity.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Give and Take",
        description: "Money – coins, notes, and simple transactions.",
        htmlContent: `
          <h2>Give and Take</h2>
          <p>We use money to buy and sell.</p>
          <ul>
            <li>Coins: ₹1, ₹2, ₹5, ₹10.</li>
            <li>Notes: ₹10, ₹20, ₹50, ₹100.</li>
          </ul>
          <div class="note-box note-box-amber">
            <span class="note-box-title">Example</span>
            <p>If a toy costs ₹35 and you pay ₹50, you get ₹15 back.</p>
          </div>
        `,
        questions: [
          {
            text: "How much change will you get if you pay ₹100 for a ₹70 item?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "₹20" },
              { id: "b", text: "₹30" },
              { id: "c", text: "₹40" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "₹100 – ₹70 = ₹30.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Time Goes On",
        description: "Telling time – hours, days, weeks, months.",
        htmlContent: `
          <h2>Time Goes On</h2>
          <p>We measure time using clocks and calendars.</p>
          <ul>
            <li>1 day = 24 hours</li>
            <li>1 week = 7 days</li>
            <li>1 year = 12 months</li>
          </ul>
        `,
        questions: [
          {
            text: "How many days are there in a week?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "5" },
              { id: "b", text: "6" },
              { id: "c", text: "7" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A week has 7 days.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Surajkund Fair",
        description: "Data handling – pictographs and simple graphs.",
        htmlContent: `
          <h2>The Surajkund Fair</h2>
          <p>We collect information and show it using pictures and tables.</p>
          <table>
            <tr><th>Toy</th><th>Count</th></tr>
            <tr><td>Ball</td><td>6</td></tr>
            <tr><td>Doll</td><td>4</td></tr>
            <tr><td>Kite</td><td>5</td></tr>
          </table>
          <p>Which toy is the most? The ball (6).</p>
        `,
        questions: [
          {
            text: "If a table shows 5 dolls and 3 balls, which is more?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Dolls" },
              { id: "b", text: "Balls" },
              { id: "c", text: "Both are equal" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "5 dolls are more than 3 balls.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // HINDI – Veena (Selected chapters from Units 1–3)
  // Source: Infinity Learn Hindi syllabus 2026-27
  // ===========================================================
  {
    name: "Hindi",
    description: "Veena – poems, stories, letters, and basic Hindi grammar.",
    chapters: [
      {
        title: "सीखो",
        description: "Unit 1 – Hamara Paryavaran. Poem about learning.",
        htmlContent: `
          <h2>सीखो</h2>
          <p>यह कविता सीखने के महत्व के बारे में है। हमें हर दिन कुछ नया सीखना चाहिए।</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">शब्दार्थ</span>
            <p>सीखो – learn, नया – new, ज्ञान – knowledge.</p>
          </div>
        `,
        questions: [
          {
            text: "हमें क्या सीखना चाहिए?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "हर दिन कुछ नया" },
              { id: "b", text: "कुछ नहीं" },
              { id: "c", text: "सिर्फ खेलना" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "कविता हमें हर दिन कुछ नया सीखने की प्रेरणा देती है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "चींटी",
        description: "Unit 1 – Hamara Paryavaran. Poem about an ant.",
        htmlContent: `
          <h2>चींटी</h2>
          <p>चींटी छोटी होती है पर बहुत मेहनती होती है। वह दाना ढोकर अपना घर बनाती है।</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">शिक्षा</span>
            <p>मेहनत से ही सफलता मिलती है।</p>
          </div>
        `,
        questions: [
          {
            text: "चींटी कैसी होती है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "आलसी" },
              { id: "b", text: "मेहनती" },
              { id: "c", text: "डरपोक" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "चींटी बहुत मेहनती होती है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "कितने पैर?",
        description: "Unit 1 – Hamara Paryavaran. Dialogue about animals and their legs.",
        htmlContent: `
          <h2>कितने पैर?</h2>
          <p>यह पाठ जानवरों के पैरों की संख्या के बारे में बताता है।</p>
          <ul>
            <li>मनुष्य के दो पैर होते हैं।</li>
            <li>कुत्ते के चार पैर होते हैं।</li>
            <li>मकड़ी के आठ पैर होते हैं।</li>
          </ul>
        `,
        questions: [
          {
            text: "मकड़ी के कितने पैर होते हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "चार" },
              { id: "b", text: "छह" },
              { id: "c", text: "आठ" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "मकड़ी के आठ पैर होते हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "बया हमारी चिड़िया रानी!",
        description: "Unit 1 – Hamara Paryavaran. Poem about a bird.",
        htmlContent: `
          <h2>बया हमारी चिड़िया रानी!</h2>
          <p>बया एक पक्षी है जो सुंदर घोंसला बनाती है।</p>
        `,
        questions: [
          {
            text: "बया कैसा घोंसला बनाती है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "सुंदर" },
              { id: "b", text: "गंदा" },
              { id: "c", text: "बड़ा" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "बया सुंदर घोंसला बनाती है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "आम का पेड़",
        description: "Unit 1 – Hamara Paryavaran. Story about a mango tree.",
        htmlContent: `
          <h2>आम का पेड़</h2>
          <p>आम का पेड़ हमें मीठे फल देता है। पेड़ हमारे मित्र होते हैं।</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">शिक्षा</span>
            <p>हमें पेड़ों की रक्षा करनी चाहिए।</p>
          </div>
        `,
        questions: [
          {
            text: "आम का पेड़ हमें क्या देता है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "फूल" },
              { id: "b", text: "मीठे फल" },
              { id: "c", text: "सब्जियाँ" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "आम का पेड़ मीठे फल देता है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "बीरबल की खिचड़ी",
        description: "Unit 2 – Hamare Mitra. Folk tale about Birbal.",
        htmlContent: `
          <h2>बीरबल की खिचड़ी</h2>
          <p>बीरबल अपनी बुद्धिमानी से हर समस्या का हल निकालते हैं।</p>
          <div class="note-box note-box-amber">
            <span class="note-box-title">शिक्षा</span>
            <p>बुद्धि से बड़ी से बड़ी समस्या हल हो सकती है।</p>
          </div>
        `,
        questions: [
          {
            text: "बीरबल कैसे हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "बुद्धिमान" },
              { id: "b", text: "आलसी" },
              { id: "c", text: "डरपोक" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "बीरबल बहुत बुद्धिमान हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "मित्र को पत्र",
        description: "Unit 2 – Hamare Mitra. Letter writing.",
        htmlContent: `
          <h2>मित्र को पत्र</h2>
          <p>यह पाठ हमें मित्र को पत्र लिखना सिखाता है।</p>
          <p><strong>पत्र का प्रारूप:</strong> तिथि, संबोधन, विषय, मुख्य भाग, समापन।</p>
        `,
        questions: [
          {
            text: "पत्र में सबसे पहले क्या लिखते हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "तिथि" },
              { id: "b", text: "समापन" },
              { id: "c", text: "विषय" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "पत्र में सबसे पहले तिथि लिखी जाती है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "चतुर गीदड़",
        description: "Unit 2 – Hamare Mitra. Story of a clever jackal.",
        htmlContent: `
          <h2>चतुर गीदड़</h2>
          <p>गीदड़ अपनी चतुराई से मुसीबत से बच निकलता है।</p>
        `,
        questions: [
          {
            text: "गीदड़ कैसा था?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "चतुर" },
              { id: "b", text: "मूर्ख" },
              { id: "c", text: "कमजोर" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "गीदड़ चतुर था।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "प्रकृति पर्व – फूलदेई",
        description: "Unit 2 – Hamare Mitra. Festival of flowers.",
        htmlContent: `
          <h2>प्रकृति पर्व – फूलदेई</h2>
          <p>फूलदेई एक त्योहार है जो बच्चे फूलों से मनाते हैं।</p>
        `,
        questions: [
          {
            text: "फूलदेई किस चीज़ का त्योहार है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "फूलों का" },
              { id: "b", text: "पानी का" },
              { id: "c", text: "मिठाई का" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "फूलदेई फूलों का त्योहार है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "रस्साकशी",
        description: "Unit 3 – Aao Khelen. Story about tug of war.",
        htmlContent: `
          <h2>रस्साकशी</h2>
          <p>रस्साकशी में दो टीमें रस्सी खींचती हैं। मिलकर खेलने से आनंद आता है।</p>
        `,
        questions: [
          {
            text: "रस्साकशी में क्या खींचा जाता है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "रस्सी" },
              { id: "b", text: "गेंद" },
              { id: "c", text: "पतंग" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "रस्साकशी में रस्सी खींची जाती है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "एक जादुई पिटारा",
        description: "Unit 3 – Aao Khelen. Poem about a magical box.",
        htmlContent: `
          <h2>एक जादुई पिटारा</h2>
          <p>एक जादुई पिटारे से अनेक चीज़ें निकलती हैं।</p>
        `,
        questions: [
          {
            text: "पिटारे से क्या निकलता है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "अनेक चीज़ें" },
              { id: "b", text: "कुछ नहीं" },
              { id: "c", text: "सिर्फ किताबें" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "जादुई पिटारे से अनेक चीज़ें निकलती हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // EVS – Our Wondrous World (12 chapters)
  // Source: Oswaal NCERT Class 3 EVS chapter list
  // ===========================================================
  {
    name: "EVS",
    description: "Our Wondrous World – family, nature, health, and the environment.",
    chapters: [
      {
        title: "Family and Friends",
        description: "Relationships within the family and with friends.",
        htmlContent: `
          <h2>Family and Friends</h2>
          <p>Our family and friends are important to us.</p>
          <ul>
            <li>Family members take care of each other.</li>
            <li>Friends play and share with us.</li>
          </ul>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Activity</span>
            <p>Make a family tree showing your grandparents, parents, and siblings.</p>
          </div>
        `,
        questions: [
          {
            text: "Who takes care of us at home?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Family members" },
              { id: "b", text: "Strangers" },
              { id: "c", text: "Shopkeepers" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Family members take care of each other.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Going to the Mela",
        description: "Experiences at a fair.",
        htmlContent: `
          <h2>Going to the Mela</h2>
          <p>A mela is a fair with rides, food, and games.</p>
          <p><strong>New words:</strong> mela, ride, stall, crowd.</p>
        `,
        questions: [
          {
            text: "What do we see at a mela?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Rides and stalls" },
              { id: "b", text: "Only books" },
              { id: "c", text: "Only animals" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A mela has rides, stalls, and games.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Celebrating Festivals",
        description: "Different festivals we celebrate.",
        htmlContent: `
          <h2>Celebrating Festivals</h2>
          <p>We celebrate many festivals like Diwali, Holi, Eid, and Christmas.</p>
          <p>Festivals bring joy and bring people together.</p>
        `,
        questions: [
          {
            text: "Which festival is called the festival of lights?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Holi" },
              { id: "b", text: "Diwali" },
              { id: "c", text: "Eid" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Diwali is the festival of lights.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Getting to Know Plants",
        description: "Parts of a plant and their functions.",
        htmlContent: `
          <h2>Getting to Know Plants</h2>
          <p>Plants have roots, stems, leaves, flowers, and fruits.</p>
          <ul>
            <li><strong>Roots</strong> absorb water.</li>
            <li><strong>Leaves</strong> make food.</li>
            <li><strong>Flowers</strong> produce fruits and seeds.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which part of the plant absorbs water?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Leaves" },
              { id: "b", text: "Roots" },
              { id: "c", text: "Flowers" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Roots absorb water from the soil.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Plants and Animals Live Together",
        description: "Interdependence in nature.",
        htmlContent: `
          <h2>Plants and Animals Live Together</h2>
          <p>Plants and animals depend on each other.</p>
          <ul>
            <li>Animals breathe in oxygen given by plants.</li>
            <li>Plants get carbon dioxide from animals.</li>
          </ul>
        `,
        questions: [
          {
            text: "What do animals get from plants?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Oxygen" },
              { id: "b", text: "Carbon dioxide" },
              { id: "c", text: "Soil" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Animals breathe in oxygen released by plants.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Living in Harmony",
        description: "Respecting all living beings.",
        htmlContent: `
          <h2>Living in Harmony</h2>
          <p>We should live peacefully with people, animals, and plants.</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">Value</span>
            <p>Kindness and respect for all living things.</p>
          </div>
        `,
        questions: [
          {
            text: "How should we treat animals?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "With kindness" },
              { id: "b", text: "With fear" },
              { id: "c", text: "By hurting them" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "We should be kind to all living beings.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Water – A Precious Gift",
        description: "Importance of water and saving it.",
        htmlContent: `
          <h2>Water – A Precious Gift</h2>
          <p>Water is essential for life. We must not waste it.</p>
          <ul>
            <li>Turn off taps when not in use.</li>
            <li>Collect rainwater.</li>
          </ul>
        `,
        questions: [
          {
            text: "Why should we save water?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Because it is precious" },
              { id: "b", text: "Because it is useless" },
              { id: "c", text: "Because it is dirty" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Water is a precious resource that must be saved.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Food We Eat",
        description: "Different types of food and healthy eating.",
        htmlContent: `
          <h2>Food We Eat</h2>
          <p>We eat different kinds of food for energy and health.</p>
          <ul>
            <li>Fruits and vegetables.</li>
            <li>Cereals like rice and wheat.</li>
            <li>Milk and eggs.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which food gives us energy?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Cereals" },
              { id: "b", text: "Only water" },
              { id: "c", text: "Only sweets" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Cereals like rice and wheat give energy.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Staying Healthy and Happy",
        description: "Good habits for health.",
        htmlContent: `
          <h2>Staying Healthy and Happy</h2>
          <p>Good habits keep us healthy:</p>
          <ul>
            <li>Brush your teeth twice a day.</li>
            <li>Wash hands before eating.</li>
            <li>Exercise and play.</li>
          </ul>
        `,
        questions: [
          {
            text: "When should we wash our hands?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Before eating" },
              { id: "b", text: "Only after playing" },
              { id: "c", text: "Once a week" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "We must wash our hands before eating.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "This World of Things",
        description: "Materials and their properties.",
        htmlContent: `
          <h2>This World of Things</h2>
          <p>Things are made of different materials: wood, metal, plastic, glass.</p>
          <p><strong>Example:</strong> A table is made of wood; a spoon can be made of metal.</p>
        `,
        questions: [
          {
            text: "Which material is a table usually made of?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Wood" },
              { id: "b", text: "Water" },
              { id: "c", text: "Cloth" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Tables are commonly made of wood.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Making Things",
        description: "How things are made – crafts and skills.",
        htmlContent: `
          <h2>Making Things</h2>
          <p>People make things using their skills: potters make pots, carpenters make furniture.</p>
        `,
        questions: [
          {
            text: "Who makes pots?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Potter" },
              { id: "b", text: "Carpenter" },
              { id: "c", text: "Tailor" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A potter makes pots.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Taking Charge of Waste",
        description: "Waste segregation and keeping the environment clean.",
        htmlContent: `
          <h2>Taking Charge of Waste</h2>
          <p>We should segregate waste into dry and wet bins.</p>
          <ul>
            <li><strong>Wet waste</strong> – vegetable peels, food scraps.</li>
            <li><strong>Dry waste</strong> – paper, plastic, glass.</li>
          </ul>
        `,
        questions: [
          {
            text: "Where should vegetable peels be thrown?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Dry waste bin" },
              { id: "b", text: "Wet waste bin" },
              { id: "c", text: "On the road" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Vegetable peels are wet waste.",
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
async function seedClass3() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB for Class 3 seed.");

  const { org, teacher } = await getApexContext();

  // Upsert Class 3 (never deletes anything)
  const clsDoc = await ClassModel.findOneAndUpdate(
    { organizationId: org._id, slug: "class-3" },
    {
      organizationId: org._id,
      name: "Class 3",
      slug: "class-3",
      description:
        "Preparatory stage – English (Santoor), Mathematics (Maths Mela), Hindi (Veena), EVS (Our Wondrous World), and GK.",
      status: ENTITY_STATUS.ACTIVE,
      order: 3,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );
  console.log(`✅ Class 3 upserted: ${clsDoc._id}`);

  // Enroll the primary demo student in Class 3 (if the student exists)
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
  for (const subSpec of CLASS3_CURRICULUM) {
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
        order: CLASS3_CURRICULUM.indexOf(subSpec) + 1,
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
            title: `Class 3 ${subSpec.name} — ${chSpec.title} Quiz`,
          },
          {
            organizationId: org._id,
            title: `Class 3 ${subSpec.name} — ${chSpec.title} Quiz`,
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
      text: "What is the capital of India?",
      options: [
        { id: "a", text: "Mumbai" },
        { id: "b", text: "New Delhi" },
        { id: "c", text: "Kolkata" },
      ],
      correctAnswers: ["b"],
      explanation: "New Delhi is the capital of India.",
    },
    {
      text: "Which is the national bird of India?",
      options: [
        { id: "a", text: "Peacock" },
        { id: "b", text: "Parrot" },
        { id: "c", text: "Eagle" },
      ],
      correctAnswers: ["a"],
      explanation: "The peacock is the national bird of India.",
    },
    {
      text: "How many colours are there in a rainbow?",
      options: [
        { id: "a", text: "Five" },
        { id: "b", text: "Seven" },
        { id: "c", text: "Ten" },
      ],
      correctAnswers: ["b"],
      explanation: "A rainbow has seven colours.",
    },
    {
      text: "Which planet is known as the Red Planet?",
      options: [
        { id: "a", text: "Earth" },
        { id: "b", text: "Mars" },
        { id: "c", text: "Jupiter" },
      ],
      correctAnswers: ["b"],
      explanation: "Mars is called the Red Planet.",
    },
    {
      text: "What do we call a person who treats sick people?",
      options: [
        { id: "a", text: "Teacher" },
        { id: "b", text: "Doctor" },
        { id: "c", text: "Engineer" },
      ],
      correctAnswers: ["b"],
      explanation: "A doctor treats sick people.",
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
      title: "Class 3 General Knowledge — Starter Test",
    },
    {
      organizationId: org._id,
      title: "Class 3 General Knowledge — Starter Test",
      description: "Basic GK questions for Class 3.",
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

  console.log("✅ Class 3 seeding complete (upsert‑only).");
  console.log("   No existing data was deleted.");
  await mongoose.disconnect();
}

seedClass3().catch((err) => {
  console.error("Class 3 seed failed:", err);
  process.exit(1);
});