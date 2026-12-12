import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS4_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "Maths Mela (NCERT Class 4) — Complete upper-primary mathematics covering 3D/2D shapes, spatial views, patterns, 4-digit numbers up to 10,000, fractions, length/weight/capacity, multiplication, division, symmetry, time & calendars, and data handling across all 14 chapters.",
  books: [
    {
      title: "Class 4 Maths Mela — Complete Concept, Formula & Problem Handbook",
      author: "EduPulse Mathematics Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Downloadable PDF handbook summarizing key rules, conversion formulas, worked problems, and geometry/data concepts across all 14 chapters of Class 4 Maths Mela.",
      fileName: "class4-maths-mela-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Geometry, Patterns, Place Value & Fractions (Ch. 1 - 7)",
          lines: [
            "1. Shapes Around Us: Faces, edges, vertices of 3D solids; nets of a cube (6 squares); circle radius & diameter (d = 2r).",
            "2. Hide and Seek: Top view, front view, side view of objects; simple map grids and directional turns.",
            "3. Pattern Around Us: Growing/repeating sequences, odd/even sums, magic triangles, tiling patterns.",
            "4. Thousands Around Us: 4-digit numbers (Th-H-T-O), 10 hundreds = 1000, expanded form, comparing up to 9999.",
            "5. Sharing and Measuring: Equivalent fractions (1/2 = 2/4 = 3/6), unit fractions, adding like fractions.",
            "6. Measuring Length: mm, cm, m, km conversions (1 cm = 10 mm, 1 m = 100 cm, 1 km = 1000 m), perimeter.",
            "7. The Cleanest Village: Multi-digit addition & subtraction strategies, Mawlynnong cleanliness data & budgeting.",
          ],
        },
        {
          heading: "Part II: Measurement, Operations, Symmetry, Time & Data (Ch. 8 - 14)",
          lines: [
            "8. Weigh it, Pour it: Mass (1 kg = 1000 g) and Capacity (1 L = 1000 mL); half/quarter kg and L conversions.",
            "9. Equal Groups: Box/grid multiplication (2-digit x 1-digit and 2-digit x 2-digit), multiplication properties.",
            "10. Elephants, Tigers, and Leopards: Multi-digit word problems, estimating & multiplying large numbers.",
            "11. Fun with Symmetry: Multiple lines of symmetry (square = 4, rectangle = 2, circle = infinite), mirror images.",
            "12. Ticking Clocks and Turning Calendar: AM/PM, 12-hour vs 24-hour clock, elapsed duration, leap year rules.",
            "13. The Transport Museum: Division as equal sharing & repeated subtraction (Dividend = Divisor x Quotient + Remainder).",
            "14. Data Handling: Tally marks (5-gate), bar graphs, and pictographs with scaled keys.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 4 Mathematics — Maths Mela Term I Exam (Ch. 1–7)",
      description:
        "Term I assessment covering 3D Shapes, Spatial Views, Patterns, Thousands Place Value, Fractions, Length & Perimeter, and Multi-digit Addition/Subtraction.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Shapes Around Us",
        "Hide and Seek",
        "Pattern Around Us",
        "Thousands Around Us",
        "Sharing and Measuring",
        "Measuring Length",
        "The Cleanest Village",
      ],
    },
    {
      title: "Class 4 Mathematics — Maths Mela Term II Exam (Ch. 8–14)",
      description:
        "Term II assessment covering Weight & Capacity, Multiplication, Word Problems, Symmetry, Clock & Calendar, Division, and Data Handling.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Weigh it, Pour it",
        "Equal Groups",
        "Elephants, Tigers, and Leopards",
        "Fun with Symmetry",
        "Ticking Clocks and Turning Calendar",
        "The Transport Museum",
        "Data Handling",
      ],
    },
  ],
  chapters: [
    {
      title: "Shapes Around Us",
      description:
        "Ch. 1 — Exploring 3D prisms/pyramids/cubes (faces, edges, vertices), 2D nets of cubes, and circle properties (centre, radius, diameter).",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Every building, brick dome, dice, and wheel uses geometry! In <em>Shapes Around Us</em>, we go deeper into <strong>faces, edges, and corners (vertices)</strong> of 3D solids, learn how flat paper <strong>nets</strong> fold into boxes, and explore <strong>circles</strong> using a compass or bangle.</p>
        <ul>
          <li>Count <strong>Faces (F)</strong>, <strong>Edges (E)</strong>, and <strong>Vertices (V)</strong> of cubes, cuboids, pyramids, and prisms.</li>
          <li>Recognize valid <strong>nets</strong> that fold into an open or closed cube.</li>
          <li>Understand <strong>centre, radius,</strong> and <strong>diameter</strong> of a circle (<span class="note-formula">Diameter = 2 &times; Radius</span>).</li>
        </ul>

        <h2>2. 3D Solids: Faces, Edges & Vertices Table</h2>
        <table>
          <thead>
            <tr>
              <th>Solid Shape</th>
              <th>Faces (F)</th>
              <th>Edges (E)</th>
              <th>Vertices / Corners (V)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Cube</span></td>
              <td>6 square faces</td>
              <td>12</td>
              <td>8</td>
            </tr>
            <tr>
              <td><span class="note-formula">Cuboid</span></td>
              <td>6 rectangular faces</td>
              <td>12</td>
              <td>8</td>
            </tr>
            <tr>
              <td><span class="note-formula">Square Pyramid</span></td>
              <td>5 (1 square + 4 triangles)</td>
              <td>8</td>
              <td>5</td>
            </tr>
            <tr>
              <td><span class="note-formula">Triangular Prism</span></td>
              <td>5 (2 triangles + 3 rectangles)</td>
              <td>9</td>
              <td>6</td>
            </tr>
            <tr>
              <td><span class="note-formula">Cylinder</span></td>
              <td>3 (2 flat + 1 curved)</td>
              <td>2 curved edges</td>
              <td>0</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Circle Formula & Cube Net Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Parts of a Circle</span>
          <p>The <strong>radius (r)</strong> runs from the centre to the circle edge. The <strong>diameter (d)</strong> passes straight through the centre from edge to edge: <span class="note-formula">d = 2 &times; r</span> and <span class="note-formula">r = d &divide; 2</span>.</p>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Radius & Diameter</span>
          <p><strong>Problem:</strong> A bicycle wheel has a radius of <strong>25 cm</strong>. What is its diameter?</p>
          <p><strong>Solution:</strong> <span class="note-formula">Diameter = 2 &times; Radius = 2 &times; 25 = 50 cm</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Checking Opposite Faces of a Dice</span>
          <p><strong>Problem:</strong> On a standard Ludo dice, opposite faces always add up to <strong>7</strong>. If 2 is on top and 3 is in front, what numbers are on the bottom and back?</p>
          <p><strong>Solution:</strong> Bottom (opposite 2) = <span class="note-formula">7 - 2 = 5</span>. Back (opposite 3) = <span class="note-formula">7 - 3 = 4</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Euler's Check on a Square Pyramid</span>
          <p><strong>Problem:</strong> For a square pyramid (F = 5, V = 5, E = 8), calculate <span class="note-formula">F + V - E</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">5 + 5 - 8 = 2</span>! (This famous pattern holds for all flat-faced solids!)</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Closed Cube Net Always Has 6 Squares</span>
          <p>A net with only 5 squares makes an <em>open</em> box (no lid); a closed cube always needs <strong>6 non-overlapping squares</strong> arranged so none fold onto the same face.</p>
        </div>
      `,
      questions: [
        {
          text: "How many edges does a cuboid (like a brick) have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6" },
            { id: "b", text: "8" },
            { id: "c", text: "12" },
            { id: "d", text: "16" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A cuboid has 6 faces, 12 edges, and 8 vertices.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If the diameter of a circular plate is 18 cm, what is its radius?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "36 cm" },
            { id: "b", text: "9 cm" },
            { id: "c", text: "6 cm" },
            { id: "d", text: "12 cm" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Radius = Diameter ÷ 2 = 18 ÷ 2 = 9 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A closed cube net is made of 6 equal squares.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Since a cube has 6 equal square faces, its unfolded net has 6 squares.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about a square pyramid:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It has 1 square base." },
            { id: "b", text: "It has 4 triangular side faces meeting at a point." },
            { id: "c", text: "It has 5 faces in total." },
            { id: "d", text: "It has 12 vertices." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A square pyramid has 1 square + 4 triangles = 5 faces, 8 edges, and 5 vertices.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How many vertices (corners) does a cube have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "6" },
            { id: "c", text: "8" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A cube has 6 square faces, 12 edges, and 8 vertices (corners).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A bicycle wheel has a radius of 25 cm. What is its diameter?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12.5 cm" },
            { id: "b", text: "25 cm" },
            { id: "c", text: "50 cm" },
            { id: "d", text: "75 cm" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Diameter = 2 × Radius = 2 × 25 cm = 50 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a standard Ludo dice, opposite faces always add up to 7. If 2 is on the top face and 3 is on the front face, what numbers are on the bottom and back faces?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bottom = 5 and Back = 4" },
            { id: "b", text: "Bottom = 4 and Back = 5" },
            { id: "c", text: "Bottom = 6 and Back = 1" },
            { id: "d", text: "Bottom = 5 and Back = 6" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Bottom (opposite 2) = 7 - 2 = 5; Back (opposite 3) = 7 - 3 = 4.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A triangular prism has 5 faces (2 triangles and 3 rectangles), 9 edges, and 6 vertices.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! A triangular prism has 2 triangular ends and 3 rectangular sides (5 faces), 9 edges, and 6 vertices.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about 3D shapes and cube nets:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A cylinder has 3 faces (2 flat circles + 1 curved face) and 0 vertices" },
            { id: "b", text: "A net with only 5 squares folds into an open box (without a lid) rather than a closed cube" },
            { id: "c", text: "For a square pyramid (F=5, V=5, E=8), F + V - E = 2" },
            { id: "d", text: "A cuboid has 4 triangular faces and 2 square faces" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Cylinders have 3 faces and 0 vertices, 5-square nets form open boxes, and F+V-E=2 holds for a square pyramid. A cuboid has 6 rectangular faces.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Hide and Seek",
      description:
        "Ch. 2 — Spatial understanding: top, front, and side views of 3D objects, reading coordinate grids, and giving directional routes.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Does a cup or a staircase look the same when viewed from directly above (<strong>top view</strong>) as from the <strong>front</strong> or <strong>side</strong>? Not at all! In <em>Hide and Seek</em>, we develop 3D visual thinking by matching objects to their different viewpoints and finding hidden treasures on grid maps.</p>
        <ul>
          <li>Draw and identify <strong>Top View, Front View,</strong> and <strong>Side View</strong> of simple objects.</li>
          <li>Follow grid directions (Left, Right, North, South, East, West) to reach a destination.</li>
        </ul>

        <h2>2. Comparing Views Table</h2>
        <table>
          <thead>
            <tr>
              <th>Object</th>
              <th>Top View (Bird's Eye)</th>
              <th>Front / Side View</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Funnel / Cone</span></td>
              <td>Circle with a tiny centre dot</td>
              <td>Triangle</td>
            </tr>
            <tr>
              <td><span class="note-formula">Steel Glass / Cylinder</span></td>
              <td>Circle</td>
              <td>Rectangle</td>
            </tr>
            <tr>
              <td><span class="note-formula">3-Step Staircase</span></td>
              <td>Three rectangles side by side</td>
              <td>L-shaped stepped stairs (from side)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Rectangular Table</span></td>
              <td>One large rectangle (legs hidden!)</td>
              <td>Flat top + 2 or 4 legs visible</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grid Navigation</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Reading a Treasure Map Grid</span>
          <p>Always count steps carefully from the starting square—move along rows (East/West) and columns (North/South) without counting your starting square as step 1!</p>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Views of a Cylindrical Drum</span>
          <p><strong>Problem:</strong> A vertical drum sits on the floor. What shapes do you see from the top and from the side?</p>
          <p><strong>Solution:</strong> Looking straight down from above (<strong>top view</strong>), you see a <strong>circle</strong>. Looking straight at it from the <strong>side</strong>, you see a <strong>rectangle</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Counting Hidden Cubes in a Stack</span>
          <p><strong>Problem:</strong> Two towers of 3 cubes stand in front, and behind them sits a taller tower of 5 cubes. How many cubes are there in all?</p>
          <p><strong>Solution:</strong> Even though the bottom cubes behind are hidden in the front view, count every column: <span class="note-formula">3 + 3 + 5 = 11 cubes</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Right Turn vs Left Turn</span>
          <p><strong>Problem:</strong> Aarav walks North and makes one 90&deg; right turn. Which direction is he facing now?</p>
          <p><strong>Solution:</strong> Turning right from North makes him face <strong>East</strong>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Don't Forget Hidden Cubes Underneath!</span>
          <p>A cube sitting 3 layers high cannot float in mid-air—there must be 2 supporting cubes hidden underneath it!</p>
        </div>
      `,
      questions: [
        {
          text: "What shape does an upright cylindrical steel glass look like in its TOP view (bird's-eye view)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Triangle" },
            { id: "b", text: "Circle" },
            { id: "c", text: "Square" },
            { id: "d", text: "Star" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Looking straight down at an upright cylinder/glass shows its circular rim (circle).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What shape does a cone (birthday cap resting on its round base) appear to be from the FRONT view?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Triangle" },
            { id: "b", text: "Square" },
            { id: "c", text: "Pentagon" },
            { id: "d", text: "Hexagon" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "From the side or front at eye level, a cone outlines a triangle.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An object always looks identical from the top view, side view, and front view.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Only a sphere looks the same from every angle; most objects (tables, glasses, cars, cones) look different from top vs side.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements true about spatial views and turns:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Turning right from North faces East." },
            { id: "b", text: "A brick looks rectangular from top, front, and side." },
            { id: "c", text: "A top view of a dining table hides its four legs underneath." },
            { id: "d", text: "A cylinder looks triangular from above." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Right from North is East; a cuboid brick shows rectangles from all 3 views; table legs hide under the top.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Looking straight down from the TOP view (bird's-eye view), what does a funnel or upright cone look like?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A circle with a tiny centre dot" },
            { id: "b", text: "A rectangle" },
            { id: "c", text: "A square" },
            { id: "d", text: "A triangle" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "From directly above, you see the circular base/rim of the cone/funnel with its tip as a tiny dot in the centre.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does a 3-step staircase look like when viewed directly from the TOP (bird's-eye view)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Three rectangles side by side" },
            { id: "b", text: "One single circle" },
            { id: "c", text: "Three triangles in a row" },
            { id: "d", text: "A single L-shaped shadow" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "From the top view, each step appears as a flat rectangle side by side, while the side view shows the L-shaped steps.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Two towers of 3 cubes stand in the front row, and behind them stands a taller tower of 5 cubes. How many cubes are there in total (including hidden supporting cubes)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8 cubes" },
            { id: "b", text: "10 cubes" },
            { id: "c", text: "11 cubes" },
            { id: "d", text: "15 cubes" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Count every column including hidden cubes underneath: 3 + 3 + 5 = 11 cubes.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A sphere (such as a football) looks circular from the top view, front view, and side view.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Unlike cones or tables, a sphere looks circular from every direction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about grid maps and spatial views:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "When counting steps on a treasure map grid, do not count your starting square as step 1" },
            { id: "b", text: "From the side view, a 3-step staircase appears as L-shaped stepped stairs" },
            { id: "c", text: "A cube sitting 3 layers high must have 2 supporting cubes hidden underneath it" },
            { id: "d", text: "Making a 90° right turn from North makes you face West" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Counting steps after the starting square, L-shaped side view of stairs, and hidden supporting cubes are all true; turning right from North faces East.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Pattern Around Us",
      description:
        "Ch. 3 — Repeating geometric patterns, growing number sequences, odd/even addition rules, and magic squares/triangles.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Patterns bring order and beauty to sarees, brickwork, music beats, and mathematics! In <em>Pattern Around Us</em>, we decode rotating tile patterns, predict growing number sequences, and discover fascinating rules about adding <strong>odd and even numbers</strong>.</p>
        <ul>
          <li>Extend repeating, rotating (quarter-turn), and growing shape/number patterns.</li>
          <li>Predict whether sums of odd/even numbers are odd or even.</li>
          <li>Solve <strong>Magic Triangle</strong> and <strong>Number Tower</strong> puzzles.</li>
        </ul>

        <h2>2. Odd & Even Sum Patterns Table</h2>
        <table>
          <thead>
            <tr>
              <th>Combination</th>
              <th>Result</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Even + Even</span></td>
              <td>Always <strong>Even</strong></td>
              <td><span class="note-formula">12 + 8 = 20</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">Odd + Odd</span></td>
              <td>Always <strong>Even</strong></td>
              <td><span class="note-formula">7 + 5 = 12</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">Even + Odd</span></td>
              <td>Always <strong>Odd</strong></td>
              <td><span class="note-formula">10 + 3 = 13</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Number Tower & Growing Difference Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Crack Any Number Sequence</span>
          <p>Find the <strong>difference between adjacent terms</strong>! Sometimes the jump stays constant (<span class="note-formula">+6, +6, +6</span>), and sometimes the jump itself grows (<span class="note-formula">+2, +4, +6, +8</span>) or doubles (<span class="note-formula">&times;2</span>)!</p>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Growing Difference Pattern</span>
          <p><strong>Problem:</strong> Find the next two numbers: <span class="note-formula">2, 4, 7, 11, 16, ___, ___</span>.</p>
          <p><strong>Solution:</strong> Look at the jumps: <span class="note-formula">+2, +3, +4, +5</span>. Next jumps are <span class="note-formula">+6</span> and <span class="note-formula">+7</span>! So <span class="note-formula">16 + 6 = 22</span> and <span class="note-formula">22 + 7 = 29</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Secret Alphabet Number Code</span>
          <p><strong>Problem:</strong> If A=1, B=2, C=3, ... what word does the code <span class="note-formula">13 - 1 - 20 - 8</span> spell?</p>
          <p><strong>Solution:</strong> 13=M, 1=A, 20=T, 8=H &rarr; <strong>MATH</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Number Pyramid</span>
          <p><strong>Problem:</strong> In a number pyramid, each brick equals the sum of the two bricks right below it. Bottom row has <span class="note-formula">5, 8, 4</span>. Find the top brick!</p>
          <p><strong>Solution:</strong> Middle row: <span class="note-formula">5+8 = 13</span> and <span class="note-formula">8+4 = 12</span>. Top brick: <span class="note-formula">13 + 12 = 25</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check Every Step, Not Just the First Two!</span>
          <p>In <span class="note-formula">2, 4, 8, 16</span>, the first step is +2, then +4, then +8 (doubling!), NOT +2 every time.</p>
        </div>
      `,
      questions: [
        {
          text: "What comes next in the sequence: 3, 6, 10, 15, 21, ___?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "25" },
            { id: "b", text: "27" },
            { id: "c", text: "28" },
            { id: "d", text: "30" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Differences grow by 1 each step: +3, +4, +5, +6, so next jump is +7: 21 + 7 = 28.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What do you ALWAYS get when you add two odd numbers (for example, 9 + 15)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "An odd number" },
            { id: "b", text: "An even number" },
            { id: "c", text: "Zero" },
            { id: "d", text: "A fraction" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Odd + Odd always pairs up the two leftover 1s to make an Even number (e.g., 9 + 15 = 24).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Adding an even number and an odd number always gives an even result.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Even + Odd always leaves 1 unpaired, so the sum is always Odd (e.g., 8 + 5 = 13).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sequences that follow a multiplying-by-2 (doubling) rule:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1, 2, 4, 8, 16" },
            { id: "b", text: "3, 6, 12, 24, 48" },
            { id: "c", text: "5, 10, 20, 40, 80" },
            { id: "d", text: "5, 10, 15, 20, 25" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Options a, b, and c double each term; option d adds +5 each time.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Find the next number in the growing difference pattern: 2, 4, 7, 11, 16, ___",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "20" },
            { id: "b", text: "21" },
            { id: "c", text: "22" },
            { id: "d", text: "24" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The jumps grow by +1 each step (+2, +3, +4, +5), so the next jump is +6: 16 + 6 = 22.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the secret alphabet code A = 1, B = 2, C = 3, ..., what 4-letter word does the code 13 - 1 - 20 - 8 spell?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "MATH" },
            { id: "b", text: "STAR" },
            { id: "c", text: "GAME" },
            { id: "d", text: "TIME" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "13 = M, 1 = A, 20 = T, 8 = H, which spells MATH.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a number pyramid, each brick equals the sum of the two bricks right below it. If the bottom row has 5, 8, and 4, what number goes in the top brick?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "17" },
            { id: "b", text: "21" },
            { id: "c", text: "25" },
            { id: "d", text: "29" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Middle row bricks are 5 + 8 = 13 and 8 + 4 = 12. Top brick = 13 + 12 = 25.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Adding two even numbers (for example, 12 + 8) always gives an even result.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Every even number pairs cleanly in twos, so Even + Even is always Even (12 + 8 = 20).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about number patterns and odd/even sums:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Even + Odd always equals an Odd number (e.g., 10 + 3 = 13)" },
            { id: "b", text: "In the sequence 2, 4, 8, 16, the rule is multiplying by 2 (doubling)" },
            { id: "c", text: "Odd + Odd always equals an Even number (e.g., 7 + 5 = 12)" },
            { id: "d", text: "In 2, 4, 8, 16, the jump is +2 every single time" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Even+Odd=Odd, Odd+Odd=Even, and 2,4,8,16 doubles each term (+2, +4, +8, not +2 every time).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Thousands Around Us",
      description:
        "Ch. 4 — 4-digit numbers up to 10,000: Thousands-Hundreds-Tens-Ones place value, number names, expanded form, comparing, and rounding.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Where do we see 4-digit numbers in daily life? On car number plates, mountain heights, school library book counts, and cricket stadium crowds! In <em>Thousands Around Us</em>, we learn that <strong>10 hundreds make 1 thousand (1000)</strong> and master numbers all the way up to <strong>9,999</strong> and <strong>10,000</strong>.</p>
        <ul>
          <li>Read, write, and expand 4-digit numbers using <strong>Th – H – T – O</strong>.</li>
          <li>Find <strong>place value vs face value</strong> of any digit.</li>
          <li>Compare and order 4-digit numbers and form greatest/smallest numbers from 4 digits.</li>
        </ul>

        <h2>2. 4-Digit Place Value Chart (Th – H – T – O)</h2>
        <table>
          <thead>
            <tr>
              <th>Number</th>
              <th>Thousands (Th)</th>
              <th>Hundreds (H)</th>
              <th>Tens (T)</th>
              <th>Ones (O)</th>
              <th>Expanded Form</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">4,358</span></td>
              <td>4 (4000)</td>
              <td>3 (300)</td>
              <td>5 (50)</td>
              <td>8 (8)</td>
              <td><span class="note-formula">4000 + 300 + 50 + 8</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">7,042</span></td>
              <td>7 (7000)</td>
              <td>0 (0)</td>
              <td>4 (40)</td>
              <td>2 (2)</td>
              <td><span class="note-formula">7000 + 40 + 2</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">9,999</span></td>
              <td>9</td>
              <td>9</td>
              <td>9</td>
              <td>9</td>
              <td>Largest 4-digit number (<span class="note-formula">+1 = 10,000</span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Milestones Around 1000 & 10,000</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Conversions</span>
          <ul>
            <li><span class="note-formula">10 ones = 10</span> &bull; <span class="note-formula">10 tens = 100</span> &bull; <span class="note-formula">10 hundreds = 1,000</span> &bull; <span class="note-formula">10 thousands = 10,000</span>.</li>
            <li>Smallest 4-digit number: <strong>1,000</strong> | Largest 4-digit number: <strong>9,999</strong>.</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Place Value Difference</span>
          <p><strong>Problem:</strong> In the number <strong>5,452</strong>, find the difference between the place values of the two 5s.</p>
          <p><strong>Solution:</strong> First 5 is in Thousands = <strong>5,000</strong>. Second 5 is in Tens = <strong>50</strong>. Difference = <span class="note-formula">5000 - 50 = 4,950</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Smallest 4-Digit Number with 0</span>
          <p><strong>Problem:</strong> Form the greatest and smallest 4-digit numbers using <strong>3, 0, 8, 1</strong> once each.</p>
          <p><strong>Solution:</strong> Greatest = <strong>8,310</strong>. Smallest: never start with 0! Put 1 first, then 0, 3, 8 &rarr; <strong>1,038</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Predecessor & Successor</span>
          <p><strong>Problem:</strong> Write the number just before (predecessor) and just after (successor) <strong>6,000</strong>.</p>
          <p><strong>Solution:</strong> Predecessor = <span class="note-formula">6000 - 1 = 5,999</span>. Successor = <span class="note-formula">6000 + 1 = 6,001</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Place Value vs Face Value</span>
          <p>In <strong>7,489</strong>, the <em>face value</em> of 4 is simply <strong>4</strong>, while its <em>place value</em> is <strong>400</strong>!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Thousands Around Us — 4-Digit Place Value Quick Sheet",
          description: "Pocket chart for Th-H-T-O place values, predecessors, and digit building.",
          htmlContent: `
            <h2>4-Digit Numbers Quick Sheet</h2>
            <ul>
              <li><span class="note-formula">10 hundreds = 1,000</span> | <span class="note-formula">100 tens = 1,000</span></li>
              <li><strong>Predecessor of 4000:</strong> <span class="note-formula">3,999</span> | <strong>Successor of 9999:</strong> <span class="note-formula">10,000</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the standard number for 6000 + 400 + 9?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6,490" },
            { id: "b", text: "6,409" },
            { id: "c", text: "649" },
            { id: "d", text: "6,049" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "6 thousands, 4 hundreds, 0 tens, and 9 ones = 6,409.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which number comes immediately BEFORE 5,000?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4,900" },
            { id: "b", text: "4,990" },
            { id: "c", text: "4,999" },
            { id: "d", text: "5,001" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "5,000 - 1 = 4,999.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The smallest 4-digit number formed using 7, 0, 2, 5 once each is 0257.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "0257 is a 3-digit number (257). A valid 4-digit number puts 2 first: 2,057.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about the number 8,374:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The place value of 3 is 300." },
            { id: "b", text: "The face value of 8 is 8." },
            { id: "c", text: "It is an even number." },
            { id: "d", text: "The place value of 7 is 700." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "3 is in hundreds (300), face value of 8 is 8, and 8374 ends in 4 (even). 7 is in tens, so its place value is 70.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How many hundreds make 1 thousand (1,000)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 hundreds" },
            { id: "b", text: "100 hundreds" },
            { id: "c", text: "5 hundreds" },
            { id: "d", text: "1,000 hundreds" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "10 × 100 = 1,000, so 10 hundreds make 1 thousand.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the digits 3, 0, 8, 1 once each, what are the GREATEST and SMALLEST 4-digit numbers you can form?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Greatest = 8,310 and Smallest = 1,038" },
            { id: "b", text: "Greatest = 8,310 and Smallest = 0,138" },
            { id: "c", text: "Greatest = 8,130 and Smallest = 1,308" },
            { id: "d", text: "Greatest = 8,301 and Smallest = 1,083" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Greatest arranges digits descending (8,310). Smallest cannot start with 0, so put 1 first, then 0, 3, 8 -> 1,038.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the number 5,452, what is the DIFFERENCE between the place values of the two 5s?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4,950" },
            { id: "b", text: "4,500" },
            { id: "c", text: "5,050" },
            { id: "d", text: "0" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "The first 5 is in Thousands (5,000) and the second 5 is in Tens (50). 5,000 - 50 = 4,950.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The largest 4-digit number is 9,999, and adding 1 to it gives 10,000.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 9,999 is the greatest 4-digit number, and 9,999 + 1 = 10,000 (the smallest 5-digit number).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about the number 7,042:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Its expanded form is 7,000 + 40 + 2" },
            { id: "b", text: "The digit 0 is in the Hundreds place" },
            { id: "c", text: "Its predecessor is 7,041 and its successor is 7,043" },
            { id: "d", text: "The face value of 7 is 7,000" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "7042 expands to 7000 + 40 + 2, has 0 in Hundreds, and sits between 7041 and 7043. Face value of 7 is simply 7 (its place value is 7,000).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Sharing and Measuring",
      description:
        "Ch. 5 — Equivalent fractions (1/2 = 2/4 = 3/6), numerator & denominator, comparing fractions, and sharing ribbons/cakes fairly.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>If 2 children share 1 pizza equally, each gets <strong>1/2</strong>. If the same half-pizza is cut into 2 smaller slices, that's <strong>2/4</strong>—the exact same amount of pizza! Chapter 5 explores <strong>equivalent fractions</strong>, comparing fractions, and fractional parts of lengths and collections.</p>
        <ul>
          <li>Identify <strong>Numerator</strong> (top) and <strong>Denominator</strong> (bottom).</li>
          <li>Find <strong>equivalent fractions</strong> (<span class="note-formula">1/2 = 2/4 = 3/6 = 4/8</span>).</li>
          <li>Calculate fractions of lengths and sets (e.g., <span class="note-formula">3/4 of 20</span>).</li>
        </ul>

        <h2>2. Fraction Equivalence & Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Base Fraction</th>
              <th>Equivalent Fractions</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">1/2</span> (Half)</td>
              <td><span class="note-formula">2/4, 3/6, 4/8, 5/10</span></td>
              <td>Numerator is exactly half of denominator</td>
            </tr>
            <tr>
              <td><span class="note-formula">1/3</span> (One-third)</td>
              <td><span class="note-formula">2/6, 3/9</span></td>
              <td>1 out of 3 equal shares</td>
            </tr>
            <tr>
              <td><span class="note-formula">1/4</span> (Quarter)</td>
              <td><span class="note-formula">2/8, 3/12</span></td>
              <td>1 out of 4 equal shares</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Comparing Unit Fractions</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Bigger Bottom Number = Smaller Each Piece!</span>
          <p>Imagine sharing 1 chocolate bar among 2 friends (<span class="note-formula">1/2</span>) vs among 4 friends (<span class="note-formula">1/4</span>) vs among 8 friends (<span class="note-formula">1/8</span>): the more pieces you cut, the smaller each slice gets! So <span class="note-formula">1/2 &gt; 1/3 &gt; 1/4 &gt; 1/8</span>.</p>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Finding 3/4 of a Collection</span>
          <p><strong>Problem:</strong> A basket has <strong>24 oranges</strong>. Suman uses <strong>3/4</strong> of them for juice. How many oranges does she use?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>First find 1/4: <span class="note-formula">24 &divide; 4 = 6 oranges</span>.</li>
            <li>Now take 3 such quarters: <span class="note-formula">3 &times; 6 = 18 oranges</span>!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Adding Like Fractions</span>
          <p><strong>Problem:</strong> Rohan ate <span class="note-formula">2/8</span> of a cake and Maya ate <span class="note-formula">3/8</span> of it. How much did they eat together, and how much is left?</p>
          <p><strong>Solution:</strong> Together: <span class="note-formula">2/8 + 3/8 = 5/8</span>. Left: <span class="note-formula">8/8 - 5/8 = 3/8</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Sharing 3 Chapatis Among 4 Friends</span>
          <p><strong>Problem:</strong> 3 equal chapatis are shared fairly among 4 friends. How much does each friend get?</p>
          <p><strong>Solution:</strong> Cut each chapati into quarters (1/4). Each friend takes 1 quarter from each of the 3 chapatis = <span class="note-formula">3/4</span> of a chapati!</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Add the Bottom Numbers!</span>
          <p><span class="note-formula">2/8 + 3/8 = 5/8</span> (keep the denominator 8 same!), NOT <em>5/16</em>!</p>
        </div>
      `,
      questions: [
        {
          text: "Which fraction is equivalent to 1/2?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1/4" },
            { id: "b", text: "3/6" },
            { id: "c", text: "2/3" },
            { id: "d", text: "3/4" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "3 out of 6 equal parts is half, so 3/6 = 1/2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "There are 20 balloons. If 3/4 of them are red, how many red balloons are there?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5" },
            { id: "b", text: "10" },
            { id: "c", text: "15" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1/4 of 20 = 5, so 3/4 of 20 = 3 × 5 = 15 red balloons.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "1/5 of a chocolate bar is larger than 1/3 of the same chocolate bar.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Cutting the same bar into 5 pieces gives smaller pieces than cutting it into 3 pieces, so 1/5 < 1/3.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct fraction statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "2/5 + 1/5 = 3/5" },
            { id: "b", text: "4/4 = 1 whole" },
            { id: "c", text: "2/4 = 1/2" },
            { id: "d", text: "1/4 + 1/4 = 2/8" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "2/5+1/5=3/5, 4/4=1, and 2/4=1/2. Notice 1/4+1/4 = 2/4 (=1/2), not 2/8.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the fraction 3/4, what are the top number (3) and bottom number (4) called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 is the Numerator and 4 is the Denominator" },
            { id: "b", text: "3 is the Denominator and 4 is the Numerator" },
            { id: "c", text: "3 is the Divisor and 4 is the Remainder" },
            { id: "d", text: "Both are called Wholes" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The top number of a fraction is the Numerator, and the bottom number is the Denominator.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A basket has 24 oranges. Suman uses 3/4 of them to make fresh juice. How many oranges does she use?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 oranges" },
            { id: "b", text: "12 oranges" },
            { id: "c", text: "18 oranges" },
            { id: "d", text: "20 oranges" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1/4 of 24 = 24 ÷ 4 = 6 oranges, so 3/4 of 24 = 3 × 6 = 18 oranges.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Rohan ate 2/8 of a cake and Maya ate 3/8 of it. How much did they eat together, and how much cake is left?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5/8 eaten together, and 3/8 left" },
            { id: "b", text: "5/16 eaten together, and 11/16 left" },
            { id: "c", text: "6/8 eaten together, and 2/8 left" },
            { id: "d", text: "1/8 eaten together, and 7/8 left" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Keep the denominator 8: 2/8 + 3/8 = 5/8 eaten; remaining = 8/8 - 5/8 = 3/8.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If 3 equal chapatis are shared fairly among 4 friends, each friend gets 3/4 of a chapati.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Cutting each of the 3 chapatis into 4 quarters gives each friend 1 quarter from each chapati = 3/4.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true equivalent fraction statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1/3 = 2/6" },
            { id: "b", text: "1/3 = 3/9" },
            { id: "c", text: "1/4 = 2/8 = 3/12" },
            { id: "d", text: "1/8 is larger than 1/4" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1/3 = 2/6 = 3/9 and 1/4 = 2/8 = 3/12. Cutting into 8 pieces makes smaller slices than cutting into 4, so 1/8 < 1/4.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Measuring Length",
      description:
        "Ch. 6 — Units of length (mm, cm, m, km), metric conversions, estimating distances, and calculating perimeter of shapes.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>How thick is a coin? How tall is a doorway? How far is the next city? Depending on size, we pick from four metric units: <strong>millimetre (mm), centimetre (cm), metre (m),</strong> and <strong>kilometre (km)</strong>! We also learn to measure the boundary distance around shapes, called <strong>Perimeter</strong>.</p>
        <ul>
          <li>Convert smoothly between <strong>m &amp; cm</strong> (<span class="note-formula">1 m = 100 cm</span>) and <strong>km &amp; m</strong> (<span class="note-formula">1 km = 1000 m</span>).</li>
          <li>Calculate the <strong>perimeter</strong> of triangles, squares, and rectangles.</li>
        </ul>

        <h2>2. Metric Length Conversion Table</h2>
        <table>
          <thead>
            <tr>
              <th>Unit</th>
              <th>Relationship</th>
              <th>Best Used For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Millimetre (mm)</span></td>
              <td><span class="note-formula">10 mm = 1 cm</span></td>
              <td>Thickness of a coin, tip of a pencil</td>
            </tr>
            <tr>
              <td><span class="note-formula">Centimetre (cm)</span></td>
              <td><span class="note-formula">100 cm = 1 m</span></td>
              <td>Notebook, pencil, shoe length</td>
            </tr>
            <tr>
              <td><span class="note-formula">Metre (m)</span></td>
              <td><span class="note-formula">1000 m = 1 km</span></td>
              <td>Saree length, classroom wall, race track (100 m)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Kilometre (km)</span></td>
              <td>1 km = 1000 m</td>
              <td>Distance between towns, road trips</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Perimeter Formulas</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Total Boundary Length = Perimeter</span>
          <ul>
            <li><strong>Any Polygon:</strong> Add all outer side lengths together.</li>
            <li><strong>Square (side s):</strong> <span class="note-formula">Perimeter = 4 &times; side</span>.</li>
            <li><strong>Rectangle (length l, breadth b):</strong> <span class="note-formula">Perimeter = 2 &times; (l + b)</span>.</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Converting km and m</span>
          <p><strong>Problem:</strong> Express <strong>3 km 450 m</strong> completely in metres.</p>
          <p><strong>Solution:</strong> Since <span class="note-formula">1 km = 1000 m</span>, <span class="note-formula">3 km = 3000 m</span>. Total = <span class="note-formula">3000 + 450 = 3,450 m</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Fencing a Rectangular Garden</span>
          <p><strong>Problem:</strong> A rectangular flowerbed is <strong>12 m long</strong> and <strong>8 m wide</strong>. How much wire is needed to fence it once around?</p>
          <p><strong>Solution:</strong> <span class="note-formula">Perimeter = 12 + 8 + 12 + 8 = 40 m</span> (or <span class="note-formula">2 &times; (12 + 8) = 2 &times; 20 = 40 m</span>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Running Laps Around a Track</span>
          <p><strong>Problem:</strong> A circular park path is <strong>250 m</strong> around. How many laps must Kavya run to complete <strong>1 km (1000 m)</strong>?</p>
          <p><strong>Solution:</strong> <span class="note-formula">1000 &divide; 250 = 4 laps</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Don't Add Only Two Sides of a Rectangle!</span>
          <p>A rectangle has <strong>four</strong> sides (two lengths + two breadths). Adding just <span class="note-formula">l + b</span> gives only half the perimeter!</p>
        </div>
      `,
      questions: [
        {
          text: "How many metres are there in 4 kilometres (4 km)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "40 m" },
            { id: "b", text: "400 m" },
            { id: "c", text: "4,000 m" },
            { id: "d", text: "40,000 m" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1 km = 1000 m, so 4 km = 4 × 1000 = 4,000 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the perimeter of a square park whose one side measures 15 m.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30 m" },
            { id: "b", text: "45 m" },
            { id: "c", text: "60 m" },
            { id: "d", text: "225 m" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A square has 4 equal sides: Perimeter = 4 × 15 = 60 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "1 centimetre equals 100 millimetres.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1 cm = 10 mm (ten tiny divisions on a ruler); 100 cm = 1 m.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL lengths that equal 2 metres 50 centimetres:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "250 cm" },
            { id: "b", text: "2.5 m" },
            { id: "c", text: "150 cm + 100 cm" },
            { id: "d", text: "205 cm" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "2 m 50 cm = 200 + 50 = 250 cm = 2.5 m = 150 + 100 cm; 205 cm is 2 m 5 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which metric unit is best for measuring the thickness of a coin or the tip of a pencil?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Millimetre (mm)" },
            { id: "b", text: "Kilometre (km)" },
            { id: "c", text: "Metre (m)" },
            { id: "d", text: "Litre (L)" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Millimetre (mm) is the smallest common metric length unit, ideal for tiny thicknesses like a coin.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A rectangular flowerbed is 12 m long and 8 m wide. How much wire is needed to fence it once around (its perimeter)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "20 m" },
            { id: "b", text: "40 m" },
            { id: "c", text: "96 m" },
            { id: "d", text: "32 m" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Perimeter of rectangle = 2 × (12 + 8) = 2 × 20 = 40 m (or 12 + 8 + 12 + 8 = 40 m).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A circular park path measures 250 m for one full round. How many laps must Kavya run to complete 1 km (1,000 m)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 laps" },
            { id: "b", text: "4 laps" },
            { id: "c", text: "5 laps" },
            { id: "d", text: "10 laps" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1 km = 1,000 m, and 1,000 ÷ 250 = 4 laps.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "3 km 450 m is equal to 3,450 metres.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 3 km = 3,000 m, plus 450 m = 3,450 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about length units and perimeter:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "10 mm = 1 cm" },
            { id: "b", text: "100 cm = 1 m" },
            { id: "c", text: "Perimeter of a rectangle = 2 × (length + breadth)" },
            { id: "d", text: "Adding just length + breadth gives the full perimeter of a rectangle" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "10 mm = 1 cm, 100 cm = 1 m, and rectangle perimeter includes all 4 sides: 2 × (l + b).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Cleanest Village",
      description:
        "Ch. 7 — Multi-digit addition and subtraction with 4-digit numbers, mental estimation, and real-world problem solving inspired by Mawlynnong (Meghalaya).",
      htmlContent: `
        <h2>1. Learning Objectives & Real-World Context</h2>
        <p>Did you know <strong>Mawlynnong</strong> in Meghalaya is famous as one of Asia's cleanest villages, with bamboo dustbins on every corner, sparkling paths, and living root bridges? In Chapter 7, we use Mawlynnong's community projects—counting bamboo bins, trees planted, tourist visitors, and village funds—to master <strong>4-digit addition and subtraction</strong>!</p>
        <ul>
          <li>Add and subtract 3-digit and 4-digit numbers fluently with regrouping.</li>
          <li>Estimate sums and differences to the nearest 100 to check reasonableness.</li>
          <li>Solve multi-step word problems carefully.</li>
        </ul>

        <h2>2. Estimation & Calculation Strategies Table</h2>
        <table>
          <thead>
            <tr>
              <th>Skill</th>
              <th>Method</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Rounding to Nearest 100</span></td>
              <td>Look at Tens digit (&ge;5 rounds up, &lt;5 rounds down)</td>
              <td><span class="note-formula">1,472 &approx; 1,500</span>; <span class="note-formula">2,318 &approx; 2,300</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">4-Digit Addition</span></td>
              <td>Add O &rarr; T &rarr; H &rarr; Th carrying 10s cleanly</td>
              <td><span class="note-formula">2,645 + 1,587 = 4,232</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">4-Digit Subtraction</span></td>
              <td>Regroup across columns &amp; verify by adding back</td>
              <td><span class="note-formula">5,000 - 2,465 = 2,535</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Compensation Trick for Near-Hundred Subtraction</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Smart Mental Shortcut!</span>
          <p>Need <span class="note-formula">5,000 - 2,465</span> without messy borrowing? Subtract 1 from BOTH numbers (<span class="note-formula">4,999 - 2,464</span>)! Since there are no zeros in 4,999, every column subtracts cleanly without borrowing: <span class="note-formula">4-2=2, 9-4=5, 9-6=3, 9-4=5 &rarr; 2,535</span>!</p>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Village Plantation Drive</span>
          <p><strong>Problem:</strong> Villagers planted <strong>1,845</strong> saplings in June and <strong>2,378</strong> saplings in July. How many saplings did they plant altogether?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Ones: <span class="note-formula">5 + 8 = 13</span> (3, carry 1).</li>
            <li>Tens: <span class="note-formula">1 + 4 + 7 = 12</span> (2, carry 1).</li>
            <li>Hundreds: <span class="note-formula">1 + 8 + 3 = 12</span> (2, carry 1).</li>
            <li>Thousands: <span class="note-formula">1 + 1 + 2 = 4</span>.</li>
            <li>Total = <strong>4,223 saplings</strong>. (Estimate check: <span class="note-formula">1800 + 2400 = 4200</span> &#10004;)</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Tourist Visitors Comparison</span>
          <p><strong>Problem:</strong> <strong>3,420</strong> visitors came in May and <strong>1,985</strong> visitors came in June. How many more visitors came in May?</p>
          <p><strong>Solution:</strong> <span class="note-formula">3,420 - 1,985 = 1,435 more visitors</span> (Shortcut: <span class="note-formula">3420 - 2000 + 15 = 1,435</span>!).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Two-Step Community Fund Problem</span>
          <p><strong>Problem:</strong> A village fund has ₹8,000. It spends ₹2,450 on bamboo dustbins and ₹1,750 on garden benches. How much money remains?</p>
          <p><strong>Solution:</strong> Total spent = <span class="note-formula">2,450 + 1,750 = ₹4,200</span>. Remaining = <span class="note-formula">8,000 - 4,200 = ₹3,800</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check With Estimation!</span>
          <p>Before submitting a 4-digit sum or difference, quickly round to the nearest thousand or hundred to catch silly carry/borrow errors immediately.</p>
        </div>
      `,
      questions: [
        {
          text: "Calculate: 2,468 + 1,754",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4,122" },
            { id: "b", text: "4,222" },
            { id: "c", text: "3,222" },
            { id: "d", text: "4,212" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "8+4=12 (2, c1); 1+6+5=12 (2, c1); 1+4+7=12 (2, c1); 1+2+1=4 -> 4,222.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is 6,000 - 2,345?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3,655" },
            { id: "b", text: "3,755" },
            { id: "c", text: "4,345" },
            { id: "d", text: "3,665" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Using the -1 shortcut: 5,999 - 2,344 = 3,655 (Check: 3,655 + 2,345 = 6,000).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Mawlynnong in Meghalaya is famous as one of the cleanest villages in Asia.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Mawlynnong in Meghalaya is celebrated for community cleanliness, bamboo dustbins, and eco-care.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL expressions equal to 5,000:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "2,750 + 2,250" },
            { id: "b", text: "8,400 - 3,400" },
            { id: "c", text: "3,999 + 1,001" },
            { id: "d", text: "4,200 + 900" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Options a, b, and c equal 5,000; 4,200 + 900 = 5,100.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is 1,472 rounded to the nearest 100?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1,400" },
            { id: "b", text: "1,500" },
            { id: "c", text: "1,000" },
            { id: "d", text: "1,470" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Look at the Tens digit (7 >= 5), so 1,472 rounds up to 1,500.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Villagers planted 1,845 saplings in June and 2,378 saplings in July. How many saplings did they plant altogether?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4,113" },
            { id: "b", text: "4,223" },
            { id: "c", text: "3,223" },
            { id: "d", text: "4,213" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1,845 + 2,378 = 4,223 saplings (estimate: 1,800 + 2,400 = 4,200).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A village fund has ₹8,000. It spends ₹2,450 on bamboo dustbins and ₹1,750 on garden benches. How much money remains?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹3,800" },
            { id: "b", text: "₹4,200" },
            { id: "c", text: "₹4,800" },
            { id: "d", text: "₹5,550" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Total spent = 2,450 + 1,750 = ₹4,200. Remaining = 8,000 - 4,200 = ₹3,800.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "To find 5,000 - 2,465 without messy borrowing, you can subtract 1 from both numbers and compute 4,999 - 2,464 = 2,535.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Shifting both numbers by -1 keeps the difference identical and removes zeros so no borrowing is needed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct rounding and 4-digit calculation statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "2,318 rounded to the nearest 100 is 2,300" },
            { id: "b", text: "3,420 - 1,985 = 1,435" },
            { id: "c", text: "2,645 + 1,587 = 4,232" },
            { id: "d", text: "1,472 rounded to the nearest 100 is 1,400" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "2,318 rounds to 2,300, 3,420 - 1,985 = 1,435, and 2,645 + 1,587 = 4,232; 1,472 rounds to 1,500.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Weigh it, Pour it",
      description:
        "Ch. 8 — Converting & adding/subtracting mass (kg & g) and liquid capacity (L & mL), balancing weights, and fractional weights/volumes.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>In Class 4, we move from comparing heavy and light to exact calculations with <strong>kilograms &amp; grams</strong> and <strong>litres &amp; millilitres</strong>! Whether weighing parcels at a post office or mixing lemonade jugs for Sports Day, knowing conversions makes every problem easy.</p>
        <ul>
          <li>Convert fluently: <span class="note-formula">1 kg = 1,000 g</span> and <span class="note-formula">1 L = 1,000 mL</span>.</li>
          <li>Know fractional equivalents: <strong>Half = 500 g / 500 mL</strong>, <strong>Quarter = 250 g / 250 mL</strong>, <strong>Three-quarters = 750 g / 750 mL</strong>.</li>
          <li>Add and subtract compound weights and capacities cleanly.</li>
        </ul>

        <h2>2. Weight & Capacity Conversion Table</h2>
        <table>
          <thead>
            <tr>
              <th>Fraction of 1 kg / 1 L</th>
              <th>Mass in Grams (g)</th>
              <th>Capacity in Millilitres (mL)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">1 Whole</span></td>
              <td>1,000 g</td>
              <td>1,000 mL</td>
            </tr>
            <tr>
              <td><span class="note-formula">3/4 (Three-quarters)</span></td>
              <td>750 g</td>
              <td>750 mL</td>
            </tr>
            <tr>
              <td><span class="note-formula">1/2 (Half)</span></td>
              <td>500 g</td>
              <td>500 mL</td>
            </tr>
            <tr>
              <td><span class="note-formula">1/4 (Quarter)</span></td>
              <td>250 g</td>
              <td>250 mL</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Balancing Postal Parcels & Filling Jugs</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Always Match Units Before Adding!</span>
          <p>Never add 2 kg and 500 g to get 502! Convert to the same unit or keep kg and g columns separate: <span class="note-formula">2 kg + 500 g = 2,500 g = 2 kg 500 g</span>.</p>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Grocery Basket Total Weight</span>
          <p><strong>Problem:</strong> Meera buys <strong>2 kg 450 g</strong> of apples and <strong>1 kg 750 g</strong> of mangoes. What is the total weight?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Grams: <span class="note-formula">450 g + 750 g = 1,200 g = 1 kg 200 g</span>.</li>
            <li>Kilograms: <span class="note-formula">2 kg + 1 kg + 1 kg (carry) = 4 kg</span>.</li>
            <li>Total weight = <strong>4 kg 200 g</strong> (or 4,200 g).</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Sharing Lemonade</span>
          <p><strong>Problem:</strong> A dispenser holds <strong>5 litres</strong> of lemon juice. If each paper cup holds <strong>200 mL</strong>, how many cups can be filled?</p>
          <p><strong>Solution:</strong> Convert 5 L to mL: <span class="note-formula">5 &times; 1000 = 5,000 mL</span>. Divide: <span class="note-formula">5,000 &divide; 200 = 25 cups</span>! (Check: 5 cups = 1 L, so 5 &times; 5 = 25 cups.)</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Post Office Weight Puzzle</span>
          <p><strong>Problem:</strong> A parcel weighs <strong>1 kg 300 g</strong>. If the box itself weighs <strong>250 g</strong>, how much do the books inside weigh?</p>
          <p><strong>Solution:</strong> <span class="note-formula">1,300 g - 250 g = 1,050 g = 1 kg 50 g</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">3-Digit Pad for Grams &amp; Millilitres!</span>
          <p>1 kg 50 g is <strong>1,050 g</strong> (NOT <em>150 g</em> or <em>1,500 g</em>)! Always keep 3 digits in the grams/millilitres place.</p>
        </div>
      `,
      questions: [
        {
          text: "How many grams are there in 3/4 kilogram?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "250 g" },
            { id: "b", text: "500 g" },
            { id: "c", text: "750 g" },
            { id: "d", text: "1000 g" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1/4 kg = 250 g, so 3/4 kg = 3 × 250 = 750 g.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many 250 mL glasses are needed to completely fill a 2-litre bottle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "6" },
            { id: "c", text: "8" },
            { id: "d", text: "10" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "4 glasses of 250 mL make 1 L (1000 mL), so 8 glasses make 2 L (2000 mL).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "2 kg 75 g is equal to 2,750 g.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "2 kg = 2,000 g, so 2 kg 75 g = 2,000 + 75 = 2,075 g (2,750 g would be 2 kg 750 g).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL quantities equal to 1 Litre 500 mL:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1,500 mL" },
            { id: "b", text: "Three 500 mL packets" },
            { id: "c", text: "750 mL + 750 mL" },
            { id: "d", text: "1,050 mL" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1 L 500 mL = 1,500 mL = 3 × 500 mL = 750 + 750 mL.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many millilitres (mL) are there in 1/2 litre?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "250 mL" },
            { id: "b", text: "500 mL" },
            { id: "c", text: "750 mL" },
            { id: "d", text: "100 mL" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1 L = 1,000 mL, so 1/2 L = 1,000 ÷ 2 = 500 mL.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Meera buys 2 kg 450 g of apples and 1 kg 750 g of mangoes. What is the total weight?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 kg 200 g" },
            { id: "b", text: "4 kg 200 g" },
            { id: "c", text: "4 kg 100 g" },
            { id: "d", text: "3 kg 900 g" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Grams: 450 + 750 = 1,200 g = 1 kg 200 g. Kilograms: 2 + 1 + 1 = 4 kg -> 4 kg 200 g.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A dispenser holds 5 litres of lemon juice. If each paper cup holds 200 mL, how many cups can be filled?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 cups" },
            { id: "b", text: "20 cups" },
            { id: "c", text: "25 cups" },
            { id: "d", text: "50 cups" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "5 L = 5,000 mL, and 5,000 ÷ 200 = 25 cups (since 5 cups make 1 L, 5 × 5 = 25).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "1 kilogram 50 grams is written in grams as 1,050 g (keeping 3 digits in the grams place).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 1 kg = 1,000 g, so 1 kg 50 g = 1,000 + 50 = 1,050 g (not 150 g or 1,500 g).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A postal parcel weighs 1 kg 300 g in total, and the empty box weighs 250 g. Select ALL true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The total parcel weight in grams is 1,300 g" },
            { id: "b", text: "The books inside weigh 1,050 g" },
            { id: "c", text: "The books inside weigh 1 kg 50 g" },
            { id: "d", text: "The books inside weigh 1 kg 500 g" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "1 kg 300 g = 1,300 g. Subtracting the 250 g box leaves 1,300 - 250 = 1,050 g = 1 kg 50 g.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Equal Groups",
      description:
        "Ch. 9 — Box (area) method & column multiplication (2-digit × 1-digit and 2-digit × 2-digit), doubling/halving tricks, and tables up to 15.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>When a farmer plants <strong>24 rows</strong> of mango trees with <strong>15 trees</strong> in each row, counting one by one takes forever—<strong>multiplication</strong> solves it in seconds! In <em>Equal Groups</em>, we learn the <strong>Box (Split) Method</strong> and standard multiplication for 2-digit numbers.</p>
        <ul>
          <li>Split numbers into tens and ones to multiply using the <strong>Box / Grid Method</strong>.</li>
          <li>Perform standard vertical multiplication cleanly (remembering the placeholder zero!).</li>
          <li>Use smart mental shortcuts like multiplying by 10, 20, and 5 (<span class="note-formula">&times;10 &divide; 2</span>).</li>
        </ul>

        <h2>2. Multiplication Strategies Table</h2>
        <table>
          <thead>
            <tr>
              <th>Strategy</th>
              <th>Example</th>
              <th>Steps</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Split (2-digit &times; 1-digit)</span></td>
              <td><span class="note-formula">36 &times; 7</span></td>
              <td><span class="note-formula">(30 &times; 7) + (6 &times; 7) = 210 + 42 = 252</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">Box Method (2-digit &times; 2-digit)</span></td>
              <td><span class="note-formula">24 &times; 15</span></td>
              <td><span class="note-formula">(20&times;10) + (20&times;5) + (4&times;10) + (4&times;5) = 200+100+40+20 = 360</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">Multiply by 10 / 100</span></td>
              <td><span class="note-formula">48 &times; 10</span>, <span class="note-formula">48 &times; 100</span></td>
              <td>Attach 1 zero (<span class="note-formula">480</span>) or 2 zeros (<span class="note-formula">4,800</span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Why the Zero in Row 2 of Vertical Multiplication?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Multiplying by the Tens Digit!</span>
          <p>In <span class="note-formula">24 &times; 15</span>, the second row multiplies by <strong>1 ten (10)</strong>, NOT 1! Placing a <strong>0</strong> in the ones place ensures <span class="note-formula">24 &times; 10 = 240</span>, then <span class="note-formula">120 + 240 = 360</span>.</p>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Box Method</span>
          <p><strong>Problem:</strong> Find <span class="note-formula">43 &times; 26</span> using the Box Method.</p>
          <p><strong>Solution:</strong> Split <span class="note-formula">43 = 40 + 3</span> and <span class="note-formula">26 = 20 + 6</span>:</p>
          <ul>
            <li><span class="note-formula">40 &times; 20 = 800</span>, <span class="note-formula">40 &times; 6 = 240</span></li>
            <li><span class="note-formula">3 &times; 20 = 60</span>, <span class="note-formula">3 &times; 6 = 18</span></li>
            <li>Add all four boxes: <span class="note-formula">800 + 240 + 60 + 18 = 1,118</span>!</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Doubling & Halving Trick</span>
          <p><strong>Problem:</strong> Calculate <span class="note-formula">18 &times; 5</span> mentally.</p>
          <p><strong>Solution:</strong> Halve 18 to <strong>9</strong> and double 5 to <strong>10</strong>: <span class="note-formula">9 &times; 10 = 90</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — School Chairs</span>
          <p><strong>Problem:</strong> An auditorium has <strong>18 rows</strong> with <strong>14 chairs</strong> in each row. How many students can sit?</p>
          <p><strong>Solution:</strong> <span class="note-formula">18 &times; 14 = (18 &times; 10) + (18 &times; 4) = 180 + 72 = 252 chairs</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Forget the Carry or the Placeholder Zero!</span>
          <p>In <span class="note-formula">23 &times; 12</span>, <span class="note-formula">23 &times; 2 = 46</span> and <span class="note-formula">23 &times; 10 = 230</span> (not 23!). Adding gives <span class="note-formula">46 + 230 = 276</span>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Equal Groups — Box Multiplication & Tricks Sheet",
          description: "Quick reference for Box Method, ×10/×100, and doubling/halving multiplication.",
          htmlContent: `
            <h2>Multiplication Quick Sheet</h2>
            <ul>
              <li><strong>Box Method:</strong> <span class="note-formula">(a+b)&times;(c+d) = ac + ad + bc + bd</span></li>
              <li><strong>Multiply by 5:</strong> Halve the even number and add a zero! (<span class="note-formula">24 &times; 5 = 12 &times; 10 = 120</span>)</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Calculate: 34 × 6",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "184" },
            { id: "b", text: "204" },
            { id: "c", text: "194" },
            { id: "d", text: "214" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "(30 × 6) + (4 × 6) = 180 + 24 = 204.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the Box Method for 25 × 14, what four partial products do you add together?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "200 + 80 + 50 + 20 = 350" },
            { id: "b", text: "200 + 50 + 40 + 20 = 310" },
            { id: "c", text: "20 + 10 + 5 + 4 = 39" },
            { id: "d", text: "250 + 40 = 290" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "(20×10)=200, (20×4)=80, (5×10)=50, (5×4)=20 -> 200+80+50+20 = 350.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Multiplying any whole number by 100 attaches two zeros to the right end of that number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Each digit shifts two place-value columns left, so 37 × 100 = 3,700.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL products that equal 240:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "24 × 10" },
            { id: "b", text: "12 × 20" },
            { id: "c", text: "48 × 5" },
            { id: "d", text: "16 × 12" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "24×10=240, 12×20=240, and 48×5=240; whereas 16×12=192.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using the doubling-and-halving trick (halve 18, double 5), what is 18 × 5 equal to?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "80" },
            { id: "b", text: "90" },
            { id: "c", text: "95" },
            { id: "d", text: "100" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Halving 18 gives 9 and doubling 5 gives 10: 9 × 10 = 90.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An auditorium has 18 rows with 14 chairs in each row. How many students can sit altogether?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "242" },
            { id: "b", text: "252" },
            { id: "c", text: "262" },
            { id: "d", text: "194" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "18 × 14 = (18 × 10) + (18 × 4) = 180 + 72 = 252 chairs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Find 43 × 26 using the Box Method by adding the four partial products from (40 + 3) × (20 + 6):",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1,018" },
            { id: "b", text: "1,118" },
            { id: "c", text: "1,128" },
            { id: "d", text: "918" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "800 (40×20) + 240 (40×6) + 60 (3×20) + 18 (3×6) = 1,118.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In vertical multiplication of 23 × 12, the second row multiplies 23 × 10 = 230 (placing a 0 in the ones place), giving 46 + 230 = 276.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! The 1 in 12 stands for 1 ten (10), so 23 × 10 = 230, and 46 + 230 = 276.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true multiplication facts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "36 × 7 = (30 × 7) + (6 × 7) = 252" },
            { id: "b", text: "24 × 15 = 360" },
            { id: "c", text: "48 × 100 = 4,800" },
            { id: "d", text: "24 × 5 = 1,200" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "36×7=252, 24×15=360, and 48×100=4,800; whereas 24×5 = 12×10 = 120.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Elephants, Tigers, and Leopards",
      description:
        "Ch. 10 — Wildlife-themed multi-digit word problems, comparing large animal weights, daily food intake, and multi-step arithmetic.",
      htmlContent: `
        <h2>1. Learning Objectives & Wildlife Context</h2>
        <p>How much food does an adult Asian elephant eat in a month? How fast can a tiger sprint, and how do forest rangers estimate wildlife populations? Chapter 10 brings India's magnificent wild animals into exciting <strong>multi-step arithmetic problems</strong>!</p>
        <ul>
          <li>Solve real-world problems involving <strong>multiplication, addition, subtraction,</strong> and <strong>comparison</strong>.</li>
          <li>Extract exact numbers from a data table to answer multi-step questions.</li>
          <li>Build number sense for 3- and 4-digit quantities.</li>
        </ul>

        <h2>2. Sample Wildlife Facts Table</h2>
        <table>
          <thead>
            <tr>
              <th>Animal</th>
              <th>Approximate Weight</th>
              <th>Daily Food / Travel Fact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Asian Elephant</span></td>
              <td>3,500 kg – 4,500 kg</td>
              <td>Eats ~150 kg of leaves, grass &amp; fruit every day!</td>
            </tr>
            <tr>
              <td><span class="note-formula">Bengal Tiger</span></td>
              <td>180 kg – 220 kg</td>
              <td>Roams up to 20 km in a single night</td>
            </tr>
            <tr>
              <td><span class="note-formula">Indian Leopard</span></td>
              <td>50 kg – 70 kg</td>
              <td>Strong climber; carries prey up trees</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Three-Step Problem Solving Method</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">R – P – C Strategy</span>
          <ol>
            <li><strong>Read &amp; Underline:</strong> Circle the given numbers and what the question asks.</li>
            <li><strong>Plan Operation:</strong> Decide whether to +, -, &times;, or &divide; (or two steps!).</li>
            <li><strong>Calculate &amp; Check:</strong> Write units (kg, km, days) and verify reasonableness!</li>
          </ol>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Elephant Food in a Week & Month</span>
          <p><strong>Problem:</strong> A sanctuary elephant eats <strong>140 kg</strong> of green fodder each day. How much fodder does it eat in <strong>7 days (1 week)</strong>?</p>
          <p><strong>Solution:</strong> <span class="note-formula">140 &times; 7 = (100 &times; 7) + (40 &times; 7) = 700 + 280 = 980 kg</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Comparing Weights</span>
          <p><strong>Problem:</strong> If a leopard weighs <strong>65 kg</strong> and a tiger weighs <strong>195 kg</strong>, how many leopards equal the weight of 1 tiger?</p>
          <p><strong>Solution:</strong> Try multiplying: <span class="note-formula">65 &times; 2 = 130</span>, <span class="note-formula">65 &times; 3 = 195</span>. So <strong>3 leopards</strong> weigh as much as 1 tiger!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Reserve Sanctuary Count</span>
          <p><strong>Problem:</strong> A wildlife reserve recorded <strong>245</strong> elephants in Zone A and <strong>188</strong> elephants in Zone B in 2024. If total elephants in 2025 rose to <strong>470</strong>, by how many did the population increase?</p>
          <p><strong>Solution:</strong> 2024 total = <span class="note-formula">245 + 188 = 433</span>. Increase = <span class="note-formula">470 - 433 = 37 elephants</span>.</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Read 'Per Day' vs 'Total Days' Carefully!</span>
          <p>If a question gives food eaten in <strong>1 day</strong> and asks for <strong>30 days</strong>, multiply by 30! Never stop after Step 1 in a two-step problem.</p>
        </div>
      `,
      questions: [
        {
          text: "An elephant eats 150 kg of grass and leaves every day. How much food does it eat in 6 days?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "750 kg" },
            { id: "b", text: "900 kg" },
            { id: "c", text: "600 kg" },
            { id: "d", text: "156 kg" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "150 × 6 = (100 × 6) + (50 × 6) = 600 + 300 = 900 kg.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A forest ranger walked 18 km each day for 5 days patrolling a tiger reserve. How far did she walk in total?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "23 km" },
            { id: "b", text: "80 km" },
            { id: "c", text: "90 km" },
            { id: "d", text: "100 km" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "18 × 5 = 90 km.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An adult Asian elephant weighs less than an adult Indian leopard.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "An Asian elephant weighs around 3,500–4,500 kg, far heavier than a leopard (~50–70 kg).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If 1 baby elephant weighs 120 kg and 1 tiger weighs 200 kg, select ALL true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Together they weigh 320 kg." },
            { id: "b", text: "The tiger is 80 kg heavier than the baby elephant." },
            { id: "c", text: "Five baby elephants together weigh 600 kg." },
            { id: "d", text: "Two tigers together weigh 300 kg." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "120+200=320; 200-120=80; 5×120=600. Two tigers weigh 2×200=400 kg.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A sanctuary elephant eats 140 kg of green fodder each day. How much fodder does it eat in 1 week (7 days)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "840 kg" },
            { id: "b", text: "980 kg" },
            { id: "c", text: "700 kg" },
            { id: "d", text: "1,040 kg" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "140 × 7 = (100 × 7) + (40 × 7) = 700 + 280 = 980 kg.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If an Indian leopard weighs 65 kg and a Bengal tiger weighs 195 kg, how many leopards equal the weight of 1 tiger?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 leopards" },
            { id: "b", text: "3 leopards" },
            { id: "c", text: "4 leopards" },
            { id: "d", text: "5 leopards" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "65 × 3 = 195 kg, so 3 leopards equal the weight of 1 tiger.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A wildlife reserve recorded 245 elephants in Zone A and 188 elephants in Zone B in 2024. If total elephants in 2025 rose to 470, by how many did the population increase?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "27 elephants" },
            { id: "b", text: "37 elephants" },
            { id: "c", text: "47 elephants" },
            { id: "d", text: "57 elephants" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "2024 total = 245 + 188 = 433. Increase = 470 - 433 = 37 elephants.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the R–P–C problem-solving strategy (Read, Plan, Calculate & Check), writing units like kg, km, or days helps verify that your answer makes sense.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Including clear units prevents mix-ups between days, weights, and distances.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using typical figures (Asian Elephant: 3,500–4,500 kg, ~150 kg food/day; Bengal Tiger: 180–220 kg, up to 20 km/night; Leopard: 50–70 kg), select ALL true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "An Asian elephant eating 150 kg/day eats 1,500 kg in 10 days" },
            { id: "b", text: "A Bengal tiger roaming 20 km per night can cover 60 km in 3 nights" },
            { id: "c", text: "A 200 kg tiger is heavier than two 70 kg leopards combined" },
            { id: "d", text: "A 4,000 kg elephant weighs less than two 220 kg tigers combined" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "150×10=1,500; 20×3=60; 200 > 140. Two 220 kg tigers weigh 440 kg, far less than 4,000 kg.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Fun with Symmetry",
      description:
        "Ch. 11 — Identifying multiple lines of symmetry in 2D shapes, mirror reflection, rotational symmetry (half/quarter turns), and paper-cut designs.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Fold a square napkin in half vertically, horizontally, or diagonally—every fold produces matching halves! In <em>Fun with Symmetry</em>, we explore shapes that have <strong>more than one line of symmetry</strong>, trace <strong>mirror reflections</strong>, and discover patterns that look identical after a <strong>1/2 turn or 1/4 turn</strong>!</p>
        <ul>
          <li>Count all <strong>lines of symmetry</strong> for squares, rectangles, triangles, and circles.</li>
          <li>Complete half-drawn figures across a <strong>mirror line</strong>.</li>
          <li>Predict how letters and shapes look after a <strong>half turn (180&deg;)</strong> or <strong>quarter turn (90&deg;)</strong>.</li>
        </ul>

        <h2>2. Lines of Symmetry Table</h2>
        <table>
          <thead>
            <tr>
              <th>Shape</th>
              <th>Number of Lines of Symmetry</th>
              <th>Where the Lines Lie</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Rectangle</span></td>
              <td><strong>2</strong></td>
              <td>1 vertical + 1 horizontal (NOT diagonals!)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Square</span></td>
              <td><strong>4</strong></td>
              <td>Vertical, horizontal, and BOTH diagonals</td>
            </tr>
            <tr>
              <td><span class="note-formula">Equilateral Triangle</span></td>
              <td><strong>3</strong></td>
              <td>From each vertex to opposite midpoint</td>
            </tr>
            <tr>
              <td><span class="note-formula">Circle</span></td>
              <td><strong>Countless (Infinite)</strong></td>
              <td>Every diameter through the centre</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Rotational (Turn) Symmetry</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Half-Turn (1/2 Turn) &amp; Quarter-Turn (1/4 Turn)</span>
          <p>Some pinwheels, fans, and letters like <strong>H, I, N, O, S, X, Z</strong> look <em>exactly the same</em> when turned upside down (1/2 turn)! A square or 4-blade pinwheel looks the same after just a <strong>1/4 turn</strong>.</p>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Why Diagonal of a Rectangle Is NOT a Mirror Line</span>
          <p><strong>Problem:</strong> Fold a rectangular sheet of paper (say 12 cm &times; 6 cm) diagonally from corner to corner. Do the two halves match?</p>
          <p><strong>Solution:</strong> <strong>No!</strong> The corners stick out past each other because the sides are unequal. A rectangle has only <strong>2 lines of symmetry</strong> (vertical and horizontal midlines).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Paper-Cut Designs</span>
          <p><strong>Problem:</strong> Fold a square paper in half twice into a tiny square, and snip a triangle notch out of the folded corner. How many holes appear when you unfold it completely?</p>
          <p><strong>Solution:</strong> Folding in half twice makes 4 layers meeting at the centre, so cutting that centre corner opens into <strong>1 diamond/square hole</strong> right in the middle!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Letters That Look Same After Half-Turn</span>
          <p><strong>Problem:</strong> Which of the letters <strong>M, N, S, A</strong> looks identical after turning it upside down (1/2 turn)?</p>
          <p><strong>Solution:</strong> <strong>N</strong> and <strong>S</strong> look identical after a half-turn! (M turns into W, and A points downward.)</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Rectangle = 2 Lines, Square = 4 Lines!</span>
          <p>Many students wrongly think a rectangle has 4 lines of symmetry just like a square. Only a <strong>square</strong> (equal sides) has diagonal symmetry lines!</p>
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
            { id: "d", text: "0" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A square has 4 lines of symmetry: 1 vertical, 1 horizontal, and 2 diagonals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many lines of symmetry does a non-square rectangle have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "2" },
            { id: "c", text: "4" },
            { id: "d", text: "6" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "A rectangle has only 2 lines of symmetry (vertical and horizontal); folding along a diagonal does not overlap cleanly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A circle has countless (infinite) lines of symmetry passing through its centre.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Every diameter drawn through the centre divides a circle into two identical mirror halves.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL letters that look the same even after a half-turn (turning upside down):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "H" },
            { id: "b", text: "N" },
            { id: "c", text: "S" },
            { id: "d", text: "A" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "H, N, and S stay identical after a 180-degree half-turn; A turns upside down.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How many lines of symmetry does an equilateral triangle (with 3 equal sides) have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "2" },
            { id: "c", text: "3" },
            { id: "d", text: "4" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "An equilateral triangle has 3 lines of symmetry, one from each vertex to the midpoint of the opposite side.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is the diagonal of a non-square rectangle (such as 12 cm × 6 cm) NOT a line of symmetry?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because when folded along the diagonal, the two halves do not match and corners stick out" },
            { id: "b", text: "Because rectangles have no corners" },
            { id: "c", text: "Because paper cannot fold diagonally" },
            { id: "d", text: "Because rectangles have 0 lines of symmetry" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Because adjacent sides of a non-square rectangle have unequal lengths, folding diagonally leaves corners sticking out.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "You fold a square paper in half twice into a small square and snip a small triangle notch off the folded centre corner. What appears right in the middle when you unfold it completely?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 diamond/square hole right in the middle" },
            { id: "b", text: "4 separate holes along the outer edges" },
            { id: "c", text: "No holes anywhere" },
            { id: "d", text: "8 triangular notches on the border" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Folding twice brings all 4 layers to the paper's centre, so snipping that centre corner opens into 1 diamond/square hole in the middle.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A square or a 4-blade pinwheel looks identical after just a quarter-turn (1/4 turn, 90°).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! Both a square and a 4-blade pinwheel repeat their exact shape every 90° (1/4 turn).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL capital letters that look identical after a half-turn (180° upside down):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "I" },
            { id: "b", text: "O" },
            { id: "c", text: "X and Z" },
            { id: "d", text: "M" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "I, O, X, and Z (along with H, N, S) stay identical after a 180° half-turn; turning M upside down looks like W.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Ticking Clocks and Turning Calendar",
      description:
        "Ch. 12 — Reading exact minutes (including seconds), AM vs PM, 24-hour railway/bus timetables, calculating elapsed time, and leap years.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Train stations, airports, and digital watches use the <strong>24-hour clock</strong> so nobody mixes up 7 in the morning with 7 at night! In Chapter 12, we level up our clock and calendar skills to read exact minutes &amp; seconds, convert between <strong>12-hour (a.m./p.m.)</strong> and <strong>24-hour</strong> time, compute durations, and spot <strong>leap years</strong>.</p>
        <ul>
          <li>Read minutes and seconds (<span class="note-formula">1 minute = 60 seconds</span>, <span class="note-formula">1 hour = 60 minutes</span>).</li>
          <li>Convert between <strong>12-hour clock</strong> and <strong>24-hour clock</strong>.</li>
          <li>Calculate <strong>elapsed time</strong> and identify leap years (divisible by 4).</li>
        </ul>

        <h2>2. 12-Hour vs 24-Hour Clock Table</h2>
        <table>
          <thead>
            <tr>
              <th>Time of Day</th>
              <th>12-Hour Format</th>
              <th>24-Hour Format</th>
              <th>Conversion Rule</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Morning (Midnight to Noon)</td>
              <td><span class="note-formula">8:30 a.m.</span></td>
              <td><span class="note-formula">08:30 hours</span></td>
              <td>Hours stay the same (00 to 11)</td>
            </tr>
            <tr>
              <td>Noon</td>
              <td><span class="note-formula">12:00 noon</span></td>
              <td><span class="note-formula">12:00 hours</span></td>
              <td>Midday</td>
            </tr>
            <tr>
              <td>Afternoon / Evening</td>
              <td><span class="note-formula">3:15 p.m.</span></td>
              <td><span class="note-formula">15:15 hours</span></td>
              <td>Add <strong>12</strong> to hour (<span class="note-formula">3 + 12 = 15</span>)</td>
            </tr>
            <tr>
              <td>Night</td>
              <td><span class="note-formula">9:45 p.m.</span></td>
              <td><span class="note-formula">21:45 hours</span></td>
              <td><span class="note-formula">9 + 12 = 21</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Leap Year Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Test Any Year</span>
          <p>A year divisible evenly by <strong>4</strong> (like 2020, 2024, 2028) is a <strong>leap year</strong> with <strong>366 days</strong> (February has 29 days). (Century years like 1900 must divide by 400; 2000 was a leap year.)</p>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Calculating Movie Duration</span>
          <p><strong>Problem:</strong> A science documentary begins at <strong>11:40 a.m.</strong> and ends at <strong>1:15 p.m.</strong> How long was it?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>From 11:40 a.m. to 12:00 noon = <strong>20 minutes</strong>.</li>
            <li>From 12:00 noon to 1:15 p.m. = <strong>1 hour 15 minutes</strong>.</li>
            <li>Total duration = <span class="note-formula">1 hour + (20 + 15) min = 1 hour 35 minutes</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — 24-Hour Train Ticket</span>
          <p><strong>Problem:</strong> A train ticket prints departure as <strong>18:20 hours</strong>. What time is this on a 12-hour wall clock?</p>
          <p><strong>Solution:</strong> Since 18 &gt; 12, subtract 12: <span class="note-formula">18 - 12 = 6</span> &rarr; <strong>6:20 p.m.</strong> (evening).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Finding Expiry / Best-Before Date</span>
          <p><strong>Problem:</strong> A biscuit packet says <em>Mfg Date: 15/06/2025</em> and <em>Best before 90 days</em>. Roughly which month does it expire?</p>
          <p><strong>Solution:</strong> 90 days &approx; 3 months! June + 3 months &rarr; <strong>September 2025</strong> (specifically mid-September).</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">1 Hour = 60 Minutes (NOT 100!)</span>
          <p>When adding minutes, if total minutes reach <strong>60 or more</strong>, carry <strong>1 hour</strong> (not 100)! For example, <span class="note-formula">45 min + 30 min = 75 min = 1 hour 15 min</span>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Ticking Clocks & Calendar — 24-Hour Conversion Quick Sheet",
          description: "Pocket reference for a.m./p.m., 24-hour clock conversion, and leap years.",
          htmlContent: `
            <h2>Time &amp; Calendar Quick Sheet</h2>
            <ul>
              <li><strong>p.m. &rarr; 24-hr:</strong> Add 12 to hours (<span class="note-formula">1 p.m. = 13:00</span>, <span class="note-formula">11 p.m. = 23:00</span>).</li>
              <li><strong>1 min = 60 sec</strong> | <strong>1 hr = 60 min</strong> | <strong>1 day = 24 hrs</strong> | <strong>1 leap year = 366 days</strong></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Write 4:45 p.m. in the 24-hour clock format:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "04:45 hours" },
            { id: "b", text: "14:45 hours" },
            { id: "c", text: "16:45 hours" },
            { id: "d", text: "18:45 hours" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation: "For p.m. times after 12:59 p.m., add 12 to the hour: 4 + 12 = 16 -> 16:45 hours.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A school bus leaves at 7:35 a.m. and reaches the museum at 8:20 a.m. How long did the bus ride take?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "35 minutes" },
            { id: "b", text: "45 minutes" },
            { id: "c", text: "55 minutes" },
            { id: "d", text: "1 hour 15 minutes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "From 7:35 to 8:00 is 25 minutes; from 8:00 to 8:20 is 20 minutes. 25 + 20 = 45 minutes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The year 2024 was a leap year with 29 days in February.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "2024 divides evenly by 4 (2024 ÷ 4 = 506), so it was a leap year.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct time conversions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "19:00 hours = 7:00 p.m." },
            { id: "b", text: "09:15 hours = 9:15 a.m." },
            { id: "c", text: "1 hour 30 minutes = 90 minutes" },
            { id: "d", text: "2 minutes = 200 seconds" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "19-12=7 p.m., 09:15=9:15 a.m., 60+30=90 min; whereas 2 minutes = 2×60 = 120 seconds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A train ticket prints departure as 18:20 hours. What time is this on a 12-hour wall clock?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6:20 a.m." },
            { id: "b", text: "6:20 p.m." },
            { id: "c", text: "8:20 p.m." },
            { id: "d", text: "4:20 p.m." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Since 18 > 12, subtract 12: 18 - 12 = 6 -> 6:20 p.m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A science documentary begins at 11:40 a.m. and ends at 1:15 p.m. How long was the documentary?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 hour 15 minutes" },
            { id: "b", text: "1 hour 25 minutes" },
            { id: "c", text: "1 hour 35 minutes" },
            { id: "d", text: "2 hours 5 minutes" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "From 11:40 a.m. to 12:00 noon is 20 min; from 12:00 noon to 1:15 p.m. is 1 hr 15 min. Total = 1 hr 35 min.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A biscuit packet shows Mfg Date: 15/06/2025 and 'Best before 90 days'. Roughly which month does it expire?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "July 2025" },
            { id: "b", text: "August 2025" },
            { id: "c", text: "September 2025" },
            { id: "d", text: "December 2025" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "90 days is about 3 months. June (month 6) + 3 months = September 2025.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When adding 45 minutes and 30 minutes, the total is 1 hour 15 minutes (because 1 hour = 60 minutes, not 100).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 45 + 30 = 75 minutes = 60 minutes + 15 minutes = 1 hour 15 minutes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL leap years (years with 366 days and 29 days in February):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "2020" },
            { id: "b", text: "2024" },
            { id: "c", text: "2028" },
            { id: "d", text: "2025" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "2020, 2024, and 2028 divide evenly by 4, making them leap years; 2025 is not divisible by 4.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Transport Museum",
      description:
        "Ch. 13 — Division concepts: equal sharing, grouping, remainders, long division of 2- and 3-digit numbers, and checking answers.",
      htmlContent: `
        <h2>1. Learning Objectives & Museum Context</h2>
        <p>While visiting <strong>The Transport Museum</strong>, 144 students need to board shuttle vans, arrange seats in toy trains, and share entry passes equally! Chapter 13 builds mastery in <strong>division</strong>—including problems that divide evenly and problems that leave a <strong>remainder</strong>.</p>
        <ul>
          <li>Understand division terms: <strong>Dividend, Divisor, Quotient,</strong> and <strong>Remainder</strong>.</li>
          <li>Divide 2-digit and 3-digit numbers by a 1-digit number using grouping/long division.</li>
          <li>Check every division answer using: <span class="note-formula">Dividend = (Divisor &times; Quotient) + Remainder</span>.</li>
        </ul>

        <h2>2. Division Vocabulary & Rules Table</h2>
        <table>
          <thead>
            <tr>
              <th>Term</th>
              <th>Meaning in <span class="note-formula">29 &divide; 4 = 7 R 1</span></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Dividend</span></td>
              <td>The total being divided (<strong>29</strong>)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Divisor</span></td>
              <td>Number of groups or size of each group (<strong>4</strong>)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Quotient</span></td>
              <td>The answer / equal share (<strong>7</strong>)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Remainder</span></td>
              <td>What is left over (<strong>1</strong>) — MUST be smaller than the divisor!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Checking Your Division Answer</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Verification Formula</span>
          <p><span class="note-formula">Dividend = (Divisor &times; Quotient) + Remainder</span><br/>
          For <span class="note-formula">29 &divide; 4 = 7 R 1</span>: check <span class="note-formula">(4 &times; 7) + 1 = 28 + 1 = 29</span> &#10004;</p>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Long Division Without Remainder</span>
          <p><strong>Problem:</strong> Divide <span class="note-formula">96 &divide; 4</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Divide 9 tens by 4: <span class="note-formula">4 &times; 2 = 8</span> tens (quotient tens = <strong>2</strong>), remainder = 1 ten.</li>
            <li>Bring down 6 ones &rarr; 16 ones.</li>
            <li>Divide 16 by 4: <span class="note-formula">4 &times; 4 = 16</span> (quotient ones = <strong>4</strong>), remainder = 0.</li>
            <li>Answer = <strong>24</strong>. Check: <span class="note-formula">4 &times; 24 = 96</span>!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Smart Real-Life Remainder (Extra Bus!)</span>
          <p><strong>Problem:</strong> <strong>58 students</strong> are going to the Transport Museum. Each minibus holds <strong>8 students</strong>. How many minibuses are needed so <em>every</em> student gets a seat?</p>
          <p><strong>Solution:</strong> <span class="note-formula">58 &divide; 8 = 7</span> full buses (<span class="note-formula">7 &times; 8 = 56</span>) with <strong>2 students left over</strong>. Those 2 students cannot be left behind, so we need <span class="note-formula">7 + 1 = 8 minibuses</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Zero in the Middle of Quotient</span>
          <p><strong>Problem:</strong> Divide <span class="note-formula">412 &divide; 4</span>.</p>
          <p><strong>Solution:</strong> 4 &divide; 4 = <strong>1</strong>; bring down 1 (&lt; 4, so put <strong>0</strong> in tens place!); bring down 2 &rarr; 12 &divide; 4 = <strong>3</strong>. Quotient = <strong>103</strong>! (Check: <span class="note-formula">4 &times; 103 = 412</span>).</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Do Not Drop the '0' in 412 &divide; 4!</span>
          <p>Writing 13 instead of <strong>103</strong> is a classic mistake—check by multiplying: <span class="note-formula">4 &times; 13 = 52</span> (not 412!), whereas <span class="note-formula">4 &times; 103 = 412</span>!</p>
        </div>
      `,
      questions: [
        {
          text: "Divide 84 ÷ 7:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11" },
            { id: "b", text: "12" },
            { id: "c", text: "13" },
            { id: "d", text: "14" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "7 × 12 = 84, so 84 ÷ 7 = 12.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "50 children need to cross a river in boats that carry at most 6 children each. How many boats are needed so EVERYONE crosses?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8" },
            { id: "b", text: "9" },
            { id: "c", text: "7" },
            { id: "d", text: "10" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "50 ÷ 6 = 8 full boats (48 children) with 2 left over; 1 extra boat is needed for the last 2 -> 9 boats.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When dividing by 5, the remainder can never be 5 or larger.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The remainder must always be strictly smaller than the divisor (so for divisor 5, possible remainders are 0, 1, 2, 3, or 4).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct division facts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "306 ÷ 3 = 102" },
            { id: "b", text: "45 ÷ 6 = 7 with remainder 3" },
            { id: "c", text: "0 ÷ 9 = 0" },
            { id: "d", text: "96 ÷ 8 = 14" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "3×102=306, 6×7+3=45, and 0÷9=0; whereas 96÷8=12.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the division statement 29 ÷ 4 = 7 R 1, what are 29 and 4 called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "29 is the Dividend and 4 is the Divisor" },
            { id: "b", text: "29 is the Quotient and 4 is the Remainder" },
            { id: "c", text: "29 is the Divisor and 4 is the Dividend" },
            { id: "d", text: "29 is the Remainder and 4 is the Quotient" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In 29 ÷ 4 = 7 R 1, 29 is the Dividend (total), 4 is the Divisor, 7 is the Quotient, and 1 is the Remainder.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Divide 412 ÷ 4:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "13" },
            { id: "b", text: "103" },
            { id: "c", text: "130" },
            { id: "d", text: "104" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "4 ÷ 4 = 1; bring down 1 (< 4, so write 0 in tens place); bring down 2 -> 12 ÷ 4 = 3 -> 103. Check: 4 × 103 = 412.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "58 students are going to the Transport Museum. Each minibus holds 8 students. How many minibuses are needed so EVERY student gets a seat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7 minibuses" },
            { id: "b", text: "8 minibuses" },
            { id: "c", text: "6 minibuses" },
            { id: "d", text: "9 minibuses" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "58 ÷ 8 = 7 full buses (56 students) with 2 students left over, so 7 + 1 = 8 minibuses are needed.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "You can check any division answer using the formula: Dividend = (Divisor × Quotient) + Remainder.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! For example, in 29 ÷ 4 = 7 R 1, (4 × 7) + 1 = 28 + 1 = 29.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true division results:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "96 ÷ 4 = 24" },
            { id: "b", text: "29 ÷ 4 = 7 R 1" },
            { id: "c", text: "412 ÷ 4 = 103" },
            { id: "d", text: "412 ÷ 4 = 13" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "96÷4=24, 29÷4=7 R 1, and 412÷4=103; do not drop the 0 in the tens place of 103.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Data Handling",
      description:
        "Ch. 14 — Organizing raw information using tally marks (5-gates), scaled pictographs, bar graphs, and answering comparison questions.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Suppose your class votes for its favourite fruit or counts cars passing the school gate. A messy list of 40 answers is hard to read—but organizing that <strong>data</strong> into a <strong>Tally Table, Pictograph,</strong> or <strong>Bar Graph</strong> reveals answers at a single glance!</p>
        <ul>
          <li>Record counts quickly using <strong>5-bar tally marks</strong>.</li>
          <li>Read and interpret <strong>scaled pictographs</strong> and <strong>bar graphs</strong>.</li>
          <li>Find total counts, differences (<em>how many more</em>), and most/least popular choices.</li>
        </ul>

        <h2>2. Tally Marks & Graph Types Table</h2>
        <table>
          <thead>
            <tr>
              <th>Tool</th>
              <th>How It Represents Data</th>
              <th>Best Tip</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Tally Marks</span></td>
              <td>Four vertical strokes + one diagonal slash across = <strong>5</strong></td>
              <td>Count bundles of 5 first, then leftover single bars</td>
            </tr>
            <tr>
              <td><span class="note-formula">Pictograph</span></td>
              <td>Uses repeated icons with a key (e.g., 1 icon = 4 items)</td>
              <td>Multiply number of icons &times; key value</td>
            </tr>
            <tr>
              <td><span class="note-formula">Bar Graph</span></td>
              <td>Rectangular bars of equal width whose height shows frequency</td>
              <td>Read the number scale along the vertical axis carefully</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Half-Symbol in Pictographs</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">What Does Half an Icon Mean?</span>
          <p>If 1 full book symbol = <strong>10 books</strong>, then half a book symbol stands for <span class="note-formula">10 &divide; 2 = 5 books</span>!</p>
        </div>

        <h2>4. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Reading Tally Counts</span>
          <p><strong>Problem:</strong> In a class survey for favourite sports: Cricket has <strong>3 bundles of 5 + 2 strokes</strong>, Football has <strong>2 bundles of 5 + 4 strokes</strong>, and Badminton has <strong>2 bundles of 5</strong>. Find total students surveyed.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Cricket: <span class="note-formula">(3 &times; 5) + 2 = 17</span></li>
            <li>Football: <span class="note-formula">(2 &times; 5) + 4 = 14</span></li>
            <li>Badminton: <span class="note-formula">2 &times; 5 = 10</span></li>
            <li>Total surveyed = <span class="note-formula">17 + 14 + 10 = 41 students</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Scaled Pictograph</span>
          <p><strong>Problem:</strong> A library pictograph uses 1 &#128218; = <strong>6 books</strong>. If Science shows 4.5 symbols and Storybooks shows 6 symbols, how many more storybooks than science books are there?</p>
          <p><strong>Solution:</strong> Science = <span class="note-formula">(4 &times; 6) + 3 = 27</span>. Storybooks = <span class="note-formula">6 &times; 6 = 36</span>. Difference = <span class="note-formula">36 - 27 = 9 more storybooks</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Choosing the Right Bar Height</span>
          <p><strong>Problem:</strong> On a bar graph where 1 square up = 10 trees, how tall should the bar be for <strong>35 trees</strong>?</p>
          <p><strong>Solution:</strong> <span class="note-formula">35 &divide; 10 = 3.5 squares</span> (3 full squares + half a square).</p>
        </div>

        <h2>5. Common Mistake</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Do Not Count 1 Tally Bundle as 4!</span>
          <p>Remember: 4 upright lines + 1 diagonal cross-line together equal <strong>5</strong> (4 + 1 = 5), not 4!</p>
        </div>
      `,
      questions: [
        {
          text: "How many items does ONE crossed tally bundle (four vertical lines + one diagonal stroke across them) represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "5" },
            { id: "c", text: "6" },
            { id: "d", text: "10" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Standard tally marks group four vertical bars crossed by a fifth diagonal stroke to make counting by 5s effortless.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a pictograph, 1 apple picture represents 4 apples. How many apples do 5 full pictures and 1 half picture represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "20" },
            { id: "b", text: "22" },
            { id: "c", text: "24" },
            { id: "d", text: "11" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "5 full pictures = 5 × 4 = 20 apples; 1 half picture = 4 ÷ 2 = 2 apples; 20 + 2 = 22 apples.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a bar graph, all bars should have equal width and even spacing so comparisons stay fair and clear.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Bar graphs use uniform bar width so visual comparisons depend purely on bar height/length.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A survey shows: Mango = 18 votes, Banana = 12 votes, Apple = 15 votes, Guava = 9 votes. Select ALL true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Mango is the most popular fruit." },
            { id: "b", text: "Mango got twice as many votes as Guava." },
            { id: "c", text: "Total students who voted = 54." },
            { id: "d", text: "Banana got more votes than Apple." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "18 is highest; 18 = 2 × 9; 18+12+15+9 = 54. Banana (12) got fewer than Apple (15).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If 1 full book symbol in a pictograph stands for 10 books, how many books does HALF a book symbol represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 books" },
            { id: "b", text: "5 books" },
            { id: "c", text: "10 books" },
            { id: "d", text: "20 books" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Half of 10 books is 10 ÷ 2 = 5 books.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a class survey: Cricket has 3 tally bundles of 5 plus 2 strokes, Football has 2 bundles of 5 plus 4 strokes, and Badminton has 2 bundles of 5. How many students were surveyed in total?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "39 students" },
            { id: "b", text: "41 students" },
            { id: "c", text: "43 students" },
            { id: "d", text: "35 students" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Cricket = 15 + 2 = 17; Football = 10 + 4 = 14; Badminton = 10. Total = 17 + 14 + 10 = 41 students.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A library pictograph uses 1 book icon = 6 books. Science shows 4.5 icons and Storybooks shows 6 icons. How many MORE storybooks than science books are there?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6" },
            { id: "b", text: "9" },
            { id: "c", text: "12" },
            { id: "d", text: "15" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Science = (4 × 6) + 3 = 27 books. Storybooks = 6 × 6 = 36 books. Difference = 36 - 27 = 9 more storybooks.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "On a bar graph where 1 square up = 10 trees, a bar for 35 trees should be 3.5 squares tall (3 full squares + half a square).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True! 35 ÷ 10 = 3.5 squares high.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Tally Marks, Pictographs, and Bar Graphs:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Four upright lines crossed by one diagonal stroke represent 5 items" },
            { id: "b", text: "In a scaled pictograph, multiply the number of icons by the key value" },
            { id: "c", text: "Reading the vertical number scale carefully tells you the frequency on a bar graph" },
            { id: "d", text: "One crossed tally bundle represents 4 items" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation: "A crossed tally bundle equals 5 (4 + 1 = 5), pictographs multiply icons by the key, and bar graphs use the vertical scale.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
