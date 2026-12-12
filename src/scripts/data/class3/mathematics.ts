import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS3_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "Maths Mela (NCERT Class 3) — Complete primary mathematics covering number names, 3D/2D shapes, hundreds place value, mental addition & subtraction, fractions, capacity/weight, time, and data handling across all 14 chapters.",
  books: [
    {
      title: "Class 3 Maths Mela — Complete Concept & Formula Handbook",
      author: "EduPulse Mathematics Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Downloadable PDF guide covering place value up to 999, addition/subtraction strategies, 2D & 3D shapes, halves and quarters, measurement units, clock reading, calendar, and data pictographs across Chapters 1 to 14 of Class 3 Maths Mela.",
      fileName: "class3-maths-mela-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Numbers, Place Value & Shapes (Ch. 1 - 7)",
          lines: [
            "1. What's in a Name?: Tally counting, matching objects one-to-one, comparing letter counts.",
            "2. Toy Joy: 3D shapes (Cube, Cuboid, Cylinder, Cone, Sphere) - faces, flat vs curved surfaces.",
            "3. Double Century: 1 Century = 100; Double Century = 200. Number pairs summing to 100 (70+30, 64+36).",
            "4. Vacation with My Nani Maa: Number line jumps (+10, +100), estimating sums & differences.",
            "5. Fun with Shapes: 2D shapes (Triangle 3 sides, Square 4 equal sides, Rectangle 4 sides, Circle 0 corners), tangram.",
            "6. House of Hundreds - I: Place value H-T-O (e.g., 348 = 300 + 40 + 8), comparing 3-digit numbers.",
            "7. Raksha Bandhan: Equal grouping (multiplication readiness) and repeated addition (4 x 5 = 5+5+5+5).",
          ],
        },
        {
          heading: "Part II: Fractions, Measurement, Time & Data (Ch. 8 - 14)",
          lines: [
            "8. Fair Share: Equal parts - Half (1/2 = 1 out of 2 equal parts), Quarter (1/4), Three-quarters (3/4).",
            "9. House of Hundreds - II: Numbers up to 1000, skip counting by 10s, 50s, 100s, odd and even numbers.",
            "10. Fun at Class Party!: Measuring length in centimetres (cm) and metres (m); 1 m = 100 cm.",
            "11. Filling and Lifting: Capacity in litres (L) and millilitres (mL); Mass/weight in kilograms (kg) and grams (g).",
            "12. Give and Take: 3-digit addition with carry-over and subtraction with borrowing/regrouping.",
            "13. Time Goes On: Reading clocks (hour & minute hands), 1 hour = 60 min, 1 day = 24 hours, calendar months.",
            "14. The Surajkund Fair: Symmetry (mirror halves), patterns, and data handling with pictographs & tables.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 3 Mathematics — Maths Mela Term I Unit Exam (Ch. 1–7)",
      description:
        "Comprehensive Term I test covering Counting, 3D & 2D Shapes, Double Century, Mental Math, House of Hundreds I, and Equal Grouping.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "What’s in a Name?",
        "Toy Joy",
        "Double Century",
        "Vacation with My Nani Maa",
        "Fun with Shapes",
        "House of Hundreds – I",
        "Raksha Bandhan",
      ],
    },
    {
      title: "Class 3 Mathematics — Maths Mela Term II Unit Exam (Ch. 8–14)",
      description:
        "Comprehensive Term II test covering Fair Share (Fractions), Hundreds II, Length, Weight & Capacity, 3-digit Give & Take, Time/Calendar, and Surajkund Fair.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Fair Share",
        "House of Hundreds – II",
        "Fun at Class Party!",
        "Filling and Lifting",
        "Give and Take",
        "Time Goes On",
        "The Surajkund Fair",
      ],
    },
  ],
  chapters: [
    {
      title: "What’s in a Name?",
      description:
        "Ch. 1 — Counting objects without counting numbers aloud using one-to-one matching, grouping, and comparing letter counts in names.",
      htmlContent: `
        <h2>1. Learning Objectives & Real-Life Context</h2>
        <p>Before people invented written number symbols, how did shepherds keep track of their sheep? By matching <strong>one pebble for every sheep</strong>! In Chapter 1 of <em>Maths Mela</em>, we explore counting by pairing, tallying, and comparing how many letters appear in friends' names.</p>
        <ul>
          <li>Match items <strong>one-to-one</strong> to compare quantities without losing count.</li>
          <li>Count and compare the number of letters in words and names.</li>
          <li>Group objects into tens or pairs for fast, error-free counting.</li>
        </ul>

        <h2>2. Counting Strategies Table</h2>
        <table>
          <thead>
            <tr>
              <th>Method</th>
              <th>How It Works</th>
              <th>Best Used For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">One-to-One Matching</span></td>
              <td>Pair 1 pebble/mark with 1 animal or object</td>
              <td>Checking if any animal is missing</td>
            </tr>
            <tr>
              <td><span class="note-formula">Letter Counting</span></td>
              <td>Count each letter in a name from left to right</td>
              <td>Finding longest &amp; shortest names</td>
            </tr>
            <tr>
              <td><span class="note-formula">Grouping by 2s or 5s</span></td>
              <td>Bundle sticks in 5s or pairs before adding</td>
              <td>Counting larger collections quickly</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Core Concept — Comparing Lengths of Names</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Same Number of Letters vs Different Names</span>
          <p>Two totally different names can have the exact same letter count! For example, <span class="note-formula">ANITA</span> (5 letters) and <span class="note-formula">ROHAN</span> (5 letters) have equal letter counts.</p>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Shepherd's Pebble Check</span>
          <p><strong>Problem:</strong> Deba keeps 1 pebble in his pocket for each goat leaving the shed. In the evening, 18 goats return, and he puts 1 pebble back in a jar for each goat. Two pebbles remain left over in his pocket. How many goats went out in the morning?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Pebbles put into the jar for returning goats = <strong>18</strong>.</li>
            <li>Pebbles still left in Deba's pocket = <strong>2</strong> (meaning 2 goats have not returned yet).</li>
            <li>Total goats in the morning = <span class="note-formula">18 + 2 = 20 goats</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Comparing Letter Counts</span>
          <p><strong>Problem:</strong> Count the letters in <em>KABIR, MEERA, PRIYA, OM, SURYA</em>. Which name is shortest and how many have 5 letters?</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>KABIR = 5, MEERA = 5, PRIYA = 5, OM = 2, SURYA = 5.</li>
            <li>Shortest name = <strong>OM</strong> (2 letters).</li>
            <li>Number of 5-letter names = <strong>4 names</strong>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Grouping Objects</span>
          <p><strong>Problem:</strong> Ria has 4 bundles of 5 crayons each and 3 loose crayons. How many crayons does she have in all?</p>
          <p><strong>Solution:</strong> 4 bundles of 5 = <span class="note-formula">5 + 5 + 5 + 5 = 20</span>. Add 3 loose crayons: <span class="note-formula">20 + 3 = 23 crayons</span>.</p>
        </div>

        <h2>5. Common Mistakes & Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid Double-Counting!</span>
          <p>When counting letters in a long word or objects in a scattered picture, touch or tick each item once as you count so none are skipped or counted twice.</p>
        </div>
      `,
      questions: [
        {
          text: "How many letters are in the name 'CHANDRAYAAN'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9" },
            { id: "b", text: "10" },
            { id: "c", text: "11" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Counting C-H-A-N-D-R-A-Y-A-A-N gives 11 letters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A farmer had 1 pebble for every cow. At sunset, 14 cows came back and 3 pebbles stayed in his bag. How many cows went out in the morning?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11" },
            { id: "b", text: "14" },
            { id: "c", text: "17" },
            { id: "d", text: "18" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "14 returned + 3 missing (leftover pebbles) = 17 cows went out in the morning.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Two different names like 'ANITA' and 'ROHAN' can have the exact same number of letters.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "ANITA has 5 letters and ROHAN also has 5 letters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL names that have exactly 4 letters:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "NEHA" },
            { id: "b", text: "AMAN" },
            { id: "c", text: "RIYA" },
            { id: "d", text: "KAVITA" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "NEHA (4), AMAN (4), and RIYA (4) each have 4 letters, while KAVITA has 6 letters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many letters are in the word 'MATHEMATICS'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9" },
            { id: "b", text: "10" },
            { id: "c", text: "11" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Counting M-A-T-H-E-M-A-T-I-C-S from left to right gives 11 letters.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Ria has 4 bundles of 5 crayons each and 3 loose crayons. How many crayons does she have in all?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12" },
            { id: "b", text: "20" },
            { id: "c", text: "23" },
            { id: "d", text: "25" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "4 bundles of 5 = 5 + 5 + 5 + 5 = 20 crayons. Adding 3 loose crayons gives 20 + 3 = 23 crayons.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Deba keeps 1 pebble for every goat leaving his shed. In the evening, 21 goats return and 4 pebbles stay in his pocket. How many goats went out in the morning?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "17" },
            { id: "b", text: "21" },
            { id: "c", text: "25" },
            { id: "d", text: "26" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "21 goats returned and 4 leftover pebbles mean 4 goats have not returned yet. Total in the morning = 21 + 4 = 25 goats.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The name 'SURYA' has fewer letters than the name 'MEERA'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! S-U-R-Y-A has 5 letters and M-E-E-R-A also has 5 letters, so they have the exact same number of letters.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL names that have exactly 5 letters:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "KABIR" },
            { id: "b", text: "MEERA" },
            { id: "c", text: "PRIYA" },
            { id: "d", text: "OM" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "KABIR (5), MEERA (5), and PRIYA (5) each have 5 letters, while OM has 2 letters.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Toy Joy",
      description:
        "Ch. 2 — Exploring 3D solid shapes (cubes, cuboids, cylinders, cones, spheres) through familiar toys and building blocks.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Look closely at a ball, a dice, a birthday cap, a toothpaste box, and a steel glass. Every toy or everyday object occupies space and has a <strong>3D (three-dimensional) shape</strong>! In <em>Toy Joy</em>, we learn to identify 3D solids and compare which shapes <strong>roll</strong>, <strong>slide</strong>, or <strong>stack</strong>.</p>
        <ul>
          <li>Identify <strong>Cube, Cuboid, Cylinder, Cone,</strong> and <strong>Sphere</strong>.</li>
          <li>Distinguish between <strong>flat faces</strong>, <strong>curved surfaces</strong>, <strong>edges</strong>, and <strong>corners (vertices)</strong>.</li>
          <li>Predict whether a solid will roll, slide, or stack in a tower.</li>
        </ul>

        <h2>2. 3D Solid Shapes Properties Table</h2>
        <table>
          <thead>
            <tr>
              <th>3D Shape</th>
              <th>Surface Type</th>
              <th>Rolls or Slides?</th>
              <th>Toy / Everyday Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Cube</span></td>
              <td>6 equal flat square faces, 8 corners</td>
              <td>Slides &amp; stacks easily</td>
              <td>Ludo dice, Rubik's cube, ice cube</td>
            </tr>
            <tr>
              <td><span class="note-formula">Cuboid</span></td>
              <td>6 flat rectangular faces, 8 corners</td>
              <td>Slides &amp; stacks easily</td>
              <td>Shoebox, book, duster, brick</td>
            </tr>
            <tr>
              <td><span class="note-formula">Sphere</span></td>
              <td>1 curved surface, 0 corners</td>
              <td>Rolls in all directions</td>
              <td>Football, marble, laddoo, globe</td>
            </tr>
            <tr>
              <td><span class="note-formula">Cylinder</span></td>
              <td>2 flat circular ends + 1 curved side</td>
              <td>Both rolls (sideways) &amp; slides (upright)</td>
              <td>Drum, chalk piece, pencil cell, tin can</td>
            </tr>
            <tr>
              <td><span class="note-formula">Cone</span></td>
              <td>1 flat circular base + 1 curved side + 1 tip</td>
              <td>Rolls around its tip &amp; slides on base</td>
              <td>Birthday party hat, ice-cream cone, funnel</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Key Rule — Rolling vs Sliding</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Do Some Toys Roll and Others Slide?</span>
          <p>Objects with a <strong>curved surface</strong> (sphere, cylinder on its side, cone) can <strong>roll</strong>. Objects with <strong>flat faces</strong> (cube, cuboid, upright cylinder) can <strong>slide</strong> and <strong>stack</strong> into tall towers!</p>
        </div>

        <h2>4. Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Building a Toy Rocket</span>
          <p><strong>Problem:</strong> Jaya builds a toy rocket using one cylinder, one cone, and four small cubes at the base. Where should each shape go?</p>
          <p><strong>Solution:</strong> Place the <strong>cubes</strong> at the bottom (flat faces make a steady base), the <strong>cylinder</strong> upright in the middle (flat circular ends stack neatly), and the <strong>cone</strong> on top as the pointed nose!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Counting Faces & Corners of a Dice</span>
          <p><strong>Problem:</strong> A Ludo dice is a cube. How many flat faces, edges, and corners does it have?</p>
          <p><strong>Solution:</strong> A cube has <strong>6 flat square faces</strong> (numbered 1 to 6 on a dice), <strong>12 edges</strong>, and <strong>8 corners</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Shape That Both Rolls and Slides</span>
          <p><strong>Problem:</strong> Give an example of a toy shape that can both roll and slide, and explain why.</p>
          <p><strong>Solution:</strong> A <strong>cylinder</strong> (such as a toy drum or wooden roller) slides when placed on its flat circular bottom and rolls when laid on its curved side.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Circle vs Sphere</span>
          <p>A coin or bangle drawn flat on paper is a 2D <strong>circle</strong>, whereas a solid ball like a cricket ball or orange is a 3D <strong>sphere</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "Which 3D shape has 6 equal flat square faces and 8 corners?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sphere" },
            { id: "b", text: "Cone" },
            { id: "c", text: "Cube" },
            { id: "d", text: "Cylinder" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A cube (such as a Ludo dice) has 6 equal square faces, 12 edges, and 8 corners.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which solid shape can BOTH roll on its curved side and slide on its flat circular base?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cylinder" },
            { id: "b", text: "Cube" },
            { id: "c", text: "Cuboid" },
            { id: "d", text: "Sphere" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A cylinder has flat circular faces at both ends (so it slides) and a curved surface around the middle (so it rolls).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A sphere (like a football) can easily be stacked one on top of another into a tall tower.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A sphere has no flat faces, so balls roll off instead of stacking.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL objects that have a cuboid shape:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A brick" },
            { id: "b", text: "A matchbox" },
            { id: "c", text: "A shoebox" },
            { id: "d", text: "A cricket ball" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A brick, matchbox, and shoebox all have 6 rectangular flat faces (cuboids), whereas a cricket ball is a sphere.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which 3D shape has 1 flat circular base, 1 curved surface, and 1 pointed tip (like a birthday party hat)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cube" },
            { id: "b", text: "Cone" },
            { id: "c", text: "Sphere" },
            { id: "d", text: "Cuboid" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A cone has 1 flat circular base, 1 curved side, and 1 pointed tip.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many edges does a cube-shaped Ludo dice have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 edges" },
            { id: "b", text: "8 edges" },
            { id: "c", text: "12 edges" },
            { id: "d", text: "4 edges" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A cube has 6 flat square faces, 8 corners, and 12 straight edges.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Jaya builds a steady toy rocket using 4 cubes, 1 cylinder, and 1 cone. Which arrangement works BEST?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cone at the bottom tip, cubes in the middle" },
            { id: "b", text: "Cubes as the flat base, cylinder upright in the middle, and cone on top as the nose" },
            { id: "c", text: "Cylinder lying sideways under 4 cubes" },
            { id: "d", text: "Cone upside down under the cylinder" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Flat-faced cubes form a steady base, the upright cylinder stacks cleanly on top, and the pointed cone finishes the rocket nose.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A flat coin or bangle drawn on paper is a 2D circle, whereas a solid cricket ball is a 3D sphere.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Circles are flat 2D shapes on paper, while solid balls are 3D spheres.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL 3D objects that can ROLL because they have a curved surface:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A football (sphere)" },
            { id: "b", text: "A toy drum laid on its side (cylinder)" },
            { id: "c", text: "An ice-cream cone (cone)" },
            { id: "d", text: "A wooden brick (cuboid)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Spheres, cylinders on their curved side, and cones have curved surfaces and can roll; a brick has only flat faces.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Double Century",
      description:
        "Ch. 3 — Building 100 (Century) and 200 (Double Century), number bonds to 100, and jumping on the 100-chart.",
      htmlContent: `
        <h2>1. Learning Objectives & Cricket Connection</h2>
        <p>In cricket, scoring <strong>100 runs</strong> is called a <strong>Century</strong>, and scoring <strong>200 runs</strong> is a <strong>Double Century</strong>! In Chapter 3, we explore numbers from 100 to 200, learn pairs that make 100, and practice skip-counting by 10s.</p>
        <ul>
          <li>Understand <strong>1 Century = 100</strong> and <strong>Double Century = 200</strong>.</li>
          <li>Calculate how many more runs are needed to reach 100 or 200.</li>
          <li>Write number names and expanded forms for numbers between 101 and 200.</li>
        </ul>

        <h2>2. Century & Double Century Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Term / Score</th>
              <th>Numeric Value</th>
              <th>Expanded Form</th>
              <th>Runs Needed for 200</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Half Century</span></td>
              <td>50</td>
              <td>5 tens + 0 ones</td>
              <td>150 more runs</td>
            </tr>
            <tr>
              <td><span class="note-formula">Century</span></td>
              <td>100</td>
              <td>1 hundred + 0 tens + 0 ones</td>
              <td>100 more runs</td>
            </tr>
            <tr>
              <td><span class="note-formula">150 Runs</span></td>
              <td>150</td>
              <td>100 + 50</td>
              <td>50 more runs</td>
            </tr>
            <tr>
              <td><span class="note-formula">Double Century</span></td>
              <td>200</td>
              <td>2 hundreds</td>
              <td>0 (Target reached!)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Number Bonds Making 100</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Quick Mental Trick to Make 100</span>
          <p>To find what adds to 100 from a 2-digit number like <span class="note-formula">64</span>: make the ones digit add to <strong>10</strong> (<span class="note-formula">4 + 6 = 10</span>) and the tens digit add to <strong>9</strong> (<span class="note-formula">6 + 3 = 9</span>) &rarr; <span class="note-formula">64 + 36 = 100</span>!</p>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Reaching a Century</span>
          <p><strong>Problem:</strong> Dhoni is batting at <strong>86 runs</strong>. How many more runs does he need to complete a century (100)?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Jump from 86 to the next ten (90): <span class="note-formula">86 + 4 = 90</span>.</li>
            <li>Jump from 90 to 100: <span class="note-formula">90 + 10 = 100</span>.</li>
            <li>Total runs needed = <span class="note-formula">4 + 10 = 14 runs</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Reaching a Double Century</span>
          <p><strong>Problem:</strong> Smriti scored <strong>175 runs</strong>. How many more runs does she need for a double century (200)?</p>
          <p><strong>Solution:</strong> <span class="note-formula">200 - 175 = 25 runs</span> (or jump <span class="note-formula">175 + 5 = 180</span>, then <span class="note-formula">180 + 20 = 200</span>, so <span class="note-formula">5 + 20 = 25</span>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Two Ways to Write 148</span>
          <p><strong>Problem:</strong> Write <strong>148</strong> in words and in expanded form.</p>
          <p><strong>Solution:</strong> Words: <strong>One hundred forty-eight</strong>. Expanded form: <span class="note-formula">100 + 40 + 8</span> (1 hundred, 4 tens, 8 ones).</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out When Making 100!</span>
          <p>Many students mistakenly write <span class="note-formula">64 + 46 = 100</span> (because 6+4=10 and 4+6=10). Check carefully: <span class="note-formula">64 + 46 = 110</span>! The correct partner is <strong>36</strong>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Double Century — Mental Bonds to 100 & 200 Sheet",
          description: "Quick practice sheet for century pairs and skip-counting up to 200.",
          htmlContent: `
            <h2>Century Pairs Quick Sheet</h2>
            <ul>
              <li><span class="note-formula">90 + 10 = 100</span> | <span class="note-formula">75 + 25 = 100</span> | <span class="note-formula">55 + 45 = 100</span></li>
              <li><span class="note-formula">100 + 100 = 200</span> (Double Century) | <span class="note-formula">150 + 50 = 200</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A batter has scored 83 runs. How many more runs are needed to complete a century (100)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "13" },
            { id: "b", text: "17" },
            { id: "c", text: "27" },
            { id: "d", text: "7" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "83 + 7 = 90, and 90 + 10 = 100. So 7 + 10 = 17 more runs are needed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which number equals 'One hundred ninety-six'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "169" },
            { id: "b", text: "196" },
            { id: "c", text: "916" },
            { id: "d", text: "1096" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1 hundred + 9 tens + 6 ones = 196.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A double century equals 200 runs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "One century is 100, so double of 100 is 200.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL pairs of numbers whose sum is exactly 100:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "65 + 35" },
            { id: "b", text: "72 + 28" },
            { id: "c", text: "46 + 64" },
            { id: "d", text: "51 + 49" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "65+35=100, 72+28=100, 51+49=100; whereas 46+64=110.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How many runs equal a Half Century in cricket?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "25 runs" },
            { id: "b", text: "50 runs" },
            { id: "c", text: "100 runs" },
            { id: "d", text: "150 runs" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "One century is 100 runs, so half a century is 50 runs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Smriti has scored 175 runs. How many more runs does she need to complete a double century (200)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "15" },
            { id: "b", text: "25" },
            { id: "c", text: "35" },
            { id: "d", text: "75" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "175 + 5 = 180, and 180 + 20 = 200. So 5 + 20 = 25 more runs are needed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which expanded form correctly represents the score 148?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 + 40 + 8" },
            { id: "b", text: "100 + 40 + 8" },
            { id: "c", text: "100 + 4 + 80" },
            { id: "d", text: "1 + 4 + 8" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "148 has 1 hundred (100), 4 tens (40), and 8 ones (8): 100 + 40 + 8.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The sum 64 + 46 equals exactly 100.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! 64 + 46 = 110. The correct partner for 64 to make 100 is 36 (64 + 36 = 100).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL expressions that equal 200 (a double century):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "100 + 100" },
            { id: "b", text: "150 + 50" },
            { id: "c", text: "185 + 15" },
            { id: "d", text: "125 + 65" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "100+100=200, 150+50=200, and 185+15=200; whereas 125+65=190.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Vacation with My Nani Maa",
      description:
        "Ch. 4 — Mental addition and subtraction strategies using a number line, breaking numbers into tens and ones, and estimating totals.",
      htmlContent: `
        <h2>1. Learning Objectives & Story Setting</h2>
        <p>While visiting <strong>Nani Maa</strong> during summer vacation, children play board games, count seeds in baskets, and solve fun puzzles using <strong>jumps on a number line</strong>! Chapter 4 builds strong mental math fluency for adding and subtracting 2-digit numbers in multiple ways.</p>
        <ul>
          <li>Add and subtract by breaking numbers into <strong>tens and ones</strong>.</li>
          <li>Use a <strong>number line</strong> (ginladi / bead string) to jump forward (+10, +1) or backward (-10, -1).</li>
          <li>Compare two totals using <strong>more than</strong> and <strong>less than</strong>.</li>
        </ul>

        <h2>2. Mental Calculation Strategies Table</h2>
        <table>
          <thead>
            <tr>
              <th>Strategy</th>
              <th>Example Problem</th>
              <th>Mental Steps</th>
              <th>Answer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Break into Tens &amp; Ones</span></td>
              <td><span class="note-formula">43 + 25</span></td>
              <td>(40 + 20) + (3 + 5) = 60 + 8</td>
              <td><strong>68</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">Number Line Jumps (Add)</span></td>
              <td><span class="note-formula">56 + 23</span></td>
              <td>56 &rarr; 66 &rarr; 76 (+20) &rarr; 79 (+3)</td>
              <td><strong>79</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">Number Line Jumps (Sub)</span></td>
              <td><span class="note-formula">64 - 22</span></td>
              <td>64 &rarr; 54 &rarr; 44 (-20) &rarr; 42 (-2)</td>
              <td><strong>42</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Word Problem Clues</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Add or Subtract?</span>
          <ul>
            <li><strong>Add (+):</strong> <em>in all, altogether, total, combined, joined</em>.</li>
            <li><strong>Subtract (-):</strong> <em>left over, remaining, how many more, difference, gave away</em>.</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Collecting Tamarind Seeds</span>
          <p><strong>Problem:</strong> Chirag picked <strong>38 seeds</strong> and his sister picked <strong>27 seeds</strong>. How many seeds did they collect altogether?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Add the tens: <span class="note-formula">30 + 20 = 50</span>.</li>
            <li>Add the ones: <span class="note-formula">8 + 7 = 15</span>.</li>
            <li>Combine: <span class="note-formula">50 + 15 = 65 seeds</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Board Game Move Backward</span>
          <p><strong>Problem:</strong> Nani Maa's coin was on square <strong>72</strong>. A snake moved her <strong>25 steps</strong> backward. Where did she land?</p>
          <p><strong>Solution:</strong> Jump back 20 from 72 &rarr; <strong>52</strong>. Jump back 5 more &rarr; <span class="note-formula">52 - 5 = 47</span>. She landed on square <strong>47</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Finding the Difference</span>
          <p><strong>Problem:</strong> A basket has 54 mangoes and 39 guavas. How many more mangoes than guavas are there?</p>
          <p><strong>Solution:</strong> Count up from 39 to 54: <span class="note-formula">39 + 1 = 40</span>, <span class="note-formula">40 + 10 = 50</span>, <span class="note-formula">50 + 4 = 54</span>. Total = <span class="note-formula">1 + 10 + 4 = 15 more mangoes</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Do Not Subtract Small from Big Digit blindly!</span>
          <p>In <span class="note-formula">54 - 39</span>, never do 9 - 4 = 5 and write 25! Notice 4 &lt; 9, so regroup 1 ten (54 = 40 + 14) or count up on the number line to get <strong>15</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "What is 48 + 35?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "73" },
            { id: "b", text: "83" },
            { id: "c", text: "85" },
            { id: "d", text: "713" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "(40 + 30) + (8 + 5) = 70 + 13 = 83.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A basket has 62 apples. 27 apples are given to neighbours. How many apples are left?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "35" },
            { id: "b", text: "45" },
            { id: "c", text: "89" },
            { id: "d", text: "37" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "62 - 20 = 42, and 42 - 7 = 35 apples left.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Starting at 34 on a number line and taking two jumps of +10 brings you to 54.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "34 + 10 = 44, and 44 + 10 = 54.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL expressions that equal 50:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "32 + 18" },
            { id: "b", text: "75 - 25" },
            { id: "c", text: "90 - 30" },
            { id: "d", text: "26 + 24" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "32+18=50, 75-25=50, and 26+24=50; while 90-30=60.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Chirag picked 38 tamarind seeds and his sister picked 27 seeds. How many seeds did they collect altogether?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "55" },
            { id: "b", text: "65" },
            { id: "c", text: "11" },
            { id: "d", text: "75" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "(30 + 20) + (8 + 7) = 50 + 15 = 65 seeds altogether.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Nani Maa's board game coin was on square 72. A snake moved her 25 steps backward. Which square did she land on?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "97" },
            { id: "b", text: "57" },
            { id: "c", text: "47" },
            { id: "d", text: "53" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "72 - 20 = 52, then 52 - 5 = 47.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A basket has 54 mangoes and 39 guavas. How many MORE mangoes than guavas are in the basket?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "25" },
            { id: "b", text: "15" },
            { id: "c", text: "93" },
            { id: "d", text: "16" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Counting up from 39 to 54: 39 + 1 = 40, 40 + 10 = 50, 50 + 4 = 54. Difference = 1 + 10 + 4 = 15.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When subtracting 54 - 39, you can subtract 4 from 9 in the ones place and write 25 as the answer.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Never subtract bottom-minus-top blindly; regroup 1 ten (54 = 40 + 14) or count up on a number line to get 15.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL word-problem clue words that usually tell you to ADD (+):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "altogether" },
            { id: "b", text: "in all" },
            { id: "c", text: "combined total" },
            { id: "d", text: "left over" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "'Altogether', 'in all', and 'combined total' signal addition; 'left over' signals subtraction.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Fun with Shapes",
      description:
        "Ch. 5 — 2D flat shapes (triangles, squares, rectangles, circles), corners, straight vs curved edges, rangoli & tangram puzzles.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>From colourful festival <em>rangolis</em> and floor tiles to tangram animal puzzles, 2D flat shapes are everywhere! In <em>Fun with Shapes</em>, we examine sides, corners, straight lines, curved lines, and how larger shapes are built by joining triangles and squares.</p>
        <ul>
          <li>Count <strong>sides</strong> and <strong>corners</strong> of 2D shapes.</li>
          <li>Distinguish between <strong>straight edges</strong> and <strong>curved edges</strong>.</li>
          <li>Explore <strong>tangrams</strong> (5-piece or 7-piece puzzles) and tiling patterns.</li>
        </ul>

        <h2>2. 2D Shapes Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>2D Shape</th>
              <th>Number of Sides</th>
              <th>Number of Corners</th>
              <th>Key Feature</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Triangle</span></td>
              <td>3 straight sides</td>
              <td>3 corners</td>
              <td>Strong shape used in roofs &amp; bridges</td>
            </tr>
            <tr>
              <td><span class="note-formula">Square</span></td>
              <td>4 straight sides</td>
              <td>4 square corners</td>
              <td>All 4 sides are equal in length</td>
            </tr>
            <tr>
              <td><span class="note-formula">Rectangle</span></td>
              <td>4 straight sides</td>
              <td>4 square corners</td>
              <td>Opposite sides are equal</td>
            </tr>
            <tr>
              <td><span class="note-formula">Circle</span></td>
              <td>0 straight sides (1 curved edge)</td>
              <td>0 corners</td>
              <td>Completely round</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Folding a Corner — Making Triangles from a Square</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Paper Folding Magic</span>
          <p>Fold a square sheet of paper cleanly from one corner to the opposite corner (along the diagonal). Cutting along that crease gives <strong>two identical triangles</strong>!</p>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Joining Two Squares</span>
          <p><strong>Problem:</strong> Two identical squares of side 4 cm are placed side-by-side touching along one edge. What new shape is formed?</p>
          <p><strong>Solution:</strong> The top and bottom sides become <span class="note-formula">4 + 4 = 8 cm</span> long, while the left and right sides stay <strong>4 cm</strong>. Opposite sides are equal (8 cm and 4 cm), so the new shape is a <strong>Rectangle</strong>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Counting Corners After Folding</span>
          <p><strong>Problem:</strong> A rectangular sheet has 4 corners. If you fold 1 corner neatly inward, how many corners does the visible paper outline have now?</p>
          <p><strong>Solution:</strong> Cutting or folding away 1 corner creates a straight edge with 2 new corners in place of 1 old corner, giving <span class="note-formula">4 - 1 + 2 = 5 corners</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Tiling Without Gaps</span>
          <p><strong>Problem:</strong> Why do masons use square or rectangular tiles instead of circular tiles to cover a bathroom floor?</p>
          <p><strong>Solution:</strong> Squares and rectangles fit together tightly edge-to-edge without leaving empty gaps, whereas circles always leave small curved gaps between them.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Tilted Square Is Still a Square!</span>
          <p>If a square is rotated on its corner like a diamond (&loz;), it still has 4 equal sides and 4 square corners—so it is still a <strong>square</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "How many sides and corners does a rectangle have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 sides and 3 corners" },
            { id: "b", text: "4 sides and 4 corners" },
            { id: "c", text: "5 sides and 5 corners" },
            { id: "d", text: "0 sides and 0 corners" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A rectangle has 4 straight sides (opposite sides equal) and 4 square corners.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If you cut a square sheet straight from one corner to the opposite corner, what two shapes do you get?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Two circles" },
            { id: "b", text: "Two triangles" },
            { id: "c", text: "Two squares" },
            { id: "d", text: "Two cones" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Cutting a square along its diagonal splits it into two right triangles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A circle has 4 corners.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A circle has a single continuous curved edge and 0 corners.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL shapes that have straight edges only:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Triangle" },
            { id: "b", text: "Square" },
            { id: "c", text: "Rectangle" },
            { id: "d", text: "Circle" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Triangles, squares, and rectangles are made of straight sides; a circle has a curved edge.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many sides and corners does a triangle have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 straight sides and 3 corners" },
            { id: "b", text: "4 straight sides and 4 corners" },
            { id: "c", text: "2 straight sides and 2 corners" },
            { id: "d", text: "0 sides and 0 corners" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A triangle always has 3 straight sides and 3 corners.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two identical squares of side 4 cm are placed side-by-side touching along one edge. What new shape is formed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A circle" },
            { id: "b", text: "A triangle" },
            { id: "c", text: "A rectangle (8 cm by 4 cm)" },
            { id: "d", text: "A cone" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Joining two 4 cm squares side-by-side makes a shape with sides 8 cm, 4 cm, 8 cm, 4 cm—a rectangle!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A rectangular sheet has 4 corners. If you cut or fold 1 corner straight across, how many corners does the paper outline have now?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 corners" },
            { id: "b", text: "4 corners" },
            { id: "c", text: "5 corners" },
            { id: "d", text: "6 corners" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Removing 1 corner creates a new straight edge with 2 corners in its place: 4 - 1 + 2 = 5 corners!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If a square is tilted on its corner like a diamond shape, it stops being a square.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Rotating a square does not change its 4 equal sides or 4 square corners—it is still a square.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about 2D shapes and tiling:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Squares and rectangles tile a floor tightly without leaving gaps" },
            { id: "b", text: "Circles leave empty curved gaps between them when placed side-by-side" },
            { id: "c", text: "A square has 4 equal sides and 4 square corners" },
            { id: "d", text: "A triangle has 4 straight sides" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Squares/rectangles tile without gaps, circles leave gaps, and squares have 4 equal sides; triangles have 3 sides.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "House of Hundreds – I",
      description:
        "Ch. 6 — Reading, writing, expanding, and comparing 3-digit numbers up to 500 using Bundles of 100s, 10s, and 1s.",
      htmlContent: `
        <h2>1. Learning Objectives & Place-Value Introduction</h2>
        <p>Welcome to the <strong>House of Hundreds</strong>! Just as 10 ones make <strong>1 ten</strong>, <strong>10 tens make 1 hundred (100)</strong>. Using matchstick bundles of 100, strips of 10, and loose 1s, we can understand every 3-digit number clearly.</p>
        <ul>
          <li>Read and write 3-digit numbers in figures and words.</li>
          <li>Break any 3-digit number into <strong>Hundreds (H), Tens (T), and Ones (O)</strong>.</li>
          <li>Compare 3-digit numbers using <span class="note-formula">&gt;, &lt;, =</span> and arrange them in order.</li>
        </ul>

        <h2>2. Place Value Chart (H – T – O)</h2>
        <table>
          <thead>
            <tr>
              <th>Number</th>
              <th>Hundreds (100s)</th>
              <th>Tens (10s)</th>
              <th>Ones (1s)</th>
              <th>Expanded Form</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">247</span></td>
              <td>2 (200)</td>
              <td>4 (40)</td>
              <td>7 (7)</td>
              <td><span class="note-formula">200 + 40 + 7</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">305</span></td>
              <td>3 (300)</td>
              <td>0 (0)</td>
              <td>5 (5)</td>
              <td><span class="note-formula">300 + 0 + 5</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">480</span></td>
              <td>4 (400)</td>
              <td>8 (80)</td>
              <td>0 (0)</td>
              <td><span class="note-formula">400 + 80 + 0</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Rule for Comparing Two 3-Digit Numbers</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Left-to-Right Comparison Rule</span>
          <ol>
            <li>First compare the <strong>Hundreds</strong> digit: <span class="note-formula">412 &gt; 399</span> because 4 hundreds &gt; 3 hundreds.</li>
            <li>If Hundreds are equal, compare <strong>Tens</strong>: <span class="note-formula">275 &gt; 249</span> because 7 tens &gt; 4 tens.</li>
            <li>If Tens are also equal, compare <strong>Ones</strong>: <span class="note-formula">368 &gt; 362</span>.</li>
          </ol>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Place Value vs Face Value</span>
          <p><strong>Problem:</strong> In the number <strong>374</strong>, what is the place value of <strong>7</strong> and the place value of <strong>3</strong>?</p>
          <p><strong>Solution:</strong> 7 is in the Tens place, so its place value is <span class="note-formula">7 &times; 10 = 70</span>. 3 is in the Hundreds place, so its place value is <span class="note-formula">3 &times; 100 = 300</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Building Largest & Smallest 3-Digit Numbers</span>
          <p><strong>Problem:</strong> Using the digits <strong>4, 1, 8</strong> once each, make the largest and smallest 3-digit numbers.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Largest (write digits greatest to smallest): <strong>841</strong>.</li>
            <li>Smallest (write digits smallest to greatest): <strong>148</strong>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Skip Counting by 10s</span>
          <p><strong>Problem:</strong> Complete the sequence: <span class="note-formula">280, 290, ___, ___, 320</span>.</p>
          <p><strong>Solution:</strong> Adding 10 each step: 290 + 10 = <strong>300</strong>, 300 + 10 = <strong>310</strong>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Zero as a Placeholder!</span>
          <p>Three hundred five is written as <strong>305</strong>, NOT <em>35</em>! Never drop the zero in the tens place when there are 0 tens.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "House of Hundreds – I — Place Value Pocket Guide",
          description: "Quick reference for H-T-O expanded form, number names, and digit rearrangement.",
          htmlContent: `
            <h2>House of Hundreds Quick Sheet</h2>
            <ul>
              <li><span class="note-formula">10 ones = 1 ten (10)</span></li>
              <li><span class="note-formula">10 tens = 1 hundred (100)</span></li>
              <li><strong>Smallest 3-digit number:</strong> <span class="note-formula">100</span></li>
              <li><strong>Never start a 3-digit number with 0</strong> (e.g., from 0, 5, 2, smallest 3-digit is <strong>205</strong>, not 025).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the expanded form of 369?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 + 6 + 9" },
            { id: "b", text: "300 + 60 + 9" },
            { id: "c", text: "30 + 60 + 9" },
            { id: "d", text: "300 + 6 + 90" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "3 is in hundreds (300), 6 is in tens (60), and 9 is in ones (9): 300 + 60 + 9.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which is the smallest 3-digit number you can form using the digits 0, 5, and 2 once each?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "025" },
            { id: "b", text: "205" },
            { id: "c", text: "250" },
            { id: "d", text: "502" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "025 is a 2-digit number (25). Put the smallest non-zero digit (2) first, then 0, then 5 -> 205.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the number 482, the place value of 8 is 80.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "8 is in the tens place, so its place value is 8 x 10 = 80.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL numbers that are greater than 350:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "395" },
            { id: "b", text: "401" },
            { id: "c", text: "349" },
            { id: "d", text: "355" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "395, 401, and 355 are all larger than 350; 349 is 1 less than 350.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How is 'Three hundred five' written in figures?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "35" },
            { id: "b", text: "305" },
            { id: "c", text: "350" },
            { id: "d", text: "503" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "3 hundreds + 0 tens + 5 ones = 305 (never drop the 0 placeholder in the tens place).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the number 374, what is the place value of the digit 3?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3" },
            { id: "b", text: "30" },
            { id: "c", text: "300" },
            { id: "d", text: "3000" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "3 is in the Hundreds place, so its place value is 3 × 100 = 300.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using the digits 4, 1, and 8 once each, what is the DIFFERENCE between the largest and smallest 3-digit numbers you can make?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "693" },
            { id: "b", text: "703" },
            { id: "c", text: "989" },
            { id: "d", text: "683" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Largest number = 841, smallest number = 148. Difference = 841 - 148 = 693.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the skip-counting by 10s sequence '280, 290, ___, ___, 320', the two missing numbers are 300 and 310.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Adding 10 each step gives 290 + 10 = 300 and 300 + 10 = 310.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about 3-digit numbers:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "10 tens make 1 hundred (100)" },
            { id: "b", text: "100 is the smallest 3-digit number" },
            { id: "c", text: "412 > 399 because 4 hundreds are greater than 3 hundreds" },
            { id: "d", text: "045 is a 3-digit number" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "10 tens = 100, 100 is the smallest 3-digit number, and 412 > 399. 045 is just 45 (a 2-digit number).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Raksha Bandhan",
      description:
        "Ch. 7 — Equal groups, repeated addition, multiplication tables (2, 3, 4, 5, 10), and sharing gifts/rakhis equally.",
      htmlContent: `
        <h2>1. Learning Objectives & Festival Context</h2>
        <p>During <strong>Raksha Bandhan</strong>, families prepare trays of rakhis, sweets, and gift boxes arranged in neat rows and equal packets! Chapter 7 introduces <strong>multiplication</strong> as fast <strong>repeated addition</strong> of equal groups and builds fluency with tables and equal sharing.</p>
        <ul>
          <li>Write repeated addition as a <strong>multiplication sentence</strong> (<span class="note-formula">groups &times; items in each group</span>).</li>
          <li>Practice skip-counting and multiplication facts for 2, 3, 4, 5, and 10.</li>
          <li>Solve sharing problems by making equal groups.</li>
        </ul>

        <h2>2. Repeated Addition to Multiplication Table</h2>
        <table>
          <thead>
            <tr>
              <th>Equal Groups Picture</th>
              <th>Repeated Addition</th>
              <th>Multiplication Fact</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>4 packets of 3 rakhis each</td>
              <td><span class="note-formula">3 + 3 + 3 + 3</span></td>
              <td><span class="note-formula">4 &times; 3</span></td>
              <td><strong>12 rakhis</strong></td>
            </tr>
            <tr>
              <td>5 boxes of 6 laddoos each</td>
              <td><span class="note-formula">6 + 6 + 6 + 6 + 6</span></td>
              <td><span class="note-formula">5 &times; 6</span></td>
              <td><strong>30 laddoos</strong></td>
            </tr>
            <tr>
              <td>7 bunches of 2 flowers</td>
              <td><span class="note-formula">2+2+2+2+2+2+2</span></td>
              <td><span class="note-formula">7 &times; 2</span></td>
              <td><strong>14 flowers</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Helpful Multiplication Properties</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rules of Multiplication</span>
          <ul>
            <li><strong>Order Rule:</strong> <span class="note-formula">4 &times; 5 = 5 &times; 4 = 20</span>.</li>
            <li><strong>Multiply by 1:</strong> Any number times 1 stays the same (<span class="note-formula">9 &times; 1 = 9</span>).</li>
            <li><strong>Multiply by 0:</strong> Any number times 0 equals 0 (<span class="note-formula">6 &times; 0 = 0</span>).</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Packing Rakhi Gift Boxes</span>
          <p><strong>Problem:</strong> Meena packs <strong>8 gift pouches</strong>, placing <strong>5 chocolates</strong> in each pouch. How many chocolates does she use in all?</p>
          <p><strong>Solution:</strong> 8 groups of 5 = <span class="note-formula">8 &times; 5 = 40 chocolates</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Equal Sharing (Division Readiness)</span>
          <p><strong>Problem:</strong> 24 barfis are shared equally among <strong>4 cousins</strong>. How many barfis does each cousin get?</p>
          <p><strong>Solution:</strong> Think: <span class="note-formula">4 &times; ? = 24</span>. Since <span class="note-formula">4 &times; 6 = 24</span>, each cousin gets <strong>6 barfis</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Buying Rakhis</span>
          <p><strong>Problem:</strong> One rakhi costs ₹9. How much will 4 such rakhis cost?</p>
          <p><strong>Solution:</strong> <span class="note-formula">4 &times; ₹9 = ₹36</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Do Not Mix Up '+' and '&times;'!</span>
          <p><span class="note-formula">5 &times; 0 = 0</span> (zero groups of 5), whereas <span class="note-formula">5 + 0 = 5</span>! Also <span class="note-formula">4 &times; 1 = 4</span>, whereas <span class="note-formula">4 + 1 = 5</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "Which multiplication expression matches 6 + 6 + 6 + 6?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 × 6" },
            { id: "b", text: "4 × 6" },
            { id: "c", text: "4 + 6" },
            { id: "d", text: "2 × 6" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "6 is added 4 times, which means 4 groups of 6 = 4 × 6 = 24.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If 18 sweets are shared equally among 3 sisters, how many sweets does each sister receive?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5" },
            { id: "b", text: "6" },
            { id: "c", text: "9" },
            { id: "d", text: "15" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "3 × 6 = 18, so each sister receives 6 sweets.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "7 × 0 equals 7.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Any number multiplied by 0 equals 0 (7 × 0 = 0).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL expressions that equal 20:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "4 × 5" },
            { id: "b", text: "2 × 10" },
            { id: "c", text: "5 × 4" },
            { id: "d", text: "3 × 7" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "4×5 = 20, 2×10 = 20, and 5×4 = 20; while 3×7 = 21.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "One rakhi costs Rs. 9. How much will 4 such rakhis cost?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 13" },
            { id: "b", text: "Rs. 27" },
            { id: "c", text: "Rs. 36" },
            { id: "d", text: "Rs. 45" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "4 × Rs. 9 = Rs. 36.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Meena packs 8 gift pouches with 5 chocolates in each pouch. How many chocolates does she use in all?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "13" },
            { id: "b", text: "35" },
            { id: "c", text: "40" },
            { id: "d", text: "45" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "8 groups of 5 chocolates = 8 × 5 = 40 chocolates.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "24 barfis are shared equally among 4 cousins, and then each cousin gives 1 barfi to Grandma. How many barfis does each cousin keep?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6" },
            { id: "b", text: "5" },
            { id: "c", text: "4" },
            { id: "d", text: "20" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "24 ÷ 4 = 6 barfis per cousin; after giving 1 to Grandma, each cousin keeps 6 - 1 = 5 barfis.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "5 × 0 equals 0, whereas 5 + 0 equals 5.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Zero groups of 5 give 0 (5 × 0 = 0), while adding 0 to 5 keeps it 5 (5 + 0 = 5).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL multiplication equations that are TRUE:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "4 × 5 = 5 × 4" },
            { id: "b", text: "9 × 1 = 9" },
            { id: "c", text: "7 × 2 = 14" },
            { id: "d", text: "6 × 0 = 6" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "4×5 = 5×4 = 20, 9×1 = 9, and 7×2 = 14; whereas 6×0 = 0.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Fair Share",
      description:
        "Ch. 8 — Introduction to fractions: equal parts, half (1/2), quarter (1/4), three-quarters (3/4), and fair sharing of rotis, cakes, and collections.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>When two friends share 1 paratha or 4 cousins share 1 watermelon, how do we make sure everyone gets a <strong>fair share</strong>? By cutting or dividing into <strong>equal parts</strong>! Chapter 8 introduces everyday <strong>fractions</strong>—halves, quarters, and three-quarters.</p>
        <ul>
          <li>Tell whether parts of a shape are <strong>equal</strong> or unequal.</li>
          <li>Understand and write <strong>Half (<span class="note-formula">1/2</span>)</strong>, <strong>Quarter (<span class="note-formula">1/4</span>)</strong>, and <strong>Three-Quarters (<span class="note-formula">3/4</span>)</strong>.</li>
          <li>Find half and quarter of a small collection of objects.</li>
        </ul>

        <h2>2. Fraction Basics Table</h2>
        <table>
          <thead>
            <tr>
              <th>Fraction Name</th>
              <th>Notation</th>
              <th>Meaning</th>
              <th>How Many Make 1 Whole?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Half</span></td>
              <td><span class="note-formula">1/2</span></td>
              <td>1 out of 2 equal parts</td>
              <td>2 halves make 1 whole</td>
            </tr>
            <tr>
              <td><span class="note-formula">One-Quarter</span></td>
              <td><span class="note-formula">1/4</span></td>
              <td>1 out of 4 equal parts</td>
              <td>4 quarters make 1 whole</td>
            </tr>
            <tr>
              <td><span class="note-formula">Three-Quarters</span></td>
              <td><span class="note-formula">3/4</span></td>
              <td>3 out of 4 equal parts</td>
              <td>3/4 + 1/4 = 1 whole</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Top & Bottom Numbers of a Fraction</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Understanding 1/2 and 1/4</span>
          <p>In <span class="note-formula">1/4</span>:</p>
          <ul>
            <li>The <strong>bottom number (4)</strong> tells how many <em>equal parts</em> the whole is divided into.</li>
            <li>The <strong>top number (1)</strong> tells how many of those equal parts are shaded or taken.</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Half of a Collection</span>
          <p><strong>Problem:</strong> There are <strong>16 marbles</strong> in a bowl. Half of them are blue and half are green. How many blue marbles are there?</p>
          <p><strong>Solution:</strong> Finding half (<span class="note-formula">1/2</span>) means dividing equally into 2 groups: <span class="note-formula">16 &divide; 2 = 8</span>. There are <strong>8 blue marbles</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Quarter of a Collection</span>
          <p><strong>Problem:</strong> A chocolate bar has <strong>12 equal pieces</strong>. Ritu eats <strong>1/4 (one-quarter)</strong> of the chocolate bar. How many pieces did she eat?</p>
          <p><strong>Solution:</strong> To find <span class="note-formula">1/4</span>, divide the 12 pieces into 4 equal groups: <span class="note-formula">12 &divide; 4 = 3 pieces</span>. She ate <strong>3 pieces</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Comparing 1/2 and 1/4 of the Same Cake</span>
          <p><strong>Problem:</strong> Who gets a bigger piece of the same pizza: Aman who gets 1/2, or Priya who gets 1/4?</p>
          <p><strong>Solution:</strong> Cutting a pizza into only 2 pieces (<span class="note-formula">1/2</span>) gives larger slices than cutting the same pizza into 4 pieces (<span class="note-formula">1/4</span>). So <span class="note-formula">1/2 &gt; 1/4</span>; <strong>Aman</strong> gets the bigger piece!</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Parts MUST Be Equal!</span>
          <p>If a chapati is torn into 2 unequal pieces (one giant piece and one tiny crumb), neither piece is <strong>1/2</strong>! Fractions apply only when parts are <strong>exactly equal</strong>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Fair Share — Fractions Visual Cheat Sheet",
          description: "Rapid reference for 1/2, 1/4, 3/4, and comparing unit fractions.",
          htmlContent: `
            <h2>Fractions Cheat Sheet</h2>
            <ul>
              <li><span class="note-formula">1/2 + 1/2 = 1 whole</span> | <span class="note-formula">1/4 + 1/4 = 1/2</span> | <span class="note-formula">1/4 + 1/4 + 1/4 + 1/4 = 1 whole</span></li>
              <li><strong>Size Comparison:</strong> <span class="note-formula">1 whole &gt; 3/4 &gt; 1/2 &gt; 1/4</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "How many quarters (1/4) together make 1 whole pizza?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2" },
            { id: "b", text: "3" },
            { id: "c", text: "4" },
            { id: "d", text: "8" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1 whole divided into quarters has 4 equal parts, so 4 quarters make 1 whole.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A tray has 20 biscuits. If you eat half (1/2) of them, how many biscuits did you eat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5" },
            { id: "b", text: "10" },
            { id: "c", text: "15" },
            { id: "d", text: "4" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Half of 20 = 20 ÷ 2 = 10 biscuits.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "1/4 of a cake is bigger than 1/2 of the exact same cake.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1/2 is 2 quarters, so 1/2 is bigger than 1/4 of the same cake.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL statements that are true about fractions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Two halves make one whole." },
            { id: "b", text: "Two quarters (2/4) equal one half (1/2)." },
            { id: "c", text: "1/4 of 12 pencils is 3 pencils." },
            { id: "d", text: "Fractions can have unequal parts." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "2 halves = 1 whole, 2 quarters = 1 half, and 12 ÷ 4 = 3. Fractional parts must always be equal.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "There are 16 marbles in a bowl. Half (1/2) of them are blue. How many blue marbles are there?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "8" },
            { id: "c", text: "10" },
            { id: "d", text: "14" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Half of 16 = 16 ÷ 2 = 8 blue marbles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A chocolate bar has 12 equal pieces. Ritu eats 3/4 (three-quarters) of the bar. How many pieces did she eat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 pieces" },
            { id: "b", text: "6 pieces" },
            { id: "c", text: "9 pieces" },
            { id: "d", text: "12 pieces" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1/4 of 12 = 12 ÷ 4 = 3 pieces, so 3/4 = 3 × 3 = 9 pieces.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Aman gets 1/2 of a pizza and Priya gets 1/4 of the SAME pizza. Who gets a bigger piece, and how much of the pizza is left?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Priya gets bigger; 1/2 is left" },
            { id: "b", text: "Aman gets bigger; 1/4 is left" },
            { id: "c", text: "Both get equal pieces; 0 is left" },
            { id: "d", text: "Aman gets bigger; 3/4 is left" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1/2 = 2/4 is bigger than 1/4 (so Aman gets more). Together they ate 2/4 + 1/4 = 3/4, leaving 1/4 of the pizza.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If a chapati is torn into one giant piece and one tiny crumb, the tiny crumb is called 1/2 of the chapati.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Fractions like 1/2 apply only when the whole is divided into exactly EQUAL parts.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about fractions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1 whole > 3/4 > 1/2 > 1/4" },
            { id: "b", text: "3/4 + 1/4 = 1 whole" },
            { id: "c", text: "In 1/4, the bottom number 4 shows how many equal parts the whole has" },
            { id: "d", text: "1/4 + 1/4 = 1 whole" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1 > 3/4 > 1/2 > 1/4, 3/4 + 1/4 = 1 whole, and the bottom number counts equal parts. Note 1/4 + 1/4 = 1/2, not 1 whole.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "House of Hundreds – II",
      description:
        "Ch. 9 — Numbers from 500 to 1000, ordering numbers, odd & even patterns, and skip-counting by 50s and 100s.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>In <em>House of Hundreds – II</em>, we climb from <strong>500 all the way up to 1000 (One Thousand)</strong>! We discover patterns on the 1000-number chart, recognize <strong>even and odd numbers</strong>, and jump smoothly forward and backward by 10s, 50s, and 100s.</p>
        <ul>
          <li>Read, write, and order 3-digit numbers from 500 to 999, plus <strong>1000</strong>.</li>
          <li>Identify <strong>before, after, and between</strong> numbers across hundred boundaries (like 599 &rarr; 600).</li>
          <li>Distinguish <strong>Even</strong> and <strong>Odd</strong> numbers using the ones digit.</li>
        </ul>

        <h2>2. Odd vs Even & Number Milestones Table</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Rule / Pattern</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Even Numbers</span></td>
              <td>Ends in 0, 2, 4, 6, or 8 (can be paired equally)</td>
              <td>502, 684, 790, 998</td>
            </tr>
            <tr>
              <td><span class="note-formula">Odd Numbers</span></td>
              <td>Ends in 1, 3, 5, 7, or 9 (1 left over when paired)</td>
              <td>501, 673, 845, 999</td>
            </tr>
            <tr>
              <td><span class="note-formula">1000 (One Thousand)</span></td>
              <td>10 hundreds = 1000 (first 4-digit number!)</td>
              <td><span class="note-formula">999 + 1 = 1000</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Crossing Hundred Boundaries</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Just Before &amp; Just After</span>
          <p>Watch carefully at the end of each hundred:</p>
          <ul>
            <li>Just after <span class="note-formula">599</span> is <span class="note-formula">600</span>; just before <span class="note-formula">800</span> is <span class="note-formula">799</span>.</li>
            <li>Just after <span class="note-formula">999</span> (largest 3-digit number) is <span class="note-formula">1000</span> (smallest 4-digit number)!</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Ordering Numbers (Ascending)</span>
          <p><strong>Problem:</strong> Arrange from smallest to greatest: <span class="note-formula">715, 571, 751, 517</span>.</p>
          <p><strong>Solution:</strong> Compare hundreds first (500s come before 700s), then tens: <span class="note-formula">517 &lt; 571 &lt; 715 &lt; 751</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Skip Counting by 50s</span>
          <p><strong>Problem:</strong> Fill the blanks: <span class="note-formula">650, 700, ___, ___, 850</span>.</p>
          <p><strong>Solution:</strong> Add 50 each step: 700 + 50 = <strong>750</strong>, 750 + 50 = <strong>800</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Finding Nearest 100</span>
          <p><strong>Problem:</strong> Which hundred is <strong>689</strong> closer to: 600 or 700?</p>
          <p><strong>Solution:</strong> Distance from 600 is 89 steps; distance from 700 is only 11 steps. So 689 is much closer to <strong>700</strong>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">How to Spot Odd vs Even in 3-Digit Numbers</span>
          <p>Only look at the <strong>ones digit</strong> (last digit)! Even though <strong>883</strong> starts with two even digits (8, 8), it ends in <strong>3</strong>, so 883 is <strong>ODD</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "What number comes just before 800?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "700" },
            { id: "b", text: "789" },
            { id: "c", text: "799" },
            { id: "d", text: "801" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "800 - 1 = 799.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many hundreds together make 1000?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5 hundreds" },
            { id: "b", text: "10 hundreds" },
            { id: "c", text: "100 hundreds" },
            { id: "d", text: "20 hundreds" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "10 × 100 = 1000 (ten hundreds make one thousand).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The number 846 is an odd number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "846 ends in 6, which is an even digit, so 846 is an even number.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL odd numbers from the list below:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "507" },
            { id: "b", text: "642" },
            { id: "c", text: "889" },
            { id: "d", text: "991" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "507 (ends in 7), 889 (ends in 9), and 991 (ends in 1) are odd; 642 ends in 2 (even).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the smallest 4-digit number, coming just after 999?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "998" },
            { id: "b", text: "1000" },
            { id: "c", text: "1001" },
            { id: "d", text: "900" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "999 + 1 = 1000, which is the first and smallest 4-digit number.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Complete the skip-counting by 50s sequence: 650, 700, ___, ___, 850.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "710, 720" },
            { id: "b", text: "750, 800" },
            { id: "c", text: "750, 760" },
            { id: "d", text: "800, 840" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Adding 50 each step: 700 + 50 = 750, and 750 + 50 = 800.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which hundred is 689 closer to—600 or 700—and how many steps away is it from that hundred?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Closer to 600 (11 steps away)" },
            { id: "b", text: "Closer to 700 (11 steps away)" },
            { id: "c", text: "Closer to 700 (89 steps away)" },
            { id: "d", text: "Equally far from 600 and 700" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "689 is 89 steps from 600 and only 11 steps from 700 (700 - 689 = 11), so it is much closer to 700.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The number 883 is an even number because its first two digits (8 and 8) are even.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Only the ones digit (last digit) decides odd or even. 883 ends in 3, so it is odd.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL number lists arranged in correct ASCENDING order (smallest to greatest):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "517, 571, 715, 751" },
            { id: "b", text: "605, 650, 705, 750" },
            { id: "c", text: "899, 900, 999, 1000" },
            { id: "d", text: "751, 715, 571, 517" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Options a, b, and c go from smallest to greatest; option d goes from greatest to smallest (descending).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Fun at Class Party!",
      description:
        "Ch. 10 — Measuring lengths using handspans, centimetres (cm), and metres (m) while decorating for a class party.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>The Class 3 students are decorating their classroom with colourful paper ribbons and garlands for a party! First they measure using handspans and paces, then discover why everyone needs standard units—<strong>centimetres (cm)</strong> and <strong>metres (m)</strong>—so measurements stay identical for everybody.</p>
        <ul>
          <li>Compare non-standard units (handspan, footspan) vs standard units (ruler, metre tape).</li>
          <li>Measure short objects in <strong>centimetres (cm)</strong> and longer lengths in <strong>metres (m)</strong>.</li>
          <li>Convert between metres and centimetres using <span class="note-formula">1 m = 100 cm</span>.</li>
        </ul>

        <h2>2. Length Units Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Unit</th>
              <th>Used For</th>
              <th>Real-Life Benchmarks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Centimetre (cm)</span></td>
              <td>Short objects (pencil, eraser, notebook)</td>
              <td>Width of a fingernail &approx; 1 cm; school ruler = 15 cm or 30 cm</td>
            </tr>
            <tr>
              <td><span class="note-formula">Metre (m)</span></td>
              <td>Longer lengths (ribbon, room wall, cloth, height)</td>
              <td>Height of a door &approx; 2 m; <span class="note-formula">1 m = 100 cm</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. How to Read a Ruler Correctly</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Zero-Mark Rule</span>
          <p>Always align the start of your pencil or ribbon with the <strong>0 cm</strong> mark on the ruler—NOT the plastic edge! If you measure from 2 cm to 9 cm on a broken ruler, the length is <span class="note-formula">9 - 2 = 7 cm</span>.</p>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Converting Metres to Centimetres</span>
          <p><strong>Problem:</strong> A party ribbon is <strong>3 metres</strong> long. How many centimetres long is it?</p>
          <p><strong>Solution:</strong> Since <span class="note-formula">1 m = 100 cm</span>, <span class="note-formula">3 m = 3 &times; 100 = 300 cm</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Joining Two Ribbons</span>
          <p><strong>Problem:</strong> Aarav joins a <strong>65 cm</strong> red ribbon and a <strong>35 cm</strong> yellow ribbon end-to-end. Does he get 1 full metre?</p>
          <p><strong>Solution:</strong> Total length = <span class="note-formula">65 + 35 = 100 cm</span>. Since <span class="note-formula">100 cm = 1 m</span>, <strong>yes</strong>, it makes exactly 1 metre!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Broken Scale Puzzle</span>
          <p><strong>Problem:</strong> A crayon is placed along a broken ruler starting at the <strong>3 cm</strong> mark and ending at the <strong>11 cm</strong> mark. How long is the crayon?</p>
          <p><strong>Solution:</strong> <span class="note-formula">11 cm - 3 cm = 8 cm</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Handspan Differs from Person to Person!</span>
          <p>A teacher's handspan is larger than a Class 3 student's handspan, so measuring a table in handspans gives different numbers. Always use <strong>cm or m</strong> for exact length!</p>
        </div>
      `,
      questions: [
        {
          text: "How many centimetres make 1 metre?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 cm" },
            { id: "b", text: "50 cm" },
            { id: "c", text: "100 cm" },
            { id: "d", text: "1000 cm" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1 metre = 100 centimetres.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A pencil starts at the 4 cm mark on a ruler and ends at the 14 cm mark. What is its length?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "14 cm" },
            { id: "b", text: "10 cm" },
            { id: "c", text: "18 cm" },
            { id: "d", text: "4 cm" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Subtract the starting reading from the ending reading: 14 - 4 = 10 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The length of a classroom wall is best measured in metres rather than handspans.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Metres are standard units suited for room lengths, whereas handspans vary from person to person.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL pairs of lengths that add up to exactly 1 metre (100 cm):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "40 cm + 60 cm" },
            { id: "b", text: "75 cm + 25 cm" },
            { id: "c", text: "50 cm + 50 cm" },
            { id: "d", text: "30 cm + 60 cm" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "40+60=100, 75+25=100, and 50+50=100 cm (1 m); while 30+60=90 cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A party ribbon is 3 metres long. How many centimetres long is it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30 cm" },
            { id: "b", text: "300 cm" },
            { id: "c", text: "3000 cm" },
            { id: "d", text: "103 cm" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Since 1 m = 100 cm, 3 m = 3 × 100 = 300 cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A crayon is placed along a broken ruler starting at the 3 cm mark and ending at the 11 cm mark. How long is the crayon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11 cm" },
            { id: "b", text: "14 cm" },
            { id: "c", text: "8 cm" },
            { id: "d", text: "3 cm" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Subtract the start mark from the end mark: 11 - 3 = 8 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Aarav joins a 65 cm red ribbon and a 45 cm yellow ribbon end-to-end. What is their total length?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 m" },
            { id: "b", text: "1 m 10 cm (110 cm)" },
            { id: "c", text: "20 cm" },
            { id: "d", text: "100 cm" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "65 + 45 = 110 cm = 100 cm + 10 cm = 1 m 10 cm.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Measuring a desk with two different people's handspans always gives the exact same number of handspans.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Handspans vary from person to person, which is why standard units like centimetres and metres are used.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL objects whose length is normally measured in CENTIMETRES (cm) rather than metres:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A pencil" },
            { id: "b", text: "An eraser" },
            { id: "c", text: "A school notebook" },
            { id: "d", text: "A 40-metre running track" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Short classroom objects (pencil, eraser, notebook) are measured in cm; a running track is measured in metres.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Filling and Lifting",
      description:
        "Ch. 11 — Measuring capacity (litres, half-litres, millilitres) and mass/weight (kilograms, grams) using balance scales and vessels.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>How does a milkman measure milk? With a <strong>1-litre</strong> or <strong>half-litre</strong> mug! How does a vegetable seller weigh potatoes? With a <strong>1-kilogram</strong> weight on a pan balance! Chapter 11 teaches us two important everyday measurements: <strong>Capacity</strong> (how much liquid a container holds) and <strong>Weight / Mass</strong> (how heavy something is).</p>
        <ul>
          <li>Compare capacities of spoons, cups, bottles, jugs, and buckets.</li>
          <li>Use <strong>Litre (L)</strong> and <strong>Millilitre (mL)</strong> for liquids (<span class="note-formula">1 L = 1000 mL</span>).</li>
          <li>Use <strong>Kilogram (kg)</strong> and <strong>Gram (g)</strong> for weights (<span class="note-formula">1 kg = 1000 g</span>).</li>
        </ul>

        <h2>2. Capacity & Weight Units Table</h2>
        <table>
          <thead>
            <tr>
              <th>Measurement</th>
              <th>Big Unit</th>
              <th>Small Unit</th>
              <th>Conversion</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Capacity (Liquids)</span></td>
              <td>Litre (L) — water bottle, milk can, bucket</td>
              <td>Millilitre (mL) — cough syrup spoon, eye drop</td>
              <td><span class="note-formula">1 L = 1000 mL</span> (Half L = 500 mL)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Weight / Mass</span></td>
              <td>Kilogram (kg) — rice bag, watermelon, school bag</td>
              <td>Gram (g) — chocolate bar, spice packet, feather</td>
              <td><span class="note-formula">1 kg = 1000 g</span> (Half kg = 500 g)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Reading a Pan Balance</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Heavier Goes Down!</span>
          <p>On a two-pan balance scale, the <strong>heavier</strong> pan sinks lower and the <strong>lighter</strong> pan rises higher. When both pans stay level, the two sides have <strong>equal weight</strong>!</p>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Filling a 1-Litre Bottle</span>
          <p><strong>Problem:</strong> A glass holds <strong>250 mL</strong> of juice. How many full glasses are needed to fill a <strong>1-litre (1000 mL)</strong> jug?</p>
          <p><strong>Solution:</strong> Count in steps of 250 mL: <span class="note-formula">250 + 250 = 500</span> (2 glasses), <span class="note-formula">500 + 250 = 750</span> (3 glasses), <span class="note-formula">750 + 250 = 1000 mL</span> (4 glasses). Answer: <strong>4 glasses</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Balancing 1 Kilogram</span>
          <p><strong>Problem:</strong> A grocer wants to weigh <strong>1 kg</strong> of sugar, but only has <strong>500 g</strong> and <strong>250 g</strong> weights. Which combination makes 1 kg?</p>
          <p><strong>Solution:</strong> Since <span class="note-formula">1 kg = 1000 g</span>, use <strong>one 500 g weight + two 250 g weights</strong>: <span class="note-formula">500 + 250 + 250 = 1000 g = 1 kg</span> (or two 500 g weights).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Big vs Heavy!</span>
          <p><strong>Problem:</strong> Which is heavier: <strong>1 kg of iron</strong> or <strong>1 kg of cotton</strong>?</p>
          <p><strong>Solution:</strong> Both weigh <strong>exactly 1 kg</strong>, so they have the <strong>same weight</strong>! Cotton just takes up much more space (volume) than iron.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Litres vs Kilograms</span>
          <p>Never measure milk in kilograms or rice in litres at school math level! Use <strong>Litres/mL</strong> for liquids (milk, oil, water) and <strong>kg/g</strong> for solids (flour, potatoes, sugar).</p>
        </div>
      `,
      questions: [
        {
          text: "How many 500 mL packets of milk together make 1 litre?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "2" },
            { id: "c", text: "4" },
            { id: "d", text: "5" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1 litre = 1000 mL, and 500 + 500 = 1000 mL, so 2 packets make 1 litre.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "1 kilogram of stones is heavier than 1 kilogram of feathers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Both weigh exactly 1 kilogram, so their weights are equal!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which unit is best for measuring the amount of water inside a bucket?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Centimetres" },
            { id: "b", text: "Kilograms" },
            { id: "c", text: "Litres" },
            { id: "d", text: "Hours" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Litres measure liquid capacity, such as water in a bucket.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL combinations that equal 1 kg (1000 g):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "500 g + 500 g" },
            { id: "b", text: "500 g + 250 g + 250 g" },
            { id: "c", text: "200 g + 300 g + 500 g" },
            { id: "d", text: "500 g + 200 g + 200 g" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Options a, b, and c all sum to 1000 g (1 kg); option d sums to only 900 g.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How many millilitres (mL) make 1 litre (L)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 mL" },
            { id: "b", text: "100 mL" },
            { id: "c", text: "500 mL" },
            { id: "d", text: "1000 mL" },
          ],
          correctAnswers: ["d"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1 litre = 1000 millilitres.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A glass holds 250 mL of juice. How many full glasses are needed to fill a 1-litre (1000 mL) jug?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 glasses" },
            { id: "b", text: "3 glasses" },
            { id: "c", text: "4 glasses" },
            { id: "d", text: "5 glasses" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "250 + 250 + 250 + 250 = 1000 mL = 1 L, so 4 glasses fill the jug.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a two-pan balance, the left pan holds a 1 kg watermelon and the right pan holds 750 g of apples. What happens?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both pans stay level" },
            { id: "b", text: "The right pan sinks lower; add 250 g to the left pan" },
            { id: "c", text: "The left pan sinks lower; add 250 g to the right pan to balance" },
            { id: "d", text: "The left pan rises higher; add 500 g to the right pan" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1 kg = 1000 g is heavier than 750 g, so the left pan sinks lower. Adding 1000 - 750 = 250 g to the right pan balances both sides.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A half-kilogram weight equals 500 grams, and a half-litre bottle holds 500 millilitres.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Half of 1000 g is 500 g, and half of 1000 mL is 500 mL.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL items usually measured in LITRES or MILLILITRES (capacity):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Milk in a pouch" },
            { id: "b", text: "Water in a bucket" },
            { id: "c", text: "Cough syrup in a spoon" },
            { id: "d", text: "Potatoes in a sack" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Liquids like milk, water, and syrup are measured in L/mL; solid potatoes are weighed in kg/g.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Give and Take",
      description:
        "Ch. 12 — Standard column addition with carry-over and subtraction with borrowing/regrouping up to 3-digit numbers, plus real-life money/shopping problems.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>When shopkeepers add bills or give back change, they must add and subtract 3-digit numbers accurately! In <em>Give and Take</em>, we master column <strong>addition with carry-over</strong> and <strong>subtraction with borrowing (regrouping)</strong>, and check our answers using reverse operations.</p>
        <ul>
          <li>Add 2-digit and 3-digit numbers using Hundreds-Tens-Ones columns.</li>
          <li>Subtract 3-digit numbers cleanly with regrouping (borrowing 1 ten = 10 ones).</li>
          <li>Check subtraction answers using addition (<span class="note-formula">Difference + Subtrahend = Minuend</span>).</li>
        </ul>

        <h2>2. Addition & Subtraction Rules Table</h2>
        <table>
          <thead>
            <tr>
              <th>Operation</th>
              <th>Rule</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Addition (Carry-over)</span></td>
              <td>Always start from <strong>Ones</strong>. If sum &ge; 10, carry 1 to the next left column.</td>
              <td><span class="note-formula">248 + 135 = 383</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">Subtraction (Borrow)</span></td>
              <td>If top digit &lt; bottom digit, borrow 1 from left column (+10 to current column).</td>
              <td><span class="note-formula">432 - 165 = 267</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">Self-Check Rule</span></td>
              <td>Add your answer back to the number subtracted!</td>
              <td><span class="note-formula">267 + 165 = 432</span> &#10004;</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Golden Rule of Column Alignment</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Line Up H – T – O!</span>
          <p>When adding <span class="note-formula">345 + 28</span>, keep <strong>8</strong> under <strong>5</strong> (Ones) and <strong>2</strong> under <strong>4</strong> (Tens). Never align 28 under the Hundreds digit!</p>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — 3-Digit Addition with Carry</span>
          <p><strong>Problem:</strong> A library has <strong>268</strong> storybooks and buys <strong>157</strong> new books. Find the total books.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><strong>Ones:</strong> <span class="note-formula">8 + 7 = 15</span> &rarr; write <strong>5</strong>, carry <strong>1</strong> to Tens.</li>
            <li><strong>Tens:</strong> <span class="note-formula">1 (carry) + 6 + 5 = 12</span> &rarr; write <strong>2</strong>, carry <strong>1</strong> to Hundreds.</li>
            <li><strong>Hundreds:</strong> <span class="note-formula">1 (carry) + 2 + 1 = 4</span>.</li>
            <li>Total = <strong>425 books</strong>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — 3-Digit Subtraction with Regrouping</span>
          <p><strong>Problem:</strong> Subtract <span class="note-formula">504 - 238</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Ones: 4 &lt; 8, and Tens has 0! Borrow 1 hundred from 5 (5 becomes <strong>4</strong>) &rarr; Tens becomes 10, then lend 1 ten to Ones (Tens becomes <strong>9</strong>, Ones becomes <strong>14</strong>).</li>
            <li><strong>Ones:</strong> <span class="note-formula">14 - 8 = 6</span>.</li>
            <li><strong>Tens:</strong> <span class="note-formula">9 - 3 = 6</span>.</li>
            <li><strong>Hundreds:</strong> <span class="note-formula">4 - 2 = 2</span>.</li>
            <li>Answer = <strong>266</strong>. Check: <span class="note-formula">266 + 238 = 504</span>!</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Shopping Change</span>
          <p><strong>Problem:</strong> Kabir pays ₹500 for a school bag costing ₹345. How much change should he get back?</p>
          <p><strong>Solution:</strong> <span class="note-formula">₹500 - ₹345 = ₹155</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Borrowing Across Zero</span>
          <p>In <span class="note-formula">500 - 145</span>, after borrowing 1 from 50 tens, 50 becomes <strong>49 tens</strong> (4 hundreds, 9 tens) and ones becomes <strong>10</strong>: <span class="note-formula">10-5=5, 9-4=5, 4-1=3 &rarr; 355</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "Calculate: 247 + 165",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "302" },
            { id: "b", text: "412" },
            { id: "c", text: "402" },
            { id: "d", text: "312" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Ones: 7+5=12 (2, carry 1); Tens: 1+4+6=11 (1, carry 1); Hundreds: 1+2+1=4 -> 412.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A shopkeeper had 400 kites and sold 155 kites. How many kites are left?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "245" },
            { id: "b", text: "255" },
            { id: "c", text: "345" },
            { id: "d", text: "555" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "400 - 155 = 245 (Check: 245 + 155 = 400).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "To check whether 350 - 125 = 225 is correct, we can add 225 + 125 and see if it equals 350.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Addition is the inverse (reverse) operation of subtraction, so Difference + Subtrahend = Minuend.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL calculations whose answer is 300:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "175 + 125" },
            { id: "b", text: "540 - 240" },
            { id: "c", text: "450 - 150" },
            { id: "d", text: "190 + 120" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "175+125=300, 540-240=300, and 450-150=300; whereas 190+120=310.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A library has 268 storybooks and buys 157 new books. How many books does it have in total?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "415" },
            { id: "b", text: "425" },
            { id: "c", text: "325" },
            { id: "d", text: "435" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ones: 8+7=15 (5, carry 1); Tens: 1+6+5=12 (2, carry 1); Hundreds: 1+2+1=4 -> 425 books.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Kabir pays Rs. 500 for a school bag costing Rs. 345. How much change should he get back?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rs. 145" },
            { id: "b", text: "Rs. 155" },
            { id: "c", text: "Rs. 165" },
            { id: "d", text: "Rs. 255" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "500 - 345 = 155 (Check: 155 + 345 = 500).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Subtract 504 - 238 carefully with regrouping across zero. What is the difference?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "266" },
            { id: "b", text: "276" },
            { id: "c", text: "366" },
            { id: "d", text: "334" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Regroup 504 as 4 hundreds + 9 tens + 14 ones. Then 14-8=6, 9-3=6, 4-2=2 -> 266 (Check: 266 + 238 = 504).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When writing 345 + 28 in columns, you should place 2 under 3 (Hundreds) and 8 under 4 (Tens).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Always align H-T-O from the right: 8 goes under 5 (Ones) and 2 goes under 4 (Tens).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL subtractions whose answer is 355:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "500 - 145" },
            { id: "b", text: "600 - 245" },
            { id: "c", text: "480 - 125" },
            { id: "d", text: "500 - 155" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "500-145=355, 600-245=355, and 480-125=355; whereas 500-155=345.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Time Goes On",
      description:
        "Ch. 13 — Reading analog clocks (hours, half-past, minutes), sequencing daily events, and understanding calendars (days, weeks, months, leap year).",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Every day runs on time—waking up, going to school, lunch break, playtime, and birthdays on the calendar! In <em>Time Goes On</em>, we learn to read an <strong>analog clock</strong> accurately and navigate <strong>calendars</strong> across all 12 months.</p>
        <ul>
          <li>Tell the <strong>Hour hand</strong> (short hand) from the <strong>Minute hand</strong> (long hand).</li>
          <li>Read o'clock, half-past (:30), and 5-minute intervals on a clock face.</li>
          <li>Know days in a week (7), months in a year (12), and days in each month (30, 31, 28/29).</li>
        </ul>

        <h2>2. Clock & Calendar Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Time Unit</th>
              <th>Equivalent Value</th>
              <th>Key Fact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">1 Hour</span></td>
              <td>60 minutes</td>
              <td>Minute hand moves 5 min per big number (1 to 12)</td>
            </tr>
            <tr>
              <td><span class="note-formula">1 Day</span></td>
              <td>24 hours</td>
              <td>Hour hand completes 2 full rounds in 1 day</td>
            </tr>
            <tr>
              <td><span class="note-formula">1 Week</span></td>
              <td>7 days</td>
              <td>Monday through Sunday</td>
            </tr>
            <tr>
              <td><span class="note-formula">1 Year</span></td>
              <td>12 months / 365 days</td>
              <td>Leap year (every 4 years) has <strong>366 days</strong> (Feb = 29)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Months & Number of Days</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Knuckle Trick for Month Days</span>
          <ul>
            <li><strong>31 days (7 months):</strong> Jan, Mar, May, Jul, Aug, Oct, Dec.</li>
            <li><strong>30 days (4 months):</strong> Apr, Jun, Sep, Nov.</li>
            <li><strong>February:</strong> 28 days in an ordinary year, <strong>29 days</strong> in a leap year.</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Reading the Clock</span>
          <p><strong>Problem:</strong> What time is it when the short hour hand is halfway between 4 and 5, and the long minute hand points to 6?</p>
          <p><strong>Solution:</strong> The minute hand at 6 means <span class="note-formula">6 &times; 5 = 30 minutes</span>. Since the hour hand has passed 4, the time is <strong>4:30</strong> (half-past 4).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Elapsed Time</span>
          <p><strong>Problem:</strong> School art class starts at <strong>10:15</strong> and ends at <strong>11:00</strong>. How long is the art class?</p>
          <p><strong>Solution:</strong> From 10:15 to 11:00 is <span class="note-formula">60 - 15 = 45 minutes</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Calendar Day Calculation</span>
          <p><strong>Problem:</strong> If <strong>5th March</strong> is a Wednesday, what day of the week is <strong>12th March</strong>?</p>
          <p><strong>Solution:</strong> Since 1 week = 7 days, <span class="note-formula">5 + 7 = 12</span>. Adding 7 days brings us back to the exact same weekday: <strong>Wednesday</strong>!</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Minute Hand at 3 Does NOT Mean 3 Minutes!</span>
          <p>Each number on a clock face stands for <strong>5 minutes</strong>! When the minute hand points to 3, it is <span class="note-formula">3 &times; 5 = 15 minutes</span> (quarter past).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Time Goes On — Clock & Calendar Quick Guide",
          description: "Pocket revision for clock reading, elapsed minutes, and month lengths.",
          htmlContent: `
            <h2>Clock &amp; Calendar Quick Sheet</h2>
            <ul>
              <li>Minute hand at 12 = <span class="note-formula">:00</span> | at 3 = <span class="note-formula">:15</span> | at 6 = <span class="note-formula">:30</span> | at 9 = <span class="note-formula">:45</span></li>
              <li><strong>a.m.</strong> = midnight (12:00) to noon (12:00) | <strong>p.m.</strong> = noon to midnight.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "On an analog clock, if the hour hand is just past 7 and the minute hand points to 3, what time is it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7:03" },
            { id: "b", text: "7:15" },
            { id: "c", text: "3:35" },
            { id: "d", text: "7:30" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The minute hand at 3 means 3 × 5 = 15 minutes, so the time is 7:15.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many days does a leap year have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "364" },
            { id: "b", text: "365" },
            { id: "c", text: "366" },
            { id: "d", text: "360" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In a leap year, February has 29 days instead of 28, giving 366 days in total.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "There are 60 minutes in 1 hour.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1 hour = 60 minutes, and the minute hand completes 1 full circle every hour.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL months that have exactly 30 days:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "April" },
            { id: "b", text: "June" },
            { id: "c", text: "July" },
            { id: "d", text: "November" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "April, June, September, and November have 30 days; July has 31 days.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a clock, if the hour hand is halfway between 4 and 5 and the minute hand points to 6, what time is it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4:06" },
            { id: "b", text: "4:30" },
            { id: "c", text: "5:30" },
            { id: "d", text: "6:20" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The minute hand at 6 stands for 6 × 5 = 30 minutes, and the hour hand is past 4, so the time is 4:30 (half-past 4).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "School art class starts at 10:15 and ends at 11:00. How long is the art class?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30 minutes" },
            { id: "b", text: "45 minutes" },
            { id: "c", text: "55 minutes" },
            { id: "d", text: "15 minutes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "From 10:15 to 11:00 is 60 - 15 = 45 minutes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If 5th March is a Wednesday, what day of the week is 19th March?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Monday" },
            { id: "b", text: "Tuesday" },
            { id: "c", text: "Wednesday" },
            { id: "d", text: "Friday" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1 week = 7 days, so 5 + 7 = 12th (Wednesday) and 12 + 7 = 19th (also Wednesday).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When the long minute hand points to 9 on an analog clock, it shows 45 minutes past the hour.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Each big number equals 5 minutes, so 9 × 5 = 45 minutes (:45).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL months that have 31 days:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "January" },
            { id: "b", text: "March" },
            { id: "c", text: "August" },
            { id: "d", text: "February" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "January, March, and August each have 31 days; February has 28 days (29 in a leap year).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Surajkund Fair",
      description:
        "Ch. 14 — Exploring line symmetry (mirror halves), repeating tile/craft patterns, and organizing information in pictographs & tables.",
      htmlContent: `
        <h2>1. Learning Objectives & Fair Context</h2>
        <p>Our final chapter takes a joyful trip to the famous <strong>Surajkund Crafts Mela</strong> in Haryana! Everywhere we look—on pottery, handwoven shawls, kites, paper cut-outs, and stall counters—we spot <strong>mirror symmetry</strong>, <strong>repeating patterns</strong>, and <strong>data tables</strong> counting visitors and crafts.</p>
        <ul>
          <li>Identify <strong>symmetrical shapes</strong> and draw a <strong>line of symmetry</strong> (mirror half).</li>
          <li>Extend growing and repeating number or picture <strong>patterns</strong>.</li>
          <li>Read and answer questions from a simple <strong>pictograph or tally table</strong>.</li>
        </ul>

        <h2>2. Symmetry & Pattern Concepts Table</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Meaning</th>
              <th>Examples at the Fair</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Line of Symmetry</span></td>
              <td>A fold line splitting a figure into two exact matching mirror halves</td>
              <td>Butterfly, earthen pot, letters <strong>A, H, M, O</strong></td>
            </tr>
            <tr>
              <td><span class="note-formula">Asymmetric Figure</span></td>
              <td>Cannot be folded into two matching halves</td>
              <td>Letters <strong>F, G, J, P</strong>, a shoe</td>
            </tr>
            <tr>
              <td><span class="note-formula">Data / Pictograph</span></td>
              <td>Uses pictures or tallies to compare quantities quickly</td>
              <td>Stall sales chart (pots, toys, bangles)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Watch the Scale on Pictographs!</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Always Check the Key First</span>
          <p>Before counting pictures in a pictograph, read the key at the bottom! Sometimes 1 star &#9733; stands for <strong>1 item</strong>, and sometimes 1 star &#9733; stands for <strong>2 or 5 items</strong>.</p>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Alphabet Mirror Symmetry</span>
          <p><strong>Problem:</strong> Which of the capital letters <strong>M, N, T, R</strong> have a vertical line of symmetry?</p>
          <p><strong>Solution:</strong> Folding down the middle: <strong>M</strong> and <strong>T</strong> match left-to-right perfectly (Yes). <strong>N</strong> and <strong>R</strong> do not match (No).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Completing a Number Pattern</span>
          <p><strong>Problem:</strong> Find the next two numbers in: <span class="note-formula">5, 10, 15, 20, ___, ___</span> and <span class="note-formula">100, 90, 80, ___, ___</span>.</p>
          <p><strong>Solution:</strong> First pattern adds 5 each time &rarr; <strong>25, 30</strong>. Second pattern subtracts 10 each time &rarr; <strong>70, 60</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Reading Fair Sales Data</span>
          <p><strong>Problem:</strong> At a craft stall, each pot icon stands for <strong>2 pots sold</strong>. Monday shows 4 icons and Tuesday shows 6 icons. How many pots were sold in total on both days?</p>
          <p><strong>Solution:</strong> Total icons = <span class="note-formula">4 + 6 = 10 icons</span>. Since each icon = 2 pots, total sold = <span class="note-formula">10 &times; 2 = 20 pots</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Fold, Don't Just Cut in Half!</span>
          <p>Two halves of the same area are NOT necessarily symmetrical—when folded along the line of symmetry, one half must lie <strong>completely on top of the other</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "Which capital letter has a vertical line of symmetry (mirror halves)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "F" },
            { id: "b", text: "A" },
            { id: "c", text: "J" },
            { id: "d", text: "L" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Folding capital letter A vertically down the centre gives two matching mirror halves.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What comes next in the pattern: 12, 16, 20, 24, ___?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "26" },
            { id: "b", text: "28" },
            { id: "c", text: "30" },
            { id: "d", text: "32" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Each number increases by 4: 24 + 4 = 28.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The capital letter 'P' can be folded into two matching mirror halves.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The letter P has no vertical or horizontal line of symmetry.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a pictograph where 1 smiley stands for 5 students, select ALL true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "3 smileys represent 15 students." },
            { id: "b", text: "5 smileys represent 25 students." },
            { id: "c", text: "2 smileys represent 7 students." },
            { id: "d", text: "4 smileys represent 20 students." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "3×5=15, 5×5=25, and 4×5=20; whereas 2 smileys represent 2×5=10 students.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Find the next two numbers in the decreasing pattern: 100, 90, 80, ___, ___.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "75, 70" },
            { id: "b", text: "70, 60" },
            { id: "c", text: "60, 50" },
            { id: "d", text: "85, 90" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Each step subtracts 10: 80 - 10 = 70, and 70 - 10 = 60.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pair of capital letters BOTH have a vertical line of symmetry (mirror halves)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "N and R" },
            { id: "b", text: "M and T" },
            { id: "c", text: "F and G" },
            { id: "d", text: "J and L" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Folding M and T vertically down the middle creates two exact matching mirror halves.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "At a Surajkund pottery stall, each pot icon stands for 2 pots sold. Monday shows 4 icons and Tuesday shows 6 icons. How many pots were sold in total on both days?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 pots" },
            { id: "b", text: "12 pots" },
            { id: "c", text: "20 pots" },
            { id: "d", text: "24 pots" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Total icons = 4 + 6 = 10 icons. Since 1 icon = 2 pots, total sold = 10 × 2 = 20 pots.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If you cut any shape into two pieces of the same size, those two pieces are always mirror-symmetrical when folded.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! To have mirror symmetry, folding along the line of symmetry must make one half lie completely on top of the other.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL capital letters that have a vertical line of symmetry:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A" },
            { id: "b", text: "H" },
            { id: "c", text: "M" },
            { id: "d", text: "F" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A, H, and M fold cleanly into matching left and right halves; F does not.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
