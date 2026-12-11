import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS6_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "Ganita Prakash (NCERT Class 6) — Number patterns, geometry, number puzzles, data charts, prime factorisation, perimeter & area, fractions, compass constructions, symmetry, and integers across 10 chapters.",
  books: [
    {
      title: "Class 6 Ganita Prakash — Complete Formula & Concept Handbook",
      author: "EduPulse Mathematics Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering sequences, angles, Kaprekar/palindrome puzzles, pictographs & bar graphs, primes/HCF/LCM, mensuration, fractions, compass constructions, symmetry, and integers across Chapters 1 to 10.",
      fileName: "class6-ganita-prakash-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Patterns, Lines, Numbers, Data & Primes (Ch. 1 - 5)",
          lines: [
            "1. Patterns in Mathematics: Counting (1,2,3...), Even (2n), Odd (2n-1), Square (n^2), Triangular (n(n+1)/2), Virahanka/Fibonacci, Powers of 2.",
            "2. Lines and Angles: Point, Line, Ray, Line Segment; Acute (<90), Right (90), Obtuse (90..180), Straight (180), Reflex (180..360).",
            "3. Number Play: Palindromes, supercells, Kaprekar constant 6174 (4-digit), Collatz/hailstone sequences, digit sums.",
            "4. Data Handling and Presentation: Tally marks, Pictographs (key/scale), Bar graphs (uniform bar width & gap, y-axis scale).",
            "5. Prime Time: Divisibility rules (2,3,4,5,6,8,9,10,11), Sieve of Eratosthenes, Prime Factorisation, HCF & LCM.",
          ],
        },
        {
          heading: "Part II: Mensuration, Fractions, Constructions, Symmetry & Integers (Ch. 6 - 10)",
          lines: [
            "6. Perimeter and Area: Rectangle P = 2(L+B), A = L x B; Square P = 4S, A = S^2; Triangle perimeter = a + b + c.",
            "7. Fractions: Proper, Improper, Mixed; Brahmagupta's equivalent fractions; comparing & adding/subtracting unlike fractions via LCM.",
            "8. Playing with Constructions: Ruler & Compass drawings—circles (radius/diameter), squares, rectangles, diagonals, and perpendicular arcs.",
            "9. Symmetry: Line of symmetry (mirror fold) and rotational symmetry (angle of rotation = 360/n).",
            "10. The Other Side of Zero (Integers): Positive/negative numbers on vertical/horizontal number line; additive inverse (+a and -a); integer addition/subtraction.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 6 Mathematics — Ganita Prakash Term I Exam (Ch. 1 to 5)",
      description:
        "Comprehensive Term I Maths exam covering Patterns, Lines & Angles, Number Play, Data Handling, and Prime Time.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Patterns in Mathematics",
        "Lines and Angles",
        "Number Play",
        "Data Handling and Presentation",
        "Prime Time",
      ],
    },
    {
      title: "Class 6 Mathematics — Ganita Prakash Term II Exam (Ch. 6 to 10)",
      description:
        "Comprehensive Term II Maths exam covering Perimeter & Area, Fractions, Constructions, Symmetry, and Integers.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Perimeter and Area",
        "Fractions",
        "Playing with Constructions",
        "Symmetry",
        "The Other Side of Zero (Integers)",
      ],
    },
  ],
  chapters: [
    {
      title: "Patterns in Mathematics",
      description:
        "Number sequences (triangular, square, cube, Virahanka/Fibonacci, powers of 2) and visual shape relationships.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Mathematics is the science of <strong>patterns</strong>! From petals on a sunflower to stacks of cannonballs and Koch snowflakes, recognizing how numbers and shapes grow helps us predict the future without counting every single item one by one.</p>

        <h2>2. Famous Number Sequences in Ganita Prakash</h2>
        <table>
          <thead>
            <tr>
              <th>Sequence Name</th>
              <th>First 6 Terms</th>
              <th>Rule / Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Odd Numbers</td>
              <td><span class="note-formula">1, 3, 5, 7, 9, 11</span></td>
              <td>Add 2 each time (<span class="note-formula">2n - 1</span>)</td>
            </tr>
            <tr>
              <td>Square Numbers</td>
              <td><span class="note-formula">1, 4, 9, 16, 25, 36</span></td>
              <td><span class="note-formula">n<sup>2</sup></span>; sum of first <em>n</em> odd numbers!</td>
            </tr>
            <tr>
              <td>Triangular Numbers</td>
              <td><span class="note-formula">1, 3, 6, 10, 15, 21</span></td>
              <td><span class="note-formula">1 + 2 + ... + n = n(n+1)/2</span></td>
            </tr>
            <tr>
              <td>Virahanka (Fibonacci)</td>
              <td><span class="note-formula">1, 2, 3, 5, 8, 13</span></td>
              <td>Each term = sum of previous two terms!</td>
            </tr>
            <tr>
              <td>Powers of 2</td>
              <td><span class="note-formula">1, 2, 4, 8, 16, 32</span></td>
              <td>Double each previous term (<span class="note-formula">2<sup>n</sup></span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Adding Consecutive Odd Numbers</span>
          <p><strong>Problem:</strong> Without adding one by one, find <span class="note-formula">1 + 3 + 5 + 7 + 9 + 11 + 13</span>.</p>
          <p><strong>Solution:</strong> Count how many odd numbers are here: there are <strong>7</strong> odd numbers. The sum of the first <em>n</em> odd numbers equals <span class="note-formula">n<sup>2</sup> = 7<sup>2</sup> = 49</span>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Sum of Two Consecutive Triangular Numbers</span>
          <p><strong>Problem:</strong> Add the 4th and 5th triangular numbers (<span class="note-formula">10 + 15</span>). What pattern do you notice?</p>
          <p><strong>Solution:</strong> <span class="note-formula">10 + 15 = 25 = 5<sup>2</sup></span>! Adding any two consecutive triangular numbers always gives a <strong>square number</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Up-and-Down Pyramid Sum</span>
          <p><strong>Problem:</strong> Evaluate <span class="note-formula">1 + 2 + 3 + 4 + 5 + 4 + 3 + 2 + 1</span>.</p>
          <p><strong>Solution:</strong> The peak number is <strong>5</strong>. A symmetric mountain sum <span class="note-formula">1 + 2 + ... + k + ... + 1</span> always equals <span class="note-formula">k<sup>2</sup> = 5<sup>2</sup> = 25</span>!</p>
        </div>

        <h2>4. Common Mistakes & Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Virahanka Numbers Predate Fibonacci!</span>
          <p>Indian scholar <strong>Virahanka</strong> described the rhythm sequence <span class="note-formula">1, 2, 3, 5, 8, 13, 21...</span> in Sanskrit poetry metres centuries before Fibonacci in Europe.</p>
        </div>
      `,
      questions: [
        {
          text: "What is the sum of the first 8 odd numbers (1 + 3 + 5 + 7 + 9 + 11 + 13 + 15)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "56" },
            { id: "b", text: "64" },
            { id: "c", text: "72" },
            { id: "d", text: "81" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "The sum of the first n odd numbers equals n^2. Here n = 8, so 8^2 = 64.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Adding any two consecutive triangular numbers always produces a square number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "For example: 1+3=4 (2^2), 3+6=9 (3^2), 6+10=16 (4^2), 10+15=25 (5^2).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the next term in the Virahanka sequence: 1, 2, 3, 5, 8, 13, 21, ___",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "29" },
            { id: "b", text: "32" },
            { id: "c", text: "34" },
            { id: "d", text: "42" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Each term is the sum of the previous two: 13 + 21 = 34.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that are true about number patterns:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The 5th triangular number is 15." },
            { id: "b", text: "1 + 2 + 3 + 4 + 3 + 2 + 1 = 16." },
            { id: "c", text: "36 is both a square number and a triangular number." },
            { id: "d", text: "Powers of 2 increase by adding 2 each time." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "T5 = 1+2+3+4+5 = 15; peak 4^2 = 16; 36 = 6^2 = T8 (1+2+...+8). Powers of 2 multiply by 2 each step, not add 2.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Lines and Angles",
      description:
        "Points, lines, rays, line segments, types of angles (acute, right, obtuse, straight, reflex), and protractor measurement.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Geometry starts with a single dot—a <strong>Point</strong>—and builds up into straight paths, rays of light, corners, and polygons. Chapter 2 clarifies the exact geometric distinctions between a <strong>Line, Line Segment, and Ray</strong>, and teaches accurate angle classification and measurement with a protractor.</p>

        <h2>2. Basic Geometric Figures & Angle Types</h2>
        <table>
          <thead>
            <tr>
              <th>Figure</th>
              <th>Endpoints</th>
              <th>Length</th>
              <th>Notation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Point</td>
              <td>0 dimensions (exact position)</td>
              <td>No length/width</td>
              <td>Point A</td>
            </tr>
            <tr>
              <td>Line Segment</td>
              <td>2 fixed endpoints</td>
              <td>Finite, measurable</td>
              <td><span class="note-formula">AB</span> (bar on top)</td>
            </tr>
            <tr>
              <td>Ray</td>
              <td>1 starting endpoint; extends endlessly one way</td>
              <td>Infinite</td>
              <td><span class="note-formula">AB&rarr;</span> (arrow from A through B)</td>
            </tr>
            <tr>
              <td>Line</td>
              <td>0 endpoints; extends endlessly both ways</td>
              <td>Infinite</td>
              <td><span class="note-formula">&harr;AB</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Complete Angle Classification</span>
          <ul>
            <li><strong>Acute:</strong> <span class="note-formula">0&deg; &lt; &theta; &lt; 90&deg;</span> | <strong>Right:</strong> <span class="note-formula">90&deg;</span></li>
            <li><strong>Obtuse:</strong> <span class="note-formula">90&deg; &lt; &theta; &lt; 180&deg;</span> | <strong>Straight:</strong> <span class="note-formula">180&deg;</span></li>
            <li><strong>Reflex:</strong> <span class="note-formula">180&deg; &lt; &theta; &lt; 360&deg;</span> | <strong>Complete:</strong> <span class="note-formula">360&deg;</span></li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Naming an Angle</span>
          <p><strong>Problem:</strong> Rays <span class="note-formula">BA&rarr;</span> and <span class="note-formula">BC&rarr;</span> meet at point B. Write the two valid 3-letter names for this angle.</p>
          <p><strong>Solution:</strong> The vertex (<strong>B</strong>) MUST always go in the middle &rarr; <span class="note-formula">&ang;ABC</span> or <span class="note-formula">&ang;CBA</span> (never &ang;BAC!).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Finding a Reflex Angle</span>
          <p><strong>Problem:</strong> The interior angle between two rays is <span class="note-formula">110&deg;</span>. Find the corresponding reflex angle outside.</p>
          <p><strong>Solution:</strong> A full circle around the vertex is <span class="note-formula">360&deg;</span> &rarr; Reflex angle = <span class="note-formula">360&deg; - 110&deg; = 250&deg;</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Reading Inner vs Outer Scale on a Protractor</span>
          <p><strong>Rule:</strong> Place the protractor centre on the vertex. Read from the scale whose <strong>0&deg;</strong> mark lies directly on the baseline ray!</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Ray Naming Order Matters!</span>
          <p>Ray <span class="note-formula">AB&rarr;</span> (starts at A, goes through B) is <strong>different</strong> from ray <span class="note-formula">BA&rarr;</span> (starts at B, goes through A)!</p>
        </div>
      `,
      questions: [
        {
          text: "Which geometric figure has exactly ONE starting endpoint and extends endlessly in one direction?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Line segment" },
            { id: "b", text: "Ray" },
            { id: "c", text: "Line" },
            { id: "d", text: "Point" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A ray begins at a fixed endpoint and extends infinitely in one direction (like a sunbeam from a torch).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An angle measuring 215° is classified as an obtuse angle.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Obtuse angles lie between 90° and 180°. Angles strictly between 180° and 360° (like 215°) are reflex angles.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In ∠PQR, which letter represents the vertex of the angle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "P" },
            { id: "b", text: "Q" },
            { id: "c", text: "R" },
            { id: "d", text: "Both P and R" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "In 3-letter angle notation, the vertex is always written in the middle position (Q).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that are true about lines and angles:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A line segment has a fixed, measurable length." },
            { id: "b", text: "180° is called a straight angle." },
            { id: "c", text: "Infinitely many lines can pass through one given point." },
            { id: "d", text: "Ray AB and Ray BA are always the exact same ray." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Line segments have fixed length, 180° is a straight angle, and infinitely many lines pass through a single point. Ray AB starts at A while Ray BA starts at B, so they are different.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Number Play",
      description:
        "Number puzzles, supercells, palindromic numbers, Kaprekar's magic constant 6174, Collatz sequences, and digit-sum tricks.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p><strong>"Number Play"</strong> turns arithmetic into thrilling detective work! Discover <strong>palindromes</strong>, <strong>supercells</strong> (numbers larger than all their neighbours), <strong>Kaprekar's Constant (6174)</strong> discovered by Indian mathematician D. R. Kaprekar, and the mysterious <strong>Collatz Conjecture</strong>.</p>

        <h2>2. Amazing Number Ideas</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Rule / Definition</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Palindrome</strong></td>
              <td>Reads the same forwards and backwards</td>
              <td><span class="note-formula">121, 4884, 73037</span></td>
            </tr>
            <tr>
              <td><strong>Supercell</strong></td>
              <td>Cell in a grid strictly larger than every adjacent cell</td>
              <td>In <span class="note-formula">[45, 72, 61]</span>, <strong>72</strong> is a supercell</td>
            </tr>
            <tr>
              <td><strong>Kaprekar's 6174</strong></td>
              <td>Arrange 4 non-identical digits largest-minus-smallest repeatedly</td>
              <td>Always reaches <span class="note-formula">6174</span> in &le; 7 steps!</td>
            </tr>
            <tr>
              <td><strong>Collatz Rule</strong></td>
              <td>If even &rarr; divide by 2; if odd &rarr; multiply by 3 and add 1</td>
              <td><span class="note-formula">6 &rarr; 3 &rarr; 10 &rarr; 5 &rarr; 16 &rarr; 8 &rarr; 4 &rarr; 2 &rarr; 1</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Kaprekar's Magic Number 6174</span>
          <p><strong>Problem:</strong> Start with <span class="note-formula">3524</span> and apply Kaprekar's routine until it stops changing.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Step 1: Largest = <span class="note-formula">5432</span>, Smallest = <span class="note-formula">2345</span> &rarr; <span class="note-formula">5432 - 2345 = 3087</span>.</li>
            <li>Step 2: <span class="note-formula">8730 - 0378 = 8352</span>.</li>
            <li>Step 3: <span class="note-formula">8532 - 2358 = 6174</span>!</li>
            <li>Check: <span class="note-formula">7641 - 1467 = 6174</span> (loops forever at <strong>6174</strong>!).</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Generating a Palindrome</span>
          <p><strong>Problem:</strong> Start with <span class="note-formula">48</span>. Reverse its digits and add until you get a palindrome.</p>
          <p><strong>Solution:</strong> <span class="note-formula">48 + 84 = 132</span> (not palindrome) &rarr; <span class="note-formula">132 + 231 = 363</span> (Palindrome!).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Supercells in a Row</span>
          <p><strong>Problem:</strong> Find all supercells in the row: <span class="note-formula">[250, 410, 390, 520, 520, 610]</span>.</p>
          <p><strong>Solution:</strong> <strong>410</strong> (&gt;250 and &gt;390) and <strong>610</strong> (&gt;520). Note: 520 is NOT a supercell because its neighbour is equal (520), not strictly smaller!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Kaprekar Condition</span>
          <p>Kaprekar's 6174 rule works for any 4-digit number where <strong>not all four digits are the same</strong> (numbers like 1111 give 0000).</p>
        </div>
      `,
      questions: [
        {
          text: "Which 4-digit number is known as Kaprekar's Constant?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1729" },
            { id: "b", text: "6174" },
            { id: "c", text: "4950" },
            { id: "d", text: "1001" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Indian mathematician D. R. Kaprekar discovered that repeating largest-minus-smallest on 4 distinct-digit numbers always reaches 6174.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The number 34543 is a palindromic number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "34543 reads identically from left to right and from right to left.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the Collatz rule (even -> n/2, odd -> 3n+1), what comes right after 7?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "14" },
            { id: "b", text: "22" },
            { id: "c", text: "11" },
            { id: "d", text: "21" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Since 7 is odd, multiply by 3 and add 1: 3 x 7 + 1 = 22.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL palindromic numbers:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "909" },
            { id: "b", text: "1221" },
            { id: "c", text: "565" },
            { id: "d", text: "1231" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "909, 1221, and 565 read the same forward and backward; 1231 reversed is 1321.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Data Handling and Presentation",
      description:
        "Collecting data, frequency tables with tally marks, pictographs, and drawing/interpreting bar graphs with proper scales.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Raw lists of survey responses are hard to read until we organize them! Chapter 4 covers organizing raw observations into <strong>frequency tables</strong>, displaying them in <strong>pictographs</strong> and <strong>bar graphs</strong>, and choosing clean scales.</p>

        <h2>2. Rules for Accurate Bar Graphs</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Bar Graph Checklist</span>
          <ul>
            <li>Every bar must have the <strong>same width</strong>.</li>
            <li>Spacing (gaps) between bars must be <strong>equal</strong>.</li>
            <li>Start the numerical axis at <strong>0</strong> and pick a clear uniform scale (e.g., <span class="note-formula">1 unit = 5</span> or <span class="note-formula">10 students</span>).</li>
            <li>Label both axes and add a descriptive title!</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Frequency Table & Mode</span>
          <p><strong>Problem:</strong> Shoe sizes of 12 students: <span class="note-formula">5, 6, 5, 7, 6, 6, 5, 8, 6, 7, 6, 5</span>. Make a frequency summary and find the most common shoe size.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Size 5: <strong>4 students</strong> | Size 6: <strong>5 students</strong> | Size 7: <strong>2 students</strong> | Size 8: <strong>1 student</strong>.</li>
            <li>Check total: <span class="note-formula">4 + 5 + 2 + 1 = 12</span>. Most common size (Mode) = <strong>Size 6</strong>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Bar Height from Scale</span>
          <p><strong>Problem:</strong> On a bar graph, the y-axis scale is <span class="note-formula">1 cm = 15 trees</span>. How tall should the bar be for <span class="note-formula">60 trees</span>?</p>
          <p><strong>Solution:</strong> <span class="note-formula">60 &divide; 15 = 4 cm</span> tall.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Choosing Pictograph vs Bar Graph</span>
          <p>When data has numbers like 37, 42, and 59, a <strong>bar graph</strong> is much easier and more accurate to draw than slicing icons into 37/10ths in a pictograph!</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch the Axis Scale!</span>
          <p>Never make bar widths uneven or skip axis intervals unevenly (like 0, 10, 15, 30)—every grid step must add the exact same amount!</p>
        </div>
      `,
      questions: [
        {
          text: "On a bar graph with scale '1 unit length = 20 bicycles', how many units tall is a bar representing 110 bicycles?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5 units" },
            { id: "b", text: "5.5 units" },
            { id: "c", text: "6 units" },
            { id: "d", text: "11 units" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "110 / 20 = 5.5 units.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a bar graph, bars should all have equal widths and equal spacing between them.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Uniform bar width and equal spacing prevent misleading visual comparisons.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which tool is most useful when quickly counting items in groups of five during a live survey?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tally marks" },
            { id: "b", text: "Protractor" },
            { id: "c", text: "Compass" },
            { id: "d", text: "Set square" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Tally marks let you record observations quickly in bundles of 5.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL essential elements of a well-drawn bar graph:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A clear title describing what the data shows" },
            { id: "b", text: "Uniform scale starting at 0 on the numerical axis" },
            { id: "c", text: "Labels on both horizontal and vertical axes" },
            { id: "d", text: "Different random widths for each bar" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Title, uniform zero-based scale, and labelled axes are required; bar widths must be uniform, not random.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Prime Time",
      description:
        "Prime & composite numbers, Sieve of Eratosthenes, co-primes, divisibility rules, prime factorisation, HCF, and LCM.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Just as every molecule is built from atoms, every whole number greater than 1 is built from <strong>Prime Numbers</strong>! <strong>"Prime Time"</strong> explores factors, primes, divisibility shortcuts, co-prime pairs, and Prime Factorisation.</p>

        <h2>2. Primes, Co-Primes & Divisibility Rules</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Special Number Facts</span>
          <ul>
            <li><strong>Prime Number:</strong> Has <strong>exactly 2 distinct factors</strong> (1 and itself), e.g., <span class="note-formula">2, 3, 5, 7, 11, 13, 17, 19, 23...</span></li>
            <li><strong>1 is NEITHER prime nor composite!</strong> (It has only 1 factor.)</li>
            <li><strong>2</strong> is the <strong>smallest prime</strong> and the <strong>only even prime</strong>!</li>
            <li><strong>Co-prime numbers:</strong> Two numbers whose only common factor is <strong>1</strong> (e.g., 8 and 15—even though neither is prime!).</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Divisor</th>
              <th>Divisibility Test</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2</td>
              <td>Last digit is even (0, 2, 4, 6, 8)</td>
              <td>348 (yes), 347 (no)</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Sum of all digits is divisible by 3</td>
              <td>258 &rarr; 2+5+8=15 (yes)</td>
            </tr>
            <tr>
              <td>4</td>
              <td>Last 2 digits form a number divisible by 4</td>
              <td>1,324 &rarr; 24 &divide; 4 = 6 (yes)</td>
            </tr>
            <tr>
              <td>5</td>
              <td>Last digit is 0 or 5</td>
              <td>735 (yes)</td>
            </tr>
            <tr>
              <td>9</td>
              <td>Sum of all digits is divisible by 9</td>
              <td>729 &rarr; 7+2+9=18 (yes)</td>
            </tr>
            <tr>
              <td>10</td>
              <td>Last digit is 0</td>
              <td>540 (yes)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Prime Factorisation (Factor Tree)</span>
          <p><strong>Problem:</strong> Express <span class="note-formula">120</span> as a product of prime factors.</p>
          <p><strong>Solution:</strong></p>
          <p><span class="note-formula">120 = 12 &times; 10 = (4 &times; 3) &times; (2 &times; 5) = (2 &times; 2 &times; 3) &times; (2 &times; 5) = 2 &times; 2 &times; 2 &times; 3 &times; 5</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Finding HCF & LCM using Prime Factors</span>
          <p><strong>Problem:</strong> Find HCF and LCM of <span class="note-formula">24</span> and <span class="note-formula">36</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">24 = 2 &times; 2 &times; 2 &times; 3</span>; <span class="note-formula">36 = 2 &times; 2 &times; 3 &times; 3</span>.</p>
          <ul>
            <li><strong>HCF (shared factors):</strong> <span class="note-formula">2 &times; 2 &times; 3 = 12</span>.</li>
            <li><strong>LCM (take highest count of each prime):</strong> <span class="note-formula">2 &times; 2 &times; 2 &times; 3 &times; 3 = 72</span>.</li>
            <li><strong>Check:</strong> <span class="note-formula">HCF &times; LCM = 12 &times; 72 = 864 = 24 &times; 36</span>!</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Missing Digit for Divisibility by 9</span>
          <p><strong>Problem:</strong> Find digit <span class="note-formula">x</span> so that <span class="note-formula">4x71</span> is divisible by 9.</p>
          <p><strong>Solution:</strong> Sum of digits = <span class="note-formula">4 + x + 7 + 1 = 12 + x</span>. Next multiple of 9 after 12 is <strong>18</strong> &rarr; <span class="note-formula">x = 18 - 12 = 6</span> (<span class="note-formula">4671</span>).</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Is 1 Prime? No!</span>
          <p><strong>1 is NOT prime</strong> because a prime number must have <em>exactly two</em> distinct factors. The first prime is <strong>2</strong>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Prime Time — Primes under 100 & Divisibility Sheet",
          description: "All 25 primes up to 100 and divisibility shortcuts.",
          htmlContent: `
            <h2>25 Primes Under 100</h2>
            <p><span class="note-formula">2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97</span></p>
            <p><strong>Golden Identity:</strong> <span class="note-formula">HCF(a, b) &times; LCM(a, b) = a &times; b</span></p>
          `,
        },
      ],
      questions: [
        {
          text: "Which is the smallest prime number, and also the ONLY even prime number?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "2" },
            { id: "c", text: "3" },
            { id: "d", text: "4" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "2 has exactly two factors (1 and 2) and is even. 1 has only one factor so it is neither prime nor composite.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two numbers are called co-prime if both of them must individually be prime numbers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Co-prime numbers simply have HCF = 1. For example, 8 and 15 are composite yet co-prime because their only common factor is 1.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the prime factorisation of 84?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 x 2 x 21" },
            { id: "b", text: "2 x 2 x 3 x 7" },
            { id: "c", text: "4 x 3 x 7" },
            { id: "d", text: "2 x 3 x 7" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "84 = 4 x 21 = 2 x 2 x 3 x 7, where every factor is prime.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL numbers that are divisible by BOTH 3 and 5 (hence divisible by 15):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "45" },
            { id: "b", text: "105" },
            { id: "c", text: "85" },
            { id: "d", text: "300" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "45 (4+5=9, ends in 5), 105 (1+0+5=6, ends in 5), and 300 (3+0+0=3, ends in 0) are divisible by both 3 and 5. 85 has digit sum 13, not divisible by 3.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Perimeter and Area",
      description:
        "Perimeters of regular polygons, areas of rectangles, squares, triangles on grids, and composite L-shaped figures.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Whether fencing a rectangular playground, tiling a kitchen floor, or estimating the area of an irregular leaf on graph paper, <strong>"Perimeter and Area"</strong> extends your mensuration skills to composite shapes, regular polygons, and triangular halves of rectangles!</p>

        <h2>2. Formula Summary Table</h2>
        <table>
          <thead>
            <tr>
              <th>Shape</th>
              <th>Perimeter</th>
              <th>Area</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rectangle (L, B)</td>
              <td><span class="note-formula">2 &times; (L + B)</span></td>
              <td><span class="note-formula">L &times; B</span></td>
            </tr>
            <tr>
              <td>Square (side s)</td>
              <td><span class="note-formula">4 &times; s</span></td>
              <td><span class="note-formula">s &times; s</span></td>
            </tr>
            <tr>
              <td>Regular Polygon (<em>n</em> equal sides of length <em>s</em>)</td>
              <td><span class="note-formula">n &times; s</span></td>
              <td>Depends on shape</td>
            </tr>
            <tr>
              <td>Right / Grid Triangle inside Rectangle</td>
              <td>Sum of 3 sides</td>
              <td><span class="note-formula">(1/2) &times; Base &times; Height</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Fencing Multiple Rounds & Cost</span>
          <p><strong>Problem:</strong> A rectangular park is <span class="note-formula">60 m</span> long and <span class="note-formula">40 m</span> wide. Find the cost of putting <strong>3 rounds</strong> of wire fencing around it at <span class="note-formula">&#8377;25 per metre</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>1 round (Perimeter) = <span class="note-formula">2 &times; (60 + 40) = 200 m</span>.</li>
            <li>3 rounds of wire = <span class="note-formula">3 &times; 200 = 600 m</span>.</li>
            <li>Total cost = <span class="note-formula">600 &times; 25 = &#8377;15,000</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Tiling a Hall Floor</span>
          <p><strong>Problem:</strong> How many square tiles of side <span class="note-formula">20 cm</span> are needed to pave a floor <span class="note-formula">4 m</span> long and <span class="note-formula">3 m</span> wide?</p>
          <p><strong>Solution:</strong> Convert metres to cm first! <span class="note-formula">L = 400 cm</span>, <span class="note-formula">B = 300 cm</span>. Floor area = <span class="note-formula">400 &times; 300 = 1,20,000 sq. cm</span>. One tile area = <span class="note-formula">20 &times; 20 = 400 sq. cm</span>. Number of tiles = <span class="note-formula">1,20,000 &divide; 400 = 300 tiles</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Composite L-Shape Area</span>
          <p><strong>Problem:</strong> Split an L-shaped terrace into a <span class="note-formula">10 m &times; 4 m</span> rectangle and a <span class="note-formula">6 m &times; 3 m</span> rectangle. Find total area.</p>
          <p><strong>Solution:</strong> <span class="note-formula">(10 &times; 4) + (6 &times; 3) = 40 + 18 = 58 sq. m</span>.</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Match Units Before Multiplying!</span>
          <p>Never multiply metres by centimetres directly! Always convert both dimensions to the <strong>same unit</strong> first.</p>
        </div>
      `,
      questions: [
        {
          text: "A regular pentagon (5 equal sides) has a perimeter of 65 cm. What is the length of one side?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11 cm" },
            { id: "b", text: "13 cm" },
            { id: "c", text: "15 cm" },
            { id: "d", text: "325 cm" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Side = Perimeter / 5 = 65 / 5 = 13 cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If the side of a square is doubled, its area also doubles.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "If side s becomes 2s, new area = (2s)^2 = 4s^2, so the area becomes 4 times (quadruples), while perimeter doubles!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A rectangular room is 5 m by 4 m. How many 50 cm x 50 cm square tiles will cover its floor?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "40" },
            { id: "b", text: "80" },
            { id: "c", text: "100" },
            { id: "d", text: "200" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Room = 500 cm x 400 cm = 200,000 sq. cm. Tile = 50 x 50 = 2,500 sq. cm. Tiles = 200,000 / 2,500 = 80.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Select ALL true statements for a rectangle of length 9 cm and breadth 4 cm:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Its area is 36 sq. cm." },
            { id: "b", text: "Its perimeter is 26 cm." },
            { id: "c", text: "A square of side 6 cm has the same area." },
            { id: "d", text: "A square of side 6 cm has the same perimeter." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Area = 9x4 = 36 sq. cm (same as 6x6 square); Perimeter = 2(9+4) = 26 cm (whereas 6x6 square perimeter is 24 cm).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Fractions",
      description:
        "Fractional units on the number line, equivalent & simplest form, mixed-improper conversions, and Brahmagupta's method for adding/subtracting unlike fractions.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Building on Class 5, Chapter 7 of <em>Ganita Prakash</em> explores fractions on the number line, <strong>mixed and improper fractions</strong>, reducing fractions to <strong>lowest (simplest) form</strong>, and <strong>adding/subtracting unlike fractions</strong> using common denominators (as taught by ancient Indian mathematician <strong>Brahmagupta</strong>).</p>

        <h2>2. Fraction Conversions & Rules</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Adding Unlike Fractions (Brahmagupta's Method)</span>
          <p>Convert both fractions to <strong>equivalent fractions with a common denominator</strong> (ideally the LCM of the denominators), then add or subtract numerators:</p>
          <p><span class="note-formula">a/b + c/d = (a&middot;d + c&middot;b) / (b&middot;d)</span> or using <span class="note-formula">LCM(b, d)</span>.</p>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Improper &harr; Mixed Fraction</span>
          <p><strong>Problem:</strong> Convert <span class="note-formula">19/4</span> to a mixed fraction, and convert <span class="note-formula">3 2/5</span> to an improper fraction.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">19 &divide; 4 = 4</span> remainder <span class="note-formula">3</span> &rarr; <span class="note-formula">4 3/4</span>.</li>
            <li><span class="note-formula">3 2/5 = (3 &times; 5 + 2) / 5 = 17/5</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Adding Unlike Fractions</span>
          <p><strong>Problem:</strong> Evaluate <span class="note-formula">2/3 + 3/4</span>.</p>
          <p><strong>Solution:</strong> LCM of 3 and 4 is <span class="note-formula">12</span>. Convert: <span class="note-formula">2/3 = 8/12</span> and <span class="note-formula">3/4 = 9/12</span>. Sum = <span class="note-formula">8/12 + 9/12 = 17/12 = 1 5/12</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Simplest Form using HCF</span>
          <p><strong>Problem:</strong> Reduce <span class="note-formula">36/48</span> to lowest terms.</p>
          <p><strong>Solution:</strong> HCF(36, 48) = 12. Divide numerator & denominator by 12 &rarr; <span class="note-formula">(36&divide;12)/(48&divide;12) = 3/4</span>.</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Cross-Check Mixed Numbers</span>
          <p>Never multiply only the whole part by the fraction denominator! Always compute <span class="note-formula">(Whole &times; Denominator) + Numerator</span> over the Denominator.</p>
        </div>
      `,
      questions: [
        {
          text: "What is 2/5 + 1/3?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3/8" },
            { id: "b", text: "11/15" },
            { id: "c", text: "3/15" },
            { id: "d", text: "7/15" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Common denominator = 15: 2/5 = 6/15 and 1/3 = 5/15; 6/15 + 5/15 = 11/15.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The fraction 24/36 in its simplest (lowest) form is 2/3.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Dividing both 24 and 36 by their HCF (12) gives 2/3.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Express 23/6 as a mixed fraction:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 5/6" },
            { id: "b", text: "4 1/6" },
            { id: "c", text: "3 1/6" },
            { id: "d", text: "2 5/6" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "23 / 6 = 3 with remainder 5, so 23/6 = 3 5/6.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL fractions that are greater than 1/2:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "5/8" },
            { id: "b", text: "4/7" },
            { id: "c", text: "3/10" },
            { id: "d", text: "7/12" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Half of 8 is 4 (5>4); half of 7 is 3.5 (4>3.5); half of 12 is 6 (7>6). Half of 10 is 5, so 3/10 < 1/2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Playing with Constructions",
      description:
        "Drawing circles, artworks, squares, rectangles, diagonals, and perpendicular/equidistant arcs accurately using ruler and compass.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Before computers existed, architects drew mandalas, arches, and floor plans using just a <strong>straightedge (ruler)</strong> and a <strong>compass</strong>! Chapter 8 builds precision hand-skill in constructing circles, rectangles, squares, and compass-based points equidistant from two endpoints.</p>

        <h2>2. Compass & Construction Principles</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why a Compass Is So Powerful</span>
          <p>Every point on a circle drawn with centre <span class="note-formula">O</span> and compass opening <span class="note-formula">r</span> is at the <strong>exact same distance <em>r</em></strong> from <span class="note-formula">O</span>! And <span class="note-formula">Diameter = 2 &times; Radius</span>.</p>
        </div>

        <h2>3. Step-by-Step Solved Constructions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Construction 1 — Finding a Point Equidistant from A and B</span>
          <p><strong>Problem:</strong> Given segment <span class="note-formula">AB = 6 cm</span>, construct a point <span class="note-formula">P</span> such that <span class="note-formula">PA = PB = 5 cm</span>.</p>
          <p><strong>Steps:</strong></p>
          <ol>
            <li>Draw segment <span class="note-formula">AB = 6 cm</span> with a ruler.</li>
            <li>Open the compass to <span class="note-formula">5 cm</span>. With centre A, draw an arc above AB.</li>
            <li>Keep the same <span class="note-formula">5 cm</span> opening. With centre B, draw an arc cutting the first arc at <span class="note-formula">P</span>.</li>
            <li>Verify: <span class="note-formula">PA = PB = 5 cm</span> (forming an isosceles triangle PAB!).</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Construction 2 — Rotating/Checking a Square vs Rectangle</span>
          <p><strong>Key Property:</strong> In both a square and a rectangle, all four corner angles equal <span class="note-formula">90&deg;</span> and both diagonals have equal length. In a <strong>square</strong>, all 4 sides are equal and the diagonals cross at <span class="note-formula">90&deg;</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Circle Diameter & Concentric Circles</span>
          <p><strong>Problem:</strong> Two concentric circles (same centre) have radii <span class="note-formula">3.5 cm</span> and <span class="note-formula">5 cm</span>. Find the diameter of the larger circle and width of the ring between them.</p>
          <p><strong>Solution:</strong> Larger diameter = <span class="note-formula">2 &times; 5 = 10 cm</span>. Ring width = <span class="note-formula">5 - 3.5 = 1.5 cm</span>.</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Hold the Compass at the Top Hinge!</span>
          <p>Never squeeze the two legs of the compass while spinning an arc—that changes the radius! Hold only the top knob firmly.</p>
        </div>
      `,
      questions: [
        {
          text: "If you open a compass to 4.5 cm and draw a full circle, what is the diameter of the circle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2.25 cm" },
            { id: "b", text: "4.5 cm" },
            { id: "c", text: "9 cm" },
            { id: "d", text: "18 cm" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The compass opening equals the radius (4.5 cm), and Diameter = 2 x Radius = 9 cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Every point on the boundary of a circle is at the exact same distance from its centre.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "By definition, a circle is the collection of all points equidistant (at distance r) from a fixed centre.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which instrument is used alongside a ruler to transfer equal lengths and draw exact arcs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Compass" },
            { id: "b", text: "Thermometer" },
            { id: "c", text: "Measuring cylinder" },
            { id: "d", text: "Spring balance" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A compass keeps a fixed radius to draw circles, arcs, and mark equal distances accurately.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL properties true of a square:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "All 4 sides have equal length." },
            { id: "b", text: "All 4 corner angles measure 90°." },
            { id: "c", text: "Both diagonals are equal in length." },
            { id: "d", text: "Opposite sides are not parallel." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "A square has 4 equal sides, four 90° angles, equal perpendicular diagonals, and parallel opposite sides.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Symmetry",
      description:
        "Reflection (line) symmetry, paper-cutout designs, rotational symmetry, angles of symmetry, and symmetrical polygons.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Chapter 9 deepens our exploration of <strong>Symmetry</strong>: how folding shapes along mirror lines produces identical halves (<strong>Reflection / Line Symmetry</strong>), and how turning shapes around a fixed centre makes them overlap themselves (<strong>Rotational Symmetry</strong>).</p>

        <h2>2. Reflection vs Rotational Symmetry Chart</h2>
        <table>
          <thead>
            <tr>
              <th>Regular Shape</th>
              <th>Lines of Symmetry</th>
              <th>Smallest Angle of Rotational Symmetry</th>
              <th>Angles Within 360&deg;</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Equilateral Triangle</td>
              <td>3</td>
              <td><span class="note-formula">120&deg;</span></td>
              <td>120&deg;, 240&deg;, 360&deg; (Order 3)</td>
            </tr>
            <tr>
              <td>Square</td>
              <td>4</td>
              <td><span class="note-formula">90&deg;</span></td>
              <td>90&deg;, 180&deg;, 270&deg;, 360&deg; (Order 4)</td>
            </tr>
            <tr>
              <td>Regular Hexagon</td>
              <td>6</td>
              <td><span class="note-formula">60&deg;</span></td>
              <td>60&deg;, 120&deg;, 180&deg;, 240&deg;, 300&deg;, 360&deg; (Order 6)</td>
            </tr>
            <tr>
              <td>Circle</td>
              <td>Infinitely many</td>
              <td>Every angle!</td>
              <td>Any angle</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Angle of Rotational Symmetry</span>
          <p><strong>Problem:</strong> A pinwheel has 5 identical curved blades. What is its smallest angle of rotational symmetry?</p>
          <p><strong>Solution:</strong> Divide a full turn by 5: <span class="note-formula">360&deg; &divide; 5 = 72&deg;</span> (and it also matches at <span class="note-formula">144&deg;, 216&deg;, 288&deg;, 360&deg;</span>).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Valid Angles of Symmetry Rule</span>
          <p><strong>Rule:</strong> The smallest angle of rotational symmetry of any figure MUST be a <strong>factor of 360&deg;</strong>! So a shape CANNOT have smallest rotational symmetry angle 50&deg; (since 360 &divide; 50 is not a whole number).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Scalene vs Isosceles Triangle</span>
          <p>An <strong>isosceles</strong> triangle (2 equal sides) has <strong>1</strong> line of symmetry; a <strong>scalene</strong> triangle (all 3 sides different) has <strong>0</strong> lines of symmetry.</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Rotational Symmetry Without Line Symmetry</span>
          <p>A pinwheel or parallelogram has rotational symmetry (<span class="note-formula">180&deg;</span> for parallelogram) even though it has <strong>0 lines of mirror symmetry</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "How many lines of symmetry does a regular hexagon (6 equal sides and 6 equal angles) have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2" },
            { id: "b", text: "3" },
            { id: "c", text: "6" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Every regular n-sided polygon has exactly n lines of symmetry, so a regular hexagon has 6.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A shape can have a smallest angle of rotational symmetry equal to 50°.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The smallest angle of rotational symmetry must divide 360° evenly (be a factor of 360°). Since 360/50 = 7.2 is not an integer, 50° is impossible.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "What is the smallest angle of rotational symmetry for an equilateral triangle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "60°" },
            { id: "b", text: "90°" },
            { id: "c", text: "120°" },
            { id: "d", text: "180°" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "360° / 3 = 120°.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL figures that have AT LEAST 2 lines of symmetry:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rectangle" },
            { id: "b", text: "Square" },
            { id: "c", text: "Equilateral triangle" },
            { id: "d", text: "Scalene triangle" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Rectangle (2), Square (4), and Equilateral triangle (3) have 2+ lines; a scalene triangle has 0.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Other Side of Zero (Integers)",
      description:
        "Positive and negative numbers, number line ordering, Bela's building of fun (floors below ground), temperature, and adding/subtracting integers.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>What happens when you step into a lift at Ground Floor (0) and press <strong>-2</strong> for the basement? Or when winter temperatures in Leh drop to <strong>-12&deg;C</strong>? Chapter 10 introduces the world on <em>the other side of zero</em>: <strong>Negative Numbers and Integers</strong>!</p>

        <h2>2. The Integer Number Line & Ordering</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Integers (<span class="note-formula">Z</span>)</span>
          <p><span class="note-formula">..., -4, -3, -2, -1, 0, +1, +2, +3, +4, ...</span></p>
          <ul>
            <li><strong>Moving Right / Up</strong> makes numbers <strong>GREATER</strong> (<span class="note-formula">-2 &gt; -8</span> because -2 is warmer / higher than -8!).</li>
            <li><strong>0</strong> is neither positive nor negative, and is greater than every negative integer!</li>
            <li><strong>Additive Inverse:</strong> Opposite numbers add to 0: <span class="note-formula">(+7) + (-7) = 0</span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Lift Movement (Bela's Building)</span>
          <p><strong>Problem:</strong> A lift starts at Floor <span class="note-formula">+3</span> and goes down <strong>7 floors</strong>. Which floor does it reach?</p>
          <p><strong>Solution:</strong> <span class="note-formula">(+3) + (-7) = -4</span> (Basement Level 4).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Comparing Negative Temperatures</span>
          <p><strong>Problem:</strong> At 6 a.m., Leh is at <span class="note-formula">-9&deg;C</span> and Kargil is at <span class="note-formula">-14&deg;C</span>. Which city is colder, and by how many degrees?</p>
          <p><strong>Solution:</strong> Since <span class="note-formula">-14 &lt; -9</span>, <strong>Kargil</strong> is colder! Temperature difference = <span class="note-formula">(-9) - (-14) = -9 + 14 = 5&deg;C</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Integer Token / Number Line Addition</span>
          <p><strong>Problem:</strong> Compute: (a) <span class="note-formula">(-8) + (+5)</span> and (b) <span class="note-formula">(-6) + (-4)</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>(a) Start at -8, move 5 steps right &rarr; <span class="note-formula">-3</span>.</li>
            <li>(b) Start at -6, move 4 steps left &rarr; <span class="note-formula">-10</span>.</li>
          </ul>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Bigger Minus = Smaller Value!</span>
          <p>Be careful: <span class="note-formula">-10</span> is <strong>SMALLER</strong> than <span class="note-formula">-2</span> (<span class="note-formula">-10 &lt; -2</span>)! Think of money owed or freezing cold: -10&deg;C is colder (lower) than -2&deg;C.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "The Other Side of Zero — Integer Rules Quick Sheet",
          description: "Number line rules, comparison, and additive inverse sheet.",
          htmlContent: `
            <h2>Integers Quick Reference</h2>
            <ul>
              <li><strong>Ordering:</strong> Further right on number line = larger (<span class="note-formula">-1 &gt; -100</span>).</li>
              <li><strong>Same signs add:</strong> <span class="note-formula">(-a) + (-b) = -(a+b)</span>.</li>
              <li><strong>Opposite signs subtract:</strong> Keep sign of larger magnitude!</li>
              <li><strong>Zero Pair:</strong> <span class="note-formula">(+a) + (-a) = 0</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which integer is GREATER: -3 or -12?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-12" },
            { id: "b", text: "-3" },
            { id: "c", text: "Both are equal" },
            { id: "d", text: "Cannot be compared" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "-3 lies to the right of -12 on the number line (and -3°C is warmer than -12°C), so -3 > -12.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Zero (0) is greater than every negative integer.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "On the number line, 0 stands to the right of all negative integers (-1, -2, -3, ...), so 0 is greater than all of them.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A lift starts at Floor +4 and moves down 9 floors. On which floor does it stop?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "+5" },
            { id: "b", text: "-4" },
            { id: "c", text: "-5" },
            { id: "d", text: "-13" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(+4) + (-9) = -5 (5 floors below ground level).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL expressions that equal 0:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(+15) + (-15)" },
            { id: "b", text: "(-8) + (+8)" },
            { id: "c", text: "(-4) + (-4)" },
            { id: "d", text: "(+6) + (-2) + (-4)" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Opposite pairs (+15)+(-15)=0 and (-8)+(+8)=0, and (+6)+(-2)+(-4) = 6-6 = 0. Meanwhile (-4)+(-4) = -8.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
