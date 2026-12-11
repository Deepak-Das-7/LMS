// seed/class4_seed.ts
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
// 2. Curriculum spec for Class 4
// -------------------------------------------------------------
interface Class4SubjectSpec {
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

const CLASS4_CURRICULUM: Class4SubjectSpec[] = [
  // ===========================================================
  // ENGLISH – Santoor (4 Units, 12 Chapters)
  // Sources: Infinity Learn Class 4 NCERT page, Extramarks syllabus
  // ===========================================================
  {
    name: "English",
    description: "Santoor – longer stories, poems, road safety, heritage, and traditional games.",
    chapters: [
      {
        title: "Together We Can",
        description: "Unit 1 – My Land. Story about teamwork.",
        htmlContent: `
          <h2>Together We Can</h2>
          <p>This story shows how working together helps us achieve more than working alone.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Key Theme</span>
            <p>Teamwork, cooperation, and helping one another.</p>
          </div>
          <p><strong>New words:</strong> together, team, help, achieve, success.</p>
        `,
        questions: [
          {
            text: "What is the main theme of 'Together We Can'?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Working alone" },
              { id: "b", text: "Teamwork and cooperation" },
              { id: "c", text: "Competition" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The chapter emphasises teamwork and cooperation.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Tinkling Bells",
        description: "Unit 1 – My Land. Poem about bells and honesty.",
        htmlContent: `
          <h2>The Tinkling Bells</h2>
          <p>This poem describes the sound of bells and teaches honesty and care for belongings.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Key Lines</span>
            <p>Tinkling bells, tinkling bells,<br/>What a lovely sound they make!</p>
          </div>
          <p><strong>New words:</strong> tinkling, bells, honesty, care, belongings.</p>
        `,
        questions: [
          {
            text: "What sound do the bells make?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Tinkling" },
              { id: "b", text: "Roaring" },
              { id: "c", text: "Buzzing" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem is about tinkling bells.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Be Smart, Be Safe",
        description: "Unit 1 – My Land. Road safety instructions.",
        htmlContent: `
          <h2>Be Smart, Be Safe</h2>
          <p>This chapter teaches road safety rules through a letter-style text.</p>
          <ul>
            <li>Always walk on the footpath.</li>
            <li>Look both ways before crossing the road.</li>
            <li>Use a zebra crossing.</li>
            <li>Never play on the road.</li>
          </ul>
          <div class="note-box note-box-amber">
            <span class="note-box-title">Remember</span>
            <p>Safety first – always be smart and safe on the road.</p>
          </div>
        `,
        questions: [
          {
            text: "Where should we cross the road?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Anywhere" },
              { id: "b", text: "At a zebra crossing" },
              { id: "c", text: "While running" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "We should use a zebra crossing to cross the road safely.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "One Thing at a Time",
        description: "Unit 2 – My Beautiful World. Focus and concentration.",
        htmlContent: `
          <h2>One Thing at a Time</h2>
          <p>This chapter teaches the importance of focusing on one task at a time.</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">Moral</span>
            <p>Doing one thing at a time helps us do it better.</p>
          </div>
          <p><strong>New words:</strong> focus, concentrate, task, finish, better.</p>
        `,
        questions: [
          {
            text: "Why should we do one thing at a time?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "To finish it better" },
              { id: "b", text: "To waste time" },
              { id: "c", text: "To get confused" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Focusing on one task helps us do it better.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Old Stag",
        description: "Unit 2 – My Beautiful World. Panchatantra wisdom.",
        htmlContent: `
          <h2>The Old Stag</h2>
          <p>A Panchatantra story about an old stag who uses wisdom to solve a problem.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Moral</span>
            <p>Wisdom comes with experience, and it is more powerful than strength.</p>
          </div>
          <p><strong>New words:</strong> stag, wisdom, experience, problem, solution.</p>
        `,
        questions: [
          {
            text: "What quality of the old stag is highlighted?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Strength" },
              { id: "b", text: "Wisdom" },
              { id: "c", text: "Speed" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The old stag uses wisdom to solve problems.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Braille",
        description: "Unit 2 – My Beautiful World. Inclusion and accessibility.",
        htmlContent: `
          <h2>Braille</h2>
          <p>Braille is a system of reading and writing used by visually impaired people.</p>
          <p>It uses raised dots that can be felt with fingers.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Activity</span>
            <p>Write your name in Braille using dots or bindis.</p>
          </div>
        `,
        questions: [
          {
            text: "What is Braille used for?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Reading and writing for visually impaired people" },
              { id: "b", text: "Drawing pictures" },
              { id: "c", text: "Playing music" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Braille helps visually impaired people read and write.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Fit Body, Fit Mind, Fit Nation",
        description: "Unit 3 – Fun with Games. Fitness and health.",
        htmlContent: `
          <h2>Fit Body, Fit Mind, Fit Nation</h2>
          <p>This chapter connects physical fitness with a healthy mind and a strong nation.</p>
          <ul>
            <li>Exercise daily.</li>
            <li>Play outdoor games.</li>
            <li>Eat healthy food.</li>
          </ul>
        `,
        questions: [
          {
            text: "What should we do to stay fit?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Exercise daily" },
              { id: "b", text: "Watch TV all day" },
              { id: "c", text: "Eat junk food" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Daily exercise keeps us fit.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Lagori Champions",
        description: "Unit 3 – Fun with Games. Traditional Indian game Lagori.",
        htmlContent: `
          <h2>The Lagori Champions</h2>
          <p>Lagori is a traditional Indian game played with a ball and seven stones.</p>
          <p>The story is about a team that becomes champions through practice and teamwork.</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">Value</span>
            <p>Practice and teamwork lead to success.</p>
          </div>
        `,
        questions: [
          {
            text: "How many stones are used in Lagori?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Five" },
              { id: "b", text: "Seven" },
              { id: "c", text: "Ten" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Lagori uses seven stones.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Hekko",
        description: "Unit 3 – Fun with Games. Regional games and culture.",
        htmlContent: `
          <h2>Hekko</h2>
          <p>This chapter introduces a regional game called Hekko, promoting physical activity and cultural awareness.</p>
          <p><strong>New words:</strong> regional, game, culture, play, activity.</p>
        `,
        questions: [
          {
            text: "What does the chapter 'Hekko' introduce?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A regional game" },
              { id: "b", text: "A food item" },
              { id: "c", text: "A festival" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Hekko is a regional game.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Swing",
        description: "Unit 4 – Up High. Poem about imagination and swings.",
        htmlContent: `
          <h2>The Swing</h2>
          <p>This poem describes the joy of swinging high and imagining what it would be like to touch the sky.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Key Lines</span>
            <p>Up in the air, I swing so high,<br/>I feel like I can touch the sky.</p>
          </div>
        `,
        questions: [
          {
            text: "What does the child imagine while swinging?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Touching the sky" },
              { id: "b", text: "Flying a kite" },
              { id: "c", text: "Swimming" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem says the child feels like touching the sky.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Journey to the Magical Mountains",
        description: "Unit 4 – Up High. Mountain travel and adventure.",
        htmlContent: `
          <h2>A Journey to the Magical Mountains</h2>
          <p>This chapter describes a journey to the mountains and the wonders of nature.</p>
          <p><strong>New words:</strong> journey, magical, mountains, adventure, nature.</p>
        `,
        questions: [
          {
            text: "Where does the journey take place?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "To the mountains" },
              { id: "b", text: "To the sea" },
              { id: "c", text: "To the desert" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The journey is to the magical mountains.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Maheshwar",
        description: "Unit 4 – Up High. Heritage and Ahilya Bai’s legacy.",
        htmlContent: `
          <h2>Maheshwar</h2>
          <p>Maheshwar is a town in Madhya Pradesh known for its heritage, fort, and the legacy of Ahilya Bai Holkar.</p>
          <div class="note-box note-box-amber">
            <span class="note-box-title">Heritage</span>
            <p>Ahilya Bai was a wise and just ruler who built temples and ghats.</p>
          </div>
        `,
        questions: [
          {
            text: "Who is remembered for her legacy in Maheshwar?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Ahilya Bai" },
              { id: "b", text: "Rani Lakshmi Bai" },
              { id: "c", text: "Kittur Chennamma" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Ahilya Bai Holkar’s legacy is associated with Maheshwar.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // MATHEMATICS – Maths Mela (14 Chapters)
  // Sources: Extramarks Class 4 Maths syllabus, MTG chapter list
  // ===========================================================
  {
    name: "Mathematics",
    description: "Maths Mela – shapes, numbers in thousands, fractions, measurement, symmetry, time, and data.",
    chapters: [
      {
        title: "Shapes Around Us",
        description: "Shapes and spatial understanding – corners, edges, faces.",
        htmlContent: `
          <h2>Shapes Around Us</h2>
          <p>We see many shapes in everyday objects.</p>
          <ul>
            <li><strong>Cube</strong> – 6 square faces (dice).</li>
            <li><strong>Cuboid</strong> – 6 rectangular faces (brick).</li>
            <li><strong>Cylinder</strong> – 2 circular faces, 1 curved surface (can).</li>
            <li><strong>Sphere</strong> – 1 curved surface (ball).</li>
            <li><strong>Cone</strong> – 1 circular face, 1 curved surface (ice-cream cone).</li>
          </ul>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Activity</span>
            <p>Find one object at home for each shape and count its faces.</p>
          </div>
        `,
        questions: [
          {
            text: "How many faces does a cube have?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "4" },
              { id: "b", text: "6" },
              { id: "c", text: "8" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A cube has 6 square faces.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Hide and Seek",
        description: "Position, direction, and spatial reasoning.",
        htmlContent: `
          <h2>Hide and Seek</h2>
          <p>We use position words to describe where things are:</p>
          <ul>
            <li><strong>Above</strong> / <strong>Below</strong></li>
            <li><strong>Left</strong> / <strong>Right</strong></li>
            <li><strong>Near</strong> / <strong>Far</strong></li>
            <li><strong>Inside</strong> / <strong>Outside</strong></li>
          </ul>
        `,
        questions: [
          {
            text: "If a ball is under the table, where is it?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Above" },
              { id: "b", text: "Below" },
              { id: "c", text: "Inside" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Under the table means below it.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Pattern Around Us",
        description: "Patterns and relationships.",
        htmlContent: `
          <h2>Pattern Around Us</h2>
          <p>Patterns repeat in a sequence. We can find patterns in shapes, colours, and numbers.</p>
          <p><strong>Example:</strong> 🔺 🔵 🔺 🔵 … The next shape is 🔺.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Activity</span>
            <p>Create your own pattern using two colours.</p>
          </div>
        `,
        questions: [
          {
            text: "What comes next? 🔴 🔵 🔴 🔵 ___",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "🔴" },
              { id: "b", text: "🔵" },
              { id: "c", text: "🟢" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The pattern alternates red and blue; next is red.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Thousands Around Us",
        description: "Numbers and place value up to thousands.",
        htmlContent: `
          <h2>Thousands Around Us</h2>
          <p>Numbers can be written in thousands, hundreds, tens, and ones.</p>
          <p><strong>Example:</strong> 2,345 = 2 thousands + 3 hundreds + 4 tens + 5 ones.</p>
          <table>
            <tr><th>Thousands</th><th>Hundreds</th><th>Tens</th><th>Ones</th><th>Number</th></tr>
            <tr><td>1</td><td>4</td><td>2</td><td>7</td><td>1,427</td></tr>
          </table>
        `,
        questions: [
          {
            text: "What is 3 thousands + 2 hundreds + 5 tens + 6 ones?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "3,256" },
              { id: "b", text: "3,526" },
              { id: "c", text: "3,265" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "3000 + 200 + 50 + 6 = 3,256.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Sharing and Measuring",
        description: "Fractions and measurement ideas.",
        htmlContent: `
          <h2>Sharing and Measuring</h2>
          <p>When we share equally, we use fractions.</p>
          <ul>
            <li><strong>Half</strong> (1/2) – one of two equal parts.</li>
            <li><strong>Quarter</strong> (1/4) – one of four equal parts.</li>
            <li><strong>Three-fourths</strong> (3/4) – three of four equal parts.</li>
          </ul>
          <div class="note-box note-box-amber">
            <span class="note-box-title">Example</span>
            <p>If a roti is cut into 4 equal parts, each part is 1/4 of the roti.</p>
          </div>
        `,
        questions: [
          {
            text: "What fraction is one part of a roti cut into four equal pieces?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "1/2" },
              { id: "b", text: "1/4" },
              { id: "c", text: "3/4" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "One out of four equal parts is 1/4.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Measuring Length",
        description: "Length and units – centimetres, metres, kilometres.",
        htmlContent: `
          <h2>Measuring Length</h2>
          <p>We measure length using different units:</p>
          <ul>
            <li><strong>Centimetre (cm)</strong> – small lengths (pencil).</li>
            <li><strong>Metre (m)</strong> – medium lengths (room).</li>
            <li><strong>Kilometre (km)</strong> – long distances (between cities).</li>
          </ul>
          <p><strong>Remember:</strong> 1 m = 100 cm; 1 km = 1000 m.</p>
        `,
        questions: [
          {
            text: "Which unit is used to measure the length of a pencil?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Kilometre" },
              { id: "b", text: "Metre" },
              { id: "c", text: "Centimetre" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Centimetres measure small lengths like a pencil.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Cleanest Village",
        description: "Numbers, operations, and real-life maths.",
        htmlContent: `
          <h2>The Cleanest Village</h2>
          <p>This chapter uses real-life situations like cleaning a village to practise addition, subtraction, and counting.</p>
          <p><strong>Example:</strong> If 250 people clean 1,200 metres of road, and 150 more join, how many people are cleaning? 250 + 150 = 400.</p>
        `,
        questions: [
          {
            text: "If 250 people are joined by 150 more, how many people are there in total?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "350" },
              { id: "b", text: "400" },
              { id: "c", text: "450" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "250 + 150 = 400.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Weigh it, Pour it",
        description: "Weight and capacity – grams, kilograms, millilitres, litres.",
        htmlContent: `
          <h2>Weigh it, Pour it</h2>
          <p>We measure weight and capacity in different units:</p>
          <ul>
            <li><strong>Weight:</strong> grams (g), kilograms (kg).</li>
            <li><strong>Capacity:</strong> millilitres (ml), litres (l).</li>
          </ul>
          <p><strong>Example:</strong> A bag of rice weighs 5 kg. A water bottle holds 1 litre.</p>
        `,
        questions: [
          {
            text: "Which unit measures the weight of a bag of rice?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Litres" },
              { id: "b", text: "Kilograms" },
              { id: "c", text: "Centimetres" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Kilograms measure weight.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Equal Groups",
        description: "Multiplication and division.",
        htmlContent: `
          <h2>Equal Groups</h2>
          <p>Multiplication is repeated addition of equal groups.</p>
          <p><strong>Example:</strong> 4 groups of 3 = 4 × 3 = 12.</p>
          <p>Division is sharing equally.</p>
          <p><strong>Example:</strong> 12 ÷ 4 = 3.</p>
        `,
        questions: [
          {
            text: "What is 5 × 4?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "9" },
              { id: "b", text: "20" },
              { id: "c", text: "25" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "5 × 4 = 20.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Elephants, Tigers, and Leopards",
        description: "Large numbers, comparison, and data-based thinking.",
        htmlContent: `
          <h2>Elephants, Tigers, and Leopards</h2>
          <p>This chapter uses animal populations to teach large numbers and comparison.</p>
          <ul>
            <li>Compare numbers using &gt;, &lt;, =.</li>
            <li>Read data from tables.</li>
          </ul>
          <p><strong>Example:</strong> 1,250 elephants &gt; 980 tigers.</p>
        `,
        questions: [
          {
            text: "Which is greater: 1,250 or 980?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "980" },
              { id: "b", text: "1,250" },
              { id: "c", text: "Both are equal" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "1,250 is greater than 980.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Fun with Symmetry",
        description: "Symmetry and visual reasoning.",
        htmlContent: `
          <h2>Fun with Symmetry</h2>
          <p>A shape has symmetry if it can be folded into two identical halves.</p>
          <ul>
            <li><strong>Line of symmetry</strong> – the fold line.</li>
            <li>Examples: circle (infinite lines), square (4 lines), rectangle (2 lines).</li>
          </ul>
          <div class="note-box note-box-violet">
            <span class="note-box-title">Activity</span>
            <p>Fold a paper in half and cut a shape to see symmetry.</p>
          </div>
        `,
        questions: [
          {
            text: "How many lines of symmetry does a square have?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "1" },
              { id: "b", text: "2" },
              { id: "c", text: "4" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A square has 4 lines of symmetry.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Ticking Clocks and Turning Calendar",
        description: "Time and calendar.",
        htmlContent: `
          <h2>Ticking Clocks and Turning Calendar</h2>
          <p>We measure time using clocks and calendars.</p>
          <ul>
            <li>1 hour = 60 minutes.</li>
            <li>1 day = 24 hours.</li>
            <li>1 week = 7 days.</li>
            <li>1 year = 12 months.</li>
          </ul>
        `,
        questions: [
          {
            text: "How many minutes are there in one hour?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "30" },
              { id: "b", text: "60" },
              { id: "c", text: "100" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "One hour has 60 minutes.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Transport Museum",
        description: "Distance, transport, and applied maths.",
        htmlContent: `
          <h2>The Transport Museum</h2>
          <p>This chapter connects maths with transport – distances, speeds, and timetables.</p>
          <p><strong>Example:</strong> If a bus travels 60 km in 1 hour, how far does it travel in 2 hours? 120 km.</p>
        `,
        questions: [
          {
            text: "If a bus travels 60 km in 1 hour, how far does it travel in 2 hours?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "60 km" },
              { id: "b", text: "120 km" },
              { id: "c", text: "180 km" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "60 km × 2 = 120 km.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Data Handling",
        description: "Collecting, reading, and interpreting data.",
        htmlContent: `
          <h2>Data Handling</h2>
          <p>We collect information and show it using tables, pictographs, and bar graphs.</p>
          <table>
            <tr><th>Fruit</th><th>Number of children</th></tr>
            <tr><td>Apple</td><td>8</td></tr>
            <tr><td>Banana</td><td>5</td></tr>
            <tr><td>Mango</td><td>7</td></tr>
          </table>
          <p>Which fruit is liked by the most children? Apple (8).</p>
        `,
        questions: [
          {
            text: "If 8 children like apples and 5 like bananas, which fruit is more popular?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Apples" },
              { id: "b", text: "Bananas" },
              { id: "c", text: "Both are equal" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "8 is greater than 5, so apples are more popular.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // HINDI – Veena (13 Chapters + Introductory Prayer)
  // Source: Extramarks Class 4 Hindi syllabus, Oswaal chapter list
  // ===========================================================
  {
    name: "Hindi",
    description: "Veena – poems, stories, letters, folk tales, plays, and science-linked chapters.",
    chapters: [
      {
        title: "चिड़िया का गीत",
        description: "Chapter 1 – Poem about a bird’s song.",
        htmlContent: `
          <h2>चिड़िया का गीत</h2>
          <p>यह कविता एक चिड़िया के गीत के बारे में है। चिड़िया मीठा गीत गाती है।</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">शब्दार्थ</span>
            <p>चिड़िया – bird, गीत – song, मीठा – sweet.</p>
          </div>
        `,
        questions: [
          {
            text: "चिड़िया कैसा गीत गाती है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "मीठा" },
              { id: "b", text: "कड़वा" },
              { id: "c", text: "तेज़" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "चिड़िया मीठा गीत गाती है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "बगीचे का घोंघा",
        description: "Chapter 2 – Story about a snail in the garden.",
        htmlContent: `
          <h2>बगीचे का घोंघा</h2>
          <p>यह कहानी बगीचे में रहने वाले घोंघे के बारे में है। घोंघा धीरे-धीरे चलता है।</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">शिक्षा</span>
            <p>धीरे चलने से भी मंज़िल मिलती है।</p>
          </div>
        `,
        questions: [
          {
            text: "घोंघा कैसे चलता है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "तेज़" },
              { id: "b", text: "धीरे-धीरे" },
              { id: "c", text: "उड़कर" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "घोंघा धीरे-धीरे चलता है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "नीम",
        description: "Chapter 3 – Poem about the neem tree.",
        htmlContent: `
          <h2>नीम</h2>
          <p>नीम का पेड़ औषधीय गुणों से भरपूर होता है। यह कविता नीम की उपयोगिता बताती है।</p>
        `,
        questions: [
          {
            text: "नीम का पेड़ कैसा होता है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "औषधीय" },
              { id: "b", text: "ज़हरीला" },
              { id: "c", text: "सूखा" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "नीम औषधीय गुणों वाला पेड़ है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "हमारा आहार",
        description: "Chapter 4 – Poem about healthy food.",
        htmlContent: `
          <h2>हमारा आहार</h2>
          <p>यह कविता स्वस्थ भोजन के महत्व पर केंद्रित है। हमें पौष्टिक आहार लेना चाहिए।</p>
        `,
        questions: [
          {
            text: "हमें कैसा आहार लेना चाहिए?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "पौष्टिक" },
              { id: "b", text: "बासी" },
              { id: "c", text: "जंक फूड" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "हमें पौष्टिक आहार लेना चाहिए।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "आसमान गिरा",
        description: "Chapter 5 – Story about the sky falling.",
        htmlContent: `
          <h2>आसमान गिरा</h2>
          <p>यह एक मज़ेदार कहानी है जिसमें कुछ जानवर सोचते हैं कि आसमान गिर रहा है।</p>
        `,
        questions: [
          {
            text: "कहानी में क्या गिरने की बात है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "आसमान" },
              { id: "b", text: "पेड़" },
              { id: "c", text: "पहाड़" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "कहानी का शीर्षक ‘आसमान गिरा’ है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "जयपुर से पत्र",
        description: "Chapter 6 – Letter from Jaipur.",
        htmlContent: `
          <h2>जयपुर से पत्र</h2>
          <p>यह पाठ पत्र लेखन का उदाहरण है। इसमें जयपुर शहर का वर्णन है।</p>
          <div class="note-box note-box-amber">
            <span class="note-box-title">पत्र प्रारूप</span>
            <p>तिथि, संबोधन, विषय, मुख्य भाग, समापन।</p>
          </div>
        `,
        questions: [
          {
            text: "पत्र कहाँ से लिखा गया है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "जयपुर" },
              { id: "b", text: "दिल्ली" },
              { id: "c", text: "मुंबई" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "पत्र जयपुर से लिखा गया है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "नकली हीरे",
        description: "Chapter 7 – Picture story about fake diamonds.",
        htmlContent: `
          <h2>नकली हीरे</h2>
          <p>यह चित्रकथा नकली और असली हीरे में अंतर बताती है।</p>
        `,
        questions: [
          {
            text: "पाठ का विषय क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "नकली हीरे" },
              { id: "b", text: "सोना" },
              { id: "c", text: "चांदी" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "पाठ ‘नकली हीरे’ पर आधारित है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "ओणम के रंग",
        description: "Chapter 8 – Essay/festival about Onam.",
        htmlContent: `
          <h2>ओणम के रंग</h2>
          <p>ओणम केरल का प्रसिद्ध त्योहार है। इसमें फूलों की रंगोली और सद्या (भोजन) होती है।</p>
        `,
        questions: [
          {
            text: "ओणम किस राज्य का त्योहार है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "केरल" },
              { id: "b", text: "तमिलनाडु" },
              { id: "c", text: "कर्नाटक" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "ओणम केरल का त्योहार है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "मिठाइयों का सम्मेलन",
        description: "Chapter 9 – Story about sweets having a conference.",
        htmlContent: `
          <h2>मिठाइयों का सम्मेलन</h2>
          <p>यह मज़ेदार कहानी है जिसमें विभिन्न मिठाइयाँ एक सम्मेलन में इकट्ठा होती हैं।</p>
        `,
        questions: [
          {
            text: "सम्मेलन में कौन इकट्ठा होते हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "मिठाइयाँ" },
              { id: "b", text: "सब्जियाँ" },
              { id: "c", text: "फल" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "मिठाइयों का सम्मेलन है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "कैमरा",
        description: "Chapter 10 – Poem about a camera.",
        htmlContent: `
          <h2>कैमरा</h2>
          <p>यह कविता कैमरे के बारे में है जो तस्वीरें खींचता है।</p>
        `,
        questions: [
          {
            text: "कैमरा क्या करता है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "तस्वीरें खींचता है" },
              { id: "b", text: "गाना गाता है" },
              { id: "c", text: "किताब लिखता है" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "कैमरा तस्वीरें खींचता है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "कविता का कमाल",
        description: "Chapter 11 – Folk tale about the magic of poetry.",
        htmlContent: `
          <h2>कविता का कमाल</h2>
          <p>यह लोककथा कविता की शक्ति और प्रभाव के बारे में है।</p>
        `,
        questions: [
          {
            text: "पाठ का विषय क्या है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "कविता का कमाल" },
              { id: "b", text: "कहानी का कमाल" },
              { id: "c", text: "गीत का कमाल" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "पाठ ‘कविता का कमाल’ है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "शतरंज में मात",
        description: "Chapter 12 – Play about checkmate in chess.",
        htmlContent: `
          <h2>शतरंज में मात</h2>
          <p>यह नाटक शतरंज के खेल और चालाकी पर आधारित है।</p>
        `,
        questions: [
          {
            text: "शतरंज में जीत को क्या कहते हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "मात" },
              { id: "b", text: "ड्रॉ" },
              { id: "c", text: "चेक" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "शतरंज में जीत को ‘मात’ कहते हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "हमारा आदित्य",
        description: "Chapter 13 – Science story about Aditya-L1.",
        htmlContent: `
          <h2>हमारा आदित्य</h2>
          <p>यह विज्ञानकथा भारत के सूर्य मिशन आदित्य-एल1 के बारे में है।</p>
        `,
        questions: [
          {
            text: "आदित्य-एल1 किससे संबंधित है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "सूर्य मिशन" },
              { id: "b", text: "चंद्र मिशन" },
              { id: "c", text: "मंगल मिशन" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "आदित्य-एल1 सूर्य मिशन है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // EVS – Our Wondrous World (5 Units, 10 Chapters)
  // Source: Extramarks Class 4 EVS syllabus, MTG workbook TOC
  // ===========================================================
  {
    name: "EVS",
    description: "Our Wondrous World – community, nature, health, materials, landforms, and sky.",
    chapters: [
      {
        title: "Living Together",
        description: "Unit 1 – Our Community. Interdependence in society.",
        htmlContent: `
          <h2>Living Together</h2>
          <p>People live together in families and communities. They help each other.</p>
          <ul>
            <li>Neighbours help each other.</li>
            <li>Community workers keep our area clean and safe.</li>
          </ul>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Activity</span>
            <p>Name three people in your neighbourhood who help you.</p>
          </div>
        `,
        questions: [
          {
            text: "Why do people live together in communities?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "To help each other" },
              { id: "b", text: "To fight" },
              { id: "c", text: "To live alone" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "People live together to help and support each other.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Exploring Our Neighbourhood",
        description: "Unit 1 – Our Community. Places and services nearby.",
        htmlContent: `
          <h2>Exploring Our Neighbourhood</h2>
          <p>Our neighbourhood has many places:</p>
          <ul>
            <li>Market, park, school, hospital.</li>
            <li>Post office, police station, bank.</li>
          </ul>
        `,
        questions: [
          {
            text: "Where do we go to send a letter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Bank" },
              { id: "b", text: "Post office" },
              { id: "c", text: "Market" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A post office sends letters.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Nature Trail",
        description: "Unit 2 – Life Around Us. Observing nature.",
        htmlContent: `
          <h2>Nature Trail</h2>
          <p>A nature trail helps us observe plants, animals, and natural surroundings.</p>
          <p><strong>Activity:</strong> Go for a nature walk and note five things you see.</p>
        `,
        questions: [
          {
            text: "What do we observe on a nature trail?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Plants and animals" },
              { id: "b", text: "Cars and buses" },
              { id: "c", text: "Buildings" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A nature trail is for observing plants and animals.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Growing Up with Nature",
        description: "Unit 2 – Life Around Us. Plants and animals grow.",
        htmlContent: `
          <h2>Growing Up with Nature</h2>
          <p>All living things grow. Plants grow from seeds, and animals grow from babies to adults.</p>
        `,
        questions: [
          {
            text: "What do plants grow from?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Seeds" },
              { id: "b", text: "Stones" },
              { id: "c", text: "Water" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Plants grow from seeds.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Food for Health",
        description: "Unit 3 – Health and Well-being. Healthy eating.",
        htmlContent: `
          <h2>Food for Health</h2>
          <p>We need healthy food to grow and stay strong.</p>
          <ul>
            <li>Fruits and vegetables.</li>
            <li>Milk, eggs, and pulses.</li>
            <li>Cereals like rice and wheat.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which food group helps us grow?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Fruits and vegetables" },
              { id: "b", text: "Junk food" },
              { id: "c", text: "Sweets" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Fruits and vegetables are healthy foods.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Happy and Healthy Living",
        description: "Unit 3 – Health and Well-being. Good habits.",
        htmlContent: `
          <h2>Happy and Healthy Living</h2>
          <p>Good habits keep us healthy and happy:</p>
          <ul>
            <li>Brush your teeth twice a day.</li>
            <li>Wash hands before eating.</li>
            <li>Exercise and play.</li>
            <li>Sleep on time.</li>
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
        title: "How Things Work",
        description: "Unit 4 – Things Around Us. Simple machines and everyday science.",
        htmlContent: `
          <h2>How Things Work</h2>
          <p>Simple machines help us do work easily:</p>
          <ul>
            <li><strong>Lever</strong> – a seesaw.</li>
            <li><strong>Wheel and axle</strong> – a bicycle.</li>
            <li><strong>Pulley</strong> – used to lift heavy loads.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which simple machine is used in a seesaw?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Lever" },
              { id: "b", text: "Pulley" },
              { id: "c", text: "Wheel" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A seesaw works on the principle of a lever.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "How Things are Made",
        description: "Unit 4 – Things Around Us. Materials and crafts.",
        htmlContent: `
          <h2>How Things are Made</h2>
          <p>Things are made from different materials: wood, metal, plastic, glass, clay.</p>
          <p>Potters make pots from clay; carpenters make furniture from wood.</p>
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
        title: "Different Lands, Different Lives",
        description: "Unit 5 – Our Environment. Landforms and lifestyles.",
        htmlContent: `
          <h2>Different Lands, Different Lives</h2>
          <p>People live in different regions – mountains, plains, deserts, and coasts.</p>
          <ul>
            <li>Mountain people wear warm clothes.</li>
            <li>Desert people use camels for transport.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which animal is used for transport in deserts?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Camel" },
              { id: "b", text: "Horse" },
              { id: "c", text: "Elephant" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Camels are used in deserts.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Our Sky",
        description: "Unit 5 – Our Environment. Sun, moon, stars, and clouds.",
        htmlContent: `
          <h2>Our Sky</h2>
          <p>The sky changes during the day and night.</p>
          <ul>
            <li><strong>Day:</strong> sun, clouds, birds.</li>
            <li><strong>Night:</strong> moon, stars.</li>
          </ul>
        `,
        questions: [
          {
            text: "What do we see in the sky at night?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Sun" },
              { id: "b", text: "Moon and stars" },
              { id: "c", text: "Rainbow" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "At night, we see the moon and stars.",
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
async function seedClass4() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB for Class 4 seed.");

  const { org, teacher } = await getApexContext();

  // Upsert Class 4 (never deletes anything)
  const clsDoc = await ClassModel.findOneAndUpdate(
    { organizationId: org._id, slug: "class-4" },
    {
      organizationId: org._id,
      name: "Class 4",
      slug: "class-4",
      description:
        "Preparatory stage – English (Santoor), Mathematics (Maths Mela), Hindi (Veena), EVS (Our Wondrous World), and GK.",
      status: ENTITY_STATUS.ACTIVE,
      order: 4,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );
  console.log(`✅ Class 4 upserted: ${clsDoc._id}`);

  // Enroll the primary demo student in Class 4 (if the student exists)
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
  for (const subSpec of CLASS4_CURRICULUM) {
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
        order: CLASS4_CURRICULUM.indexOf(subSpec) + 1,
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
            title: `Class 4 ${subSpec.name} — ${chSpec.title} Quiz`,
          },
          {
            organizationId: org._id,
            title: `Class 4 ${subSpec.name} — ${chSpec.title} Quiz`,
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
      text: "What is the national flower of India?",
      options: [
        { id: "a", text: "Rose" },
        { id: "b", text: "Lotus" },
        { id: "c", text: "Sunflower" },
      ],
      correctAnswers: ["b"],
      explanation: "The lotus is the national flower of India.",
    },
    {
      text: "How many players are there in a cricket team?",
      options: [
        { id: "a", text: "9" },
        { id: "b", text: "10" },
        { id: "c", text: "11" },
      ],
      correctAnswers: ["c"],
      explanation: "A cricket team has 11 players.",
    },
    {
      text: "Which is the largest ocean in the world?",
      options: [
        { id: "a", text: "Indian Ocean" },
        { id: "b", text: "Atlantic Ocean" },
        { id: "c", text: "Pacific Ocean" },
      ],
      correctAnswers: ["c"],
      explanation: "The Pacific is the largest ocean.",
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
      text: "Which is the smallest continent?",
      options: [
        { id: "a", text: "Europe" },
        { id: "b", text: "Australia" },
        { id: "c", text: "Antarctica" },
      ],
      correctAnswers: ["b"],
      explanation: "Australia is the smallest continent.",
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
      title: "Class 4 General Knowledge — Starter Test",
    },
    {
      organizationId: org._id,
      title: "Class 4 General Knowledge — Starter Test",
      description: "Basic GK questions for Class 4.",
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

  console.log("✅ Class 4 seeding complete (upsert‑only).");
  console.log("   No existing data was deleted.");
  await mongoose.disconnect();
}

seedClass4().catch((err) => {
  console.error("Class 4 seed failed:", err);
  process.exit(1);
});