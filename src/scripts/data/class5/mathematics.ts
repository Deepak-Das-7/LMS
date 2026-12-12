import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS5_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "Maths Mela (NCERT NCF-SE 2025–26) — Joyful problem-solving across large numbers, fractions, angles, measurement, area & perimeter, time, multiples/factors, maps, and data across 15 chapters.",
  books: [
    {
      title: "Class 5 Maths Mela — Complete Formula, Concept & Problem-Solving Guide",
      author: "EduPulse Mathematics Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF handbook covering place value up to crores, fraction equivalence, angle turns, metric conversions, multiplication/division strategies, area/perimeter, factors/multiples, maps, and pictographs across Chapters 1 to 15 of Class 5 Maths Mela.",
      fileName: "class5-maths-mela-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Numbers, Fractions, Turns & Measurement (Ch. 1 - 8)",
          lines: [
            "1. We the Travellers - I: Indian Place Value up to Lakhs/Crores; 1 Lakh = 1,00,000; 1 Crore = 1,00,00,000; estimation & rounding.",
            "2. Fractions: Part of a whole = Numerator/Denominator; equivalent fractions; comparing & adding like fractions.",
            "3. Angles as Turns: Quarter turn = 90 deg (Right angle); Half turn = 180 deg (Straight angle); Full turn = 360 deg; Acute (<90), Obtuse (>90).",
            "4. We the Travellers - II: Multi-digit addition, subtraction, distance differences, and travel budgets.",
            "5. Far and Near: Length conversions: 1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm.",
            "6. The Dairy Farm: Multi-step multiplication & rate problems (litres per day, total cost, equal sharing).",
            "7. Shapes and Patterns: Polygons, 3D nets, growing number & tile patterns.",
            "8. Weight and Capacity: 1 kg = 1000 g; 1 L = 1000 mL; 500 mL = 1/2 L; 250 g = 1/4 kg.",
          ],
        },
        {
          heading: "Part II: Division, Symmetry, Area, Time, Multiples, Maps & Data (Ch. 9 - 15)",
          lines: [
            "9. Coconut Farm: Division as equal grouping & repeated subtraction; Dividend = Divisor x Quotient + Remainder.",
            "10. Symmetrical Designs: Line symmetry (mirror halves) & rotational turn symmetry (1/2 turn, 1/4 turn).",
            "11. Grandmother's Quilt: Area by counting unit squares; Rectangle Area = L x B; Perimeter = 2 x (L + B).",
            "12. Racing Seconds: 1 min = 60 sec, 1 hr = 60 min; 12-hour & 24-hour clock; elapsed time.",
            "13. Animal Jumps: Number line skips, multiples, common multiples (LCM), and factors.",
            "14. Maps and Locations: Compass directions (N, S, E, W), landmarks, and map scale (e.g. 1 cm = 100 m).",
            "15. Data Through Pictures: Pictographs (key/scale), tally marks (groups of 5), and bar/column reading.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 5 Mathematics — Maths Mela Term I Unit Exam (Ch. 1 to 8)",
      description:
        "Comprehensive Term I Maths assessment covering large numbers, fractions, angle turns, distance, multiplication, patterns, and weight/capacity.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "We the Travellers – I",
        "Fractions",
        "Angles as Turns",
        "We the Travellers – II",
        "Far and Near",
        "The Dairy Farm",
        "Shapes and Patterns",
        "Weight and Capacity",
      ],
    },
    {
      title: "Class 5 Mathematics — Maths Mela Term II Unit Exam (Ch. 9 to 15)",
      description:
        "Comprehensive Term II Maths assessment covering division, symmetry, area & perimeter, time, multiples/factors, maps, and pictographs.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Coconut Farm",
        "Symmetrical Designs",
        "Grandmother's Quilt",
        "Racing Seconds",
        "Animal Jumps",
        "Maps and Locations",
        "Data Through Pictures",
      ],
    },
  ],
  chapters: [
    {
      title: "We the Travellers – I",
      description:
        "Maths Mela Ch. 1 — Large numbers, Indian place value (Thousands, Lakhs, Crores), expanded form, comparing, and rounding.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>When families travel across India by train or bus, signboards display distances, ticket numbers, and city populations running into tens of thousands and lakhs! <strong>"We the Travellers – I"</strong> builds mastery over <strong>5-digit, 6-digit, and 7-digit numbers</strong> using the Indian Place Value System.</p>
        <ul>
          <li>Read and write large numbers using Indian comma placement (<span class="note-formula">3,2,2</span> from the right).</li>
          <li>Convert between standard form, number names, and expanded form.</li>
          <li>Compare, order, and round numbers to the nearest 100 or 1,000.</li>
        </ul>

        <h2>2. Indian Place Value Chart</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Rule — Indian Comma System</span>
          <p>Place the first comma after <strong>3 digits</strong> from the right (Ones period), then after every <strong>2 digits</strong> (Thousands period, Lakhs period, Crores period):</p>
          <p><span class="note-formula">1 Lakh = 1,00,000 (100 Thousands)</span> &nbsp;|&nbsp; <span class="note-formula">10 Lakhs = 10,00,000</span> &nbsp;|&nbsp; <span class="note-formula">1 Crore = 1,00,00,000 (100 Lakhs)</span></p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Period</th>
              <th>Lakhs</th>
              <th>Thousands</th>
              <th>Ones</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Places</td>
              <td>Ten Lakhs (TL) | Lakhs (L)</td>
              <td>Ten Thousands (TTh) | Thousands (Th)</td>
              <td>Hundreds (H) | Tens (T) | Ones (O)</td>
            </tr>
            <tr>
              <td>Example: <strong>4,75,820</strong></td>
              <td>0 | 4</td>
              <td>7 | 5</td>
              <td>8 | 2 | 0</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Place Value & Expanded Form</span>
          <p><strong>Problem:</strong> Write <span class="note-formula">3,48,209</span> in words and expanded form. What is the place value of 4?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><strong>In words:</strong> Three lakh forty-eight thousand two hundred nine.</li>
            <li><strong>Expanded form:</strong> <span class="note-formula">3,00,000 + 40,000 + 8,000 + 200 + 9</span>.</li>
            <li><strong>Place value of 4:</strong> 4 is in the Ten Thousands place &rarr; <span class="note-formula">4 &times; 10,000 = 40,000</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Forming Greatest & Smallest 5-Digit Numbers</span>
          <p><strong>Problem:</strong> Using the digits <span class="note-formula">6, 0, 4, 9, 2</span> once each, form the greatest and smallest 5-digit numbers.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><strong>Greatest:</strong> Arrange digits from largest to smallest &rarr; <span class="note-formula">96,420</span>.</li>
            <li><strong>Smallest:</strong> Never start with 0! Put the smallest non-zero digit (2) first, then 0, then remaining digits in ascending order &rarr; <span class="note-formula">20,469</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Rounding to the Nearest Thousand</span>
          <p><strong>Problem:</strong> A train travels <span class="note-formula">2,640 km</span>. Round this distance to the nearest 1,000 km.</p>
          <p><strong>Solution:</strong> Look at the Hundreds digit (<strong>6</strong>). Since 6 &ge; 5, round UP from 2,000 to <span class="note-formula">3,000 km</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid Starting with Zero!</span>
          <p><span class="note-formula">02469</span> is a 4-digit number (2,469), NOT a 5-digit number! Always place the smallest non-zero digit first.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "We the Travellers – I — Place Value & Rounding Sheet",
          description: "Quick reference for Indian comma rules and lakh/crore conversions.",
          htmlContent: `
            <h2>Large Numbers Quick Sheet</h2>
            <ul>
              <li><span class="note-formula">10 Hundreds = 1,000</span></li>
              <li><span class="note-formula">100 Thousands = 1,00,000 (1 Lakh)</span></li>
              <li><span class="note-formula">100 Lakhs = 1,00,00,000 (1 Crore)</span></li>
              <li><strong>Greatest 5-digit number:</strong> <span class="note-formula">99,999</span>; + 1 = <span class="note-formula">1,00,000</span> (Smallest 6-digit number).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "How many thousands make 1 Lakh (1,00,000)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10" },
            { id: "b", text: "100" },
            { id: "c", text: "1,000" },
            { id: "d", text: "10,000" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "100 x 1,000 = 1,00,000, so 100 thousands make 1 Lakh.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the place value of 7 in the number 5,72,418?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "700" },
            { id: "b", text: "7,000" },
            { id: "c", text: "70,000" },
            { id: "d", text: "7,00,000" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "7 is in the Ten Thousands place, so its place value is 7 x 10,000 = 70,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The smallest 5-digit number formed using digits 3, 0, 8, 1, 5 once each is 01358.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "01358 has a leading zero and is only a 4-digit number (1,358). The smallest 5-digit number is 10,358.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct statements about 99,999:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It is the greatest 5-digit number." },
            { id: "b", text: "Adding 1 to it gives 1,00,000 (1 Lakh)." },
            { id: "c", text: "Rounded to the nearest thousand, it is 1,00,000." },
            { id: "d", text: "It has 6 digits." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "99,999 has 5 digits and is the greatest 5-digit number; 99,999 + 1 = 1,00,000, and rounding to the nearest thousand gives 1,00,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using the Indian comma system (3,2,2 from the right), how is 'Four lakh seventy-five thousand eight hundred twenty' written in figures?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "47,58,20" },
            { id: "b", text: "4,75,820" },
            { id: "c", text: "475,820" },
            { id: "d", text: "4,07,582" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "In Indian comma placement, the first comma goes after 3 digits from the right (820) and the next after 2 digits (75), giving 4,75,820.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A train travels 2,640 km. What is this distance rounded to the nearest 1,000 km?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2,000 km" },
            { id: "b", text: "2,600 km" },
            { id: "c", text: "3,000 km" },
            { id: "d", text: "3,600 km" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Look at the Hundreds digit of 2,640, which is 6. Since 6 >= 5, round UP from 2,000 to 3,000 km.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the number 3,48,209, what is the sum of the place values of the digits 4 and 2?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4,200" },
            { id: "b", text: "40,200" },
            { id: "c", text: "42,000" },
            { id: "d", text: "400,200" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "In 3,48,209, 4 is in the Ten Thousands place (40,000) and 2 is in the Hundreds place (200). Their sum is 40,000 + 200 = 40,200.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the Indian Place Value System, 1 Crore (1,00,00,000) equals 100 Lakhs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! 100 x 1,00,000 = 1,00,00,000 = 1 Crore.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about expanded form, place value, and forming 5-digit numbers:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "3,00,000 + 40,000 + 8,000 + 200 + 9 equals 3,48,209" },
            { id: "b", text: "Using digits 6, 0, 4, 9, 2 once each, the smallest 5-digit number is 20,469" },
            { id: "c", text: "Ten Lakhs is written as 10,00,000" },
            { id: "d", text: "Using digits 6, 0, 4, 9, 2 once each, the greatest 5-digit number is 96,240" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Expanded form (a), smallest non-zero start 20,469 (b), and 10,00,000 (c) are true; the greatest 5-digit number from 6,0,4,9,2 is 96,420, not 96,240.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Fractions",
      description:
        "Maths Mela Ch. 2 — Parts of a whole and collection, equivalent fractions, simplest form, comparing, and adding like fractions.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Sharing a roti, dividing a chocolate bar, or filling a measuring cup halfway—everyday life is full of <strong>fractions</strong>! A fraction represents equal parts of a whole or of a collection.</p>
        <ul>
          <li>Identify <strong>Numerator</strong> (top) and <strong>Denominator</strong> (bottom).</li>
          <li>Find <strong>Equivalent Fractions</strong> by multiplying or dividing top and bottom by the same non-zero number.</li>
          <li>Compare fractions and add/subtract like fractions accurately.</li>
        </ul>

        <h2>2. Core Concepts & Fraction Rules</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Anatomy of a Fraction</span>
          <p><span class="note-formula">Fraction = Numerator (parts taken) / Denominator (total equal parts)</span></p>
          <p><strong>Equivalent Fractions Rule:</strong> <span class="note-formula">a/b = (a &times; k)/(b &times; k)</span> for any whole number <span class="note-formula">k &ne; 0</span>. Example: <span class="note-formula">1/2 = 2/4 = 3/6 = 4/8</span>.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Fraction Type</th>
              <th>Condition</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Unit Fraction</td>
              <td>Numerator = 1</td>
              <td><span class="note-formula">1/2, 1/3, 1/5, 1/8</span></td>
            </tr>
            <tr>
              <td>Like Fractions</td>
              <td>Same denominator</td>
              <td><span class="note-formula">2/7, 4/7, 5/7</span></td>
            </tr>
            <tr>
              <td>Proper Fraction</td>
              <td>Numerator &lt; Denominator (&lt; 1 whole)</td>
              <td><span class="note-formula">3/4, 5/9</span></td>
            </tr>
            <tr>
              <td>Improper / Mixed</td>
              <td>Numerator &ge; Denominator (&ge; 1 whole)</td>
              <td><span class="note-formula">5/4 = 1 1/4</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Fraction of a Collection</span>
          <p><strong>Problem:</strong> A basket has 24 mangoes. Riya shares <span class="note-formula">3/4</span> of them with her neighbours. How many mangoes did she share?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Find 1/4 of 24 by dividing into 4 equal groups: <span class="note-formula">24 &divide; 4 = 6 mangoes</span>.</li>
            <li>Take 3 such groups: <span class="note-formula">3 &times; 6 = 18 mangoes</span>.</li>
            <li><strong>Answer:</strong> Riya shared <strong>18 mangoes</strong> (and kept 6 mangoes).</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Comparing Unit Fractions & Like Fractions</span>
          <p><strong>Problem:</strong> Arrange in ascending order (smallest to largest): <span class="note-formula">1/3, 1/8, 1/5</span>. Also compare <span class="note-formula">3/7</span> and <span class="note-formula">5/7</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>When numerators are 1, a <strong>larger denominator means smaller pieces</strong>! So <span class="note-formula">1/8 &lt; 1/5 &lt; 1/3</span>.</li>
            <li>For like fractions (<span class="note-formula">3/7</span> and <span class="note-formula">5/7</span>), compare numerators directly: <span class="note-formula">3/7 &lt; 5/7</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Adding & Subtracting Like Fractions</span>
          <p><strong>Problem:</strong> Aman painted <span class="note-formula">2/9</span> of a fence on Monday and <span class="note-formula">4/9</span> on Tuesday. How much fence is painted, and how much is left?</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Total painted = <span class="note-formula">2/9 + 4/9 = (2+4)/9 = 6/9 = 2/3</span> (dividing top & bottom by 3).</li>
            <li>Left unpainted = <span class="note-formula">1 - 6/9 = 9/9 - 6/9 = 3/9 = 1/3</span>.</li>
          </ul>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Add Denominators!</span>
          <p><span class="note-formula">2/5 + 1/5 = 3/5</span>, NOT <span class="note-formula">3/10</span>! The denominator tells the size of each equal piece and stays the same.</p>
        </div>
      `,
      questions: [
        {
          text: "What is 2/5 of 35?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7" },
            { id: "b", text: "10" },
            { id: "c", text: "14" },
            { id: "d", text: "21" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "1/5 of 35 = 35 / 5 = 7. Therefore 2/5 of 35 = 2 x 7 = 14.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "1/8 is greater than 1/4 because 8 is greater than 4.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Dividing a whole into 8 equal parts makes each piece smaller than dividing it into 4 parts, so 1/8 < 1/4.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which fraction is equivalent to 3/4?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6/12" },
            { id: "b", text: "9/12" },
            { id: "c", text: "4/6" },
            { id: "d", text: "8/10" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Multiplying numerator and denominator of 3/4 by 3 gives (3x3)/(4x3) = 9/12.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL sums that equal 1 whole:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "3/8 + 5/8" },
            { id: "b", text: "1/2 + 1/2" },
            { id: "c", text: "2/5 + 2/5" },
            { id: "d", text: "4/7 + 3/7" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "3/8 + 5/8 = 8/8 = 1; 1/2 + 1/2 = 2/2 = 1; 4/7 + 3/7 = 7/7 = 1. Meanwhile 2/5 + 2/5 = 4/5.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A basket has 24 mangoes. Riya shares 3/4 of them with her neighbours. How many mangoes did she share?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 mangoes" },
            { id: "b", text: "12 mangoes" },
            { id: "c", text: "18 mangoes" },
            { id: "d", text: "20 mangoes" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "1/4 of 24 = 24 / 4 = 6 mangoes, so 3/4 of 24 = 3 x 6 = 18 mangoes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Aman painted 2/9 of a fence on Monday and 4/9 on Tuesday. In simplest form, what fraction of the fence is STILL unpainted?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2/3" },
            { id: "b", text: "1/3" },
            { id: "c", text: "6/9" },
            { id: "d", text: "3/18" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Total painted = 2/9 + 4/9 = 6/9. Left unpainted = 1 - 6/9 = 3/9, which simplifies to 1/3.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which option arranges the unit fractions 1/3, 1/8, and 1/5 in ascending order (smallest to largest)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1/3 < 1/5 < 1/8" },
            { id: "b", text: "1/8 < 1/5 < 1/3" },
            { id: "c", text: "1/5 < 1/8 < 1/3" },
            { id: "d", text: "1/8 < 1/3 < 1/5" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "When numerators are 1, a larger denominator means each equal piece is smaller, so 1/8 < 1/5 < 1/3.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The sum 2/5 + 1/5 equals 3/10 because you add both the numerators and the denominators.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Never add denominators in like fractions: 2/5 + 1/5 = (2+1)/5 = 3/5.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL fractions that are proper fractions (numerator strictly less than denominator):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "3/4" },
            { id: "b", text: "5/9" },
            { id: "c", text: "2/7" },
            { id: "d", text: "5/4" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "3/4, 5/9, and 2/7 are proper fractions (< 1 whole); 5/4 has numerator >= denominator and is an improper fraction (= 1 1/4).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Angles as Turns",
      description:
        "Maths Mela Ch. 3 — Understanding angles through clock hands and turns: right (quarter turn), acute, obtuse, straight (half turn), and full turns.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Every time you open a door, turn a tap, or watch the hands of a clock move, a rotation or <strong>turn</strong> creates an <strong>angle</strong>! Chapter 3 helps us visualize angles not just as static corners, but dynamically as <strong>turns</strong>.</p>
        <ul>
          <li>Measure angles as fractions of a full turn (1/4 turn, 1/2 turn, 3/4 turn, 1 full turn).</li>
          <li>Classify angles as <strong>Acute</strong>, <strong>Right</strong>, <strong>Obtuse</strong>, or <strong>Straight</strong>.</li>
          <li>Find angles formed by clock hands and compass directions.</li>
        </ul>

        <h2>2. Angle Types & Turn Chart</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Turns & Degrees</span>
          <p>One complete circle turn = <span class="note-formula">360&deg;</span>. A <strong>Right Angle</strong> is a <strong>quarter (1/4) turn</strong> = <span class="note-formula">90&deg;</span> (shaped like the letter <strong>L</strong>).</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Angle Type</th>
              <th>Turn Size</th>
              <th>Degree Range</th>
              <th>Real-Life Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Acute Angle</strong></td>
              <td>Less than 1/4 turn</td>
              <td><span class="note-formula">0&deg; &lt; angle &lt; 90&deg;</span></td>
              <td>Partly open scissors; clock at 2:00 (60&deg;)</td>
            </tr>
            <tr>
              <td><strong>Right Angle</strong></td>
              <td>Exact 1/4 turn</td>
              <td><span class="note-formula">90&deg;</span></td>
              <td>Book corner; clock at 3:00 or 9:00</td>
            </tr>
            <tr>
              <td><strong>Obtuse Angle</strong></td>
              <td>Between 1/4 and 1/2 turn</td>
              <td><span class="note-formula">90&deg; &lt; angle &lt; 180&deg;</span></td>
              <td>Opened fan; clock at 4:00 (120&deg;)</td>
            </tr>
            <tr>
              <td><strong>Straight Angle</strong></td>
              <td>Exact 1/2 turn</td>
              <td><span class="note-formula">180&deg;</span></td>
              <td>Flat ruler edge; clock at 6:00</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Clock Angles</span>
          <p><strong>Problem:</strong> What type of angle is formed between the hour hand and minute hand at (a) 3:00, (b) 1:00, and (c) 5:00?</p>
          <p><strong>Solution:</strong> Each 1-hour step on a clock is <span class="note-formula">360&deg; &divide; 12 = 30&deg;</span>.</p>
          <ul>
            <li>(a) At 3:00 (3 steps): <span class="note-formula">3 &times; 30&deg; = 90&deg;</span> &rarr; <strong>Right angle</strong>.</li>
            <li>(b) At 1:00 (1 step): <span class="note-formula">1 &times; 30&deg; = 30&deg;</span> &rarr; <strong>Acute angle</strong>.</li>
            <li>(c) At 5:00 (5 steps): <span class="note-formula">5 &times; 30&deg; = 150&deg;</span> &rarr; <strong>Obtuse angle</strong>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Compass Turns</span>
          <p><strong>Problem:</strong> Anjali is facing North. She makes a <strong>quarter turn clockwise</strong>, and then another <strong>half turn clockwise</strong>. Which direction is she facing now?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Facing North &rarr; 1/4 turn clockwise &rarr; Facing <strong>East</strong>.</li>
            <li>From East &rarr; 1/2 turn clockwise (opposite direction) &rarr; Facing <strong>West</strong>!</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Protractor / Turn Fraction</span>
          <p><strong>Problem:</strong> How many right angles are inside (a) a straight angle and (b) one full turn?</p>
          <p><strong>Solution:</strong> (a) <span class="note-formula">180&deg; &divide; 90&deg; = 2 right angles</span>; (b) <span class="note-formula">360&deg; &divide; 90&deg; = 4 right angles</span>.</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Arm Length Doesn't Change Angle!</span>
          <p>Drawing longer lines on an angle does <strong>not</strong> make the angle larger—only a wider <strong>turn</strong> between the two rays increases the angle.</p>
        </div>
      `,
      questions: [
        {
          text: "How many degrees are in a quarter (1/4) turn (a Right Angle)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "45°" },
            { id: "b", text: "90°" },
            { id: "c", text: "180°" },
            { id: "d", text: "360°" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A full turn is 360°, so a quarter turn is 360° / 4 = 90° (a right angle).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Making the two arms of an angle longer increases the size of the angle in degrees.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "An angle measures the amount of turn between two rays, not the length of the rays.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "At 4 o'clock, the smaller angle between the hour and minute hands is 120°. What kind of angle is this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Acute angle" },
            { id: "b", text: "Right angle" },
            { id: "c", text: "Obtuse angle" },
            { id: "d", text: "Straight angle" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Since 120° lies between 90° and 180°, it is an obtuse angle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about turns and angles:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Two right angles make one straight angle (180°)." },
            { id: "b", text: "Four right angles make one complete full turn (360°)." },
            { id: "c", text: "An acute angle is larger than 90°." },
            { id: "d", text: "At 6:00, clock hands form a straight angle." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "90° x 2 = 180° (straight angle, seen at 6:00), and 90° x 4 = 360° (full turn). An acute angle is strictly less than 90°.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "At 1:00, what is the smaller angle between the hour and minute hands of a clock, and what type of angle is it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30° — Acute angle" },
            { id: "b", text: "60° — Right angle" },
            { id: "c", text: "90° — Right angle" },
            { id: "d", text: "120° — Obtuse angle" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Each 1-hour step on a clock is 360° / 12 = 30°. Since 30° is less than 90°, it is an Acute angle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Anjali is facing North. She makes a 1/4 turn clockwise, and then another 1/2 turn clockwise. Which direction is she facing now?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "South" },
            { id: "b", text: "East" },
            { id: "c", text: "West" },
            { id: "d", text: "North" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "From North, a 1/4 turn clockwise faces East; from East, a 1/2 turn clockwise faces the opposite direction, West!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How many degrees are in a 3/4 turn, and how many right angles does it contain?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "180° (2 right angles)" },
            { id: "b", text: "270° (3 right angles)" },
            { id: "c", text: "300° (3 right angles)" },
            { id: "d", text: "360° (4 right angles)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A 1/4 turn is 90°, so a 3/4 turn is 3 x 90° = 270°, containing 3 right angles.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "At 5:00, the smaller angle between the hour hand and minute hand is 150°, which is an obtuse angle.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! 5 hour steps x 30° = 150°, and since 90° < 150° < 180°, it is an obtuse angle.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about clock angles and angle classifications:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Each 1-hour step on a clock face measures 30°" },
            { id: "b", text: "At 3:00 and 9:00, the clock hands form a 90° Right Angle" },
            { id: "c", text: "At 6:00, the clock hands form a 180° Straight Angle" },
            { id: "d", text: "An acute angle measures between 90° and 180°" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "30° per hour, 90° at 3:00/9:00, and 180° at 6:00 are correct; angles between 90° and 180° are obtuse (acute angles are < 90°).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "We the Travellers – II",
      description:
        "Maths Mela Ch. 4 — Multi-digit addition and subtraction in travel itineraries, distance differences, and checking answers.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Continuing our journey in <strong>"We the Travellers – II"</strong>, we solve real travel calculations: adding train distances across multiple stops, subtracting odometer readings, calculating ticket balances, and checking subtraction with addition!</p>
        <ul>
          <li>Add and subtract 5-digit and 6-digit numbers with regrouping (carrying/borrowing).</li>
          <li>Use the inverse check: <span class="note-formula">Difference + Subtrahend = Minuend</span>.</li>
          <li>Solve multi-step word problems on travel budgets and distances.</li>
        </ul>

        <h2>2. Addition & Subtraction Strategies</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rule — Align Place Values</span>
          <p>Always line up Ones under Ones, Tens under Tens, Hundreds under Hundreds, etc. Check subtraction using addition: if <span class="note-formula">A - B = C</span>, then <span class="note-formula">C + B</span> MUST equal <span class="note-formula">A</span>!</p>
        </div>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Odometer Distance</span>
          <p><strong>Problem:</strong> At the start of a trip, a bus odometer read <span class="note-formula">48,765 km</span>. At the end, it read <span class="note-formula">52,410 km</span>. How far did the bus travel?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Distance travelled = <span class="note-formula">52,410 - 48,765</span>.</li>
            <li>Subtract column by column with borrowing: <span class="note-formula">52,410 - 48,765 = 3,645 km</span>.</li>
            <li><strong>Check:</strong> <span class="note-formula">48,765 + 3,645 = 52,410</span> (Verified!).</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Total Multi-Leg Journey</span>
          <p><strong>Problem:</strong> A train travels <span class="note-formula">1,458 km</span> from Delhi to Mumbai and then <span class="note-formula">1,035 km</span> from Mumbai to Bengaluru. Estimate first, then find the exact total.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><strong>Estimate (nearest 100):</strong> <span class="note-formula">1,500 + 1,000 = 2,500 km</span>.</li>
            <li><strong>Exact Sum:</strong> <span class="note-formula">1,458 + 1,035 = 2,493 km</span> (very close to 2,500!).</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Travel Budget Balance</span>
          <p><strong>Problem:</strong> A school trip collected <span class="note-formula">&#8377;85,000</span>. They spent <span class="note-formula">&#8377;42,350</span> on bus booking and <span class="note-formula">&#8377;29,800</span> on meals/tickets. How much money remains?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Total spent = <span class="note-formula">42,350 + 29,800 = &#8377;72,150</span>.</li>
            <li>Remaining = <span class="note-formula">85,000 - 72,150 = &#8377;12,850</span>.</li>
          </ol>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Borrowing Across Zeros</span>
          <p>When subtracting from numbers ending in zeros (like <span class="note-formula">85,000 - 72,150</span>), borrow step-by-step across the 0s or think: <span class="note-formula">84,999 - 72,150 = 12,849</span>, then add 1 back &rarr; <span class="note-formula">12,850</span>!</p>
        </div>
      `,
      questions: [
        {
          text: "Find the difference: 50,000 - 23,450 = ?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "26,550" },
            { id: "b", text: "27,550" },
            { id: "c", text: "26,450" },
            { id: "d", text: "36,550" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "26,550 + 23,450 = 50,000, confirming the difference is 26,550.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If 45,620 - 18,210 = 27,410, then 27,410 + 18,210 must equal 45,620.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Addition is the inverse of subtraction: Difference + Subtrahend = Minuend.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A train covered 12,480 km in January and 14,520 km in February. What was the total distance covered?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "26,900 km" },
            { id: "b", text: "27,000 km" },
            { id: "c", text: "27,100 km" },
            { id: "d", text: "2,040 km" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "12,480 + 14,520 = 27,000 km (480 + 520 = 1,000; 12,000 + 14,000 + 1,000 = 27,000).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL number pairs whose sum is 10,000:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "6,450 and 3,550" },
            { id: "b", text: "7,280 and 2,720" },
            { id: "c", text: "5,550 and 4,550" },
            { id: "d", text: "9,105 and 895" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "6,450+3,550=10,000; 7,280+2,720=10,000; 9,105+895=10,000. Meanwhile 5,550+4,550 = 10,100.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "At the start of a trip, a bus odometer read 48,765 km. At the end, it read 52,410 km. How far did the bus travel?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3,645 km" },
            { id: "b", text: "3,745 km" },
            { id: "c", text: "4,645 km" },
            { id: "d", text: "1,01,175 km" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Subtracting 52,410 - 48,765 gives 3,645 km (check: 48,765 + 3,645 = 52,410).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A train travels 1,458 km from Delhi to Mumbai and then 1,035 km from Mumbai to Bengaluru. What is the exact total distance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2,483 km" },
            { id: "b", text: "2,493 km" },
            { id: "c", text: "2,503 km" },
            { id: "d", text: "2,393 km" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "1,458 + 1,035 = 2,493 km (very close to the estimate 1,500 + 1,000 = 2,500 km).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A school trip collected ₹85,000. They spent ₹42,350 on bus booking and ₹29,800 on meals and tickets. How much money remains?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹12,750" },
            { id: "b", text: "₹12,850" },
            { id: "c", text: "₹13,850" },
            { id: "d", text: "₹72,150" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Total spent = 42,350 + 29,800 = ₹72,150. Remaining = 85,000 - 72,150 = ₹12,850.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "To subtract 85,000 - 72,150 without borrowing across zeros, finding 84,999 - 72,150 = 12,849 and adding 1 back gives the exact answer 12,850.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Subtracting 1 from 85,000 gives 84,999 (which needs zero borrowing), then adding 1 back restores the exact difference: 12,850.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about multi-digit addition, estimation, and subtraction checks:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Estimating 1,458 + 1,035 to the nearest 100 gives 1,500 + 1,000 = 2,500" },
            { id: "b", text: "Aligning Ones under Ones and Tens under Tens prevents place-value errors" },
            { id: "c", text: "If A - B = C, then C + B = A verifies the subtraction" },
            { id: "d", text: "42,350 + 29,800 = 71,150" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Rounding to nearest 100, column alignment, and inverse addition checks are true; 42,350 + 29,800 = 72,150, not 71,150.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Far and Near",
      description:
        "Maths Mela Ch. 5 — Measuring lengths and distances in mm, cm, m, and km; unit conversions and comparing distances.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>How thick is a coin? How tall is a classroom door? How far is the railway station from school? <strong>"Far and Near"</strong> connects everyday distance estimation with exact metric units—millimetres, centimetres, metres, and kilometres.</p>

        <h2>2. Metric Length Conversion Ladder</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Length Formulas</span>
          <ul>
            <li><span class="note-formula">1 cm = 10 mm</span></li>
            <li><span class="note-formula">1 m = 100 cm = 1,000 mm</span></li>
            <li><span class="note-formula">1 km = 1,000 m</span></li>
          </ul>
          <p><strong>Conversion Tip:</strong> Bigger unit &rarr; Smaller unit: <strong>Multiply</strong>. Smaller unit &rarr; Bigger unit: <strong>Divide</strong>.</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Object / Distance</th>
              <th>Best Unit</th>
              <th>Typical Measurement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Thickness of a 5-rupee coin</td>
              <td>Millimetre (mm)</td>
              <td>~ 2 mm</td>
            </tr>
            <tr>
              <td>Length of a pencil</td>
              <td>Centimetre (cm)</td>
              <td>~ 15 cm</td>
            </tr>
            <tr>
              <td>Length of a classroom</td>
              <td>Metre (m)</td>
              <td>~ 8 m</td>
            </tr>
            <tr>
              <td>Distance between two towns</td>
              <td>Kilometre (km)</td>
              <td>~ 45 km</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Converting km & m</span>
          <p><strong>Problem:</strong> Express <span class="note-formula">4 km 350 m</span> completely in metres, and convert <span class="note-formula">6,200 m</span> into km and m.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">4 km 350 m = (4 &times; 1,000) m + 350 m = 4,350 m</span>.</li>
            <li><span class="note-formula">6,200 m = 6,000 m + 200 m = 6 km 200 m</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Adding Lengths in Metres and Centimetres</span>
          <p><strong>Problem:</strong> Ribbon A is <span class="note-formula">2 m 75 cm</span> long and Ribbon B is <span class="note-formula">1 m 55 cm</span> long. Find their total length.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Add cm: <span class="note-formula">75 cm + 55 cm = 130 cm = 1 m 30 cm</span>.</li>
            <li>Add m: <span class="note-formula">2 m + 1 m + 1 m (carried) = 4 m</span>.</li>
            <li>Total length = <span class="note-formula">4 m 30 cm</span> (or <span class="note-formula">4.30 m</span>).</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Comparing Fractional Distances</span>
          <p><strong>Problem:</strong> Meera runs <span class="note-formula">3/4 km</span> and Kabir runs <span class="note-formula">800 m</span>. Who ran farther and by how much?</p>
          <p><strong>Solution:</strong> Convert <span class="note-formula">3/4 km = (3/4) &times; 1,000 m = 750 m</span>. Since <span class="note-formula">800 m &gt; 750 m</span>, <strong>Kabir</strong> ran farther by <span class="note-formula">50 m</span>.</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch the Zeros in Metres!</span>
          <p><span class="note-formula">3 km 50 m = 3,050 m</span> (NOT 3,500 m!). Keep 3 digits for metres inside a kilometre.</p>
        </div>
      `,
      questions: [
        {
          text: "Convert 5 km 75 m into metres:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "575 m" },
            { id: "b", text: "5,075 m" },
            { id: "c", text: "5,750 m" },
            { id: "d", text: "50,075 m" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "5 km = 5,000 m, and 5,000 m + 75 m = 5,075 m.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Half a kilometre (1/2 km) equals 500 metres.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "1 km = 1,000 m, so 1/2 km = 1,000 / 2 = 500 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which unit is best for measuring the thickness of a textbook page or coin?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kilometre" },
            { id: "b", text: "Metre" },
            { id: "c", text: "Millimetre" },
            { id: "d", text: "Hectometre" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Millimetres (mm) measure very small lengths and thicknesses accurately.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL measurements equal to 2 metres:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "200 cm" },
            { id: "b", text: "2,000 mm" },
            { id: "c", text: "20 cm" },
            { id: "d", text: "1 m 100 cm" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "1 m = 100 cm = 1,000 mm, so 2 m = 200 cm = 2,000 mm = 1 m + 100 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Convert 6,200 m into kilometres and metres:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 km 20 m" },
            { id: "b", text: "6 km 200 m" },
            { id: "c", text: "62 km" },
            { id: "d", text: "60 km 200 m" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Since 1,000 m = 1 km, 6,200 m = 6,000 m + 200 m = 6 km 200 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Ribbon A is 2 m 75 cm long and Ribbon B is 1 m 55 cm long. What is their total combined length?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 m 30 cm" },
            { id: "b", text: "4 m 20 cm" },
            { id: "c", text: "4 m 30 cm" },
            { id: "d", text: "3 m 130 cm only" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Add cm: 75 cm + 55 cm = 130 cm = 1 m 30 cm. Carry 1 m to 2 m + 1 m = 4 m, giving 4 m 30 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Meera runs 3/4 km and Kabir runs 800 m. Who ran farther, and by how many metres?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Meera ran farther by 50 m" },
            { id: "b", text: "Kabir ran farther by 50 m" },
            { id: "c", text: "Kabir ran farther by 250 m" },
            { id: "d", text: "Both ran the exact same distance" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "3/4 km = (3/4) x 1,000 m = 750 m. Comparing 800 m and 750 m shows Kabir ran farther by 50 m.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "3 km 50 m is equal to 3,500 m.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Always keep 3 digits for metres inside a kilometre: 3 km 50 m = 3,000 + 50 = 3,050 m (not 3,500 m).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about metric units and length conversions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "4 km 350 m equals 4,350 m" },
            { id: "b", text: "Centimetre (cm) is best for a pencil (~15 cm), and metre (m) fits a classroom (~8 m)" },
            { id: "c", text: "To convert a bigger unit into a smaller unit, we multiply" },
            { id: "d", text: "1 cm is equal to 100 mm" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "4 km 350 m = 4,350 m, cm/m suit pencils/classrooms, and bigger-to-smaller units multiply; 1 cm = 10 mm, not 100 mm.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Dairy Farm",
      description:
        "Maths Mela Ch. 6 — Multi-digit multiplication, lattice/box method, daily rates, and word problems from a dairy cooperative.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p><strong>"The Dairy Farm"</strong> takes us to a busy milk cooperative where farmers calculate daily milk yield, feed quantities, crate totals, and monthly earnings. Through real farm scenarios, we master <strong>2-digit and 3-digit multiplication</strong> using both the <strong>box (area) method</strong> and standard column multiplication.</p>

        <h2>2. Multiplication Methods</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Distributive / Box Method</span>
          <p>Split numbers by place value to multiply mentally or neatly on paper:</p>
          <p><span class="note-formula">24 &times; 16 = (20 + 4) &times; (10 + 6) = 200 + 120 + 40 + 24 = 384</span></p>
        </div>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Daily Milk Production</span>
          <p><strong>Problem:</strong> One cow gives <span class="note-formula">14 litres</span> of milk per day. How much milk do <span class="note-formula">28 cows</span> give in one day?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Using box split: <span class="note-formula">28 &times; 14 = 28 &times; (10 + 4)</span>.</li>
            <li><span class="note-formula">28 &times; 10 = 280</span>; <span class="note-formula">28 &times; 4 = 112</span>.</li>
            <li>Total = <span class="note-formula">280 + 112 = 392 litres</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Monthly Earnings</span>
          <p><strong>Problem:</strong> A dairy sells <span class="note-formula">125 litres</span> of milk daily at <span class="note-formula">&#8377;56 per litre</span>. Find the daily income.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">125 &times; 56 = 125 &times; (50 + 6)</span>.</li>
            <li><span class="note-formula">125 &times; 50 = 6,250</span>; <span class="note-formula">125 &times; 6 = 750</span>.</li>
            <li>Daily income = <span class="note-formula">6,250 + 750 = &#8377;7,000</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Shortcut Multiplication by 25</span>
          <p><strong>Problem:</strong> Calculate <span class="note-formula">36 &times; 25</span> quickly.</p>
          <p><strong>Solution:</strong> Since <span class="note-formula">4 &times; 25 = 100</span>, split <span class="note-formula">36 = 9 &times; 4</span> &rarr; <span class="note-formula">9 &times; (4 &times; 25) = 9 &times; 100 = 900</span>!</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember the Place-Holder Zero!</span>
          <p>In standard column multiplication, when multiplying by the <strong>tens digit</strong>, always place a <span class="note-formula">0</span> in the ones place of the second row!</p>
        </div>
      `,
      questions: [
        {
          text: "A dairy packs 24 milk pouches in 1 crate. How many pouches are in 35 crates?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "740" },
            { id: "b", text: "820" },
            { id: "c", text: "840" },
            { id: "d", text: "960" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "24 x 35 = 24 x (30 + 5) = 720 + 120 = 840 pouches.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Any number multiplied by 0 gives 0.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "By the zero property of multiplication, a x 0 = 0 for every number a.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is 48 x 25?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1,000" },
            { id: "b", text: "1,200" },
            { id: "c", text: "1,250" },
            { id: "d", text: "1,400" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "48 = 12 x 4, and 4 x 25 = 100, so 12 x 100 = 1,200.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL expressions equal to 360:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "18 x 20" },
            { id: "b", text: "15 x 24" },
            { id: "c", text: "12 x 30" },
            { id: "d", text: "25 x 14" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "18x20 = 360, 15x24 = 360, 12x30 = 360. Meanwhile 25x14 = 350.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "One cow gives 14 litres of milk per day. How much milk do 28 cows give in one day?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "382 litres" },
            { id: "b", text: "392 litres" },
            { id: "c", text: "402 litres" },
            { id: "d", text: "292 litres" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Using the box split: 28 x (10 + 4) = 280 + 112 = 392 litres.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A dairy sells 125 litres of milk daily at ₹56 per litre. What is its daily income?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹6,500" },
            { id: "b", text: "₹7,000" },
            { id: "c", text: "₹7,250" },
            { id: "d", text: "₹6,250" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "125 x (50 + 6) = (125 x 50) + (125 x 6) = 6,250 + 750 = ₹7,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Use the shortcut 4 x 25 = 100 to find 36 x 25 quickly:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "800" },
            { id: "b", text: "900" },
            { id: "c", text: "925" },
            { id: "d", text: "1,000" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Split 36 = 9 x 4, then 9 x (4 x 25) = 9 x 100 = 900.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In standard column multiplication, when multiplying by the tens digit in the second row, you must put a 0 placeholder in the ones place.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Because the tens digit actually represents multiples of 10, placing a 0 in the ones place keeps place values aligned.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL expressions that are equal to 384:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "24 x 16" },
            { id: "b", text: "(20 + 4) x (10 + 6)" },
            { id: "c", text: "200 + 120 + 40 + 24" },
            { id: "d", text: "(24 x 10) + 6" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "24 x 16 = (20+4)x(10+6) = 200+120+40+24 = 384; meanwhile (24 x 10) + 6 = 246.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Shapes and Patterns",
      description:
        "Maths Mela Ch. 7 — 2D polygons, 3D solids and nets, tessellations, magic squares, and growing number patterns.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>From honeycomb hexagons to folding cardboard boxes, geometry and patterns are hidden everywhere! <strong>"Shapes and Patterns"</strong> explores 2D polygons, 3D nets, floor tilings, and clever number patterns.</p>

        <h2>2. 2D Polygons & 3D Nets Reference</h2>
        <table>
          <thead>
            <tr>
              <th>3D Solid</th>
              <th>Faces</th>
              <th>Edges</th>
              <th>Vertices</th>
              <th>2D Net Shapes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cube (Dice)</td>
              <td>6</td>
              <td>12</td>
              <td>8</td>
              <td>6 identical squares</td>
            </tr>
            <tr>
              <td>Cuboid (Matchbox)</td>
              <td>6</td>
              <td>12</td>
              <td>8</td>
              <td>6 rectangles (opposite pairs equal)</td>
            </tr>
            <tr>
              <td>Cylinder (Tin can)</td>
              <td>3 (2 flat + 1 curved)</td>
              <td>2 curved</td>
              <td>0</td>
              <td>1 rectangle + 2 circles</td>
            </tr>
            <tr>
              <td>Square Pyramid</td>
              <td>5</td>
              <td>8</td>
              <td>5</td>
              <td>1 square + 4 triangles</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Number Pattern Rule</span>
          <p><strong>Problem:</strong> Find the next two numbers in: <span class="note-formula">2, 5, 10, 17, 26, ___, ___</span></p>
          <p><strong>Solution:</strong> Look at the differences: <span class="note-formula">+3, +5, +7, +9</span> (consecutive odd numbers!). Next differences are <span class="note-formula">+11</span> and <span class="note-formula">+13</span> &rarr; <span class="note-formula">26 + 11 = 37</span>, <span class="note-formula">37 + 13 = 50</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Opposite Faces on a Standard Dice</span>
          <p><strong>Problem:</strong> On a standard dice net, opposite faces always add up to <span class="note-formula">7</span>. Which number sits opposite <strong>2</strong>, and which sits opposite <strong>6</strong>?</p>
          <p><strong>Solution:</strong> Opposite 2 is <span class="note-formula">7 - 2 = 5</span>; opposite 6 is <span class="note-formula">7 - 6 = 1</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Magic Triangle / Square Check</span>
          <p><strong>Problem:</strong> In a 3&times;3 magic square using 1 to 9, each row, column, and diagonal sums to <span class="note-formula">15</span>. If the top row is <span class="note-formula">8, 1, ___</span>, find the missing corner.</p>
          <p><strong>Solution:</strong> <span class="note-formula">15 - (8 + 1) = 6</span>.</p>
        </div>

        <h2>4. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Euler Check for Flat-Faced Solids</span>
          <p>For cubes, cuboids, and pyramids: <span class="note-formula">Faces + Vertices - Edges = 2</span> (for a cube: <span class="note-formula">6 + 8 - 12 = 2</span>).</p>
        </div>
      `,
      questions: [
        {
          text: "How many faces, edges, and vertices does a cube have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 faces, 12 edges, 8 vertices" },
            { id: "b", text: "4 faces, 8 edges, 6 vertices" },
            { id: "c", text: "6 faces, 8 edges, 12 vertices" },
            { id: "d", text: "8 faces, 12 edges, 6 vertices" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A cube has 6 square faces, 12 straight edges, and 8 corner vertices.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A net made of 6 identical squares can fold into a closed cube.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A cube has 6 square faces, so valid arrangements of 6 squares (such as a cross net) fold into a cube.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the next number in the pattern: 1, 4, 9, 16, 25, ___",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30" },
            { id: "b", text: "32" },
            { id: "c", text: "36" },
            { id: "d", text: "49" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "These are square numbers: 1x1, 2x2, 3x3, 4x4, 5x5, so next is 6x6 = 36.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL shapes that are polygons (closed shapes with straight sides only):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Triangle" },
            { id: "b", text: "Hexagon" },
            { id: "c", text: "Circle" },
            { id: "d", text: "Pentagon" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Triangles, pentagons, and hexagons have straight sides; a circle has a curved boundary and is not a polygon.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a standard dice net, opposite faces always add up to 7. Which numbers sit opposite 2 and 6 respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5 and 1" },
            { id: "b", text: "4 and 2" },
            { id: "c", text: "3 and 1" },
            { id: "d", text: "5 and 2" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Opposite 2 is 7 - 2 = 5, and opposite 6 is 7 - 6 = 1.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the next TWO numbers in this pattern: 2, 5, 10, 17, 26, ___, ___",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "35, 46" },
            { id: "b", text: "37, 50" },
            { id: "c", text: "36, 49" },
            { id: "d", text: "38, 51" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The differences are consecutive odd numbers (+3, +5, +7, +9), so the next steps are +11 (26 + 11 = 37) and +13 (37 + 13 = 50).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a 3x3 magic square using digits 1 to 9 where every row, column, and diagonal sums to 15, if the top row is 8, 1, ___, what is the missing corner number?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "5" },
            { id: "c", text: "6" },
            { id: "d", text: "7" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Since the row sum is 15, the missing corner is 15 - (8 + 1) = 15 - 9 = 6.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A cylinder (like a tin can) has 3 faces (2 flat circular faces and 1 curved face) and 0 vertices.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! A cylinder has 2 flat circular faces + 1 curved surface, 2 curved edges, and 0 sharp corners (vertices).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about 3D solids, nets, and Euler's check (Faces + Vertices - Edges = 2):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A cuboid has 6 rectangular faces, 12 edges, and 8 vertices" },
            { id: "b", text: "A square pyramid has 5 faces (1 square + 4 triangles), 8 edges, and 5 vertices" },
            { id: "c", text: "For a cube, Faces + Vertices - Edges = 6 + 8 - 12 = 2" },
            { id: "d", text: "The 2D net of a cylinder is made of 6 identical squares" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Cuboid, square pyramid, and Euler's formula for a cube are accurate; a cylinder's net is 1 rectangle + 2 circles (6 identical squares fold into a cube).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Weight and Capacity",
      description:
        "Maths Mela Ch. 8 — Mass (kg, g) and volume/capacity (L, mL); balancing weights, fractional packs, and word problems.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>At a grocery shop or pharmacy, solids are weighed in <strong>kilograms (kg) and grams (g)</strong> while liquids are measured in <strong>litres (L) and millilitres (mL)</strong>. Chapter 8 builds fluency in converting, combining, and comparing weights and capacities.</p>

        <h2>2. Conversion Reference Table</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Base-1000 Rules</span>
          <p><span class="note-formula">1 kg = 1,000 g</span> &nbsp;|&nbsp; <span class="note-formula">1 L = 1,000 mL</span></p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Fraction</th>
              <th>Weight in Grams</th>
              <th>Capacity in Millilitres</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">1/2</span></td>
              <td><span class="note-formula">500 g</span></td>
              <td><span class="note-formula">500 mL</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">1/4</span></td>
              <td><span class="note-formula">250 g</span></td>
              <td><span class="note-formula">250 mL</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">3/4</span></td>
              <td><span class="note-formula">750 g</span></td>
              <td><span class="note-formula">750 mL</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">1/5</span></td>
              <td><span class="note-formula">200 g</span></td>
              <td><span class="note-formula">200 mL</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Filling Bottles from a Jug</span>
          <p><strong>Problem:</strong> A water container holds <span class="note-formula">4 L 500 mL</span> of juice. How many <span class="note-formula">250 mL</span> glasses can be filled completely?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Convert to mL: <span class="note-formula">4 L 500 mL = 4,500 mL</span>.</li>
            <li>Divide by 250 mL: <span class="note-formula">4,500 &divide; 250 = 18 glasses</span> (since 4 glasses = 1,000 mL, 4 L = 16 glasses + 2 glasses for 500 mL).</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Balancing a Pan Scale</span>
          <p><strong>Problem:</strong> A shopkeeper places <span class="note-formula">1 kg 750 g</span> of rice on the left pan. He only has <span class="note-formula">1 kg</span>, <span class="note-formula">500 g</span>, <span class="note-formula">200 g</span>, and <span class="note-formula">50 g</span> weights. Which weights balance the pan?</p>
          <p><strong>Solution:</strong> <span class="note-formula">1 kg + 500 g + 200 g + 50 g = 1 kg 750 g</span> — all four weights together balance it!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Weight Difference</span>
          <p><strong>Problem:</strong> A school bag weighs <span class="note-formula">3 kg 400 g</span>. After removing a <span class="note-formula">650 g</span> dictionary, what is the new weight?</p>
          <p><strong>Solution:</strong> Convert <span class="note-formula">3 kg 400 g = 3,400 g</span> &rarr; <span class="note-formula">3,400 - 650 = 2,750 g = 2 kg 750 g</span>.</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Heavier vs Bigger Volume</span>
          <p>1 kg of cotton and 1 kg of iron have the <strong>exact same weight (1 kg)</strong>, even though cotton takes up much more space!</p>
        </div>
      `,
      questions: [
        {
          text: "How many 250 mL cups fill a 2-litre bottle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "6" },
            { id: "c", text: "8" },
            { id: "d", text: "10" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "2 L = 2,000 mL; 2,000 / 250 = 8 cups.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "1 kg of iron is heavier than 1 kg of cotton.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Both weigh 1 kg (1,000 g), so their weights are equal; cotton simply occupies larger volume.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Express 3 L 40 mL in millilitres:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "340 mL" },
            { id: "b", text: "3,040 mL" },
            { id: "c", text: "3,400 mL" },
            { id: "d", text: "30,040 mL" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "3 L = 3,000 mL, plus 40 mL = 3,040 mL.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL combinations that add up to exactly 1 kg (1,000 g):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "500 g + 500 g" },
            { id: "b", text: "750 g + 250 g" },
            { id: "c", text: "600 g + 300 g + 100 g" },
            { id: "d", text: "450 g + 450 g" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "500+500 = 1,000; 750+250 = 1,000; 600+300+100 = 1,000. Meanwhile 450+450 = 900 g.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A container holds 4 L 500 mL of juice. How many 250 mL glasses can be filled completely from it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "16 glasses" },
            { id: "b", text: "18 glasses" },
            { id: "c", text: "20 glasses" },
            { id: "d", text: "14 glasses" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "4 L 500 mL = 4,500 mL. Since 4 glasses = 1,000 mL, 4,500 / 250 = 18 glasses.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A school bag weighs 3 kg 400 g. After taking out a 650 g dictionary, what is the new weight of the bag?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 kg 650 g" },
            { id: "b", text: "2 kg 750 g" },
            { id: "c", text: "2 kg 850 g" },
            { id: "d", text: "3 kg 250 g" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "3 kg 400 g = 3,400 g. Subtracting 650 g gives 2,750 g = 2 kg 750 g.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A shopkeeper needs to balance 1 kg 750 g of rice on a pan scale using only 1 kg, 500 g, 200 g, and 50 g weights (each used at most once). Which weights balance the pan?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 kg + 500 g + 200 g" },
            { id: "b", text: "1 kg + 500 g + 200 g + 50 g" },
            { id: "c", text: "1 kg + 500 g + 50 g" },
            { id: "d", text: "500 g + 200 g + 50 g" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "1,000 g + 500 g + 200 g + 50 g = 1,750 g = 1 kg 750 g — all four weights together balance it!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Three-quarters of a litre (3/4 L) equals 750 mL.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! 1/4 L = 250 mL, so 3/4 L = 3 x 250 mL = 750 mL.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL exact conversions of weights and capacities:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1/2 kg = 500 g" },
            { id: "b", text: "1/5 L = 200 mL" },
            { id: "c", text: "2 kg 250 g = 2,250 g" },
            { id: "d", text: "1/4 kg = 400 g" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "1/2 kg = 500 g, 1/5 L = 200 mL, and 2 kg 250 g = 2,250 g; meanwhile 1/4 kg = 250 g, not 400 g.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Coconut Farm",
      description:
        "Maths Mela Ch. 9 — Division as equal sharing & grouping, long division, remainders, and verifying division.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>In <strong>"Coconut Farm"</strong>, farmers harvest hundreds of coconuts and pack them equally into sacks, baskets, and trucks. Division helps us share fairly and find out how many full groups we can make—and how many items are left over as the <strong>remainder</strong>!</p>

        <h2>2. Division Formula & Remainder Rule</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Verification Formula</span>
          <p><span class="note-formula">Dividend = (Divisor &times; Quotient) + Remainder</span></p>
          <p><strong>Important Rule:</strong> The remainder is always strictly smaller than the divisor (<span class="note-formula">0 &le; Remainder &lt; Divisor</span>).</p>
        </div>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Packing Sacks with a Remainder</span>
          <p><strong>Problem:</strong> A farm harvests <span class="note-formula">856 coconuts</span> and packs <span class="note-formula">12 coconuts</span> in each sack. How many full sacks are packed, and how many coconuts remain?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Divide <span class="note-formula">856 &divide; 12</span>: <span class="note-formula">12 &times; 70 = 840</span>; remaining = <span class="note-formula">856 - 840 = 16</span>.</li>
            <li>From 16, <span class="note-formula">12 &times; 1 = 12</span>; leftover = <span class="note-formula">16 - 12 = 4</span>.</li>
            <li>Quotient = <span class="note-formula">70 + 1 = 71 full sacks</span>; Remainder = <strong>4 coconuts</strong>.</li>
            <li><strong>Check:</strong> <span class="note-formula">12 &times; 71 + 4 = 852 + 4 = 856</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Interpreting Remainders in Real Life</span>
          <p><strong>Problem:</strong> <span class="note-formula">142 students</span> go on a picnic in vans that seat <span class="note-formula">8 students</span> each. How many vans are needed so no student is left behind?</p>
          <p><strong>Solution:</strong> <span class="note-formula">142 &divide; 8 = 17</span> remainder <span class="note-formula">6</span>. Since the remaining 6 students also need transport, we need <span class="note-formula">17 + 1 = 18 vans</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Finding the Dividend</span>
          <p><strong>Problem:</strong> When a number is divided by 9, the quotient is 24 and the remainder is 5. Find the number.</p>
          <p><strong>Solution:</strong> <span class="note-formula">Dividend = (9 &times; 24) + 5 = 216 + 5 = 221</span>.</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Zero in the Quotient!</span>
          <p>In <span class="note-formula">618 &divide; 6</span>, <span class="note-formula">6 &divide; 6 = 1</span>, then bring down 1 (cannot divide by 6 &rarr; write <strong>0</strong> in tens place!), then bring down 8 &rarr; <span class="note-formula">18 &divide; 6 = 3</span>. Answer is <span class="note-formula">103</span>, NOT 13!</p>
        </div>
      `,
      questions: [
        {
          text: "What is 824 divided by 8?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "13" },
            { id: "b", text: "103" },
            { id: "c", text: "130" },
            { id: "d", text: "104" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "800 / 8 = 100 and 24 / 8 = 3, so 824 / 8 = 103.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When dividing any number by 7, the remainder can be 9.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A remainder must always be strictly less than the divisor (so for divisor 7, possible remainders are 0 to 6).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A gardener has 95 saplings and plants 6 in each row. How many rows are full and how many saplings are left over?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "15 full rows, 5 left over" },
            { id: "b", text: "16 full rows, 1 left over" },
            { id: "c", text: "14 full rows, 11 left over" },
            { id: "d", text: "15 full rows, 0 left over" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "6 x 15 = 90, and 95 - 90 = 5 left over.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that are true for Dividend = 50, Divisor = 8:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Quotient is 6" },
            { id: "b", text: "Remainder is 2" },
            { id: "c", text: "(8 x 6) + 2 = 50" },
            { id: "d", text: "Remainder is 10" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "50 = 8 x 6 + 2, so quotient = 6 and remainder = 2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A farm harvests 856 coconuts and packs 12 coconuts in each sack. How many full sacks are packed, and how many coconuts remain?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "70 full sacks, 16 remaining" },
            { id: "b", text: "71 full sacks, 4 remaining" },
            { id: "c", text: "72 full sacks, 2 remaining" },
            { id: "d", text: "61 full sacks, 4 remaining" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "12 x 71 = 852, and 856 - 852 = 4 coconuts remaining (check: 0 <= 4 < 12).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "142 students go on a picnic in vans that seat 8 students each. What is the MINIMUM number of vans needed so every student gets a seat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "17 vans" },
            { id: "b", text: "18 vans" },
            { id: "c", text: "19 vans" },
            { id: "d", text: "16 vans" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "142 / 8 = 17 remainder 6. Because the remaining 6 students also need a van, 17 + 1 = 18 vans are required.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When a number is divided by 9, the quotient is 24 and the remainder is 5. What is the number (Dividend)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "216" },
            { id: "b", text: "221" },
            { id: "c", text: "225" },
            { id: "d", text: "198" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Dividend = (Divisor x Quotient) + Remainder = (9 x 24) + 5 = 216 + 5 = 221.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Dividing 618 by 6 gives a quotient of 13.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! 6 / 6 = 1, bringing down 1 cannot be divided by 6 so we write 0 in the tens place, and 18 / 6 = 3. The exact answer is 103!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true division rules and checks:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The remainder is always strictly smaller than the divisor (0 <= Remainder < Divisor)" },
            { id: "b", text: "Dividend = (Divisor x Quotient) + Remainder" },
            { id: "c", text: "If Remainder = 0, the divisor divides the dividend completely" },
            { id: "d", text: "When dividing a number by 12, you can have a remainder of 14" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Remainders must always be less than the divisor (so dividing by 12 can only leave remainders 0 through 11).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Symmetrical Designs",
      description:
        "Maths Mela Ch. 10 — Line symmetry (mirror halves), mirror letters/digits, and rotational turn symmetry (1/2 turn, 1/4 turn).",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Rangoli art, butterfly wings, traditional carpets, and temple carvings look harmonious because of <strong>symmetry</strong>! Chapter 10 teaches two powerful ideas: <strong>mirror (line) symmetry</strong> and <strong>rotational (turn) symmetry</strong>.</p>

        <h2>2. Line Symmetry vs Turn Symmetry</h2>
        <table>
          <thead>
            <tr>
              <th>Shape / Letter</th>
              <th>Lines of Symmetry</th>
              <th>Rotational (Turn) Symmetry</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Square</td>
              <td>4 lines</td>
              <td>Looks same after 1/4, 1/2, 3/4, and full turn</td>
            </tr>
            <tr>
              <td>Rectangle (non-square)</td>
              <td>2 lines (NOT diagonals!)</td>
              <td>Looks same after 1/2 turn</td>
            </tr>
            <tr>
              <td>Equilateral Triangle</td>
              <td>3 lines</td>
              <td>Looks same after 1/3 turn</td>
            </tr>
            <tr>
              <td>Letters A, M, T, V</td>
              <td>1 vertical line</td>
              <td>Only after full turn</td>
            </tr>
            <tr>
              <td>Letters H, I, O, X</td>
              <td>2+ lines</td>
              <td>Looks same after 1/2 turn</td>
            </tr>
            <tr>
              <td>Letters N, S, Z</td>
              <td>0 lines of mirror symmetry!</td>
              <td>Looks same after 1/2 turn!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Diagonal of a Rectangle</span>
          <p><strong>Problem:</strong> Is the diagonal of a non-square rectangle a line of symmetry?</p>
          <p><strong>Solution:</strong> <strong>No!</strong> If you fold a rectangular sheet of paper along its diagonal, the two corners stick out and do not overlap. Only a square has diagonal lines of symmetry.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Half-Turn Numbers</span>
          <p><strong>Problem:</strong> Which 2-digit numbers look identical when turned upside down (1/2 turn) using block digits like 0, 1, 8? (e.g., 11, 88, 69, 96)</p>
          <p><strong>Solution:</strong> <span class="note-formula">11, 88, 69, 96</span>! Notice 6 turned upside down becomes 9, so 69 &rarr; 69 after a 1/2 turn.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Ceiling Fan Blades</span>
          <p><strong>Problem:</strong> A ceiling fan has 3 identical blades evenly spaced. Which turn makes it look identical?</p>
          <p><strong>Solution:</strong> <span class="note-formula">1/3 turn</span> (<span class="note-formula">360&deg; &divide; 3 = 120&deg;</span>).</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Mirror Symmetry vs Turn Symmetry</span>
          <p>Letters like <strong>S</strong> and <strong>Z</strong> have <strong>zero</strong> lines of mirror symmetry, yet they look identical after a <strong>1/2 turn</strong>!</p>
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
            { id: "d", text: "6" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A square has 4 lines of symmetry: 1 vertical, 1 horizontal, and 2 diagonals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A rectangle (that is not a square) has 4 lines of symmetry including its two diagonals.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Folding a non-square rectangle along a diagonal does not match the two halves; it has only 2 lines of symmetry (horizontal and vertical).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which capital letter looks the SAME after a half (1/2) turn even though it has NO line of mirror symmetry?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A" },
            { id: "b", text: "S" },
            { id: "c", text: "M" },
            { id: "d", text: "T" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Rotating 'S' by 180° (1/2 turn) produces the exact same 'S', though it cannot be folded into mirror halves.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL shapes/objects that look identical after a 1/4 turn (90°):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A square" },
            { id: "b", text: "A 4-bladed windmill with identical blades" },
            { id: "c", text: "A circle" },
            { id: "d", text: "A non-square rectangle" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A square, a symmetrical 4-bladed windmill, and a circle all look unchanged after a 1/4 turn. A non-square rectangle needs a 1/2 turn.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A ceiling fan has 3 identical blades spaced evenly around its centre. Which turn makes it look identical?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1/2 turn (180°)" },
            { id: "b", text: "1/3 turn (120°)" },
            { id: "c", text: "1/4 turn (90°)" },
            { id: "d", text: "1/6 turn (60°)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Three evenly spaced blades rotate into each other after a 1/3 turn (360° / 3 = 120°).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which set lists ONLY 2-digit numbers that look identical when turned upside down (1/2 turn) using block digits?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11, 88, 69, 96" },
            { id: "b", text: "12, 34, 56, 78" },
            { id: "c", text: "22, 44, 66, 99" },
            { id: "d", text: "10, 20, 30, 40" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Block digits 1 and 8 stay unchanged upside down, while 6 becomes 9 and 9 becomes 6, so 11, 88, 69, and 96 look identical after a 1/2 turn!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How many lines of mirror symmetry does an equilateral triangle have, and what turn makes it look identical?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 line of symmetry; 1/2 turn" },
            { id: "b", text: "2 lines of symmetry; 1/4 turn" },
            { id: "c", text: "3 lines of symmetry; 1/3 turn" },
            { id: "d", text: "4 lines of symmetry; 1/4 turn" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "An equilateral triangle has 3 equal sides and angles, giving 3 lines of symmetry and 1/3 turn rotational symmetry.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Folding a non-square rectangular sheet of paper along its diagonal causes the two halves to overlap each other perfectly.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! When folded along a diagonal, the corners of a non-square rectangle stick out and do not overlap; only a square has diagonal symmetry lines.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true symmetry statements for capital letters:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Letters A, M, T, and V each have 1 vertical line of mirror symmetry" },
            { id: "b", text: "Letters H, I, O, and X have at least 2 lines of symmetry and look the same after a 1/2 turn" },
            { id: "c", text: "Letters N, S, and Z have 0 lines of mirror symmetry yet look the same after a 1/2 turn" },
            { id: "d", text: "Letter S has 2 lines of mirror symmetry" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A/M/T/V have 1 vertical line, H/I/O/X have 2+ lines + half-turn symmetry, and N/S/Z have 0 mirror lines but 1/2-turn symmetry.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Grandmother's Quilt",
      description:
        "Maths Mela Ch. 11 — Area by counting unit squares, perimeter as boundary length, and rectangle/square formulas.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>When Grandmother stitches square patches together to make a warm quilt and adds a decorative lace border around the edge, she uses two essential geometric measures: <strong>Area</strong> (number of square patches inside) and <strong>Perimeter</strong> (length of lace around the boundary)!</p>

        <h2>2. Area & Perimeter Formula Table</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Definitions & Units</span>
          <ul>
            <li><strong>Perimeter:</strong> Total length of the outer boundary (measured in <span class="note-formula">cm, m</span>).</li>
            <li><strong>Area:</strong> Surface space enclosed inside (measured in <span class="note-formula">sq. cm, sq. m</span>).</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Shape</th>
              <th>Perimeter Formula</th>
              <th>Area Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rectangle (length L, breadth B)</td>
              <td><span class="note-formula">2 &times; (L + B)</span></td>
              <td><span class="note-formula">L &times; B</span></td>
            </tr>
            <tr>
              <td>Square (side S)</td>
              <td><span class="note-formula">4 &times; S</span></td>
              <td><span class="note-formula">S &times; S</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Quilt Area & Lace Border</span>
          <p><strong>Problem:</strong> A rectangular quilt is <span class="note-formula">12 m</span> long and <span class="note-formula">8 m</span> wide (Wait—a room carpet!). Let's take a bed quilt <span class="note-formula">200 cm</span> long and <span class="note-formula">150 cm</span> wide. Find its area and border length.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><strong>Area</strong> = <span class="note-formula">200 &times; 150 = 30,000 sq. cm</span> (or <span class="note-formula">2 m &times; 1.5 m = 3 sq. m</span>).</li>
            <li><strong>Perimeter (Lace needed)</strong> = <span class="note-formula">2 &times; (200 + 150) = 2 &times; 350 = 700 cm = 7 m</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Same Area, Different Perimeters!</span>
          <p><strong>Problem:</strong> Arrange 12 unit squares (each 1 cm &times; 1 cm) into two different rectangles: <span class="note-formula">12 &times; 1</span> and <span class="note-formula">4 &times; 3</span>. Compare their areas and perimeters.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Both have the <strong>same area = 12 sq. cm</strong>.</li>
            <li>Perimeter of <span class="note-formula">12 &times; 1</span> = <span class="note-formula">2 &times; (12 + 1) = 26 cm</span>.</li>
            <li>Perimeter of <span class="note-formula">4 &times; 3</span> = <span class="note-formula">2 &times; (4 + 3) = 14 cm</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Finding Side from Perimeter</span>
          <p><strong>Problem:</strong> A square cushion cover has a boundary of <span class="note-formula">64 cm</span>. Find the length of one side and its area.</p>
          <p><strong>Solution:</strong> Side <span class="note-formula">S = 64 &divide; 4 = 16 cm</span>. Area = <span class="note-formula">16 &times; 16 = 256 sq. cm</span>.</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Unit Check!</span>
          <p>Perimeter is always in linear units (<span class="note-formula">cm, m</span>) while Area is always in <strong>square units</strong> (<span class="note-formula">sq. cm, sq. m</span>).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Grandmother's Quilt — Area & Perimeter Formula Sheet",
          description: "Quick formulas for rectangles, squares, and grid counting.",
          htmlContent: `
            <h2>Area & Perimeter Quick Sheet</h2>
            <ul>
              <li><strong>Rectangle Perimeter:</strong> <span class="note-formula">2 &times; (L + B)</span></li>
              <li><strong>Rectangle Area:</strong> <span class="note-formula">L &times; B</span></li>
              <li><strong>Square Perimeter:</strong> <span class="note-formula">4 &times; Side</span> | <strong>Side</strong> = <span class="note-formula">Perimeter &divide; 4</span></li>
              <li><strong>Square Area:</strong> <span class="note-formula">Side &times; Side</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A rectangular garden is 15 m long and 10 m wide. How much fencing is needed around its boundary?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "25 m" },
            { id: "b", text: "50 m" },
            { id: "c", text: "150 m" },
            { id: "d", text: "300 m" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Fencing goes along the perimeter: 2 x (15 + 10) = 2 x 25 = 50 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two rectangles with the same area always have the exact same perimeter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "For example, 12x1 and 4x3 both have area 12 sq. cm, but their perimeters are 26 cm and 14 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A square tile has a perimeter of 36 cm. What is its area?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9 sq. cm" },
            { id: "b", text: "36 sq. cm" },
            { id: "c", text: "81 sq. cm" },
            { id: "d", text: "144 sq. cm" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Side = 36 / 4 = 9 cm; Area = 9 x 9 = 81 sq. cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL shapes whose area equals 24 sq. cm:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rectangle of 6 cm x 4 cm" },
            { id: "b", text: "Rectangle of 8 cm x 3 cm" },
            { id: "c", text: "Rectangle of 12 cm x 2 cm" },
            { id: "d", text: "Square of side 6 cm" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "6x4=24, 8x3=24, 12x2=24; a square of side 6 cm has area 6x6 = 36 sq. cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A rectangular bed quilt is 200 cm long and 150 cm wide. How much lace border (perimeter) is needed around all four edges?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "350 cm" },
            { id: "b", text: "550 cm" },
            { id: "c", text: "700 cm (7 m)" },
            { id: "d", text: "30,000 cm" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Perimeter = 2 x (L + B) = 2 x (200 + 150) = 2 x 350 = 700 cm = 7 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "12 unit squares (each 1 cm x 1 cm) are arranged into two rectangles: 12 x 1 and 4 x 3. How much LARGER is the perimeter of the 12 x 1 rectangle than the 4 x 3 rectangle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 cm larger" },
            { id: "b", text: "10 cm larger" },
            { id: "c", text: "12 cm larger" },
            { id: "d", text: "They have the same perimeter" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Perimeter of 12 x 1 = 2 x (12+1) = 26 cm. Perimeter of 4 x 3 = 2 x (4+3) = 14 cm. Difference = 26 - 14 = 12 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A square cushion cover has a boundary (perimeter) of 64 cm. What is its area?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "64 sq. cm" },
            { id: "b", text: "128 sq. cm" },
            { id: "c", text: "256 sq. cm" },
            { id: "d", text: "32 sq. cm" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Side S = 64 / 4 = 16 cm. Area = S x S = 16 x 16 = 256 sq. cm.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Perimeter is always measured in square units (like sq. cm), whereas Area is measured in linear units (like cm).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! It is the opposite: Perimeter is boundary length in linear units (cm, m), while Area is surface space in square units (sq. cm, sq. m).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements for a rectangular quilt measuring 2 m long and 1.5 m wide (200 cm x 150 cm):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Its area is 3 sq. m (or 30,000 sq. cm)" },
            { id: "b", text: "Its perimeter is 7 m (or 700 cm)" },
            { id: "c", text: "Perimeter measures the outer boundary, whereas Area measures the enclosed surface inside" },
            { id: "d", text: "Its area equals 2 x (200 + 150) = 700 sq. cm" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Area = 200 x 150 = 30,000 sq. cm = 3 sq. m, and Perimeter = 700 cm = 7 m; 2 x (L+B) calculates Perimeter, not Area.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Racing Seconds",
      description:
        "Maths Mela Ch. 12 — Seconds, minutes, hours, 12-hour vs 24-hour clock, and elapsed time calculations.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>In a 100-metre sprint, a fraction of a minute decides the winner! <strong>"Racing Seconds"</strong> introduces the smallest everyday clock unit—<strong>seconds</strong>—alongside converting time units, reading 24-hour railway timetables, and finding elapsed durations.</p>

        <h2>2. Time Units & 24-Hour Clock</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Time Relationships</span>
          <ul>
            <li><span class="note-formula">1 minute = 60 seconds</span></li>
            <li><span class="note-formula">1 hour = 60 minutes = 3,600 seconds</span></li>
            <li><span class="note-formula">1 day = 24 hours</span></li>
          </ul>
          <p><strong>24-Hour Rule:</strong> For afternoon/evening times from 1:00 p.m. to 11:59 p.m., <strong>add 12</strong> to the hours (e.g., <span class="note-formula">4:30 p.m. = 16:30 hours</span>).</p>
        </div>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Converting Minutes & Seconds</span>
          <p><strong>Problem:</strong> A runner finishes a race in <span class="note-formula">145 seconds</span>. Express this in minutes and seconds.</p>
          <p><strong>Solution:</strong> Divide by 60: <span class="note-formula">145 &divide; 60 = 2</span> remainder <span class="note-formula">25</span> &rarr; <strong>2 minutes 25 seconds</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Elapsed Time on a Journey</span>
          <p><strong>Problem:</strong> A bus leaves at <span class="note-formula">10:40 a.m.</span> and reaches at <span class="note-formula">2:15 p.m.</span> How long did the trip take?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>From 10:40 a.m. to 11:00 a.m. = <strong>20 minutes</strong>.</li>
            <li>From 11:00 a.m. to 2:00 p.m. = <strong>3 hours</strong>.</li>
            <li>From 2:00 p.m. to 2:15 p.m. = <strong>15 minutes</strong>.</li>
            <li>Total duration = <span class="note-formula">3 hours 35 minutes</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Railway 24-Hour Clock</span>
          <p><strong>Problem:</strong> A train ticket shows departure <span class="note-formula">19:45</span>. Write this in 12-hour a.m./p.m. format.</p>
          <p><strong>Solution:</strong> Subtract 12 from 19: <span class="note-formula">19 - 12 = 7</span> &rarr; <span class="note-formula">7:45 p.m.</span></p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Base 60, Not Base 100!</span>
          <p>Never subtract time as decimals! An hour has <strong>60 minutes</strong>, so borrowing 1 hour adds <strong>60 minutes</strong>, not 100.</p>
        </div>
      `,
      questions: [
        {
          text: "How many seconds are there in 3 minutes 20 seconds?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "120 seconds" },
            { id: "b", text: "200 seconds" },
            { id: "c", text: "320 seconds" },
            { id: "d", text: "180 seconds" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "3 x 60 = 180 seconds; 180 + 20 = 200 seconds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "5:30 p.m. on a 24-hour clock is written as 17:30 hours.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "5 + 12 = 17, so 5:30 p.m. = 17:30 hours.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A movie starts at 3:45 p.m. and ends at 6:10 p.m. How long is the movie?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 hours 15 minutes" },
            { id: "b", text: "2 hours 25 minutes" },
            { id: "c", text: "2 hours 35 minutes" },
            { id: "d", text: "3 hours 25 minutes" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "3:45 to 4:00 (15 min) + 4:00 to 6:00 (2 hr) + 10 min = 2 hours 25 minutes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct time equivalents:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1/4 hour = 15 minutes" },
            { id: "b", text: "1/2 minute = 30 seconds" },
            { id: "c", text: "3/4 hour = 45 minutes" },
            { id: "d", text: "1 hour = 1,000 seconds" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "60/4 = 15 min; 60/2 = 30 sec; 3x15 = 45 min. One hour equals 60 x 60 = 3,600 seconds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A sprinter finishes a race in 145 seconds. Express this time in minutes and seconds:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 minute 45 seconds" },
            { id: "b", text: "2 minutes 15 seconds" },
            { id: "c", text: "2 minutes 25 seconds" },
            { id: "d", text: "3 minutes 5 seconds" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Divide by 60: 145 / 60 = 2 minutes with a remainder of 25 seconds -> 2 minutes 25 seconds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A bus leaves at 10:40 a.m. and reaches its destination at 2:15 p.m. the same day. How long did the trip take?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 hours 25 minutes" },
            { id: "b", text: "3 hours 35 minutes" },
            { id: "c", text: "4 hours 15 minutes" },
            { id: "d", text: "3 hours 45 minutes" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "From 10:40 a.m. to 11:00 a.m. = 20 min; 11:00 a.m. to 2:00 p.m. = 3 hours; 2:00 p.m. to 2:15 p.m. = 15 min. Total = 3 hours 35 minutes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A railway ticket shows departure at 19:45 on the 24-hour clock. Write this time in 12-hour a.m./p.m. format:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7:45 a.m." },
            { id: "b", text: "7:45 p.m." },
            { id: "c", text: "9:45 p.m." },
            { id: "d", text: "8:45 p.m." },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Subtract 12 from 19: 19 - 12 = 7, giving 7:45 p.m.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When subtracting durations in hours and minutes, borrowing 1 hour adds 100 minutes because time uses Base 100.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Time uses Base 60 (1 hour = 60 minutes), so borrowing 1 hour adds 60 minutes, never 100.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about the 24-hour clock and time units:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "4:30 p.m. equals 16:30 hours on a 24-hour clock" },
            { id: "b", text: "1 day equals 24 hours" },
            { id: "c", text: "For afternoon/evening times from 1:00 p.m. to 11:59 p.m., add 12 to the hours to get 24-hour time" },
            { id: "d", text: "11:15 p.m. equals 21:15 hours" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "4:30 p.m. = 16:30, 1 day = 24 hours, and adding 12 converts p.m. hours (so 11:15 p.m. = 23:15, not 21:15).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Animal Jumps",
      description:
        "Maths Mela Ch. 13 — Skip jumping on a number line, multiples, common multiples (LCM), factors, and factor pairs.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Imagine a frog jumping 3 steps at a time and a rabbit jumping 4 steps at a time along a numbered stone path! Where will both land on the same stone? <strong>"Animal Jumps"</strong> turns skip-counting into a clear visual gateway to <strong>Multiples, Common Multiples, and Factors</strong>.</p>

        <h2>2. Multiples vs Factors</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Meaning</th>
              <th>Example (for 12)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Multiple</strong></td>
              <td>Number obtained by multiplying by 1, 2, 3, ...</td>
              <td><span class="note-formula">12, 24, 36, 48, ...</span> (infinite!)</td>
            </tr>
            <tr>
              <td><strong>Factor</strong></td>
              <td>Number that divides evenly with remainder 0</td>
              <td><span class="note-formula">1, 2, 3, 4, 6, 12</span> (finite!)</td>
            </tr>
            <tr>
              <td><strong>Common Multiple</strong></td>
              <td>Shared landing stone of two jumpers</td>
              <td>For 3 &amp; 4: <span class="note-formula">12, 24, 36, ...</span> (Smallest = 12)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Where Two Jumpers Meet</span>
          <p><strong>Problem:</strong> Starting at 0, a frog jumps <strong>4 steps</strong> and a kangaroo jumps <strong>6 steps</strong>. Find the first three stones where both land.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Frog lands on: <span class="note-formula">4, 8, 12, 16, 20, 24, 28, 32, 36, ...</span></li>
            <li>Kangaroo lands on: <span class="note-formula">6, 12, 18, 24, 30, 36, ...</span></li>
            <li>First three common landing stones: <span class="note-formula">12, 24, 36</span> (Smallest common multiple = <strong>12</strong>).</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Finding All Factors via Factor Pairs</span>
          <p><strong>Problem:</strong> List all factors of <span class="note-formula">24</span>.</p>
          <p><strong>Solution:</strong> Write all pairs multiplying to 24: <span class="note-formula">1&times;24, 2&times;12, 3&times;8, 4&times;6</span> &rarr; Factors of 24 are <strong>1, 2, 3, 4, 6, 8, 12, 24</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Highest Common Factor</span>
          <p><strong>Problem:</strong> Find the common factors of <span class="note-formula">18</span> and <span class="note-formula">24</span>.</p>
          <p><strong>Solution:</strong> Factors of 18: {1, 2, 3, 6, 9, 18}. Factors of 24: {1, 2, 3, 4, 6, 8, 12, 24}. Common factors: <strong>1, 2, 3, 6</strong> (Greatest = 6).</p>
        </div>

        <h2>4. Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Universal Facts</span>
          <p><strong>1</strong> is a factor of every number. Every non-zero number is both a factor and a multiple of <strong>itself</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "If a frog jumps 3 steps at a time and a rabbit jumps 5 steps at a time from 0, on which number will they BOTH land first?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8" },
            { id: "b", text: "10" },
            { id: "c", text: "15" },
            { id: "d", text: "30" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Multiples of 3: 3,6,9,12,15... Multiples of 5: 5,10,15... Their smallest common multiple is 15.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "1 is a factor of every whole number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Every whole number divided by 1 gives the number itself with remainder 0.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which list shows ALL factors of 16?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1, 2, 4, 8" },
            { id: "b", text: "1, 2, 4, 8, 16" },
            { id: "c", text: "2, 4, 8, 16" },
            { id: "d", text: "16, 32, 48, 64" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Factor pairs of 16 are 1x16, 2x8, 4x4, giving 1, 2, 4, 8, 16.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL common multiples of 4 and 6:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "12" },
            { id: "b", text: "18" },
            { id: "c", text: "24" },
            { id: "d", text: "36" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "12, 24, and 36 are divisible by both 4 and 6. 18 is divisible by 6 but not by 4.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Starting at 0, a frog jumps 4 steps at a time and a kangaroo jumps 6 steps at a time. On which FIRST THREE stones will both land?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4, 6, 12" },
            { id: "b", text: "12, 24, 36" },
            { id: "c", text: "6, 12, 18" },
            { id: "d", text: "8, 16, 24" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Multiples of 4: 4,8,12,16,20,24,28,32,36; Multiples of 6: 6,12,18,24,30,36. The first three shared stones are 12, 24, 36.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which list shows ALL factors of 24?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1, 2, 3, 4, 6, 8, 12, 24" },
            { id: "b", text: "2, 3, 4, 6, 8, 12" },
            { id: "c", text: "1, 2, 4, 6, 12, 24" },
            { id: "d", text: "24, 48, 72, 96" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Using factor pairs of 24 (1x24, 2x12, 3x8, 4x6) gives all 8 factors: 1, 2, 3, 4, 6, 8, 12, 24.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the greatest (highest) common factor of 18 and 24?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3" },
            { id: "b", text: "6" },
            { id: "c", text: "9" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Common factors of 18 {1,2,3,6,9,18} and 24 {1,2,3,4,6,8,12,24} are {1,2,3,6}, so the greatest common factor is 6.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Every non-zero whole number is both a factor and a multiple of itself.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! Because n x 1 = n and n / n = 1 (remainder 0), every non-zero number is both a factor and a multiple of itself.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements comparing Multiples and Factors:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Multiples of 12 (12, 24, 36, 48, ...) form an infinite list" },
            { id: "b", text: "Factors of 12 (1, 2, 3, 4, 6, 12) form a finite list" },
            { id: "c", text: "A factor divides a number evenly with remainder 0" },
            { id: "d", text: "The number 12 has only 2 multiples in total" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Multiples of any non-zero number are infinite, whereas its factors are finite and divide it with remainder 0.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Maps and Locations",
      description:
        "Maths Mela Ch. 14 — Cardinal directions (N, S, E, W), grid coordinates, landmarks, and interpreting map scales.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>Whether guiding a friend to your home or exploring a city tourist map, reading maps accurately requires understanding <strong>compass directions</strong>, <strong>landmarks</strong>, and <strong>map scale</strong>.</p>

        <h2>2. Directions & Map Scale Rules</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Compass Rose & Scale</span>
          <ul>
            <li>On standard maps: <strong>North</strong> is UP, <strong>South</strong> is DOWN, <strong>East</strong> is RIGHT, and <strong>West</strong> is LEFT.</li>
            <li>Between cardinal directions lie <strong>NE, NW, SE, SW</strong>.</li>
            <li><strong>Map Scale:</strong> Shrinks large ground distances onto paper, e.g., <span class="note-formula">1 cm on map = 200 m on ground</span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Using Map Scale</span>
          <p><strong>Problem:</strong> On a town map, the scale is <span class="note-formula">1 cm = 500 m</span>. The distance between the school and library on the map is <span class="note-formula">4.5 cm</span>. Find the actual ground distance.</p>
          <p><strong>Solution:</strong> <span class="note-formula">4.5 &times; 500 m = 2,250 m = 2 km 250 m</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Reverse Scale Calculation</span>
          <p><strong>Problem:</strong> Two gates are <span class="note-formula">1,500 m</span> apart on the ground. How many centimetres apart are they on a map with scale <span class="note-formula">1 cm = 300 m</span>?</p>
          <p><strong>Solution:</strong> <span class="note-formula">1,500 &divide; 300 = 5 cm</span> on the map.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Path & Relative Direction</span>
          <p><strong>Problem:</strong> If the Post Office is directly East of the Park, in which direction is the Park from the Post Office?</p>
          <p><strong>Solution:</strong> Reverse the direction: East reverses to <strong>West</strong>! So the Park is <strong>West</strong> of the Post Office.</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check "From" vs "To"!</span>
          <p>Read carefully: "Direction of A <strong>from B</strong>" means stand at <strong>B</strong> and look towards <strong>A</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "On a standard map, if North is at the top, which direction is to the right?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "West" },
            { id: "b", text: "South" },
            { id: "c", text: "East" },
            { id: "d", text: "North-West" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Facing North at the top, East is to your right, West to your left, and South at the bottom.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If Hospital is to the North of the School, then the School is to the South of the Hospital.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "North and South are opposite directions, so reversing the reference point reverses the direction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A map scale states '1 cm = 2 km'. What actual distance does 7 cm on the map represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9 km" },
            { id: "b", text: "14 km" },
            { id: "c", text: "3.5 km" },
            { id: "d", text: "20 km" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "7 x 2 km = 14 km.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL key features usually shown on a helpful map:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "North arrow / Compass directions" },
            { id: "b", text: "Scale (e.g. 1 cm = 100 m)" },
            { id: "c", text: "Legend / Symbols for landmarks" },
            { id: "d", text: "Multiplication tables up to 50" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Compass directions, scale, and symbol legends make a map accurate and easy to read.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a town map, the scale is 1 cm = 500 m. If the school and library are 4.5 cm apart on the map, what is the actual ground distance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 km" },
            { id: "b", text: "2 km 250 m" },
            { id: "c", text: "2 km 500 m" },
            { id: "d", text: "4 km 500 m" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "4.5 x 500 m = 2,250 m = 2 km 250 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two park gates are 1,500 m apart on the ground. How many centimetres apart will they be on a map with scale 1 cm = 300 m?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 cm" },
            { id: "b", text: "4 cm" },
            { id: "c", text: "5 cm" },
            { id: "d", text: "6 cm" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Divide actual distance by the map scale: 1,500 / 300 = 5 cm on the map.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If the Post Office is directly East of the Park, in which direction is the Park from the Post Office?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "North" },
            { id: "b", text: "South" },
            { id: "c", text: "East" },
            { id: "d", text: "West" },
          ],
          correctAnswers: ["d"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Stand at the Post Office and look back toward the Park: reversing East gives West!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Between the four main cardinal directions (North, South, East, West) lie the four intermediate directions NE, NW, SE, and SW.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True! North-East, North-West, South-East, and South-West lie halfway between the four main cardinal directions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true rules for reading maps and directions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "On standard maps, North is UP, South is DOWN, East is RIGHT, and West is LEFT" },
            { id: "b", text: "'Direction of A from B' means stand at B and look toward A" },
            { id: "c", text: "A map scale shrinks large ground distances proportionally onto paper" },
            { id: "d", text: "If 1 cm = 200 m, then 3 cm on the map equals 60 m on the ground" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Standard compass orientation, 'from' reference point, and proportional scale are correct; if 1 cm = 200 m, 3 cm = 600 m (not 60 m).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Data Through Pictures",
      description:
        "Maths Mela Ch. 15 — Tally marks, pictographs with keys/scales, half-symbols, and simple bar charts.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Introduction</h2>
        <p>How does a school track which fruit students prefer or how many trees each class planted? By turning raw counts into neat <strong>Tally Tables, Pictographs, and Bar Charts</strong>! Chapter 15 teaches us to organize, draw, and interpret visual data.</p>

        <h2>2. Tally Marks & Pictograph Key</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Always Check the Key!</span>
          <p>In a pictograph, one picture often stands for <strong>more than 1 item</strong> (e.g., <span class="note-formula">1 tree symbol = 10 trees</span>). A half symbol stands for half that key (<span class="note-formula">5 trees</span>). Tally marks group every 5th mark diagonally across 4 vertical lines.</p>
        </div>

        <h2>3. Step-by-Step Solved Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Reading a Pictograph with Key = 4</span>
          <p><strong>Problem:</strong> In a library chart, <strong>1 book icon = 4 books</strong>. Class 5A has <strong>5 full icons</strong>, and Class 5B has <strong>3 full icons + 1 half icon</strong>. Find how many books each read, and the difference.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Class 5A = <span class="note-formula">5 &times; 4 = 20 books</span>.</li>
            <li>Class 5B = <span class="note-formula">(3 &times; 4) + (1/2 &times; 4) = 12 + 2 = 14 books</span>.</li>
            <li>Difference = <span class="note-formula">20 - 14 = 6 books</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Tally Marks Count</span>
          <p><strong>Problem:</strong> A survey records 3 full 5-tally bundles plus 3 single strokes for "Mango". How many votes did Mango get?</p>
          <p><strong>Solution:</strong> <span class="note-formula">(3 &times; 5) + 3 = 18 votes</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Choosing a Scale</span>
          <p><strong>Problem:</strong> Four sections collected <span class="note-formula">25, 40, 35, 50</span> bottles. What is a smart symbol key so you don't draw 50 pictures?</p>
          <p><strong>Solution:</strong> All four numbers are multiples of 5, so choose <span class="note-formula">1 bottle icon = 5 bottles</span> (or 10 bottles with half-icons for 25 and 35)!</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Count Icons as 1 Without Checking!</span>
          <p>Always multiply the number of icons by the <strong>Scale / Key</strong> printed at the top or bottom of the pictograph.</p>
        </div>
      `,
      questions: [
        {
          text: "In a pictograph, 1 star symbol represents 6 students. How many students do 4 full stars and 1 half star represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "24" },
            { id: "b", text: "27" },
            { id: "c", text: "30" },
            { id: "d", text: "4.5" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "4 full stars = 4 x 6 = 24; 1 half star = 6 / 2 = 3; total = 24 + 3 = 27 students.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In tally marks, a crossed bundle represents a group of 5 items.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Four vertical strokes crossed by a fifth diagonal stroke represent 5, making skip-counting by 5s fast.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If 1 tree icon = 10 trees planted, how many icons are needed to show 35 trees?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "35 full icons" },
            { id: "b", text: "3 full icons and 1 half icon" },
            { id: "c", text: "4 full icons" },
            { id: "d", text: "3 full icons" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "3 x 10 = 30 trees, plus 1 half icon (5 trees) = 35 trees.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that are true about pictographs and data charts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Every pictograph must clearly state its key/scale." },
            { id: "b", text: "All symbols in the same pictograph should be drawn the same size." },
            { id: "c", text: "Data charts help compare quantities quickly at a glance." },
            { id: "d", text: "A half symbol always represents 1 regardless of the key." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Clear keys, uniform symbol size, and easy visual comparison make pictographs accurate. A half symbol represents half of the chosen key value.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A fruit survey records 3 full 5-tally bundles plus 3 single strokes for 'Mango'. How many votes did Mango receive?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "15 votes" },
            { id: "b", text: "18 votes" },
            { id: "c", text: "21 votes" },
            { id: "d", text: "13 votes" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "(3 x 5) + 3 = 15 + 3 = 18 votes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a library pictograph, 1 book icon = 4 books. Class 5A has 5 full icons, and Class 5B has 3 full icons + 1 half icon. How many MORE books did Class 5A read than Class 5B?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 books" },
            { id: "b", text: "6 books" },
            { id: "c", text: "8 books" },
            { id: "d", text: "14 books" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Class 5A = 5 x 4 = 20 books. Class 5B = (3 x 4) + (1/2 x 4) = 12 + 2 = 14 books. Difference = 20 - 14 = 6 books.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Four sections collected 25, 40, 35, and 50 bottles. Which pictograph key is smartest so you do not have to draw 50 separate pictures?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 bottle icon = 1 bottle" },
            { id: "b", text: "1 bottle icon = 5 bottles (or 10 bottles with half-icons for 25 and 35)" },
            { id: "c", text: "1 bottle icon = 100 bottles" },
            { id: "d", text: "1 bottle icon = 3 bottles" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Since 25, 40, 35, and 50 are all multiples of 5, choosing 1 icon = 5 bottles (or 10 with clean half-icons) keeps the chart neat and exact.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In a pictograph, you can always count each picture icon as 1 item without checking the Key.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False! Always check the Scale / Key first and multiply the number of icons by the Key value.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Tally Marks and Pictographs:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tally marks group every 5th mark diagonally across 4 vertical lines" },
            { id: "b", text: "A half symbol in a pictograph stands for half of the key's value" },
            { id: "c", text: "Tally tables, pictographs, and bar charts help organise and compare data visually" },
            { id: "d", text: "If 1 book icon = 4 books, then 3 full icons + 1 half icon represent 16 books" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "5-tally bundles, half-symbol values, and visual data comparison are accurate; 3 full icons + 1 half icon at key 4 = 12 + 2 = 14 books, not 16.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
