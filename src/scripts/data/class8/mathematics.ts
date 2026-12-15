import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS8_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "Ganita Prakash (NCERT Class 8, Parts I & II) — Squares & Cubes, Exponents (Power Play), History of Number Systems, Quadrilaterals, Number Play, Algebraic Identities, Proportional Reasoning, Rational Numbers & Percentages, Baudhāyana-Pythagoras Theorem, Geometric Themes, Data & Line Graphs, Algebra Play, and Area.",
  books: [
    {
      title: "Class 8 Ganita Prakash — Complete Theorem, Identity & Numerical Handbook",
      author: "EduPulse Mathematics Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering all 14 chapters of NCERT Class 8 Ganita Prakash (Parts I & II)—perfect squares/cubes, laws of exponents, quadrilateral hierarchy, algebraic identities, ratio/proportion/percentage, Baudhāyana-Pythagoras theorem, graphs, linear equations, and mensuration.",
      fileName: "class8-ganita-prakash-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Numbers, Powers, Quadrilaterals & Algebra (Ch. 1 - 7)",
          lines: [
            "1. A Square and A Cube: n^2 is sum of first n odd numbers; prime factor pairs for square roots, triplets for cube roots; Hardy-Ramanujan taxi-cab number 1729 = 1^3 + 12^3 = 9^3 + 10^3.",
            "2. Power Play (Exponents): a^m x a^n = a^(m+n); a^m / a^n = a^(m-n); (a^m)^n = a^(mn); a^0 = 1; a^(-n) = 1/a^n; scientific notation a x 10^k (1 <= a < 10).",
            "3. A Story of Numbers: Tally marks, Egyptian/Babylonian (base-60), Roman numerals, and Hindu-Arabic base-10 positional system with Zero (Shunya).",
            "4. Quadrilaterals: Angle sum = 360 deg; Trapezium, Parallelogram, Rhombus, Rectangle, Square, Kite—side, angle, and diagonal properties.",
            "5. Number Play: General algebraic representation (10a + b), digit-reversal puzzles, divisibility tests (3, 9, 11), and Kaprekar/parity reasoning.",
            "6. We Distribute, Yet Things Multiply: (a+b)(c+d), (a+b)^2 = a^2+2ab+b^2, (a-b)^2 = a^2-2ab+b^2, (a+b)(a-b) = a^2-b^2, (x+a)(x+b) = x^2+(a+b)x+ab.",
            "7. Proportional Reasoning-1: Ratios a:b, equivalent ratios, unitary method, direct proportion (x/y = k) vs inverse proportion (xy = k).",
          ],
        },
        {
          heading: "Part II: Fractions, Pythagoras, Geometry, Graphs & Area (Ch. 8 - 14)",
          lines: [
            "8. Fractions in Disguise: Percentages (per 100), fraction <-> decimal <-> percent conversions, profit/loss %, discount, GST, and compound interest A = P(1 + R/100)^n.",
            "9. The Baudhayana-Pythagoras Theorem: Right triangle c^2 = a^2 + b^2; Pythagorean triples (3,4,5), (5,12,13), (8,15,17), (7,24,25); converse check.",
            "10. Proportional Reasoning-2: Time-work rates, speed-distance-time proportionality, map scales, and compound variations.",
            "11. Exploring Some Geometric Themes: Polygons (interior angle sum = (n-2) x 180 deg, exterior sum = 360 deg), symmetry, and 3D-to-2D nets (Euler: V - E + F = 2).",
            "12. Tales by Dots and Lines: Cartesian coordinates (x, y), scatter/dot plots, line graphs showing rate of change over time.",
            "13. Algebra Play: Linear equations in one variable, factorization (common factor, regrouping, identities), and balance puzzles.",
            "14. Area: Trapezium = (1/2)h(a+b), Rhombus = (1/2)d_1 d_2, General Quadrilateral = (1/2)d(h_1+h_2), Circle = pi r^2, Sector & Composite shapes.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 8 Mathematics (Ganita Prakash) — Part I Unit Exam",
      description:
        "Comprehensive Part I exam covering Squares & Cubes, Power Play, Story of Numbers, Quadrilaterals, Number Play, Algebraic Identities, and Proportional Reasoning–1 (Ch. 1–7).",
      durationMinutes: 50,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "A Square and A Cube",
        "Power Play",
        "A Story of Numbers",
        "Quadrilaterals",
        "Number Play",
        "We Distribute, Yet Things Multiply",
        "Proportional Reasoning–1",
      ],
    },
    {
      title: "Class 8 Mathematics (Ganita Prakash) — Part II Unit Exam",
      description:
        "Comprehensive Part II exam covering Fractions/Percentages, Baudhāyana-Pythagoras Theorem, Proportional Reasoning–2, Geometric Themes, Line Graphs, Algebra Play, and Area (Ch. 8–14).",
      durationMinutes: 50,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Fractions in Disguise",
        "The Baudhāyana-Pythagoras Theorem",
        "Proportional Reasoning–2",
        "Exploring Some Geometric Themes",
        "Tales by Dots and Lines",
        "Algebra Play",
        "Area",
      ],
    },
  ],
  chapters: [
    {
      title: "A Square and A Cube",
      description:
        "Perfect squares and cubes, patterns with consecutive odd numbers, prime-factorization methods for square roots and cube roots, and Hardy-Ramanujan numbers.",
      htmlContent: `
        <h2>1. Learning Objectives & Core Definitions</h2>
        <p>When a number $n$ is multiplied by itself, $n \\times n = n^2$ is called its <strong>square</strong>. When multiplied three times, $n \\times n \\times n = n^3$ is called its <strong>cube</strong>. Understanding squares and cubes unlocks area, volume, and the Baudhāyana-Pythagoras theorem.</p>
        <ul>
          <li>Identify perfect squares (ending digits can ONLY be $0, 1, 4, 5, 6, 9$—never $2, 3, 7, 8$).</li>
          <li>Find $\\sqrt{N}$ (pairs of prime factors) and $\\sqrt[3]{N}$ (triplets of prime factors).</li>
          <li>Discover arithmetic patterns linking squares, triangular numbers, and cubes.</li>
        </ul>

        <h2>2. Key Properties & Pattern Table</h2>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Perfect Squares ($n^2$)</th>
              <th>Perfect Cubes ($n^3$)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Prime Factorization Rule</strong></td>
              <td>Every prime factor occurs in <strong>pairs</strong> (even power)</td>
              <td>Every prime factor occurs in <strong>triplets</strong> (multiple of 3)</td>
            </tr>
            <tr>
              <td><strong>Units Digit Check</strong></td>
              <td>Never ends in $2, 3, 7, 8$ or odd number of zeros</td>
              <td>Can end in ANY digit $0$–$9$; trailing zeros in multiples of 3</td>
            </tr>
            <tr>
              <td><strong>Odd-Number Pattern</strong></td>
              <td><span class="note-formula">1 + 3 + 5 + ... (n terms) = n²</span></td>
              <td>$1 = 1^3$; $3+5 = 2^3$; $7+9+11 = 3^3$; $13+15+17+19 = 4^3$</td>
            </tr>
            <tr>
              <td><strong>Sign of Negative Base</strong></td>
              <td>$(-a)^2 = +a^2$ (always positive)</td>
              <td>$(-a)^3 = -a^3$ (preserves negative sign)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">The Famous Hardy–Ramanujan Number (1729)</span>
          <p><span class="note-formula">1729 = 1³ + 12³ = 9³ + 10³</span> — 1729 is the smallest positive integer expressible as the sum of two positive cubes in two different ways!</p>
        </div>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Square Root by Prime Factorization</span>
          <p><strong>Problem:</strong> Find $\\sqrt{1764}$ and check the smallest multiplier if needed.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Prime factorize: $1764 = 2 \\times 882 = 2^2 \\times 441 = 2^2 \\times 3^2 \\times 7^2$.</li>
            <li>Take one factor from each pair: $\\sqrt{1764} = 2 \\times 3 \\times 7 = \\mathbf{42}$.</li>
          </ol>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Smallest Multiplier to Make a Perfect Cube</span>
          <p><strong>Problem:</strong> Find the smallest natural number by which $675$ must be multiplied to obtain a perfect cube.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>$675 = 3 \\times 225 = 3 \\times 3 \\times 75 = 3^3 \\times 5^2$.</li>
            <li>$3$ already forms a triplet ($3^3$), while $5^2$ needs one more $5$ to become $5^3$.</li>
            <li>Therefore, multiply by <strong>$5$</strong> ($675 \\times 5 = 3375 = 15^3$).</li>
          </ol>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Cube Root Estimation via Units Digit</span>
          <p><strong>Problem:</strong> Find $\\sqrt[3]{13824}$.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Group last 3 digits from right: $13 \\;|\\; 824$.</li>
            <li>Units digit of $824$ is $4$, and $4^3 = 64$ ends in $4$ → units digit is <strong>$4$</strong>.</li>
            <li>For leading group $13$: $2^3 = 8 \\le 13 < 27 = 3^3$ → tens digit is <strong>$2$</strong>.</li>
            <li>Hence, $\\sqrt[3]{13824} = \\mathbf{24}$.</li>
          </ol>
        </div>

        <h2>4. Common Misconceptions & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out!</span>
          <ul>
            <li>A number ending in $4$ or $9$ is NOT automatically a perfect square (e.g., $14, 19, 24$ are not squares!).</li>
            <li>Cube of an even number is even; cube of an odd number is odd; $\\sqrt[3]{-27} = -3$.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Squares (1–25) & Cubes (1–12) Rapid Reference Table",
          description: "Quick memorization sheet for Class 8 Ganita Prakash calculations.",
          htmlContent: `
            <h2>Squares &amp; Cubes Reference</h2>
            <p><strong>Squares:</strong> 11²=121, 12²=144, 13²=169, 14²=196, 15²=225, 16²=256, 17²=289, 18²=324, 19²=361, 20²=400, 25²=625.</p>
            <p><strong>Cubes:</strong> 1³=1, 2³=8, 3³=27, 4³=64, 5³=125, 6³=216, 7³=343, 8³=512, 9³=729, 10³=1000, 11³=1331, 12³=1728.</p>
          `,
        },
      ],
      questions: [
        {
          text: "Which of the following numbers CANNOT be a perfect square regardless of its other digits?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2025" },
            { id: "b", text: "1936" },
            { id: "c", text: "4578" },
            { id: "d", text: "1089" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Perfect squares never end in 2, 3, 7, or 8. Since 4578 ends in 8, it cannot be a perfect square.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the smallest natural number by which 675 must be multiplied so that the product becomes a perfect cube?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3" },
            { id: "b", text: "5" },
            { id: "c", text: "15" },
            { id: "d", text: "25" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "675 = 3^3 × 5^2. Multiplying by 5 completes the triplet 5^3, giving 3375 = 15^3.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The sum of the first 9 consecutive odd natural numbers (1 + 3 + 5 + ... + 17) equals 81.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. The sum of the first n odd natural numbers is n²; for n = 9, 9² = 81.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about squares and cubes:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1729 = 1³ + 12³ = 9³ + 10³ is the smallest Hardy-Ramanujan number" },
            { id: "b", text: "The cube of a negative integer is always negative" },
            { id: "c", text: "√1764 = 42" },
            { id: "d", text: "A perfect square can end with three zeros (e.g., 1000)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are mathematically true; perfect squares only end in an EVEN number of zeros.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the exact value of the cube root ∛(−27)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "+3" },
            { id: "b", text: "−9" },
            { id: "c", text: "−3" },
            { id: "d", text: "It does not exist as an integer" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Since (−3) × (−3) × (−3) = −27, the cube root ∛(−27) equals −3.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the three-digit grouping and units-digit estimation method, what is ∛13824?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "14" },
            { id: "b", text: "24" },
            { id: "c", text: "26" },
            { id: "d", text: "34" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Group 13 | 824: 824 ends in 4 (and 4³ = 64 ends in 4), so units digit is 4. For 13, 2³ = 8 ≤ 13 < 27 = 3³, so tens digit is 2. Thus ∛13824 = 24.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the smallest natural number by which 1,188 must be divided so that the quotient becomes a perfect square?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3" },
            { id: "b", text: "11" },
            { id: "c", text: "12" },
            { id: "d", text: "33" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Prime factorize: 1188 = 2² × 3³ × 11¹. The unpaired prime factors are one 3 and one 11 (3 × 11 = 33). Dividing by 33 gives 1188 ÷ 33 = 36 = 6².",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Any whole number ending in the digit 4 or 9 (such as 14, 19, or 24) is guaranteed to be a perfect square.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. While perfect squares only end in 0, 1, 4, 5, 6, or 9, ending in those digits does not guarantee a number is a square (e.g., 14, 19, and 24 are not perfect squares).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL mathematically valid properties of squares and cubes:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "3 + 5 = 2³ and 7 + 9 + 11 = 3³ follow the consecutive odd-number cube pattern" },
            { id: "b", text: "In the prime factorization of any perfect square, every prime factor has an even exponent" },
            { id: "c", text: "The square of any negative integer (−a)² is always negative" },
            { id: "d", text: "The cube of any even integer is always even and divisible by 8" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (d) are mathematically true [(2k)³ = 8k³]; (−a)² = +a² is always positive for non-zero a (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Power Play",
      description:
        "Positive, zero, and negative integer exponents, laws of exponents, scientific notation (standard form) for astronomical and microscopic scales.",
      htmlContent: `
        <h2>1. Learning Objectives & Concept of Exponents</h2>
        <p>In <strong>Power Play</strong>, exponents extend beyond positive integers to <strong>zero</strong> and <strong>negative integers</strong>. Repeated division by the base $a$ reveals why $a^0 = 1$ ($a \\neq 0$) and $a^{-n} = \\frac{1}{a^n}$.</p>
        <p>Consider base $2$: $2^3 = 8$, $2^2 = 4$, $2^1 = 2$, $2^0 = 1$, $2^{-1} = \\frac{1}{2}$, $2^{-2} = \\frac{1}{4}$.</p>

        <h2>2. Complete Laws of Exponents Table ($a, b \\neq 0$)</h2>
        <table>
          <thead>
            <tr>
              <th>Law Name</th>
              <th>Formula</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Product Law</td>
              <td><span class="note-formula">aᵐ × aⁿ = aᵐ⁺ⁿ</span></td>
              <td>$3^{-4} \\times 3^{7} = 3^{3} = 27$</td>
            </tr>
            <tr>
              <td>Quotient Law</td>
              <td><span class="note-formula">aᵐ ÷ aⁿ = aᵐ⁻ⁿ</span></td>
              <td>$5^{2} \\div 5^{-3} = 5^{2 - (-3)} = 5^{5}$</td>
            </tr>
            <tr>
              <td>Power of a Power</td>
              <td><span class="note-formula">(aᵐ)ⁿ = aᵐⁿ</span></td>
              <td>$(2^{-2})^{3} = 2^{-6} = \\frac{1}{64}$</td>
            </tr>
            <tr>
              <td>Same Exponent Product / Quotient</td>
              <td><span class="note-formula">(ab)ᵐ = aᵐbᵐ ; (a/b)ᵐ = aᵐ/bᵐ</span></td>
              <td>$(2 \\times 5)^{-3} = 10^{-3} = 0.001$</td>
            </tr>
            <tr>
              <td>Zero &amp; Negative Exponent</td>
              <td><span class="note-formula">a⁰ = 1 ; a⁻ⁿ = 1/aⁿ</span></td>
              <td>$(3/4)^{-2} = (4/3)^2 = 16/9$</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Standard Form (Scientific Notation)</span>
          <p>Any positive number is written in standard form as <span class="note-formula">k × 10ⁿ</span> where <span class="note-formula">1 ≤ k &lt; 10</span> and $n$ is an integer. Large numbers have positive $n$; very small decimals have negative $n$.</p>
        </div>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Simplifying Negative Exponents</span>
          <p><strong>Problem:</strong> Evaluate $\\left(\\frac{1}{3}\\right)^{-2} + \\left(\\frac{1}{2}\\right)^{-3} - (5)^0$.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>$(1/3)^{-2} = 3^2 = 9$.</li>
            <li>$(1/2)^{-3} = 2^3 = 8$.</li>
            <li>$5^0 = 1$.</li>
            <li>Total $= 9 + 8 - 1 = \\mathbf{16}$.</li>
          </ol>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Solving Exponential Equations</span>
          <p><strong>Problem:</strong> Find $m$ if $(-3)^{m+1} \\times (-3)^{5} = (-3)^{7}$.</p>
          <p><strong>Solution:</strong> Using $a^x \\times a^y = a^{x+y}$: $(-3)^{(m+1)+5} = (-3)^7 \\implies m + 6 = 7 \\implies \\mathbf{m = 1}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Scientific Notation Conversion</span>
          <p><strong>Problem:</strong> Express the diameter of a red blood cell, $0.000007\\text{ m}$, and Earth–Sun distance, $149,600,000,000\\text{ m}$, in standard form.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Move decimal 6 places right: $0.000007 = \\mathbf{7 \\times 10^{-6}\\text{ m}}$.</li>
            <li>Move decimal 11 places left: $149,600,000,000 = \\mathbf{1.496 \\times 10^{11}\\text{ m}}$.</li>
          </ul>
        </div>

        <h2>4. Common Errors & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Caution</span>
          <ul>
            <li>$2^{-3}$ is $\\frac{1}{8}$ (positive fraction!), NOT $-8$! A negative exponent indicates a <strong>reciprocal</strong>, not a negative sign.</li>
            <li>In $k \\times 10^n$, ensure $k$ has exactly one non-zero digit before the decimal point (e.g., $3.4 \\times 10^5$, not $34 \\times 10^4$).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the value of (3⁰ + 4⁻¹) × 2²?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5" },
            { id: "b", text: "1" },
            { id: "c", text: "4" },
            { id: "d", text: "16" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "3⁰ = 1 and 4⁻¹ = 1/4. Thus (1 + 1/4) × 4 = (5/4) × 4 = 5.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How is 0.000052 written in standard scientific notation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "52 × 10⁻⁶" },
            { id: "b", text: "5.2 × 10⁻⁵" },
            { id: "c", text: "5.2 × 10⁵" },
            { id: "d", text: "0.52 × 10⁻⁴" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Moving the decimal 5 places right gives 5.2 (between 1 and 10), so 0.000052 = 5.2 × 10⁻⁵.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The value of 2⁻³ is equal to -8.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. 2⁻³ = 1 / 2³ = 1/8, which is positive.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct exponent identities (for non-zero a, b):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "aᵐ ÷ aⁿ = aᵐ⁻ⁿ" },
            { id: "b", text: "(a/b)⁻ⁿ = (b/a)ⁿ" },
            { id: "c", text: "(aᵐ)ⁿ = aᵐⁿ" },
            { id: "d", text: "aᵐ + aⁿ = aᵐ⁺ⁿ" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are valid exponent laws; addition of powers does NOT add exponents.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Evaluate (1/3)⁻² + (1/2)⁻³ − 5⁰:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12" },
            { id: "b", text: "14" },
            { id: "c", text: "16" },
            { id: "d", text: "18" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "(1/3)⁻² = 3² = 9; (1/2)⁻³ = 2³ = 8; 5⁰ = 1. Thus 9 + 8 − 1 = 16.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the value of m if (−3)ᵐ⁺¹ × (−3)⁵ = (−3)⁷:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "m = 0" },
            { id: "b", text: "m = 1" },
            { id: "c", text: "m = 2" },
            { id: "d", text: "m = 3" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Using aˣ × aʸ = aˣ⁺ʸ: (−3)ᵐ⁺¹⁺⁵ = (−3)⁷ ⇒ m + 6 = 7 ⇒ m = 1.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The Sun–Earth distance is roughly 1.5 × 10¹¹ m and the diameter of a red blood cell is 7.5 × 10⁻⁶ m. Approximately how many times larger is the Sun–Earth distance than a red blood cell?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 × 10⁵ times" },
            { id: "b", text: "5 × 10¹⁷ times" },
            { id: "c", text: "2 × 10¹⁷ times" },
            { id: "d", text: "2 × 10¹⁶ times" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Ratio = (1.5 × 10¹¹) / (7.5 × 10⁻⁶) = 0.2 × 10¹¹⁻⁽⁻⁶⁾ = 0.2 × 10¹⁷ = 2 × 10¹⁶ times.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The number 34 × 10⁴ is written in valid standard scientific notation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. In standard form k × 10ⁿ, the coefficient must satisfy 1 ≤ k < 10; thus 34 × 10⁴ must be written as 3.4 × 10⁵.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL exponential expressions whose simplified value equals 16:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(2⁻²)⁻²" },
            { id: "b", text: "(4⁻¹ + 4⁻¹)⁻¹" },
            { id: "c", text: "2⁷ ÷ 2³" },
            { id: "d", text: "(1/4)⁻²" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(2⁻²)⁻² = 2⁴ = 16 (a), 2⁷ ÷ 2³ = 2⁴ = 16 (c), and (1/4)⁻² = 4² = 16 (d). Meanwhile (1/4 + 1/4)⁻¹ = (1/2)⁻¹ = 2 (b is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "A Story of Numbers",
      description:
        "Historical evolution of numerals—tally marks, Egyptian additive hieroglyphs, Babylonian base-60, Roman numerals, Mayan vigesimal, and the Indian base-10 positional system with zero.",
      htmlContent: `
        <h2>1. Why Number Systems Evolved</h2>
        <p>Before modern digits $0$–$9$, ancient civilizations counted sheep, grain, and lunar days using notches on bones, clay tokens, and symbols. Comparing ancient systems teaches us why the <strong>Hindu–Arabic decimal place-value system</strong> (with <strong>Zero / Śūnya</strong>) became humanity's universal mathematical language.</p>

        <h2>2. Comparison of Historic Number Systems</h2>
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Base &amp; Type</th>
              <th>Zero Symbol?</th>
              <th>Key Feature / Limitation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Tally Marks</strong></td>
              <td>Base-1 / Grouping of 5</td>
              <td>No</td>
              <td>Simple counting; impractical for large numbers</td>
            </tr>
            <tr>
              <td><strong>Egyptian Hieroglyphs</strong></td>
              <td>Base-10 (Additive)</td>
              <td>No</td>
              <td>Separate symbols for $1, 10, 100, 1000\\ldots$; order doesn't change value</td>
            </tr>
            <tr>
              <td><strong>Roman Numerals</strong></td>
              <td>Additive + Subtractive ($I, V, X, L, C, D, M$)</td>
              <td>No</td>
              <td>IV = 4, IX = 9, XL = 40; hard to multiply/divide directly</td>
            </tr>
            <tr>
              <td><strong>Babylonian</strong></td>
              <td>Base-60 (Sexagesimal)</td>
              <td>Placeholder later</td>
              <td>Survives today in <strong>60 seconds/minute</strong> and <strong>360° circle</strong></td>
            </tr>
            <tr>
              <td><strong>Indian (Hindu–Arabic)</strong></td>
              <td>Base-10 Positional</td>
              <td><strong>Yes (Śūnya / 0)</strong></td>
              <td>Only 10 digits ($0$–$9$) represent any number; effortless arithmetic</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">India's Gift of Zero &amp; Positional Notation</span>
          <p>Indian mathematicians—including <strong>Āryabhaṭa</strong>, <strong>Brahmagupta</strong> (who formalized rules of arithmetic with zero and negative numbers in <em>Brāhmasphuṭasiddhānta</em>, 628 CE), and the <strong>Bakhshali manuscript</strong>—perfected base-10 positional notation where a digit's value depends on its place ($10^0, 10^1, 10^2\\ldots$).</p>
        </div>

        <h2>3. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Converting Roman to Hindu–Arabic &amp; Vice Versa</span>
          <p><strong>Problem:</strong> Write $1947$ in Roman numerals, and decode $\\text{MCMXCIX}$.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>$1947 = 1000 (M) + 900 (CM) + 40 (XL) + 7 (VII) = \\mathbf{MCMXLVII}$.</li>
            <li>$\\text{MCMXCIX} = 1000 + (1000-100) + (100-10) + (10-1) = 1000 + 900 + 90 + 9 = \\mathbf{1999}$.</li>
          </ul>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Base-60 (Babylonian) Conversion</span>
          <p><strong>Problem:</strong> Express $(2, 15)_{60}$ in base-10 (just like $2\\text{ hours }15\\text{ minutes}$ in minutes!).</p>
          <p><strong>Solution:</strong> $2 \\times 60^1 + 15 \\times 60^0 = 120 + 15 = \\mathbf{135}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Binary (Base-2) Bridge to Computing</span>
          <p><strong>Problem:</strong> Convert binary $1011_2$ to decimal.</p>
          <p><strong>Solution:</strong> $1\\times 2^3 + 0\\times 2^2 + 1\\times 2^1 + 1\\times 2^0 = 8 + 0 + 2 + 1 = \\mathbf{11}$.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Roman Numeral Rules</span>
          <ul>
            <li>$I, X, C, M$ can repeat at most 3 times ($XXX = 30$, but $40 = XL$, not $XXXX$). $V, L, D$ are NEVER repeated or subtracted.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which ancient number system used Base-60 (sexagesimal), whose legacy still shapes how we measure minutes and degrees?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Roman system" },
            { id: "b", text: "Babylonian system" },
            { id: "c", text: "Egyptian tally system" },
            { id: "d", text: "Binary system" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Mesopotamian/Babylonian system used base-60, which survives in 60s/min, 60min/hr, and 360° in a circle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the Hindu–Arabic value of the Roman numeral MCMXLIV?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1944" },
            { id: "b", text: "1964" },
            { id: "c", text: "1444" },
            { id: "d", text: "2044" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "M(1000) + CM(900) + XL(40) + IV(4) = 1944.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Roman numerals include a dedicated symbol for zero and use pure base-10 place value.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Roman numerals are additive/subtractive without a zero symbol; positional base-10 with zero originated in India.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about positional number systems:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "In base-10, the place value of 5 in 540 is 5 × 10² = 500" },
            { id: "b", text: "Zero acts both as a placeholder and as an arithmetic number" },
            { id: "c", text: "Brahmagupta gave systematic rules for operations involving zero" },
            { id: "d", text: "Base-2 (binary) is unsuitable for modern digital computers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; binary (base-2) is the exact foundation of modern digital computers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How is the year 1947 written in standard Roman numerals?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "MCMLVII" },
            { id: "b", text: "MCMXLVII" },
            { id: "c", text: "MDCCCCXLVII" },
            { id: "d", text: "MXMXLVII" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "1947 = 1000 (M) + 900 (CM) + 40 (XL) + 7 (VII) = MCMXLVII.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the base-10 (Hindu–Arabic) values of the binary number 1011₂ and the base-60 number (2, 15)₆₀ respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9 and 75" },
            { id: "b", text: "13 and 120" },
            { id: "c", text: "11 and 135" },
            { id: "d", text: "15 and 135" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11. In base-60, (2, 15)₆₀ = 2×60 + 15 = 135 (just like 2 h 15 min = 135 min).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is XXXX invalid for 40 and VX invalid for 5 in standard Roman numeral rules?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because X stands for 50 and V stands for 100" },
            { id: "b", text: "Because Roman numerals only go up to 39" },
            { id: "c", text: "Because subtractive notation is forbidden in Roman numerals" },
            { id: "d", text: "Because I, X, C, M can repeat at most 3 times (40 = XL) and V, L, D are never repeated or subtracted" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Standard Roman numeral rules allow repeating I, X, C, M up to three times only and forbid repeating or subtracting V, L, or D.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In an additive hieroglyphic number system (like ancient Egyptian numerals), changing the order of symbols does not change the number's value, unlike in positional systems.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Additive systems simply sum the fixed values of each symbol regardless of position, whereas positional systems multiply digits by powers of the base.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate historical and mathematical statements about number systems:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Indian scholars Āryabhaṭa and Brahmagupta played foundational roles in base-10 positional arithmetic and zero (Śūnya)" },
            { id: "b", text: "The Roman numeral MCMXCIX evaluates to 1999" },
            { id: "c", text: "In Roman numerals, symbols V, L, and D may each be repeated twice (such as LL = 100)" },
            { id: "d", text: "In base-10 positional notation, shifting a digit one place left multiplies its place value by 10" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (d) are true; V, L, and D are NEVER repeated (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Quadrilaterals",
      description:
        "Classification and geometric properties of trapezium, kite, parallelogram, rhombus, rectangle, and square—sides, angles, and diagonals.",
      htmlContent: `
        <h2>1. Angle Sum &amp; Quadrilateral Family</h2>
        <p>A <strong>quadrilateral</strong> is a 4-sided closed polygon. Drawing one diagonal splits any convex quadrilateral into two triangles, proving that the <strong>sum of its four interior angles is always $180^\\circ + 180^\\circ = 360^\\circ$</strong>.</p>

        <h2>2. Properties of Special Quadrilaterals</h2>
        <table>
          <thead>
            <tr>
              <th>Quadrilateral</th>
              <th>Sides</th>
              <th>Angles</th>
              <th>Diagonals</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Trapezium</strong></td>
              <td>At least 1 pair of opposite sides parallel</td>
              <td>Co-interior angles on non-parallel sides sum to $180^\\circ$</td>
              <td>Equal only if isosceles trapezium</td>
            </tr>
            <tr>
              <td><strong>Kite</strong></td>
              <td>2 distinct pairs of equal adjacent sides</td>
              <td>One pair of opposite angles equal</td>
              <td><strong>Perpendicular ($90^\\circ$)</strong>; longer bisects shorter</td>
            </tr>
            <tr>
              <td><strong>Parallelogram</strong></td>
              <td>Both pairs of opposite sides parallel &amp; equal</td>
              <td>Opposite angles equal; adjacent sum = $180^\\circ$</td>
              <td><strong>Bisect each other</strong></td>
            </tr>
            <tr>
              <td><strong>Rectangle</strong></td>
              <td>Opposite sides equal &amp; parallel</td>
              <td>All 4 angles $= 90^\\circ$</td>
              <td><strong>Equal</strong> and bisect each other</td>
            </tr>
            <tr>
              <td><strong>Rhombus</strong></td>
              <td>All 4 sides equal; opposite parallel</td>
              <td>Opposite angles equal</td>
              <td><strong>Bisect each other at $90^\\circ$</strong></td>
            </tr>
            <tr>
              <td><strong>Square</strong></td>
              <td>All 4 sides equal; opposite parallel</td>
              <td>All 4 angles $= 90^\\circ$</td>
              <td><strong>Equal AND bisect at $90^\\circ$</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Inclusion Hierarchy</span>
          <p>Every <strong>Square</strong> is both a <strong>Rectangle</strong> and a <strong>Rhombus</strong>; every Rectangle, Rhombus, and Square is a <strong>Parallelogram</strong>; and every Parallelogram is a <strong>Trapezium</strong> (under the inclusive definition "at least one pair of parallel sides").</p>
        </div>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Parallelogram Angles in Ratio</span>
          <p><strong>Problem:</strong> Two adjacent angles of a parallelogram are in the ratio $4 : 5$. Find all four angles.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Adjacent angles of a parallelogram are supplementary: $4x + 5x = 180^\\circ \\implies 9x = 180^\\circ \\implies x = 20^\\circ$.</li>
            <li>Angles are $4(20^\\circ) = 80^\\circ$ and $5(20^\\circ) = 100^\\circ$.</li>
            <li>Since opposite angles are equal, all four angles are <strong>$80^\\circ, 100^\\circ, 80^\\circ, 100^\\circ$</strong>.</li>
          </ol>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Diagonals of a Rectangle</span>
          <p><strong>Problem:</strong> In rectangle $ABCD$, diagonals $AC$ and $BD$ intersect at $O$. If $OA = (3x + 2)\\text{ cm}$ and $OD = (5x - 4)\\text{ cm}$, find $x$ and $AC$.</p>
          <p><strong>Solution:</strong> Rectangle diagonals are equal and bisect each other, so $OA = OD$.</p>
          <p>$3x + 2 = 5x - 4 \\implies 2x = 6 \\implies \\mathbf{x = 3}$. Thus $OA = 3(3)+2 = 11\\text{ cm}$, and $AC = 2 \\times 11 = \\mathbf{22\\text{ cm}}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Rhombus Perimeter from Diagonals</span>
          <p><strong>Problem:</strong> Diagonals of a rhombus measure $12\\text{ cm}$ and $16\\text{ cm}$. Find its side length and perimeter.</p>
          <p><strong>Solution:</strong> Half-diagonals are $6\\text{ cm}$ and $8\\text{ cm}$ meeting at $90^\\circ$. Side $= \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}$. Perimeter $= 4 \\times 10 = \\mathbf{40\\text{ cm}}$.</p>
        </div>

        <h2>4. Common Misconceptions</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li>A rhombus does NOT necessarily have equal diagonals (only a square/rectangle does); a rectangle does NOT necessarily have perpendicular diagonals (only a square/rhombus/kite does).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which quadrilateral ALWAYS has diagonals that are BOTH equal in length AND perpendicular bisectors of each other?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rhombus" },
            { id: "b", text: "Rectangle" },
            { id: "c", text: "Square" },
            { id: "d", text: "Kite" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "A square combines rectangle (equal diagonals) and rhombus (perpendicular bisector diagonals).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two adjacent angles of a parallelogram are (2x + 10)° and (3x - 30)°. What is the value of x?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "32" },
            { id: "b", text: "40" },
            { id: "c", text: "36" },
            { id: "d", text: "45" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "(2x + 10) + (3x - 30) = 180 => 5x - 20 = 180 => 5x = 200 => x = 40.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Every rhombus is a parallelogram, and every square is a rhombus.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. All 4 equal sides guarantee opposite sides are parallel (parallelogram), and a square has all 4 sides equal (rhombus).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL properties that are ALWAYS true for every parallelogram:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Opposite sides are equal and parallel" },
            { id: "b", text: "Opposite angles are equal" },
            { id: "c", text: "Diagonals bisect each other" },
            { id: "d", text: "All four angles are 90°" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) hold for every parallelogram; 90° angles only hold for rectangles and squares.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two adjacent angles of a parallelogram are in the ratio 4 : 5. What are the four interior angles of the parallelogram?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "72°, 108°, 72°, 108°" },
            { id: "b", text: "80°, 100°, 80°, 100°" },
            { id: "c", text: "60°, 120°, 60°, 120°" },
            { id: "d", text: "40°, 50°, 130°, 140°" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Adjacent angles are supplementary: 4x + 5x = 180° ⇒ x = 20°. Angles are 80° and 100°, and opposite angles are equal: 80°, 100°, 80°, 100°.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In rectangle ABCD, diagonals AC and BD intersect at O. If OA = (3x + 2) cm and OD = (5x − 4) cm, find x and the total length of diagonal AC.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "x = 2, AC = 16 cm" },
            { id: "b", text: "x = 3, AC = 11 cm" },
            { id: "c", text: "x = 3, AC = 22 cm" },
            { id: "d", text: "x = 4, AC = 28 cm" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Rectangle diagonals are equal and bisect each other, so OA = OD ⇒ 3x + 2 = 5x − 4 ⇒ 2x = 6 ⇒ x = 3. Thus OA = 11 cm, so AC = 2 × 11 = 22 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The diagonals of a rhombus measure 12 cm and 16 cm. What is the perimeter of the rhombus?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "28 cm" },
            { id: "b", text: "56 cm" },
            { id: "c", text: "20 cm" },
            { id: "d", text: "40 cm" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Diagonals of a rhombus bisect at 90°, forming right triangles with legs 6 cm and 8 cm. Side = √(6² + 8²) = √100 = 10 cm, so perimeter = 4 × 10 = 40 cm.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Every rhombus automatically has equal diagonals, and every rectangle automatically has diagonals perpendicular to each other.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. A rhombus has perpendicular diagonals (equal only if it is a square), and a rectangle has equal diagonals (perpendicular only if it is a square).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true geometric inclusion and angle facts for quadrilaterals:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Drawing one diagonal divides any convex quadrilateral into two triangles, proving its interior angles sum to 360°" },
            { id: "b", text: "Under the inclusive definition ('at least one pair of parallel sides'), every parallelogram is a trapezium" },
            { id: "c", text: "In every kite, both pairs of opposite angles are equal and the two diagonals have equal length" },
            { id: "d", text: "Every square is simultaneously a rectangle, a rhombus, and a parallelogram" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (d) are true; in a kite only ONE pair of opposite angles is equal and the diagonals are generally unequal in length (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Number Play",
      description:
        "Generalized two-digit and three-digit numbers (10a + b), digit-reversal tricks, divisibility tests by 3, 9, and 11, cryptarithms, and parity reasoning.",
      htmlContent: `
        <h2>1. Generalized Form of Numbers</h2>
        <p>Why do number-magic tricks always work? Writing numbers in <strong>generalized algebraic form</strong> turns mystery into proof! A two-digit number $ab$ (tens digit $a \\neq 0$, units digit $b$) equals <span class="note-formula">10a + b</span>, and a three-digit number $abc$ equals <span class="note-formula">100a + 10b + c</span>.</p>

        <h2>2. Classic Divisibility Proofs &amp; Rules</h2>
        <table>
          <thead>
            <tr>
              <th>Divisor</th>
              <th>Rule</th>
              <th>Why It Works Algebraically</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>3 or 9</strong></td>
              <td>Sum of digits is divisible by 3 or 9</td>
              <td>$100a+10b+c = 99a+9b+(a+b+c)$; $99a+9b$ is always divisible by 9 (and 3)!</td>
            </tr>
            <tr>
              <td><strong>11</strong></td>
              <td>Alternating sum $(c - b + a)$ is divisible by 11</td>
              <td>$100a+10b+c = 99a + 11b + (a - b + c)$</td>
            </tr>
            <tr>
              <td><strong>2-Digit Reversal Sum</strong></td>
              <td>$ab + ba$ is ALWAYS divisible by <strong>11</strong></td>
              <td>$(10a+b)+(10b+a) = 11(a+b)$</td>
            </tr>
            <tr>
              <td><strong>2-Digit Reversal Difference</strong></td>
              <td>$|ab - ba|$ is ALWAYS divisible by <strong>9</strong></td>
              <td>$(10a+b)-(10b+a) = 9(a-b)$</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">3-Digit Reversal Magic (1089 Trick)</span>
          <p>For any 3-digit number $abc$ with $a > c$: $(100a+10b+c) - (100c+10b+a) = 99(a - c)$. Reversing the difference and adding ALWAYS gives $1089$ (for $a - c \\ge 2$)!</p>
        </div>

        <h2>3. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Missing Digit for Divisibility by 9</span>
          <p><strong>Problem:</strong> If $24x7$ is a multiple of $9$, where $x$ is a single digit ($0$–$9$), find $x$.</p>
          <p><strong>Solution:</strong> Sum of digits $= 2 + 4 + x + 7 = 13 + x$. Next multiple of $9$ is $18$, so $13 + x = 18 \\implies \\mathbf{x = 5}$ (check: $2457 \\div 9 = 273$).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Divisibility by 11</span>
          <p><strong>Problem:</strong> Find digit $z$ so that $7z38$ is divisible by $11$.</p>
          <p><strong>Solution:</strong> Alternating difference: $(7 + 3) - (z + 8) = 2 - z$. For $2 - z$ to be $0$ (or $\\pm 11$), $\\mathbf{z = 2}$ ($7238 \\div 11 = 658$).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Cryptarithm (Letters for Digits)</span>
          <p><strong>Problem:</strong> Solve $AB + 37 = 6A$, where $A$ and $B$ are distinct digits.</p>
          <p><strong>Solution:</strong> Check units column: $B + 7$ ends in $A$. If there is no carry, $A = 3$ would fail ($3 + 3 = 6$). With carry $1$ into tens place: $A + 3 + 1 = 6 \\implies \\mathbf{A = 2}$. Then $B + 7 = 12 \\implies \\mathbf{B = 5}$. Check: $25 + 37 = 62$!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Shortcut Check</span>
          <ul>
            <li>Remember: $ab + ba = 11(a+b)$ and $ab - ba = 9(a-b)$. Also check ALL possible single-digit values ($0$–$9$) when $x$ can make multiple multiples of 3 or 9!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If a 2-digit number ab (a ≠ b) and its reversal ba are added together, their sum is ALWAYS divisible by:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9" },
            { id: "b", text: "11" },
            { id: "c", text: "7" },
            { id: "d", text: "13" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "(10a + b) + (10b + a) = 11(a + b), which is always divisible by 11.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If the 4-digit number 51y8 is divisible by 9, what is the single-digit value of y?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2" },
            { id: "b", text: "4" },
            { id: "c", text: "5" },
            { id: "d", text: "7" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Sum = 5 + 1 + y + 8 = 14 + y. Since 18 is the multiple of 9 in range, y = 18 - 14 = 4.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The difference between any 2-digit number and its digit reversal (|ab - ba|) is always divisible by 9.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. |(10a + b) - (10b + a)| = 9|a - b|, always a multiple of 9.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL numbers that are divisible by BOTH 3 and 11:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "132" },
            { id: "b", text: "264" },
            { id: "c", text: "396" },
            { id: "d", text: "121" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "132, 264, and 396 are multiples of 33 (both 3 and 11); 121 is divisible by 11 but not 3 (digit sum 4).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Find the single digit z (0–9) such that the 4-digit number 7z38 is divisible by 11:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "z = 1" },
            { id: "b", text: "z = 2" },
            { id: "c", text: "z = 4" },
            { id: "d", text: "z = 9" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Alternating digit sum difference = (7 + 3) − (z + 8) = 2 − z. Setting 2 − z = 0 gives z = 2 (check: 7238 ÷ 11 = 658).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the cryptarithm AB + 37 = 6A (where A and B represent single digits 0–9 with A ≠ 0), what are A and B?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A = 3, B = 6" },
            { id: "b", text: "A = 2, B = 7" },
            { id: "c", text: "A = 2, B = 5" },
            { id: "d", text: "A = 1, B = 4" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "With a carry of 1 from the units column, tens column gives A + 3 + 1 = 6 ⇒ A = 2. Then units column B + 7 = 12 ⇒ B = 5. Check: 25 + 37 = 62.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Take any 3-digit number abc with a − c ≥ 2, reverse it to cba, and let D = (100a + 10b + c) − (100c + 10b + a). Which statement proves D's divisibility and the outcome when D is reversed and added to itself?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "D = 10(a − c), and reversing + adding always equals 990" },
            { id: "b", text: "D = 9(a − c), and reversing + adding always equals 999" },
            { id: "c", text: "D = 11(a + c), and reversing + adding always equals 1001" },
            { id: "d", text: "D = 99(a − c), and reversing D and adding to D always gives 1089" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "(100a + 10b + c) − (100c + 10b + a) = 99(a − c). For 2 ≤ a − c ≤ 9, D is one of 198, 297, ..., 891, whose reversal sum always equals 1089.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If the 4-digit number 24x7 is a multiple of 3, then x = 2 is the ONLY possible single-digit value for x.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Digit sum = 2 + 4 + x + 7 = 13 + x. To make 13 + x a multiple of 3 (15, 18, or 21), x can be 2, 5, OR 8.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL mathematically valid algebraic proofs and divisibility facts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "100a + 10b + c = 99a + 9b + (a + b + c), proving divisibility by 9 depends solely on the digit sum a + b + c" },
            { id: "b", text: "For any 2-digit number ab, its generalized value equals 10b + a" },
            { id: "c", text: "8514 is divisible by 11 because (8 + 1) − (5 + 4) = 0" },
            { id: "d", text: "For any two digits a and b, |ab − ba| = 9|a − b|" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (c), and (d) are true; the generalized form of two-digit number ab (tens digit a, units digit b) is 10a + b, not 10b + a (b is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "We Distribute, Yet Things Multiply",
      description:
        "Multiplying monomials, binomials, and polynomials using the distributive property, geometric area models, and the four standard algebraic identities.",
      htmlContent: `
        <h2>1. From Distributive Law to Standard Identities</h2>
        <p>Every algebraic multiplication builds on one core rule: <span class="note-formula">a(b + c) = ab + ac</span>. Applying it twice lets us multiply two binomials $(a + b)(c + d) = ac + ad + bc + bd$, which visually corresponds to splitting a rectangle of sides $(a+b)$ and $(c+d)$ into four smaller sub-rectangles!</p>

        <h2>2. The Four Pillars (Standard Identities)</h2>
        <table>
          <thead>
            <tr>
              <th>Identity</th>
              <th>Expanded Form</th>
              <th>Quick Mental Math Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Identity I</td>
              <td><span class="note-formula">(a + b)² = a² + 2ab + b²</span></td>
              <td>$103^2 = (100+3)^2 = 10000 + 600 + 9 = 10609$</td>
            </tr>
            <tr>
              <td>Identity II</td>
              <td><span class="note-formula">(a - b)² = a² - 2ab + b²</span></td>
              <td>$98^2 = (100-2)^2 = 10000 - 400 + 4 = 9604$</td>
            </tr>
            <tr>
              <td>Identity III</td>
              <td><span class="note-formula">(a + b)(a - b) = a² - b²</span></td>
              <td>$53 \\times 47 = (50+3)(50-3) = 2500 - 9 = 2491$</td>
            </tr>
            <tr>
              <td>Identity IV</td>
              <td><span class="note-formula">(x + a)(x + b) = x² + (a+b)x + ab</span></td>
              <td>$104 \\times 106 = 100^2 + 10(100) + 24 = 11024$</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Expanding Using Identities</span>
          <p><strong>Problem:</strong> Expand $(3x - 4y)^2$.</p>
          <p><strong>Solution:</strong> Using $(a-b)^2 = a^2 - 2ab + b^2$ with $a = 3x, b = 4y$:<br/>
          $(3x)^2 - 2(3x)(4y) + (4y)^2 = \\mathbf{9x^2 - 24xy + 16y^2}$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Difference of Squares Evaluation</span>
          <p><strong>Problem:</strong> Evaluate $89^2 - 11^2$ without calculating squares directly.</p>
          <p><strong>Solution:</strong> $a^2 - b^2 = (a+b)(a-b) = (89+11)(89-11) = 100 \\times 78 = \\mathbf{7800}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Using $x + \\frac{1}{x}$ Identity</span>
          <p><strong>Problem:</strong> If $x + \\frac{1}{x} = 5$, find $x^2 + \\frac{1}{x^2}$.</p>
          <p><strong>Solution:</strong> Square both sides: $\\left(x + \\frac{1}{x}\\right)^2 = x^2 + 2(x)\\left(\\frac{1}{x}\\right) + \\frac{1}{x^2} = 25 \\implies x^2 + 2 + \\frac{1}{x^2} = 25 \\implies \\mathbf{x^2 + \\frac{1}{x^2} = 23}$.</p>
        </div>

        <h2>4. Common Misconceptions</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Biggest Algebra Trap!</span>
          <ul>
            <li>NEVER write $(a + b)^2 = a^2 + b^2$! You must ALWAYS include the middle cross-term <strong>$+ 2ab$</strong>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the correct expansion of (2x + 5y)²?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4x² + 25y²" },
            { id: "b", text: "4x² + 10xy + 25y²" },
            { id: "c", text: "4x² + 20xy + 25y²" },
            { id: "d", text: "2x² + 20xy + 5y²" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "(2x)² + 2(2x)(5y) + (5y)² = 4x² + 20xy + 25y².",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using a² − b² = (a + b)(a − b), what is the value of 76² − 24²?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5200" },
            { id: "b", text: "520" },
            { id: "c", text: "4800" },
            { id: "d", text: "10000" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "(76 + 24)(76 − 24) = 100 × 52 = 5200.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "For any real numbers a and b, (a − b)² is always equal to a² − b².",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. (a − b)² = a² − 2ab + b², whereas a² − b² = (a + b)(a − b).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true algebraic identities:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(x + 3)(x + 5) = x² + 8x + 15" },
            { id: "b", text: "(a − b)² = a² − 2ab + b²" },
            { id: "c", text: "(p + q)(p − q) = p² − q²" },
            { id: "d", text: "(a + b)² = a² + b²" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are valid identities; (d) omits the +2ab term.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the identity (x + a)(x + b) = x² + (a + b)x + ab, evaluate 104 × 106:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10,024" },
            { id: "b", text: "11,024" },
            { id: "c", text: "10,424" },
            { id: "d", text: "11,240" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "(100 + 4)(100 + 6) = 100² + (4 + 6)(100) + 4×6 = 10000 + 1000 + 24 = 11,024.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the complete expansion of (3x − 4y)²?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9x² − 16y²" },
            { id: "b", text: "9x² − 12xy + 16y²" },
            { id: "c", text: "9x² − 24xy + 16y²" },
            { id: "d", text: "3x² − 24xy + 4y²" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Using (a − b)² = a² − 2ab + b² with a = 3x and b = 4y gives (3x)² − 2(3x)(4y) + (4y)² = 9x² − 24xy + 16y².",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If x + 1/x = 5 (for x ≠ 0), what is the exact value of x² + 1/x²?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "25" },
            { id: "b", text: "27" },
            { id: "c", text: "21" },
            { id: "d", text: "23" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Squaring both sides: (x + 1/x)² = x² + 2(x)(1/x) + 1/x² = 25 ⇒ x² + 2 + 1/x² = 25 ⇒ x² + 1/x² = 23.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Geometrically, the product (a + b)(c + d) equals the total area of a rectangle of dimensions (a + b) by (c + d) split into four smaller rectangles of areas ac, ad, bc, and bd.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. This four-rectangle area model visually demonstrates why (a + b)(c + d) = ac + ad + bc + bd.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid algebraic identity applications:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "98² = (100 − 2)² = 10000 − 400 + 4 = 9604" },
            { id: "b", text: "53 × 47 = (50 + 3)(50 − 3) = 2500 − 9 = 2491" },
            { id: "c", text: "(4a − 3b)² = 16a² − 12ab + 9b²" },
            { id: "d", text: "89² − 11² = (89 + 11)(89 − 11) = 100 × 78 = 7800" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (d) are exact; in (4a − 3b)², the middle term is −2(4a)(3b) = −24ab, not −12ab (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Proportional Reasoning–1",
      description:
        "Ratios, equivalent proportions, unitary method, direct variation (x/y = k) and inverse variation (xy = k) in everyday contexts.",
      htmlContent: `
        <h2>1. Direct vs Inverse Variation</h2>
        <p>Two quantities $x$ and $y$ are proportional when changing one causes a predictable multiplicative change in the other (not mere addition!).</p>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Behaviour</th>
              <th>Constant Relation</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Direct Proportion</strong></td>
              <td>Both increase or decrease by the same factor</td>
              <td><span class="note-formula">x₁/y₁ = x₂/y₂ = k</span></td>
              <td>Fuel &amp; distance, items &amp; total cost, uniform speed distance &amp; time</td>
            </tr>
            <tr>
              <td><strong>Inverse Proportion</strong></td>
              <td>As one multiplies by $m$, the other divides by $m$</td>
              <td><span class="note-formula">x₁y₁ = x₂y₂ = k</span></td>
              <td>Workers &amp; days, speed &amp; travel time, pipes &amp; tank filling time</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Test Proportion vs Non-Proportion</span>
          <p>Check the ratio $y/x$ (for direct) or product $x \\cdot y$ (for inverse) across ALL rows. For example, age of a child vs height is <strong>neither</strong> direct nor inverse proportional!</p>
        </div>

        <h2>2. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Direct Proportion (Fuel &amp; Distance)</span>
          <p><strong>Problem:</strong> A car travels $165\\text{ km}$ on $15\\text{ L}$ of petrol. How far will it travel on $25\\text{ L}$?</p>
          <p><strong>Solution:</strong> More petrol $\\implies$ more distance (direct). $\\frac{165}{15} = \\frac{d}{25} \\implies d = 11 \\times 25 = \\mathbf{275\\text{ km}}$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Inverse Proportion (Workers &amp; Days)</span>
          <p><strong>Problem:</strong> $12$ masons can build a compound wall in $15\\text{ days}$. How many days will $18$ masons take at the same rate?</p>
          <p><strong>Solution:</strong> More masons $\\implies$ fewer days (inverse). $12 \\times 15 = 18 \\times d \\implies d = \\frac{180}{18} = \\mathbf{10\\text{ days}}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Dividing an Amount in Given Ratio</span>
          <p><strong>Problem:</strong> Divide ₹$3600$ among A, B, and C in the ratio $2 : 3 : 4$.</p>
          <p><strong>Solution:</strong> Total parts $= 2 + 3 + 4 = 9$. One part $= 3600 \\div 9 = 400$. Shares: A = <strong>₹800</strong>, B = <strong>₹1200</strong>, C = <strong>₹1600</strong>.</p>
        </div>

        <h2>3. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">First Step Always: Identify Direction!</span>
          <ul>
            <li>Before cross-multiplying, pause and ask: <em>"If $x$ doubles, does $y$ double (direct) or halve (inverse)?"</em></li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If 8 notebooks cost ₹280, what is the cost of 15 identical notebooks?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹450" },
            { id: "b", text: "₹525" },
            { id: "c", text: "₹560" },
            { id: "d", text: "₹490" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Cost of 1 notebook = 280 ÷ 8 = ₹35. Cost of 15 notebooks = 15 × 35 = ₹525.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "10 pumps can empty a reservoir in 12 hours. How many hours will 15 identical pumps take?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "18 hours" },
            { id: "b", text: "8 hours" },
            { id: "c", text: "9 hours" },
            { id: "d", text: "6 hours" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Inverse proportion: 10 × 12 = 15 × t => t = 120 / 15 = 8 hours.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "For two quantities in inverse proportion, their product xy remains constant.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Inverse variation obeys xy = k (constant), while direct variation obeys x/y = k.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL pairs of quantities that are in INVERSE proportion:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Speed of a car and time taken to cover a fixed distance" },
            { id: "b", text: "Number of workers and days needed to finish a fixed job" },
            { id: "c", text: "Length and breadth of rectangles having the same fixed area" },
            { id: "d", text: "Number of identical pens bought and total price paid" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) have constant products (d = vt, work = w×d, Area = l×b); (d) is direct proportion.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An amount of ₹3,600 is divided among A, B, and C in the ratio 2 : 3 : 4. What is C's share?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹800" },
            { id: "b", text: "₹1,200" },
            { id: "c", text: "₹1,600" },
            { id: "d", text: "₹1,800" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Total parts = 2 + 3 + 4 = 9. One part = 3600 ÷ 9 = ₹400. C's share = 4 × 400 = ₹1,600.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A car travels 165 km on 15 litres of petrol. At the same fuel efficiency, how far will it travel on 25 litres?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "225 km" },
            { id: "b", text: "275 km" },
            { id: "c", text: "250 km" },
            { id: "d", text: "300 km" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Distance and petrol are in direct proportion: 165/15 = 11 km/L. Distance on 25 L = 11 × 25 = 275 km.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which table of (x, y) pairs shows a true proportion, and what type is it?\nTable 1: (2, 10), (4, 12), (6, 14)\nTable 2: (2, 30), (3, 20), (5, 12), (6, 10)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Table 1 shows direct proportion because y − x = 8" },
            { id: "b", text: "Both tables show direct proportion" },
            { id: "c", text: "Neither table shows any proportion" },
            { id: "d", text: "Table 2 shows inverse proportion because xy = 60 across all pairs, whereas Table 1 is non-proportional" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Proportionality requires a constant ratio (y/x) or constant product (xy), not a constant difference. In Table 2, 2×30 = 3×20 = 5×12 = 6×10 = 60 (inverse proportion).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A growing child's age in years and height in centimetres are always in exact direct proportion.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. If age and height were directly proportional, doubling age from 10 to 20 would double height (e.g., from 140 cm to 280 cm), which does not happen.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL mathematically true proportional reasoning statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "If 12 masons build a wall in 15 days, 18 masons at the same rate take 10 days" },
            { id: "b", text: "In direct proportion between non-zero quantities x and y, the ratio y/x stays constant" },
            { id: "c", text: "When x doubles in an inverse proportion, y also doubles" },
            { id: "d", text: "The unitary method finds the value corresponding to 1 unit first before scaling" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a) [12×15 = 18×10], (b), and (d) are true; in inverse proportion, doubling x HALVES y (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Fractions in Disguise",
      description:
        "Percentages as fractions out of 100, profit & loss, successive discounts, GST/sales tax, and compound interest vs simple interest.",
      htmlContent: `
        <h2>1. Percentages Are Just Fractions Over 100!</h2>
        <p>Every percentage $p\\%$ literally means $\\frac{p}{100}$—a fraction in disguise! Mastering conversions ($\\frac{1}{4} = 25\\%$, $\\frac{1}{8} = 12.5\\%$, $\\frac{1}{3} = 33\\frac{1}{3}\\%$, $\\frac{3}{5} = 60\\%$) lets you solve commercial math in seconds.</p>

        <h2>2. Commercial Mathematics Formula Table</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Formula</th>
              <th>Base Always Used</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Profit / Loss %</td>
              <td><span class="note-formula">Profit% = (Profit/CP)×100 ; Loss% = (Loss/CP)×100</span></td>
              <td>Always on <strong>Cost Price (CP)</strong></td>
            </tr>
            <tr>
              <td>Discount %</td>
              <td><span class="note-formula">Discount = MP − SP ; Disc% = (Disc/MP)×100</span></td>
              <td>Always on <strong>Marked Price (MP)</strong></td>
            </tr>
            <tr>
              <td>GST / Sales Tax</td>
              <td><span class="note-formula">Final Bill = SP × (1 + Tax%/100)</span></td>
              <td>Added on <strong>Selling Price (SP)</strong></td>
            </tr>
            <tr>
              <td>Compound Interest (Annual)</td>
              <td><span class="note-formula">A = P(1 + R/100)ⁿ ; CI = A − P</span></td>
              <td>Interest earns interest each period!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Finding Cost Price from SP &amp; Gain%</span>
          <p><strong>Problem:</strong> A bicycle is sold for ₹$5,520$ at a profit of $15\\%$. Find its Cost Price (CP).</p>
          <p><strong>Solution:</strong> $\\text{SP} = \\text{CP} \\times \\left(1 + \\frac{15}{100}\\right) = 1.15\\,\\text{CP}$.<br/>
          $\\text{CP} = \\frac{5520}{1.15} = \\frac{5520 \\times 100}{115} = \\mathbf{₹4,800}$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Marked Price, Discount &amp; GST</span>
          <p><strong>Problem:</strong> A jacket has Marked Price ₹$2,000$. A shop gives a $20\\%$ discount and then charges $12\\%$ GST. Find the final bill.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Discounted SP $= 2000 \\times (1 - 0.20) = ₹1,600$.</li>
            <li>Add $12\\%$ GST on ₹$1,600$: $1600 \\times 1.12 = \\mathbf{₹1,792}$.</li>
          </ol>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Compound Interest</span>
          <p><strong>Problem:</strong> Find the Compound Interest on ₹$10,000$ at $10\\%$ p.a. for $2$ years compounded annually.</p>
          <p><strong>Solution:</strong> $A = 10000 \\left(1 + \\frac{10}{100}\\right)^2 = 10000 \\times (1.1)^2 = 10000 \\times 1.21 = ₹12,100$.<br/>
          $\\text{CI} = 12100 - 10000 = \\mathbf{₹2,100}$ (₹100 more than Simple Interest ₹2,000!).</p>
        </div>

        <h2>4. Common Misconceptions</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Successive Percentage Trap!</span>
          <ul>
            <li>Increasing a price by $20\\%$ and then decreasing by $20\\%$ does NOT return to the original! $100 \\to 120 \\to 96$ (net <strong>$4\\%$ loss</strong>!).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A shopkeeper sells an article for ₹690 at a 15% profit. What was its Cost Price?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹586.50" },
            { id: "b", text: "₹600" },
            { id: "c", text: "₹620" },
            { id: "d", text: "₹575" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "CP = 690 / 1.15 = ₹600. (Never subtract 15% of SP!)",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the Compound Interest on ₹8,000 at 10% p.a. for 2 years compounded annually?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹1,600" },
            { id: "b", text: "₹1,680" },
            { id: "c", text: "₹9,680" },
            { id: "d", text: "₹1,760" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "A = 8000 × (1.1)² = 8000 × 1.21 = ₹9,680. CI = 9680 − 8000 = ₹1,680.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Raising a price by 10% and then giving a 10% discount leaves the price unchanged.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. 100 -> 110 -> 110 × 0.9 = 99, giving a net 1% decrease.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct fraction-percentage equivalences:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "3/8 = 37.5%" },
            { id: "b", text: "5/4 = 125%" },
            { id: "c", text: "1/6 = 16⅔%" },
            { id: "d", text: "2/5 = 25%" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are exact equivalences; 2/5 = 40% (not 25%).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A jacket has a Marked Price (MP) of ₹2,000 and is sold at a 20% discount. What is the discounted Selling Price (before tax)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹1,800" },
            { id: "b", text: "₹1,600" },
            { id: "c", text: "₹1,400" },
            { id: "d", text: "₹400" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Discount = 20% of ₹2,000 = ₹400. Selling Price = ₹2,000 − ₹400 = ₹1,600.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a jacket's discounted price is ₹1,600 and the shop then charges 12% GST on the selling price, what is the final bill amount?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹1,720" },
            { id: "b", text: "₹1,840" },
            { id: "c", text: "₹1,792" },
            { id: "d", text: "₹1,612" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "GST = 12% of ₹1,600 = ₹192. Final bill = ₹1,600 + ₹192 = ₹1,792.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the exact difference between Compound Interest (compounded annually) and Simple Interest on ₹10,000 at 10% p.a. for 2 years?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹0" },
            { id: "b", text: "₹200" },
            { id: "c", text: "₹50" },
            { id: "d", text: "₹100" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "SI = (10000×10×2)/100 = ₹2,000. CI = 10000(1.1)² − 10000 = 12100 − 10000 = ₹2,100. Difference = ₹2,100 − ₹2,000 = ₹100.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Profit percentage is always calculated on Selling Price (SP), whereas Discount percentage is always calculated on Cost Price (CP).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Profit% and Loss% are calculated on Cost Price (CP), while Discount% is calculated on Marked Price (MP).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true commercial arithmetic statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Increasing a price by 20% and then decreasing by 20% produces a net 4% loss" },
            { id: "b", text: "The fraction 1/8 equals 12.5%" },
            { id: "c", text: "Discount is added onto the Marked Price to obtain Selling Price" },
            { id: "d", text: "If Cost Price = ₹500 and Selling Price = ₹450, the Loss percentage is 10%" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a) [100 → 120 → 96], (b) [1/8 = 0.125 = 12.5%], and (d) [50/500 = 10%] are true; discount is subtracted from Marked Price (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Baudhāyana-Pythagoras Theorem",
      description:
        "Baudhāyana's Śulbasūtra formulation (c. 800 BCE) and Pythagoras's theorem on right triangles, geometric square proofs, Pythagorean triples, and converse applications.",
      htmlContent: `
        <h2>1. Historical Origin &amp; Theorem Statement</h2>
        <p>Long before Euclid, the Indian mathematician <strong>Baudhāyana</strong> stated in his <em>Śulbasūtra</em> (c. 800 BCE): <em>"The diagonal of a rectangle produces both areas which its length and breadth produce separately."</em> For a right-angled triangle with legs $a, b$ and hypotenuse $c$ (side opposite the $90^\\circ$ angle):</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Baudhāyana–Pythagoras Theorem</span>
          <p><span class="note-formula">a² + b² = c²</span> &nbsp; (Hypotenuse² = Base² + Perpendicular²). Conversely, if $a^2 + b^2 = c^2$, the triangle is right-angled opposite side $c$.</p>
        </div>

        <h2>2. Common Pythagorean Triples Table</h2>
        <table>
          <thead>
            <tr>
              <th>Primitive Triple $(a, b, c)$</th>
              <th>Verification ($a^2 + b^2 = c^2$)</th>
              <th>Scaled Multiples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">(3, 4, 5)</span></td>
              <td>$9 + 16 = 25$</td>
              <td>$(6, 8, 10)$, $(9, 12, 15)$, $(15, 20, 25)$</td>
            </tr>
            <tr>
              <td><span class="note-formula">(5, 12, 13)</span></td>
              <td>$25 + 144 = 169$</td>
              <td>$(10, 24, 26)$</td>
            </tr>
            <tr>
              <td><span class="note-formula">(8, 15, 17)</span></td>
              <td>$64 + 225 = 289$</td>
              <td>$(16, 30, 34)$</td>
            </tr>
            <tr>
              <td><span class="note-formula">(7, 24, 25)</span></td>
              <td>$49 + 576 = 625$</td>
              <td>$(14, 48, 50)$</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Ladder Against a Wall</span>
          <p><strong>Problem:</strong> A $15\\text{ m}$ ladder reaches a window $12\\text{ m}$ above the ground. How far is the foot of the ladder from the wall?</p>
          <p><strong>Solution:</strong> Hypotenuse $c = 15$, height $a = 12$.<br/>
          $b^2 = 15^2 - 12^2 = 225 - 144 = 81 \\implies b = \\sqrt{81} = \\mathbf{9\\text{ m}}$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Diagonal of a Rectangle &amp; Square</span>
          <p><strong>Problem:</strong> Find the diagonal of a rectangle of sides $24\\text{ cm}$ and $7\\text{ cm}$.</p>
          <p><strong>Solution:</strong> $d = \\sqrt{24^2 + 7^2} = \\sqrt{576 + 49} = \\sqrt{625} = \\mathbf{25\\text{ cm}}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Generating Triples ($2m, m^2-1, m^2+1$)</span>
          <p><strong>Problem:</strong> Find a Pythagorean triple whose smallest member is $10$.</p>
          <p><strong>Solution:</strong> Take $2m = 10 \\implies m = 5$. Then $m^2 - 1 = 24$ and $m^2 + 1 = 26$. Triple: <strong>$(10, 24, 26)$</strong> ($100 + 576 = 676 = 26^2$).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out</span>
          <ul>
            <li>The hypotenuse is ALWAYS the <strong>longest side</strong> (opposite $90^\\circ$). Never put a leg on the alone side of $c^2 = a^2 + b^2$!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A 17 m ladder rests against a vertical wall with its foot 8 m away from the wall. How high up the wall does it reach?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12 m" },
            { id: "b", text: "15 m" },
            { id: "c", text: "13 m" },
            { id: "d", text: "9 m" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "h² = 17² − 8² = 289 − 64 = 225, so h = √225 = 15 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following side triplets forms a right-angled triangle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 cm, 7 cm, 9 cm" },
            { id: "b", text: "7 cm, 24 cm, 25 cm" },
            { id: "c", text: "5 cm, 11 cm, 13 cm" },
            { id: "d", text: "8 cm, 12 cm, 15 cm" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "7² + 24² = 49 + 576 = 625 = 25², satisfying the converse of the Baudhāyana-Pythagoras theorem.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Baudhāyana's Śulbasūtra described the relationship between the sides and diagonal of a rectangle centuries before Euclid.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Baudhāyana Śulbasūtra (c. 800 BCE) explicitly states the diagonal-square area theorem.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid Pythagorean triples:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(5, 12, 13)" },
            { id: "b", text: "(9, 12, 15)" },
            { id: "c", text: "(8, 15, 17)" },
            { id: "d", text: "(4, 5, 6)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) obey a² + b² = c²; for (4,5,6), 16 + 25 = 41 ≠ 36.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the length of the diagonal of a rectangle whose sides measure 24 cm and 7 cm.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "26 cm" },
            { id: "b", text: "31 cm" },
            { id: "c", text: "25 cm" },
            { id: "d", text: "22 cm" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Diagonal d = √(24² + 7²) = √(576 + 49) = √625 = 25 cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using the Pythagorean triple generator (2m, m² − 1, m² + 1) with smallest even member 2m = 10, what is the complete triple?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(10, 20, 22)" },
            { id: "b", text: "(10, 24, 26)" },
            { id: "c", text: "(10, 12, 15)" },
            { id: "d", text: "(10, 25, 27)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Setting 2m = 10 gives m = 5. Then m² − 1 = 24 and m² + 1 = 26. Verify: 10² + 24² = 100 + 576 = 676 = 26².",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A carpenter cuts three wooden strips of lengths 9 cm, 12 cm, and 16 cm to form a triangle. Does this triangle contain a 90° right angle, and why?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Yes, because 9 + 12 > 16" },
            { id: "b", text: "Yes, because 9, 12, and 16 are integers" },
            { id: "c", text: "No, because 9² + 12² = 225 < 256 = 16², so the longest side's square exceeds the sum of the other two squares" },
            { id: "d", text: "Yes, because 16² − 12² = 9²" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "By the converse of the Baudhāyana–Pythagoras theorem, a² + b² must equal c² for a right triangle. Here 9² + 12² = 225 whereas 16² = 256, so it is obtuse-angled rather than right-angled.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In a right-angled triangle, the hypotenuse can sometimes be shorter than one of the two perpendicular legs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Because c² = a² + b² with a, b > 0, c² > a² and c² > b², so the hypotenuse c is ALWAYS strictly longer than either leg.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about the Baudhāyana–Pythagoras theorem:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A 15 m ladder reaching a window 12 m high has its base 9 m away from the wall" },
            { id: "b", text: "A square of side 10 cm has diagonal length √200 cm" },
            { id: "c", text: "If a² + b² = c², the 90° right angle is opposite side a" },
            { id: "d", text: "Scaling (3, 4, 5) by 5 yields (15, 20, 25), which is also a valid right-triangle triple" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a) [15²−12² = 81 = 9²], (b) [10²+10² = 200], and (d) [225+400 = 625] are true; the 90° angle lies opposite the hypotenuse c (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Proportional Reasoning–2",
      description:
        "Rates, work-time problems (1/t work per day), relative speeds, map scales, and compound direct-inverse variations.",
      htmlContent: `
        <h2>1. Rates &amp; Combined Work Reasoning</h2>
        <p>When multiple workers, pipes, or machines operate together, we do NOT add their times—we add their <strong>rates</strong> (work done per unit time)! If Pipe A fills a tank in $a$ hours, its rate is <span class="note-formula">1/a tank per hour</span>.</p>

        <h2>2. Key Formulas for Rates &amp; Scales</h2>
        <table>
          <thead>
            <tr>
              <th>Topic</th>
              <th>Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Combined Work Rate</td>
              <td><span class="note-formula">1/T = 1/t₁ + 1/t₂</span></td>
            </tr>
            <tr>
              <td>Speed, Distance, Time</td>
              <td><span class="note-formula">Speed = Distance / Time ; 1 m/s = 18/5 km/h</span></td>
            </tr>
            <tr>
              <td>Map / Blueprint Scale</td>
              <td><span class="note-formula">Scale = Drawing Length : Actual Length (same units!)</span></td>
            </tr>
            <tr>
              <td>Joint Variation (Men, Days, Hours)</td>
              <td><span class="note-formula">M₁ × D₁ × H₁ / W₁ = M₂ × D₂ × H₂ / W₂</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Pipes Filling a Cistern</span>
          <p><strong>Problem:</strong> Tap A fills a tank in $6\\text{ h}$ and Tap B fills it in $3\\text{ h}$. How long will both take together?</p>
          <p><strong>Solution:</strong> Combined rate $= \\frac{1}{6} + \\frac{1}{3} = \\frac{1 + 2}{6} = \\frac{3}{6} = \\frac{1}{2}$ tank/hour.<br/>
          Time together $= \\mathbf{2\\text{ hours}}$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Map Scale</span>
          <p><strong>Problem:</strong> A map scale is $1 : 500,000$. Two cities are $4.5\\text{ cm}$ apart on the map. Find the actual distance in km.</p>
          <p><strong>Solution:</strong> Actual distance $= 4.5 \\times 500,000\\text{ cm} = 2,250,000\\text{ cm}$.<br/>
          Since $1\\text{ km} = 100,000\\text{ cm}$, distance $= \\frac{2,250,000}{100,000} = \\mathbf{22.5\\text{ km}}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Joint Variation (Men &amp; Hours)</span>
          <p><strong>Problem:</strong> $15$ typists working $6\\text{ hours/day}$ finish a book in $8\\text{ days}$. How many days will $10$ typists working $8\\text{ hours/day}$ take?</p>
          <p><strong>Solution:</strong> Total person-hours needed $= 15 \\times 6 \\times 8 = 720$.<br/>
          $10 \\times 8 \\times D_2 = 720 \\implies D_2 = \\frac{720}{80} = \\mathbf{9\\text{ days}}$.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Unit Consistency</span>
          <ul>
            <li>Always convert map scale lengths to the SAME unit (cm to cm, or m to m) before dividing or multiplying!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Rohan can paint a room in 4 hours and Meera can paint it in 12 hours. Working together, how long will they take?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8 hours" },
            { id: "b", text: "3 hours" },
            { id: "c", text: "6 hours" },
            { id: "d", text: "2.5 hours" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Combined rate = 1/4 + 1/12 = 4/12 = 1/3 room/hour, so together they take 3 hours.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a map with scale 1 : 250,000, two towns are 6 cm apart. What is the real-world distance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1.5 km" },
            { id: "b", text: "15 km" },
            { id: "c", text: "150 km" },
            { id: "d", text: "25 km" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "6 × 250,000 cm = 1,500,000 cm = 15 km (since 1 km = 100,000 cm).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If Pipe A fills a tank in 6 hours and Pipe B fills it in 6 hours, together they take 12 hours.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Two identical pipes double the rate (1/6 + 1/6 = 1/3), so they take 3 hours, not 12.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about speeds and rates:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "72 km/h equals 20 m/s" },
            { id: "b", text: "Area on a map scales by the SQUARE of the linear scale factor" },
            { id: "c", text: "Work done = Rate × Time" },
            { id: "d", text: "Speed and time for a fixed distance are directly proportional" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a) 72 × 5/18 = 20 m/s, (b) and (c) are true; speed and time for fixed distance are INVERSELY proportional.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Convert a speed of 25 m/s into km/h:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "75 km/h" },
            { id: "b", text: "90 km/h" },
            { id: "c", text: "100 km/h" },
            { id: "d", text: "50 km/h" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "1 m/s = 18/5 km/h, so 25 × (18/5) = 5 × 18 = 90 km/h.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "15 typists working 6 hours per day can type a manuscript in 8 days. How many days will 10 typists working 8 hours per day take to finish the same work?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 days" },
            { id: "b", text: "12 days" },
            { id: "c", text: "9 days" },
            { id: "d", text: "10 days" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Total work = 15 × 6 × 8 = 720 person-hours. Using M₁D₁H₁ = M₂D₂H₂: 10 × D₂ × 8 = 720 ⇒ D₂ = 720 / 80 = 9 days.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Pipe A fills an empty tank in 4 hours, while drain Pipe B empties the full tank in 12 hours. If both pipes are opened together, how long will it take to fill the tank?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 hours" },
            { id: "b", text: "8 hours" },
            { id: "c", text: "16 hours" },
            { id: "d", text: "6 hours" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Net filling rate per hour = 1/4 − 1/12 = 3/12 − 1/12 = 2/12 = 1/6 tank/hour. Time to fill = 6 hours.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "On a map with scale 1 : 500,000, two cities located 4.5 cm apart on the map are 22.5 km apart in reality.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Actual distance = 4.5 × 500,000 cm = 2,250,000 cm = 2,250,000 / 100,000 km = 22.5 km.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate principles of rates, map scales, and speeds:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "When multiple pipes fill together, we add their work rates (1/t₁ + 1/t₂), not their times" },
            { id: "b", text: "Before calculating map scale ratios, both drawing and actual lengths must be converted to the same unit" },
            { id: "c", text: "If a car drives 150 km at 50 km/h and returns the same 150 km at 75 km/h, its average speed is 62.5 km/h" },
            { id: "d", text: "At a linear scale of 1 : 1000, 1 cm² on a blueprint represents 100 m² (10 m × 10 m) of real area" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (d) are true; total distance = 300 km and total time = 3 + 2 = 5 h, so average speed = 300/5 = 60 km/h, NOT 62.5 km/h (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Exploring Some Geometric Themes",
      description:
        "Polygon interior and exterior angle theorems, tessellations, reflection & rotational symmetry, and 3D polyhedra with Euler's formula (V − E + F = 2).",
      htmlContent: `
        <h2>1. Polygons, Tessellations &amp; Polyhedra</h2>
        <p>Geometry connects 2D tilings (tessellations), symmetry in art/architecture, and 3D solids (prisms, pyramids, Platonic solids). Two unifying formulas govern all convex polygons and polyhedra.</p>

        <h2>2. Master Geometry Formulas Table</h2>
        <table>
          <thead>
            <tr>
              <th>Theme</th>
              <th>Formula</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sum of Interior Angles ($n$-gon)</td>
              <td><span class="note-formula">(n − 2) × 180°</span></td>
              <td>Hexagon ($n=6$): $(6-2)\\times 180^\\circ = 720^\\circ$</td>
            </tr>
            <tr>
              <td>Sum of Exterior Angles (any convex polygon)</td>
              <td><span class="note-formula">Always 360°</span></td>
              <td>Each exterior of regular octagon: $360^\\circ/8 = 45^\\circ$</td>
            </tr>
            <tr>
              <td>Number of Diagonals ($n$-gon)</td>
              <td><span class="note-formula">n(n − 3) / 2</span></td>
              <td>Pentagon ($n=5$): $5(2)/2 = 5$ diagonals</td>
            </tr>
            <tr>
              <td><strong>Euler's Formula</strong> (Polyhedra)</td>
              <td><span class="note-formula">V − E + F = 2</span></td>
              <td>Cube: $8 - 12 + 6 = 2$</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Only 3 Regular Polygons Tessellate Alone</span>
          <p>For identical regular polygons to tile a flat floor with zero gaps, each interior angle must divide $360^\\circ$. Only <strong>Equilateral Triangle ($60^\\circ$)</strong>, <strong>Square ($90^\\circ$)</strong>, and <strong>Regular Hexagon ($120^\\circ$)</strong> satisfy this!</p>
        </div>

        <h2>3. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Finding Polygon Sides from Exterior Angle</span>
          <p><strong>Problem:</strong> Each interior angle of a regular polygon is $150^\\circ$. How many sides does it have?</p>
          <p><strong>Solution:</strong> Exterior angle $= 180^\\circ - 150^\\circ = 30^\\circ$. Since exterior angles sum to $360^\\circ$, $n = \\frac{360^\\circ}{30^\\circ} = \\mathbf{12\\text{ sides}}$ (dodecagon).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Applying Euler's Formula</span>
          <p><strong>Problem:</strong> A polyhedron has $7$ faces and $15$ edges. How many vertices does it have?</p>
          <p><strong>Solution:</strong> $V - E + F = 2 \\implies V - 15 + 7 = 2 \\implies V - 8 = 2 \\implies \\mathbf{V = 10}$ (a pentagonal prism!).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Rotational Symmetry Order</span>
          <p><strong>Problem:</strong> What is the order of rotational symmetry and angle of rotation of a regular hexagon?</p>
          <p><strong>Solution:</strong> Order $= \\mathbf{6}$; Angle of rotation $= \\frac{360^\\circ}{6} = \\mathbf{60^\\circ}$.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Fastest Polygon Trick</span>
          <ul>
            <li>Always convert interior angle to exterior angle ($180^\\circ - \\text{interior}$) first—then $n = 360^\\circ / \\text{exterior}$ solves it in one line!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If each interior angle of a regular polygon is 144°, how many sides does the polygon have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8" },
            { id: "b", text: "10" },
            { id: "c", text: "12" },
            { id: "d", text: "9" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Exterior angle = 180° − 144° = 36°. Number of sides n = 360° / 36° = 10 (decagon).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using Euler's formula (V − E + F = 2), how many edges does a triangular prism (F = 5, V = 6) have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8" },
            { id: "b", text: "9" },
            { id: "c", text: "10" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "6 − E + 5 = 2 => 11 − E = 2 => E = 9 edges.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A regular pentagon (interior angle 108°) can tessellate a flat plane completely by itself without gaps.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. 360° ÷ 108° is not a whole number (three pentagons give 324°, leaving a 36° gap).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true geometric facts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sum of exterior angles of any convex polygon is 360°" },
            { id: "b", text: "A hexagon has 9 diagonals" },
            { id: "c", text: "Cube and octahedron both satisfy V − E + F = 2" },
            { id: "d", text: "A pentagon's interior angles sum to 720°" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b) [6×3/2=9], and (c) are true; pentagon interior sum is (5−2)×180° = 540°.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What are the order of rotational symmetry and the angle of rotation of a regular hexagon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Order 3, angle 120°" },
            { id: "b", text: "Order 6, angle 60°" },
            { id: "c", text: "Order 4, angle 90°" },
            { id: "d", text: "Order 6, angle 120°" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "A regular 6-sided polygon maps onto itself 6 times in a full 360° turn, so order = 6 and angle = 360° ÷ 6 = 60°.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A polyhedron has 7 faces and 15 edges. Applying Euler's formula (V − E + F = 2), how many vertices does it have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8" },
            { id: "b", text: "9" },
            { id: "c", text: "10" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "V − 15 + 7 = 2 ⇒ V − 8 = 2 ⇒ V = 10 vertices (which matches a pentagonal prism).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why are the equilateral triangle (60°), square (90°), and regular hexagon (120°) the ONLY three regular polygons that can tessellate a flat plane individually without gaps?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because all polygons with 7 or more sides have curved edges" },
            { id: "b", text: "Because only shapes with at most 6 sides can have equal interior angles" },
            { id: "c", text: "Because exterior angles of triangles, squares, and hexagons sum to 180°" },
            { id: "d", text: "Because tiles meeting at a vertex must sum to 360°, so each interior angle must divide 360° evenly (and for n ≥ 7, 120° < interior angle < 180°, which cannot divide 360°)" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "At each shared vertex, k identical interior angles must equal 360°. Only 60° (k=6), 90° (k=4), and 120° (k=3) divide 360° among regular polygons.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "An octagon (8-sided convex polygon) has exactly 16 diagonals in total.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Number of diagonals = n(n − 3)/2 = 8 × (8 − 3) / 2 = 20 diagonals.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate polygon angle and geometry statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Each interior angle of a regular 12-sided dodecagon measures 150°" },
            { id: "b", text: "Doubling the number of sides of a convex polygon doubles the sum of its exterior angles from 360° to 720°" },
            { id: "c", text: "A regular octagon has an exterior angle of 45° and an interior angle of 135°" },
            { id: "d", text: "The sum of interior angles of an n-sided convex polygon is (n − 2) × 180°" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a) [180° − 360°/12 = 150°], (c) [360°/8 = 45°], and (d) are true; the sum of exterior angles of ANY convex polygon is always 360° regardless of n (b is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Tales by Dots and Lines",
      description:
        "Cartesian coordinate plane (x, y), plotting points, interpreting line graphs, linear relations, and rate-of-change storytelling.",
      htmlContent: `
        <h2>1. Reading Stories in Data &amp; Graphs</h2>
        <p><strong>Tales by Dots and Lines</strong> introduces the <strong>Cartesian coordinate plane</strong>—two perpendicular axes meeting at the <strong>Origin $(0, 0)$</strong>—and shows how <strong>line graphs</strong> reveal trends over time (temperature, speed, savings, or distance-time journeys).</p>

        <h2>2. Coordinate Plane &amp; Graph Rules</h2>
        <table>
          <thead>
            <tr>
              <th>Element</th>
              <th>Rule / Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ordered Pair <span class="note-formula">(x, y)</span></td>
              <td>$x$ = abscissa (horizontal distance from y-axis); $y$ = ordinate (vertical distance from x-axis)</td>
            </tr>
            <tr>
              <td>Points on Axes</td>
              <td>On x-axis: $(x, 0)$ | On y-axis: $(0, y)$</td>
            </tr>
            <tr>
              <td>Horizontal Segment (Distance-Time)</td>
              <td>Distance stays constant $\\implies$ object is <strong>at rest (stationary)</strong></td>
            </tr>
            <tr>
              <td>Steeper Line Slope</td>
              <td>Faster rate of change (higher speed or faster growth)</td>
            </tr>
            <tr>
              <td>Linear Graph Through Origin</td>
              <td>$y = kx$ represents <strong>direct proportion</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Identifying Axes &amp; Quadrants</span>
          <p><strong>Problem:</strong> Where do points $A(0, 7)$, $B(5, 0)$, and $C(4, 4)$ lie?</p>
          <p><strong>Solution:</strong> $A(0, 7)$ lies on the <strong>y-axis</strong> ($x=0$); $B(5, 0)$ lies on the <strong>x-axis</strong> ($y=0$); $C(4, 4)$ lies in Quadrant I equidistant from both axes ($y = x$).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Interpreting a Distance–Time Line Graph</span>
          <p><strong>Problem:</strong> A cyclist goes from $(0\\text{ h}, 0\\text{ km}) \\to (2\\text{ h}, 30\\text{ km}) \\to (3\\text{ h}, 30\\text{ km}) \\to (5\\text{ h}, 70\\text{ km})$. Describe each leg.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>$0$–$2\\text{ h}$: Speed $= 30 / 2 = 15\\text{ km/h}$.</li>
            <li>$2$–$3\\text{ h}$: Flat horizontal line $\\implies$ <strong>stopped for 1 hour</strong>.</li>
            <li>$3$–$5\\text{ h}$: Covered $70 - 30 = 40\\text{ km}$ in $2\\text{ h} \\implies 20\\text{ km/h}$ (steeper slope!).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Plotting a Linear Relation</span>
          <p><strong>Problem:</strong> For $y = 3x$, find $y$ at $x = 2$ and check if $(4, 10)$ lies on the line.</p>
          <p><strong>Solution:</strong> At $x = 2$, $y = 6 \\implies (2, 6)$. At $x = 4$, $3(4) = 12 \\neq 10$, so $(4, 10)$ does NOT lie on the line.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Swap Coordinates!</span>
          <ul>
            <li>$(3, 5)$ and $(5, 3)$ are DIFFERENT points! Always move <strong>horizontal ($x$) first, vertical ($y$) second</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "On which axis does the point (0, 9) lie?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "x-axis" },
            { id: "b", text: "y-axis" },
            { id: "c", text: "Origin" },
            { id: "d", text: "Neither axis" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Any point with x-coordinate 0, i.e., (0, y), lies on the y-axis.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a distance–time graph, what does a horizontal straight line segment parallel to the time axis indicate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Maximum acceleration" },
            { id: "b", text: "The object is stationary (at rest)" },
            { id: "c", text: "The object is moving backward" },
            { id: "d", text: "Constant non-zero speed" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Distance does not change while time increases, meaning zero speed (object is at rest).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The points (3, 7) and (7, 3) represent the exact same location on a coordinate plane.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Ordered pairs are order-sensitive: (3, 7) has x=3, y=7 whereas (7, 3) has x=7, y=3.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL points that lie on the line y = 2x + 1:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(0, 1)" },
            { id: "b", text: "(2, 5)" },
            { id: "c", text: "(4, 9)" },
            { id: "d", text: "(3, 6)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "For x=0, y=1; for x=2, y=5; for x=4, y=9. For x=3, y=7 ≠ 6.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following points lies directly ON the x-axis?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(0, 5)" },
            { id: "b", text: "(5, 0)" },
            { id: "c", text: "(5, 5)" },
            { id: "d", text: "(1, 5)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Every point on the x-axis has a y-coordinate (ordinate) of 0, so (5, 0) lies on the x-axis.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a distance–time graph, a cyclist passes through (0 h, 0 km) → (2 h, 30 km) → (3 h, 30 km) → (5 h, 70 km). What was the cyclist's speed during the 3 h–5 h leg, and how long did they rest?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "15 km/h; rested 2 hours" },
            { id: "b", text: "14 km/h; rested 0 hours" },
            { id: "c", text: "20 km/h; rested 1 hour" },
            { id: "d", text: "40 km/h; rested 1 hour" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "From 2 h to 3 h, distance stayed constant at 30 km (1 hour rest). From 3 h to 5 h, distance rose by 70 − 30 = 40 km in 2 h ⇒ speed = 40 ÷ 2 = 20 km/h.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Two linear graphs both pass through the Origin (0, 0): Line P passes through (2, 10) and Line Q passes through (4, 12). Which line has a steeper slope (faster rate of change) and why?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Line Q, because 12 > 10" },
            { id: "b", text: "Line Q, because 4 > 2" },
            { id: "c", text: "Both have identical slope because both start at (0, 0)" },
            { id: "d", text: "Line P, because its rate y/x = 10/2 = 5 exceeds Line Q's rate 12/4 = 3" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Slope (rate of change) = Δy / Δx. Line P rises 5 units per unit x, whereas Line Q rises only 3 units per unit x.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the ordered pair (6, 4), the number 6 is called the ordinate and 4 is called the abscissa.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The first coordinate (x = 6) is the abscissa, and the second coordinate (y = 4) is the ordinate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Cartesian coordinates and linear relations:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Origin has coordinates (0, 0) where the x-axis and y-axis intersect perpendicularly" },
            { id: "b", text: "Any equation of the form y = kx (k ≠ 0) represents a straight line through the Origin and direct proportion" },
            { id: "c", text: "Point (4, 10) lies on the line y = 3x" },
            { id: "d", text: "Point (4, 4) lies in Quadrant I equidistant from both coordinate axes" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (d) are true; on y = 3x, x = 4 gives y = 12 ≠ 10, so (4, 10) does not lie on the line (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Algebra Play",
      description:
        "Solving linear equations with variables on both sides, algebraic factorization (common factors, regrouping, identities), and puzzle-solving with equations.",
      htmlContent: `
        <h2>1. Linear Equations &amp; Factorization</h2>
        <p><strong>Algebra Play</strong> brings together two complementary superpowers: <strong>solving linear equations</strong> (finding the unknown $x$ that balances both sides) and <strong>factorization</strong> (rewriting an expanded polynomial back into a product of simpler factors—the reverse of Chapter 6!).</p>

        <h2>2. Four Factorization Methods Table</h2>
        <table>
          <thead>
            <tr>
              <th>Method</th>
              <th>Pattern / Idea</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Common Factor (HCF)</strong></td>
              <td>Take out GCF of all terms</td>
              <td>$6x^2y + 9xy^2 = 3xy(2x + 3y)$</td>
            </tr>
            <tr>
              <td><strong>2. Regrouping Terms</strong></td>
              <td>Pair terms with common binomial factor</td>
              <td>$ax + ay + bx + by = (a+b)(x+y)$</td>
            </tr>
            <tr>
              <td><strong>3. Using Identities</strong></td>
              <td>Spot $a^2 \\pm 2ab + b^2$ or $a^2 - b^2$</td>
              <td>$49p^2 - 36 = (7p+6)(7p-6)$</td>
            </tr>
            <tr>
              <td><strong>4. Splitting Middle Term</strong></td>
              <td>$x^2 + (a+b)x + ab = (x+a)(x+b)$</td>
              <td>$x^2 + 7x + 12 = (x+3)(x+4)$</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Linear Equation with Fractions</span>
          <p><strong>Problem:</strong> Solve $\\frac{x - 3}{5} = \\frac{x - 5}{3}$.</p>
          <p><strong>Solution:</strong> Cross-multiply: $3(x - 3) = 5(x - 5) \\implies 3x - 9 = 5x - 25 \\implies 25 - 9 = 5x - 3x \\implies 2x = 16 \\implies \\mathbf{x = 8}$.<br/>
          Verify: LHS $= (8-3)/5 = 1$; RHS $= (8-5)/3 = 1$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Age Word Problem</span>
          <p><strong>Problem:</strong> Present ages of Anu and Raj are in ratio $4 : 5$. Eight years from now, the ratio will be $5 : 6$. Find their present ages.</p>
          <p><strong>Solution:</strong> Let ages be $4x$ and $5x$. Then $\\frac{4x + 8}{5x + 8} = \\frac{5}{6}$.<br/>
          $6(4x+8) = 5(5x+8) \\implies 24x + 48 = 25x + 40 \\implies x = 8$.<br/>
          Present ages: Anu $= \\mathbf{32\\text{ years}}$, Raj $= \\mathbf{40\\text{ years}}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Two-Step Factorization</span>
          <p><strong>Problem:</strong> Factorize $3x^2 - 48$ completely.</p>
          <p><strong>Solution:</strong> First pull out common factor $3$: $3(x^2 - 16)$. Now apply $a^2 - b^2$: $\\mathbf{3(x + 4)(x - 4)}$.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Always Pull Out Common Factors First!</span>
          <ul>
            <li>When factorizing, check for a numeric/variable GCF BEFORE applying $a^2 - b^2$ or $(a\\pm b)^2$. And when dividing $(4x + 8) \\div 4$, divide EVERY term in the numerator: $x + 2$, NOT $x + 8$!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Solve for x: (2x − 1)/3 = (x + 2)/2",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "x = 4" },
            { id: "b", text: "x = 8" },
            { id: "c", text: "x = 6" },
            { id: "d", text: "x = 2" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Cross-multiplying: 2(2x − 1) = 3(x + 2) => 4x − 2 = 3x + 6 => x = 8.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the complete factorization of x² − 9x + 20?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(x − 4)(x − 5)" },
            { id: "b", text: "(x + 4)(x − 5)" },
            { id: "c", text: "(x − 2)(x − 10)" },
            { id: "d", text: "(x + 4)(x + 5)" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "We need two numbers summing to −9 and multiplying to +20: −4 and −5. Thus (x − 4)(x − 5).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The expression (5x + 15) ÷ 5 simplifies to x + 15.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Dividing every term by 5 gives (5x/5) + (15/5) = x + 3.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct factorizations:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "25m² − 16 = (5m + 4)(5m − 4)" },
            { id: "b", text: "x² + 10x + 25 = (x + 5)²" },
            { id: "c", text: "4y² − 12y + 9 = (2y − 3)²" },
            { id: "d", text: "a² + 9 = (a + 3)²" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are exact factorizations; (a + 3)² expands to a² + 6a + 9, not a² + 9.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the complete HCF common-factor factorization of 6x²y + 9xy²?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3(2x²y + 3xy²)" },
            { id: "b", text: "3xy(2x + 3y)" },
            { id: "c", text: "6xy(x + 3y)" },
            { id: "d", text: "xy(6x + 9)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The greatest common factor of 6x²y and 9xy² is 3xy. Factoring it out leaves 3xy(2x + 3y).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Factorize 3x² − 48 completely into prime numeric and linear factors:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3(x − 4)²" },
            { id: "b", text: "(3x + 12)(x − 4)" },
            { id: "c", text: "3(x + 4)(x − 4)" },
            { id: "d", text: "3(x² − 16)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "First factor out common GCF 3: 3(x² − 16). Then apply a² − b² = (a + b)(a − b) to get 3(x + 4)(x − 4).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The present ages of Anu and Raj are in the ratio 4 : 5. Eight years from now, the ratio of their ages will be 5 : 6. Find their present ages.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "24 years and 30 years" },
            { id: "b", text: "16 years and 20 years" },
            { id: "c", text: "28 years and 35 years" },
            { id: "d", text: "32 years and 40 years" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Let present ages be 4x and 5x. Then (4x + 8)/(5x + 8) = 5/6 ⇒ 6(4x + 8) = 5(5x + 8) ⇒ 24x + 48 = 25x + 40 ⇒ x = 8. Ages are 32 and 40 years.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The equation (x − 3)/5 = (x − 5)/3 has solution x = 8, making both sides equal to 1.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Cross-multiplying gives 3(x − 3) = 5(x − 5) ⇒ 3x − 9 = 5x − 25 ⇒ 2x = 16 ⇒ x = 8. LHS = (8 − 3)/5 = 1 and RHS = (8 − 5)/3 = 1.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correctly factorized or simplified algebraic expressions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "ax + ay + bx + by = (a + b)(x + y)" },
            { id: "b", text: "49p² − 36 = (7p + 6)(7p − 6)" },
            { id: "c", text: "x² + 7x + 12 = (x + 2)(x + 6)" },
            { id: "d", text: "(4x + 8) ÷ 4 = x + 2" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (d) are exact; x² + 7x + 12 factorizes as (x + 3)(x + 4), whereas (x + 2)(x + 6) = x² + 8x + 12 (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Area",
      description:
        "Area of trapezium, rhombus, general quadrilateral, polygons by triangulation, circle & sector area, and composite planar shapes.",
      htmlContent: `
        <h2>1. Unifying Idea: Dissection &amp; Rearrangement</h2>
        <p>Every polygon area formula comes from dissecting or doubling shapes into rectangles and triangles. For instance, placing two identical trapeziums side-by-side (one flipped) builds a parallelogram of base $(a + b)$ and height $h$, proving Area of Trapezium $= \\frac{1}{2}h(a + b)$!</p>

        <h2>2. Complete Area Formula Table</h2>
        <table>
          <thead>
            <tr>
              <th>Shape</th>
              <th>Area Formula</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Trapezium</td>
              <td><span class="note-formula">A = ½ × h × (a + b)</span></td>
              <td>$a, b$ = parallel sides; $h$ = perpendicular distance between them</td>
            </tr>
            <tr>
              <td>Rhombus</td>
              <td><span class="note-formula">A = ½ × d₁ × d₂</span></td>
              <td>$d_1, d_2$ = diagonals (or base × altitude)</td>
            </tr>
            <tr>
              <td>General Quadrilateral</td>
              <td><span class="note-formula">A = ½ × d × (h₁ + h₂)</span></td>
              <td>$d$ = diagonal; $h_1, h_2$ = perpendicular offsets from opposite vertices</td>
            </tr>
            <tr>
              <td>Circle &amp; Semi-circle</td>
              <td><span class="note-formula">A = πr² ; Semi = ½πr²</span></td>
              <td>Use $\\pi \\approx \\frac{22}{7}$ or $3.14$</td>
            </tr>
            <tr>
              <td>Sector (angle $\\theta$)</td>
              <td><span class="note-formula">A = (θ / 360°) × πr²</span></td>
              <td>Quadrant ($\\theta = 90^\\circ$) $= \\frac{1}{4}\\pi r^2$</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Trapezium Field</span>
          <p><strong>Problem:</strong> A trapezium-shaped field has parallel sides $28\\text{ m}$ and $16\\text{ m}$ and area $330\\text{ m}^2$. Find the perpendicular height $h$.</p>
          <p><strong>Solution:</strong> $330 = \\frac{1}{2} \\times h \\times (28 + 16) = \\frac{1}{2} \\times h \\times 44 = 22h \\implies h = \\frac{330}{22} = \\mathbf{15\\text{ m}}$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Rhombus Diagonal from Area</span>
          <p><strong>Problem:</strong> Area of a rhombus is $240\\text{ cm}^2$ and one diagonal is $16\\text{ cm}$. Find the other diagonal.</p>
          <p><strong>Solution:</strong> $240 = \\frac{1}{2} \\times 16 \\times d_2 = 8d_2 \\implies d_2 = \\mathbf{30\\text{ cm}}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Circular Ring (Concentric Circles)</span>
          <p><strong>Problem:</strong> A circular park of radius $14\\text{ m}$ has a $7\\text{ m}$-wide path outside it. Find the area of the path ($\\pi = 22/7$).</p>
          <p><strong>Solution:</strong> Inner radius $r = 14\\text{ m}$, outer radius $R = 14 + 7 = 21\\text{ m}$.<br/>
          Area $= \\pi(R^2 - r^2) = \\frac{22}{7}(21 + 14)(21 - 14) = \\frac{22}{7} \\times 35 \\times 7 = 22 \\times 35 = \\mathbf{770\\text{ m}^2}$.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Identity Trick for Circular Rings</span>
          <ul>
            <li>Always factorize $\\pi(R^2 - r^2)$ as $\\pi(R + r)(R - r)$—it eliminates huge squaring arithmetic!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Ganita Prakash Class 8 — Complete Formula Master Sheet",
          description: "All exponents, identities, geometry, Baudhāyana-Pythagoras, and area formulas on one page.",
          htmlContent: `
            <h2>Class 8 Mathematics Master Formula Sheet</h2>
            <ul>
              <li><strong>Exponents:</strong> $a^m a^n = a^{m+n}$, $a^m/a^n = a^{m-n}$, $a^{-n} = 1/a^n$, $a^0 = 1$.</li>
              <li><strong>Identities:</strong> $(a\\pm b)^2 = a^2 \\pm 2ab + b^2$, $a^2 - b^2 = (a+b)(a-b)$.</li>
              <li><strong>Interest:</strong> $A = P(1 + R/100)^n$.</li>
              <li><strong>Geometry:</strong> Polygon interior sum $= (n-2)\\times 180^\\circ$, Euler $V - E + F = 2$, Right triangle $a^2 + b^2 = c^2$.</li>
              <li><strong>Area:</strong> Trapezium $\\frac{1}{2}h(a+b)$, Rhombus $\\frac{1}{2}d_1 d_2$, Circle $\\pi r^2$.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A trapezium has parallel sides 20 cm and 12 cm, and perpendicular distance 10 cm between them. What is its area?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "320 cm²" },
            { id: "b", text: "160 cm²" },
            { id: "c", text: "120 cm²" },
            { id: "d", text: "240 cm²" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Area = ½ × 10 × (20 + 12) = 5 × 32 = 160 cm².",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the area of a rhombus whose diagonals are 18 cm and 25 cm.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "450 cm²" },
            { id: "b", text: "225 cm²" },
            { id: "c", text: "112.5 cm²" },
            { id: "d", text: "43 cm²" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Area = ½ × d₁ × d₂ = ½ × 18 × 25 = 9 × 25 = 225 cm².",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Doubling the radius of a circle makes its area four times as large.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Since Area = πr², replacing r by 2r gives π(2r)² = 4πr².",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct area statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Area of a general quadrilateral = ½ × d × (h₁ + h₂)" },
            { id: "b", text: "Area of a sector of 90° is one-fourth of πr²" },
            { id: "c", text: "1 hectare = 10,000 m²" },
            { id: "d", text: "Area of a rhombus equals d₁ × d₂ without dividing by 2" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are exact; rhombus area MUST be divided by 2 (½ d₁ d₂).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A trapezium-shaped field has parallel sides 28 m and 16 m and an area of 330 m². What is the perpendicular height h between the parallel sides?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 m" },
            { id: "b", text: "12 m" },
            { id: "c", text: "15 m" },
            { id: "d", text: "20 m" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Area = ½ × h × (28 + 16) ⇒ 330 = 22h ⇒ h = 330 ÷ 22 = 15 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The area of a rhombus is 240 cm² and one of its diagonals measures 16 cm. Find the length of the other diagonal.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "15 cm" },
            { id: "b", text: "30 cm" },
            { id: "c", text: "24 cm" },
            { id: "d", text: "32 cm" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Area = ½ × d₁ × d₂ ⇒ 240 = ½ × 16 × d₂ = 8d₂ ⇒ d₂ = 240 ÷ 8 = 30 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A circular park of radius 14 m is surrounded outside by a 7 m-wide circular walking path. Taking π = 22/7, what is the area of the path?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "616 m²" },
            { id: "b", text: "154 m²" },
            { id: "c", text: "1386 m²" },
            { id: "d", text: "770 m²" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Inner radius r = 14 m, outer radius R = 14 + 7 = 21 m. Ring Area = π(R² − r²) = (22/7)(21 + 14)(21 − 14) = (22/7) × 35 × 7 = 22 × 35 = 770 m².",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Placing two identical trapeziums side-by-side (with one flipped upside down) forms a parallelogram of base (a + b) and height h, proving each trapezium's area is ½h(a + b).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Two congruent trapeziums form a parallelogram of area h(a + b), so a single trapezium has half that area: ½h(a + b).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL exact area calculations (using π = 22/7):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A circle of radius 7 cm has area 154 cm²" },
            { id: "b", text: "A quadrilateral with diagonal 10 cm and vertex offsets 4 cm and 6 cm has area 50 cm²" },
            { id: "c", text: "A 90° quadrant of a circle of radius 14 cm has area 308 cm²" },
            { id: "d", text: "A semi-circle of radius 14 cm has area 308 cm²" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a) [(22/7)×49 = 154], (b) [½×10×(4+6) = 50], and (d) [½×(22/7)×196 = 308] are exact; a 90° quadrant of radius 14 cm has area ¼ × 616 = 154 cm² (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
