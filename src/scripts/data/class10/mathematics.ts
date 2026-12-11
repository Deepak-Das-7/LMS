import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS10_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "NCERT Class 10 Mathematics (2026–27) — Complete board-exam preparation across Real Numbers, Polynomials, Linear Equations, Quadratic Equations, AP, Triangles, Coordinate Geometry, Trigonometry, Circles, Mensuration, Statistics, and Probability.",
  books: [
    {
      title: "Class 10 Mathematics — Complete Board Formula & Theorem Compendium",
      author: "EduPulse Mathematics Faculty",
      publisher: "EduPulse CBSE Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering every theorem, proof outline, algebraic/trigonometric identity, mensuration formula, statistical expression, and board-exam shortcut across Chapters 1 to 14.",
      fileName: "class10-mathematics-board-compendium.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit I & II: Number Systems & Algebra (Ch. 1 - 5)",
          lines: [
            "1. Real Numbers: Fundamental Theorem of Arithmetic — every composite number has a unique prime factorisation.",
            "   HCF(a, b) x LCM(a, b) = a x b (valid for two positive integers). Irrationality proof via contradiction.",
            "2. Polynomials: Quadratic p(x) = ax^2 + bx + c (a != 0): alpha + beta = -b/a, alpha*beta = c/a.",
            "   Forming polynomial: k[x^2 - (alpha + beta)x + alpha*beta].",
            "3. Pair of Linear Equations: a1/a2 != b1/b2 (unique/intersecting); a1/a2 = b1/b2 = c1/c2 (infinitely many/coincident); a1/a2 = b1/b2 != c1/c2 (no solution/parallel).",
            "4. Quadratic Equations: D = b^2 - 4ac; x = (-b +- sqrt(D))/(2a). D > 0 real & distinct, D = 0 real & equal, D < 0 no real roots.",
            "5. Arithmetic Progressions: a_n = a + (n - 1)d; S_n = (n/2)[2a + (n - 1)d] = (n/2)(a + l).",
          ],
        },
        {
          heading: "Unit III & IV: Geometry & Coordinate Geometry (Ch. 6, 7, 10)",
          lines: [
            "6. Triangles: Basic Proportionality Theorem (Thales) — DE || BC => AD/DB = AE/EC. Similarity: AAA, SSS, SAS.",
            "7. Coordinate Geometry: Distance d = sqrt((x2 - x1)^2 + (y2 - y1)^2).",
            "   Section Formula: P(x, y) = ((m1*x2 + m2*x1)/(m1+m2), (m1*y2 + m2*y1)/(m1+m2)). Midpoint: ((x1+x2)/2, (y1+y2)/2).",
            "10. Circles: Tangent at any point is perpendicular to radius through point of contact; lengths of two tangents from external point are equal.",
          ],
        },
        {
          heading: "Unit V, VI & VII: Trigonometry, Mensuration, Statistics & Probability (Ch. 8, 9, 11 - 14)",
          lines: [
            "8. Trigonometry: sin^2 A + cos^2 A = 1; 1 + tan^2 A = sec^2 A; 1 + cot^2 A = cosec^2 A.",
            "   Standard values: 0, 30, 45, 60, 90 deg.",
            "9. Applications: Angle of elevation (looking up) and angle of depression (looking down) equal by alternate interior angles.",
            "11. Areas Related to Circles: Arc length = (theta/360)*2*pi*r; Sector area = (theta/360)*pi*r^2; Segment = Sector - Triangle.",
            "12. Surface Areas & Volumes: Combine CSAs of joined solids (hide overlapping circular bases); total volume = sum of individual volumes.",
            "13. Statistics: Mean (Direct/Assumed Mean/Step-Deviation), Mode = l + [(f1 - f0)/(2f1 - f0 - f2)]*h, Median = l + [(n/2 - cf)/f]*h.",
            "    Empirical relation: 3 Median = Mode + 2 Mean.",
            "14. Probability: P(E) = Favourable outcomes / Total outcomes; 0 <= P(E) <= 1; P(E) + P(not E) = 1.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 10 Mathematics — Unit Test 1: Number Systems & Algebra",
      description:
        "Board-pattern unit assessment covering Real Numbers, Polynomials, Pair of Linear Equations, Quadratic Equations, and Arithmetic Progressions.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Real Numbers",
        "Polynomials",
        "Pair of Linear Equations in Two Variables",
        "Quadratic Equations",
        "Arithmetic Progressions",
      ],
    },
    {
      title: "Class 10 Mathematics — Unit Test 2: Geometry, Coordinate & Trigonometry",
      description:
        "Focused assessment on Triangles (BPT & Similarity), Coordinate Geometry, Introduction to Trigonometry, Applications of Trigonometry, and Circles.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Triangles",
        "Coordinate Geometry",
        "Introduction to Trigonometry",
        "Some Applications of Trigonometry",
        "Circles",
      ],
    },
    {
      title: "Class 10 Mathematics — Unit Test 3: Mensuration, Statistics & Probability",
      description:
        "Unit exam covering Areas Related to Circles, Surface Areas and Volumes, Statistics, and Probability.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Areas Related to Circles",
        "Surface Areas and Volumes",
        "Statistics",
        "Probability",
      ],
    },
  ],
  chapters: [
    {
      title: "Real Numbers",
      description:
        "Fundamental Theorem of Arithmetic, prime factorisation, HCF and LCM relations, and proofs of irrationality.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Scope</h2>
        <p>Chapter 1 builds the rigorous foundation of the real number system for Class 10 CBSE Boards. Building on earlier properties of integers, we focus on the <strong>Fundamental Theorem of Arithmetic</strong> and prove why square roots of non-square primes like <span class="note-formula">&radic;2</span>, <span class="note-formula">&radic;3</span>, and <span class="note-formula">&radic;5</span> are irrational.</p>
        <ul>
          <li>State and apply the <strong>Fundamental Theorem of Arithmetic</strong> to express composite numbers as unique products of primes.</li>
          <li>Compute <strong>HCF</strong> and <strong>LCM</strong> using prime factorisation and verify <span class="note-formula">HCF(a, b) &times; LCM(a, b) = a &times; b</span>.</li>
          <li>Prove irrationality of numbers such as <span class="note-formula">&radic;p</span> and <span class="note-formula">a + b&radic;p</span> by contradiction.</li>
        </ul>

        <h2>2. Fundamental Theorem of Arithmetic</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Theorem 1.1 — Fundamental Theorem of Arithmetic</span>
          <p>Every composite number can be expressed (factorised) as a product of primes, and this factorisation is <strong>unique</strong>, apart from the order in which the prime factors occur.</p>
          <p>For example, <span class="note-formula">32760 = 2<sup>3</sup> &times; 3<sup>2</sup> &times; 5 &times; 7 &times; 13</span>. Regardless of how we branch the factor tree, the prime powers remain identical.</p>
        </div>

        <h3>HCF and LCM via Prime Factorisation</h3>
        <table>
          <thead>
            <tr>
              <th>Measure</th>
              <th>Rule using Prime Powers</th>
              <th>Example: 12 = 2<sup>2</sup> &times; 3<sup>1</sup>, 18 = 2<sup>1</sup> &times; 3<sup>2</sup></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>HCF (Highest Common Factor)</strong></td>
              <td>Product of the <strong>smallest power</strong> of each <em>common</em> prime factor.</td>
              <td><span class="note-formula">2<sup>1</sup> &times; 3<sup>1</sup> = 6</span></td>
            </tr>
            <tr>
              <td><strong>LCM (Least Common Multiple)</strong></td>
              <td>Product of the <strong>greatest power</strong> of each prime factor involved.</td>
              <td><span class="note-formula">2<sup>2</sup> &times; 3<sup>2</sup> = 36</span></td>
            </tr>
            <tr>
              <td><strong>Two-Number Identity</strong></td>
              <td><span class="note-formula">HCF(a, b) &times; LCM(a, b) = a &times; b</span></td>
              <td><span class="note-formula">6 &times; 36 = 216 = 12 &times; 18</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Revisiting Irrational Numbers</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Theorem 1.2 &amp; Proof Strategy (Method of Contradiction)</span>
          <p><strong>Theorem 1.2:</strong> Let <span class="note-formula">p</span> be a prime number. If <span class="note-formula">p</span> divides <span class="note-formula">a<sup>2</sup></span>, then <span class="note-formula">p</span> divides <span class="note-formula">a</span>, where <span class="note-formula">a</span> is a positive integer.</p>
          <p><strong>Proof that &radic;2 is irrational:</strong></p>
          <ol>
            <li>Assume to the contrary that <span class="note-formula">&radic;2</span> is rational. Then <span class="note-formula">&radic;2 = a/b</span> where <span class="note-formula">a, b</span> are coprime integers (<span class="note-formula">HCF(a, b) = 1, b &ne; 0</span>).</li>
            <li>Squaring both sides: <span class="note-formula">2b<sup>2</sup> = a<sup>2</sup></span>, so <span class="note-formula">2</span> divides <span class="note-formula">a<sup>2</sup></span>, hence <span class="note-formula">2</span> divides <span class="note-formula">a</span>.</li>
            <li>Let <span class="note-formula">a = 2c</span> for some integer <span class="note-formula">c</span>. Substituting: <span class="note-formula">2b<sup>2</sup> = 4c<sup>2</sup> &rArr; b<sup>2</sup> = 2c<sup>2</sup></span>.</li>
            <li>Thus <span class="note-formula">2</span> divides <span class="note-formula">b<sup>2</sup></span>, so <span class="note-formula">2</span> divides <span class="note-formula">b</span>.</li>
            <li>Therefore <span class="note-formula">a</span> and <span class="note-formula">b</span> share at least <span class="note-formula">2</span> as a common factor, contradicting that <span class="note-formula">a, b</span> are coprime. Hence <span class="note-formula">&radic;2</span> is irrational.</li>
          </ol>
        </div>

        <h2>4. Solved Board-Level Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Trailing Zeroes Check (NCERT Classic)</span>
          <p><strong>Problem:</strong> Check whether <span class="note-formula">6<sup>n</sup></span> can end with the digit <span class="note-formula">0</span> for any natural number <span class="note-formula">n</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>If a number ends with digit <span class="note-formula">0</span>, it must be divisible by <span class="note-formula">10 = 2 &times; 5</span>, meaning both primes <span class="note-formula">2</span> and <span class="note-formula">5</span> must appear in its prime factorisation.</li>
            <li>Now <span class="note-formula">6<sup>n</sup> = (2 &times; 3)<sup>n</sup> = 2<sup>n</sup> &times; 3<sup>n</sup></span>.</li>
            <li>By uniqueness of the Fundamental Theorem of Arithmetic, the only primes in <span class="note-formula">6<sup>n</sup></span> are <span class="note-formula">2</span> and <span class="note-formula">3</span>; the prime <span class="note-formula">5</span> is absent.</li>
            <li>Hence <span class="note-formula">6<sup>n</sup></span> can <strong>never</strong> end with the digit <span class="note-formula">0</span> for any natural number <span class="note-formula">n</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Proving Composite Irrationality</span>
          <p><strong>Problem:</strong> Given that <span class="note-formula">&radic;5</span> is irrational, prove that <span class="note-formula">3 + 2&radic;5</span> is irrational.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Suppose <span class="note-formula">3 + 2&radic;5</span> is rational, so <span class="note-formula">3 + 2&radic;5 = a/b</span> where <span class="note-formula">a, b</span> are integers and <span class="note-formula">b &ne; 0</span>.</li>
            <li>Rearranging: <span class="note-formula">2&radic;5 = (a/b) - 3 = (a - 3b)/b &rArr; &radic;5 = (a - 3b)/(2b)</span>.</li>
            <li>Since <span class="note-formula">a, b, 3, 2</span> are integers, <span class="note-formula">(a - 3b)/(2b)</span> is rational, which forces <span class="note-formula">&radic;5</span> to be rational.</li>
            <li>This contradicts the given fact that <span class="note-formula">&radic;5</span> is irrational. Therefore <span class="note-formula">3 + 2&radic;5</span> is irrational.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Real-Life HCF &amp; LCM Application</span>
          <p><strong>Problem:</strong> Three bells toll at intervals of 12, 15, and 18 minutes. If they toll together at 8:00 AM, when will they next toll together? Also find their HCF.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Prime factorisations: <span class="note-formula">12 = 2<sup>2</sup> &times; 3</span>, <span class="note-formula">15 = 3 &times; 5</span>, <span class="note-formula">18 = 2 &times; 3<sup>2</sup></span>.</li>
            <li><span class="note-formula">HCF(12, 15, 18) = 3<sup>1</sup> = 3</span>.</li>
            <li><span class="note-formula">LCM(12, 15, 18) = 2<sup>2</sup> &times; 3<sup>2</sup> &times; 5 = 4 &times; 9 &times; 5 = 180 minutes = 3 hours</span>.</li>
            <li>They will next toll together at <span class="note-formula">8:00 AM + 3 hours = 11:00 AM</span>.</li>
          </ul>
        </div>

        <h2>5. Common Mistakes &amp; Quick Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution — Three-Number Trap!</span>
          <ul>
            <li><strong>Never</strong> apply <span class="note-formula">HCF &times; LCM = a &times; b &times; c</span> for three numbers! For example, for 12, 15, 18: <span class="note-formula">HCF &times; LCM = 3 &times; 180 = 540 &ne; 12 &times; 15 &times; 18 = 3240</span>. The product identity holds strictly for <strong>two</strong> positive integers.</li>
            <li>Always mention <em>coprime integers</em> (<span class="note-formula">HCF(a, b) = 1</span>) in irrationality proofs; omitting coprimality breaks the contradiction step.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Real Numbers — Board Proof & Formula Sheet",
          description: "Quick revision sheet for Fundamental Theorem of Arithmetic, HCF/LCM, and irrationality proof template.",
          htmlContent: `
            <h2>Real Numbers — Quick Exam Sheet</h2>
            <ul>
              <li><strong>HCF &times; LCM = a &times; b</strong> (for two positive integers a, b only).</li>
              <li><strong>Smallest composite number:</strong> <span class="note-formula">4</span>; <strong>Smallest prime:</strong> <span class="note-formula">2</span>; <span class="note-formula">HCF(2, 4) = 2</span>.</li>
              <li><strong>Product of a non-zero rational and an irrational number</strong> is always irrational.</li>
              <li><strong>Sum/difference of a rational and an irrational number</strong> is always irrational.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "If HCF(26, 169) = 13, what is LCM(26, 169)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "169" },
            { id: "b", text: "338" },
            { id: "c", text: "52" },
            { id: "d", text: "676" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Using HCF(a, b) × LCM(a, b) = a × b: 13 × LCM = 26 × 169, so LCM = (26 × 169) / 13 = 2 × 169 = 338.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the HCF of the smallest prime number and the smallest composite number?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "2" },
            { id: "c", text: "4" },
            { id: "d", text: "6" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The smallest prime number is 2 and the smallest composite number is 4. Their HCF is 2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "For two positive integers p = a^3 b^2 and q = a b^3 (where a, b are primes), which statements are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "HCF(p, q) = a b^2" },
            { id: "b", text: "LCM(p, q) = a^3 b^3" },
            { id: "c", text: "HCF(p, q) = a^3 b^3" },
            { id: "d", text: "p × q = a^4 b^5" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "HCF takes smallest powers: a^1 b^2. LCM takes highest powers: a^3 b^3. Their product is a^4 b^5 = p × q.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: 12^n can end with the digit 0 for n = 5.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "12^n = (2^2 × 3)^n = 2^(2n) × 3^n contains no factor of 5, so by the Fundamental Theorem of Arithmetic it can never end with 0.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Polynomials",
      description:
        "Geometrical meaning of zeroes, relationship between zeroes and coefficients of quadratic polynomials, and polynomial construction.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Polynomial Basics</h2>
        <p>A polynomial <span class="note-formula">p(x)</span> of degree <span class="note-formula">n</span> has at most <span class="note-formula">n</span> real zeroes. In Class 10, we connect the algebraic coefficients of quadratic and cubic polynomials with the geometry of their graphs.</p>
        <ul>
          <li>Determine the number of real zeroes from the graph of <span class="note-formula">y = p(x)</span>.</li>
          <li>Verify and apply the sum and product relationships between zeroes and coefficients.</li>
          <li>Construct a quadratic polynomial when the sum and product of its zeroes are given.</li>
        </ul>

        <h2>2. Geometrical Meaning of Zeroes</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Graph &amp; Parabola Rules</span>
          <p>The zeroes of a polynomial <span class="note-formula">p(x)</span> are precisely the <strong>x-coordinates</strong> of the points where the graph <span class="note-formula">y = p(x)</span> intersects the <strong>x-axis</strong>.</p>
          <ul>
            <li>A linear polynomial <span class="note-formula">ax + b</span> (<span class="note-formula">a &ne; 0</span>) is a straight line crossing the x-axis once at <span class="note-formula">(-b/a, 0)</span>.</li>
            <li>A quadratic polynomial <span class="note-formula">ax<sup>2</sup> + bx + c</span> (<span class="note-formula">a &ne; 0</span>) forms a <strong>parabola</strong>: opening <strong>upwards</strong> if <span class="note-formula">a &gt; 0</span> and <strong>downwards</strong> if <span class="note-formula">a &lt; 0</span>.</li>
            <li>It can have <strong>2 distinct real zeroes</strong> (cuts x-axis twice), <strong>1 repeated zero</strong> (touches x-axis at vertex), or <strong>0 real zeroes</strong> (never meets x-axis).</li>
          </ul>
        </div>

        <h2>3. Relationship Between Zeroes and Coefficients</h2>
        <table>
          <thead>
            <tr>
              <th>Polynomial Type</th>
              <th>Standard Form</th>
              <th>Zeroes</th>
              <th>Coefficient Relations</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Linear</td>
              <td><span class="note-formula">ax + b</span></td>
              <td><span class="note-formula">&alpha;</span></td>
              <td><span class="note-formula">&alpha; = -b/a</span></td>
            </tr>
            <tr>
              <td>Quadratic</td>
              <td><span class="note-formula">ax<sup>2</sup> + bx + c</span></td>
              <td><span class="note-formula">&alpha;, &beta;</span></td>
              <td><span class="note-formula">&alpha; + &beta; = -b/a</span>; <span class="note-formula">&alpha;&beta; = c/a</span></td>
            </tr>
            <tr>
              <td>Cubic (reference)</td>
              <td><span class="note-formula">ax<sup>3</sup> + bx<sup>2</sup> + cx + d</span></td>
              <td><span class="note-formula">&alpha;, &beta;, &gamma;</span></td>
              <td><span class="note-formula">&alpha;+&beta;+&gamma; = -b/a</span>; <span class="note-formula">&alpha;&beta;+&beta;&gamma;+&gamma;&alpha; = c/a</span>; <span class="note-formula">&alpha;&beta;&gamma; = -d/a</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Constructing a Quadratic Polynomial &amp; Symmetric Identities</span>
          <p>If <span class="note-formula">S = &alpha; + &beta;</span> and <span class="note-formula">P = &alpha;&beta;</span>, any corresponding quadratic polynomial is:</p>
          <p><span class="note-formula">p(x) = k[x<sup>2</sup> - (&alpha; + &beta;)x + &alpha;&beta;]</span>, where <span class="note-formula">k &ne; 0</span> is any non-zero real constant.</p>
          <p><strong>Board-Exam Symmetric Identities:</strong></p>
          <ul>
            <li><span class="note-formula">&alpha;<sup>2</sup> + &beta;<sup>2</sup> = (&alpha; + &beta;)<sup>2</sup> - 2&alpha;&beta;</span></li>
            <li><span class="note-formula">1/&alpha; + 1/&beta; = (&alpha; + &beta;)/(&alpha;&beta;)</span></li>
            <li><span class="note-formula">(&alpha; - &beta;)<sup>2</sup> = (&alpha; + &beta;)<sup>2</sup> - 4&alpha;&beta;</span></li>
          </ul>
        </div>

        <h2>4. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Finding Zeroes &amp; Verifying Coefficients</span>
          <p><strong>Problem:</strong> Find the zeroes of <span class="note-formula">p(x) = 6x<sup>2</sup> - 3 - 7x</span> and verify the relationship between zeroes and coefficients.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Rewrite in standard descending order: <span class="note-formula">p(x) = 6x<sup>2</sup> - 7x - 3</span> (<span class="note-formula">a = 6, b = -7, c = -3</span>).</li>
            <li>Split the middle term (<span class="note-formula">6 &times; (-3) = -18 = -9 &times; 2</span>):<br><span class="note-formula">6x<sup>2</sup> - 9x + 2x - 3 = 3x(2x - 3) + 1(2x - 3) = (3x + 1)(2x - 3)</span>.</li>
            <li>Zeroes are <span class="note-formula">&alpha; = -1/3</span> and <span class="note-formula">&beta; = 3/2</span>.</li>
            <li><strong>Verification:</strong> <span class="note-formula">&alpha; + &beta; = -1/3 + 3/2 = 7/6 = -(-7)/6 = -b/a</span>; <span class="note-formula">&alpha;&beta; = (-1/3)(3/2) = -1/2 = -3/6 = c/a</span>. Verified!</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Forming Polynomial from Fractional Sum &amp; Product</span>
          <p><strong>Problem:</strong> Find a quadratic polynomial whose zeroes have sum <span class="note-formula">1/4</span> and product <span class="note-formula">-1</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Using <span class="note-formula">k[x<sup>2</sup> - Sx + P]</span>: <span class="note-formula">k[x<sup>2</sup> - (1/4)x - 1]</span>.</li>
            <li>Choose <span class="note-formula">k = 4</span> to clear fractions: <span class="note-formula">4x<sup>2</sup> - x - 4</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Symmetric Expression Evaluation</span>
          <p><strong>Problem:</strong> If <span class="note-formula">&alpha;</span> and <span class="note-formula">&beta;</span> are zeroes of <span class="note-formula">2x<sup>2</sup> - 5x + 7</span>, find the value of <span class="note-formula">&alpha;<sup>2</sup> + &beta;<sup>2</sup></span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">&alpha; + &beta; = 5/2</span> and <span class="note-formula">&alpha;&beta; = 7/2</span>.</li>
            <li><span class="note-formula">&alpha;<sup>2</sup> + &beta;<sup>2</sup> = (&alpha; + &beta;)<sup>2</sup> - 2&alpha;&beta; = (5/2)<sup>2</sup> - 2(7/2) = 25/4 - 7 = -3/4</span>.</li>
          </ul>
        </div>

        <h2>5. Common Mistakes &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid These Frequent Errors</span>
          <ul>
            <li><strong>Unsorted terms:</strong> In <span class="note-formula">6x<sup>2</sup> - 3 - 7x</span>, students mistakenly take <span class="note-formula">b = -3</span>! Always arrange in <span class="note-formula">ax<sup>2</sup> + bx + c</span> order first.</li>
            <li><strong>Sign error in formula:</strong> Remember the minus sign in <span class="note-formula">x<sup>2</sup> - (sum)x + (product)</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If one zero of the quadratic polynomial x^2 + 3x + k is 2, then what is the value of k?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10" },
            { id: "b", text: "-10" },
            { id: "c", text: "5" },
            { id: "d", text: "-5" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Since 2 is a zero, p(2) = 0 => (2)^2 + 3(2) + k = 0 => 4 + 6 + k = 0 => k = -10.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If alpha and beta are zeroes of p(x) = 3x^2 - 6x + 4, find the value of (1/alpha) + (1/beta).",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3/2" },
            { id: "b", text: "-3/2" },
            { id: "c", text: "2/3" },
            { id: "d", text: "4/3" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "alpha + beta = -(-6)/3 = 2 and alpha*beta = 4/3. Thus 1/alpha + 1/beta = (alpha + beta)/(alpha*beta) = 2 / (4/3) = 6/4 = 3/2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following statements are true about the graph of y = ax^2 + bx + c (a != 0)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "If a > 0, the parabola opens upwards." },
            { id: "b", text: "It can intersect the x-axis at most twice." },
            { id: "c", text: "The y-intercept gives a zero of p(x)." },
            { id: "d", text: "If zeroes are equal, the parabola touches the x-axis at exactly one point." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "For a > 0, the parabola opens upwards; a quadratic has at most 2 real zeroes; equal zeroes mean vertex lies on x-axis. Zeroes are x-intercepts, not y-intercept.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The zeroes of x^2 + 99x + 127 are both positive.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Here sum = -99 (< 0) and product = +127 (> 0). Positive product with negative sum implies both zeroes must be negative.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Pair of Linear Equations in Two Variables",
      description:
        "Graphical consistency criteria, algebraic solution methods (Substitution and Elimination), and word problems.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; General Form</h2>
        <p>A pair of linear equations in two variables <span class="note-formula">x</span> and <span class="note-formula">y</span> takes the standard form:</p>
        <p><span class="note-formula">a<sub>1</sub>x + b<sub>1</sub>y + c<sub>1</sub> = 0</span> &nbsp; and &nbsp; <span class="note-formula">a<sub>2</sub>x + b<sub>2</sub>y + c<sub>2</sub> = 0</span></p>
        <p>where <span class="note-formula">a<sub>1</sub><sup>2</sup> + b<sub>1</sub><sup>2</sup> &ne; 0</span> and <span class="note-formula">a<sub>2</sub><sup>2</sup> + b<sub>2</sub><sup>2</sup> &ne; 0</span>.</p>

        <h2>2. Consistency &amp; Graphical Behaviour</h2>
        <table>
          <thead>
            <tr>
              <th>Ratio Comparison</th>
              <th>Graphical Representation</th>
              <th>Number of Solutions</th>
              <th>Consistency</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">a<sub>1</sub>/a<sub>2</sub> &ne; b<sub>1</sub>/b<sub>2</sub></span></td>
              <td>Intersecting lines</td>
              <td>Exactly one (unique) solution</td>
              <td>Consistent</td>
            </tr>
            <tr>
              <td><span class="note-formula">a<sub>1</sub>/a<sub>2</sub> = b<sub>1</sub>/b<sub>2</sub> = c<sub>1</sub>/c<sub>2</sub></span></td>
              <td>Coincident lines</td>
              <td>Infinitely many solutions</td>
              <td>Consistent (Dependent)</td>
            </tr>
            <tr>
              <td><span class="note-formula">a<sub>1</sub>/a<sub>2</sub> = b<sub>1</sub>/b<sub>2</sub> &ne; c<sub>1</sub>/c<sub>2</sub></span></td>
              <td>Parallel lines</td>
              <td>No solution</td>
              <td>Inconsistent</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Algebraic Methods of Solution</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Substitution vs. Elimination</span>
          <ul>
            <li><strong>Substitution Method:</strong> Express one variable in terms of the other from one equation and substitute into the second equation to obtain a single-variable linear equation.</li>
            <li><strong>Elimination Method:</strong> Multiply one or both equations by suitable non-zero constants so the coefficients of either <span class="note-formula">x</span> or <span class="note-formula">y</span> become numerically equal, then add or subtract to eliminate that variable.</li>
          </ul>
        </div>

        <h2>4. Solved Board-Level Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Finding k for No Solution</span>
          <p><strong>Problem:</strong> For what value of <span class="note-formula">k</span> will the system <span class="note-formula">3x + y = 1</span> and <span class="note-formula">(2k - 1)x + (k - 1)y = 2k + 1</span> have no solution?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Condition for no solution: <span class="note-formula">a<sub>1</sub>/a<sub>2</sub> = b<sub>1</sub>/b<sub>2</sub> &ne; c<sub>1</sub>/c<sub>2</sub></span>.</li>
            <li>Set <span class="note-formula">3/(2k - 1) = 1/(k - 1)</span> &rArr; <span class="note-formula">3(k - 1) = 2k - 1 &rArr; 3k - 3 = 2k - 1 &rArr; k = 2</span>.</li>
            <li>Check inequality at <span class="note-formula">k = 2</span>: <span class="note-formula">1/(2 - 1) = 1 &ne; 1/(2(2) + 1) = 1/5</span>. Condition holds! Thus <span class="note-formula">k = 2</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Symmetric Interchange Equations</span>
          <p><strong>Problem:</strong> Solve <span class="note-formula">99x + 101y = 499</span> and <span class="note-formula">101x + 99y = 501</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><strong>Add both equations:</strong> <span class="note-formula">200x + 200y = 1000 &rArr; x + y = 5</span>.</li>
            <li><strong>Subtract first from second:</strong> <span class="note-formula">2x - 2y = 2 &rArr; x - y = 1</span>.</li>
            <li>Adding these two simple equations: <span class="note-formula">2x = 6 &rArr; x = 3</span>, and hence <span class="note-formula">y = 2</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Two-Digit Number Word Problem</span>
          <p><strong>Problem:</strong> The sum of the digits of a two-digit number is 9. Also, nine times this number is twice the number obtained by reversing the order of the digits. Find the number.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Let tens digit = <span class="note-formula">x</span>, units digit = <span class="note-formula">y</span>. Number = <span class="note-formula">10x + y</span>; Reversed = <span class="note-formula">10y + x</span>.</li>
            <li>Equation 1: <span class="note-formula">x + y = 9</span>.</li>
            <li>Equation 2: <span class="note-formula">9(10x + y) = 2(10y + x) &rArr; 90x + 9y = 20y + 2x &rArr; 88x - 11y = 0 &rArr; 8x - y = 0</span>.</li>
            <li>Adding Eq. 1 and Eq. 2: <span class="note-formula">9x = 9 &rArr; x = 1</span>, so <span class="note-formula">y = 8</span>. The required number is <strong>18</strong>.</li>
          </ol>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Sign Discipline for c1 and c2</span>
          <p>Either keep <strong>both</strong> constants on the LHS (<span class="note-formula">ax + by + c = 0</span>) or <strong>both</strong> on the RHS (<span class="note-formula">ax + by = d</span>) before taking the ratio <span class="note-formula">c<sub>1</sub>/c<sub>2</sub></span>. Mixing sides flips the sign!</p>
        </div>
      `,
      questions: [
        {
          text: "For what value of k do the lines 2x + 3y = 7 and (k - 1)x + (k + 2)y = 3k represent coincident lines?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "k = 5" },
            { id: "b", text: "k = 7" },
            { id: "c", text: "k = 3" },
            { id: "d", text: "k = -7" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "For coincident lines: 2/(k - 1) = 3/(k + 2) = 7/(3k). Solving 2(k + 2) = 3(k - 1) gives 2k + 4 = 3k - 3 => k = 7. Checking 3/(7+2) = 1/3 and 7/21 = 1/3 confirms k = 7.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If x = a and y = b is the solution of x - y = 2 and x + y = 4, what are a and b?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "a = 3, b = 1" },
            { id: "b", text: "a = 1, b = 3" },
            { id: "c", text: "a = 5, b = 3" },
            { id: "d", text: "a = 3, b = 5" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Adding gives 2x = 6 => x = 3; substituting gives y = 4 - 3 = 1.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pairs of linear equations are consistent?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "x + 2y = 5 and 3x + 6y = 15" },
            { id: "b", text: "2x - y = 4 and x + y = 5" },
            { id: "c", text: "3x + 2y = 8 and 6x + 4y = 10" },
            { id: "d", text: "x = 4 and y = -3" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a) has infinitely many solutions (coincident), (b) and (d) intersect at unique points. Only (c) represents parallel lines (3/6 = 2/4 != 8/10), hence inconsistent.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Every inconsistent pair of linear equations has parallel graphs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Inconsistent means zero common solutions, which geometrically means the two lines never intersect, i.e., they are parallel.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Quadratic Equations",
      description:
        "Standard form, factorisation, quadratic formula, discriminant and nature of roots, and speed/area word problems.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Standard Form</h2>
        <p>A quadratic equation in variable <span class="note-formula">x</span> has standard form <span class="note-formula">ax<sup>2</sup> + bx + c = 0</span>, where <span class="note-formula">a, b, c &isin; R</span> and <span class="note-formula">a &ne; 0</span>. Every quadratic equation has at most two real roots.</p>

        <h2>2. Solution Methods &amp; Quadratic Formula</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Quadratic Formula (Sridharacharya Formula)</span>
          <p>For <span class="note-formula">ax<sup>2</sup> + bx + c = 0</span> (<span class="note-formula">a &ne; 0</span>), let the discriminant be <span class="note-formula">D = b<sup>2</sup> - 4ac</span>. Whenever <span class="note-formula">D &ge; 0</span>, the roots are:</p>
          <p><span class="note-formula">x = (-b &plusmn; &radic;(b<sup>2</sup> - 4ac)) / (2a)</span></p>
        </div>

        <h2>3. Nature of Roots via Discriminant (D)</h2>
        <table>
          <thead>
            <tr>
              <th>Discriminant <span class="note-formula">D = b<sup>2</sup> - 4ac</span></th>
              <th>Nature of Roots</th>
              <th>Geometric Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">D &gt; 0</span></td>
              <td>Two <strong>distinct real</strong> roots</td>
              <td>Parabola cuts x-axis at 2 distinct points</td>
            </tr>
            <tr>
              <td><span class="note-formula">D = 0</span></td>
              <td>Two <strong>equal real</strong> roots (<span class="note-formula">x = -b/(2a)</span>)</td>
              <td>Parabola touches x-axis at 1 point</td>
            </tr>
            <tr>
              <td><span class="note-formula">D &lt; 0</span></td>
              <td><strong>No real</strong> roots</td>
              <td>Parabola does not meet x-axis</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Equal Roots Parameter (Board Favourite)</span>
          <p><strong>Problem:</strong> Find the value(s) of <span class="note-formula">k</span> for which the quadratic equation <span class="note-formula">kx(x - 2) + 6 = 0</span> has two equal real roots.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Expand into standard form: <span class="note-formula">kx<sup>2</sup> - 2kx + 6 = 0</span> (note <span class="note-formula">k &ne; 0</span> for it to remain quadratic).</li>
            <li>Here <span class="note-formula">a = k, b = -2k, c = 6</span>.</li>
            <li>For equal roots, <span class="note-formula">D = 0 &rArr; (-2k)<sup>2</sup> - 4(k)(6) = 0 &rArr; 4k<sup>2</sup> - 24k = 0</span>.</li>
            <li>Factorise: <span class="note-formula">4k(k - 6) = 0 &rArr; k = 0</span> or <span class="note-formula">k = 6</span>.</li>
            <li>Reject <span class="note-formula">k = 0</span> (coefficient of <span class="note-formula">x<sup>2</sup></span> cannot be 0). Thus <span class="note-formula">k = 6</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Upstream / Downstream Speed Problem</span>
          <p><strong>Problem:</strong> A motor boat whose speed in still water is 18 km/h takes 1 hour more to go 24 km upstream than to return downstream to the same spot. Find the speed of the stream.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Let speed of stream = <span class="note-formula">x</span> km/h (<span class="note-formula">0 &lt; x &lt; 18</span>). Upstream speed = <span class="note-formula">18 - x</span>, downstream = <span class="note-formula">18 + x</span>.</li>
            <li>Time difference: <span class="note-formula">24/(18 - x) - 24/(18 + x) = 1</span>.</li>
            <li>Simplify: <span class="note-formula">24[(18 + x) - (18 - x)] = (18 - x)(18 + x) &rArr; 48x = 324 - x<sup>2</sup></span>.</li>
            <li>Standard form: <span class="note-formula">x<sup>2</sup> + 48x - 324 = 0 &rArr; (x + 54)(x - 6) = 0</span>.</li>
            <li>Since speed cannot be negative, <span class="note-formula">x = 6 km/h</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Solving Irrational Coefficient Quadratic</span>
          <p><strong>Problem:</strong> Solve <span class="note-formula">3x<sup>2</sup> - 2&radic;6 x + 2 = 0</span> by factorisation.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Notice <span class="note-formula">(&radic;3 x)<sup>2</sup> - 2(&radic;3 x)(&radic;2) + (&radic;2)<sup>2</sup> = 0</span>.</li>
            <li>This is a perfect square: <span class="note-formula">(&radic;3 x - &radic;2)<sup>2</sup> = 0</span>.</li>
            <li>Thus the repeated roots are <span class="note-formula">x = &radic;2 / &radic;3 = &radic;(2/3), &radic;(2/3)</span>.</li>
          </ul>
        </div>

        <h2>5. Common Mistakes to Avoid</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Guard Against a = 0 &amp; Negative Time/Length</span>
          <ul>
            <li>When solving for a parameter like <span class="note-formula">k</span> in <span class="note-formula">kx<sup>2</sup> + ... = 0</span>, always check whether <span class="note-formula">k = 0</span> makes the equation non-quadratic and reject it!</li>
            <li>In word problems (age, speed, dimensions), explicitly write why the negative root is rejected.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the discriminant of the quadratic equation 2x^2 - 4x + 3 = 0, and what does it indicate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "D = -8; no real roots" },
            { id: "b", text: "D = 8; two distinct real roots" },
            { id: "c", text: "D = 0; two equal real roots" },
            { id: "d", text: "D = 40; two distinct real roots" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "D = b^2 - 4ac = (-4)^2 - 4(2)(3) = 16 - 24 = -8 < 0, so the equation has no real roots.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If the roots of px^2 - 2(p + 1)x + p = 0 are real and equal (p != 0), find p.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1/2" },
            { id: "b", text: "-1/2" },
            { id: "c", text: "-1" },
            { id: "d", text: "2" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "D = 4(p + 1)^2 - 4(p)(p) = 0 => 4(p^2 + 2p + 1 - p^2) = 0 => 2p + 1 = 0 => p = -1/2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following equations are quadratic equations?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(x - 2)^2 + 1 = 2x - 3" },
            { id: "b", text: "x(x + 1) + 8 = (x + 2)(x - 2)" },
            { id: "c", text: "(x + 2)^3 = x^3 - 4" },
            { id: "d", text: "x(2x + 3) = x^2 + 1" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a) simplifies to x^2 - 6x + 8 = 0 (quadratic); (b) cancels x^2 leaving x + 12 = 0 (linear); (c) cancels x^3 leaving 6x^2 + 12x + 12 = 0 (quadratic); (d) gives x^2 + 3x - 1 = 0 (quadratic).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: If the coefficient of x^2 and the constant term of a quadratic equation have opposite signs, then the equation always has real and distinct roots.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "If a and c have opposite signs, ac < 0, so -4ac > 0. Since b^2 >= 0, D = b^2 - 4ac > 0 strictly, guaranteeing two real and distinct roots.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Arithmetic Progressions",
      description:
        "General term (nth term), term from the end, sum of first n terms, and real-life sequence applications.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Core Definition</h2>
        <p>An <strong>Arithmetic Progression (AP)</strong> is a list of numbers in which each term is obtained by adding a fixed number <span class="note-formula">d</span> (the <strong>common difference</strong>) to the preceding term, except the first term <span class="note-formula">a</span>.</p>
        <p>General form of an AP: <span class="note-formula">a, a + d, a + 2d, a + 3d, ...</span> where <span class="note-formula">d = a<sub>k+1</sub> - a<sub>k</sub></span> can be positive, negative, or zero.</p>

        <h2>2. Master Formula Table</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Formula</th>
              <th>Notes / Usage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>nth term from beginning</strong></td>
              <td><span class="note-formula">a<sub>n</sub> = a + (n - 1)d</span></td>
              <td>To find term position or value</td>
            </tr>
            <tr>
              <td><strong>nth term from the end</strong></td>
              <td><span class="note-formula">l - (n - 1)d</span></td>
              <td>Where <span class="note-formula">l</span> is the last term</td>
            </tr>
            <tr>
              <td><strong>Sum of first n terms</strong></td>
              <td><span class="note-formula">S<sub>n</sub> = (n/2)[2a + (n - 1)d]</span></td>
              <td>Use when <span class="note-formula">a, d, n</span> are known</td>
            </tr>
            <tr>
              <td><strong>Sum using first &amp; last term</strong></td>
              <td><span class="note-formula">S<sub>n</sub> = (n/2)(a + l)</span></td>
              <td>Use when first &amp; last terms are known</td>
            </tr>
            <tr>
              <td><strong>Recovering nth term from Sum</strong></td>
              <td><span class="note-formula">a<sub>n</sub> = S<sub>n</sub> - S<sub>n-1</sub></span> (<span class="note-formula">n &ge; 2</span>)</td>
              <td>And <span class="note-formula">a<sub>1</sub> = S<sub>1</sub></span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Smart Selection of Terms in an AP</span>
          <ul>
            <li><strong>3 numbers in AP:</strong> Take <span class="note-formula">a - d, a, a + d</span> (sum cancels <span class="note-formula">d</span> immediately!).</li>
            <li><strong>4 numbers in AP:</strong> Take <span class="note-formula">a - 3d, a - d, a + d, a + 3d</span> (common difference is <span class="note-formula">2d</span>).</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Multiples Between Two Bounds</span>
          <p><strong>Problem:</strong> How many three-digit numbers are divisible by 7?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Smallest 3-digit multiple of 7: <span class="note-formula">105</span> (<span class="note-formula">7 &times; 15</span>); largest: <span class="note-formula">994</span> (<span class="note-formula">7 &times; 142</span>).</li>
            <li>AP: <span class="note-formula">105, 112, 119, ..., 994</span> with <span class="note-formula">a = 105, d = 7, a<sub>n</sub> = 994</span>.</li>
            <li><span class="note-formula">105 + (n - 1)7 = 994 &rArr; (n - 1)7 = 889 &rArr; n - 1 = 127 &rArr; n = 128</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Finding AP from S_n Formula</span>
          <p><strong>Problem:</strong> If the sum of the first <span class="note-formula">n</span> terms of an AP is <span class="note-formula">S<sub>n</sub> = 4n - n<sup>2</sup></span>, find the first term, common difference, and 10th term.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">a<sub>1</sub> = S<sub>1</sub> = 4(1) - 1<sup>2</sup> = 3</span>.</li>
            <li><span class="note-formula">S<sub>2</sub> = 4(2) - 2<sup>2</sup> = 4 &rArr; a<sub>2</sub> = S<sub>2</sub> - S<sub>1</sub> = 4 - 3 = 1</span>.</li>
            <li>Common difference <span class="note-formula">d = a<sub>2</sub> - a<sub>1</sub> = 1 - 3 = -2</span>.</li>
            <li><span class="note-formula">a<sub>10</sub> = 3 + 9(-2) = -15</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Double Answer in S_n (Decreasing AP)</span>
          <p><strong>Problem:</strong> How many terms of the AP <span class="note-formula">24, 21, 18, ...</span> must be taken so that their sum is <span class="note-formula">78</span>?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">a = 24, d = -3, S<sub>n</sub> = 78</span>.</li>
            <li><span class="note-formula">(n/2)[48 + (n - 1)(-3)] = 78 &rArr; n(51 - 3n) = 156 &rArr; n<sup>2</sup> - 17n + 52 = 0</span>.</li>
            <li>Factorise: <span class="note-formula">(n - 4)(n - 13) = 0 &rArr; n = 4</span> or <span class="note-formula">n = 13</span>.</li>
            <li><strong>Why both are valid:</strong> Terms from 5th to 13th (<span class="note-formula">12, 9, 6, 3, 0, -3, -6, -9, -12</span>) add up to zero!</li>
          </ol>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Natural Number Check for n</span>
          <p>The term index <span class="note-formula">n</span> must always be a <strong>positive integer</strong> (<span class="note-formula">1, 2, 3, ...</span>). If solving <span class="note-formula">a<sub>n</sub> = k</span> yields a fraction or negative value for <span class="note-formula">n</span>, then <span class="note-formula">k</span> is <strong>not</strong> a term of the AP.</p>
        </div>
      `,
      questions: [
        {
          text: "Which term of the AP 21, 18, 15, ... is -81?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "33rd term" },
            { id: "b", text: "34th term" },
            { id: "c", text: "35th term" },
            { id: "d", text: "36th term" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "a = 21, d = -3. 21 + (n - 1)(-3) = -81 => (n - 1)(-3) = -102 => n - 1 = 34 => n = 35.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the 11th term from the last term of the AP 10, 7, 4, ..., -62.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-32" },
            { id: "b", text: "-29" },
            { id: "c", text: "-35" },
            { id: "d", text: "-20" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Using l - (n - 1)d with l = -62, d = -3, n = 11: -62 - 10(-3) = -62 + 30 = -32.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "For the AP -5, -1, 3, 7, ..., which statements are true?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Common difference d = 4" },
            { id: "b", text: "10th term is 31" },
            { id: "c", text: "Sum of first 10 terms is 130" },
            { id: "d", text: "0 is a term of this AP" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "d = -1 - (-5) = 4. a_10 = -5 + 9(4) = 31. S_10 = 5(-5 + 31) = 130. Since -5 + (n-1)4 = 0 gives n = 9/4 (not integer), 0 is not a term.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: If a, b, c are in AP, then b = (a + c)/2.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "b - a = c - b => 2b = a + c => b = (a + c)/2, which is the arithmetic mean.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Triangles",
      description:
        "Similarity of triangles, Basic Proportionality Theorem (Thales Theorem) with proof, and AAA, SSS, SAS similarity criteria.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Congruence vs. Similarity</h2>
        <p>Two figures having the <strong>same shape</strong> (not necessarily the same size) are called <strong>similar</strong>. Two triangles <span class="note-formula">&Delta;ABC</span> and <span class="note-formula">&Delta;DEF</span> are similar (<span class="note-formula">&Delta;ABC ~ &Delta;DEF</span>) if and only if:</p>
        <ol>
          <li>Their corresponding angles are equal (<span class="note-formula">&ang;A = &ang;D, &ang;B = &ang;E, &ang;C = &ang;F</span>), and</li>
          <li>Their corresponding sides are in the same ratio (<span class="note-formula">AB/DE = BC/EF = AC/DF</span>).</li>
        </ol>

        <h2>2. Basic Proportionality Theorem (Thales Theorem) — Must-Know Board Proof</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Theorem 6.1 — Basic Proportionality Theorem (BPT)</span>
          <p><strong>Statement:</strong> If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.</p>
          <p><strong>Given:</strong> In <span class="note-formula">&Delta;ABC</span>, line <span class="note-formula">DE || BC</span> intersects <span class="note-formula">AB</span> at <span class="note-formula">D</span> and <span class="note-formula">AC</span> at <span class="note-formula">E</span>.</p>
          <p><strong>To Prove:</strong> <span class="note-formula">AD / DB = AE / EC</span>.</p>
          <p><strong>Construction:</strong> Join <span class="note-formula">BE</span> and <span class="note-formula">CD</span>. Draw <span class="note-formula">DM &perp; AC</span> and <span class="note-formula">EN &perp; AB</span>.</p>
          <p><strong>Proof:</strong></p>
          <ol>
            <li><span class="note-formula">ar(&Delta;ADE) = &frac12; &times; AD &times; EN</span> and <span class="note-formula">ar(&Delta;BDE) = &frac12; &times; DB &times; EN</span> &rArr; <span class="note-formula">ar(&Delta;ADE) / ar(&Delta;BDE) = AD / DB</span> ... (1)</li>
            <li>Similarly, using base <span class="note-formula">AE</span> and <span class="note-formula">EC</span> with height <span class="note-formula">DM</span>: <span class="note-formula">ar(&Delta;ADE) / ar(&Delta;CDE) = AE / EC</span> ... (2)</li>
            <li><span class="note-formula">&Delta;BDE</span> and <span class="note-formula">&Delta;CDE</span> lie on the same base <span class="note-formula">DE</span> and between the same parallels <span class="note-formula">DE</span> and <span class="note-formula">BC</span>, so <span class="note-formula">ar(&Delta;BDE) = ar(&Delta;CDE)</span> ... (3)</li>
            <li>From (1), (2), and (3): <span class="note-formula">AD / DB = AE / EC</span>. Hence Proved.</li>
          </ol>
        </div>

        <p><strong>Theorem 6.2 (Converse of BPT):</strong> If a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side.</p>

        <h2>3. Similarity Criteria for Triangles</h2>
        <table>
          <thead>
            <tr>
              <th>Criterion</th>
              <th>Condition Required</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>AAA (or AA)</strong></td>
              <td>Two (hence three) pairs of corresponding angles equal</td>
              <td><span class="note-formula">&Delta;ABC ~ &Delta;DEF</span></td>
            </tr>
            <tr>
              <td><strong>SSS</strong></td>
              <td><span class="note-formula">AB/DE = BC/EF = AC/DF</span></td>
              <td>Corresponding angles equal &rArr; Similar</td>
            </tr>
            <tr>
              <td><strong>SAS</strong></td>
              <td>One angle equal (<span class="note-formula">&ang;A = &ang;D</span>) and sides including them proportional (<span class="note-formula">AB/DE = AC/DF</span>)</td>
              <td>Triangles are similar</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Applying BPT</span>
          <p><strong>Problem:</strong> In <span class="note-formula">&Delta;ABC</span>, <span class="note-formula">DE || BC</span>. If <span class="note-formula">AD = x</span>, <span class="note-formula">DB = x - 2</span>, <span class="note-formula">AE = x + 2</span>, and <span class="note-formula">EC = x - 1</span>, find <span class="note-formula">x</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>By BPT: <span class="note-formula">AD/DB = AE/EC &rArr; x/(x - 2) = (x + 2)/(x - 1)</span>.</li>
            <li>Cross-multiply: <span class="note-formula">x(x - 1) = (x + 2)(x - 2) &rArr; x<sup>2</sup> - x = x<sup>2</sup> - 4 &rArr; x = 4</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Shadow Height Problem (AA Similarity)</span>
          <p><strong>Problem:</strong> A vertical pole of length 6 m casts a shadow 4 m long on the ground, and at the same time a tower casts a shadow 28 m long. Find the height of the tower.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>At the same time, sun rays make equal angles with the ground; both triangles have a <span class="note-formula">90&deg;</span> angle, so by <strong>AA similarity</strong>, the triangles are similar.</li>
            <li><span class="note-formula">Height of tower / 6 = 28 / 4 &rArr; h = 7 &times; 6 = 42 m</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Trapezium Diagonals Proof</span>
          <p><strong>Problem:</strong> Diagonals <span class="note-formula">AC</span> and <span class="note-formula">BD</span> of a trapezium <span class="note-formula">ABCD</span> with <span class="note-formula">AB || DC</span> intersect at <span class="note-formula">O</span>. Prove <span class="note-formula">OA/OC = OB/OD</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>In <span class="note-formula">&Delta;OAB</span> and <span class="note-formula">&Delta;OCD</span>: <span class="note-formula">&ang;OAB = &ang;OCD</span> and <span class="note-formula">&ang;OBA = &ang;ODC</span> (alternate interior angles since <span class="note-formula">AB || DC</span>).</li>
            <li>By AA similarity, <span class="note-formula">&Delta;OAB ~ &Delta;OCD</span>, hence <span class="note-formula">OA/OC = OB/OD</span>.</li>
          </ul>
        </div>

        <h2>5. Common Mistakes to Avoid</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Vertex Order is Sacred!</span>
          <p>Writing <span class="note-formula">&Delta;ABC ~ &Delta;FED</span> is completely different from <span class="note-formula">&Delta;ABC ~ &Delta;DEF</span>. Always match vertices by equal angles before writing side ratios.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Triangles — BPT Proof & Corollaries Quick Sheet",
          description: "Key BPT corollaries, AA/SAS/SSS checklist, and vertex-matching rules for Class 10 boards.",
          htmlContent: `
            <h2>Triangles — Rapid Revision</h2>
            <ul>
              <li><strong>BPT Corollaries (if DE || BC):</strong> <span class="note-formula">AD/DB = AE/EC</span>, <span class="note-formula">AD/AB = AE/AC = DE/BC</span>, and <span class="note-formula">DB/AB = EC/AC</span>.</li>
              <li><strong>All circles</strong> are similar; <strong>all squares</strong> are similar; <strong>all equilateral triangles</strong> are similar.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "In triangle ABC, DE || BC with AD = 1.5 cm, DB = 3 cm, and AE = 1 cm. What is the length of EC?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1.5 cm" },
            { id: "b", text: "2 cm" },
            { id: "c", text: "2.5 cm" },
            { id: "d", text: "3 cm" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "By BPT, AD/DB = AE/EC => 1.5/3 = 1/EC => 1/2 = 1/EC => EC = 2 cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If in triangles ABC and DEF, AB/DE = BC/FD, then they will be similar when:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "angle B = angle E" },
            { id: "b", text: "angle A = angle D" },
            { id: "c", text: "angle B = angle D" },
            { id: "d", text: "angle A = angle F" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "For SAS similarity, the included angle between sides AB & BC (which is angle B) must equal the included angle between sides DE & FD (which is angle D).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which pairs of geometric figures are ALWAYS similar to one another?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Any two circles" },
            { id: "b", text: "Any two squares" },
            { id: "c", text: "Any two rectangles" },
            { id: "d", text: "Any two equilateral triangles" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "All circles, squares, and equilateral triangles have fixed angles/shape regardless of size. Rectangles can have different length-to-breadth ratios, so they are not always similar.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: If two triangles are congruent, then they are necessarily similar.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Congruent triangles have equal corresponding angles and equal corresponding sides (ratio 1:1), which satisfies all requirements of similarity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Coordinate Geometry",
      description:
        "Distance formula, collinearity, classifying polygons, section formula, and midpoint formula.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Coordinate Tools</h2>
        <p>Coordinate geometry converts geometric questions about distances, midpoints, and triangle/quadrilateral types into clean algebraic calculations using ordered pairs <span class="note-formula">(x, y)</span>.</p>

        <h2>2. Essential Formulas</h2>
        <table>
          <thead>
            <tr>
              <th>Formula Name</th>
              <th>Expression</th>
              <th>Key Application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Distance Formula</strong></td>
              <td><span class="note-formula">PQ = &radic;[(x<sub>2</sub> - x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> - y<sub>1</sub>)<sup>2</sup>]</span></td>
              <td>Length of segment, triangle/quadrilateral classification</td>
            </tr>
            <tr>
              <td><strong>Distance from Origin</strong></td>
              <td><span class="note-formula">OP = &radic;(x<sup>2</sup> + y<sup>2</sup>)</span></td>
              <td>Distance of <span class="note-formula">P(x, y)</span> from <span class="note-formula">O(0, 0)</span></td>
            </tr>
            <tr>
              <td><strong>Section Formula (Internal m<sub>1</sub>:m<sub>2</sub>)</strong></td>
              <td><span class="note-formula">((m<sub>1</sub>x<sub>2</sub> + m<sub>2</sub>x<sub>1</sub>)/(m<sub>1</sub> + m<sub>2</sub>), (m<sub>1</sub>y<sub>2</sub> + m<sub>2</sub>y<sub>1</sub>)/(m<sub>1</sub> + m<sub>2</sub>))</span></td>
              <td>Dividing AB in ratio <span class="note-formula">m<sub>1</sub>:m<sub>2</sub></span></td>
            </tr>
            <tr>
              <td><strong>Midpoint Formula (1:1)</strong></td>
              <td><span class="note-formula">((x<sub>1</sub> + x<sub>2</sub>)/2, (y<sub>1</sub> + y<sub>2</sub>)/2)</span></td>
              <td>Diagonals of parallelogram bisect each other</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">k:1 Ratio Trick &amp; Polygon Verification</span>
          <ul>
            <li>When asked for the <strong>ratio</strong> in which a point or axis divides segment AB, assume ratio <span class="note-formula">k : 1</span>—this introduces just one unknown <span class="note-formula">k</span>!</li>
            <li><strong>Collinearity check:</strong> Three points A, B, C are collinear if the sum of two smaller distances equals the largest (<span class="note-formula">AB + BC = AC</span>).</li>
            <li><strong>Quadrilateral check:</strong> Parallelogram = opposite sides equal; Rectangle = opposite sides + diagonals equal; Rhombus = all 4 sides equal; Square = all 4 sides + diagonals equal.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Equidistant Point on the x-axis</span>
          <p><strong>Problem:</strong> Find the point on the x-axis which is equidistant from <span class="note-formula">A(2, -5)</span> and <span class="note-formula">B(-2, 9)</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Any point on the x-axis has coordinates <span class="note-formula">P(x, 0)</span>.</li>
            <li>Given <span class="note-formula">PA = PB &rArr; PA<sup>2</sup> = PB<sup>2</sup></span>.</li>
            <li><span class="note-formula">(x - 2)<sup>2</sup> + (0 + 5)<sup>2</sup> = (x + 2)<sup>2</sup> + (0 - 9)<sup>2</sup></span>.</li>
            <li><span class="note-formula">x<sup>2</sup> - 4x + 4 + 25 = x<sup>2</sup> + 4x + 4 + 81 &rArr; -8x = 56 &rArr; x = -7</span>.</li>
            <li>Required point is <span class="note-formula">(-7, 0)</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Ratio Divided by y-axis</span>
          <p><strong>Problem:</strong> Find the ratio in which the y-axis divides the line segment joining <span class="note-formula">A(5, -6)</span> and <span class="note-formula">B(-1, -4)</span>. Also find the point of intersection.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Let the y-axis cut AB at <span class="note-formula">P(0, y)</span> in the ratio <span class="note-formula">k : 1</span>.</li>
            <li>x-coordinate of P: <span class="note-formula">(k(-1) + 1(5)) / (k + 1) = 0 &rArr; -k + 5 = 0 &rArr; k = 5</span>. Ratio is <strong>5 : 1</strong>.</li>
            <li>y-coordinate: <span class="note-formula">y = (5(-4) + 1(-6)) / (5 + 1) = -26 / 6 = -13/3</span>.</li>
            <li>Point of intersection: <span class="note-formula">(0, -13/3)</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Missing Vertex of a Parallelogram</span>
          <p><strong>Problem:</strong> If <span class="note-formula">(1, 2), (4, y), (x, 6), (3, 5)</span> are vertices of a parallelogram taken in order, find <span class="note-formula">x</span> and <span class="note-formula">y</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Diagonals of a parallelogram bisect each other, so Midpoint of AC = Midpoint of BD.</li>
            <li><span class="note-formula">((1 + x)/2, (2 + 6)/2) = ((4 + 3)/2, (y + 5)/2)</span>.</li>
            <li>Equating coordinates: <span class="note-formula">1 + x = 7 &rArr; x = 6</span>, and <span class="note-formula">8 = y + 5 &rArr; y = 3</span>.</li>
          </ul>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Cross-Multiplication in Section Formula</span>
          <p>In <span class="note-formula">(m<sub>1</sub>x<sub>2</sub> + m<sub>2</sub>x<sub>1</sub>)/(m<sub>1</sub> + m<sub>2</sub>)</span>, weight <span class="note-formula">m<sub>1</sub></span> multiplies the <em>far</em> point <span class="note-formula">x<sub>2</sub></span>, and <span class="note-formula">m<sub>2</sub></span> multiplies <span class="note-formula">x<sub>1</sub></span>. Do not multiply <span class="note-formula">m<sub>1</sub></span> with <span class="note-formula">x<sub>1</sub></span>!</p>
        </div>
      `,
      questions: [
        {
          text: "What is the distance of the point P(-6, 8) from the origin?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8 units" },
            { id: "b", text: "10 units" },
            { id: "c", text: "14 units" },
            { id: "d", text: "2*sqrt(7) units" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Distance from origin = sqrt((-6)^2 + 8^2) = sqrt(36 + 64) = sqrt(100) = 10 units.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If the midpoint of the segment joining A(a/3, 4) and B(-2, 0) is P(-1, 2), what is the value of a?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0" },
            { id: "b", text: "-4" },
            { id: "c", text: "4" },
            { id: "d", text: "6" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Midpoint x-coordinate: (a/3 + (-2))/2 = -1 => a/3 - 2 = -2 => a/3 = 0 => a = 0.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which points lie on the circle centred at O(0, 0) with radius 5 units?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(3, 4)" },
            { id: "b", text: "(-5, 0)" },
            { id: "c", text: "(4, -3)" },
            { id: "d", text: "(2, 3)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Distance squared must equal 25: 3^2+4^2=25, (-5)^2+0^2=25, 4^2+(-3)^2=25. For (2,3), 4+9=13 != 25.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The points A(-1, 0), B(3, 0), and C(0, 4) form an isosceles triangle.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "AB = 4, BC = sqrt(9 + 16) = 5, AC = sqrt(1 + 16) = sqrt(17). All three sides have different lengths, so it is scalene.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Introduction to Trigonometry",
      description:
        "Six trigonometric ratios in a right triangle, standard angle table (0° to 90°), and fundamental Pythagorean trigonometric identities.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Right Triangle Ratios</h2>
        <p>Trigonometry studies relationships between the sides and acute angles of a right-angled triangle. Relative to an acute angle <span class="note-formula">&theta;</span> (or <span class="note-formula">A</span>), we label the sides <strong>Opposite (Perpendicular P)</strong>, <strong>Adjacent (Base B)</strong>, and <strong>Hypotenuse (H)</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Six Trigonometric Ratios &amp; Reciprocals</span>
          <ul>
            <li><span class="note-formula">sin A = P / H</span> &harr; <span class="note-formula">cosec A = H / P = 1 / sin A</span></li>
            <li><span class="note-formula">cos A = B / H</span> &harr; <span class="note-formula">sec A = H / B = 1 / cos A</span></li>
            <li><span class="note-formula">tan A = P / B = sin A / cos A</span> &harr; <span class="note-formula">cot A = B / P = cos A / sin A = 1 / tan A</span></li>
          </ul>
        </div>

        <h2>2. Standard Trigonometric Values Table (0&deg; to 90&deg;)</h2>
        <table>
          <thead>
            <tr>
              <th>Ratio</th>
              <th>0&deg;</th>
              <th>30&deg;</th>
              <th>45&deg;</th>
              <th>60&deg;</th>
              <th>90&deg;</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">sin A</span></td>
              <td>0</td>
              <td>1/2</td>
              <td>1/&radic;2</td>
              <td>&radic;3/2</td>
              <td>1</td>
            </tr>
            <tr>
              <td><span class="note-formula">cos A</span></td>
              <td>1</td>
              <td>&radic;3/2</td>
              <td>1/&radic;2</td>
              <td>1/2</td>
              <td>0</td>
            </tr>
            <tr>
              <td><span class="note-formula">tan A</span></td>
              <td>0</td>
              <td>1/&radic;3</td>
              <td>1</td>
              <td>&radic;3</td>
              <td>Not defined</td>
            </tr>
            <tr>
              <td><span class="note-formula">cosec A</span></td>
              <td>Not defined</td>
              <td>2</td>
              <td>&radic;2</td>
              <td>2/&radic;3</td>
              <td>1</td>
            </tr>
            <tr>
              <td><span class="note-formula">sec A</span></td>
              <td>1</td>
              <td>2/&radic;3</td>
              <td>&radic;2</td>
              <td>2</td>
              <td>Not defined</td>
            </tr>
            <tr>
              <td><span class="note-formula">cot A</span></td>
              <td>Not defined</td>
              <td>&radic;3</td>
              <td>1</td>
              <td>1/&radic;3</td>
              <td>0</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Fundamental Trigonometric Identities</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Three Core Pythagorean Identities</span>
          <ol>
            <li><span class="note-formula">sin<sup>2</sup> A + cos<sup>2</sup> A = 1</span> &nbsp; (for <span class="note-formula">0&deg; &le; A &le; 90&deg;</span>)</li>
            <li><span class="note-formula">1 + tan<sup>2</sup> A = sec<sup>2</sup> A</span> &nbsp;&rArr;&nbsp; <span class="note-formula">(sec A - tan A)(sec A + tan A) = 1</span></li>
            <li><span class="note-formula">1 + cot<sup>2</sup> A = cosec<sup>2</sup> A</span> &nbsp;&rArr;&nbsp; <span class="note-formula">(cosec A - cot A)(cosec A + cot A) = 1</span></li>
          </ol>
        </div>

        <h2>4. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Finding Ratios via Pythagoras</span>
          <p><strong>Problem:</strong> Given <span class="note-formula">15 cot A = 8</span>, find <span class="note-formula">sin A</span> and <span class="note-formula">sec A</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">cot A = B/P = 8/15</span>. Let <span class="note-formula">B = 8k, P = 15k</span> (<span class="note-formula">k &gt; 0</span>).</li>
            <li><span class="note-formula">H = &radic;((8k)<sup>2</sup> + (15k)<sup>2</sup>) = &radic;(64k<sup>2</sup> + 225k<sup>2</sup>) = 17k</span>.</li>
            <li><span class="note-formula">sin A = P/H = 15/17</span> and <span class="note-formula">sec A = H/B = 17/8</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Angle Equation from Standard Table</span>
          <p><strong>Problem:</strong> If <span class="note-formula">sin(A - B) = 1/2</span> and <span class="note-formula">cos(A + B) = 1/2</span> with <span class="note-formula">0&deg; &lt; A + B &le; 90&deg;</span> and <span class="note-formula">A &gt; B</span>, find <span class="note-formula">A</span> and <span class="note-formula">B</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">sin(A - B) = sin 30&deg; &rArr; A - B = 30&deg;</span>.</li>
            <li><span class="note-formula">cos(A + B) = cos 60&deg; &rArr; A + B = 60&deg;</span>.</li>
            <li>Adding: <span class="note-formula">2A = 90&deg; &rArr; A = 45&deg;</span>, hence <span class="note-formula">B = 15&deg;</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Board Identity Proof</span>
          <p><strong>Problem:</strong> Prove that <span class="note-formula">(sin &theta; - 2 sin<sup>3</sup> &theta;) / (2 cos<sup>3</sup> &theta; - cos &theta;) = tan &theta;</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Factor numerator &amp; denominator: <span class="note-formula">[sin &theta;(1 - 2 sin<sup>2</sup> &theta;)] / [cos &theta;(2 cos<sup>2</sup> &theta; - 1)]</span>.</li>
            <li>Replace <span class="note-formula">1</span> in numerator with <span class="note-formula">sin<sup>2</sup> &theta; + cos<sup>2</sup> &theta;</span> (or use <span class="note-formula">cos<sup>2</sup> &theta; = 1 - sin<sup>2</sup> &theta;</span>):<br><span class="note-formula">2 cos<sup>2</sup> &theta; - 1 = 2(1 - sin<sup>2</sup> &theta;) - 1 = 1 - 2 sin<sup>2</sup> &theta;</span>.</li>
            <li>Cancel <span class="note-formula">(1 - 2 sin<sup>2</sup> &theta;)</span> to get <span class="note-formula">sin &theta; / cos &theta; = tan &theta; = RHS</span>.</li>
          </ol>
        </div>

        <h2>5. Common Mistakes to Avoid</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for Notation &amp; Bounds!</span>
          <ul>
            <li><span class="note-formula">sin A</span> is <strong>not</strong> the product of <span class="note-formula">sin</span> and <span class="note-formula">A</span>! Therefore <span class="note-formula">sin(A + B) &ne; sin A + sin B</span>.</li>
            <li>For any acute angle, <span class="note-formula">sin A &le; 1</span> and <span class="note-formula">cos A &le; 1</span>, while <span class="note-formula">sec A &ge; 1</span> and <span class="note-formula">cosec A &ge; 1</span>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Introduction to Trigonometry — Identities & Value Sheet",
          description: "Quick exam reference for 0-90 deg trigonometric values and Pythagorean identities.",
          htmlContent: `
            <h2>Trigonometry Cheat Sheet</h2>
            <ul>
              <li><span class="note-formula">sin<sup>2</sup> &theta; + cos<sup>2</sup> &theta; = 1</span></li>
              <li><span class="note-formula">sec<sup>2</sup> &theta; - tan<sup>2</sup> &theta; = 1</span></li>
              <li><span class="note-formula">cosec<sup>2</sup> &theta; - cot<sup>2</sup> &theta; = 1</span></li>
              <li><span class="note-formula">sec &theta; + tan &theta; = 1 / (sec &theta; - tan &theta;)</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Evaluate: (2 tan 30°) / (1 + tan^2 30°).",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "sin 60°" },
            { id: "b", text: "cos 60°" },
            { id: "c", text: "tan 60°" },
            { id: "d", text: "sin 30°" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "(2 × 1/sqrt(3)) / (1 + 1/3) = (2/sqrt(3)) / (4/3) = (2/sqrt(3)) × (3/4) = sqrt(3)/2 = sin 60°.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the value of 9 sec^2 A - 9 tan^2 A?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "9" },
            { id: "c", text: "8" },
            { id: "d", text: "0" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "9(sec^2 A - tan^2 A) = 9(1) = 9.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which trigonometric inequalities hold for all acute angles theta in (0°, 90°)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "0 < sin theta < 1" },
            { id: "b", text: "sec theta > 1" },
            { id: "c", text: "sin theta increases as theta increases from 0° to 90°" },
            { id: "d", text: "cos theta increases as theta increases from 0° to 90°" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "As theta goes from 0° to 90°, sin theta increases from 0 to 1, while cos theta decreases from 1 to 0. sec theta = 1/cos theta > 1.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The value of tan A is always less than 1.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! For A = 60°, tan 60° = sqrt(3) ≈ 1.732 > 1.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Some Applications of Trigonometry",
      description:
        "Line of sight, angle of elevation, angle of depression, and multi-triangle height and distance problems.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Key Terms</h2>
        <p>Trigonometry finds widespread use in surveying, navigation, astronomy, and architecture to determine unreachable heights and distances without direct measurement.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Line of Sight, Elevation &amp; Depression</span>
          <ul>
            <li><strong>Line of Sight:</strong> The straight line drawn from the observer's eye to the point on the object being viewed.</li>
            <li><strong>Angle of Elevation:</strong> The angle above the horizontal level when the object is <em>higher</em> than the observer's eye.</li>
            <li><strong>Angle of Depression:</strong> The angle below the horizontal level when looking <em>down</em> at an object; numerically equal to the corresponding angle of elevation at the ground by <strong>alternate interior angles</strong>.</li>
          </ul>
        </div>

        <h2>2. Standard Values Needed for Quick Calculation</h2>
        <table>
          <thead>
            <tr>
              <th>Angle</th>
              <th>30&deg;</th>
              <th>45&deg;</th>
              <th>60&deg;</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">tan &theta; = Height / Base</span></td>
              <td><span class="note-formula">1/&radic;3</span></td>
              <td><span class="note-formula">1</span> (Height = Base!)</td>
              <td><span class="note-formula">&radic;3</span></td>
            </tr>
            <tr>
              <td>Approximate decimal</td>
              <td colspan="3"><span class="note-formula">&radic;2 &approx; 1.414</span>, &nbsp; <span class="note-formula">&radic;3 &approx; 1.732</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Two Angles of Elevation (Moving Closer)</span>
          <p><strong>Problem:</strong> The shadow of a tower standing on level ground is 40 m longer when the Sun's altitude is <span class="note-formula">30&deg;</span> than when it is <span class="note-formula">60&deg;</span>. Find the height of the tower.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Let height of tower = <span class="note-formula">h</span>, and shadow at <span class="note-formula">60&deg;</span> = <span class="note-formula">x</span> m. Then shadow at <span class="note-formula">30&deg;</span> = <span class="note-formula">x + 40</span> m.</li>
            <li>At <span class="note-formula">60&deg;</span>: <span class="note-formula">tan 60&deg; = h/x &rArr; h = x&radic;3</span> &rArr; <span class="note-formula">x = h/&radic;3</span>.</li>
            <li>At <span class="note-formula">30&deg;</span>: <span class="note-formula">tan 30&deg; = h/(x + 40) &rArr; 1/&radic;3 = h/(x + 40) &rArr; x + 40 = h&radic;3</span>.</li>
            <li>Substitute <span class="note-formula">x = h/&radic;3</span>: <span class="note-formula">h/&radic;3 + 40 = h&radic;3 &rArr; 40 = h(3 - 1)/&radic;3 = 2h/&radic;3 &rArr; h = 20&radic;3 m</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Angles of Depression from a Cliff/Lighthouse</span>
          <p><strong>Problem:</strong> From the top of a 75 m high lighthouse, the angles of depression of two ships on the same side are <span class="note-formula">30&deg;</span> and <span class="note-formula">45&deg;</span>. Find the distance between the two ships.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Nearer ship (at <span class="note-formula">45&deg;</span>): <span class="note-formula">tan 45&deg; = 75/x &rArr; x = 75 m</span>.</li>
            <li>Farther ship (at <span class="note-formula">30&deg;</span>): <span class="note-formula">tan 30&deg; = 75/y &rArr; y = 75&radic;3 m</span>.</li>
            <li>Distance between ships = <span class="note-formula">y - x = 75(&radic;3 - 1) m</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Building &amp; Flagstaff / Tower</span>
          <p><strong>Problem:</strong> From a point on the ground, the angles of elevation of the bottom and top of a transmission tower fixed at the top of a 20 m high building are <span class="note-formula">45&deg;</span> and <span class="note-formula">60&deg;</span> respectively. Find the height of the tower.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Let horizontal distance = <span class="note-formula">x</span>, tower height = <span class="note-formula">h</span>.</li>
            <li>From bottom (<span class="note-formula">45&deg;</span>): <span class="note-formula">tan 45&deg; = 20/x &rArr; x = 20 m</span>.</li>
            <li>From top (<span class="note-formula">60&deg;</span>): <span class="note-formula">tan 60&deg; = (20 + h)/20 &rArr; 20 + h = 20&radic;3 &rArr; h = 20(&radic;3 - 1) m</span>.</li>
          </ul>
        </div>

        <h2>4. Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Always Draw a Neat Labelled Diagram!</span>
          <p>In CBSE board exams, 1 mark is reserved for the correct right-triangle diagram showing the horizontal line for angles of depression. Also remember: as an observer walks <em>towards</em> a tower, the angle of elevation <strong>increases</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "If the height of a vertical pole equals the length of its shadow on the ground, what is the angle of elevation of the Sun?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30°" },
            { id: "b", text: "45°" },
            { id: "c", text: "60°" },
            { id: "d", text: "90°" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "tan theta = height / shadow = h / h = 1 => theta = 45°.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A kite is flying at a height of 60 m above the ground. The string attached to the kite makes an angle of 60° with the ground. Assuming no slack, find the length of the string.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "40*sqrt(3) m" },
            { id: "b", text: "20*sqrt(3) m" },
            { id: "c", text: "60*sqrt(3) m" },
            { id: "d", text: "120 m" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "sin 60° = 60 / L => sqrt(3)/2 = 60 / L => L = 120 / sqrt(3) = 40*sqrt(3) m.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are correct regarding angles of elevation and depression?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Angle of depression is measured below the horizontal through the observer's eye." },
            { id: "b", text: "As a person moves closer to a tower, the angle of elevation increases." },
            { id: "c", text: "Angle of elevation from A to B equals angle of depression from B to A." },
            { id: "d", text: "Angle of elevation can exceed 90° for a standing observer." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Elevation and depression are measured from horizontal lines and are equal alternate interior angles; moving closer increases elevation, and angles stay between 0° and 90°.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: A ladder 15 m long just reaches the top of a vertical wall making 60° with the wall; then the height of the wall is 7.5 m.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Careful! The angle 60° is with the vertical WALL, so cos 60° = height / 15 => height = 15 × (1/2) = 7.5 m.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Circles",
      description:
        "Secant vs. tangent, Theorem 10.1 (tangent perpendicular to radius), Theorem 10.2 (equal tangents from an external point) with full proofs.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Line-Circle Intersections</h2>
        <p>A line and a circle in the same plane can have three possible positions:</p>
        <ul>
          <li><strong>Non-intersecting line:</strong> 0 common points.</li>
          <li><strong>Secant:</strong> Intersects the circle at <strong>two distinct points</strong>.</li>
          <li><strong>Tangent:</strong> Touches the circle at <strong>exactly one point</strong> (the <em>point of contact</em>).</li>
        </ul>

        <h2>2. Two Fundamental Theorems (Mandatory Board Proofs)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Theorem 10.1 — Tangent &perp; Radius</span>
          <p><strong>Statement:</strong> The tangent at any point of a circle is perpendicular to the radius through the point of contact.</p>
          <p><strong>Proof Outline:</strong> Let tangent <span class="note-formula">XY</span> touch circle <span class="note-formula">(O, r)</span> at <span class="note-formula">P</span>. Take any other point <span class="note-formula">Q</span> on <span class="note-formula">XY</span>. Since <span class="note-formula">Q</span> lies outside the circle, <span class="note-formula">OQ &gt; OP</span> (radius). Because <span class="note-formula">OP</span> is the shortest distance from <span class="note-formula">O</span> to line <span class="note-formula">XY</span>, <span class="note-formula">OP &perp; XY</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Theorem 10.2 — Equal Tangents from an External Point</span>
          <p><strong>Statement:</strong> The lengths of tangents drawn from an external point to a circle are equal.</p>
          <p><strong>Given:</strong> A circle with centre <span class="note-formula">O</span>, external point <span class="note-formula">P</span>, and tangents <span class="note-formula">PQ</span> and <span class="note-formula">PR</span> touching at <span class="note-formula">Q</span> and <span class="note-formula">R</span>.</p>
          <p><strong>Proof:</strong></p>
          <ol>
            <li>By Theorem 10.1, <span class="note-formula">&ang;OQP = &ang;ORP = 90&deg;</span>.</li>
            <li>In right triangles <span class="note-formula">&Delta;OQP</span> and <span class="note-formula">&Delta;ORP</span>: <span class="note-formula">OQ = OR</span> (radii), <span class="note-formula">OP = OP</span> (common hypotenuse).</li>
            <li>By <strong>RHS congruence</strong>, <span class="note-formula">&Delta;OQP &cong; &Delta;ORP</span>, hence <span class="note-formula">PQ = PR</span> and <span class="note-formula">&ang;OPQ = &ang;OPR</span>.</li>
          </ol>
        </div>

        <h2>3. Number of Tangents Summary</h2>
        <table>
          <thead>
            <tr>
              <th>Position of Point P</th>
              <th>Number of Tangents</th>
              <th>Angle Relation (External Point)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Inside the circle</td>
              <td><strong>0</strong></td>
              <td>&mdash;</td>
            </tr>
            <tr>
              <td>On the circle</td>
              <td><strong>1</strong> (unique)</td>
              <td>Perpendicular to radius</td>
            </tr>
            <tr>
              <td>Outside the circle</td>
              <td><strong>2</strong> (equal length)</td>
              <td><span class="note-formula">&ang;QPR + &ang;QOR = 180&deg;</span> (supplementary)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Right-Triangle Tangent Length</span>
          <p><strong>Problem:</strong> From a point <span class="note-formula">Q</span>, the length of the tangent to a circle is 24 cm and the distance of <span class="note-formula">Q</span> from the centre is 25 cm. Find the radius.</p>
          <p><strong>Solution:</strong> <span class="note-formula">r = &radic;(OQ<sup>2</sup> - PQ<sup>2</sup>) = &radic;(25<sup>2</sup> - 24<sup>2</sup>) = &radic;(625 - 576) = &radic;49 = 7 cm</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Quadrilateral Circumscribing a Circle</span>
          <p><strong>Problem:</strong> A quadrilateral <span class="note-formula">ABCD</span> is drawn to circumscribe a circle. Prove that <span class="note-formula">AB + CD = AD + BC</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Let the circle touch AB, BC, CD, DA at P, Q, R, S.</li>
            <li>By Theorem 10.2: <span class="note-formula">AP = AS</span>, <span class="note-formula">BP = BQ</span>, <span class="note-formula">CR = CQ</span>, <span class="note-formula">DR = DS</span>.</li>
            <li>Adding all four: <span class="note-formula">(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ) &rArr; AB + CD = AD + BC</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Concentric Circles Chord</span>
          <p><strong>Problem:</strong> Two concentric circles have radii 5 cm and 3 cm. Find the length of the chord of the larger circle which touches the smaller circle.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>The chord AB of the larger circle is tangent to the smaller circle at P, so <span class="note-formula">OP &perp; AB</span> and <span class="note-formula">P</span> bisects <span class="note-formula">AB</span>.</li>
            <li><span class="note-formula">AP = &radic;(5<sup>2</sup> - 3<sup>2</sup>) = 4 cm</span> &rArr; <span class="note-formula">AB = 2 &times; 4 = 8 cm</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If tangents PA and PB from point P to a circle with centre O are inclined to each other at 80°, what is angle POA?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "50°" },
            { id: "b", text: "60°" },
            { id: "c", text: "70°" },
            { id: "d", text: "80°" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "OP bisects angle APB, so angle OPA = 40°. Since angle OAP = 90°, angle POA = 90° - 40° = 50°.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A parallelogram circumscribing a circle must necessarily be a:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Square" },
            { id: "b", text: "Rectangle" },
            { id: "c", text: "Rhombus" },
            { id: "d", text: "Kite only" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "For a circumscribing parallelogram, AB + CD = AD + BC and AB = CD, AD = BC => 2AB = 2AD => AB = AD, making it a rhombus.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which properties hold for two tangents PQ and PR drawn from an external point P to a circle with centre O?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "PQ = PR" },
            { id: "b", text: "angle QPR + angle QOR = 180°" },
            { id: "c", text: "OP bisects angle QPR" },
            { id: "d", text: "angle OQP = 60°" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "PQ = PR by RHS congruence, OP bisects both angles, and quadrilateral OQPR makes opposite angles supplementary (90° + 90° = 180° left).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: A circle can have at most two parallel tangents.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Parallel tangents must touch at the two ends of a single diameter, so at most two tangents can be parallel to each other.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Areas Related to Circles",
      description:
        "Length of an arc, area of minor and major sectors, and area of minor and major segments of a circle.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Sector/Segment Geometry</h2>
        <p>In Class 10, we calculate curved regions inside a circle of radius <span class="note-formula">r</span> subtending a central angle <span class="note-formula">&theta;</span> (in degrees) at centre <span class="note-formula">O</span>.</p>
        <ul>
          <li><strong>Sector:</strong> Region enclosed by two radii and the corresponding arc (like a pizza slice).</li>
          <li><strong>Segment:</strong> Region enclosed by a <strong>chord</strong> and its corresponding arc.</li>
        </ul>

        <h2>2. Complete Mensuration Table</h2>
        <table>
          <thead>
            <tr>
              <th>Region</th>
              <th>Formula</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Length of arc (<span class="note-formula">l</span>)</td>
              <td><span class="note-formula">(&theta;/360&deg;) &times; 2&pi;r</span></td>
              <td>Perimeter of sector = <span class="note-formula">l + 2r</span></td>
            </tr>
            <tr>
              <td>Area of minor sector</td>
              <td><span class="note-formula">(&theta;/360&deg;) &times; &pi;r<sup>2</sup></span></td>
              <td>Also equals <span class="note-formula">&frac12; l r</span></td>
            </tr>
            <tr>
              <td>Area of major sector</td>
              <td><span class="note-formula">&pi;r<sup>2</sup> - Area(minor sector)</span></td>
              <td>Or <span class="note-formula">((360&deg; - &theta;)/360&deg;) &times; &pi;r<sup>2</sup></span></td>
            </tr>
            <tr>
              <td>Area of minor segment</td>
              <td><span class="note-formula">Area(minor sector) - Area(&Delta;OAB)</span></td>
              <td>For <span class="note-formula">&theta; = 90&deg;</span>: <span class="note-formula">Area(&Delta;) = &frac12;r<sup>2</sup></span>; for <span class="note-formula">60&deg;</span>: <span class="note-formula">(&radic;3/4)r<sup>2</sup></span>; in general <span class="note-formula">&frac12;r<sup>2</sup>sin&theta;</span></td>
            </tr>
            <tr>
              <td>Area of major segment</td>
              <td><span class="note-formula">&pi;r<sup>2</sup> - Area(minor segment)</span></td>
              <td>&mdash;</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Clock Minute Hand Sweep</span>
          <p><strong>Problem:</strong> The length of the minute hand of a clock is 14 cm. Find the area swept by the minute hand in 5 minutes.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Angle in 60 minutes = <span class="note-formula">360&deg;</span> &rArr; Angle in 5 minutes = <span class="note-formula">(360/60) &times; 5 = 30&deg;</span>.</li>
            <li>Area swept = <span class="note-formula">(30/360) &times; (22/7) &times; 14 &times; 14 = (1/12) &times; 616 = 154/3 cm<sup>2</sup></span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Minor Segment at 120&deg;</span>
          <p><strong>Problem:</strong> A chord of a circle of radius 12 cm subtends an angle of <span class="note-formula">120&deg;</span> at the centre. Find the area of the corresponding minor segment. (Use <span class="note-formula">&pi; = 3.14, &radic;3 = 1.73</span>)</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Area of sector = <span class="note-formula">(120/360) &times; 3.14 &times; 12<sup>2</sup> = 3.14 &times; 48 = 150.72 cm<sup>2</sup></span>.</li>
            <li>In <span class="note-formula">&Delta;OAB</span>, drop perpendicular <span class="note-formula">OM &perp; AB</span>: <span class="note-formula">&ang;AOM = 60&deg;</span>, <span class="note-formula">OM = 12 cos 60&deg; = 6 cm</span>, <span class="note-formula">AB = 2(12 sin 60&deg;) = 12&radic;3 cm</span>.</li>
            <li><span class="note-formula">Area(&Delta;OAB) = &frac12; &times; 12&radic;3 &times; 6 = 36 &times; 1.73 = 62.28 cm<sup>2</sup></span>.</li>
            <li>Area of minor segment = <span class="note-formula">150.72 - 62.28 = 88.44 cm<sup>2</sup></span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Horse Tied to a Corner Peg</span>
          <p><strong>Problem:</strong> A horse is tied to a peg at one corner of a square grass field of side 15 m by a 5 m long rope. Find the area of that part of the field in which the horse can graze.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>The corner angle of a square is <span class="note-formula">90&deg;</span>, so the horse grazes a quadrant (<span class="note-formula">&theta; = 90&deg;</span>) of radius 5 m.</li>
            <li>Grazing area = <span class="note-formula">(90/360) &times; 3.14 &times; 5<sup>2</sup> = &frac14; &times; 78.5 = 19.625 m<sup>2</sup></span>.</li>
          </ul>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Sector Perimeter &ne; Arc Length!</span>
          <p>Students frequently write only <span class="note-formula">(&theta;/360&deg;)2&pi;r</span> for the perimeter of a sector. Always add the <strong>two bounding radii (<span class="note-formula">+ 2r</span>)</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "What is the area of a sector of angle p° of a circle with radius R?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(p/180) × 2*pi*R" },
            { id: "b", text: "(p/180) × pi*R^2" },
            { id: "c", text: "(p/360) × 2*pi*R" },
            { id: "d", text: "(p/720) × 2*pi*R^2" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "(p/720) × 2*pi*R^2 simplifies directly to (p/360) × pi*R^2, the standard sector area formula.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If the perimeter and the area of a circle are numerically equal, then what is the radius of the circle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 units" },
            { id: "b", text: "pi units" },
            { id: "c", text: "4 units" },
            { id: "d", text: "7 units" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "2*pi*r = pi*r^2 => r = 2 units (since r > 0).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "For a circle of radius 7 cm and a central angle of 90°, which quantities are correct (use pi = 22/7)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Arc length = 11 cm" },
            { id: "b", text: "Perimeter of sector = 25 cm" },
            { id: "c", text: "Area of minor sector = 38.5 cm^2" },
            { id: "d", text: "Area of minor segment = 38.5 cm^2" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Arc = (1/4)(2)(22/7)(7) = 11 cm. Sector perimeter = 11 + 7 + 7 = 25 cm. Sector area = (1/4)(22/7)(49) = 38.5 cm^2. Segment area = 38.5 - (1/2)(49) = 14 cm^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The minute hand of a clock sweeps 6° in one minute.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In 60 minutes it completes 360°, so in 1 minute it rotates 360° / 60 = 6°.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Surface Areas and Volumes",
      description:
        "Surface area and volume of combinations of solids (cuboid, cylinder, cone, sphere, hemisphere).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Golden Rules for Combined Solids</h2>
        <p>In Class 10, real objects like capsules, tents, rockets, and trophies are formed by joining two or more basic 3D solids. Two golden rules govern every problem:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rules of Combination Solids</span>
          <ul>
            <li><strong>Surface Area Rule:</strong> Total surface area = sum of <strong>exposed (visible)</strong> surface areas only! Whenever two solids are joined face-to-face, their common hidden base disappears from the surface.</li>
            <li><strong>Volume Rule:</strong> Volumes simply <strong>add</strong> when solids are attached, and <strong>subtract</strong> when a cavity (like a cone or hemisphere) is hollowed out!</li>
          </ul>
        </div>

        <h2>2. Complete Solid Formula Reference</h2>
        <table>
          <thead>
            <tr>
              <th>Solid</th>
              <th>CSA / LSA</th>
              <th>TSA</th>
              <th>Volume</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cuboid (<span class="note-formula">l, b, h</span>)</td>
              <td><span class="note-formula">2h(l + b)</span></td>
              <td><span class="note-formula">2(lb + bh + hl)</span></td>
              <td><span class="note-formula">l &times; b &times; h</span></td>
            </tr>
            <tr>
              <td>Right Circular Cylinder (<span class="note-formula">r, h</span>)</td>
              <td><span class="note-formula">2&pi;rh</span></td>
              <td><span class="note-formula">2&pi;r(r + h)</span></td>
              <td><span class="note-formula">&pi;r<sup>2</sup>h</span></td>
            </tr>
            <tr>
              <td>Right Circular Cone (<span class="note-formula">r, h, l</span>)</td>
              <td><span class="note-formula">&pi;rl</span> (<span class="note-formula">l = &radic;(r<sup>2</sup>+h<sup>2</sup>)</span>)</td>
              <td><span class="note-formula">&pi;r(l + r)</span></td>
              <td><span class="note-formula">(1/3)&pi;r<sup>2</sup>h</span></td>
            </tr>
            <tr>
              <td>Sphere (<span class="note-formula">r</span>)</td>
              <td><span class="note-formula">4&pi;r<sup>2</sup></span></td>
              <td><span class="note-formula">4&pi;r<sup>2</sup></span></td>
              <td><span class="note-formula">(4/3)&pi;r<sup>3</sup></span></td>
            </tr>
            <tr>
              <td>Hemisphere (<span class="note-formula">r</span>)</td>
              <td><span class="note-formula">2&pi;r<sup>2</sup></span></td>
              <td><span class="note-formula">3&pi;r<sup>2</sup></span></td>
              <td><span class="note-formula">(2/3)&pi;r<sup>3</sup></span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Toy (Cone Mounted on a Hemisphere)</span>
          <p><strong>Problem:</strong> A toy is in the form of a cone of radius 3.5 cm mounted on a hemisphere of the same radius. The total height of the toy is 15.5 cm. Find the total surface area of the toy.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Radius <span class="note-formula">r = 3.5 = 7/2 cm</span>. Height of cone <span class="note-formula">h = 15.5 - 3.5 = 12 cm</span>.</li>
            <li>Slant height <span class="note-formula">l = &radic;(r<sup>2</sup> + h<sup>2</sup>) = &radic;(3.5<sup>2</sup> + 12<sup>2</sup>) = &radic;(12.25 + 144) = &radic;156.25 = 12.5 cm</span>.</li>
            <li>TSA of toy = CSA of cone + CSA of hemisphere = <span class="note-formula">&pi;rl + 2&pi;r<sup>2</sup> = &pi;r(l + 2r)</span>.</li>
            <li><span class="note-formula">= (22/7) &times; 3.5 &times; (12.5 + 7) = 11 &times; 19.5 = 214.5 cm<sup>2</sup></span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Hollowed-Out Cylinder (Cavity Adds Area!)</span>
          <p><strong>Problem:</strong> From a solid cylinder of height 2.4 cm and diameter 1.4 cm, a conical cavity of the same height and diameter is hollowed out. Find the TSA of the remaining solid.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">r = 0.7 cm, h = 2.4 cm &rArr; l = &radic;(0.7<sup>2</sup> + 2.4<sup>2</sup>) = 2.5 cm</span>.</li>
            <li>Exposed surfaces: Cylinder CSA + Cylinder bottom base + Cone inner CSA = <span class="note-formula">2&pi;rh + &pi;r<sup>2</sup> + &pi;rl = &pi;r(2h + r + l)</span>.</li>
            <li><span class="note-formula">= (22/7) &times; 0.7 &times; (4.8 + 0.7 + 2.5) = 2.2 &times; 8.0 = 17.6 cm<sup>2</sup></span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Gulab Jamun / Capsule Volume</span>
          <p><strong>Problem:</strong> A medicine capsule is in the shape of a cylinder with two hemispheres stuck to each end. Total length is 14 mm and diameter is 5 mm. Find its volume. (Use <span class="note-formula">&pi; = 22/7</span>)</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">r = 2.5 mm</span>. Cylinder height <span class="note-formula">h = 14 - 2(2.5) = 9 mm</span>.</li>
            <li>Two hemispheres form 1 full sphere: <span class="note-formula">V = &pi;r<sup>2</sup>h + (4/3)&pi;r<sup>3</sup> = &pi;r<sup>2</sup>(h + 4r/3)</span>.</li>
            <li><span class="note-formula">= (22/7) &times; 6.25 &times; (9 + 10/3) = (22/7) &times; 6.25 &times; (37/3) &approx; 242.26 mm<sup>3</sup></span>.</li>
          </ul>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Hollowed-Out Solid Trap</span>
          <p>When a cavity is carved out of a solid block, the <strong>volume decreases</strong>, but the <strong>surface area increases</strong> because the newly exposed inner surface of the cavity must be added!</p>
        </div>
      `,
      questions: [
        {
          text: "A cubical block of side 7 cm is surmounted by a hemisphere of the greatest possible diameter. What is the surface area of the solid?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "332.5 cm^2" },
            { id: "b", text: "294 cm^2" },
            { id: "c", text: "371 cm^2" },
            { id: "d", text: "255.5 cm^2" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Greatest diameter = 7 cm => r = 3.5 cm. Surface area = TSA of cube - circular base of hemisphere + CSA of hemisphere = 6(7^2) + pi*r^2 = 294 + (22/7)(3.5)(3.5) = 294 + 38.5 = 332.5 cm^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A solid is formed by placing a cone of radius r and height h onto a cylinder of the same radius and height. What is the total volume?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "pi*r^2*h" },
            { id: "b", text: "(2/3)*pi*r^2*h" },
            { id: "c", text: "(4/3)*pi*r^2*h" },
            { id: "d", text: "2*pi*r^2*h" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Volume = Volume(cylinder) + Volume(cone) = pi*r^2*h + (1/3)*pi*r^2*h = (4/3)*pi*r^2*h.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are true when a hemispherical depression is cut out from one face of a cubical wooden block (diameter = edge a)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Volume decreases by (2/3)*pi*(a/2)^3." },
            { id: "b", text: "Total surface area is 6a^2 + pi*(a/2)^2." },
            { id: "c", text: "Total surface area is 6a^2 - pi*(a/2)^2." },
            { id: "d", text: "The exposed curved area inside adds 2*pi*(a/2)^2 while removing pi*(a/2)^2 from the top face." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Removing a hemisphere subtracts (2/3)pi*r^3 from volume, removes pi*r^2 from the top square, and adds 2*pi*r^2 inner curved area, giving net +pi*r^2 to TSA.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Two cones with the same base radius 8 cm and height 15 cm joined base-to-base have a total surface area of 272*pi cm^2.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation: "l = sqrt(8^2 + 15^2) = 17 cm. Total surface area = 2 * (pi * 8 * 17) = 272*pi cm^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Statistics",
      description:
        "Mean of grouped data (Direct, Assumed Mean, Step-Deviation), Mode, Median, and the Empirical Relationship.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Measures of Central Tendency</h2>
        <p>In Class 10 Statistics, we compute <strong>Mean</strong>, <strong>Mode</strong>, and <strong>Median</strong> for continuous grouped frequency distributions.</p>
        <p>First compute the <strong>class mark</strong> for each class interval: <span class="note-formula">x<sub>i</sub> = (Upper class limit + Lower class limit) / 2</span>.</p>

        <h2>2. Complete Formula Reference</h2>
        <table>
          <thead>
            <tr>
              <th>Measure</th>
              <th>Formula</th>
              <th>Variable Key</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Mean (Direct)</strong></td>
              <td><span class="note-formula">x&#772; = &Sigma;f<sub>i</sub>x<sub>i</sub> / &Sigma;f<sub>i</sub></span></td>
              <td>Best for small values of <span class="note-formula">f<sub>i</sub></span> and <span class="note-formula">x<sub>i</sub></span></td>
            </tr>
            <tr>
              <td><strong>Mean (Assumed Mean)</strong></td>
              <td><span class="note-formula">x&#772; = a + (&Sigma;f<sub>i</sub>d<sub>i</sub> / &Sigma;f<sub>i</sub>)</span></td>
              <td><span class="note-formula">d<sub>i</sub> = x<sub>i</sub> - a</span></td>
            </tr>
            <tr>
              <td><strong>Mean (Step-Deviation)</strong></td>
              <td><span class="note-formula">x&#772; = a + h &times; (&Sigma;f<sub>i</sub>u<sub>i</sub> / &Sigma;f<sub>i</sub>)</span></td>
              <td><span class="note-formula">u<sub>i</sub> = (x<sub>i</sub> - a)/h</span></td>
            </tr>
            <tr>
              <td><strong>Mode</strong></td>
              <td><span class="note-formula">l + [(f<sub>1</sub> - f<sub>0</sub>) / (2f<sub>1</sub> - f<sub>0</sub> - f<sub>2</sub>)] &times; h</span></td>
              <td>Modal class = highest frequency <span class="note-formula">f<sub>1</sub></span>; <span class="note-formula">f<sub>0</sub></span> preceding, <span class="note-formula">f<sub>2</sub></span> succeeding</td>
            </tr>
            <tr>
              <td><strong>Median</strong></td>
              <td><span class="note-formula">l + [((n/2) - cf) / f] &times; h</span></td>
              <td>Median class: first class with <span class="note-formula">cf &ge; n/2</span>; <span class="note-formula">cf</span> = preceding cumulative freq.</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Empirical Relationship</span>
          <p><span class="note-formula">3 Median = Mode + 2 Mean</span></p>
          <p>Always remember: when class intervals are <strong>inclusive</strong> (e.g., 10&ndash;19, 20&ndash;29), convert them to <strong>continuous</strong> intervals (9.5&ndash;19.5, 19.5&ndash;29.5) before applying the Mode or Median formula!</p>
        </div>

        <h2>3. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Mode of Grouped Data</span>
          <p><strong>Problem:</strong> Classes: 0&ndash;20 (10), 20&ndash;40 (35), 40&ndash;60 (52), 60&ndash;80 (61), 80&ndash;100 (38). Find the mode.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Highest frequency is 61 &rArr; Modal class is <strong>60&ndash;80</strong>, so <span class="note-formula">l = 60, h = 20, f<sub>1</sub> = 61, f<sub>0</sub> = 52, f<sub>2</sub> = 38</span>.</li>
            <li><span class="note-formula">Mode = 60 + [(61 - 52) / (122 - 52 - 38)] &times; 20 = 60 + (9/32) &times; 20 = 60 + 5.625 = 65.625</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Missing Frequencies in Median Problem</span>
          <p><strong>Problem:</strong> If the median of the distribution is 28.5 and total frequency <span class="note-formula">n = 60</span> for intervals 0&ndash;10 (5), 10&ndash;20 (<span class="note-formula">x</span>), 20&ndash;30 (20), 30&ndash;40 (15), 40&ndash;50 (<span class="note-formula">y</span>), 50&ndash;60 (5), find <span class="note-formula">x</span> and <span class="note-formula">y</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Sum of frequencies: <span class="note-formula">45 + x + y = 60 &rArr; x + y = 15</span>.</li>
            <li>Since median = 28.5 lies in <strong>20&ndash;30</strong>, <span class="note-formula">l = 20, f = 20, h = 10, n/2 = 30, cf = 5 + x</span>.</li>
            <li><span class="note-formula">28.5 = 20 + [(30 - (5 + x)) / 20] &times; 10 &rArr; 8.5 = (25 - x)/2 &rArr; 17 = 25 - x &rArr; x = 8</span>.</li>
            <li>Hence <span class="note-formula">y = 15 - 8 = 7</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Empirical Formula</span>
          <p><strong>Problem:</strong> If the mean and median of a data set are 24 and 26 respectively, find the mode.</p>
          <p><strong>Solution:</strong> <span class="note-formula">Mode = 3 Median - 2 Mean = 3(26) - 2(24) = 78 - 48 = 30</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "If the difference of Mode and Median of a data set is 24, what is the difference of Median and Mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8" },
            { id: "b", text: "12" },
            { id: "c", text: "24" },
            { id: "d", text: "36" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "3 Median = Mode + 2 Mean => Mode - Median = 2(Median - Mean). Given 24 = 2(Median - Mean), so Median - Mean = 12.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "While computing the mean of grouped data, we assume that the frequencies are:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Evenly distributed over all classes" },
            { id: "b", text: "Centred at the class marks of the classes" },
            { id: "c", text: "Centred at the upper limits of the classes" },
            { id: "d", text: "Centred at the lower limits of the classes" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Every observation in a class interval is represented by the class mark (midpoint) x_i.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are true regarding grouped data statistics?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Class mark = (Upper limit + Lower limit) / 2" },
            { id: "b", text: "For median calculation, cf is the cumulative frequency of the class preceding the median class." },
            { id: "c", text: "Discontinuous classes must be made continuous before finding mode or median." },
            { id: "d", text: "Mode can never lie outside the modal class." },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "All four statements are standard NCERT principles: class mark is midpoint, cf is preceding class's cumulative frequency, continuous limits are essential, and mode lies inside the modal class.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: For the classes 10-15, 15-20, 20-25, the class size h is 5.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Class size h = Upper limit - Lower limit = 15 - 10 = 5.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Probability",
      description:
        "Theoretical probability, complementary events, coins, dice, deck of 52 playing cards, and sure/impossible events.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Theoretical Probability</h2>
        <p>Theoretical (classical) probability measures the likelihood of an event <span class="note-formula">E</span> assuming all elementary outcomes are <strong>equally likely</strong>:</p>
        <p><span class="note-formula">P(E) = Number of outcomes favourable to E / Total number of all possible outcomes</span></p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Axioms of Probability</span>
          <ul>
            <li><strong>Bounds:</strong> <span class="note-formula">0 &le; P(E) &le; 1</span>. Probability can <strong>never</strong> be negative or greater than 1.</li>
            <li><strong>Impossible Event:</strong> <span class="note-formula">P(impossible) = 0</span> (e.g., rolling a 7 on a standard die).</li>
            <li><strong>Sure (Certain) Event:</strong> <span class="note-formula">P(sure) = 1</span> (e.g., rolling &le; 6 on a standard die).</li>
            <li><strong>Complementary Events:</strong> <span class="note-formula">P(E) + P(not E) = 1</span> &rArr; <span class="note-formula">P(E&#772;) = 1 - P(E)</span>.</li>
            <li>Sum of probabilities of all elementary events of an experiment equals <strong>1</strong>.</li>
          </ul>
        </div>

        <h2>2. Standard Sample Space Reference (Coins, Dice &amp; 52 Cards)</h2>
        <table>
          <thead>
            <tr>
              <th>Experiment</th>
              <th>Total Outcomes</th>
              <th>Important Breakdown</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2 Coins tossed</td>
              <td>4</td>
              <td>{HH, HT, TH, TT}</td>
            </tr>
            <tr>
              <td>3 Coins tossed</td>
              <td>8</td>
              <td>{HHH, HHT, HTH, THH, HTT, THT, TTH, TTT}</td>
            </tr>
            <tr>
              <td>2 Dice thrown</td>
              <td>36</td>
              <td>6 doublets: (1,1), (2,2), ..., (6,6); sums range from 2 to 12</td>
            </tr>
            <tr>
              <td>52 Playing Cards</td>
              <td>52</td>
              <td>26 Red (13 Hearts, 13 Diamonds) + 26 Black (13 Spades, 13 Clubs)<br>12 Face cards (4 Kings, 4 Queens, 4 Jacks); 4 Aces (not face cards!)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Two Dice Sum &amp; Product</span>
          <p><strong>Problem:</strong> Two dice are thrown simultaneously. Find the probability of getting (i) a doublet, and (ii) a sum greater than 9.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Total outcomes = <span class="note-formula">36</span>.</li>
            <li>(i) Doublets: {(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)} &rarr; 6 outcomes. <span class="note-formula">P = 6/36 = 1/6</span>.</li>
            <li>(ii) Sum &gt; 9 (i.e. 10, 11, or 12): {(4,6),(5,5),(6,4),(5,6),(6,5),(6,6)} &rarr; 6 outcomes. <span class="note-formula">P = 6/36 = 1/6</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Playing Cards</span>
          <p><strong>Problem:</strong> One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting (i) a red face card, and (ii) neither an ace nor a king.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>(i) Red face cards = King, Queen, Jack of Hearts &amp; Diamonds = 6 cards. <span class="note-formula">P = 6/52 = 3/26</span>.</li>
            <li>(ii) Aces (4) + Kings (4) = 8 cards, so favourable = <span class="note-formula">52 - 8 = 44</span> cards. <span class="note-formula">P = 44/52 = 11/13</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Non-Leap Year 53 Sundays (Classic Trap!)</span>
          <p><strong>Problem:</strong> What is the probability that a randomly selected non-leap year has 53 Sundays?</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>A non-leap year has 365 days = <span class="note-formula">52 weeks + 1 extra day</span>.</li>
            <li>That 1 extra day can be any of the 7 days of the week (Mon, Tue, Wed, Thu, Fri, Sat, Sun).</li>
            <li>Hence <span class="note-formula">P(53 Sundays) = 1/7</span> (for a leap year with 2 extra days, it is <span class="note-formula">2/7</span>).</li>
          </ul>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Aces Are NOT Face Cards!</span>
          <p>There are only <strong>12 face cards</strong> (4 Kings, 4 Queens, 4 Jacks) in a standard 52-card deck. Aces (4 cards) have no picture/face on them.</p>
        </div>
      `,
      questions: [
        {
          text: "Which of the following CANNOT be the probability of an event?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2/3" },
            { id: "b", text: "-1.5" },
            { id: "c", text: "15%" },
            { id: "d", text: "0.7" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Probability always satisfies 0 <= P(E) <= 1, so -1.5 (negative) is impossible.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A bag contains 3 red balls and 5 black balls. If a ball is drawn at random, what is the probability that it is NOT red?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3/8" },
            { id: "b", text: "5/8" },
            { id: "c", text: "3/5" },
            { id: "d", text: "1/2" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Total balls = 8. P(not red) = P(black) = 5/8 = 1 - 3/8.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When two coins are tossed simultaneously, which probabilities are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "P(at least one head) = 3/4" },
            { id: "b", text: "P(at most one tail) = 3/4" },
            { id: "c", text: "P(exactly two heads) = 1/4" },
            { id: "d", text: "P(no head) = 1/2" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Sample space {HH, HT, TH, TT}: at least 1 H = {HH, HT, TH} (3/4); at most 1 T = {HH, HT, TH} (3/4); 2 H = {HH} (1/4); no head = {TT} (1/4).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The probability of drawing a black queen from a standard deck of 52 cards is 1/26.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "There are 2 black queens (Queen of Spades and Queen of Clubs), so P = 2/52 = 1/26.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
