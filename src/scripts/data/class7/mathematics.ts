import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS7_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "Ganita Prakash (NCERT Class 7, Parts I & II) — Complete middle-stage mathematics covering large numbers, order of operations, decimals, algebraic expressions, parallel lines, triangles, fractions, congruence, integers, HCF/LCM, data graphs, constructions, and linear equations.",
  books: [
    {
      title: "Class 7 Ganita Prakash — Complete Formula, Theorem & Worked Example Handbook",
      author: "EduPulse Mathematics Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering every formula, geometric rule, integer/fraction/decimal operation, congruence criterion, and solved example across Chapters 1 to 15 of Class 7 Ganita Prakash.",
      fileName: "class7-ganita-prakash-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Numbers, Decimals, Algebra & Lines (Ch. 1 - 7)",
          lines: [
            "1. Large Numbers Around Us: Indian system (Lakhs, Crores) vs International system (Millions, Billions); 1 Crore = 10 Million = 10^7; 1 Lakh = 100 Thousand = 10^5.",
            "2. Arithmetic Expressions: Brackets first, then Multiplication/Division left-to-right, then Addition/Subtraction; Distributive property a(b + c) = ab + ac.",
            "3. A Peek Beyond the Point (Decimals): Place values 1/10 (tenths), 1/100 (hundredths), 1/1000 (thousandths); align decimal points for +/-.",
            "4. Expressions Using Letter-Numbers: Variables, constants, coefficients, like terms, and simplifying expressions such as 3x + 5x = 8x.",
            "5. Parallel & Intersecting Lines: Linear pair sum = 180 deg; Vertically opposite angles are equal; Transversal creates equal alternate/corresponding angles and co-interior sum = 180 deg.",
            "6. Number Play: Parity (Even/Odd), divisibility rules (2, 3, 4, 5, 6, 8, 9, 10, 11), palindrome & digital-root puzzles.",
            "7. A Tale of Three Intersecting Lines (Triangles): Angle Sum = 180 deg; Exterior angle = sum of two interior opposite angles; Triangle Inequality: a + b > c.",
          ],
        },
        {
          heading: "Part II: Fractions, Congruence, Integers, Factors & Decimals (Ch. 8 - 12)",
          lines: [
            "8. Working with Fractions: (a/b) x (c/d) = (ac)/(bd); Division: (a/b) / (c/d) = (a/b) x (d/c) (reciprocal).",
            "9. Geometric Twins (Congruence): SSS, SAS, ASA, AAS, and RHS criteria for congruent triangles; CPCT means corresponding parts of congruent triangles are equal.",
            "10. Operations with Integers: (+) x (-) = (-), (-) x (-) = (+); subtracting (-b) is adding (+b); number line jumps.",
            "11. Finding Common Ground: Prime factorization, HCF (GCD), LCM, and HCF(a,b) x LCM(a,b) = a x b.",
            "12. Another Peek Beyond the Point: Multiplying decimals (count total decimal places) and dividing decimals by shifting decimal point into whole divisors.",
          ],
        },
        {
          heading: "Part II: Data, Constructions & Linear Equations (Ch. 13 - 15)",
          lines: [
            "13. Connecting the Dots: Mean = (Sum of observations)/(Number of observations); Median (middle ordered value); Mode (most frequent); Bar & double-bar graphs, Line graphs.",
            "14. Constructions & Tilings: Perpendicular bisector, angle bisector, parallel lines with compass/straightedge, and regular polygon tessellations (angle divides 360 deg).",
            "15. Finding the Unknown: Solving linear equations ax + b = c by inverse/balancing operations; translating word problems into equations.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 7 Mathematics (Ganita Prakash) — Part I Unit Exam",
      description:
        "Comprehensive Part I exam covering Large Numbers, Arithmetic Expressions, Decimals, Letter-Numbers, Lines & Transversals, Number Play, and Triangles (Ch. 1–7).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Large Numbers Around Us",
        "Arithmetic Expressions",
        "A Peek Beyond the Point",
        "Expressions Using Letter-Numbers",
        "Parallel and Intersecting Lines",
        "Number Play",
        "A Tale of Three Intersecting Lines",
      ],
    },
    {
      title: "Class 7 Mathematics (Ganita Prakash) — Part II Unit Exam",
      description:
        "Comprehensive Part II exam covering Fractions, Congruence, Integers, HCF & LCM, Decimal Multiplication/Division, Data Graphs, Constructions, and Linear Equations (Ch. 8–15).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Working with Fractions",
        "Geometric Twins",
        "Operations with Integers",
        "Finding Common Ground",
        "Another Peek Beyond the Point",
        "Connecting the Dots",
        "Constructions and Tilings",
        "Finding the Unknown",
      ],
    },
  ],
  chapters: [
    {
      title: "Large Numbers Around Us",
      description:
        "Part I, Ch. 1 — Indian and International place value systems, crores, millions, billions, powers of 10, estimation, and real-world scale.",
      htmlContent: `
        <h2>1. Learning Objectives & Real-World Scale</h2>
        <p>From India's population (~140 crore) to the distance between Earth and the Sun (~15 crore km) or data storage in gigabytes, large numbers appear everywhere. Chapter 1 builds fluency in reading, writing, comparing, and estimating numbers beyond lakhs and millions.</p>
        <ul>
          <li>Convert seamlessly between the <strong>Indian Place Value System</strong> and the <strong>International System</strong>.</li>
          <li>Use powers of 10 (<span class="note-formula">10<sup>5</sup>, 10<sup>6</sup>, 10<sup>7</sup>, 10<sup>9</sup></span>) to express magnitude clearly.</li>
          <li>Estimate products, sums, and differences using sensible rounding.</li>
        </ul>

        <h2>2. Indian vs International Place Value Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Value (Power of 10)</th>
              <th>Indian System Name</th>
              <th>Comma Grouping (Indian)</th>
              <th>International System Name</th>
              <th>Comma Grouping (Intl.)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">10<sup>5</sup></span></td>
              <td>1 Lakh</td>
              <td>1,00,000</td>
              <td>100 Thousand</td>
              <td>100,000</td>
            </tr>
            <tr>
              <td><span class="note-formula">10<sup>6</sup></span></td>
              <td>10 Lakh</td>
              <td>10,00,000</td>
              <td>1 Million</td>
              <td>1,000,000</td>
            </tr>
            <tr>
              <td><span class="note-formula">10<sup>7</sup></span></td>
              <td>1 Crore</td>
              <td>1,00,00,000</td>
              <td>10 Million</td>
              <td>10,000,000</td>
            </tr>
            <tr>
              <td><span class="note-formula">10<sup>8</sup></span></td>
              <td>10 Crore</td>
              <td>10,00,00,000</td>
              <td>100 Million</td>
              <td>100,000,000</td>
            </tr>
            <tr>
              <td><span class="note-formula">10<sup>9</sup></span></td>
              <td>1 Arab (100 Crore)</td>
              <td>1,00,00,00,000</td>
              <td>1 Billion</td>
              <td>1,000,000,000</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Comma Rule</span>
          <p><strong>Indian System:</strong> 3 digits from right, then pairs of 2 (<em>3-2-2-2</em>: e.g., <span class="note-formula">45,67,89,123</span>).<br/><strong>International System:</strong> Groups of 3 from right (<em>3-3-3</em>: e.g., <span class="note-formula">456,789,123</span>).</p>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Converting Between Systems</span>
          <p><strong>Problem:</strong> Write the number <span class="note-formula">748520309</span> in both Indian and International systems with words.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><strong>Indian System (3-2-2):</strong> <span class="note-formula">74,85,20,309</span> &rarr; <em>Seventy-four crore eighty-five lakh twenty thousand three hundred nine.</em></li>
            <li><strong>International System (3-3-3):</strong> <span class="note-formula">748,520,309</span> &rarr; <em>Seven hundred forty-eight million five hundred twenty thousand three hundred nine.</em></li>
          </ol>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Equivalence & Unit Conversion</span>
          <p><strong>Problem:</strong> How many lakhs make 2.5 billion? And how many crores equal 350 million?</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>1 Billion = <span class="note-formula">10<sup>9</sup></span>, and 1 Lakh = <span class="note-formula">10<sup>5</sup></span> &rarr; 1 Billion = <span class="note-formula">10<sup>9</sup> / 10<sup>5</sup> = 10,000</span> lakhs. Therefore, 2.5 billion = <span class="note-formula">2.5 &times; 10,000 = 25,000 lakhs</span>.</li>
            <li>1 Crore = 10 Million &rarr; 350 million = <span class="note-formula">350 / 10 = 35 crores</span>.</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Real-World Estimation</span>
          <p><strong>Problem:</strong> A city library holds 48,790 books on each of its 198 shelves. Estimate the total number of books by rounding to the nearest thousand and hundred.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">48,790 &approx; 50,000</span> (or 49,000) and <span class="note-formula">198 &approx; 200</span>.</li>
            <li>Estimated total = <span class="note-formula">49,000 &times; 200 = 98,00,000</span> (98 lakh, nearly 1 crore books).</li>
          </ul>
        </div>

        <h2>4. Common Mistakes & Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>Do not equate 1 Million to 1 Crore! Remember: <span class="note-formula">1 Million = 10 Lakh</span>, while <span class="note-formula">1 Crore = 10 Million</span>.</li>
            <li>Never forget leading zeros when reading compressed places (e.g. 5,04,00,012).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Large Numbers — Quick Place Value & Power of 10 Chart",
          description: "Fast conversion sheet between Indian and International large number units.",
          htmlContent: `
            <h2>Rapid Conversion Reference</h2>
            <ul>
              <li><span class="note-formula">1 Million = 10 Lakh = 10<sup>6</sup></span></li>
              <li><span class="note-formula">1 Crore = 10 Million = 100 Lakh = 10<sup>7</sup></span></li>
              <li><span class="note-formula">1 Billion = 100 Crore = 1,000 Million = 10<sup>9</sup></span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "How many lakhs are equal to 1 crore?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 lakhs" },
            { id: "b", text: "100 lakhs" },
            { id: "c", text: "1,000 lakhs" },
            { id: "d", text: "10,000 lakhs" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "1 crore = 1,00,00,000 = 10^7, while 1 lakh = 1,00,000 = 10^5. Dividing 10^7 by 10^5 gives 100 lakhs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the International System, how is the number 645092310 correctly grouped and read?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "64,50,92,310 — Sixty-four crore..." },
            { id: "b", text: "645,092,310 — Six hundred forty-five million ninety-two thousand three hundred ten" },
            { id: "c", text: "6,450,92,310 — Six billion..." },
            { id: "d", text: "645,09,2310 — Six hundred forty-five lakh..." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The International System groups digits in threes from the right: 645,092,310 (millions, thousands, ones).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "One billion is equal to 100 crores in the Indian place value system.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. 1 billion = 10^9 and 1 crore = 10^7, so 10^9 / 10^7 = 100 crores.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true equivalences among large numbers:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "10 lakhs = 1 million" },
            { id: "b", text: "10 million = 1 crore" },
            { id: "c", text: "1,000 million = 1 billion" },
            { id: "d", text: "100 thousand = 1 crore" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "10 lakhs = 10^6 = 1 million (a), 10 million = 10^7 = 1 crore (b), and 1,000 million = 10^9 = 1 billion (c). 100 thousand is only 1 lakh, not 1 crore (d).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Arithmetic Expressions",
      description:
        "Part I, Ch. 2 — Writing and evaluating numerical expressions, terms, brackets, order of operations, and the distributive property.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>When a calculation has multiple operations—like <span class="note-formula">20 - 3 &times; 4 + (8 &divide; 2)</span>—different people would get different answers unless everyone follows the same universal rules. Chapter 2 teaches how to break expressions into <strong>terms</strong>, group operations with <strong>brackets</strong>, and evaluate expressions unambiguously.</p>

        <h2>2. Terms, Brackets & Order of Operations</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Evaluation Hierarchy</span>
          <ol>
            <li><strong>Brackets first:</strong> Evaluate inside parentheses <span class="note-formula">( )</span>, then curly <span class="note-formula">{ }</span>, then square <span class="note-formula">[ ]</span>.</li>
            <li><strong>Multiplication & Division:</strong> Evaluate left to right (equal priority).</li>
            <li><strong>Addition & Subtraction:</strong> Evaluate left to right (equal priority), or split the expression into <strong>terms separated by + / -</strong>!</li>
          </ol>
        </div>
        <table>
          <thead>
            <tr>
              <th>Law / Rule</th>
              <th>Formula</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Commutative (Add / Mul)</td>
              <td><span class="note-formula">a + b = b + a</span>, <span class="note-formula">a &times; b = b &times; a</span></td>
              <td><span class="note-formula">15 + 8 = 8 + 15</span></td>
            </tr>
            <tr>
              <td>Associative (Add / Mul)</td>
              <td><span class="note-formula">(a + b) + c = a + (b + c)</span></td>
              <td><span class="note-formula">(25 &times; 7) &times; 4 = (25 &times; 4) &times; 7 = 700</span></td>
            </tr>
            <tr>
              <td>Distributive Property</td>
              <td><span class="note-formula">a &times; (b + c) = ab + ac</span></td>
              <td><span class="note-formula">18 &times; 102 = 18 &times; (100 + 2) = 1836</span></td>
            </tr>
            <tr>
              <td>Sign Flip Before Bracket</td>
              <td><span class="note-formula">a - (b + c) = a - b - c</span></td>
              <td><span class="note-formula">50 - (12 + 8) = 50 - 12 - 8 = 30</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Breaking Into Terms</span>
          <p><strong>Problem:</strong> Evaluate <span class="note-formula">45 - 6 &times; 5 + 36 &divide; 4</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Identify the three terms separated by <span class="note-formula">-</span> and <span class="note-formula">+</span>: Term 1 = <span class="note-formula">45</span>, Term 2 = <span class="note-formula">- (6 &times; 5)</span>, Term 3 = <span class="note-formula">+ (36 &divide; 4)</span>.</li>
            <li>Evaluate each term: <span class="note-formula">45 - 30 + 9</span>.</li>
            <li>Compute left to right: <span class="note-formula">15 + 9 = 24</span>.</li>
          </ol>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Mental Math via Distributive Law</span>
          <p><strong>Problem:</strong> Compute <span class="note-formula">47 &times; 98 + 47 &times; 2</span> without multiplying 47 by 98 directly.</p>
          <p><strong>Solution:</strong> Factor out common <span class="note-formula">47</span> using reverse distributive law: <span class="note-formula">47 &times; (98 + 2) = 47 &times; 100 = 4,700</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Nested Brackets & Word Translation</span>
          <p><strong>Problem:</strong> Write an expression for "subtract twice the sum of 5 and 7 from 50" and evaluate it.</p>
          <p><strong>Solution:</strong> Expression = <span class="note-formula">50 - 2 &times; (5 + 7)</span> = <span class="note-formula">50 - 2 &times; 12</span> = <span class="note-formula">50 - 24 = 26</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li><strong>Never add before multiplying!</strong> In <span class="note-formula">10 + 2 &times; 5</span>, evaluate <span class="note-formula">2 &times; 5 = 10</span> first to get <span class="note-formula">20</span>, NOT <span class="note-formula">12 &times; 5 = 60</span>.</li>
            <li><strong>Watch minus signs before parentheses:</strong> <span class="note-formula">20 - (8 - 3) = 20 - 8 + 3 = 15</span>, NOT <span class="note-formula">20 - 8 - 3</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the exact value of 30 - 4 × (5 - 2) + 18 ÷ 3?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "24" },
            { id: "b", text: "84" },
            { id: "c", text: "12" },
            { id: "d", text: "32" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Bracket first: (5 - 2) = 3. Then multiply/divide: 4 × 3 = 12 and 18 ÷ 3 = 6. Finally left-to-right: 30 - 12 + 6 = 24.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which expression is equivalent to 36 × 99 using the distributive property?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "36 × 100 - 1" },
            { id: "b", text: "36 × 100 - 36" },
            { id: "c", text: "36 × 90 + 9" },
            { id: "d", text: "36 × 100 + 36" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "36 × 99 = 36 × (100 - 1) = 36 × 100 - 36 × 1 = 3600 - 36 = 3564.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The expression 24 ÷ 4 × 2 equals 3 because multiplication must always be performed before division.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Division and multiplication share equal precedence and are evaluated left-to-right: (24 ÷ 4) × 2 = 6 × 2 = 12.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL expressions equal to 25 - (9 + 4):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "25 - 13" },
            { id: "b", text: "25 - 9 - 4" },
            { id: "c", text: "12" },
            { id: "d", text: "25 - 9 + 4" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "25 - (9 + 4) = 25 - 13 = 12, which also equals 25 - 9 - 4. Option (d) gives 20 because it fails to distribute the minus sign.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "A Peek Beyond the Point",
      description:
        "Part I, Ch. 3 — Decimal place values (tenths, hundredths, thousandths), number line representation, unit conversions, comparison, addition, and subtraction.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Why does a ruler divide each centimetre into 10 millimetres, and why is ₹1 equal to 100 paise? Extending our base-10 system to the right of the <strong>decimal point</strong> lets us measure parts smaller than 1 with pinpoint accuracy.</p>

        <h2>2. Decimal Place Value Chart</h2>
        <table>
          <thead>
            <tr>
              <th>Place Name</th>
              <th>Fraction Form</th>
              <th>Decimal Form</th>
              <th>Example in 42.375</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tens</td>
              <td><span class="note-formula">10</span></td>
              <td>10</td>
              <td>4 &rarr; 40</td>
            </tr>
            <tr>
              <td>Ones (Units)</td>
              <td><span class="note-formula">1</span></td>
              <td>1</td>
              <td>2 &rarr; 2</td>
            </tr>
            <tr>
              <td><strong>Tenths</strong></td>
              <td><span class="note-formula">1/10</span></td>
              <td>0.1</td>
              <td>3 &rarr; 0.3</td>
            </tr>
            <tr>
              <td><strong>Hundredths</strong></td>
              <td><span class="note-formula">1/100</span></td>
              <td>0.01</td>
              <td>7 &rarr; 0.07</td>
            </tr>
            <tr>
              <td><strong>Thousandths</strong></td>
              <td><span class="note-formula">1/1000</span></td>
              <td>0.001</td>
              <td>5 &rarr; 0.005</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Like Decimals & Comparison Rule</span>
          <p>Appending trailing zeros after the last decimal digit does NOT change value: <span class="note-formula">0.5 = 0.50 = 0.500</span>. To compare or add/subtract decimals, convert them to <strong>like decimals</strong> (same number of decimal places) and align decimal points vertically!</p>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Comparing Decimals</span>
          <p><strong>Problem:</strong> Arrange in ascending order: <span class="note-formula">0.7, 0.075, 0.705, 0.69</span>.</p>
          <p><strong>Solution:</strong> Convert all to 3 decimal places (thousandths): <span class="note-formula">0.700, 0.075, 0.705, 0.690</span>. Comparing left to right: <span class="note-formula">0.075 &lt; 0.69 &lt; 0.7 &lt; 0.705</span>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Unit Conversions Using Decimals</span>
          <p><strong>Problem:</strong> Express (a) <span class="note-formula">7 cm 4 mm</span> in cm and (b) <span class="note-formula">3 kg 65 g</span> in kg.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>(a) Since <span class="note-formula">1 mm = 0.1 cm</span>, <span class="note-formula">7 + 4/10 = 7.4 cm</span>.</li>
            <li>(b) Since <span class="note-formula">1 g = 0.001 kg</span>, <span class="note-formula">3 + 65/1000 = 3 + 0.065 = 3.065 kg</span>.</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Subtraction With Regrouping</span>
          <p><strong>Problem:</strong> Subtract <span class="note-formula">8.475</span> from <span class="note-formula">15.2</span>.</p>
          <p><strong>Solution:</strong> Pad zeros to write <span class="note-formula">15.200 - 8.475</span> &rarr; <span class="note-formula">6.725</span>. Check by adding back: <span class="note-formula">8.475 + 6.725 = 15.200</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li><strong>Longer decimal &ne; larger number!</strong> <span class="note-formula">0.8 &gt; 0.799</span> because tenths digit 8 &gt; 7.</li>
            <li><strong>Watch zero placeholders in units:</strong> <span class="note-formula">5 rupees 5 paise = ₹5.05</span>, NOT ₹5.5!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which of the following decimal numbers is the largest?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.495" },
            { id: "b", text: "0.5" },
            { id: "c", text: "0.099" },
            { id: "d", text: "0.4999" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Written to 4 decimal places, 0.5 = 0.5000, which is larger than 0.4999, 0.4950, and 0.0990.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How is 4 kg 85 g correctly written in kilograms?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4.85 kg" },
            { id: "b", text: "4.085 kg" },
            { id: "c", text: "4.0085 kg" },
            { id: "d", text: "48.5 kg" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Since 1000 g = 1 kg, 85 g = 85/1000 kg = 0.085 kg. Adding 4 kg gives 4.085 kg.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The value of 12.60 is strictly greater than 12.6 because it has an extra zero.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Trailing zeros to the right of the last non-zero digit after the decimal point do not change the value: 12.60 = 12.6.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about 3.408:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The digit 4 is in the tenths place (4/10)" },
            { id: "b", text: "The digit 8 is in the thousandths place (8/1000)" },
            { id: "c", text: "Expanded form is 3 + 0.4 + 0.008" },
            { id: "d", text: "3.408 lies between 3.5 and 3.6" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) accurately describe 3.408. Since 3.408 < 3.5, it lies between 3.4 and 3.5 (not 3.5 and 3.6).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Expressions Using Letter-Numbers",
      description:
        "Part I, Ch. 4 — Variables (letter-numbers), constants, forming algebraic expressions from patterns and word statements, combining like terms, and evaluating expressions.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Mathematics becomes truly powerful when we move from specific numbers to general patterns using <strong>letter-numbers (variables)</strong> like <span class="note-formula">n, x, y</span>. Whether counting matchsticks in triangles or pricing items in a shop, algebraic expressions capture rules for <em>every</em> case at once.</p>

        <h2>2. Building Blocks of Algebra</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Definitions</span>
          <ul>
            <li><strong>Variable (Letter-Number):</strong> A letter representing an unknown or changing numerical value (e.g. <span class="note-formula">n</span>).</li>
            <li><strong>Constant:</strong> A fixed numerical value (e.g. <span class="note-formula">7, -4</span>).</li>
            <li><strong>Terms & Coefficient:</strong> In <span class="note-formula">5x - 3y + 8</span>, the terms are <span class="note-formula">5x</span>, <span class="note-formula">-3y</span>, and <span class="note-formula">8</span>. The numerical coefficient of <span class="note-formula">x</span> is <span class="note-formula">5</span>, and of <span class="note-formula">y</span> is <span class="note-formula">-3</span>.</li>
            <li><strong>Like Terms:</strong> Terms with identical variable parts (e.g. <span class="note-formula">4a</span> and <span class="note-formula">-9a</span>) can be added/subtracted; <span class="note-formula">4a</span> and <span class="note-formula">4b</span> are <em>unlike terms</em> and cannot merge.</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Verbal Statement</th>
              <th>Algebraic Expression</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>5 more than three times a number <span class="note-formula">x</span></td>
              <td><span class="note-formula">3x + 5</span></td>
            </tr>
            <tr>
              <td>Perimeter of an equilateral triangle of side <span class="note-formula">s</span></td>
              <td><span class="note-formula">3s</span></td>
            </tr>
            <tr>
              <td>Matchsticks needed for <span class="note-formula">n</span> joined squares</td>
              <td><span class="note-formula">3n + 1</span></td>
            </tr>
            <tr>
              <td>Half of <span class="note-formula">p</span> subtracted from 20</td>
              <td><span class="note-formula">20 - p/2</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Simplifying Like Terms</span>
          <p><strong>Problem:</strong> Simplify <span class="note-formula">7m + 4n - 2m + 9 - 6n - 3</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Group like terms together: <span class="note-formula">(7m - 2m) + (4n - 6n) + (9 - 3)</span>.</li>
            <li>Combine coefficients: <span class="note-formula">5m - 2n + 6</span>.</li>
          </ol>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Matchstick Pattern Generalization</span>
          <p><strong>Problem:</strong> A chain of triangles shares sides: 1 triangle uses 3 sticks, 2 triangles use 5 sticks, 3 triangles use 7 sticks. Find the general formula for <span class="note-formula">k</span> triangles and compute sticks for <span class="note-formula">k = 25</span>.</p>
          <p><strong>Solution:</strong> Starting with 1 vertical/base stick, each new triangle adds 2 sticks &rarr; <span class="note-formula">2k + 1</span>. For <span class="note-formula">k = 25</span>: <span class="note-formula">2(25) + 1 = 51</span> matchsticks.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Evaluating an Expression</span>
          <p><strong>Problem:</strong> Find the value of <span class="note-formula">4a - 3b + 10</span> when <span class="note-formula">a = 5</span> and <span class="note-formula">b = -2</span>.</p>
          <p><strong>Solution:</strong> Substitute carefully: <span class="note-formula">4(5) - 3(-2) + 10 = 20 + 6 + 10 = 36</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>Never combine unlike terms: <span class="note-formula">3x + 2 &ne; 5x</span>!</li>
            <li>In "5 subtracted from x", the expression is <span class="note-formula">x - 5</span>, NOT <span class="note-formula">5 - x</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the simplified form of 8x + 3y - 5x + 2y - 7?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3x + 5y - 7" },
            { id: "b", text: "13x + 5y - 7" },
            { id: "c", text: "8xy - 7" },
            { id: "d", text: "3x + y - 7" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Grouping like terms: (8x - 5x) + (3y + 2y) - 7 = 3x + 5y - 7.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a rectangular room has length (l) metres and breadth (b) metres, and a carpenter charges ₹150 per metre of border moulding, what is the total cost?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "150(l + b)" },
            { id: "b", text: "300(l + b)" },
            { id: "c", text: "150lb" },
            { id: "d", text: "300 + l + b" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Perimeter of rectangle = 2(l + b). Total cost = 150 × 2(l + b) = 300(l + b).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The terms 5p and 5q are like terms because both have the same numerical coefficient 5.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Like terms must have identical variable factors (letters and exponents), regardless of their coefficients.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL expressions that correctly match the value 19 when x = 4:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "4x + 3" },
            { id: "b", text: "5x - 1" },
            { id: "c", text: "27 - 2x" },
            { id: "d", text: "3x + 5" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "At x = 4: 4(4)+3 = 19 (a), 5(4)-1 = 19 (b), 27-2(4) = 19 (c), whereas 3(4)+5 = 17 (d).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Parallel and Intersecting Lines",
      description:
        "Part I, Ch. 5 — Linear pairs, vertically opposite angles, perpendicular lines, transversals across parallel lines, corresponding, alternate interior, and co-interior angles.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Railway tracks, ruled notebook pages, window grilles, and road intersections rely on geometric relationships between straight lines. Chapter 5 examines the exact angle rules created when two lines intersect or when a <strong>transversal</strong> cuts across a pair of parallel lines.</p>

        <h2>2. Angle Pair Rules Table</h2>
        <table>
          <thead>
            <tr>
              <th>Angle Pair</th>
              <th>Condition</th>
              <th>Relationship</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Linear Pair</strong></td>
              <td>Adjacent angles on a straight line</td>
              <td><span class="note-formula">&ang;1 + &ang;2 = 180&deg;</span> (Supplementary)</td>
            </tr>
            <tr>
              <td><strong>Vertically Opposite Angles</strong></td>
              <td>Formed by two intersecting lines</td>
              <td>Always equal (<span class="note-formula">&ang;1 = &ang;3</span>)</td>
            </tr>
            <tr>
              <td><strong>Corresponding Angles</strong> (F-shape)</td>
              <td>Parallel lines cut by transversal</td>
              <td>Equal (<span class="note-formula">&ang;1 = &ang;5</span>)</td>
            </tr>
            <tr>
              <td><strong>Alternate Interior Angles</strong> (Z-shape)</td>
              <td>Parallel lines cut by transversal</td>
              <td>Equal (<span class="note-formula">&ang;3 = &ang;5</span>)</td>
            </tr>
            <tr>
              <td><strong>Co-interior / Allied Angles</strong> (C-shape)</td>
              <td>Parallel lines cut by transversal</td>
              <td>Sum to <span class="note-formula">180&deg;</span> (<span class="note-formula">&ang;4 + &ang;5 = 180&deg;</span>)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Converse Test for Parallel Lines</span>
          <p>If a transversal intersects two lines such that <em>either</em> corresponding angles are equal, alternate interior angles are equal, <em>or</em> co-interior angles add up to <span class="note-formula">180&deg;</span>, then the two lines <strong>must be parallel</strong> (<span class="note-formula">l &parallel; m</span>).</p>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Linear Pair & Vertically Opposite Angles</span>
          <p><strong>Problem:</strong> Two lines intersect so that one angle is <span class="note-formula">(3x + 15)&deg;</span> and its vertically opposite angle is <span class="note-formula">(5x - 25)&deg;</span>. Find <span class="note-formula">x</span> and all four angles.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Vertically opposite angles are equal: <span class="note-formula">5x - 25 = 3x + 15 &rArr; 2x = 40 &rArr; x = 20</span>.</li>
            <li>Angle = <span class="note-formula">3(20) + 15 = 75&deg;</span>. Adjacent linear pair angle = <span class="note-formula">180&deg; - 75&deg; = 105&deg;</span>.</li>
            <li>The four angles are <span class="note-formula">75&deg;, 105&deg;, 75&deg;, 105&deg;</span>.</li>
          </ol>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Transversal Across Parallel Lines</span>
          <p><strong>Problem:</strong> Parallel lines <span class="note-formula">l &parallel; m</span> are cut by transversal <span class="note-formula">t</span>. If one co-interior angle is <span class="note-formula">68&deg;</span>, find the other co-interior angle and its corresponding angle.</p>
          <p><strong>Solution:</strong> Co-interior angles sum to <span class="note-formula">180&deg;</span> &rarr; other co-interior angle = <span class="note-formula">180&deg; - 68&deg; = 112&deg;</span>. Corresponding angle to <span class="note-formula">68&deg;</span> equals <span class="note-formula">68&deg;</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Checking Parallelism</span>
          <p><strong>Problem:</strong> A transversal cuts lines <span class="note-formula">p</span> and <span class="note-formula">q</span> making interior angles on the same side equal to <span class="note-formula">74&deg;</span> and <span class="note-formula">104&deg;</span>. Are <span class="note-formula">p</span> and <span class="note-formula">q</span> parallel?</p>
          <p><strong>Solution:</strong> Sum = <span class="note-formula">74&deg; + 104&deg; = 178&deg; &ne; 180&deg;</span>. Hence lines <span class="note-formula">p</span> and <span class="note-formula">q</span> are <strong>not parallel</strong> (they will intersect on that side).</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>Corresponding &amp; alternate angles are <strong>equal ONLY when lines are parallel</strong>; co-interior angles are <strong>supplementary (sum 180&deg;)</strong>, not equal (unless 90&deg; each)!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If two parallel lines are cut by a transversal and one interior angle is 115°, what is the co-interior angle on the same side of the transversal?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "115°" },
            { id: "b", text: "65°" },
            { id: "c", text: "75°" },
            { id: "d", text: "25°" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Co-interior (allied) angles between parallel lines are supplementary: 180° - 115° = 65°.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two angles form a linear pair and are in the ratio 4 : 5. What is the measure of the larger angle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "80°" },
            { id: "b", text: "90°" },
            { id: "c", text: "100°" },
            { id: "d", text: "120°" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "4x + 5x = 180° ⇒ 9x = 180° ⇒ x = 20°. Larger angle = 5 × 20° = 100°.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Whenever any transversal intersects two lines (even non-parallel ones), the corresponding angles are always equal.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Corresponding angles are equal only when the two intersected lines are parallel.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL angle relationships that ALWAYS hold when two parallel lines are cut by a transversal:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Each pair of corresponding angles is equal" },
            { id: "b", text: "Each pair of alternate interior angles is equal" },
            { id: "c", text: "Each pair of co-interior angles sums to 180°" },
            { id: "d", text: "Each pair of vertically opposite angles sums to 90°" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true properties of parallel lines and a transversal. Vertically opposite angles are equal, not necessarily 45° each (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Number Play",
      description:
        "Part I, Ch. 6 — Parity (even/odd arithmetic), divisibility rules, digit puzzles, cryptarithms, magic squares, and Virahanka-Fibonacci patterns.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p><strong>Number Play</strong> turns arithmetic into detective work! By studying <strong>parity (even &amp; odd behaviour)</strong>, <strong>divisibility tests</strong>, and digit-sum invariants, you can solve grid puzzles, check answers instantly, and spot impossible configurations without brute-force guessing.</p>

        <h2>2. Parity & Divisibility Rules Reference</h2>
        <table>
          <thead>
            <tr>
              <th>Divisor / Concept</th>
              <th>Rule</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Parity (+ / -)</span></td>
              <td>Even &plusmn; Even = Even; Odd &plusmn; Odd = Even; Even &plusmn; Odd = Odd</td>
              <td>Sum of two odd numbers is always even</td>
            </tr>
            <tr>
              <td><span class="note-formula">Parity (&times;)</span></td>
              <td>Product is Odd ONLY when ALL factors are Odd</td>
              <td><span class="note-formula">3 &times; 7 &times; 5 = 105</span> (Odd); <span class="note-formula">3 &times; 4 = 12</span> (Even)</td>
            </tr>
            <tr>
              <td><span class="note-formula">Divisible by 3 or 9</span></td>
              <td>Sum of digits is divisible by 3 (or 9)</td>
              <td><span class="note-formula">4,752</span>: 4+7+5+2 = 18 &rarr; divisible by 9 &amp; 3</td>
            </tr>
            <tr>
              <td><span class="note-formula">Divisible by 4 or 8</span></td>
              <td>Last 2 digits div. by 4; Last 3 digits div. by 8</td>
              <td><span class="note-formula">3,516</span> ends in 16 &rarr; div. by 4</td>
            </tr>
            <tr>
              <td><span class="note-formula">Divisible by 11</span></td>
              <td>(Sum of odd-position digits) - (Sum of even-position digits) is 0 or multiple of 11</td>
              <td><span class="note-formula">91,806</span>: (9+8+6) - (1+0) = 22 &rarr; div. by 11</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Parity Invariant Puzzle</span>
          <p><strong>Problem:</strong> Can you pick 5 odd numbers whose sum equals 50? Explain using parity.</p>
          <p><strong>Solution:</strong> Each odd number leaves remainder 1 when divided by 2. Adding 5 odd numbers gives <span class="note-formula">(Odd + Odd) + (Odd + Odd) + Odd = Even + Even + Odd = Odd</span>. Since 50 is <strong>Even</strong>, it is <strong>impossible</strong>!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Missing Digit via Divisibility by 9 & 11</span>
          <p><strong>Problem:</strong> Find the digit <span class="note-formula">d</span> so that the 5-digit number <span class="note-formula">47d85</span> is divisible by 9.</p>
          <p><strong>Solution:</strong> Sum of digits = <span class="note-formula">4 + 7 + d + 8 + 5 = 24 + d</span>. Next multiple of 9 above 24 is 27 &rarr; <span class="note-formula">24 + d = 27 &rArr; d = 3</span>. (Check: 47385 &divide; 9 = 5265.)</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — 3&times;3 Magic Square Centre Rule</span>
          <p><strong>Problem:</strong> A 3&times;3 magic square uses numbers 1 through 9 with every row, column, and diagonal summing to 15. What number must sit in the centre?</p>
          <p><strong>Solution:</strong> Total sum = <span class="note-formula">1+2+...+9 = 45</span>. Dividing equally among 3 rows gives Magic Sum = <span class="note-formula">45 / 3 = 15</span>, and the centre cell is the average of 1..9 = <span class="note-formula">15 / 3 = 5</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>Never check divisibility by 6 using "last digit 6"! A number is divisible by 6 iff it is divisible by <strong>both 2 and 3</strong>.</li>
            <li>For divisibility by 11, don't forget that a difference of <strong>0</strong> also means divisible by 11!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What digit must replace '*' in 62*48 so that the number is divisible by 9?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5" },
            { id: "b", text: "7" },
            { id: "c", text: "3" },
            { id: "d", text: "8" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sum of known digits = 6 + 2 + 4 + 8 = 20. The next multiple of 9 is 27, so * = 27 - 20 = 7.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following numbers is divisible by 11?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "14,582" },
            { id: "b", text: "82,742" },
            { id: "c", text: "35,619" },
            { id: "d", text: "41,235" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "For 82,742: alternating sums are (8 + 7 + 2) = 17 and (2 + 4) = 6. Difference = 17 - 6 = 11, which is divisible by 11.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The sum of any seven consecutive odd numbers is always an odd number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. An odd count (7) of odd numbers always sums to an odd number.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL numbers divisible by 6:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "2,418" },
            { id: "b", text: "5,316" },
            { id: "c", text: "7,124" },
            { id: "d", text: "9,042" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "A number is divisible by 6 iff it is even AND digit sum is divisible by 3: 2418 (sum 15, even), 5316 (sum 15, even), 9042 (sum 15, even). 7124 has digit sum 14 (not divisible by 3).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "A Tale of Three Intersecting Lines",
      description:
        "Part I, Ch. 7 — Triangles: types by sides and angles, triangle inequality, angle sum property (180°), exterior angle theorem, altitude, and median.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Three non-parallel lines intersecting in pairs form the simplest closed polygon—a <strong>triangle</strong>, the backbone of bridges, roof trusses, and geometric proofs. Chapter 7 explores when three side lengths can actually close into a triangle and how its interior and exterior angles relate.</p>

        <h2>2. Fundamental Triangle Theorems</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Three Pillars of Triangle Geometry</span>
          <ol>
            <li><strong>Triangle Inequality:</strong> The sum of any two sides MUST be strictly greater than the third side: <span class="note-formula">a + b &gt; c</span>. (Quick check: sum of the <em>two shortest sides</em> &gt; longest side!)</li>
            <li><strong>Angle Sum Property:</strong> Sum of the three interior angles is always <span class="note-formula">&ang;A + &ang;B + &ang;C = 180&deg;</span>.</li>
            <li><strong>Exterior Angle Theorem:</strong> An exterior angle of a triangle equals the sum of its two interior opposite angles: <span class="note-formula">&ang;ACD = &ang;A + &ang;B</span>.</li>
          </ol>
        </div>

        <table>
          <thead>
            <tr>
              <th>Classification</th>
              <th>Type</th>
              <th>Key Property</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>By Sides</td>
              <td>Equilateral / Isosceles / Scalene</td>
              <td>3 equal sides (all 60&deg;) / 2 equal sides (base angles equal) / 0 equal sides</td>
            </tr>
            <tr>
              <td>By Angles</td>
              <td>Acute / Right / Obtuse</td>
              <td>All &lt; 90&deg; / One = 90&deg; / One &gt; 90&deg;</td>
            </tr>
            <tr>
              <td>Special Segments</td>
              <td>Median vs Altitude</td>
              <td>Median joins vertex to <em>midpoint</em> of opposite side; Altitude is <em>perpendicular</em> height</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Triangle Inequality Check</span>
          <p><strong>Problem:</strong> Can triangles be formed with side lengths (i) <span class="note-formula">4 cm, 6 cm, 10 cm</span> and (ii) <span class="note-formula">5 cm, 7 cm, 9 cm</span>?</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>(i) Two shortest sides: <span class="note-formula">4 + 6 = 10</span>, which is NOT greater than 10 (the sticks lie flat in a straight line) &rarr; <strong>No</strong>.</li>
            <li>(ii) Two shortest sides: <span class="note-formula">5 + 7 = 12 &gt; 9</span> &rarr; <strong>Yes</strong>.</li>
          </ul>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Exterior Angle & Isosceles Triangle</span>
          <p><strong>Problem:</strong> In an isosceles triangle <span class="note-formula">ABC</span> with <span class="note-formula">AB = AC</span>, the exterior angle at vertex <span class="note-formula">C</span> is <span class="note-formula">115&deg;</span>. Find all interior angles.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Interior <span class="note-formula">&ang;ACB</span> forms a linear pair with exterior <span class="note-formula">115&deg;</span> &rarr; <span class="note-formula">&ang;ACB = 180&deg; - 115&deg; = 65&deg;</span>.</li>
            <li>Since <span class="note-formula">AB = AC</span>, base angles are equal &rarr; <span class="note-formula">&ang;ABC = 65&deg;</span>.</li>
            <li>By angle sum: <span class="note-formula">&ang;A = 180&deg; - (65&deg; + 65&deg;) = 50&deg;</span>.</li>
          </ol>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Finding Range of Third Side</span>
          <p><strong>Problem:</strong> Two sides of a triangle are <span class="note-formula">8 cm</span> and <span class="note-formula">13 cm</span>. Between which two values must the third side <span class="note-formula">x</span> lie?</p>
          <p><strong>Solution:</strong> <span class="note-formula">|13 - 8| &lt; x &lt; 13 + 8</span> &rArr; <span class="note-formula">5 cm &lt; x &lt; 21 cm</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>A triangle can NEVER have two right angles (<span class="note-formula">90 + 90 = 180</span> leaves <span class="note-formula">0&deg;</span> for the third angle!) or two obtuse angles.</li>
            <li>In an obtuse triangle, two of its altitudes fall <strong>outside</strong> the triangle!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which set of side lengths CANNOT form a triangle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 cm, 8 cm, 10 cm" },
            { id: "b", text: "5 cm, 5 cm, 8 cm" },
            { id: "c", text: "3 cm, 4 cm, 8 cm" },
            { id: "d", text: "7 cm, 9 cm, 12 cm" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In option (c), 3 + 4 = 7, which is less than the third side 8 cm, violating the triangle inequality.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An exterior angle of a triangle measures 125°, and one of its interior opposite angles is 55°. What is the other interior opposite angle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "55°" },
            { id: "b", text: "65°" },
            { id: "c", text: "70°" },
            { id: "d", text: "80°" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Exterior angle = sum of two interior opposite angles ⇒ 125° = 55° + x ⇒ x = 70°.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Every triangle must have at least two acute angles.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Since the three angles sum to 180°, at most one angle can be >= 90°, so the remaining two angles must both be acute (< 90°).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about triangles:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "In an equilateral triangle, every interior angle measures 60°" },
            { id: "b", text: "A median connects a vertex to the midpoint of the opposite side" },
            { id: "c", text: "If two sides are 6 cm and 11 cm, the third side must be strictly between 5 cm and 17 cm" },
            { id: "d", text: "All altitudes always lie strictly inside every triangle" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are valid geometric theorems. In obtuse triangles, two altitudes fall outside the triangle (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Working with Fractions",
      description:
        "Part II, Ch. 8 — Multiplication of fractions by whole numbers and fractions, 'of' operator, reciprocals, division of fractions, and multi-step word problems.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Earlier classes covered adding and subtracting fractions. Now in Part II, <strong>Working with Fractions</strong> builds fluency in multiplying and dividing fractions—understanding visually why <span class="note-formula">(1/2) &times; (1/3) = 1/6</span> and why dividing by a fraction equals multiplying by its <strong>reciprocal</strong>.</p>

        <h2>2. Core Rules for Fraction Operations</h2>
        <table>
          <thead>
            <tr>
              <th>Operation</th>
              <th>Rule / Formula</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Whole &times; Fraction</td>
              <td><span class="note-formula">k &times; (a/b) = (k &times; a)/b</span></td>
              <td><span class="note-formula">5 &times; (3/4) = 15/4 = 3 3/4</span></td>
            </tr>
            <tr>
              <td>Fraction &times; Fraction</td>
              <td><span class="note-formula">(a/b) &times; (c/d) = (a &times; c)/(b &times; d)</span></td>
              <td><span class="note-formula">(2/5) &times; (3/7) = 6/35</span></td>
            </tr>
            <tr>
              <td>"of" Operator</td>
              <td><span class="note-formula">a/b of X = (a/b) &times; X</span></td>
              <td><span class="note-formula">3/4 of 24 = 18</span></td>
            </tr>
            <tr>
              <td>Reciprocal</td>
              <td>Reciprocal of <span class="note-formula">a/b</span> is <span class="note-formula">b/a</span> (product = 1)</td>
              <td>Reciprocal of <span class="note-formula">2 1/3 = 7/3</span> is <span class="note-formula">3/7</span></td>
            </tr>
            <tr>
              <td>Division of Fractions</td>
              <td><span class="note-formula">(a/b) &divide; (c/d) = (a/b) &times; (d/c)</span></td>
              <td><span class="note-formula">(3/4) &divide; (9/8) = (3/4) &times; (8/9) = 2/3</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Size Intuition: When Multiplication Shrinks!</span>
          <p>Multiplying by a <strong>proper fraction</strong> (&lt; 1) makes a positive quantity <strong>smaller</strong> (<span class="note-formula">1/2 &times; 10 = 5</span>). Dividing by a proper fraction makes it <strong>larger</strong> (<span class="note-formula">10 &divide; 1/2 = 20</span>) because twenty halves fit inside 10!</p>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Mixed Fraction Multiplication</span>
          <p><strong>Problem:</strong> Multiply <span class="note-formula">2 2/5 &times; 3 1/3</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Convert mixed numbers to improper fractions: <span class="note-formula">2 2/5 = 12/5</span> and <span class="note-formula">3 1/3 = 10/3</span>.</li>
            <li>Cross-cancel common factors before multiplying: <span class="note-formula">(12 &divide; 3 = 4)</span> and <span class="note-formula">(10 &divide; 5 = 2)</span>.</li>
            <li>Result = <span class="note-formula">4 &times; 2 = 8</span>.</li>
          </ol>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Ribbon Cutting (Division Word Problem)</span>
          <p><strong>Problem:</strong> A ribbon of length <span class="note-formula">10 1/2</span> metres is cut into equal pieces each <span class="note-formula">3/4</span> m long. How many pieces are obtained?</p>
          <p><strong>Solution:</strong> Number of pieces = <span class="note-formula">(21/2) &divide; (3/4) = (21/2) &times; (4/3) = 7 &times; 2 = 14 pieces</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Multi-Step Capacity</span>
          <p><strong>Problem:</strong> A tank holds 60 litres. On Day 1, <span class="note-formula">2/5</span> of it is used; on Day 2, <span class="note-formula">1/3</span> of the <em>remaining</em> water is used. How much water remains?</p>
          <p><strong>Solution:</strong> After Day 1 remaining = <span class="note-formula">60 &times; (3/5) = 36 L</span>. Used on Day 2 = <span class="note-formula">(1/3) &times; 36 = 12 L</span>. Remaining = <span class="note-formula">36 - 12 = 24 L</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>Never take the reciprocal of the <em>first</em> fraction in division—flip only the <strong>divisor</strong> (the second number)!</li>
            <li>Always convert mixed fractions into improper fractions before multiplying or dividing.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the value of (3 1/2) ÷ (7/8)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "49/16" },
            { id: "c", text: "1/4" },
            { id: "d", text: "2" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "3 1/2 = 7/2. Dividing by 7/8 equals (7/2) × (8/7) = 8/2 = 4.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A car covers 16 km using 1 litre of petrol. How far will it travel using 2 3/4 litres?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "32 km" },
            { id: "b", text: "44 km" },
            { id: "c", text: "40 km" },
            { id: "d", text: "48 km" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Distance = 16 × (2 3/4) = 16 × (11/4) = 4 × 11 = 44 km.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The reciprocal of a proper fraction (between 0 and 1) is always an improper fraction greater than 1.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. If a < b (positive), then in b/a the numerator exceeds the denominator, so b/a > 1.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL statements that are ALWAYS true for positive fractions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A fraction multiplied by its reciprocal equals 1" },
            { id: "b", text: "Dividing 12 by 1/3 gives 36" },
            { id: "c", text: "(2/3) of 18 equals 12" },
            { id: "d", text: "(3/4) × (5/7) = (3+5)/(4+7)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true. To multiply fractions, multiply numerators and denominators separately—never add them (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Geometric Twins",
      description:
        "Part II, Ch. 9 — Congruence of line segments, angles, and triangles: SSS, SAS, ASA, AAS, RHS criteria, CPCT, and counterexamples like SSA/AAA.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Mass-produced coins, biscuit tiles, and identical roof trusses rely on <strong>congruence</strong>—shapes that are exact geometric twins in both <strong>shape and size</strong>. In Chapter 9, you learn the minimal measurements needed to guarantee two triangles are congruent (<span class="note-formula">&triangle;ABC &cong; &triangle;PQR</span>).</p>

        <h2>2. Congruence Criteria Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Criterion</th>
              <th>What Matches</th>
              <th>Valid?</th>
              <th>Notes / Caution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">SSS</span></td>
              <td>3 pairs of corresponding sides</td>
              <td>Yes</td>
              <td>Triangles are rigid once all 3 sides are fixed</td>
            </tr>
            <tr>
              <td><span class="note-formula">SAS</span></td>
              <td>2 sides and the <strong>included</strong> angle</td>
              <td>Yes</td>
              <td>Angle MUST lie between the two given sides</td>
            </tr>
            <tr>
              <td><span class="note-formula">ASA / AAS</span></td>
              <td>2 angles and 1 corresponding side</td>
              <td>Yes</td>
              <td>Angle sum fixes the third angle automatically</td>
            </tr>
            <tr>
              <td><span class="note-formula">RHS</span></td>
              <td>Right angle, Hypotenuse, and 1 Side</td>
              <td>Yes</td>
              <td>Applies strictly to right-angled triangles</td>
            </tr>
            <tr>
              <td><span class="note-formula">AAA / SSA</span></td>
              <td>3 angles / 2 sides + non-included angle</td>
              <td><strong>NO</strong></td>
              <td>AAA gives similar (scaled) triangles; SSA can give two different triangles</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Vertex Order & CPCT</span>
          <p>When writing <span class="note-formula">&triangle;ABC &cong; &triangle;RPQ</span>, vertex order matches corresponding parts: <span class="note-formula">A &harr; R, B &harr; P, C &harr; Q</span>. Once congruent, <strong>CPCT</strong> (<em>Corresponding Parts of Congruent Triangles</em>) guarantees all remaining sides and angles match.</p>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Identifying the Criterion & Correspondence</span>
          <p><strong>Problem:</strong> In <span class="note-formula">&triangle;PQR</span> and <span class="note-formula">&triangle;XYZ</span>, <span class="note-formula">PQ = YZ = 6 cm</span>, <span class="note-formula">&ang;Q = &ang;Y = 50&deg;</span>, and <span class="note-formula">QR = XY = 8 cm</span>. State congruence in correct symbolic order.</p>
          <p><strong>Solution:</strong> Notice angle Q is included between PQ and QR, and angle Y is included between YZ and YX. Matching vertices: <span class="note-formula">Q &harr; Y, P &harr; Z, R &harr; X</span> &rArr; <span class="note-formula">&triangle;PQR &cong; &triangle;ZYX</span> by <strong>SAS</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Proving Base Angles of Isosceles Triangle</span>
          <p><strong>Problem:</strong> In <span class="note-formula">&triangle;ABC</span>, <span class="note-formula">AB = AC</span> and <span class="note-formula">AD</span> bisects <span class="note-formula">&ang;BAC</span>. Prove <span class="note-formula">&ang;B = &ang;C</span>.</p>
          <p><strong>Solution:</strong> Compare <span class="note-formula">&triangle;ABD</span> and <span class="note-formula">&triangle;ACD</span>: <span class="note-formula">AB = AC</span> (given), <span class="note-formula">&ang;BAD = &ang;CAD</span> (bisector), <span class="note-formula">AD = AD</span> (common). Thus <span class="note-formula">&triangle;ABD &cong; &triangle;ACD</span> (SAS), so <span class="note-formula">&ang;B = &ang;C</span> by CPCT!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Why AAA Fails</span>
          <p><strong>Problem:</strong> Both <span class="note-formula">&triangle;ABC</span> (sides 3, 3, 3 cm) and <span class="note-formula">&triangle;DEF</span> (sides 9, 9, 9 cm) have angles <span class="note-formula">60&deg;, 60&deg;, 60&deg;</span>. Are they congruent?</p>
          <p><strong>Solution:</strong> No! They have the same shape (similar), but different sizes—side lengths do not match.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>Never scramble the vertex letters when writing <span class="note-formula">&cong;</span>; <span class="note-formula">&triangle;ABC &cong; &triangle;DEF</span> is NOT the same as <span class="note-formula">&triangle;ABC &cong; &triangle;FED</span>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which pair of criteria does NOT guarantee that two triangles are congruent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "SSS and SAS" },
            { id: "b", text: "ASA and RHS" },
            { id: "c", text: "AAA and SSA" },
            { id: "d", text: "AAS and SAS" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "AAA only guarantees similarity (same shape, possibly different sizes), and SSA can produce two distinct triangles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If ΔABC ≅ ΔPQR, AB = 5 cm, BC = 7 cm, and ∠B = 60°, which statement is guaranteed by CPCT?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "PR = 5 cm" },
            { id: "b", text: "QR = 7 cm and ∠Q = 60°" },
            { id: "c", text: "PQ = 7 cm" },
            { id: "d", text: "∠R = 60°" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Vertex correspondence A ↔ P, B ↔ Q, C ↔ R gives BC = QR = 7 cm and ∠B = ∠Q = 60°.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Two right-angled triangles with equal hypotenuses and one pair of equal legs are congruent by the RHS criterion.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. RHS stands for Right angle – Hypotenuse – Side.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid congruence rules for triangles:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "SSS (Side–Side–Side)" },
            { id: "b", text: "SAS (Side–Included Angle–Side)" },
            { id: "c", text: "ASA (Angle–Included Side–Angle)" },
            { id: "d", text: "AAA (Angle–Angle–Angle)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "SSS, SAS, and ASA (along with AAS and RHS) guarantee congruence; AAA does not fix size.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Operations with Integers",
      description:
        "Part II, Ch. 10 — Positive and negative integers, addition, subtraction, multiplication, division, sign rules, additive inverse, and number-line models.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Sub-zero temperatures in Ladakh (<span class="note-formula">-15&deg;C</span>), sea-level elevations, elevator basements, and profit/loss balances require positive, zero, and negative <strong>integers</strong> (<span class="note-formula">..., -3, -2, -1, 0, 1, 2, 3, ...</span>). Chapter 10 masters all four arithmetic operations with integers.</p>

        <h2>2. Complete Integer Sign Rules</h2>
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
              <td>Addition (Same Sign)</td>
              <td>Add magnitudes; keep common sign</td>
              <td><span class="note-formula">(-8) + (-5) = -13</span></td>
            </tr>
            <tr>
              <td>Addition (Opposite Signs)</td>
              <td>Subtract smaller magnitude from larger; keep sign of larger magnitude</td>
              <td><span class="note-formula">(-14) + 9 = -5</span></td>
            </tr>
            <tr>
              <td>Subtraction</td>
              <td>Add the additive inverse: <span class="note-formula">a - b = a + (-b)</span></td>
              <td><span class="note-formula">7 - (-4) = 7 + 4 = 11</span></td>
            </tr>
            <tr>
              <td>Multiply / Divide (Same Signs)</td>
              <td><span class="note-formula">(+) &times; (+) = (+)</span> and <span class="note-formula">(-) &times; (-) = (+)</span></td>
              <td><span class="note-formula">(-6) &times; (-7) = +42</span>; <span class="note-formula">(-24) &divide; (-3) = +8</span></td>
            </tr>
            <tr>
              <td>Multiply / Divide (Opposite Signs)</td>
              <td><span class="note-formula">(+) &times; (-) = (-)</span> and <span class="note-formula">(-) &divide; (+) = (-)</span></td>
              <td><span class="note-formula">(-5) &times; 9 = -45</span>; <span class="note-formula">36 &divide; (-4) = -9</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Parity of Negative Signs in Products</span>
          <p>When multiplying integers: an <strong>even</strong> number of negative signs produces a <strong>positive</strong> product; an <strong>odd</strong> number of negative signs produces a <strong>negative</strong> product.</p>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Temperature Change</span>
          <p><strong>Problem:</strong> At midnight Leh recorded <span class="note-formula">-11&deg;C</span>. By noon, the temperature rose by <span class="note-formula">16&deg;C</span>, then dropped by <span class="note-formula">9&deg;C</span> by evening. Find the evening temperature.</p>
          <p><strong>Solution:</strong> <span class="note-formula">-11 + 16 - 9 = 5 - 9 = -4&deg;C</span>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Smart Grouping via Distributive Property</span>
          <p><strong>Problem:</strong> Compute <span class="note-formula">(-38) &times; 97 + (-38) &times; 3</span>.</p>
          <p><strong>Solution:</strong> Factor out <span class="note-formula">-38</span>: <span class="note-formula">(-38) &times; (97 + 3) = (-38) &times; 100 = -3,800</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Quiz Marking With Negative Marks</span>
          <p><strong>Problem:</strong> A test gives <span class="note-formula">+4</span> marks per correct answer and <span class="note-formula">-2</span> per wrong answer. Ananya gets 14 right and 6 wrong. What is her total score?</p>
          <p><strong>Solution:</strong> Score = <span class="note-formula">14(4) + 6(-2) = 56 - 12 = 44 marks</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li><strong>Don't confuse addition and multiplication sign rules!</strong> <span class="note-formula">(-4) + (-5) = -9</span> (negative!), whereas <span class="note-formula">(-4) &times; (-5) = +20</span> (positive!).</li>
            <li>Division by zero (<span class="note-formula">a &divide; 0</span>) is always <strong>undefined</strong>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Operations with Integers — Sign Rules Cheat Sheet",
          description: "Quick reference for adding, subtracting, multiplying, and dividing signed integers.",
          htmlContent: `
            <h2>Integer Sign Cheat Sheet</h2>
            <ul>
              <li>Subtracting a negative = adding a positive: <span class="note-formula">a - (-b) = a + b</span>.</li>
              <li>Like signs in multiply/divide &rarr; <strong>+</strong>; Unlike signs &rarr; <strong>-</strong>.</li>
              <li>Zero divided by any non-zero integer = <span class="note-formula">0</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Evaluate: (-4) × (-5) × (-2) × 3",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "120" },
            { id: "b", text: "-120" },
            { id: "c", text: "-40" },
            { id: "d", text: "40" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Magnitude = 4 × 5 × 2 × 3 = 120. Since there are 3 (an odd number) negative factors, the product is -120.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A submarine sits at 240 m below sea level (-240 m) and ascends 95 m. What is its new position relative to sea level?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-335 m" },
            { id: "b", text: "-145 m" },
            { id: "c", text: "+145 m" },
            { id: "d", text: "-155 m" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "-240 + 95 = -145 m (145 m below sea level).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Subtracting -15 from -10 gives -25.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. -10 - (-15) = -10 + 15 = +5.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about integers:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(-36) ÷ (-9) = 4" },
            { id: "b", text: "0 ÷ (-12) = 0" },
            { id: "c", text: "(-7) + (-8) = -15" },
            { id: "d", text: "(-15) ÷ 0 = 0" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are mathematically correct. Division by 0 (d) is undefined.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Finding Common Ground",
      description:
        "Part II, Ch. 11 — Factors, prime factorization, Highest Common Factor (HCF / GCD), Lowest Common Multiple (LCM), co-primes, and the HCF × LCM identity.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>When will three bells ringing at 12, 18, and 24 minutes chime together again? Or what is the largest square tile that fits an 84 cm &times; 120 cm floor without cutting? Chapter 11 explores <strong>common factors (HCF)</strong> and <strong>common multiples (LCM)</strong>.</p>

        <h2>2. HCF vs LCM Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Definition</th>
              <th>Prime Factorization Method</th>
              <th>Word Problem Clues</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">HCF (GCD)</span></td>
              <td>Greatest integer dividing all given numbers exactly</td>
              <td>Product of <strong>lowest powers</strong> of <em>common</em> primes</td>
              <td>"Largest tile", "maximum equal groups", "greatest length dividing both"</td>
            </tr>
            <tr>
              <td><span class="note-formula">LCM</span></td>
              <td>Smallest positive integer divisible by all given numbers</td>
              <td>Product of <strong>highest powers</strong> of <em>all</em> primes appearing</td>
              <td>"Meet again together", "bells chime together", "smallest number divisible by"</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Two-Number Fundamental Identity</span>
          <p>For any two positive integers <span class="note-formula">a</span> and <span class="note-formula">b</span>:</p>
          <p><span class="note-formula">HCF(a, b) &times; LCM(a, b) = a &times; b</span></p>
          <p>If <span class="note-formula">HCF(a, b) = 1</span>, the numbers are <strong>co-prime</strong> (e.g. 8 and 15), and <span class="note-formula">LCM(a, b) = a &times; b</span>.</p>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — HCF & LCM via Prime Factorization</span>
          <p><strong>Problem:</strong> Find the HCF and LCM of <span class="note-formula">36</span> and <span class="note-formula">48</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Prime factorize: <span class="note-formula">36 = 2<sup>2</sup> &times; 3<sup>2</sup></span>, <span class="note-formula">48 = 2<sup>4</sup> &times; 3<sup>1</sup></span>.</li>
            <li><strong>HCF:</strong> lowest common powers = <span class="note-formula">2<sup>2</sup> &times; 3<sup>1</sup> = 4 &times; 3 = 12</span>.</li>
            <li><strong>LCM:</strong> highest powers of all primes = <span class="note-formula">2<sup>4</sup> &times; 3<sup>2</sup> = 16 &times; 9 = 144</span>.</li>
            <li>Verify: <span class="note-formula">12 &times; 144 = 1728 = 36 &times; 48</span>.</li>
          </ol>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Synchronized Traffic Lights (LCM)</span>
          <p><strong>Problem:</strong> Three traffic signals change every 24 s, 36 s, and 45 s. If they change together at 8:00 a.m., when will they next change together?</p>
          <p><strong>Solution:</strong> <span class="note-formula">24 = 2<sup>3</sup> &times; 3</span>, <span class="note-formula">36 = 2<sup>2</sup> &times; 3<sup>2</sup></span>, <span class="note-formula">45 = 3<sup>2</sup> &times; 5</span>. LCM = <span class="note-formula">2<sup>3</sup> &times; 3<sup>2</sup> &times; 5 = 360 seconds = 6 minutes</span> &rarr; <strong>8:06 a.m.</strong></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Finding Second Number Using Identity</span>
          <p><strong>Problem:</strong> The HCF and LCM of two numbers are 15 and 315. If one number is 45, find the other.</p>
          <p><strong>Solution:</strong> <span class="note-formula">Other number = (HCF &times; LCM) / First = (15 &times; 315) / 45 = 315 / 3 = 105</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>The identity <span class="note-formula">HCF &times; LCM = Product</span> holds for <strong>2 numbers only</strong>—not for 3 numbers!</li>
            <li>Co-prime numbers do NOT have to be prime themselves (e.g. 9 and 16 are both composite, yet co-prime because HCF = 1).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What are the HCF and LCM of 24 and 36 respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12 and 72" },
            { id: "b", text: "6 and 144" },
            { id: "c", text: "12 and 108" },
            { id: "d", text: "8 and 72" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "24 = 2³ × 3 and 36 = 2² × 3². HCF = 2² × 3 = 12; LCM = 2³ × 3² = 72.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The HCF of two numbers is 9 and their LCM is 108. If one number is 27, what is the other number?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "36" },
            { id: "b", text: "45" },
            { id: "c", text: "54" },
            { id: "d", text: "18" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Other number = (9 × 108) / 27 = 108 / 3 = 36.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Two composite numbers can still be co-prime if their Highest Common Factor is 1.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. For instance, 8 and 9 are both composite, yet HCF(8, 9) = 1, so they are co-prime.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about HCF and LCM:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "HCF of given numbers is always <= the smallest number" },
            { id: "b", text: "LCM of given numbers is always >= the largest number" },
            { id: "c", text: "HCF always divides the LCM exactly" },
            { id: "d", text: "1 is a prime number" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are fundamental divisibility properties. 1 is neither prime nor composite (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Another Peek Beyond the Point",
      description:
        "Part II, Ch. 12 — Multiplication and division of decimals, shifting the decimal point by powers of 10, area/rate problems, and decimal rounding.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Calculating electricity bills, fuel mileage, or rectangle areas with fractional measurements requires multiplying and dividing decimals accurately. Chapter 12 builds reliable mental and written methods for decimal multiplication and division.</p>

        <h2>2. Decimal Multiplication & Division Rules</h2>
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
              <td>Multiply by <span class="note-formula">10, 100, 1000</span></td>
              <td>Shift decimal point <strong>right</strong> by 1, 2, 3 places</td>
              <td><span class="note-formula">3.47 &times; 1000 = 3470</span></td>
            </tr>
            <tr>
              <td>Divide by <span class="note-formula">10, 100, 1000</span></td>
              <td>Shift decimal point <strong>left</strong> by 1, 2, 3 places</td>
              <td><span class="note-formula">5.6 &divide; 100 = 0.056</span></td>
            </tr>
            <tr>
              <td>Decimal &times; Decimal</td>
              <td>Multiply ignoring points; total decimal places in product = sum of decimal places in factors</td>
              <td><span class="note-formula">1.2 &times; 0.04</span>: <span class="note-formula">12 &times; 4 = 48</span>, 1+2 = 3 places &rarr; <span class="note-formula">0.048</span></td>
            </tr>
            <tr>
              <td>Decimal &divide; Decimal</td>
              <td>Multiply BOTH dividend &amp; divisor by same power of 10 to make divisor a <strong>whole number</strong></td>
              <td><span class="note-formula">2.4 &divide; 0.06 = 240 &divide; 6 = 40</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Counting Decimal Places</span>
          <p><strong>Problem:</strong> Calculate <span class="note-formula">2.35 &times; 0.8</span>.</p>
          <p><strong>Solution:</strong> Multiply integers: <span class="note-formula">235 &times; 8 = 1880</span>. Decimal places = <span class="note-formula">2 + 1 = 3</span> &rarr; <span class="note-formula">1.880 = 1.88</span>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Converting Divisor to Whole Number</span>
          <p><strong>Problem:</strong> Divide <span class="note-formula">1.68</span> by <span class="note-formula">0.12</span>.</p>
          <p><strong>Solution:</strong> Multiply numerator and denominator by 100: <span class="note-formula">1.68 / 0.12 = 168 / 12 = 14</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Regular Polygon Perimeter</span>
          <p><strong>Problem:</strong> Each side of a regular polygon is <span class="note-formula">3.5 cm</span> and its perimeter is <span class="note-formula">24.5 cm</span>. How many sides does it have?</p>
          <p><strong>Solution:</strong> Number of sides = <span class="note-formula">24.5 &divide; 3.5 = 245 &divide; 35 = 7 sides</span> (a heptagon).</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>In <span class="note-formula">0.5 &times; 0.2 = 0.10 = 0.1</span>, count places BEFORE dropping trailing zeros!</li>
            <li>Dividing by a decimal &lt; 1 (like 0.25) gives an answer <strong>larger</strong> than the dividend (<span class="note-formula">6 &divide; 0.25 = 24</span>).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the product 0.04 × 0.25?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "0.1" },
            { id: "c", text: "0.01" },
            { id: "d", text: "0.001" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "4 × 25 = 100. Total decimal places = 2 + 2 = 4 ⇒ 0.0100 = 0.01.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Evaluate: 4.5 ÷ 0.09",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.5" },
            { id: "b", text: "5" },
            { id: "c", text: "50" },
            { id: "d", text: "500" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Multiply both by 100: 4.5 ÷ 0.09 = 450 ÷ 9 = 50.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Dividing 3.84 by 100 shifts the decimal point two places to the right, giving 384.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Dividing by 100 makes the number smaller by shifting the decimal point two places LEFT: 0.0384.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL expressions equal to 2.4:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "0.24 × 10" },
            { id: "b", text: "240 ÷ 100" },
            { id: "c", text: "0.6 × 4" },
            { id: "d", text: "0.48 ÷ 2" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "0.24 × 10 = 2.4 (a), 240 ÷ 100 = 2.4 (b), and 0.6 × 4 = 2.4 (c). Meanwhile 0.48 ÷ 2 = 0.24 (d).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Connecting the Dots",
      description:
        "Part II, Ch. 13 — Data handling: arithmetic mean, median, mode, range, bar graphs, double bar graphs, and line graphs showing trends over time.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Cricket run-rate graphs, monthly rainfall charts, and school attendance records tell stories through numbers. Chapter 13 equips you to summarize datasets with <strong>Mean, Median, and Mode</strong> and read/draw <strong>Double Bar Graphs</strong> and <strong>Line Graphs</strong>.</p>

        <h2>2. Measures of Central Tendency & Graph Types</h2>
        <table>
          <thead>
            <tr>
              <th>Measure / Graph</th>
              <th>Formula / Purpose</th>
              <th>Best Used When</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">Arithmetic Mean</span></td>
              <td><span class="note-formula">(Sum of all observations) / (Count)</span></td>
              <td>Balanced data with no extreme outliers</td>
            </tr>
            <tr>
              <td><span class="note-formula">Median</span></td>
              <td>Middle value after sorting ascending/descending</td>
              <td>Data contains extreme high/low outliers</td>
            </tr>
            <tr>
              <td><span class="note-formula">Mode</span></td>
              <td>Observation occurring most frequently</td>
              <td>Finding most popular shoe size or category</td>
            </tr>
            <tr>
              <td><span class="note-formula">Range</span></td>
              <td><span class="note-formula">Maximum - Minimum</span></td>
              <td>Measuring spread of data</td>
            </tr>
            <tr>
              <td><span class="note-formula">Line Graph</span></td>
              <td>Points connected by line segments</td>
              <td>Tracking continuous change over time (temperature, growth)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Mean, Median, Mode & Range</span>
          <p><strong>Problem:</strong> Marks of 7 students out of 20 are: <span class="note-formula">14, 18, 12, 18, 15, 19, 16</span>. Find Range, Mean, Median, and Mode.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Sort ascending: <span class="note-formula">12, 14, 15, 16, 18, 18, 19</span>.</li>
            <li><strong>Range</strong> = <span class="note-formula">19 - 12 = 7</span>.</li>
            <li><strong>Mean</strong> = <span class="note-formula">(12+14+15+16+18+18+19) / 7 = 112 / 7 = 16</span>.</li>
            <li><strong>Median</strong> = 4th value (middle of 7) = <span class="note-formula">16</span>.</li>
            <li><strong>Mode</strong> = <span class="note-formula">18</span> (appears twice).</li>
          </ol>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Missing Observation From Mean</span>
          <p><strong>Problem:</strong> The mean weight of 5 parcels is <span class="note-formula">14 kg</span>. Four parcels weigh 12, 15, 11, and 18 kg. Find the fifth parcel's weight.</p>
          <p><strong>Solution:</strong> Total weight of 5 parcels = <span class="note-formula">5 &times; 14 = 70 kg</span>. Sum of 4 parcels = <span class="note-formula">12 + 15 + 11 + 18 = 56 kg</span> &rarr; 5th parcel = <span class="note-formula">70 - 56 = 14 kg</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Interpreting a Line Graph</span>
          <p><strong>Problem:</strong> A patient's temperature rises from 99&deg;F at 6 a.m. to 102&deg;F at 10 a.m., then stays flat at 102&deg;F until noon. What does the horizontal segment from 10 a.m. to noon signify?</p>
          <p><strong>Solution:</strong> A horizontal (zero-slope) line segment indicates <strong>no change</strong>—the temperature remained constant at 102&deg;F during those 2 hours.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li><strong>Always sort the data first</strong> before finding the Median! Taking the middle item of an unsorted list is the #1 error.</li>
            <li>For an even number <span class="note-formula">n</span> of values, Median = average of the <span class="note-formula">(n/2)th</span> and <span class="note-formula">(n/2 + 1)th</span> sorted values.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Find the median of the data set: 22, 15, 30, 18, 25, 12, 29",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "18" },
            { id: "b", text: "22" },
            { id: "c", text: "25" },
            { id: "d", text: "21" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "First sort ascending: 12, 15, 18, 22, 25, 29, 30. With 7 items, the 4th item (22) is the median.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The mean of 6 numbers is 20. If one number 30 is removed, what is the mean of the remaining 5 numbers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "18" },
            { id: "b", text: "16" },
            { id: "c", text: "19" },
            { id: "d", text: "20" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Original total = 6 × 20 = 120. After removing 30, new sum = 90. New mean = 90 / 5 = 18.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A dataset can have more than one mode, or no mode at all if every value occurs only once.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Datasets can be bimodal/multimodal if two or more values tie for highest frequency.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about graphs and central tendency:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Line graphs are ideal for showing continuous trends over time" },
            { id: "b", text: "Double bar graphs compare two related categories side by side" },
            { id: "c", text: "Range equals largest observation minus smallest observation" },
            { id: "d", text: "Mean is always equal to one of the original data values" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true. The mean (e.g. mean of 2 and 3 is 2.5) need not appear in the dataset itself (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Constructions and Tilings",
      description:
        "Part II, Ch. 14 — Ruler-and-compass constructions (perpendicular bisector, angle bisector, parallel lines, triangles) and geometric tessellations / tilings.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Architects, floor-tile artisans, and engineers construct precise angles and repeating tilings without protractors using only a <strong>straightedge (unmarked ruler) and compass</strong>. Chapter 14 pairs classical geometric constructions with the mathematics of <strong>tessellations (tilings)</strong>.</p>

        <h2>2. Core Constructions & Tiling Condition</h2>
        <table>
          <thead>
            <tr>
              <th>Construction / Concept</th>
              <th>Key Geometric Principle</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Perpendicular Bisector of AB</strong></td>
              <td>Arcs from A and B with radius &gt; <span class="note-formula">1/2 AB</span> intersect at P and Q; line PQ divides AB at 90&deg; into two equal halves</td>
            </tr>
            <tr>
              <td><strong>Angle Bisector</strong></td>
              <td>Equal arcs from vertex O cut arms at X, Y; equal arcs from X, Y meet at Z &rarr; ray OZ splits &ang;AOB equally</td>
            </tr>
            <tr>
              <td><strong>Parallel Line through P to l</strong></td>
              <td>Copy an alternate interior or corresponding angle using compass arcs</td>
            </tr>
            <tr>
              <td><strong>Regular Polygon Tiling</strong></td>
              <td>A single regular polygon tiles the plane gap-free iff its interior angle <strong>divides 360&deg; exactly</strong>!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Only 3 Regular Polygons Tile the Plane!</span>
          <ul>
            <li><strong>Equilateral Triangle (60&deg;):</strong> <span class="note-formula">360 &divide; 60 = 6</span> triangles around each vertex &rarr; <strong>Tiles!</strong></li>
            <li><strong>Square (90&deg;):</strong> <span class="note-formula">360 &divide; 90 = 4</span> squares around each vertex &rarr; <strong>Tiles!</strong></li>
            <li><strong>Regular Hexagon (120&deg;):</strong> <span class="note-formula">360 &divide; 120 = 3</span> hexagons around each vertex &rarr; <strong>Tiles!</strong> (Honeycomb!)</li>
            <li><strong>Regular Pentagon (108&deg;):</strong> <span class="note-formula">360 &divide; 108 = 3.33...</span> (not an integer!) &rarr; <strong>Does NOT tile alone!</strong></li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Angle Bisector Construction</span>
          <p><strong>Problem:</strong> How do you construct a <span class="note-formula">30&deg;</span> angle using only a compass and straightedge?</p>
          <p><strong>Solution:</strong> (1) Draw a ray and construct <span class="note-formula">60&deg;</span> using two equal-radius arcs (forming an equilateral triangle corner). (2) Bisect the <span class="note-formula">60&deg;</span> angle with equal arcs from both arms &rarr; <span class="note-formula">30&deg;</span>!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Semi-Regular Tiling Check</span>
          <p><strong>Problem:</strong> Can regular octagons (<span class="note-formula">135&deg;</span>) and squares (<span class="note-formula">90&deg;</span>) meet cleanly at a vertex to tile a floor?</p>
          <p><strong>Solution:</strong> Two octagons + one square at a vertex give <span class="note-formula">135&deg; + 135&deg; + 90&deg; = 360&deg;</span>! Since angles sum exactly to 360&deg;, yes—they form a classic bathroom floor tiling!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Perpendicular Bisector Radius</span>
          <p><strong>Problem:</strong> To bisect segment <span class="note-formula">PQ = 9 cm</span>, why must the compass opening exceed <span class="note-formula">4.5 cm</span>?</p>
          <p><strong>Solution:</strong> If the radius were <span class="note-formula">&le; 4.5 cm</span>, the two circles/arcs centred at P and Q would either touch at only one point or fail to intersect at all, giving no two points to join.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>Any triangle (even scalene!) and any quadrilateral can tile the plane by 180&deg; half-turns, because triangle angles sum to 180&deg; (<span class="note-formula">2 &times; 180&deg; = 360&deg;</span>) and quadrilateral angles sum to 360&deg;.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which regular polygon CANNOT tile a flat floor by itself without leaving gaps or overlaps?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Equilateral triangle" },
            { id: "b", text: "Square" },
            { id: "c", text: "Regular pentagon" },
            { id: "d", text: "Regular hexagon" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A regular pentagon has interior angle 108°, which does not divide 360° evenly (360 / 108 = 3.33...).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When constructing the perpendicular bisector of a 10 cm segment AB, the compass radius MUST be:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Exactly 4 cm" },
            { id: "b", text: "Less than 5 cm" },
            { id: "c", text: "Greater than 5 cm" },
            { id: "d", text: "Exactly 2.5 cm" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The compass width must be strictly greater than half the length of AB (> 5 cm) so the arcs from A and B intersect at two distinct points.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "By bisecting a 60° compass-constructed angle twice, you can construct an exact 15° angle.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Bisecting 60° gives 30°, and bisecting 30° gives 15°.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL regular polygons whose interior angles divide 360° evenly and therefore tile the plane alone:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Equilateral triangle (60°)" },
            { id: "b", text: "Square (90°)" },
            { id: "c", text: "Regular hexagon (120°)" },
            { id: "d", text: "Regular octagon (135°)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "60°, 90°, and 120° divide 360° evenly (6, 4, 3 tiles per vertex); 135° does not divide 360° evenly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Finding the Unknown",
      description:
        "Part II, Ch. 15 — Simple linear equations in one variable, balance-scale model, transposition, checking solutions, and real-life word problems.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>An <strong>equation</strong> states that two expressions are equal—just like a perfectly balanced weighing pan. Chapter 15 teaches how to find the exact unknown value (the <strong>root/solution</strong>) that keeps the balance level, and how to turn real-world puzzles into equations.</p>

        <h2>2. Balancing & Transposition Rules</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rules of Solving Linear Equations</span>
          <ul>
            <li>Whatever operation you perform on the <strong>LHS</strong>, perform the exact same operation on the <strong>RHS</strong>.</li>
            <li><strong>Transposition Shortcut:</strong> Moving a term across <span class="note-formula">=</span> flips its operation: <span class="note-formula">+ &harr; -</span> and <span class="note-formula">&times; &harr; &divide;</span>.</li>
            <li>Always <strong>verify</strong> by substituting the solution back into the original equation!</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Equation Type</th>
              <th>Inverse Step</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">x + a = b</span></td>
              <td>Subtract <span class="note-formula">a</span></td>
              <td><span class="note-formula">x + 7 = 19 &rArr; x = 12</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">ax = b</span></td>
              <td>Divide by <span class="note-formula">a</span></td>
              <td><span class="note-formula">6x = -42 &rArr; x = -7</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">ax + b = c</span></td>
              <td>Transpose <span class="note-formula">b</span>, then divide by <span class="note-formula">a</span></td>
              <td><span class="note-formula">3x - 5 = 16 &rArr; 3x = 21 &rArr; x = 7</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">a(x + b) = c</span></td>
              <td>Divide by <span class="note-formula">a</span> (or expand)</td>
              <td><span class="note-formula">4(x - 2) = 20 &rArr; x - 2 = 5 &rArr; x = 7</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Variables on Both Sides</span>
          <p><strong>Problem:</strong> Solve <span class="note-formula">5x - 7 = 2x + 11</span> and verify.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Subtract <span class="note-formula">2x</span> from both sides: <span class="note-formula">3x - 7 = 11</span>.</li>
            <li>Add <span class="note-formula">7</span> to both sides: <span class="note-formula">3x = 18</span>.</li>
            <li>Divide by 3: <span class="note-formula">x = 6</span>.</li>
            <li><strong>Check:</strong> LHS = <span class="note-formula">5(6) - 7 = 23</span>; RHS = <span class="note-formula">2(6) + 11 = 23</span>. Verified!</li>
          </ol>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Fractional Equation</span>
          <p><strong>Problem:</strong> Solve <span class="note-formula">(2x / 3) + 5 = 13</span>.</p>
          <p><strong>Solution:</strong> Subtract 5 &rarr; <span class="note-formula">2x / 3 = 8</span>. Multiply by 3 &rarr; <span class="note-formula">2x = 24</span>. Divide by 2 &rarr; <span class="note-formula">x = 12</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Age / Perimeter Word Problem</span>
          <p><strong>Problem:</strong> A father's age is 5 years more than 3 times his daughter's age. If the father is 44 years old, find the daughter's age.</p>
          <p><strong>Solution:</strong> Let daughter's age be <span class="note-formula">y</span>. Then <span class="note-formula">3y + 5 = 44 &rArr; 3y = 39 &rArr; y = 13 years</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>When expanding <span class="note-formula">3(x + 4)</span>, multiply <strong>both</strong> terms inside: <span class="note-formula">3x + 12</span>, NOT <span class="note-formula">3x + 4</span>!</li>
            <li>Undo addition/subtraction <em>before</em> multiplication/division when isolating the variable term.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Finding the Unknown — Linear Equations Quick Sheet",
          description: "Summary of balancing steps, transposition rules, and word-problem phrasing.",
          htmlContent: `
            <h2>Linear Equations Quick Reference</h2>
            <ul>
              <li><strong>Standard form:</strong> <span class="note-formula">ax + b = c</span> &rArr; <span class="note-formula">x = (c - b)/a</span>.</li>
              <li><strong>Always check:</strong> Plug <span class="note-formula">x</span> back into LHS and RHS to confirm equality.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Solve for x: 4(x - 3) = 20",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "x = 2" },
            { id: "b", text: "x = 5" },
            { id: "c", text: "x = 8" },
            { id: "d", text: "x = 11" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Divide both sides by 4: x - 3 = 5 ⇒ x = 5 + 3 = 8. Check: 4(8 - 3) = 4 × 5 = 20.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If 7x - 9 = 3x + 15, what is the value of x?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "6" },
            { id: "c", text: "8" },
            { id: "d", text: "2.4" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "7x - 3x = 15 + 9 ⇒ 4x = 24 ⇒ x = 6.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The value x = -3 is a valid solution of the equation 2x + 10 = 4.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Substituting x = -3 gives 2(-3) + 10 = -6 + 10 = 4.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL equations whose solution is x = 5:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "3x - 4 = 11" },
            { id: "b", text: "2(x + 1) = 12" },
            { id: "c", text: "(x / 5) + 7 = 8" },
            { id: "d", text: "4x + 2 = 18" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "At x = 5: 3(5)-4 = 11 (a), 2(5+1) = 12 (b), 5/5 + 7 = 8 (c). Meanwhile 4(5)+2 = 22 ≠ 18 (d).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
