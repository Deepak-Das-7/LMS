// seed/class2_seed.ts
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
// 2. Curriculum spec for Class 2
// -------------------------------------------------------------
interface Class2SubjectSpec {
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

const CLASS2_CURRICULUM: Class2SubjectSpec[] = [
  // ===========================================================
  // ENGLISH – Mridang (5 Units, 11 Chapters)
  // Sources: NCERT CIET Audio Book & Extramarks 2026-27
  // ===========================================================
  {
    name: "English",
    description: "Mridang – building reading fluency, vocabulary, and simple grammar.",
    chapters: [
      {
        title: "My Bicycle",
        description: "Unit 1 – Fun with Friends. A poem about riding a bicycle.",
        htmlContent: `
          <h2>My Bicycle</h2>
          <p>This poem describes the joy of riding a bicycle. It has a bell that rings “tring, tring”.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Key Words</span>
            <p>Bicycle, bell, ride, wheel, pedal.</p>
          </div>
          <p><strong>Activity:</strong> Point to the parts of a bicycle in the picture and name them.</p>
        `,
        questions: [
          {
            text: "What sound does the bicycle bell make?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Ding-dong" },
              { id: "b", text: "Tring-tring" },
              { id: "c", text: "Vroom-vroom" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem says the bell rings ‘tring, tring’.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Picture Reading",
        description: "Unit 1 – Fun with Friends. Describing a playground scene.",
        htmlContent: `
          <h2>Picture Reading</h2>
          <p>Look at the picture and talk about what the children are doing.</p>
          <ul>
            <li>Some children are playing on the swing.</li>
            <li>One child is sliding down the slide.</li>
            <li>A girl is skipping with a rope.</li>
          </ul>
          <div class="note-box note-box-amber">
            <span class="note-box-title">Activity</span>
            <p>Name three games you like to play with your friends.</p>
          </div>
        `,
        questions: [
          {
            text: "What are the children doing on the swing?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Swinging" },
              { id: "b", text: "Sliding" },
              { id: "c", text: "Skipping" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The children on the swing are swinging.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "It is Fun",
        description: "Unit 2 – Welcome to My World. Poem about playing in the rain.",
        htmlContent: `
          <h2>It is Fun</h2>
          <p>This poem describes the fun of getting wet in the rain.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Key Lines</span>
            <p>Pitter-patter, pitter-patter,<br/>Down comes the rain.</p>
          </div>
          <p><strong>New words:</strong> pitter-patter, splash, wet, umbrella.</p>
        `,
        questions: [
          {
            text: "What falls from the sky in the poem?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Snow" },
              { id: "b", text: "Rain" },
              { id: "c", text: "Leaves" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem is about rain.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Seeing without Seeing",
        description: "Unit 2 – Welcome to My World. Story about a blind girl.",
        htmlContent: `
          <h2>Seeing without Seeing</h2>
          <p>This story teaches us that we can ‘see’ the world through touch, sound, and smell even if our eyes cannot see.</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">Moral</span>
            <p>We should be kind and helpful to people with disabilities.</p>
          </div>
          <p><strong>New words:</strong> blind, touch, feel, kind.</p>
        `,
        questions: [
          {
            text: "How can a blind person ‘see’ the world?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "By using touch and sound" },
              { id: "b", text: "By using a telescope" },
              { id: "c", text: "By wearing glasses" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A blind person uses other senses like touch and hearing.",
            difficulty: DIFFICULTY_LEVELS.MEDIUM,
          },
        ],
      },
      {
        title: "Come Back Soon",
        description: "Unit 3 – Going Places. A story about a lost kite.",
        htmlContent: `
          <h2>Come Back Soon</h2>
          <p>A child flies a kite. The wind carries it away. The child calls out, “Come back soon!”</p>
          <p><strong>New words:</strong> kite, wind, fly, string.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Activity</span>
            <p>Draw a kite and colour it with your favourite colours.</p>
          </div>
        `,
        questions: [
          {
            text: "What did the child lose?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "A ball" },
              { id: "b", text: "A kite" },
              { id: "c", text: "A toy car" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The child’s kite flew away.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Between Home and School",
        description: "Unit 3 – Going Places. Observing the journey to school.",
        htmlContent: `
          <h2>Between Home and School</h2>
          <p>What do you see on the way from home to school?</p>
          <ul>
            <li>Trees, shops, and buses.</li>
            <li>People walking and children going to school.</li>
          </ul>
          <p><strong>New words:</strong> road, traffic, crossing, pavement.</p>
        `,
        questions: [
          {
            text: "What should we use to cross a road safely?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Zebra crossing" },
              { id: "b", text: "Anywhere on the road" },
              { id: "c", text: "While running" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "We should use a zebra crossing to cross the road.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "This is My Town",
        description: "Unit 3 – Going Places. Describing one’s town.",
        htmlContent: `
          <h2>This is My Town</h2>
          <p>My town has a market, a park, a school, and a hospital.</p>
          <p><strong>New words:</strong> town, market, park, hospital.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Activity</span>
            <p>Name three places in your town that you like.</p>
          </div>
        `,
        questions: [
          {
            text: "Which place is used when we are sick?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Market" },
              { id: "b", text: "Park" },
              { id: "c", text: "Hospital" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "We go to a hospital when we are sick.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "A Show of Clouds",
        description: "Unit 4 – Life Around Us. Poem about clouds.",
        htmlContent: `
          <h2>A Show of Clouds</h2>
          <p>Clouds change shape. They look like animals, mountains, and ships.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Key Lines</span>
            <p>Clouds are like a big white sheep,<br/>Floating in the sky so deep.</p>
          </div>
          <p><strong>New words:</strong> clouds, float, sky, shape.</p>
        `,
        questions: [
          {
            text: "What do clouds float in?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Water" },
              { id: "b", text: "The sky" },
              { id: "c", text: "The ground" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Clouds float in the sky.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "My Name",
        description: "Unit 4 – Life Around Us. Poem about the importance of names.",
        htmlContent: `
          <h2>My Name</h2>
          <p>Everyone has a name. Our name is special to us.</p>
          <p><strong>New words:</strong> name, special, call, identity.</p>
        `,
        questions: [
          {
            text: "What is special about you?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Your name" },
              { id: "b", text: "Your shoes" },
              { id: "c", text: "Your bag" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Our name is special to each one of us.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "The Crow",
        description: "Unit 4 – Life Around Us. Story of a thirsty crow.",
        htmlContent: `
          <h2>The Crow</h2>
          <p>A thirsty crow finds a pot with little water. It drops pebbles into the pot until the water rises. Then it drinks the water.</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">Moral</span>
            <p>Where there is a will, there is a way.</p>
          </div>
          <p><strong>New words:</strong> thirsty, pebbles, pot, clever.</p>
        `,
        questions: [
          {
            text: "How did the crow drink water?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "By dropping pebbles into the pot" },
              { id: "b", text: "By turning the pot over" },
              { id: "c", text: "By calling another crow" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The crow dropped pebbles to raise the water level.",
            difficulty: DIFFICULTY_LEVELS.MEDIUM,
          },
        ],
      },
      {
        title: "The Smart Monkey",
        description: "Unit 4 – Life Around Us. Story of a clever monkey.",
        htmlContent: `
          <h2>The Smart Monkey</h2>
          <p>A monkey uses its intelligence to solve a problem and help others.</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Moral</span>
            <p>Intelligence and quick thinking can solve difficult problems.</p>
          </div>
        `,
        questions: [
          {
            text: "What quality of the monkey is highlighted in the story?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Its strength" },
              { id: "b", text: "Its intelligence" },
              { id: "c", text: "Its speed" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The monkey is called ‘smart’ because of its intelligence.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Little Drops of Water",
        description: "Unit 5 – Harmony. Poem about saving water.",
        htmlContent: `
          <h2>Little Drops of Water</h2>
          <p>Small drops of water make big oceans. We should save every drop.</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Key Lines</span>
            <p>Little drops of water,<br/>Little grains of sand,<br/>Make the mighty ocean,<br/>And the pleasant land.</p>
          </div>
          <p><strong>New words:</strong> drops, ocean, grains, sand.</p>
        `,
        questions: [
          {
            text: "What do little drops of water make?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Rivers" },
              { id: "b", text: "Mighty oceans" },
              { id: "c", text: "Ponds" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem says little drops make the mighty ocean.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "We are all Indians",
        description: "Unit 5 – Harmony. Poem about unity in diversity.",
        htmlContent: `
          <h2>We are all Indians</h2>
          <p>We may speak different languages, wear different clothes, and eat different food, but we are all Indians.</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">Theme</span>
            <p>Unity in diversity – we are one nation.</p>
          </div>
        `,
        questions: [
          {
            text: "Despite our differences, what are we all?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Indians" },
              { id: "b", text: "Friends" },
              { id: "c", text: "Students" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The poem emphasises that we are all Indians.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // MATHEMATICS – Joyful Mathematics (11 Chapters)
  // Source: Infinity Learn & NCERT CIET Audio Book
  // ===========================================================
  {
    name: "Mathematics",
    description: "Joyful Mathematics – numbers up to 100, shapes, measurement, money, and data.",
    chapters: [
      {
        title: "A Day at the Beach",
        description: "Counting in groups (2s, 5s, 10s).",
        htmlContent: `
          <h2>A Day at the Beach</h2>
          <p>We can count things in groups to make counting faster.</p>
          <ul>
            <li>Count by 2s: 2, 4, 6, 8, 10…</li>
            <li>Count by 5s: 5, 10, 15, 20…</li>
            <li>Count by 10s: 10, 20, 30, 40…</li>
          </ul>
          <div class="note-box note-box-amber">
            <span class="note-box-title">Example</span>
            <p>If there are 3 groups of 5 shells, how many shells? 5 + 5 + 5 = 15.</p>
          </div>
        `,
        questions: [
          {
            text: "What is 5 + 5 + 5?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "10" },
              { id: "b", text: "15" },
              { id: "c", text: "20" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Three groups of five make fifteen.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Shapes Around Us",
        description: "3D shapes – cube, cuboid, cylinder, sphere, cone.",
        htmlContent: `
          <h2>Shapes Around Us</h2>
          <p>We see many solid shapes around us:</p>
          <ul>
            <li><strong>Cube</strong> – all faces are squares (like a dice).</li>
            <li><strong>Cuboid</strong> – like a brick or a book.</li>
            <li><strong>Cylinder</strong> – like a can or a pipe.</li>
            <li><strong>Sphere</strong> – like a ball.</li>
            <li><strong>Cone</strong> – like an ice-cream cone.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which shape is like a ball?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Cube" },
              { id: "b", text: "Sphere" },
              { id: "c", text: "Cylinder" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A sphere is round like a ball.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Fun with Numbers",
        description: "Numbers 1 to 100 – place value (tens and ones).",
        htmlContent: `
          <h2>Fun with Numbers</h2>
          <p>Numbers from 1 to 100 can be written using tens and ones.</p>
          <p><strong>Example:</strong> 47 = 4 tens + 7 ones = 40 + 7.</p>
          <table>
            <tr><th>Tens</th><th>Ones</th><th>Number</th></tr>
            <tr><td>2</td><td>3</td><td>23</td></tr>
            <tr><td>5</td><td>0</td><td>50</td></tr>
          </table>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Activity</span>
            <p>Write the number for 6 tens + 4 ones. (Answer: 64)</p>
          </div>
        `,
        questions: [
          {
            text: "What is 3 tens + 8 ones?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "38" },
              { id: "b", text: "83" },
              { id: "c", text: "30" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "3 tens = 30, plus 8 ones = 38.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Shadow Story (Togalu)",
        description: "2D shapes – circle, square, triangle, rectangle.",
        htmlContent: `
          <h2>Shadow Story (Togalu)</h2>
          <p>Shadows are flat shapes. Let us learn the names of flat shapes:</p>
          <ul>
            <li><strong>Circle</strong> – round, like a coin.</li>
            <li><strong>Square</strong> – four equal sides.</li>
            <li><strong>Triangle</strong> – three sides.</li>
            <li><strong>Rectangle</strong> – two long and two short sides.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which shape has three sides?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Square" },
              { id: "b", text: "Triangle" },
              { id: "c", text: "Circle" },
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
        title: "Playing with Lines",
        description: "Lines – straight, curved, slanting.",
        htmlContent: `
          <h2>Playing with Lines</h2>
          <p>There are different types of lines:</p>
          <ul>
            <li><strong>Straight lines</strong> – like the edge of a ruler.</li>
            <li><strong>Curved lines</strong> – like a banana.</li>
            <li><strong>Slanting lines</strong> – like a slide.</li>
          </ul>
          <p><strong>Activity:</strong> Draw one example of each type of line.</p>
        `,
        questions: [
          {
            text: "Which of these is a curved line?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "The edge of a book" },
              { id: "b", text: "A banana" },
              { id: "c", text: "A pencil" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A banana has a curved shape.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Decoration for Festival",
        description: "Addition and subtraction with regrouping.",
        htmlContent: `
          <h2>Decoration for Festival</h2>
          <p>Add and subtract numbers up to 99.</p>
          <p><strong>Addition:</strong> 28 + 15 = 43.</p>
          <p><strong>Subtraction:</strong> 43 – 15 = 28.</p>
          <div class="note-box note-box-amber">
            <span class="note-box-title">Tip</span>
            <p>When adding, start from the ones column. If the sum is more than 9, carry over to the tens column.</p>
          </div>
        `,
        questions: [
          {
            text: "What is 36 + 27?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "53" },
              { id: "b", text: "63" },
              { id: "c", text: "73" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "36 + 27 = 63.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Rani’s Gift",
        description: "Measurement of length, weight, and capacity.",
        htmlContent: `
          <h2>Rani’s Gift</h2>
          <p>We measure things using different units:</p>
          <ul>
            <li><strong>Length</strong> – centimetres (cm), metres (m).</li>
            <li><strong>Weight</strong> – grams (g), kilograms (kg).</li>
            <li><strong>Capacity</strong> – millilitres (ml), litres (l).</li>
          </ul>
          <p><strong>Example:</strong> A pencil is about 15 cm long. A water bottle holds 1 litre.</p>
        `,
        questions: [
          {
            text: "What unit do we use to measure the weight of a bag of rice?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Centimetres" },
              { id: "b", text: "Kilograms" },
              { id: "c", text: "Litres" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Kilograms are used to measure weight.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Grouping and Sharing",
        description: "Multiplication (repeated addition) and division (equal sharing).",
        htmlContent: `
          <h2>Grouping and Sharing</h2>
          <p><strong>Multiplication</strong> is repeated addition.</p>
          <p>4 × 3 means 4 + 4 + 4 = 12.</p>
          <p><strong>Division</strong> means sharing equally.</p>
          <p>12 ÷ 4 = 3 (12 shared among 4 gives 3 each).</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">Activity</span>
            <p>If you have 15 sweets and 3 friends, how many sweets does each get? (15 ÷ 3 = 5)</p>
          </div>
        `,
        questions: [
          {
            text: "What is 5 × 2?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "7" },
              { id: "b", text: "10" },
              { id: "c", text: "12" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "5 × 2 = 10.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Which Season is it?",
        description: "Measurement of time – days, weeks, months, hours.",
        htmlContent: `
          <h2>Which Season is it?</h2>
          <p>We measure time in different ways:</p>
          <ul>
            <li>1 day = 24 hours</li>
            <li>1 week = 7 days</li>
            <li>1 year = 12 months</li>
          </ul>
          <p><strong>Seasons:</strong> Summer, monsoon, winter.</p>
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
        title: "Fun at the Fair",
        description: "Money – identifying coins and notes, simple transactions.",
        htmlContent: `
          <h2>Fun at the Fair</h2>
          <p>We use money to buy things at the fair.</p>
          <ul>
            <li>Coins: ₹1, ₹2, ₹5, ₹10.</li>
            <li>Notes: ₹10, ₹20, ₹50, ₹100.</li>
          </ul>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Example</span>
            <p>If a toy costs ₹25 and you pay ₹50, you get ₹25 back as change.</p>
          </div>
        `,
        questions: [
          {
            text: "How much change will you get if you pay ₹20 for a ₹15 item?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "₹5" },
              { id: "b", text: "₹10" },
              { id: "c", text: "₹15" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "₹20 – ₹15 = ₹5.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Data Handling",
        description: "Pictographs and simple graphs.",
        htmlContent: `
          <h2>Data Handling</h2>
          <p>We can show information using pictures.</p>
          <p>Example: Number of fruits in a basket.</p>
          <table>
            <tr><th>Fruit</th><th>Count</th></tr>
            <tr><td>Apple</td><td>5</td></tr>
            <tr><td>Banana</td><td>3</td></tr>
            <tr><td>Mango</td><td>4</td></tr>
          </table>
          <p>Which fruit is the most? Apple (5).</p>
        `,
        questions: [
          {
            text: "If a pictograph shows 4 apples and 2 bananas, which fruit is more?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Apples" },
              { id: "b", text: "Bananas" },
              { id: "c", text: "Both are equal" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "4 apples are more than 2 bananas.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // HINDI – Sarangi (Selected chapters from Unit 1 & 2)
  // Source: Infinity Learn & NCERT CIET Audio Book
  // ===========================================================
  {
    name: "Hindi",
    description: "Sarangi – stories, poems, and basic Hindi grammar.",
    chapters: [
      {
        title: "सीमा की दादी",
        description: "Unit 1 – Parichay. Story about Seema’s grandmother.",
        htmlContent: `
          <h2>सीमा की दादी</h2>
          <p>सीमा की दादी बहुत प्यारी हैं। वे सीमा को कहानियाँ सुनाती हैं।</p>
          <div class="note-box note-box-blue">
            <span class="note-box-title">शब्दार्थ</span>
            <p>दादी – grandmother, कहानी – story, प्यार – love.</p>
          </div>
          <p><strong>गतिविधि:</strong> अपनी दादी या नानी के बारे में दो वाक्य लिखो।</p>
        `,
        questions: [
          {
            text: "सीमा को कौन कहानियाँ सुनाती हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "माँ" },
              { id: "b", text: "दादी" },
              { id: "c", text: "शिक्षक" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "सीमा की दादी उसे कहानियाँ सुनाती हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "सहेज",
        description: "Unit 1 – Parichay. Poem about saving things.",
        htmlContent: `
          <h2>सहेज</h2>
          <p>यह कविता चीज़ों को सहेजने के बारे में है। हमें अपनी चीज़ों की देखभाल करनी चाहिए।</p>
        `,
        questions: [
          {
            text: "हमें अपनी चीज़ों का क्या करना चाहिए?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "फेंक देना चाहिए" },
              { id: "b", text: "सहेज कर रखना चाहिए" },
              { id: "c", text: "खो देना चाहिए" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "हमें चीज़ों को सहेज कर रखना चाहिए।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "माला की चाँदी की पायल",
        description: "Unit 1 – Parichay. Story about Mala’s silver anklet.",
        htmlContent: `
          <h2>माला की चाँदी की पायल</h2>
          <p>माला की चाँदी की पायल खो गई। सबने मिलकर उसे ढूँढा।</p>
          <div class="note-box note-box-violet">
            <span class="note-box-title">शिक्षा</span>
            <p>मिलकर काम करने से कठिन समस्याएँ भी हल हो जाती हैं।</p>
          </div>
        `,
        questions: [
          {
            text: "माला की क्या खो गई थी?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "चाँदी की पायल" },
              { id: "b", text: "सोने की अंगूठी" },
              { id: "c", text: "हीरे का हार" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "माला की चाँदी की पायल खो गई थी।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "माँ",
        description: "Unit 1 – Parichay. Poem about mother.",
        htmlContent: `
          <h2>माँ</h2>
          <p>माँ सबसे प्यारी होती है। वह हमारा ख्याल रखती है।</p>
        `,
        questions: [
          {
            text: "माँ हमारा कैसे ख्याल रखती है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "प्यार से" },
              { id: "b", text: "डाँट कर" },
              { id: "c", text: "अकेला छोड़ कर" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "माँ प्यार से हमारा ख्याल रखती है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "बहूरानी और मैं",
        description: "Unit 1 – Parichay. Story about a daughter-in-law.",
        htmlContent: `
          <h2>बहूरानी और मैं</h2>
          <p>यह कहानी परिवार में आपसी तालमेल और समझ के बारे में है।</p>
        `,
        questions: [
          {
            text: "कहानी में किसके बीच की बातचीत है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "बहूरानी और बच्चे" },
              { id: "b", text: "दो दोस्तों" },
              { id: "c", text: "शिक्षक और छात्र" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "कहानी बहूरानी और घर के बच्चों के बीच की है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "घंटी",
        description: "Unit 1 – Parichay. Story about a bell.",
        htmlContent: `
          <h2>घंटी</h2>
          <p>घंटी बजने पर सबको पता चलता है कि समय हो गया है।</p>
        `,
        questions: [
          {
            text: "घंटी बजने से क्या पता चलता है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "समय हो गया है" },
              { id: "b", text: "खाना बन गया है" },
              { id: "c", text: "बारिश हो रही है" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "घंटी बजने से समय का संकेत मिलता है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "टिल्लू जी",
        description: "Unit 1 – Parichay. Story about a clever character named Tillu.",
        htmlContent: `
          <h2>टिल्लू जी</h2>
          <p>टिल्लू जी बहुत चतुर हैं। वे हर समस्या का हल निकाल लेते हैं।</p>
        `,
        questions: [
          {
            text: "टिल्लू जी कैसे हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "चतुर" },
              { id: "b", text: "आलसी" },
              { id: "c", text: "डरपोक" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "टिल्लू जी चतुर हैं।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "तीन दोस्त",
        description: "Unit 2 – Tan Hi Tan. Story about three friends.",
        htmlContent: `
          <h2>तीन दोस्त</h2>
          <p>तीन दोस्त मिलकर रहते थे। वे एक-दूसरे की मदद करते थे।</p>
          <div class="note-box note-box-emerald">
            <span class="note-box-title">शिक्षा</span>
            <p>सच्चे दोस्त मुश्किल समय में काम आते हैं।</p>
          </div>
        `,
        questions: [
          {
            text: "कहानी में कितने दोस्त हैं?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "दो" },
              { id: "b", text: "तीन" },
              { id: "c", text: "चार" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "कहानी का शीर्षक ‘तीन दोस्त’ है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "दुनिया रंग-बिरंगी",
        description: "Unit 2 – Tan Hi Tan. Poem about the colourful world.",
        htmlContent: `
          <h2>दुनिया रंग-बिरंगी</h2>
          <p>दुनिया में अलग-अलग रंग हैं। हर रंग की अपनी सुंदरता है।</p>
        `,
        questions: [
          {
            text: "दुनिया कैसी है?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "रंग-बिरंगी" },
              { id: "b", text: "काली" },
              { id: "c", text: "सफ़ेद" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "कविता के अनुसार दुनिया रंग-बिरंगी है।",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
    ],
  },

  // ===========================================================
  // EVS – 13 Chapters (Themes: Myself, Family, Food, Plants & Animals, Surroundings)
  // Source: Infinity Learn EVS Syllabus 2026-27
  // ===========================================================
  {
    name: "EVS",
    description: "Environmental Studies – self, family, health, nature, and neighbourhood.",
    chapters: [
      {
        title: "The Invention of the Wheel",
        description: "How the wheel changed the way we travel and work.",
        htmlContent: `
          <h2>The Invention of the Wheel</h2>
          <p>The wheel is one of the most important inventions. It helps us move things easily.</p>
          <ul>
            <li>Wheels are used in bicycles, cars, and carts.</li>
            <li>They make travel faster and carrying loads easier.</li>
          </ul>
        `,
        questions: [
          {
            text: "What does a wheel help us do?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Move things easily" },
              { id: "b", text: "Fly in the air" },
              { id: "c", text: "Swim in water" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Wheels make moving and carrying things easier.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Good Habits",
        description: "Daily habits that keep us healthy.",
        htmlContent: `
          <h2>Good Habits</h2>
          <p>Good habits keep us healthy and happy:</p>
          <ul>
            <li>Brush your teeth twice a day.</li>
            <li>Wash your hands before eating.</li>
            <li>Take a bath daily.</li>
            <li>Exercise and play outdoors.</li>
          </ul>
        `,
        questions: [
          {
            text: "When should we wash our hands?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Before eating" },
              { id: "b", text: "After playing only" },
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
        title: "Means of Communication",
        description: "How we talk to people far away – letters, phones, internet.",
        htmlContent: `
          <h2>Means of Communication</h2>
          <p>We use different ways to communicate:</p>
          <ul>
            <li><strong>Letter</strong> – written message sent by post.</li>
            <li><strong>Telephone</strong> – talking to someone far away.</li>
            <li><strong>Internet</strong> – email, video calls.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which of these is a means of communication?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Bicycle" },
              { id: "b", text: "Letter" },
              { id: "c", text: "Umbrella" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A letter is used to communicate.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Clothes",
        description: "Types of clothes for different seasons and occasions.",
        htmlContent: `
          <h2>Clothes</h2>
          <p>We wear different clothes for different reasons:</p>
          <ul>
            <li>Summer – cotton clothes to stay cool.</li>
            <li>Winter – woollen clothes to stay warm.</li>
            <li>Rainy – raincoat to stay dry.</li>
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
            explanation: "Woollen clothes keep us warm in winter.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "World Around Me",
        description: "Neighbourhood, helpers, and places near our home.",
        htmlContent: `
          <h2>World Around Me</h2>
          <p>Around our home we see many people and places:</p>
          <ul>
            <li>People who help us – doctor, teacher, police officer, postman.</li>
            <li>Places – market, park, school, hospital.</li>
          </ul>
        `,
        questions: [
          {
            text: "Who helps us when we are sick?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Postman" },
              { id: "b", text: "Doctor" },
              { id: "c", text: "Carpenter" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A doctor treats us when we are sick.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Get to Know Me",
        description: "All about myself – name, family, likes, and dislikes.",
        htmlContent: `
          <h2>Get to Know Me</h2>
          <p>I am special. I have a name, a family, and things I like.</p>
          <p><strong>Activity:</strong> Write three things you like and one thing you do not like.</p>
        `,
        questions: [
          {
            text: "What makes you special?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Your name and your qualities" },
              { id: "b", text: "Your clothes" },
              { id: "c", text: "Your toys" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Our name and qualities make us special.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Understanding Directions",
        description: "North, south, east, west; left and right.",
        htmlContent: `
          <h2>Understanding Directions</h2>
          <p>We use directions to find places:</p>
          <ul>
            <li><strong>North</strong> – forward if you face the rising sun.</li>
            <li><strong>South</strong> – behind you.</li>
            <li><strong>East</strong> – direction of sunrise.</li>
            <li><strong>West</strong> – direction of sunset.</li>
          </ul>
          <div class="note-box note-box-blue">
            <span class="note-box-title">Tip</span>
            <p>The sun rises in the east and sets in the west.</p>
          </div>
        `,
        questions: [
          {
            text: "In which direction does the sun rise?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "West" },
              { id: "b", text: "East" },
              { id: "c", text: "North" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "The sun rises in the east.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Houses",
        description: "Types of houses and materials used.",
        htmlContent: `
          <h2>Houses</h2>
          <p>People live in different types of houses:</p>
          <ul>
            <li><strong>Kutcha house</strong> – made of mud, straw.</li>
            <li><strong>Pucca house</strong> – made of bricks, cement.</li>
          </ul>
          <p>We must keep our house clean.</p>
        `,
        questions: [
          {
            text: "Which house is made of bricks and cement?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Kutcha house" },
              { id: "b", text: "Pucca house" },
              { id: "c", text: "Tent" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A pucca house is made of bricks and cement.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Services in the Neighbourhood",
        description: "Post office, police station, hospital, bank.",
        htmlContent: `
          <h2>Services in the Neighbourhood</h2>
          <p>Our neighbourhood has many services:</p>
          <ul>
            <li><strong>Post office</strong> – sends letters and parcels.</li>
            <li><strong>Police station</strong> – keeps us safe.</li>
            <li><strong>Hospital</strong> – treats sick people.</li>
            <li><strong>Bank</strong> – keeps our money safe.</li>
          </ul>
        `,
        questions: [
          {
            text: "Where do we go to send a letter?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Bank" },
              { id: "b", text: "Post office" },
              { id: "c", text: "Police station" },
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
        title: "Time",
        description: "Telling time – hours, days, weeks, months.",
        htmlContent: `
          <h2>Time</h2>
          <p>We measure time using clocks and calendars.</p>
          <ul>
            <li>1 day = 24 hours</li>
            <li>1 week = 7 days</li>
            <li>1 year = 12 months</li>
          </ul>
        `,
        questions: [
          {
            text: "How many months are there in a year?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "10" },
              { id: "b", text: "11" },
              { id: "c", text: "12" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "A year has 12 months.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Air, Water, Food, Shelter",
        description: "Basic needs of life.",
        htmlContent: `
          <h2>Air, Water, Food, Shelter</h2>
          <p>All living things need four basic things:</p>
          <ul>
            <li><strong>Air</strong> – to breathe.</li>
            <li><strong>Water</strong> – to drink and stay clean.</li>
            <li><strong>Food</strong> – to get energy.</li>
            <li><strong>Shelter</strong> – a safe place to live.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which of these is a basic need?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Television" },
              { id: "b", text: "Air" },
              { id: "c", text: "Video game" },
            ],
            correctAnswers: ["b"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Air is a basic need for survival.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Means of Transport",
        description: "Land, water, and air transport.",
        htmlContent: `
          <h2>Means of Transport</h2>
          <p>We use different vehicles to travel:</p>
          <ul>
            <li><strong>Land</strong> – bicycle, bus, train.</li>
            <li><strong>Water</strong> – boat, ship.</li>
            <li><strong>Air</strong> – aeroplane, helicopter.</li>
          </ul>
        `,
        questions: [
          {
            text: "Which vehicle travels in the air?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Bus" },
              { id: "b", text: "Boat" },
              { id: "c", text: "Aeroplane" },
            ],
            correctAnswers: ["c"],
            marks: 1,
            negativeMarks: 0,
            explanation: "An aeroplane travels in the air.",
            difficulty: DIFFICULTY_LEVELS.EASY,
          },
        ],
      },
      {
        title: "Our Family",
        description: "Family members and relationships.",
        htmlContent: `
          <h2>Our Family</h2>
          <p>A family has parents, children, and sometimes grandparents.</p>
          <p>We love, respect, and help each other in a family.</p>
        `,
        questions: [
          {
            text: "Who all are part of a family?",
            type: QUESTION_TYPES.MCQ,
            options: [
              { id: "a", text: "Parents and children" },
              { id: "b", text: "Only friends" },
              { id: "c", text: "Neighbours" },
            ],
            correctAnswers: ["a"],
            marks: 1,
            negativeMarks: 0,
            explanation: "Parents and children form a family.",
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
async function seedClass2() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB for Class 2 seed.");

  const { org, teacher } = await getApexContext();

  // Upsert Class 2 (never deletes anything)
  const clsDoc = await ClassModel.findOneAndUpdate(
    { organizationId: org._id, slug: "class-2" },
    {
      organizationId: org._id,
      name: "Class 2",
      slug: "class-2",
      description:
        "Foundational stage – English (Mridang), Mathematics (Joyful Mathematics), Hindi (Sarangi), EVS, and GK.",
      status: ENTITY_STATUS.ACTIVE,
      order: 2,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );
  console.log(`✅ Class 2 upserted: ${clsDoc._id}`);

  // Enroll the primary demo student in Class 2 (if the student exists)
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
  for (const subSpec of CLASS2_CURRICULUM) {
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
        order: CLASS2_CURRICULUM.indexOf(subSpec) + 1,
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
            title: `Class 2 ${subSpec.name} — ${chSpec.title} Quiz`,
          },
          {
            organizationId: org._id,
            title: `Class 2 ${subSpec.name} — ${chSpec.title} Quiz`,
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
      text: "How many colours are there in the Indian flag?",
      options: [
        { id: "a", text: "Two" },
        { id: "b", text: "Three" },
        { id: "c", text: "Four" },
      ],
      correctAnswers: ["b"],
      explanation: "The Indian flag has three colours: saffron, white, and green.",
    },
    {
      text: "Which festival is called the festival of colours?",
      options: [
        { id: "a", text: "Diwali" },
        { id: "b", text: "Holi" },
        { id: "c", text: "Eid" },
      ],
      correctAnswers: ["b"],
      explanation: "Holi is the festival of colours.",
    },
    {
      text: "Which is the largest land animal?",
      options: [
        { id: "a", text: "Elephant" },
        { id: "b", text: "Lion" },
        { id: "c", text: "Giraffe" },
      ],
      correctAnswers: ["a"],
      explanation: "The elephant is the largest land animal.",
    },
    {
      text: "What do we call a person who flies an aeroplane?",
      options: [
        { id: "a", text: "Driver" },
        { id: "b", text: "Pilot" },
        { id: "c", text: "Captain" },
      ],
      correctAnswers: ["b"],
      explanation: "A person who flies an aeroplane is called a pilot.",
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
      title: "Class 2 General Knowledge — Starter Test",
    },
    {
      organizationId: org._id,
      title: "Class 2 General Knowledge — Starter Test",
      description: "Basic GK questions for Class 2.",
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

  console.log("✅ Class 2 seeding complete (upsert‑only).");
  console.log("   No existing data was deleted.");
  await mongoose.disconnect();
}

seedClass2().catch((err) => {
  console.error("Class 2 seed failed:", err);
  process.exit(1);
});