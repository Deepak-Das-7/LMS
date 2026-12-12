import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS2_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "Joyful Mathematics (NCERT Class 2) — All 13 chapters covering counting in tens, 3D & 2D shapes, shadows, lines, 2-digit addition & subtraction, measurement, equal grouping, calendar/seasons, data handling, and money.",
  books: [
    {
      title: "Class 2 Joyful Mathematics — Complete Concept & Word-Problem Workbook",
      author: "EduPulse Primary Mathematics Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Complete Class 2 Joyful Mathematics study guide covering all 13 chapters with tens-ones grouping, shapes & lines, 2-digit addition/subtraction with regrouping, multiplication & division readiness, calendar, money, and measurement.",
      fileName: "class2-joyful-mathematics-workbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Counting in Tens, Shapes, Shadows & Lines (Ch. 1 - 5)",
          lines: [
            "1. A Day at the Beach: Counting in tens and ones (shells, pebbles, coconuts); place value up to 99; expanded form.",
            "2. Shapes Around Us: 3D solids (Cube, Cuboid, Cylinder, Cone, Sphere) - faces, edges, corners, rolling & sliding.",
            "3. Fun with Numbers (Up to 100): Number line jumps, skip counting by 2s, 5s, 10s, before/after/between, odd & even.",
            "4. Shadow Story: Tracing 2D shapes (Circle, Square, Rectangle, Triangle) from 3D object shadows (Togalu puppetry).",
            "5. Playing with Lines: Standing (vertical), Sleeping (horizontal), Slanting (diagonal), and Curved lines.",
          ],
        },
        {
          heading: "Part II: Addition, Subtraction, Weight & Grouping (Ch. 6 - 8)",
          lines: [
            "6. Decoration for Festival: 2-digit addition & subtraction without and with regrouping (carrying & borrowing); number patterns.",
            "7. Rani's Gift: Comparing weights (heavier/lighter) with a balance scale; non-standard weights & Kilogram/Gram intro.",
            "8. Grouping and Sharing: Equal groups (multiplication readiness) and fair sharing (division readiness) e.g. 12 / 3 = 4.",
          ],
        },
        {
          heading: "Part III: Calendar, Capacity, Data, Money & Length (Ch. 9 - 13)",
          lines: [
            "9. Which Season is it?: 12 months of the year, days in each month (30/31/28), reading clocks (hour hand & minute hand).",
            "10. Fun at the Water Park: Capacity (Litre/Millilitre intro); comparing how many cups/mugs fill jugs and buckets.",
            "11. Data Handling: Pictographs & tally marks; reading tables to find most, least, sum, and difference.",
            "12. How Much Can We Spend?: Adding coins and notes up to Rs 100, shopping bills, and finding change.",
            "13. The Longest Step: Measuring length with handspan, pace, foot, and Metre/Centimetre ruler.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 2 Mathematics — Unit Test 1 (Numbers, Shapes, Lines & Addition)",
      description:
        "Covers Chapters 1 to 6: Counting in Tens, 3D/2D Shapes, Numbers up to 100, Shadows, Lines, and Festival Addition & Subtraction.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "A Day at the Beach",
        "Shapes Around Us",
        "Fun with Numbers (Up to 100)",
        "Shadow Story",
        "Playing with Lines",
        "Decoration for Festival",
      ],
    },
    {
      title: "Class 2 Mathematics — Unit Test 2 (Measurement, Grouping, Time, Data & Money)",
      description:
        "Covers Chapters 7 to 13: Weight, Grouping & Sharing, Calendar & Seasons, Water Park Capacity, Data Handling, Money, and Length.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Rani’s Gift",
        "Grouping and Sharing",
        "Which Season is it?",
        "Fun at the Water Park",
        "Data Handling",
        "How Much Can We Spend?",
        "The Longest Step",
      ],
    },
  ],
  chapters: [
    {
      title: "A Day at the Beach",
      description:
        "Ch. 1 — Counting shells and coconuts by grouping into Tens and Ones, writing 2-digit numbers, and comparing counts.",
      htmlContent: `
        <h2>1. Learning Objectives & Grouping at the Beach</h2>
        <p>Suraj and Meera collected shiny seashells on a sunny beach! When there are lots of shells, counting 1, 2, 3... one by one is slow and easy to mix up. Making <strong>groups of 10</strong> makes counting fast and accurate!</p>
        <ul>
          <li>Group large collections into <strong>Tens (10s)</strong> and <strong>Ones (1s)</strong>.</li>
          <li>Write any 2-digit number in <strong>expanded form</strong> (e.g., <span class="note-formula">46 = 40 + 6</span>).</li>
          <li>Compare numbers using <strong>&gt;, &lt;, =</strong>.</li>
        </ul>

        <h2>2. Place Value & Comparison Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Tens &amp; Ones Power Rule</span>
          <ul>
            <li><span class="note-formula">10 Ones = 1 Ten</span> | <span class="note-formula">10 Tens = 1 Hundred (100)</span></li>
            <li>For any number <span class="note-formula">AB</span>: <strong>A</strong> tells how many groups of 10; <strong>B</strong> tells how many extra ones.</li>
            <li>Comparison symbols: <span class="note-formula">&gt;</span> (greater than), <span class="note-formula">&lt;</span> (less than), <span class="note-formula">=</span> (equal to). Memory trick: the hungry crocodile mouth always opens toward the <strong>BIGGER</strong> number!</li>
          </ul>
        </div>

        <h2>3. Shell-Counting Table</h2>
        <table>
          <thead>
            <tr>
              <th>Groups of 10 Shells</th>
              <th>Extra Loose Shells</th>
              <th>Total Shells</th>
              <th>Number Name</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>3 Tens (30)</td><td>5 Ones</td><td><span class="note-formula">35</span></td><td>Thirty-five</td></tr>
            <tr><td>5 Tens (50)</td><td>8 Ones</td><td><span class="note-formula">58</span></td><td>Fifty-eight</td></tr>
            <tr><td>7 Tens (70)</td><td>0 Ones</td><td><span class="note-formula">70</span></td><td>Seventy</td></tr>
            <tr><td>9 Tens (90)</td><td>4 Ones</td><td><span class="note-formula">94</span></td><td>Ninety-four</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Counting Seashell Bags</span>
          <p><strong>Problem:</strong> Meera packs <strong>10 shells</strong> in each small bag. She makes <strong>6 full bags</strong> and has <strong>7 extra shells</strong> in her hand. How many shells did she collect?</p>
          <p><strong>Solution:</strong> 6 bags of 10 = 60 shells. Add 7 extra: <span class="note-formula">60 + 7 = 67</span> shells.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Using &gt;, &lt;, or =</span>
          <p><strong>Problem:</strong> Compare: (a) <span class="note-formula">48 __ 52</span> &nbsp;&nbsp; (b) <span class="note-formula">83 __ 81</span> &nbsp;&nbsp; (c) <span class="note-formula">60 + 4 __ 64</span></p>
          <p><strong>Solution:</strong><br/>
          (a) 4 Tens &lt; 5 Tens &rarr; <span class="note-formula">48 &lt; 52</span><br/>
          (b) Tens equal (8), 3 Ones &gt; 1 One &rarr; <span class="note-formula">83 &gt; 81</span><br/>
          (c) 60 + 4 is 64 &rarr; <span class="note-formula">60 + 4 = 64</span></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Regrouping Extra Ones into a Ten!</span>
          <p><strong>Problem:</strong> Suraj has <strong>3 tens</strong> and <strong>14 ones</strong>. What number is that?</p>
          <p><strong>Solution:</strong> 14 ones = 1 Ten + 4 Ones! Add that 1 Ten to 3 Tens &rarr; <strong>4 Tens + 4 Ones = 44</strong>!</p>
        </div>

        <h2>5. Common Mistakes & Quick Check</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out!</span>
          <ul>
            <li>Never put more than 9 in the Ones place—once you reach 10 ones, bundle them into 1 Ten!</li>
            <li>Point the sharp tip of <span class="note-formula">&lt;</span> or <span class="note-formula">&gt;</span> toward the <strong>smaller</strong> number.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Riya has 7 packets of 10 shells each and 3 loose shells. How many shells does she have in total?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "37" },
            { id: "b", text: "70" },
            { id: "c", text: "73" },
            { id: "d", text: "10" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "7 packets of 10 = 70 shells. Plus 3 loose shells = 70 + 3 = 73.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which symbol correctly fits in: 68 ___ 86?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: ">" },
            { id: "b", text: "<" },
            { id: "c", text: "=" },
            { id: "d", text: "+" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "68 has 6 Tens while 86 has 8 Tens, so 68 is less than 86 (68 < 86).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "2 Tens and 15 Ones together equal 35.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "2 Tens = 20, and 20 + 15 = 35 (which is 3 Tens and 5 Ones).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL expressions that equal 54:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "50 + 4" },
            { id: "b", text: "5 Tens + 4 Ones" },
            { id: "c", text: "4 Tens + 14 Ones" },
            { id: "d", text: "40 + 5" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "50+4 = 54, 5 Tens + 4 Ones = 54, and 40 + 14 = 54. 40 + 5 = 45.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Meera packs 10 seashells into each bag. She makes 6 full bags and has 7 loose shells left in her hand. How many shells did she collect?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "13" },
            { id: "b", text: "67" },
            { id: "c", text: "76" },
            { id: "d", text: "60" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "6 bags of 10 shells = 60 shells. Adding 7 loose shells gives 60 + 7 = 67 shells.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What 2-digit number is equal to 3 Tens and 14 Ones?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "31" },
            { id: "b", text: "34" },
            { id: "c", text: "44" },
            { id: "d", text: "17" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "14 Ones = 1 Ten + 4 Ones. Adding that 1 Ten to 3 Tens gives 4 Tens + 4 Ones = 44!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which number comparison is CORRECT?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "48 > 52" },
            { id: "b", text: "83 > 81" },
            { id: "c", text: "60 + 4 < 64" },
            { id: "d", text: "94 < 49" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Both 83 and 81 have 8 Tens, and 3 Ones > 1 One, so 83 > 81 is correct! (48 < 52, 60+4 = 64, and 94 > 49.)",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the number 58, the digit 5 stands for 5 Tens (50) and the digit 8 stands for 8 Ones.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! In expanded form, 58 = 50 + 8 (5 Tens and 8 Ones).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL numbers that are GREATER than 65:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "70" },
            { id: "b", text: "83" },
            { id: "c", text: "94" },
            { id: "d", text: "58" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "70, 83, and 94 have 7, 8, and 9 Tens, all greater than 65 (6 Tens 5 Ones). 58 is smaller than 65.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Shapes Around Us",
      description:
        "Ch. 2 — Exploring 3D solid shapes (cube, cuboid, cylinder, cone, sphere), flat & curved faces, corners, edges, and rolling vs sliding.",
      htmlContent: `
        <h2>1. Learning Objectives & Solid 3D Shapes</h2>
        <p>Look at your lunchbox, birthday party cap, dice, water bottle, and football! Every object has a 3D shape. In <strong>Shapes Around Us</strong>, we sort real objects into the five main 3D shapes and count their faces, edges, and corners.</p>
        <ul>
          <li>Recognise <strong>Cube, Cuboid, Cylinder, Cone,</strong> and <strong>Sphere</strong>.</li>
          <li>Distinguish <strong>flat faces</strong> from <strong>curved surfaces</strong>.</li>
          <li>Know which shapes <strong>roll</strong>, <strong>slide</strong>, or <strong>do both</strong>.</li>
        </ul>

        <h2>2. Complete 3D Shapes Properties Table</h2>
        <table>
          <thead>
            <tr>
              <th>3D Shape</th>
              <th>Real-Life Examples</th>
              <th>Surface / Faces</th>
              <th>Rolls or Slides?</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Cube</strong></td><td>Dice, Rubik's cube, ice cube</td><td>6 equal square flat faces, 8 corners</td><td>Slides only</td></tr>
            <tr><td><strong>Cuboid</strong></td><td>Matchbox, brick, book, pencil box</td><td>6 rectangle/square flat faces, 8 corners</td><td>Slides only</td></tr>
            <tr><td><strong>Sphere</strong></td><td>Football, marble, laddoo, globe</td><td>1 curved round surface, 0 corners</td><td>Rolls only</td></tr>
            <tr><td><strong>Cylinder</strong></td><td>Steel tumbler, candle, drum, pipe</td><td>2 flat circular faces + 1 curved surface</td><td>Both rolls &amp; slides!</td></tr>
            <tr><td><strong>Cone</strong></td><td>Birthday cap, ice-cream cone, funnel</td><td>1 flat circle base + 1 curved side + 1 tip</td><td>Both rolls &amp; slides!</td></tr>
          </tbody>
        </table>

        <h2>3. Corners (Vertices) & Edges</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Feel the Shape!</span>
          <ul>
            <li>A <strong>face</strong> is the flat or curved outside surface.</li>
            <li>An <strong>edge</strong> is the line where two faces meet.</li>
            <li>A <strong>corner</strong> is the sharp point where edges meet. A sphere has <strong>0 corners</strong>!</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Guess the 3D Shape</span>
          <p><strong>Problem:</strong> "I have 2 flat round ends and 1 curved body. You can roll me on my side or stand me upright to slide. Who am I?"</p>
          <p><strong>Solution:</strong> A <strong>Cylinder</strong> (like a water bottle or drum)!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Cube vs Cuboid</span>
          <p><strong>Problem:</strong> How is a <strong>dice (cube)</strong> different from a <strong>brick (cuboid)</strong>?</p>
          <p><strong>Solution:</strong> Both have 6 flat faces and 8 corners, but in a <strong>cube</strong> all 6 faces are <em>equal squares</em>, while in a <strong>cuboid</strong> the faces are <em>rectangles</em> (different lengths/widths).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Counting Corners on a Book</span>
          <p><strong>Problem:</strong> Touch a closed hardcover book (cuboid). How many flat faces and sharp corners does it have?</p>
          <p><strong>Answer:</strong> It has <strong>6 flat faces</strong> (front, back, top, bottom, spine, open side) and <strong>8 corners</strong> (4 on top, 4 on bottom).</p>
        </div>

        <h2>5. Common Mistakes & Activity Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Do Not Confuse 2D and 3D!</span>
          <p>A flat drawing of a circle on paper is a <strong>Circle (2D)</strong>, while a solid round ball you can hold in both hands is a <strong>Sphere (3D)</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "Which 3D shape looks like a birthday party cap or an ice-cream cone?",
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
          explanation: "A cone has one flat circular base, one curved side, and tapers to one pointed tip.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many corners does a sphere (like a rubber ball) have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0" },
            { id: "b", text: "4" },
            { id: "c", text: "6" },
            { id: "d", text: "8" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A sphere is completely curved all around and has 0 flat faces and 0 corners.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A cube has 6 equal square faces and 8 corners.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Just like a dice, every cube has 6 equal square faces, 12 edges, and 8 corners.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL objects that have a CYLINDER shape:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A battery cell" },
            { id: "b", text: "A steel drinking glass/can" },
            { id: "c", text: "A chalk stick" },
            { id: "d", text: "A football" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A battery cell, can, and chalk stick are cylindrical. A football is a sphere.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which 3D shape has 2 flat circular faces and 1 curved surface, and can both roll and slide?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cube" },
            { id: "b", text: "Sphere" },
            { id: "c", text: "Cylinder" },
            { id: "d", text: "Cuboid" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A cylinder (like a water bottle or drum) has 2 flat circular ends and 1 curved middle surface, so it rolls on its side and slides on its flat end.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How is a dice (cube) different from a brick (cuboid)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A cube has 0 corners while a brick has 8 corners" },
            { id: "b", text: "All 6 flat faces of a cube are equal squares, while a cuboid has rectangular faces" },
            { id: "c", text: "A brick can roll smoothly like a football" },
            { id: "d", text: "A cube has 12 circular faces" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Both cubes and cuboids have 6 flat faces and 8 corners, but a cube's 6 faces are all equal squares whereas a cuboid's faces are rectangles.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Touch a closed hardcover book (cuboid). How many flat faces and sharp corners does it have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 flat faces and 4 corners" },
            { id: "b", text: "6 flat faces and 8 corners" },
            { id: "c", text: "2 flat faces and 0 corners" },
            { id: "d", text: "8 flat faces and 6 corners" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A closed book is a cuboid with 6 flat faces (front, back, top, bottom, spine, open side) and 8 corners (4 on top, 4 on bottom).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A football is a 3D Sphere that rolls on its curved surface and cannot slide on a flat face.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! A sphere has 1 continuous curved surface and no flat faces, so it rolls only.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL 3D shapes or objects that can BOTH roll and slide:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cylinder (like a steel tumbler)" },
            { id: "b", text: "Cone (like a birthday cap)" },
            { id: "c", text: "A round candle (cylinder)" },
            { id: "d", text: "Dice (cube)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Cylinders and cones have both a flat circular base (to slide) and a curved surface (to roll). A cube has only flat faces so it slides only.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Fun with Numbers (Up to 100)",
      description:
        "Ch. 3 — Number grid 1 to 100, skip counting (2s, 5s, 10s), jumping forward and backward on a number line, and even/odd numbers.",
      htmlContent: `
        <h2>1. Learning Objectives & The 1-to-100 Grid</h2>
        <p>Numbers up to <strong>100</strong> are full of hidden patterns! On the 1-to-100 number chart (like a Snakes &amp; Ladders board), moving 1 step right adds <strong>+1</strong>, and moving 1 row down adds <strong>+10</strong>!</p>
        <ul>
          <li>Locate numbers quickly on the <strong>1 to 100 grid</strong>.</li>
          <li>Skip count forward and backward by <strong>2s, 5s, and 10s</strong>.</li>
          <li>Spot <strong>Even</strong> and <strong>Odd</strong> numbers using pairing.</li>
        </ul>

        <h2>2. Number Grid Shortcuts & Even/Odd Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Magic Moves on the 100-Chart</span>
          <ul>
            <li><strong>1 step right:</strong> <span class="note-formula">+ 1</span> (e.g., 34 &rarr; 35) | <strong>1 step left:</strong> <span class="note-formula">- 1</span> (e.g., 34 &rarr; 33)</li>
            <li><strong>1 row down:</strong> <span class="note-formula">+ 10</span> (e.g., 34 &rarr; 44) | <strong>1 row up:</strong> <span class="note-formula">- 10</span> (e.g., 34 &rarr; 24)</li>
            <li><strong>Even Numbers:</strong> End in <span class="note-formula">0, 2, 4, 6, 8</span> (can be put in neat pairs!).</li>
            <li><strong>Odd Numbers:</strong> End in <span class="note-formula">1, 3, 5, 7, 9</span> (always 1 left over without a partner!).</li>
          </ul>
        </div>

        <h2>3. Skip Counting & Century Table</h2>
        <table>
          <thead>
            <tr>
              <th>Jump Rule</th>
              <th>Sample Sequence</th>
              <th>Where Used</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Skip by 2s</td><td><span class="note-formula">2, 4, 6, 8, 10, 12...</span></td><td>Counting pairs of shoes or socks</td></tr>
            <tr><td>Skip by 5s</td><td><span class="note-formula">5, 10, 15, 20, 25, 30...</span></td><td>Counting ₹5 coins or minutes on a clock</td></tr>
            <tr><td>Skip by 10s</td><td><span class="note-formula">10, 20, 30, 40... 100</span></td><td>Counting ₹10 notes or 10-bundles</td></tr>
            <tr><td>Century</td><td><span class="note-formula">100 (One Hundred)</span></td><td>Smallest 3-digit number (100 runs in cricket!)</td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Missing Numbers Around 55</span>
          <p><strong>Problem:</strong> On the 100-chart, find the number (a) 10 more than 55, (b) 10 less than 55, and (c) 1 more than 55.</p>
          <p><strong>Solution:</strong><br/>
          (a) 10 more than 55 = <span class="note-formula">55 + 10 = 65</span><br/>
          (b) 10 less than 55 = <span class="note-formula">55 - 10 = 45</span><br/>
          (c) 1 more than 55 = <span class="note-formula">55 + 1 = 56</span></p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Century in Cricket</span>
          <p><strong>Problem:</strong> A batsman has scored <strong>94 runs</strong>. How many more runs does he need to complete a <strong>century (100)</strong>?</p>
          <p><strong>Solution:</strong> Count forward from 94 to 100 (95, 96, 97, 98, 99, 100) &rarr; <span class="note-formula">100 - 94 = 6 runs</span>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Even or Odd?</span>
          <p><strong>Problem:</strong> Sort <strong>28, 37, 60, 81</strong> into Even and Odd.</p>
          <p><strong>Solution:</strong> Look at the <em>Ones digit</em>: <strong>28</strong> (ends in 8) &amp; <strong>60</strong> (ends in 0) are <strong>Even</strong>; <strong>37</strong> (ends in 7) &amp; <strong>81</strong> (ends in 1) are <strong>Odd</strong>.</p>
        </div>

        <h2>5. Common Mistakes & Quick Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check the Ones Digit!</span>
          <p>To test if a big number like <strong>74</strong> is odd or even, ignore the 7 and look only at the <strong>4</strong>—since 4 is even, 74 is <strong>Even</strong>!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Fun with Numbers — 100-Chart & Even/Odd Sheet",
          description: "Quick rules for +10/-10 jumps, centuries, and odd/even endings.",
          htmlContent: `
            <h2>Number Magic Sheet</h2>
            <ul>
              <li><strong>Even endings:</strong> <span class="note-formula">0, 2, 4, 6, 8</span> | <strong>Odd endings:</strong> <span class="note-formula">1, 3, 5, 7, 9</span></li>
              <li><strong>1 Century = 100</strong> | <strong>Half Century = 50</strong></li>
              <li><strong>Smallest 3-digit number:</strong> <span class="note-formula">100</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What number is 10 MORE than 47?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "37" },
            { id: "b", text: "48" },
            { id: "c", text: "57" },
            { id: "d", text: "67" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Adding 10 increases the Tens digit by 1: 47 + 10 = 57.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A cricket player has scored 89 runs. How many more runs does she need to reach a century (100)?",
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
          explanation: "89 + 1 = 90, and 90 + 10 = 100. So 1 + 10 = 11 more runs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Every number that ends with 0, 2, 4, 6, or 8 is an EVEN number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Even numbers always end in 0, 2, 4, 6, or 8 and can be divided into equal pairs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL ODD numbers from the list:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "23" },
            { id: "b", text: "48" },
            { id: "c", text: "75" },
            { id: "d", text: "91" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation: "23, 75, and 91 end in 3, 5, and 1, so they are odd. 48 ends in 8, so it is even.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a 1-to-100 number chart, what number is 10 LESS than 55?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "45" },
            { id: "b", text: "54" },
            { id: "c", text: "65" },
            { id: "d", text: "56" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "10 less than 55 means moving 1 row up on the 100-chart: 55 - 10 = 45.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What comes next when skip counting forward by 5s: 15, 20, 25, 30, ____?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "31" },
            { id: "b", text: "35" },
            { id: "c", text: "40" },
            { id: "d", text: "32" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Adding 5 each time: 30 + 5 = 35.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A cricket player has scored 94 runs. How many more runs does he need to complete a century (100)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 runs" },
            { id: "b", text: "5 runs" },
            { id: "c", text: "6 runs" },
            { id: "d", text: "16 runs" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Counting forward from 94 to 100 (95, 96, 97, 98, 99, 100) gives 100 - 94 = 6 runs.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Moving 1 row UP on a 1-to-100 number chart subtracts 10 from the number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Each row on the 100-chart holds 10 numbers, so moving 1 row up subtracts 10 and 1 row down adds 10.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL EVEN numbers from the list:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "28" },
            { id: "b", text: "60" },
            { id: "c", text: "74" },
            { id: "d", text: "37" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "28, 60, and 74 end in 8, 0, and 4 (even digits). 37 ends in 7, so it is odd.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Shadow Story",
      description:
        "Ch. 4 — Togalu shadow puppetry, tracing flat 2D shapes (circle, square, rectangle, triangle) from 3D objects and shadows.",
      htmlContent: `
        <h2>1. Learning Objectives & Togalu Shadow Puppets</h2>
        <p>In Karnataka, artists perform <strong>Togalu Gombeyaata</strong>—a magical shadow puppet show using light and flat shapes! When you shine a torch on a 3D object or trace its bottom face on paper, you get a flat <strong>2D shape</strong> like a circle, square, rectangle, or triangle!</p>
        <ul>
          <li>Identify the four basic <strong>2D shapes</strong>: Circle, Square, Rectangle, Triangle.</li>
          <li>Count the <strong>sides</strong> and <strong>corners</strong> of each flat shape.</li>
          <li>Match 3D objects to the flat 2D shape they trace!</li>
        </ul>

        <h2>2. 2D Shapes Properties Table</h2>
        <table>
          <thead>
            <tr>
              <th>2D Shape</th>
              <th>Sides</th>
              <th>Corners</th>
              <th>Traced From Which 3D Object?</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Circle</strong></td><td>0 straight sides (1 curved edge)</td><td>0 corners</td><td>Coin, bangle, bottle cap, bowl</td></tr>
            <tr><td><strong>Square</strong></td><td>4 <strong>equal</strong> straight sides</td><td>4 corners</td><td>Dice (cube), square tile</td></tr>
            <tr><td><strong>Rectangle</strong></td><td>4 straight sides (opposite sides equal)</td><td>4 corners</td><td>Eraser, matchbox, postcard, book</td></tr>
            <tr><td><strong>Triangle</strong></td><td>3 straight sides</td><td>3 corners</td><td>Samosa, pizza slice, hanger</td></tr>
          </tbody>
        </table>

        <h2>3. How Shadows Work</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Light + Object = Shadow!</span>
          <p>When light hits an object that blocks light, a dark <strong>shadow</strong> falls behind it! Depending on how you hold a <strong>cylinder</strong> (like a glass) in front of a torch, its shadow can look like a <strong>circle</strong> (from the end) OR a <strong>rectangle</strong> (from the side)!</p>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Tracing a Matchbox vs a Bangle</span>
          <p><strong>Problem:</strong> Riya traces around a rectangular matchbox and a round bangle on her drawing sheet. Which two 2D shapes appear?</p>
          <p><strong>Solution:</strong> Tracing the matchbox gives a <strong>Rectangle</strong>, and tracing the bangle gives a <strong>Circle</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Total Corners Puzzle</span>
          <p><strong>Problem:</strong> Meera draws <strong>2 triangles</strong> and <strong>1 square</strong>. How many corners do all three shapes have together?</p>
          <p><strong>Solution:</strong> Each triangle has 3 corners (<span class="note-formula">3 + 3 = 6</span>), plus 1 square has 4 corners &rarr; <span class="note-formula">6 + 4 = 10 corners</span>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Square vs Rectangle</span>
          <p><strong>Problem:</strong> What is the main difference between a square and a rectangle?</p>
          <p><strong>Solution:</strong> Both have 4 straight sides and 4 corners, but in a <strong>square</strong> all 4 sides are equal, whereas in a <strong>rectangle</strong> the two opposite sides are equal (one pair longer, one pair shorter).</p>
        </div>

        <h2>5. Common Mistakes & Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Shape Check!</span>
          <p>A triangle always has <strong>3 sides</strong> even if it is tilted upside down or sideways—shapes do not change name when turned!</p>
        </div>
      `,
      questions: [
        {
          text: "Which 2D shape do you get if you trace around the rim of a bangle or a ₹5 coin?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Triangle" },
            { id: "b", text: "Square" },
            { id: "c", text: "Circle" },
            { id: "d", text: "Rectangle" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A bangle and coin have round edges, so tracing them makes a Circle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many straight sides and corners does a triangle have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 sides, 2 corners" },
            { id: "b", text: "3 sides, 3 corners" },
            { id: "c", text: "4 sides, 4 corners" },
            { id: "d", text: "0 sides, 0 corners" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'Tri' means three—every triangle has 3 straight sides and 3 corners.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a square, all four sides are equal in length.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A square has 4 equal sides and 4 square corners.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL shapes that have 4 straight sides and 4 corners:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Square" },
            { id: "b", text: "Rectangle" },
            { id: "c", text: "Circle" },
            { id: "d", text: "Triangle" },
          ],
          correctAnswers: ["a", "b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Both squares and rectangles have 4 straight sides and 4 corners. A triangle has 3 and a circle has 0.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which 2D shape do you get if you trace around the bottom face of a matchbox or a postcard?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Circle" },
            { id: "b", text: "Triangle" },
            { id: "c", text: "Rectangle" },
            { id: "d", text: "Cone" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A matchbox and a postcard have opposite straight sides equal, so tracing around them makes a Rectangle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Depending on how you hold a cylinder glass in front of a torch, what two different shadow shapes can it make?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A circle (from the end) or a rectangle (from the side)" },
            { id: "b", text: "A triangle or a star" },
            { id: "c", text: "Only a square" },
            { id: "d", text: "Only a sphere" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Shining light straight at the round end casts a circle shadow, while shining from the side casts a rectangle shadow!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Meera draws 2 triangles and 1 square on her sheet. How many corners do all three shapes have together?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7 corners" },
            { id: "b", text: "9 corners" },
            { id: "c", text: "10 corners" },
            { id: "d", text: "12 corners" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Each triangle has 3 corners (3 + 3 = 6), and 1 square has 4 corners: 6 + 4 = 10 corners altogether!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A triangle still remains a triangle with 3 straight sides even if it is turned upside down.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Turning or tilting a shape does not change its number of sides or its name.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL everyday items whose outline looks like a TRIANGLE:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A samosa" },
            { id: "b", text: "A pizza slice" },
            { id: "c", text: "A triangular clothes hanger" },
            { id: "d", text: "A round ₹5 coin" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A samosa, pizza slice, and triangular hanger have 3 sides and 3 corners like a triangle. A ₹5 coin traces a circle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Playing with Lines",
      description:
        "Ch. 5 — Identifying standing (vertical), sleeping (horizontal), slanting (diagonal), and curved lines in letters, drawings, and surroundings.",
      htmlContent: `
        <h2>1. Learning Objectives & Meet the Four Lines!</h2>
        <p>Every letter you write (like <strong>A, H, L, S, O</strong>) and every picture you draw is built from simple <strong>lines</strong>! When you hold a skipping rope tight, it makes a <strong>straight line</strong>; when you let it droop loosely, it makes a <strong>curved line</strong>!</p>
        <ul>
          <li>Tell apart <strong>Straight Lines</strong> and <strong>Curved Lines</strong>.</li>
          <li>Identify the three straight lines: <strong>Standing (Vertical)</strong>, <strong>Sleeping (Horizontal)</strong>, and <strong>Slanting (Diagonal)</strong>.</li>
          <li>Count lines inside capital letters and geometric drawings.</li>
        </ul>

        <h2>2. The Four Line Types Table</h2>
        <table>
          <thead>
            <tr>
              <th>Line Name</th>
              <th>How It Looks</th>
              <th>Real-Life &amp; Letter Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Standing Line</strong> (Vertical)</td><td>Goes straight up &amp; down (<span class="note-formula">|</span>)</td><td>Flagpole, tree trunk, side of letter <strong>I</strong>, <strong>T</strong></td></tr>
            <tr><td><strong>Sleeping Line</strong> (Horizontal)</td><td>Lies flat left to right (<span class="note-formula">&mdash;</span>)</td><td>Table top, shelf, middle bar of <strong>H</strong>, bottom of <strong>L</strong></td></tr>
            <tr><td><strong>Slanting Line</strong> (Diagonal)</td><td>Tilted like a slide (<span class="note-formula">/</span> or <span class="note-formula">\</span>)</td><td>Park slide, roof slope, letters <strong>A, V, X, Z</strong></td></tr>
            <tr><td><strong>Curved Line</strong></td><td>Bends smoothly like a smile or wave</td><td>Rainbow arch, river bend, letters <strong>C, O, S</strong></td></tr>
          </tbody>
        </table>

        <h2>3. Straight vs Curved Test</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Test a Line With a Ruler</span>
          <p>Place the edge of a straight ruler along a line: if it matches tightly from start to end, it is a <strong>straight line</strong> (standing, sleeping, or slanting). If it bends away from the ruler, it is a <strong>curved line</strong>!</p>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Counting Lines in Capital Letters</span>
          <p><strong>Problem:</strong> Count the standing, sleeping, and slanting lines in the letters <strong>H</strong> and <strong>A</strong>.</p>
          <p><strong>Solution:</strong><br/>
          &bull; Letter <strong>H</strong> = <strong>2 standing lines</strong> + <strong>1 sleeping line</strong>.<br/>
          &bull; Letter <strong>A</strong> = <strong>2 slanting lines</strong> + <strong>1 sleeping line</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Straight vs Curved Letters</span>
          <p><strong>Problem:</strong> Sort these letters into <em>Only Straight Lines</em> or <em>Has Curved Lines</em>: <strong>E, C, L, S, T, O</strong>.</p>
          <p><strong>Solution:</strong><br/>
          &bull; Only straight lines: <strong>E, L, T</strong>.<br/>
          &bull; Has curved lines: <strong>C, S, O</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Mixed Lines in 'D' and 'B'</span>
          <p><strong>Problem:</strong> Which types of lines make the capital letter <strong>D</strong>?</p>
          <p><strong>Solution:</strong> <strong>1 standing line</strong> on the left and <strong>1 curved line</strong> on the right!</p>
        </div>

        <h2>5. Common Mistakes & Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out!</span>
          <p>A <strong>slanting line</strong> is still a <em>straight</em> line—it is just tilted, NOT curved!</p>
        </div>
      `,
      questions: [
        {
          text: "Which type of line is shaped like a playground slide tilted from top to bottom?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sleeping line" },
            { id: "b", text: "Standing line" },
            { id: "c", text: "Slanting line" },
            { id: "d", text: "Curved line" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A tilted straight line (like a slide or letter V) is called a slanting line.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many standing lines and sleeping lines make the capital letter 'L'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 standing and 1 sleeping line" },
            { id: "b", text: "2 standing lines only" },
            { id: "c", text: "1 slanting and 1 curved line" },
            { id: "d", text: "2 sleeping lines only" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Capital 'L' has 1 vertical standing line and 1 horizontal sleeping line at the bottom.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Capital letter 'O' is made of a curved line.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "'O' has no straight lines or corners—it is one smooth closed curved line.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL capital letters made ONLY with straight lines (no curves):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "H" },
            { id: "b", text: "T" },
            { id: "c", text: "A" },
            { id: "d", text: "S" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "H, T, and A are drawn with straight lines only. S is a curved line.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which type of line goes straight up and down like a flagpole or tree trunk?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sleeping (Horizontal) line" },
            { id: "b", text: "Standing (Vertical) line" },
            { id: "c", text: "Curved line" },
            { id: "d", text: "Wavy circle" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A Standing (Vertical) line goes straight up and down like a flagpole or the side of letter I.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many standing lines and sleeping lines make the capital letter 'H'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 standing line and 2 sleeping lines" },
            { id: "b", text: "2 standing lines and 1 sleeping line" },
            { id: "c", text: "2 slanting lines and 1 sleeping line" },
            { id: "d", text: "2 curved lines" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Capital 'H' has 2 vertical standing sides joined in the middle by 1 horizontal sleeping bar.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which combination of lines makes the capital letter 'D'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 standing line and 1 curved line" },
            { id: "b", text: "2 slanting lines and 1 sleeping line" },
            { id: "c", text: "3 sleeping lines" },
            { id: "d", text: "2 curved lines only" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Capital 'D' is drawn with 1 standing line on the left and 1 smooth curved line on the right.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A slanting (diagonal) line is still a straight line—it is simply tilted, not curved.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! If you place a straight ruler along a slanting line, it matches tightly from end to end because it is straight.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL capital letters that are drawn using CURVED lines:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "C" },
            { id: "b", text: "S" },
            { id: "c", text: "O" },
            { id: "d", text: "T" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "C, S, and O bend smoothly with curved lines, whereas T is made only of 1 sleeping and 1 standing straight line.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Decoration for Festival",
      description:
        "Ch. 6 — 2-digit addition and subtraction (with and without regrouping/carrying & borrowing) using garlands, diyas, and festival shopping.",
      htmlContent: `
        <h2>1. Learning Objectives & Festival Preparations</h2>
        <p>Festivals are here! Children are stringing marigold garlands, counting earthen diyas, and buying colourful rangoli packets. In <strong>Decoration for Festival</strong>, we master <strong>2-digit addition and subtraction</strong>—both simple and with <strong>regrouping (carry over / borrow)</strong>!</p>
        <ul>
          <li>Add two 2-digit numbers by adding <strong>Ones first</strong>, then <strong>Tens</strong>.</li>
          <li>Carry over 10 Ones as 1 Ten when Ones add up to 10 or more.</li>
          <li>Subtract 2-digit numbers cleanly, borrowing 1 Ten (= 10 Ones) when needed.</li>
        </ul>

        <h2>2. Golden Rules for 2-Digit + and -</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Always Start From the ONES Column!</span>
          <ul>
            <li><strong>Addition with Carry-Over:</strong> Suppose <span class="note-formula">27 + 15</span>.<br/>
            1. Ones: <span class="note-formula">7 + 5 = 12</span> (1 Ten and 2 Ones). Write <strong>2</strong> in Ones, carry <strong>1</strong> to Tens!<br/>
            2. Tens: <span class="note-formula">1 (carried) + 2 + 1 = 4</span>. Answer = <strong>42</strong>!</li>
            <li><strong>Subtraction with Borrowing:</strong> Suppose <span class="note-formula">43 - 18</span>.<br/>
            1. Ones: Can we take 8 from 3? No! Borrow <strong>1 Ten</strong> from 4 Tens (leaving 3 Tens). Now Ones become <span class="note-formula">10 + 3 = 13</span>.<br/>
            2. Ones: <span class="note-formula">13 - 8 = 5</span>. Tens: <span class="note-formula">3 - 1 = 2</span>. Answer = <strong>25</strong>!</li>
          </ul>
        </div>

        <h2>3. Festival Practice Chart</h2>
        <table>
          <thead>
            <tr>
              <th>Problem</th>
              <th>Type</th>
              <th>Step-by-Step Hint</th>
              <th>Answer</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><span class="note-formula">32 + 24</span></td><td>Simple Addition</td><td>Ones: 2+4=6; Tens: 3+2=5</td><td><strong>56</strong></td></tr>
            <tr><td><span class="note-formula">48 + 16</span></td><td>Carry-Over Addition</td><td>Ones: 8+6=14 (4, carry 1); Tens: 1+4+1=6</td><td><strong>64</strong></td></tr>
            <tr><td><span class="note-formula">67 - 23</span></td><td>Simple Subtraction</td><td>Ones: 7-3=4; Tens: 6-2=4</td><td><strong>44</strong></td></tr>
            <tr><td><span class="note-formula">52 - 17</span></td><td>Borrow Subtraction</td><td>Borrow 1 Ten: 12-7=5; Tens: 4-1=3</td><td><strong>35</strong></td></tr>
          </tbody>
        </table>

        <h2>4. Worked Festival Word Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Stringing Flower Garlands</span>
          <p><strong>Problem:</strong> Riya used <strong>36 orange marigolds</strong> and <strong>28 yellow marigolds</strong> for a garland. How many flowers are in the garland?</p>
          <p><strong>Solution:</strong><br/>
          &bull; Ones: <span class="note-formula">6 + 8 = 14</span> (write 4, carry 1 Ten).<br/>
          &bull; Tens: <span class="note-formula">1 + 3 + 2 = 6</span>.<br/>
          &bull; Total = <strong>64 flowers</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Lighting Diyas</span>
          <p><strong>Problem:</strong> Grandmother bought <strong>50 diyas</strong>. They lit <strong>34 diyas</strong> on the terrace and kept the rest for the balcony. How many diyas are left for the balcony?</p>
          <p><strong>Solution:</strong> Solve <span class="note-formula">50 - 34</span>:<br/>
          &bull; Borrow 1 Ten from 5 Tens &rarr; 4 Tens and 10 Ones.<br/>
          &bull; Ones: <span class="note-formula">10 - 4 = 6</span>. Tens: <span class="note-formula">4 - 3 = 1</span>.<br/>
          &bull; <strong>16 diyas</strong> left for the balcony!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Quick Check Using Addition</span>
          <p><strong>Problem:</strong> Check if <span class="note-formula">50 - 34 = 16</span> is right!</p>
          <p><strong>Solution:</strong> Add back: <span class="note-formula">34 + 16 = 50</span>. Correct!</p>
        </div>

        <h2>5. Common Mistakes & Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Two Mistakes Never to Make!</span>
          <ul>
            <li>Never subtract upside-down! In <span class="note-formula">52 - 17</span>, do NOT write 7 - 2 = 5! Always borrow 1 Ten so 2 becomes 12, then <span class="note-formula">12 - 7 = 5</span>.</li>
            <li>Never forget to reduce the Tens digit by 1 after borrowing!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Decoration for Festival — Carry & Borrow Mini Guide",
          description: "Quick 3-step checklist for 2-digit addition and subtraction.",
          htmlContent: `
            <h2>2-Digit Column Rules</h2>
            <ol>
              <li>Line up <strong>Tens</strong> under Tens and <strong>Ones</strong> under Ones.</li>
              <li>Always start from the <strong>Ones</strong> side (right column).</li>
              <li>Addition &ge; 10 &rarr; <strong>Carry 1</strong> to Tens! Subtraction top &lt; bottom &rarr; <strong>Borrow 1 Ten</strong> (+10 to Ones)!</li>
            </ol>
          `,
        },
      ],
      questions: [
        {
          text: "What is 38 + 25?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "53" },
            { id: "b", text: "63" },
            { id: "c", text: "513" },
            { id: "d", text: "62" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ones: 8 + 5 = 13 (write 3, carry 1). Tens: 1 + 3 + 2 = 6. Total = 63.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A shop had 64 balloons and sold 29 of them. How many balloons are left?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "35" },
            { id: "b", text: "45" },
            { id: "c", text: "33" },
            { id: "d", text: "43" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "64 - 29: Borrow 1 Ten (14 - 9 = 5); remaining Tens: 5 - 2 = 3 -> 35 balloons.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When adding 2-digit numbers, we always start with the Ones place first.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Starting from the Ones place lets us carry over any extra Ten to the Tens column.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL calculations whose answer is 50:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "25 + 25" },
            { id: "b", text: "72 - 22" },
            { id: "c", text: "36 + 14" },
            { id: "d", text: "65 - 10" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "25+25 = 50, 72-22 = 50, and 36+14 = 50. 65-10 = 55.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is 32 + 24?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "56" },
            { id: "b", text: "46" },
            { id: "c", text: "58" },
            { id: "d", text: "65" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ones: 2 + 4 = 6; Tens: 3 + 2 = 5. So 32 + 24 = 56.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Riya used 36 orange marigolds and 28 yellow marigolds to string a festival garland. How many flowers are in the garland?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "54" },
            { id: "b", text: "64" },
            { id: "c", text: "62" },
            { id: "d", text: "74" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Ones: 6 + 8 = 14 (write 4, carry 1 Ten). Tens: 1 + 3 + 2 = 6. Total = 64 flowers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Grandmother bought 50 earthen diyas. They lit 34 diyas on the terrace. How many diyas are left for the balcony?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "24" },
            { id: "b", text: "26" },
            { id: "c", text: "16" },
            { id: "d", text: "14" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Subtract 50 - 34: borrow 1 Ten from 5 Tens -> 4 Tens and 10 Ones. 10 - 4 = 6 Ones, 4 - 3 = 1 Ten -> 16 diyas.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When solving 52 - 17, we borrow 1 Ten from 5 Tens so that 2 Ones becomes 12 Ones, and 12 - 7 = 5.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! We cannot take 7 from 2, so we borrow 1 Ten (leaving 4 Tens) to make 12 Ones: 12 - 7 = 5 and 4 - 1 = 3, giving 35.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL subtraction problems that need BORROWING (regrouping) from the Tens column:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "43 - 18" },
            { id: "b", text: "52 - 17" },
            { id: "c", text: "50 - 34" },
            { id: "d", text: "67 - 23" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "In 43-18 (3<8), 52-17 (2<7), and 50-34 (0<4), the top Ones digit is smaller than the bottom Ones digit, so borrowing is needed. In 67-23, 7>=3 so no borrowing is needed.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Rani’s Gift",
      description:
        "Ch. 7 — Understanding weight (heavier/lighter), balance scale (tarazu), ordering by weight, and introduction to kilogram (kg) & gram (g).",
      htmlContent: `
        <h2>1. Learning Objectives & Rani's Surprise Gift</h2>
        <p>Rani holds a big gift-wrapped box and a tiny heavy paperweight! Which one is <strong>heavier</strong>? In <strong>Rani’s Gift</strong>, we learn to compare weights using a <strong>balance scale (tarazu)</strong> and discover standard weights like <strong>kilogram (kg)</strong> and <strong>gram (g)</strong>.</p>
        <ul>
          <li>Compare weights using <strong>heavier than</strong>, <strong>lighter than</strong>, and <strong>equal weight</strong>.</li>
          <li>Read a simple pan balance: the <strong>heavier pan goes down</strong>!</li>
          <li>Choose whether to measure in <strong>grams (g)</strong> or <strong>kilograms (kg)</strong>.</li>
        </ul>

        <h2>2. How a Balance Scale (Tarazu) Works</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Down Means Heavy!</span>
          <ul>
            <li>When two things sit on a balance scale: the side that tilts <strong>DOWN</strong> holds the <strong>heavier</strong> object!</li>
            <li>The side that rises <strong>UP</strong> holds the <strong>lighter</strong> object!</li>
            <li>When both pans stay level at the <strong>same height</strong>, both objects have <strong>equal weight</strong>.</li>
          </ul>
        </div>

        <h2>3. Standard Units of Weight Table</h2>
        <table>
          <thead>
            <tr>
              <th>Unit</th>
              <th>Used For</th>
              <th>Everyday Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Gram (g)</strong></td><td>Light things</td><td>1 pencil (~10 g), 1 biscuit packet (~50 g), 1 apple (~150 g)</td></tr>
            <tr><td><strong>Kilogram (kg)</strong></td><td>Heavy things</td><td>Bag of rice (5 kg), watermelon (3 kg), your schoolbag, your body weight</td></tr>
            <tr><td><strong>Relation</strong></td><td>Conversion</td><td><span class="note-formula">1 Kilogram (kg) = 1000 Grams (g)</span></td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Balancing Mangoes with Apples</span>
          <p><strong>Problem:</strong> On a balance scale, <strong>1 big mango</strong> balances exactly with <strong>3 small lemons</strong>. Which is heavier: 1 mango or 1 lemon?</p>
          <p><strong>Solution:</strong> Since it takes 3 lemons to equal just 1 mango, <strong>1 mango is heavier</strong> than 1 lemon!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Grams or Kilograms?</span>
          <p><strong>Problem:</strong> Should we measure a <em>sack of potatoes</em> in <strong>kg</strong> or <strong>g</strong>? What about a <em>single strawberry</em>?</p>
          <p><strong>Solution:</strong> Sack of potatoes &rarr; <strong>kilograms (kg)</strong>. Single strawberry &rarr; <strong>grams (g)</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Adding Weights on a Scale</span>
          <p><strong>Problem:</strong> A shopkeeper puts a <strong>2 kg</strong> weight and a <strong>500 g</strong> weight on one side to balance a pumpkin. What is the weight of the pumpkin?</p>
          <p><strong>Solution:</strong> <strong>2 kg 500 g</strong> (two and a half kilograms)!</p>
        </div>

        <h2>5. Common Mistakes & Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Bigger Does Not Always Mean Heavier!</span>
          <p>A big empty cardboard box is lighter than a small brick! Always test weight by lifting or using a balance scale—not just by looking at size.</p>
        </div>
      `,
      questions: [
        {
          text: "On a balance scale, if the left pan goes DOWN and the right pan goes UP, which side is heavier?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The left pan" },
            { id: "b", text: "The right pan" },
            { id: "c", text: "Both are equal" },
            { id: "d", text: "Cannot tell" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Just like on a seesaw, the heavier side always pushes down while the lighter side rises up.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which unit is best to measure the weight of a big sack of wheat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Grams (g)" },
            { id: "b", text: "Kilograms (kg)" },
            { id: "c", text: "Litres (L)" },
            { id: "d", text: "Metres (m)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Heavy objects like sacks of wheat are weighed in kilograms (kg).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "1 Kilogram (kg) equals 1000 Grams (g).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Kilo means thousand, so 1 kg = 1000 g.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL items that are lighter than 1 kg (usually measured in grams):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "An eraser" },
            { id: "b", text: "A feather" },
            { id: "c", text: "A pencil" },
            { id: "d", text: "A bicycle" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "An eraser, feather, and pencil weigh only a few grams, far less than 1 kg. A bicycle weighs many kilograms.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a balance scale (tarazu), if both pans stay completely level at the same height, what does it show?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The left object is much heavier" },
            { id: "b", text: "Both sides have equal weight" },
            { id: "c", text: "The scale is broken" },
            { id: "d", text: "The right object has zero weight" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When both pans rest level at the exact same height, the weights on the left and right sides are equal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a balance scale, 1 big mango balances exactly with 3 small lemons. Which is heavier: 1 mango or 1 lemon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 lemon is heavier" },
            { id: "b", text: "1 mango is heavier than 1 lemon" },
            { id: "c", text: "1 mango and 1 lemon weigh the exact same" },
            { id: "d", text: "Impossible to tell" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Since it takes 3 lemons together to equal just 1 mango, a single mango is heavier than a single lemon!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A shopkeeper puts a 2 kg weight and a 500 g weight on one pan to balance a pumpkin. What is the weight of the pumpkin?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 kg 500 g" },
            { id: "b", text: "502 g" },
            { id: "c", text: "7 kg" },
            { id: "d", text: "1 kg 500 g" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Adding the two balancing weights together gives 2 kg and 500 g (two and a half kilograms).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A large empty cardboard box is always heavier than a small solid brick.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Bigger size does not always mean heavier weight—an empty cardboard box is much lighter than a small heavy brick.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL heavy items that are usually measured in KILOGRAMS (kg):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A sack of rice" },
            { id: "b", text: "A large watermelon" },
            { id: "c", text: "Your full schoolbag" },
            { id: "d", text: "A single pencil" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A sack of rice, watermelon, and schoolbag weigh several kilograms (kg). A single pencil weighs only ~10 grams (g).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Grouping and Sharing",
      description:
        "Ch. 8 — Making equal groups (multiplication readiness) and sharing equally among friends (division readiness).",
      htmlContent: `
        <h2>1. Learning Objectives & Grouping and Fair Sharing</h2>
        <p>Suppose there are <strong>12 chocolates</strong> and <strong>3 friends</strong> want to share them fairly so everyone gets the exact same number! Or suppose <strong>4 trays</strong> hold <strong>5 biscuits</strong> each! In <strong>Grouping and Sharing</strong>, we learn the exciting beginnings of <strong>Multiplication (&times;)</strong> and <strong>Division (&divide;)</strong>.</p>
        <ul>
          <li>Count totals in <strong>equal groups</strong> using repeated addition &amp; multiplication facts.</li>
          <li>Share items <strong>equally</strong> ("one for you, one for me") to find how many each gets.</li>
          <li>Connect repeated subtraction with equal sharing.</li>
        </ul>

        <h2>2. Equal Grouping (&times;) vs Equal Sharing (&divide;)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Partner Ideas</span>
          <ul>
            <li><strong>Grouping (Multiplication):</strong> 4 baskets with 3 oranges each &rarr; <span class="note-formula">3 + 3 + 3 + 3 = 12</span>, or <span class="note-formula">4 &times; 3 = 12</span>.</li>
            <li><strong>Sharing (Division):</strong> 12 oranges shared equally among 4 children &rarr; give 1 each in 3 rounds &rarr; each child gets <strong>3 oranges</strong>! (<span class="note-formula">12 &divide; 4 = 3</span>).</li>
          </ul>
        </div>

        <h2>3. Equal Sharing & Grouping Table</h2>
        <table>
          <thead>
            <tr>
              <th>Total Items</th>
              <th>Shared Among / Groups</th>
              <th>Each Gets / Size</th>
              <th>Math Sentence</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>10 sweets</td><td>2 children</td><td><strong>5 sweets</strong> each</td><td><span class="note-formula">10 &divide; 2 = 5</span></td></tr>
            <tr><td>15 marbles</td><td>3 boxes</td><td><strong>5 marbles</strong> per box</td><td><span class="note-formula">15 &divide; 3 = 5</span></td></tr>
            <tr><td>16 stickers</td><td>4 pages</td><td><strong>4 stickers</strong> per page</td><td><span class="note-formula">16 &divide; 4 = 4</span></td></tr>
            <tr><td>5 plates</td><td>3 laddoos each</td><td><strong>15 laddoos</strong> total</td><td><span class="note-formula">5 &times; 3 = 15</span></td></tr>
          </tbody>
        </table>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Fair Sharing Bananas</span>
          <p><strong>Problem:</strong> Mother has <strong>18 bananas</strong> and wants to share them equally among <strong>3 monkeys</strong>. How many bananas does each monkey get?</p>
          <p><strong>Solution:</strong> Give 1 banana to each monkey at a time (3 per round):<br/>
          Round 1 (3), Round 2 (6), Round 3 (9), Round 4 (12), Round 5 (15), Round 6 (18).<br/>
          Each monkey gets <strong>6 bananas</strong>! (<span class="note-formula">18 &divide; 3 = 6</span>).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Putting Crayons into Equal Packets</span>
          <p><strong>Problem:</strong> There are <strong>20 crayons</strong>. If we pack <strong>5 crayons</strong> into each packet, how many packets do we need?</p>
          <p><strong>Solution:</strong> Count in 5s up to 20: 5 (1 packet), 10 (2 packets), 15 (3 packets), 20 (4 packets) &rarr; <strong>4 packets</strong>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Counting Total Wheels</span>
          <p><strong>Problem:</strong> 6 bicycles are parked outside. Each bicycle has 2 wheels. How many wheels are there altogether?</p>
          <p><strong>Solution:</strong> 6 groups of 2 = <span class="note-formula">2 + 2 + 2 + 2 + 2 + 2 = 12</span> wheels (<span class="note-formula">6 &times; 2 = 12</span>).</p>
        </div>

        <h2>5. Common Mistakes & Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check Fairness!</span>
          <p>In equal sharing, <strong>everyone must get the exact same number</strong>. Multiply back to double-check: if 3 monkeys each get 6 bananas, does <span class="note-formula">6 + 6 + 6 = 18</span>? Yes!</p>
        </div>
      `,
      questions: [
        {
          text: "16 pencils are shared equally among 4 students. How many pencils does each student get?",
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
          explanation: "4 + 4 + 4 + 4 = 16, so 16 ÷ 4 = 4 pencils each.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "There are 5 flower vases, and each vase has 4 roses. How many roses are there in total?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9" },
            { id: "b", text: "15" },
            { id: "c", text: "20" },
            { id: "d", text: "25" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "5 groups of 4 = 4 + 4 + 4 + 4 + 4 = 20 roses.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Sharing 12 biscuits equally between 2 friends gives 6 biscuits to each friend.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "6 + 6 = 12, so 12 ÷ 2 = 6.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL equal-group ways to make 24:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "4 groups of 6" },
            { id: "b", text: "3 groups of 8" },
            { id: "c", text: "2 groups of 12" },
            { id: "d", text: "5 groups of 5" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "4×6 = 24, 3×8 = 24, and 2×12 = 24. 5×5 = 25.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "6 bicycles are parked outside. Each bicycle has 2 wheels. How many wheels are there altogether?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8 wheels" },
            { id: "b", text: "10 wheels" },
            { id: "c", text: "12 wheels" },
            { id: "d", text: "14 wheels" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "6 groups of 2 wheels = 2 + 2 + 2 + 2 + 2 + 2 = 12 wheels (6 × 2 = 12).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Mother has 18 bananas and shares them equally among 3 monkeys. How many bananas does each monkey get?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5 bananas" },
            { id: "b", text: "6 bananas" },
            { id: "c", text: "7 bananas" },
            { id: "d", text: "15 bananas" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Sharing 18 bananas equally among 3 monkeys gives 18 ÷ 3 = 6 bananas each (check: 6 + 6 + 6 = 18).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "There are 20 crayons. If we pack 5 crayons into each packet, how many packets do we need?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 packets" },
            { id: "b", text: "4 packets" },
            { id: "c", text: "5 packets" },
            { id: "d", text: "15 packets" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Counting in 5s up to 20: 5 (1 packet), 10 (2), 15 (3), 20 (4 packets). So 20 ÷ 5 = 4 packets.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "5 plates with 3 laddoos on each plate make 5 + 3 = 8 laddoos in total.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! 5 equal plates of 3 laddoos each mean 3 + 3 + 3 + 3 + 3 = 15 laddoos (5 × 3 = 15), not 8.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL math statements that are TRUE:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "10 ÷ 2 = 5" },
            { id: "b", text: "15 ÷ 3 = 5" },
            { id: "c", text: "4 × 3 = 12" },
            { id: "d", text: "18 ÷ 3 = 9" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "10 ÷ 2 = 5, 15 ÷ 3 = 5, and 4 × 3 = 12 are true. 18 ÷ 3 equals 6, not 9.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Which Season is it?",
      description:
        "Ch. 9 — 12 months of the year, days in each month, reading a calendar, seasons in India, and telling time to the hour on a clock.",
      htmlContent: `
        <h2>1. Learning Objectives & Calendar and Clocks</h2>
        <p>When is your birthday month? Which months feel hot, rainy, or chilly? In <strong>Which Season is it?</strong>, we explore the <strong>12 months of the year</strong> on a calendar, group them into seasons, and learn how to read the <strong>hour hand</strong> and <strong>minute hand</strong> on a clock!</p>
        <ul>
          <li>Recite all <strong>12 months</strong> in order and know how many days each month has.</li>
          <li>Read a monthly calendar to find dates and days of the week.</li>
          <li>Read <strong>o'clock times</strong> on an analog clock.</li>
        </ul>

        <h2>2. The 12 Months & Days Table</h2>
        <table>
          <thead>
            <tr>
              <th>Month No.</th>
              <th>Month Name</th>
              <th>Days</th>
              <th>Typical Indian Season</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td><strong>January</strong></td><td>31</td><td>Winter (Republic Day - 26 Jan)</td></tr>
            <tr><td>2</td><td><strong>February</strong></td><td>28 (29 in Leap Year)</td><td>Winter / Early Spring</td></tr>
            <tr><td>3</td><td><strong>March</strong></td><td>31</td><td>Spring (Holi)</td></tr>
            <tr><td>4</td><td><strong>April</strong></td><td>30</td><td>Spring / Summer starts</td></tr>
            <tr><td>5</td><td><strong>May</strong></td><td>31</td><td>Hot Summer</td></tr>
            <tr><td>6</td><td><strong>June</strong></td><td>30</td><td>Summer / Monsoon begins</td></tr>
            <tr><td>7</td><td><strong>July</strong></td><td>31</td><td>Monsoon (Rainy)</td></tr>
            <tr><td>8</td><td><strong>August</strong></td><td>31</td><td>Monsoon (Independence Day - 15 Aug)</td></tr>
            <tr><td>9</td><td><strong>September</strong></td><td>30</td><td>Late Monsoon / Autumn</td></tr>
            <tr><td>10</td><td><strong>October</strong></td><td>31</td><td>Autumn (Gandhi Jayanti - 2 Oct)</td></tr>
            <tr><td>11</td><td><strong>November</strong></td><td>30</td><td>Early Winter (Children's Day - 14 Nov)</td></tr>
            <tr><td>12</td><td><strong>December</strong></td><td>31</td><td>Winter (Christmas - 25 Dec)</td></tr>
          </tbody>
        </table>

        <h2>3. Telling Time on a Clock</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Short Hand &amp; Long Hand</span>
          <ul>
            <li>The <strong>short hand</strong> is the <strong>Hour Hand</strong>.</li>
            <li>The <strong>long hand</strong> is the <strong>Minute Hand</strong>.</li>
            <li>When the long minute hand points straight up to <strong>12</strong>, look at where the short hour hand points: if it points to <strong>4</strong>, the time is <span class="note-formula">4 o'clock (4:00)</span>!</li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Knuckle Trick for 30 vs 31 Days!</span>
          <p><strong>Question:</strong> Which months have <strong>30 days</strong>, and which shortest month has <strong>28 or 29 days</strong>?</p>
          <p><strong>Answer:</strong> Rhyme: <em>"30 days have September, April, June, and November!"</em> Shortest month is <strong>February</strong> (28 days, or 29 days in a Leap Year every 4 years). All the remaining 7 months have <strong>31 days</strong>!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Reading a Clock</span>
          <p><strong>Question:</strong> On a clock, the short hand points to <strong>9</strong> and the long hand points to <strong>12</strong>. What time is it?</p>
          <p><strong>Answer:</strong> It is <strong>9 o'clock (9:00)</strong>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Finding Before &amp; After Months</span>
          <p><strong>Question:</strong> Which month comes right <strong>before</strong> August and right <strong>after</strong> August?</p>
          <p><strong>Answer:</strong> Before August is <strong>July</strong>, and after August is <strong>September</strong>.</p>
        </div>

        <h2>5. Common Mistakes & Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch the Clock Hands!</span>
          <p>Always check which hand is <strong>shorter</strong> (hour) and which is <strong>longer</strong> (minute)! At 6 o'clock, the short hand points to 6 and the long hand points to 12.</p>
        </div>
      `,
      questions: [
        {
          text: "Which is the SHORTEST month of the year, having 28 or 29 days?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "January" },
            { id: "b", text: "February" },
            { id: "c", text: "April" },
            { id: "d", text: "December" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "February has 28 days in a normal year and 29 days in a leap year.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a clock, the short hour hand is on 7 and the long minute hand is on 12. What is the time?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12 o'clock" },
            { id: "b", text: "7 o'clock" },
            { id: "c", text: "6 o'clock" },
            { id: "d", text: "1 o'clock" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When the long hand is on 12 and the short hand is on 7, the time is 7 o'clock (7:00).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "July and August both have 31 days.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Both July and August have 31 days (the two consecutive 31-day months in the middle of the year!).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL months that have exactly 30 days:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "April" },
            { id: "b", text: "June" },
            { id: "c", text: "September" },
            { id: "d", text: "January" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "April, June, September, and November have 30 days. January has 31 days.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which month comes right BEFORE August and right AFTER August?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "June before, October after" },
            { id: "b", text: "July before, September after" },
            { id: "c", text: "September before, July after" },
            { id: "d", text: "May before, November after" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In the calendar order (July -> August -> September), July comes before August and September comes after.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On an analog clock, the short hour hand points to 9 and the long minute hand points to 12. What time is it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12 o'clock (12:00)" },
            { id: "b", text: "9 o'clock (9:00)" },
            { id: "c", text: "6 o'clock (6:00)" },
            { id: "d", text: "9:30" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When the long minute hand points straight up to 12 and the short hour hand points to 9, the time is 9 o'clock (9:00).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a Leap Year (which happens every 4 years), how many days does February have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "28 days" },
            { id: "b", text: "29 days" },
            { id: "c", text: "30 days" },
            { id: "d", text: "31 days" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "February normally has 28 days, and in a Leap Year every 4 years it has 29 days!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "All 7 months that do not have 30 days or 28/29 days have 31 days.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 4 months have 30 days (Apr, Jun, Sep, Nov), February has 28/29 days, and the remaining 7 months have 31 days.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL months that have 31 days:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "January" },
            { id: "b", text: "May" },
            { id: "c", text: "December" },
            { id: "d", text: "April" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "January, May, and December each have 31 days. April has 30 days.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Fun at the Water Park",
      description:
        "Ch. 10 — Understanding capacity (how much liquid a container holds), comparing glasses, jugs, and buckets, and intro to Litre (L) & Millilitre (mL).",
      htmlContent: `
        <h2>1. Learning Objectives & Splashing at the Water Park!</h2>
        <p>How many cups of lemonade fill a big jug? How many jugs fill a large bucket? In <strong>Fun at the Water Park</strong>, we explore <strong>Capacity</strong>—the amount of liquid (water, milk, juice) a container can hold!</p>
        <ul>
          <li>Compare vessels: <strong>holds more</strong> vs <strong>holds less</strong>.</li>
          <li>Measure capacity using cups, glasses, bottles, and buckets.</li>
          <li>Meet standard liquid units: <strong>Litre (L)</strong> and <strong>Millilitre (mL)</strong>.</li>
        </ul>

        <h2>2. Capacity & Liquid Units Table</h2>
        <table>
          <thead>
            <tr>
              <th>Container / Unit</th>
              <th>Approximate Capacity</th>
              <th>Used For</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Teaspoon / Dropper</strong></td><td>About 5 mL</td><td>Medicine syrup, drops</td></tr>
            <tr><td><strong>Glass / Cup</strong></td><td>About 200–250 mL</td><td>Milk, juice, drinking water</td></tr>
            <tr><td><strong>Water Bottle / Milk Pouch</strong></td><td><strong>1 Litre (1 L)</strong></td><td>School bottle, milk packet</td></tr>
            <tr><td><strong>Bathing Bucket</strong></td><td>10 to 15 Litres</td><td>Bathing, cleaning, storing water</td></tr>
          </tbody>
        </table>

        <h2>3. Litre vs Millilitre Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Big Liquid vs Small Liquid</span>
          <ul>
            <li><strong>Millilitre (mL):</strong> Used for <em>small</em> amounts of liquid (medicine spoon, small juice pack).</li>
            <li><strong>Litre (L):</strong> Used for <em>larger</em> amounts of liquid (milk packet, water bottle, bucket, petrol tank).</li>
            <li><span class="note-formula">1 Litre (L) = 1000 Millilitres (mL)</span></li>
          </ul>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Pouring Glasses into a Jug</span>
          <p><strong>Problem:</strong> <strong>1 big jug</strong> holds <strong>4 glasses</strong> of lemon juice. How many glasses of lemon juice will <strong>3 such jugs</strong> hold?</p>
          <p><strong>Solution:</strong> <span class="note-formula">4 + 4 + 4 = 12 glasses</span>!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Adding Litres</span>
          <p><strong>Problem:</strong> A water cooler holds <strong>15 L</strong> of water. Students drank <strong>9 L</strong> during lunch break. How many litres of water remain in the cooler?</p>
          <p><strong>Solution:</strong> <span class="note-formula">15 L - 9 L = 6 Litres</span> left!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Choosing L or mL</span>
          <p><strong>Problem:</strong> Pick <strong>L</strong> or <strong>mL</strong> for: (a) a dose of cough syrup, (b) water in a big drum.</p>
          <p><strong>Solution:</strong> (a) Cough syrup &rarr; <strong>mL</strong> (small). (b) Water in a drum &rarr; <strong>L</strong> (large).</p>
        </div>

        <h2>5. Water Saving Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Every Drop Counts!</span>
          <p>Do not waste water when playing or washing—always close taps tightly after filling your mug or bucket.</p>
        </div>
      `,
      questions: [
        {
          text: "If 1 jug can fill 5 cups, how many cups can 2 identical jugs fill?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7" },
            { id: "b", text: "8" },
            { id: "c", text: "10" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "5 + 5 = 10 cups from 2 identical jugs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which unit is best for measuring a tiny spoonful of cough syrup?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kilograms (kg)" },
            { id: "b", text: "Millilitres (mL)" },
            { id: "c", text: "Metres (m)" },
            { id: "d", text: "Litres (L)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Very small liquid amounts like medicine doses are measured in millilitres (mL).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A bathtub can hold more water than a teacup.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A bathtub has a much larger capacity than a small teacup.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about capacity:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1 Litre equals 1000 Millilitres." },
            { id: "b", text: "A bucket holds more water than a glass." },
            { id: "c", text: "Liquids like milk and juice are measured in litres/millilitres." },
            { id: "d", text: "A teaspoon holds more water than a water tank." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1 L = 1000 mL, a bucket holds more than a glass, and liquids are measured in L/mL.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "1 big jug holds 4 glasses of lemon juice. How many glasses of lemon juice will 3 such jugs hold?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7 glasses" },
            { id: "b", text: "10 glasses" },
            { id: "c", text: "12 glasses" },
            { id: "d", text: "16 glasses" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "3 jugs hold 4 + 4 + 4 = 12 glasses of lemon juice.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A school water cooler holds 15 L of water. Students drank 9 L during lunch break. How many litres of water remain?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 L" },
            { id: "b", text: "6 L" },
            { id: "c", text: "7 L" },
            { id: "d", text: "24 L" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Subtract the water drunk from the total: 15 L - 9 L = 6 L remaining.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How many 250 mL glasses of water are needed to fill a 1 Litre (1000 mL) water bottle completely?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 glasses" },
            { id: "b", text: "3 glasses" },
            { id: "c", text: "4 glasses" },
            { id: "d", text: "5 glasses" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "250 mL + 250 mL = 500 mL (2 glasses), and 500 mL + 500 mL = 1000 mL = 1 L (4 glasses).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Millilitre (mL) is used for small amounts of liquid like a spoonful of medicine, while Litre (L) is used for larger amounts like a bucket of water.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Small quantities of liquids are measured in mL and larger quantities in L.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL containers whose liquid capacity is usually measured in LITRES (L):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A bathing bucket" },
            { id: "b", text: "A 1 L school water bottle" },
            { id: "c", text: "A large water cooler drum" },
            { id: "d", text: "A tiny 5 mL medicine dropper" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Buckets, school bottles, and water drums hold 1 L or more, so we measure them in Litres (L). A 5 mL dropper is measured in millilitres (mL).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Data Handling",
      description:
        "Ch. 11 — Collecting classroom/park data, drawing and reading pictographs and tally charts, and comparing totals.",
      htmlContent: `
        <h2>1. Learning Objectives & Organizing Information</h2>
        <p>How many children in Class 2 come to school by bus, bicycle, van, or on foot? When we collect answers, arrange them in a neat <strong>Data Table</strong> or <strong>Pictograph</strong>, and ask questions about the numbers—that is <strong>Data Handling</strong>!</p>
        <ul>
          <li>Record counts neatly using <strong>tables</strong> or <strong>picture symbols (pictographs)</strong>.</li>
          <li>Find the <strong>most popular</strong>, <strong>least popular</strong>, <strong>total</strong>, and <strong>difference</strong> from a chart.</li>
        </ul>

        <h2>2. Sample Class 2 Transport Chart</h2>
        <table>
          <thead>
            <tr>
              <th>How We Come to School</th>
              <th>Picture Marks (1 &#128100; = 1 Student)</th>
              <th>Number of Students</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>School Bus</strong></td><td>&#128100;&#128100;&#128100;&#128100;&#128100;&#128100;&#128100;&#128100;&#128100;&#128100;</td><td><strong>10</strong></td></tr>
            <tr><td><strong>On Foot (Walking)</strong></td><td>&#128100;&#128100;&#128100;&#128100;&#128100;&#128100;&#128100;</td><td><strong>7</strong></td></tr>
            <tr><td><strong>Bicycle</strong></td><td>&#128100;&#128100;&#128100;&#128100;&#128100;</td><td><strong>5</strong></td></tr>
            <tr><td><strong>Auto / Van</strong></td><td>&#128100;&#128100;&#128100;&#128100;</td><td><strong>4</strong></td></tr>
          </tbody>
        </table>

        <h2>3. Reading a Pictograph Key</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Always Check the Key!</span>
          <p>In a pictograph, look at the bottom note (Key): sometimes 1 symbol = 1 child, and sometimes 1 symbol = 2 children! Always multiply or add carefully according to the key.</p>
        </div>

        <h2>4. Worked Examples (Using the Table Above)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Most &amp; Least Common</span>
          <p><strong>Problem:</strong> Looking at the Class 2 Transport Chart above, which mode is used by the <strong>most</strong> students, and which by the <strong>fewest</strong>?</p>
          <p><strong>Solution:</strong> <strong>School Bus (10)</strong> is used by the most students; <strong>Auto / Van (4)</strong> is used by the fewest.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Total Students Surveyed</span>
          <p><strong>Problem:</strong> How many students are there in the class altogether?</p>
          <p><strong>Solution:</strong> <span class="note-formula">10 + 7 + 5 + 4 = 26 students</span>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Finding the Difference</span>
          <p><strong>Problem:</strong> How many MORE students walk on foot than ride a bicycle?</p>
          <p><strong>Solution:</strong> On foot (7) - Bicycle (5) = <span class="note-formula">7 - 5 = 2 more students</span>.</p>
        </div>

        <h2>5. Common Mistakes & Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Careful Reading!</span>
          <p>When counting symbols in a row, trace left to right with your finger so you never miss or double-count one.</p>
        </div>
      `,
      questions: [
        {
          text: "A Class 2 favourite-pet chart shows: Dog = 12, Cat = 8, Parrot = 5, Fish = 6. How many students chose Dog or Cat together?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "17" },
            { id: "b", text: "20" },
            { id: "c", text: "21" },
            { id: "d", text: "31" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Dog (12) + Cat (8) = 20 students.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the same pet chart (Dog: 12, Cat: 8, Parrot: 5, Fish: 6), how many MORE students like Dog than Parrot?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6" },
            { id: "b", text: "7" },
            { id: "c", text: "8" },
            { id: "d", text: "17" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "12 - 5 = 7 more students like Dog than Parrot.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A pictograph uses pictures or symbols to show information clearly.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Pictographs represent numbers using easy-to-read pictures or icons.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "From the pet chart (Dog: 12, Cat: 8, Parrot: 5, Fish: 6), select ALL true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Dog is the most popular pet." },
            { id: "b", text: "Parrot is the least popular pet." },
            { id: "c", text: "Total students surveyed = 31." },
            { id: "d", text: "More students chose Fish than Cat." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Dog (12) is highest, Parrot (5) is lowest, and 12+8+5+6 = 31. Fish (6) is less than Cat (8).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the Class 2 transport chart (School Bus = 10, On Foot = 7, Bicycle = 5, Auto/Van = 4), which mode is used by the MOST students?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "On Foot" },
            { id: "b", text: "School Bus" },
            { id: "c", text: "Bicycle" },
            { id: "d", text: "Auto/Van" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "School Bus has 10 students, which is the highest count in the chart.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the transport chart (Bus = 10, On Foot = 7, Bicycle = 5, Auto/Van = 4), how many MORE students walk on foot than ride a bicycle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 student" },
            { id: "b", text: "2 students" },
            { id: "c", text: "3 students" },
            { id: "d", text: "12 students" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "On Foot (7) - Bicycle (5) = 2 more students.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using the same transport chart (Bus = 10, On Foot = 7, Bicycle = 5, Auto/Van = 4), how many students are in the class altogether?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "22 students" },
            { id: "b", text: "24 students" },
            { id: "c", text: "26 students" },
            { id: "d", text: "30 students" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Add all four groups: 10 + 7 + 5 + 4 = 26 students altogether.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In a pictograph, 1 picture symbol ALWAYS stands for 1 student and can never stand for 2 students.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! You should always check the Key at the bottom of a pictograph—sometimes 1 symbol stands for 1 child and sometimes for 2 or more children.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "From the transport chart (Bus = 10, On Foot = 7, Bicycle = 5, Auto/Van = 4), select ALL true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Auto/Van is used by the fewest students (4)" },
            { id: "b", text: "School Bus and Bicycle together equal 15 students" },
            { id: "c", text: "Fewer students use Auto/Van than walk On Foot" },
            { id: "d", text: "More students come by Bicycle than On Foot" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Auto/Van (4) is lowest, Bus+Bicycle = 10+5 = 15, and 4 < 7. Bicycle (5) is less than On Foot (7), not more.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "How Much Can We Spend?",
      description:
        "Ch. 12 — Adding Indian coins and currency notes up to ₹100, making shopping bills, and calculating change accurately.",
      htmlContent: `
        <h2>1. Learning Objectives & Smart Shopping</h2>
        <p>With a crisp <strong>&#8377;50</strong> or <strong>&#8377;100</strong> note in your pocket, you walk into a stationery or fruit shop! Can you add up the prices of your items and check whether the shopkeeper gives back the exact <strong>change</strong>? Let's become smart money-counters!</p>
        <ul>
          <li>Combine Indian coins and notes (<span class="note-formula">&#8377;1, &#8377;2, &#8377;5, &#8377;10, &#8377;20, &#8377;50, &#8377;100</span>).</li>
          <li>Solve 2-digit shopping bills and find balance/change.</li>
          <li>Know that <span class="note-formula">100 Paise = 1 Rupee (&#8377;1)</span>.</li>
        </ul>

        <h2>2. Shopping Price List & Combinations Table</h2>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>One Way to Pay Exact Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Notebook</td><td><span class="note-formula">&#8377;25</span></td><td>One &#8377;20 note + one &#8377;5 coin</td></tr>
            <tr><td>Crayon Box</td><td><span class="note-formula">&#8377;35</span></td><td>One &#8377;20 + one &#8377;10 + one &#8377;5</td></tr>
            <tr><td>Storybook</td><td><span class="note-formula">&#8377;45</span></td><td>Two &#8377;20 notes + one &#8377;5 coin</td></tr>
            <tr><td>Toy Train</td><td><span class="note-formula">&#8377;75</span></td><td>One &#8377;50 + one &#8377;20 + one &#8377;5</td></tr>
          </tbody>
        </table>

        <h2>3. Three Money Formulas</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Bill &amp; Change Rules</span>
          <ul>
            <li><strong>Total Bill:</strong> Add the prices of all items bought.</li>
            <li><strong>Change Back:</strong> <span class="note-formula">Money Given - Total Bill = Change</span>.</li>
            <li><strong>Extra Money Needed:</strong> <span class="note-formula">Item Price - Money You Have</span>.</li>
          </ul>
        </div>

        <h2>4. Worked Money Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Paying for Two Items</span>
          <p><strong>Problem:</strong> Aarav buys a <strong>notebook (&#8377;25)</strong> and a <strong>crayon box (&#8377;35)</strong>. What is his total bill?</p>
          <p><strong>Solution:</strong> <span class="note-formula">25 + 35 = &#8377;60</span> (Ones: 5+5=10, carry 1; Tens: 1+2+3=6).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Getting Change from &#8377;100</span>
          <p><strong>Problem:</strong> Aarav hands the shopkeeper a <strong>&#8377;100 note</strong> for his &#8377;60 bill. How much change should he receive?</p>
          <p><strong>Solution:</strong> <span class="note-formula">100 - 60 = &#8377;40</span>!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Adding Coins &amp; Notes</span>
          <p><strong>Problem:</strong> Riya has one <strong>&#8377;50 note</strong>, one <strong>&#8377;20 note</strong>, two <strong>&#8377;5 coins</strong>, and three <strong>&#8377;2 coins</strong>. Can she buy a toy train costing <strong>&#8377;85</strong>?</p>
          <p><strong>Solution:</strong> Total money = <span class="note-formula">50 + 20 + 5 + 5 + 2 + 2 + 2 = &#8377;86</span>. Since &#8377;86 &gt; &#8377;85, <strong>YES</strong>, she can buy it and will still have <strong>&#8377;1</strong> left!</p>
        </div>

        <h2>5. Common Mistakes & Money Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check Your Change!</span>
          <p>Always count your change right at the shop counter before leaving, and remember <span class="note-formula">1 Rupee = 100 Paise</span>!</p>
        </div>
      `,
      questions: [
        {
          text: "Meera buys a storybook for ₹45 and a pen for ₹15. What is her total bill?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹50" },
            { id: "b", text: "₹55" },
            { id: "c", text: "₹60" },
            { id: "d", text: "₹70" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "₹45 + ₹15 = ₹60.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "You buy a water bottle for ₹72 and pay with a ₹100 note. How much change should you get back?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹18" },
            { id: "b", text: "₹28" },
            { id: "c", text: "₹38" },
            { id: "d", text: "₹22" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "100 - 72 = ₹28 change (72 + 8 = 80, and 80 + 20 = 100 -> 28).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "1 Rupee is equal to 100 Paise.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "100 paise make 1 Indian Rupee (₹1).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL ways to make exactly ₹50:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Two ₹20 notes + one ₹10 note" },
            { id: "b", text: "Five ₹10 notes" },
            { id: "c", text: "Ten ₹5 coins" },
            { id: "d", text: "Three ₹20 notes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "20+20+10 = 50, 5×10 = 50, and 10×5 = 50. Three ₹20 notes make ₹60.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Aarav buys a notebook for ₹25 and a crayon box for ₹35. What is his total bill?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹50" },
            { id: "b", text: "₹55" },
            { id: "c", text: "₹60" },
            { id: "d", text: "₹65" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "25 + 35: Ones 5 + 5 = 10 (write 0, carry 1); Tens 1 + 2 + 3 = 6. Total bill = ₹60.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Aarav hands the shopkeeper a ₹100 note for a ₹60 bill. How much change should he get back?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹30" },
            { id: "b", text: "₹40" },
            { id: "c", text: "₹50" },
            { id: "d", text: "₹60" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Change back = Money Given - Total Bill = ₹100 - ₹60 = ₹40.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Riya has one ₹50 note, one ₹20 note, two ₹5 coins, and three ₹2 coins. How much money does she have in total?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹76" },
            { id: "b", text: "₹82" },
            { id: "c", text: "₹86" },
            { id: "d", text: "₹90" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "50 + 20 + 5 + 5 + 2 + 2 + 2 = 70 + 10 + 6 = ₹86.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If a toy train costs ₹75 and you have ₹60, you need ₹15 more to buy it.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Extra money needed = Item Price - Money You Have = ₹75 - ₹60 = ₹15.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL coin and note combinations that make exactly ₹35:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "One ₹20 note + one ₹10 note + one ₹5 coin" },
            { id: "b", text: "Three ₹10 notes + one ₹5 coin" },
            { id: "c", text: "One ₹20 note + three ₹5 coins" },
            { id: "d", text: "Two ₹20 notes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "20+10+5 = ₹35, 30+5 = ₹35, and 20+15 = ₹35. Two ₹20 notes make ₹40, not ₹35.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Longest Step",
      description:
        "Ch. 13 — Measuring lengths with non-standard body units (handspan, footspan, pace) and standard ruler units: Centimetre (cm) & Metre (m).",
      htmlContent: `
        <h2>1. Learning Objectives & Measuring Length</h2>
        <p>Who takes the <strong>longest step</strong> in the animal race—the tiny ant, the hopping frog, or the giant elephant? When we measure a desk with handspans, yours and your teacher's numbers differ! That is why everyone around the world uses standard units: <strong>Centimetre (cm)</strong> and <strong>Metre (m)</strong>!</p>
        <ul>
          <li>Understand why body units (handspan, pace) vary from person to person.</li>
          <li>Read lengths accurately on a <strong>centimetre ruler</strong> starting from <span class="note-formula">0</span>!</li>
          <li>Choose between <strong>cm</strong> (short lengths) and <strong>m</strong> (long lengths).</li>
        </ul>

        <h2>2. Standard Units of Length Table</h2>
        <table>
          <thead>
            <tr>
              <th>Unit</th>
              <th>Best For Measuring</th>
              <th>Real-Life Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Centimetre (cm)</strong></td><td>Short objects</td><td>Pencil (~15 cm), eraser (~3 cm), notebook (~24 cm), finger width (~1 cm)</td></tr>
            <tr><td><strong>Metre (m)</strong></td><td>Longer objects &amp; heights</td><td>Classroom length (~6 m), door height (~2 m), saree (~5 m)</td></tr>
            <tr><td><strong>Conversion</strong></td><td>Standard Relation</td><td><span class="note-formula">1 Metre (m) = 100 Centimetres (cm)</span></td></tr>
          </tbody>
        </table>

        <h2>3. How to Use a Ruler Correctly</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Start at Zero (0), Not One (1)!</span>
          <p>Always place one end of your pencil right on the <strong>0 cm</strong> mark of your ruler, and read the number at the other tip! (If a broken ruler starts at 2 cm and ends at 11 cm, the length is <span class="note-formula">11 - 2 = 9 cm</span>!)</p>
        </div>

        <h2>4. Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Measuring a Pencil</span>
          <p><strong>Problem:</strong> One end of a crayon is at <strong>0 cm</strong> on a ruler, and its tip reaches <strong>8 cm</strong>. How long is the crayon?</p>
          <p><strong>Solution:</strong> The crayon is <strong>8 cm</strong> long!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Adding &amp; Comparing Lengths</span>
          <p><strong>Problem:</strong> Ribbon A is <strong>45 cm</strong> long and Ribbon B is <strong>38 cm</strong> long. Which ribbon is longer, and what is their total length if joined end-to-end?</p>
          <p><strong>Solution:</strong><br/>
          &bull; <strong>Ribbon A</strong> is longer by <span class="note-formula">45 - 38 = 7 cm</span>.<br/>
          &bull; Total length = <span class="note-formula">45 + 38 = 83 cm</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Choosing cm or m</span>
          <p><strong>Problem:</strong> Should we measure a <em>toothbrush</em> in <strong>cm</strong> or <strong>m</strong>? What about a <em>school corridor</em>?</p>
          <p><strong>Solution:</strong> Toothbrush &rarr; <strong>cm</strong> (centimetres). School corridor &rarr; <strong>m</strong> (metres).</p>
        </div>

        <h2>5. Common Mistakes & Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Ruler Mistake to Avoid!</span>
          <p>Do not line up your pencil with the edge of the plastic or the <strong>1 cm</strong> mark—start at the <strong>0 mark</strong> so your measurement is never 1 cm off!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "The Longest Step — Length Units Quick Sheet",
          description: "Quick memory sheet for cm, m, and ruler reading.",
          htmlContent: `
            <h2>Length Rules</h2>
            <ul>
              <li><span class="note-formula">1 Metre (m) = 100 Centimetres (cm)</span></li>
              <li><strong>Small items (eraser, book, spoon):</strong> measured in <strong>cm</strong>.</li>
              <li><strong>Big lengths (room, cloth, tree height):</strong> measured in <strong>m</strong>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "How many centimetres (cm) make 1 metre (m)?",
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
          explanation: "1 metre is equal to 100 centimetres (1 m = 100 cm).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which unit would you use to measure the length of a crayon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Centimetres (cm)" },
            { id: "b", text: "Kilograms (kg)" },
            { id: "c", text: "Litres (L)" },
            { id: "d", text: "Kilometres (km)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Small everyday objects like crayons and pencils are measured in centimetres (cm).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When measuring with a ruler, we should always align the start of the object with the 0 mark.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Starting at 0 ensures an accurate reading at the other end of the object.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL non-standard body units people sometimes use to estimate length:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Handspan" },
            { id: "b", text: "Footspan" },
            { id: "c", text: "Pace (walking step)" },
            { id: "d", text: "Litre jug" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Handspan, footspan, and pace are body-based length estimates. A litre jug measures liquid capacity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "One end of a crayon sits at 0 cm on a ruler and its tip reaches 8 cm. How long is the crayon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7 cm" },
            { id: "b", text: "8 cm" },
            { id: "c", text: "9 cm" },
            { id: "d", text: "80 cm" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Starting at 0 cm and reading the tip at 8 cm gives a length of 8 cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which standard unit is best for measuring the length of a long school corridor or a saree?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Metre (m)" },
            { id: "b", text: "Centimetre (cm)" },
            { id: "c", text: "Litre (L)" },
            { id: "d", text: "Kilogram (kg)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Long lengths like a school corridor (~10 m) or a saree (~5 m) are measured in Metres (m).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a broken ruler, a pencil starts at the 2 cm mark and ends at the 11 cm mark. How long is the pencil?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11 cm" },
            { id: "b", text: "13 cm" },
            { id: "c", text: "9 cm" },
            { id: "d", text: "10 cm" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "When not starting from 0, subtract the starting mark from the ending mark: 11 - 2 = 9 cm!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Measuring a desk with handspans can give different numbers for a child and a teacher because their hands are different sizes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Non-standard body units vary from person to person, which is why standard units like cm and m are used.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Ribbon A is 45 cm long and Ribbon B is 38 cm long. Select ALL true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ribbon A is longer than Ribbon B by 7 cm" },
            { id: "b", text: "Joined end-to-end, their total length is 83 cm" },
            { id: "c", text: "Even joined together, they are shorter than 1 metre (100 cm)" },
            { id: "d", text: "Joined together, they are longer than 1 metre" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "45 - 38 = 7 cm difference; 45 + 38 = 83 cm total; and 83 cm is less than 100 cm (1 metre).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
