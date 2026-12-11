// seed/class1_seed.ts
import bcrypt from "bcryptjs";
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
import { TestAttempt } from "@/models/TestAttempt";
import { slugify } from "@/lib/utils/slug";
import {
  ATTEMPT_STATUS,
  DIFFICULTY_LEVELS,
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  NOTE_TYPES,
  QUESTION_TYPES,
  ROLES,
  TEST_STATUS,
  USER_STATUS,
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
// 2. Curriculum spec for Class 1
// -------------------------------------------------------------
interface Class1SubjectSpec {
  name: string;
  description: string;
  chapters: Array<{
    title: string;
    description: string;
    htmlContent: string; // rich HTML notes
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

const CLASS1_CURRICULUM: Class1SubjectSpec[] = [
  // ===========================================================
  // ENGLISH – Mridang (4 units, 8 chapters)
  // Source: Extramarks Class 1 syllabus 2026-27
  // ===========================================================
  {
    name: "English",
    description: "Mridang – foundational literacy, stories, poems, and basic grammar.",
    chapters: [
      {
        title: "Two Little Hands",
        description: "Poem about body parts and gratitude.",
        htmlContent: `
          <h2>Two Little Hands</h2>
          <p>This poem helps children recognise their hands and what they can do.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Key Lines</span>
            <p>Two little hands to clap, clap, clap.<br/>Two little hands to tap, tap, tap.</p>
          </div>
          <p><strong>Vocabulary:</strong> clap, tap, hands.</p>
          <p><strong>Activity:</strong> Clap your hands and say the rhyme aloud.</p>
        `,
        questions: [
          {
            text: "How many hands do we have?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "One" },
              { id: "b", text: "Two" },
              { id: "c", text: "Three" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "We have two little hands.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Greetings",
        description: "Saying hello, good morning, and thank you.",
        htmlContent: `
          <h2>Greetings</h2>
          <p>We greet people to show respect and friendliness.</p>
          <ul>
            <li><strong>Good morning</strong> – used before noon.</li>
            <li><strong>Good afternoon</strong> – used after noon.</li>
            <li><strong>Good evening</strong> – used after sunset.</li>
            <li><strong>Thank you</strong> – said when someone helps us.</li>
          </ul>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Practice</span>
            <p>Greet your teacher with “Good morning” every day.</p>
          </div>
        `,
        questions: [
          {
            text: "What do we say when someone helps us?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Goodbye" },
              { id: "b", text: "Thank you" },
              { id: "c", text: "Sorry" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "We say ‘Thank you’ to show gratitude.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Picture Time",
        description: "Describing pictures and building vocabulary.",
        htmlContent: `
          <h2>Picture Time</h2>
          <p>Look at a picture and talk about what you see.</p>
          <p><strong>Words to learn:</strong> tree, bird, sun, flower, house.</p>
          <div class="note-box note-box-amber">
            <span class="note-box-title">Activity</span>
            <p>Draw a picture of your garden and name three things in it.</p>
          </div>
        `,
        questions: [
          {
            text: "Which of these is seen in the sky?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Sun" },
              { id: "b", text: "Tree" },
              { id: "c", text: "Flower" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The sun is in the sky.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Cap-seller and the Monkeys",
        description: "Story about a cap-seller and clever monkeys.",
        htmlContent: `
          <h2>The Cap-seller and the Monkeys</h2>
          <p>A cap-seller takes a nap under a tree. Monkeys take his caps. He tricks them into throwing the caps back.</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">Moral</span>
            <p>Presence of mind solves problems.</p>
          </div>
          <p><strong>New words:</strong> cap-seller, monkeys, nap, throw.</p>
        `,
        questions: [
          {
            text: "Who took the cap-seller’s caps?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Birds" },
              { id: "b", text: "Monkeys" },
              { id: "c", text: "Dogs" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The monkeys took the caps.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Farm",
        description: "Animals and things found on a farm.",
        htmlContent: `
          <h2>A Farm</h2>
          <p>A farm has animals like cows, hens, and goats. It also has crops.</p>
          <ul>
            <li><strong>Cow</strong> gives milk.</li>
            <li><strong>Hen</strong> gives eggs.</li>
          </ul>
          <p><strong>Activity:</strong> Draw a farm and colour the animals.</p>
        `,
        questions: [
          {
            text: "Which animal gives us milk?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Hen" },
              { id: "b", text: "Cow" },
              { id: "c", text: "Dog" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The cow gives us milk.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Fun with Pictures",
        description: "Using pictures to learn new words.",
        htmlContent: `
          <h2>Fun with Pictures</h2>
          <p>Pictures help us learn words quickly.</p>
          <p><strong>Words:</strong> apple, ball, cat, doll.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Match</span>
            <p>Match the picture with the correct word.</p>
          </div>
        `,
        questions: [
          {
            text: "Which word matches a round fruit?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Apple" },
              { id: "b", text: "Ball" },
              { id: "c", text: "Cat" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "An apple is a round fruit.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Food We Eat",
        description: "Different kinds of food and gratitude for meals.",
        htmlContent: `
          <h2>The Food We Eat</h2>
          <p>We eat rice, roti, vegetables, and fruits. Food gives us energy.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Good Habit</span>
            <p>Say “thank you” before eating and avoid wasting food.</p>
          </div>
        `,
        questions: [
          {
            text: "Food gives us ________.",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Energy" },
              { id: "b", text: "Sleep" },
              { id: "c", text: "Water" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Food gives us energy.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Four Seasons",
        description: "Summer, monsoon, autumn, and winter.",
        htmlContent: `
          <h2>The Four Seasons</h2>
          <p>India has four main seasons:</p>
          <ul>
            <li><strong>Summer</strong> – hot; we drink water and sit under fans.</li>
            <li><strong>Monsoon</strong> – rainy; we use umbrellas.</li>
            <li><strong>Autumn</strong> – leaves fall.</li>
            <li><strong>Winter</strong> – cold; we wear sweaters.</li>
          </ul>
        `,
        questions: [
          {
            text: "In which season do we use umbrellas?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Summer" },
              { id: "b", text: "Monsoon" },
              { id: "c", text: "Winter" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "We use umbrellas during the monsoon.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Anandi’s Rainbow",
        description: "Story about a rainbow and colours.",
        htmlContent: `
          <h2>Anandi’s Rainbow</h2>
          <p>Anandi sees a rainbow after rain. A rainbow has seven colours.</p>
          <p><strong>Colours:</strong> red, orange, yellow, green, blue, indigo, violet.</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">Activity</span>
            <p>Draw a rainbow and colour it.</p>
          </div>
        `,
        questions: [
          {
            text: "How many colours are there in a rainbow?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Five" },
              { id: "b", text: "Seven" },
              { id: "c", text: "Ten" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A rainbow has seven colours.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // MATHEMATICS – Joyful Mathematics (13 chapters)
  // Source: Infinity Learn / Extramarks chapter list
  // ===========================================================
  {
    name: "Mathematics",
    description: "Joyful Mathematics – numbers, shapes, patterns, and money.",
    chapters: [
      {
        title: "Finding the Furry Cat (Pre-number Concepts)",
        description: "Top/bottom, inside/outside, sorting.",
        htmlContent: `
          <h2>Finding the Furry Cat</h2>
          <p>Learn position words:</p>
          <ul>
            <li><strong>Top</strong> – the cat is on top of the table.</li>
            <li><strong>Bottom</strong> – the ball is at the bottom.</li>
            <li><strong>Inside</strong> – the toy is inside the box.</li>
            <li><strong>Outside</strong> – the cat is outside the house.</li>
          </ul>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Activity</span>
            <p>Place a book on the table and a pencil under it. Say “on” and “under”.</p>
          </div>
        `,
        questions: [
          {
            text: "Where is the cat if it is on the roof?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Top" },
              { id: "b", text: "Bottom" },
              { id: "c", text: "Inside" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The roof is at the top.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "What is Long? What is Round?",
        description: "Shapes: circle, square, triangle, rectangle.",
        htmlContent: `
          <h2>What is Long? What is Round?</h2>
          <p>We see different shapes around us.</p>
          <ul>
            <li><strong>Circle</strong> – round, like a ball.</li>
            <li><strong>Square</strong> – four equal sides.</li>
            <li><strong>Triangle</strong> – three sides.</li>
            <li><strong>Rectangle</strong> – long and thin.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which shape is round?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Square" },
              { id: "b", text: "Circle" },
              { id: "c", text: "Triangle" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A circle is round.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Mango Treat (Numbers 1 to 9)",
        description: "Counting and number names 1–9.",
        htmlContent: `
          <h2>Mango Treat</h2>
          <p>Count mangoes from 1 to 9.</p>
          <table>
            <tr><th>Number</th><th>Name</th></tr>
            <tr><td>1</td><td>One</td></tr>
            <tr><td>2</td><td>Two</td></tr>
            <tr><td>3</td><td>Three</td></tr>
            <tr><td>4</td><td>Four</td></tr>
            <tr><td>5</td><td>Five</td></tr>
          </table>
        `,
        questions: [
          {
            text: "How many mangoes are there if you have 3 + 2?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "4" },
              { id: "b", text: "5" },
              { id: "c", text: "6" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "3 + 2 = 5.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Making 10 (Numbers 10 to 20)",
        description: "Counting and number names 10–20.",
        htmlContent: `
          <h2>Making 10</h2>
          <p>Numbers from 10 to 20:</p>
          <ul>
            <li>10 – Ten</li>
            <li>11 – Eleven</li>
            <li>12 – Twelve</li>
            <li>13 – Thirteen</li>
            <li>14 – Fourteen</li>
            <li>15 – Fifteen</li>
          </ul>
        `,
        questions: [
          {
            text: "What comes after 15?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "16" },
              { id: "b", text: "17" },
              { id: "c", text: "14" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "16 comes after 15.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "How Many? (Addition & Subtraction)",
        description: "Single‑digit addition and subtraction.",
        htmlContent: `
          <h2>How Many?</h2>
          <p><strong>Addition</strong> means putting together.</p>
          <p>Example: 4 + 3 = 7.</p>
          <p><strong>Subtraction</strong> means taking away.</p>
          <p>Example: 7 – 2 = 5.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Practice</span>
            <p>Solve: 2 + 2 = ___, 6 – 3 = ___.</p>
          </div>
        `,
        questions: [
          {
            text: "What is 5 + 3?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "7" },
              { id: "b", text: "8" },
              { id: "c", text: "9" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "5 + 3 = 8.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Vegetable Farm (Addition & Subtraction up to 20)",
        description: "Adding and subtracting numbers up to 20.",
        htmlContent: `
          <h2>Vegetable Farm</h2>
          <p>Add vegetables:</p>
          <p>10 + 5 = 15.</p>
          <p>Subtract vegetables:</p>
          <p>18 – 4 = 14.</p>
        `,
        questions: [
          {
            text: "What is 12 + 6?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "18" },
              { id: "b", text: "19" },
              { id: "c", text: "17" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "12 + 6 = 18.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Fun with Numbers (Numbers 21 to 99)",
        description: "Tens and ones, comparing numbers.",
        htmlContent: `
          <h2>Fun with Numbers</h2>
          <p>Numbers from 21 to 99 have tens and ones.</p>
          <p>Example: 56 = 5 tens + 6 ones.</p>
          <p><strong>Comparison:</strong> 34 &lt; 43 (34 is less than 43).</p>
        `,
        questions: [
          {
            text: "Which is greater: 45 or 54?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "45" },
              { id: "b", text: "54" },
              { id: "c", text: "Both are equal" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "54 is greater than 45.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Utsav (Patterns)",
        description: "Identifying and extending patterns.",
        htmlContent: `
          <h2>Utsav</h2>
          <p>Patterns repeat.</p>
          <p>Example: 🔴 🔵 🔴 🔵 …</p>
          <p>What comes next? 🔴 (red circle).</p>
        `,
        questions: [
          {
            text: "Complete the pattern: ⭐ ⚪ ⭐ ⚪ ___",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "⭐" },
              { id: "b", text: "⚪" },
              { id: "c", text: "🔺" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The pattern alternates star and circle; next is star.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "How Many Times? (Multiplication)",
        description: "Early idea of multiplication as repeated addition.",
        htmlContent: `
          <h2>How Many Times?</h2>
          <p>Multiplication is repeated addition.</p>
          <p>2 × 3 means 2 + 2 + 2 = 6.</p>
          <p>3 × 2 means 3 + 3 = 6.</p>
        `,
        questions: [
          {
            text: "What is 3 × 2?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "5" },
              { id: "b", text: "6" },
              { id: "c", text: "7" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "3 × 2 = 3 + 3 = 6.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "How Much Can We Spend? (Money)",
        description: "Coins and notes, simple shopping.",
        htmlContent: `
          <h2>How Much Can We Spend?</h2>
          <p>We use money to buy things.</p>
          <p>Coins: ₹1, ₹2, ₹5, ₹10.</p>
          <p>Notes: ₹10, ₹20, ₹50, ₹100.</p>
          <div class="note-box note-box-amber">
            <span class="note-box-title">Activity</span>
            <p>If a toy costs ₹15 and you give ₹20, how much change do you get? (₹5)</p>
          </div>
        `,
        questions: [
          {
            text: "How much is a ₹10 coin worth?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "₹5" },
              { id: "b", text: "₹10" },
              { id: "c", text: "₹20" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A ₹10 coin is worth ten rupees.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "So Many Toys (Data Handling)",
        description: "Sorting and counting objects.",
        htmlContent: `
          <h2>So Many Toys</h2>
          <p>Count toys and make a table.</p>
          <table>
            <tr><th>Toy</th><th>Count</th></tr>
            <tr><td>Ball</td><td>4</td></tr>
            <tr><td>Doll</td><td>3</td></tr>
          </table>
          <p>Which toy is more? The ball (4 &gt; 3).</p>
        `,
        questions: [
          {
            text: "If there are 4 balls and 3 dolls, which is more?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Balls" },
              { id: "b", text: "Dolls" },
              { id: "c", text: "Both are equal" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "4 balls are more than 3 dolls.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // HINDI – Sarangi (5 units, selected chapters)
  // Source: Infinity Learn Hindi syllabus 2025-26
  // ===========================================================
  {
    name: "Hindi",
    description: "Sarangi – poems, stories, and basic Hindi grammar.",
    chapters: [
      {
        title: "Meena ka Parivaar",
        description: "Meena’s family – introduction to family members.",
        htmlContent: `
          <h2>मीना का परिवार</h2>
          <p>मीना के परिवार में माता-पिता, दादा-दादी और भाई-बहन हैं।</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">शब्दार्थ</span>
            <p>परिवार – family, माता – mother, पिता – father.</p>
          </div>
          <p><strong>गतिविधि:</strong> अपने परिवार के सदस्यों के नाम लिखो।</p>
        `,
        questions: [
          {
            text: "मीना के परिवार में कौन-कौन हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "माता-पिता" },
              { id: "b", text: "दोस्त" },
              { id: "c", text: "शिक्षक" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "मीना के परिवार में माता-पिता आदि हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "चंदा मामा दूर के",
        description: "Poem about the moon.",
        htmlContent: `
          <h2>चंदा मामा दूर के</h2>
          <p>चंदा मामा दूर के, पुए पकाएं बूर के।</p>
          <p>यह कविता चाँद की सुंदरता का वर्णन करती है।</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">शब्दार्थ</span>
            <p>चंदा – moon, दूर – far, पुए – sweet dish.</p>
          </div>
        `,
        questions: [
          {
            text: "चंदा मामा कहाँ रहते हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "दूर आकाश में" },
              { id: "b", text: "पास में" },
              { id: "c", text: "घर में" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "चंदा मामा दूर आकाश में रहते हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "मुर्गी बोली कुकड़ू-कू",
        description: "Story about a hen and her chicks.",
        htmlContent: `
          <h2>मुर्गी बोली कुकड़ू-कू</h2>
          <p>मुर्गी अंडे देती है और चूजों को पालती है।</p>
          <p>यह कहानी पशु-पक्षियों के प्रति स्नेह सिखाती है।</p>
        `,
        questions: [
          {
            text: "मुर्गी क्या देती है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "दूध" },
              { id: "b", text: "अंडे" },
              { id: "c", text: "ऊन" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "मुर्गी अंडे देती है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "आलू की सड़क",
        description: "Story about potatoes and a road.",
        htmlContent: `
          <h2>आलू की सड़क</h2>
          <p>यह कहानी आलू के बारे में है और कैसे वे सड़क पर लुढ़कते हैं।</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">मज़ेदार तथ्य</span>
            <p>आलू ज़मीन के अंदर उगता है।</p>
          </div>
        `,
        questions: [
          {
            text: "आलू कहाँ उगता है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "पेड़ पर" },
              { id: "b", text: "ज़मीन के अंदर" },
              { id: "c", text: "पानी में" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "आलू ज़मीन के अंदर उगता है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "मेला",
        description: "Description of a fair.",
        htmlContent: `
          <h2>मेला</h2>
          <p>मेले में झूले, मिठाइयाँ और खिलौने होते हैं।</p>
          <p>बच्चे मेले में बहुत आनंद लेते हैं।</p>
        `,
        questions: [
          {
            text: "मेले में क्या होता है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "झूले" },
              { id: "b", text: "स्कूल" },
              { id: "c", text: "अस्पताल" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "मेले में झूले होते हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // EVS – School‑based (16 chapters)
  // Source: Infinity Learn EVS chapter list
  // ===========================================================
  {
    name: "EVS",
    description: "Environmental Studies – self, family, nature, and surroundings.",
    chapters: [
      {
        title: "Our Body",
        description: "Body parts and sense organs.",
        htmlContent: `
          <h2>Our Body</h2>
          <p>Our body has many parts:</p>
          <ul>
            <li><strong>Eyes</strong> – to see</li>
            <li><strong>Ears</strong> – to hear</li>
            <li><strong>Nose</strong> – to smell</li>
            <li><strong>Tongue</strong> – to taste</li>
            <li><strong>Skin</strong> – to feel</li>
          </ul>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Activity</span>
            <p>Point to your eyes and say “These are my eyes.”</p>
          </div>
        `,
        questions: [
          {
            text: "Which part helps us to see?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Ears" },
              { id: "b", text: "Eyes" },
              { id: "c", text: "Nose" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Eyes help us to see.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Care of Body Parts",
        description: "Keeping the body clean and healthy.",
        htmlContent: `
          <h2>Care of Body Parts</h2>
          <p>We must take care of our body:</p>
          <ul>
            <li>Brush your teeth twice a day.</li>
            <li>Wash your hands before eating.</li>
            <li>Take a bath daily.</li>
          </ul>
        `,
        questions: [
          {
            text: "How many times should we brush our teeth?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Once" },
              { id: "b", text: "Twice" },
              { id: "c", text: "Never" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Brush your teeth twice a day.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Our Food",
        description: "Different kinds of food and healthy eating.",
        htmlContent: `
          <h2>Our Food</h2>
          <p>We eat different foods:</p>
          <ul>
            <li>Fruits – apple, banana</li>
            <li>Vegetables – potato, tomato</li>
            <li>Cereals – rice, wheat</li>
          </ul>
          <p>We should eat healthy food and drink water.</p>
        `,
        questions: [
          {
            text: "Which of these is a fruit?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Potato" },
              { id: "b", text: "Apple" },
              { id: "c", text: "Rice" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "An apple is a fruit.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Water",
        description: "Importance of water and sources.",
        htmlContent: `
          <h2>Water</h2>
          <p>Water is essential for life.</p>
          <p>Sources: river, lake, well, rain.</p>
          <p>We must not waste water.</p>
        `,
        questions: [
          {
            text: "Which of these is a source of water?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "River" },
              { id: "b", text: "Mountain" },
              { id: "c", text: "Tree" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A river is a source of water.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Our Clothes",
        description: "Types of clothes and when to wear them.",
        htmlContent: `
          <h2>Our Clothes</h2>
          <p>We wear different clothes in different seasons:</p>
          <ul>
            <li>Summer – cotton clothes</li>
            <li>Winter – woollen clothes</li>
            <li>Rainy – raincoat</li>
          </ul>
        `,
        questions: [
          {
            text: "What do we wear in winter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Cotton clothes" },
              { id: "b", text: "Woollen clothes" },
              { id: "c", text: "Raincoat" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "We wear woollen clothes in winter.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "My Family",
        description: "Types of families and relationships.",
        htmlContent: `
          <h2>My Family</h2>
          <p>A family consists of parents, children, and sometimes grandparents.</p>
          <p>We love and respect our family members.</p>
        `,
        questions: [
          {
            text: "Who are members of a family?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Parents and children" },
              { id: "b", text: "Only friends" },
              { id: "c", text: "Only teachers" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Parents and children are family members.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Plants around Us",
        description: "Parts of a plant and their functions.",
        htmlContent: `
          <h2>Plants around Us</h2>
          <p>Plants have roots, stems, leaves, flowers, and fruits.</p>
          <ul>
            <li><strong>Roots</strong> absorb water.</li>
            <li><strong>Leaves</strong> make food.</li>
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
        title: "Animals around Us",
        description: "Domestic and wild animals.",
        htmlContent: `
          <h2>Animals around Us</h2>
          <p><strong>Domestic animals</strong> live with us (cow, dog).</p>
          <p><strong>Wild animals</strong> live in forests (lion, tiger).</p>
        `,
        questions: [
          {
            text: "Which is a domestic animal?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Lion" },
              { id: "b", text: "Cow" },
              { id: "c", text: "Tiger" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A cow is a domestic animal.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Means of Transport",
        description: "Land, water, and air transport.",
        htmlContent: `
          <h2>Means of Transport</h2>
          <ul>
            <li><strong>Land</strong> – bus, car, train</li>
            <li><strong>Water</strong> – boat, ship</li>
            <li><strong>Air</strong> – aeroplane, helicopter</li>
          </ul>
        `,
        questions: [
          {
            text: "Which of these travels in water?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Bus" },
              { id: "b", text: "Boat" },
              { id: "c", text: "Aeroplane" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A boat travels in water.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Sky Around Us",
        description: "Sun, moon, and stars.",
        htmlContent: `
          <h2>The Sky Around Us</h2>
          <p>In the day, we see the sun.</p>
          <p>At night, we see the moon and stars.</p>
        `,
        questions: [
          {
            text: "What do we see in the sky at night?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Sun" },
              { id: "b", text: "Moon" },
              { id: "c", text: "Clouds" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The moon is seen at night.",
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
async function seedClass1() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB for Class 1 seed.");

  const { org, teacher } = await getApexContext();

  // Upsert Class 1 (do NOT delete anything else)
  const clsDoc = await ClassModel.findOneAndUpdate(
    { organizationId: org._id, slug: "class-1" },
    {
      organizationId: org._id,
      name: "Class 1",
      slug: "class-1",
      description:
        "Foundational stage – English (Mridang), Mathematics (Joyful Mathematics), Hindi (Sarangi), EVS, and GK.",
      status: ENTITY_STATUS.ACTIVE,
      order: 1,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );
  console.log(`✅ Class 1 upserted: ${clsDoc._id}`);

  // Enroll the primary demo student in Class 1 (optional – avoids duplicate enrollment errors)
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
  for (const subSpec of CLASS1_CURRICULUM) {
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
        order: CLASS1_CURRICULUM.indexOf(subSpec) + 1,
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

      // HTML Note (upsert – safe to re‑run)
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

      // One small test per chapter (upsert by title)
      if (questionIds.length > 0) {
        await Test.findOneAndUpdate(
          {
            organizationId: org._id,
            title: `Class 1 ${subSpec.name} — ${chSpec.title} Quiz`,
          },
          {
            organizationId: org._id,
            title: `Class 1 ${subSpec.name} — ${chSpec.title} Quiz`,
            description: `Quick check on ${chSpec.title} (${subSpec.name}).`,
            instructions: "Answer all questions. No negative marking.",
            classId: clsDoc._id,
            subjectId: subDoc._id,
            chapterIds: [chDoc._id],
            questionIds,
            totalMarks: questionIds.length, // 1 mark each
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
  // GK test series (no separate chapters – just a set of tests)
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
      text: "What colour is the sky on a clear day?",
      options: [
        { id: "a", text: "Green" },
        { id: "b", text: "Blue" },
        { id: "c", text: "Red" },
      ],
      correctAnswers: ["b"],
      explanation: "The sky appears blue on a clear day.",
    },
    {
      text: "Which festival is known as the festival of lights?",
      options: [
        { id: "a", text: "Holi" },
        { id: "b", text: "Diwali" },
        { id: "c", text: "Eid" },
      ],
      correctAnswers: ["b"],
      explanation: "Diwali is called the festival of lights.",
    },
    {
      text: "How many days are there in a week?",
      options: [
        { id: "a", text: "5" },
        { id: "b", text: "6" },
        { id: "c", text: "7" },
      ],
      correctAnswers: ["c"],
      explanation: "A week has seven days.",
    },
    {
      text: "Which animal is known as the ‘ship of the desert’?",
      options: [
        { id: "a", text: "Horse" },
        { id: "b", text: "Camel" },
        { id: "c", text: "Elephant" },
      ],
      correctAnswers: ["b"],
      explanation: "The camel is called the ship of the desert.",
    },
    {
      text: "What is the national bird of India?",
      options: [
        { id: "a", text: "Peacock" },
        { id: "b", text: "Parrot" },
        { id: "c", text: "Eagle" },
      ],
      correctAnswers: ["a"],
      explanation: "The peacock is the national bird of India.",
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
      title: "Class 1 General Knowledge — Starter Test",
    },
    {
      organizationId: org._id,
      title: "Class 1 General Knowledge — Starter Test",
      description: "Basic GK questions for Class 1.",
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

  console.log("✅ Class 1 seeding complete (upsert‑only).");
  console.log("   No existing data was deleted.");
  await mongoose.disconnect();
}

seedClass1().catch((err) => {
  console.error("Class 1 seed failed:", err);
  process.exit(1);
});