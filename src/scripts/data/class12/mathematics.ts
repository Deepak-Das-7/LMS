import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS12_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "NCERT Class 12 Mathematics (Part I & II, 2026–27) — Complete calculus, matrices & determinants, vectors & 3D geometry, linear programming, and Bayes' theorem with standard tables and worked board solutions.",
  books: [
    {
      title: "Class 12 Mathematics — Complete Formula, Calculus & Vector Handbook",
      author: "EduPulse Mathematics Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering Relations & ITF domains/ranges, Matrix & Determinant identities, Differentiation & Integration tables, Differential Equations, Vector & 3D Geometry formulas, LPP, and Bayes' Theorem.",
      fileName: "class12-mathematics-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Relations, ITF, Algebra & Differential Calculus (Ch. 1 - 6)",
          lines: [
            "1. Relations & Functions: Equivalence = Reflexive + Symmetric + Transitive. Total equivalence relations / bijections n! for |A|=|B|=n.",
            "2. Inverse Trig Principal Ranges: sin^-1 [-pi/2, pi/2], cos^-1 [0, pi], tan^-1 (-pi/2, pi/2).",
            "3. Matrices & Determinants: A(adj A) = (adj A)A = |A|I_n; |adj A| = |A|^(n-1); A^-1 = (1/|A|) adj(A); (AB)^-1 = B^-1 A^-1.",
            "   Area of triangle = (1/2)|det([x1,y1,1; x2,y2,1; x3,y3,1])|.",
            "5. Derivatives: d/dx(sin^-1 x) = 1/sqrt(1-x^2); d/dx(tan^-1 x) = 1/(1+x^2); d/dx(a^x) = a^x ln a; Parametric dy/dx = (dy/dt)/(dx/dt).",
            "6. AOD: Tangents/Normals, Increasing (f'(x)>=0), Maxima/Minima (f'(c)=0 & f''(c)<0 => local max).",
          ],
        },
        {
          heading: "Part II: Integral Calculus & Differential Equations (Ch. 7 - 9)",
          lines: [
            "7. Standard Integrals: int 1/(x^2+a^2) dx = (1/a)tan^-1(x/a); int 1/sqrt(a^2-x^2) dx = sin^-1(x/a); int e^x[f(x)+f'(x)]dx = e^x f(x) + C.",
            "   King's Property: int_0^a f(x)dx = int_0^a f(a-x)dx. Even/Odd on [-a, a].",
            "8. Area under Curve: Area = int_a^b |y| dx or int_c^d |x| dy.",
            "9. Differential Equations: Variable separable, Homogeneous (y = vx), Linear dy/dx + Py = Q => IF = exp(int P dx), y*IF = int(Q*IF)dx + C.",
          ],
        },
        {
          heading: "Part II: Vectors, 3D Geometry, LPP & Probability (Ch. 10 - 13)",
          lines: [
            "10. Vectors: a.b = |a||b|cos(theta); |a x b| = |a||b|sin(theta); Projection of a on b = (a.b)/|b|.",
            "11. 3D Geometry: l^2+m^2+n^2 = 1; Line r = a + lambda*b; Skew-line shortest distance d = |(a2-a1).(b1 x b2)| / |b1 x b2|.",
            "    Parallel lines distance d = |b x (a2 - a1)| / |b|.",
            "12. LPP: Optimal value of linear Z = ax + by always occurs at a corner point of the bounded feasible region.",
            "13. Probability: P(A|B) = P(A n B)/P(B); Independent P(A n B) = P(A)P(B); Bayes: P(E_i|A) = P(E_i)P(A|E_i) / Sum P(E_j)P(A|E_j).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Mathematics — Part I Algebra & Differential Calculus Unit Test",
      description:
        "Comprehensive test covering Relations & Functions, ITF, Matrices, Determinants, Continuity/Differentiability, and Application of Derivatives.",
      durationMinutes: 50,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Relations and Functions",
        "Inverse Trigonometric Functions",
        "Matrices",
        "Determinants",
        "Continuity and Differentiability",
        "Application of Derivatives",
      ],
    },
    {
      title: "Class 12 Mathematics — Part II Integral Calculus, Vectors, 3D & Probability Unit Test",
      description:
        "Comprehensive test covering Integrals, Area, Differential Equations, Vectors, 3D Geometry, LPP, and Probability.",
      durationMinutes: 50,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Integrals",
        "Application of Integrals",
        "Differential Equations",
        "Vector Algebra",
        "Three Dimensional Geometry",
        "Linear Programming",
        "Probability",
      ],
    },
  ],
  chapters: [
    {
      title: "Relations and Functions",
      description:
        "NCERT Ch. 1 — Types of relations (reflexive, symmetric, transitive, equivalence), equivalence classes, and one-one (injective), onto (surjective), and bijective functions.",
      htmlContent: `
        <h2>1. Learning Objectives & Types of Relations</h2>
        <p>Relations and functions formalize mappings between sets. In Class 12, we test whether relations partition sets into disjoint <strong>equivalence classes</strong> and whether functions are invertible (bijective).</p>
        <ul>
          <li>Verify reflexivity, symmetry, and transitivity on finite sets and infinite number sets (<span class="note-formula">&Zopf;, &Ropf;</span>).</li>
          <li>Prove injectivity (one-one) and surjectivity (onto) algebraically and by counting mappings on finite sets.</li>
        </ul>

        <h2>2. Equivalence Relations & Bijections</h2>
        <table>
          <thead>
            <tr>
              <th>Property / Type</th>
              <th>Formal Condition (<span class="note-formula">&forall; a, b, c &isin; A</span>)</th>
              <th>Key Counting Formula (<span class="note-formula">|A| = n, |B| = m</span>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Reflexive</td>
              <td><span class="note-formula">(a, a) &isin; R</span> for EVERY <span class="note-formula">a &isin; A</span></td>
              <td>Total reflexive relations = <span class="note-formula">2^(n&sup2; - n)</span></td>
            </tr>
            <tr>
              <td>Symmetric</td>
              <td><span class="note-formula">(a, b) &isin; R &rArr; (b, a) &isin; R</span></td>
              <td>Total symmetric relations = <span class="note-formula">2^[n(n+1)/2]</span></td>
            </tr>
            <tr>
              <td>Transitive</td>
              <td><span class="note-formula">(a, b) &isin; R</span> and <span class="note-formula">(b, c) &isin; R &rArr; (a, c) &isin; R</span></td>
              <td>Equivalence = Reflexive + Symmetric + Transitive</td>
            </tr>
            <tr>
              <td>One-One (Injective)</td>
              <td><span class="note-formula">f(x&#8321;) = f(x&#8322;) &rArr; x&#8321; = x&#8322;</span></td>
              <td>Count (<span class="note-formula">m &ge; n</span>): <span class="note-formula">^m P_n</span></td>
            </tr>
            <tr>
              <td>Onto (Surjective)</td>
              <td><span class="note-formula">Range(f) = Codomain(f)</span></td>
              <td>Bijections (<span class="note-formula">m = n</span>): <span class="note-formula">n!</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Equivalence Relation on N &times; N</span>
          <p><strong>Problem:</strong> On <span class="note-formula">N &times; N</span>, relation R is defined by <span class="note-formula">(a, b) R (c, d) &hArr; ad = bc</span>. Show R is an equivalence relation.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><strong>Reflexive:</strong> <span class="note-formula">ab = ba &rArr; (a, b) R (a, b)</span>.</li>
            <li><strong>Symmetric:</strong> <span class="note-formula">ad = bc &rArr; cb = da &rArr; (c, d) R (a, b)</span>.</li>
            <li><strong>Transitive:</strong> If <span class="note-formula">ad = bc</span> and <span class="note-formula">cf = de</span>, multiplying gives <span class="note-formula">adcf = bcde &rArr; af = be</span> (since <span class="note-formula">c, d &ne; 0</span>) &rArr; <span class="note-formula">(a, b) R (e, f)</span>. Hence equivalence!</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Checking Injective & Surjective</span>
          <p><strong>Problem:</strong> Test <span class="note-formula">f: R - {3} &rarr; R - {1}</span> defined by <span class="note-formula">f(x) = (x - 2)/(x - 3)</span> for bijectivity.</p>
          <p><strong>Solution:</strong> Let <span class="note-formula">f(x&#8321;) = f(x&#8322;) &rArr; (x&#8321;-2)(x&#8322;-3) = (x&#8322;-2)(x&#8321;-3) &rArr; -3x&#8321; - 2x&#8322; = -3x&#8322; - 2x&#8321; &rArr; x&#8321; = x&#8322;</span> (One-one). For onto, set <span class="note-formula">y = (x-2)/(x-3) &rArr; x = (3y-2)/(y-1)</span>, defined for all <span class="note-formula">y &ne; 1</span> and never equal to 3 (<span class="note-formula">3y-2 = 3y-3</span> impossible). Hence <strong>bijective</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Equivalence Class</span>
          <p><strong>Problem:</strong> On <span class="note-formula">A = {0, 1, 2, ..., 12}</span>, <span class="note-formula">R = {(a, b) : |a - b| is a multiple of 4}</span>. Find equivalence class <span class="note-formula">[1]</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">[1] = {x &isin; A : |x - 1| = 4k} = {1, 5, 9}</span>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Vacuous Transitivity Trap</span>
          <p>If a relation has NO pairs <span class="note-formula">(a, b)</span> and <span class="note-formula">(b, c)</span> sharing <span class="note-formula">b</span> (e.g., <span class="note-formula">R = {(1, 2)}</span>), it is still <strong>transitive</strong> vacuously because no counterexample exists!</p>
        </div>
      `,
      questions: [
        {
          text: "Let A = {1, 2, 3}. How many equivalence relations containing (1, 2) can be defined on A?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "2" },
            { id: "c", text: "3" },
            { id: "d", text: "5" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Since (1, 2) ∈ R, symmetry requires (2, 1), and reflexivity requires (1,1), (2,2), (3,3). Either 3 stays isolated (partition {1,2}, {3}) or joins (partition {1,2,3}). Total = 2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Consider f : R → R defined by f(x) = x². Which of the following statements are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "f is not one-one because f(-2) = f(2) = 4" },
            { id: "b", text: "f is onto because every real number has a real square root" },
            { id: "c", text: "f is neither one-one nor onto" },
            { id: "d", text: "Restricting domain and codomain to [0, ∞) makes f bijective" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Negative numbers in codomain R have no pre-image, so f is not onto. On [0, ∞) → [0, ∞), f(x) = x² is strictly increasing and surjective (bijective).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a finite set A has 4 elements, how many bijective functions exist from A to A?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "16" },
            { id: "b", text: "24" },
            { id: "c", text: "256" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The number of bijections from a set of size n to itself is n! = 4! = 24.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: On a finite set A with n elements, a function f : A → A is one-one if and only if it is onto.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "By the Pigeonhole Principle, for finite sets of equal size, injectivity and surjectivity are equivalent.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Inverse Trigonometric Functions",
      description:
        "NCERT Ch. 2 — Principal value branches, domains & ranges of all six inverse trig functions, graphs, and simplification identities.",
      htmlContent: `
        <h2>1. Learning Objectives & Principal Value Branches</h2>
        <p>Trigonometric functions are periodic and not one-one over <span class="note-formula">&Ropf;</span>. Restricting their domains creates bijections with unique inverses whose outputs lie in the <strong>Principal Value Branch</strong>.</p>
        <ul>
          <li>Memorize exact domains and principal value ranges of all 6 inverse trigonometric functions.</li>
          <li>Evaluate expressions like <span class="note-formula">sin&#8315;&sup1;(sin x)</span> safely when <span class="note-formula">x</span> lies outside the principal range.</li>
          <li>Simplify composite inverse trig expressions using algebraic substitutions.</li>
        </ul>

        <h2>2. Domain & Principal Value Range Table</h2>
        <table>
          <thead>
            <tr>
              <th>Function</th>
              <th>Domain</th>
              <th>Principal Value Branch (Range)</th>
              <th>Negative Argument Rule</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">y = sin&#8315;&sup1; x</span></td>
              <td><span class="note-formula">[-1, 1]</span></td>
              <td><span class="note-formula">[-&pi;/2, &pi;/2]</span></td>
              <td><span class="note-formula">sin&#8315;&sup1;(-x) = -sin&#8315;&sup1; x</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">y = cos&#8315;&sup1; x</span></td>
              <td><span class="note-formula">[-1, 1]</span></td>
              <td><span class="note-formula">[0, &pi;]</span></td>
              <td><span class="note-formula">cos&#8315;&sup1;(-x) = &pi; - cos&#8315;&sup1; x</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">y = tan&#8315;&sup1; x</span></td>
              <td><span class="note-formula">&Ropf;</span></td>
              <td><span class="note-formula">(-&pi;/2, &pi;/2)</span></td>
              <td><span class="note-formula">tan&#8315;&sup1;(-x) = -tan&#8315;&sup1; x</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">y = cosec&#8315;&sup1; x</span></td>
              <td><span class="note-formula">&Ropf; - (-1, 1)</span></td>
              <td><span class="note-formula">[-&pi;/2, &pi;/2] - {0}</span></td>
              <td><span class="note-formula">cosec&#8315;&sup1;(-x) = -cosec&#8315;&sup1; x</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">y = sec&#8315;&sup1; x</span></td>
              <td><span class="note-formula">&Ropf; - (-1, 1)</span></td>
              <td><span class="note-formula">[0, &pi;] - {&pi;/2}</span></td>
              <td><span class="note-formula">sec&#8315;&sup1;(-x) = &pi; - sec&#8315;&sup1; x</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">y = cot&#8315;&sup1; x</span></td>
              <td><span class="note-formula">&Ropf;</span></td>
              <td><span class="note-formula">(0, &pi;)</span></td>
              <td><span class="note-formula">cot&#8315;&sup1;(-x) = &pi; - cot&#8315;&sup1; x</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Complementary Identities</span>
          <p><span class="note-formula">sin&#8315;&sup1; x + cos&#8315;&sup1; x = &pi;/2</span> (<span class="note-formula">|x| &le; 1</span>); <span class="note-formula">tan&#8315;&sup1; x + cot&#8315;&sup1; x = &pi;/2</span> (<span class="note-formula">x &isin; &Ropf;</span>); <span class="note-formula">sec&#8315;&sup1; x + cosec&#8315;&sup1; x = &pi;/2</span> (<span class="note-formula">|x| &ge; 1</span>).</p>
        </div>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Principal Value Evaluation</span>
          <p><strong>Problem:</strong> Evaluate <span class="note-formula">tan&#8315;&sup1;(1) + cos&#8315;&sup1;(-1/2) + sin&#8315;&sup1;(-1/2)</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">tan&#8315;&sup1;(1) = &pi;/4</span>; <span class="note-formula">cos&#8315;&sup1;(-1/2) = &pi; - &pi;/3 = 2&pi;/3</span>; <span class="note-formula">sin&#8315;&sup1;(-1/2) = -&pi;/6</span>. Sum = <span class="note-formula">&pi;/4 + 2&pi;/3 - &pi;/6 = 3&pi;/4</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Angle Outside Principal Branch</span>
          <p><strong>Problem:</strong> Evaluate <span class="note-formula">sin&#8315;&sup1;(sin(3&pi;/5))</span> and <span class="note-formula">cos&#8315;&sup1;(cos(7&pi;/6))</span>.</p>
          <p><strong>Solution:</strong> Since <span class="note-formula">3&pi;/5 &notin; [-&pi;/2, &pi;/2]</span>, write <span class="note-formula">sin(3&pi;/5) = sin(&pi; - 2&pi;/5) = sin(2&pi;/5)</span> &rarr; answer = <strong><span class="note-formula">2&pi;/5</span></strong>. Similarly <span class="note-formula">cos(7&pi;/6) = cos(2&pi; - 5&pi;/6) = cos(5&pi;/6)</span> &rarr; answer = <strong><span class="note-formula">5&pi;/6</span></strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Simplest Form via Substitution</span>
          <p><strong>Problem:</strong> Express <span class="note-formula">tan&#8315;&sup1;[cos x / (1 - sin x)]</span>, <span class="note-formula">-3&pi;/2 &lt; x &lt; &pi;/2</span> in simplest form.</p>
          <p><strong>Solution:</strong> <span class="note-formula">cos x = cos&sup2;(x/2) - sin&sup2;(x/2)</span> and <span class="note-formula">1 - sin x = [cos(x/2) - sin(x/2)]&sup2;</span>. Cancelling gives <span class="note-formula">[cos(x/2) + sin(x/2)] / [cos(x/2) - sin(x/2)] = tan(&pi;/4 + x/2)</span>. Hence result is <strong><span class="note-formula">&pi;/4 + x/2</span></strong>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Notation Warning</span>
          <p>Never confuse <span class="note-formula">sin&#8315;&sup1; x</span> with <span class="note-formula">(sin x)&#8315;&sup1; = 1/sin x</span>! Also check domain before cancelling <span class="note-formula">f&#8315;&sup1;(f(x)) = x</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "What is the principal value of cos⁻¹(-1/√2)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-π/4" },
            { id: "b", text: "π/4" },
            { id: "c", text: "3π/4" },
            { id: "d", text: "5π/4" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Principal range of cos⁻¹ is [0, π]. cos⁻¹(-x) = π - cos⁻¹(x) = π - π/4 = 3π/4.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Evaluate sin⁻¹(sin(2π/3)).",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2π/3" },
            { id: "b", text: "π/3" },
            { id: "c", text: "-π/3" },
            { id: "d", text: "π/6" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "2π/3 is outside [-π/2, π/2]. Since sin(2π/3) = sin(π - π/3) = sin(π/3), the value is π/3.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following domains/ranges are correctly matched?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Range of tan⁻¹ x is (-π/2, π/2)" },
            { id: "b", text: "Range of cot⁻¹ x is (0, π)" },
            { id: "c", text: "Domain of sin⁻¹ x is R" },
            { id: "d", text: "Range of sec⁻¹ x is [0, π] - {π/2}" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Domain of sin⁻¹ x is [-1, 1], not R. Options a, b, and d are exact NCERT principal value branches.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: For all x ∈ [-1, 1], sin⁻¹(x) + cos⁻¹(x) = π/2.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "If θ = sin⁻¹(x) ∈ [-π/2, π/2], then π/2 - θ ∈ [0, π] and cos(π/2 - θ) = sin θ = x, so cos⁻¹(x) = π/2 - θ.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Matrices",
      description:
        "NCERT Ch. 3 — Matrix types, matrix multiplication (non-commutativity), transpose, symmetric & skew-symmetric decomposition, and invertible matrices.",
      htmlContent: `
        <h2>1. Learning Objectives & Matrix Algebra</h2>
        <p>Matrices organize systems of linear equations, linear transformations, and data grids into compact algebraic objects. Unlike scalar numbers, matrix multiplication is generally <strong>not commutative</strong> (<span class="note-formula">AB &ne; BA</span>).</p>
        <ul>
          <li>Perform matrix addition, scalar multiplication, and conformable matrix multiplication (<span class="note-formula">A_{m&times;n} B_{n&times;p} = C_{m&times;p}</span>).</li>
          <li>Apply transpose reversal law <span class="note-formula">(AB)' = B' A'</span> and decompose any square matrix uniquely into symmetric + skew-symmetric parts.</li>
        </ul>

        <h2>2. Special Matrices & Key Theorems</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Symmetric & Skew-Symmetric Decomposition</span>
          <ul>
            <li><strong>Symmetric Matrix:</strong> <span class="note-formula">A' = A</span> (<span class="note-formula">a_{ij} = a_{ji}</span>).</li>
            <li><strong>Skew-Symmetric Matrix:</strong> <span class="note-formula">A' = -A</span> (<span class="note-formula">a_{ij} = -a_{ji}</span>). All <strong>diagonal elements MUST be zero</strong>!</li>
            <li><strong>Unique Decomposition Theorem:</strong> Any square matrix <span class="note-formula">A</span> can be written uniquely as <span class="note-formula">A = (1/2)(A + A') + (1/2)(A - A')</span>, where the first term is symmetric and the second is skew-symmetric.</li>
            <li><strong>Invertible Matrix Theorem:</strong> If <span class="note-formula">AB = BA = I</span>, then <span class="note-formula">B = A&#8315;&sup1;</span> (unique) and <span class="note-formula">(AB)&#8315;&sup1; = B&#8315;&sup1; A&#8315;&sup1;</span>.</li>
          </ul>
        </div>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Matrix Polynomial Verification</span>
          <p><strong>Problem:</strong> If <span class="note-formula">A = [[3, 1], [-1, 2]]</span>, show that <span class="note-formula">A&sup2; - 5A + 7I = O</span> and hence find <span class="note-formula">A&#8315;&sup1;</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">A&sup2; = [[8, 5], [-5, 3]]</span>. Then <span class="note-formula">A&sup2; - 5A + 7I = [[8-15+7, 5-5+0], [-5+5+0, 3-10+7]] = O</span>. Multiplying by <span class="note-formula">A&#8315;&sup1;</span>: <span class="note-formula">A - 5I + 7A&#8315;&sup1; = O &rArr; A&#8315;&sup1; = (1/7)(5I - A) = (1/7)[[2, -1], [1, 3]]</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Symmetric + Skew-Symmetric Split</span>
          <p><strong>Problem:</strong> Express <span class="note-formula">A = [[3, 5], [1, -1]]</span> as the sum of a symmetric and a skew-symmetric matrix.</p>
          <p><strong>Solution:</strong> <span class="note-formula">P = (1/2)(A + A') = [[3, 3], [3, -1]]</span> (symmetric); <span class="note-formula">Q = (1/2)(A - A') = [[0, 2], [-2, 0]]</span> (skew-symmetric). Clearly <span class="note-formula">P + Q = A</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Matrix Order & Counting</span>
          <p><strong>Problem:</strong> Find the number of all possible <span class="note-formula">3 &times; 3</span> matrices with each entry 0 or 1.</p>
          <p><strong>Solution:</strong> Total entries = <span class="note-formula">3 &times; 3 = 9</span>, each with 2 choices &rarr; <span class="note-formula">2&#8313; = 512</span> matrices.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Zero Divisors Exist in Matrices!</span>
          <p><span class="note-formula">AB = O</span> does <strong>NOT</strong> imply <span class="note-formula">A = O</span> or <span class="note-formula">B = O</span>! Two non-zero matrices can multiply to give the zero matrix.</p>
        </div>
      `,
      questions: [
        {
          text: "If A and B are symmetric matrices of the same order, then AB - BA is always a:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Symmetric matrix" },
            { id: "b", text: "Skew-symmetric matrix" },
            { id: "c", text: "Zero matrix" },
            { id: "d", text: "Identity matrix" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "(AB - BA)' = (AB)' - (BA)' = B'A' - A'B' = BA - AB = -(AB - BA), which defines a skew-symmetric matrix.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If A is a matrix of order 3 × 2 and B is a matrix of order 2 × 4, what is the order of (AB)'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 × 4" },
            { id: "b", text: "4 × 3" },
            { id: "c", text: "2 × 2" },
            { id: "d", text: "Not defined" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "AB has order 3 × 4, so its transpose (AB)' has order 4 × 3.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which properties hold for any skew-symmetric matrix A of odd order n?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "All principal diagonal elements of A are zero" },
            { id: "b", text: "A' = -A" },
            { id: "c", text: "det(A) is always zero" },
            { id: "d", text: "A² is also skew-symmetric" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(A²)' = (A')² = (-A)² = A², so A² is symmetric, not skew-symmetric. Also for odd order, |A| = |A'| = |-A| = (-1)^n |A| = -|A| ⇒ |A| = 0.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Matrix multiplication is associative, i.e., (AB)C = A(BC) whenever products are defined.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Although matrix multiplication is not commutative, it is always associative and distributive over addition.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Determinants",
      description:
        "NCERT Ch. 4 — Determinants up to order 3, area of triangle & collinearity, minors & cofactors, adjoint & inverse formulas, and solving linear systems by matrix method.",
      htmlContent: `
        <h2>1. Learning Objectives & Core Identities</h2>
        <p>Every square matrix <span class="note-formula">A</span> maps to a scalar determinant <span class="note-formula">|A|</span> that reveals area scaling, invertibility, and unique solvability of <span class="note-formula">AX = B</span>.</p>
        <ul>
          <li>Compute determinants, minors <span class="note-formula">M_{ij}</span>, and cofactors <span class="note-formula">A_{ij} = (-1)^{i+j} M_{ij}</span>.</li>
          <li>Apply scalar &amp; adjoint identities: <span class="note-formula">|kA| = k^n |A|</span> and <span class="note-formula">|adj A| = |A|^{n-1}</span>.</li>
          <li>Test consistency and solve linear systems <span class="note-formula">AX = B</span> via <span class="note-formula">X = A&#8315;&sup1;B</span>.</li>
        </ul>

        <h2>2. Essential Determinant & Adjoint Theorems</h2>
        <table>
          <thead>
            <tr>
              <th>Property / Theorem</th>
              <th>Formula (for <span class="note-formula">n &times; n</span> Matrix A)</th>
              <th>Important Remark</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Scalar Multiplication</td>
              <td><span class="note-formula">|kA| = k^n |A|</span></td>
              <td>Each of the <span class="note-formula">n</span> rows contributes a factor <span class="note-formula">k</span></td>
            </tr>
            <tr>
              <td>Fundamental Adjoint Identity</td>
              <td><span class="note-formula">A(adj A) = (adj A)A = |A| I_n</span></td>
              <td>Gives <span class="note-formula">A&#8315;&sup1; = (1/|A|) adj(A)</span> if <span class="note-formula">|A| &ne; 0</span></td>
            </tr>
            <tr>
              <td>Determinant of Adjoint &amp; Inverse</td>
              <td><span class="note-formula">|adj A| = |A|^{n-1}</span>; <span class="note-formula">|A&#8315;&sup1;| = 1/|A|</span></td>
              <td>Board MCQ favourite!</td>
            </tr>
            <tr>
              <td>Area of Triangle</td>
              <td><span class="note-formula">&Delta; = (1/2) | det([x&#8321;, y&#8321;, 1; x&#8322;, y&#8322;, 1; x&#8323;, y&#8323;, 1]) |</span></td>
              <td>Points collinear &hArr; <span class="note-formula">&Delta; = 0</span></td>
            </tr>
            <tr>
              <td>Consistency of <span class="note-formula">AX = B</span></td>
              <td><span class="note-formula">|A| &ne; 0</span>: Unique solution<br/><span class="note-formula">|A| = 0</span> &amp; <span class="note-formula">(adj A)B &ne; O</span>: Inconsistent<br/><span class="note-formula">|A| = 0</span> &amp; <span class="note-formula">(adj A)B = O</span>: Infinitely many or none</td>
              <td>Check <span class="note-formula">(adj A)B</span> carefully when <span class="note-formula">|A| = 0</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Area & Unknown Vertex</span>
          <p><strong>Problem:</strong> Find <span class="note-formula">k</span> if the area of the triangle with vertices <span class="note-formula">(k, 0), (4, 0), (0, 2)</span> is <span class="note-formula">4 sq. units</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">(1/2) |k(0-2) - 0 + 1(8-0)| = 4 &rArr; |-2k + 8| = 8</span>. Thus <span class="note-formula">-2k + 8 = &plusmn;8</span>, giving <strong><span class="note-formula">k = 0</span> or <span class="note-formula">k = 8</span></strong> (remember BOTH signs!).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Determinant Identities</span>
          <p><strong>Problem:</strong> If A is a <span class="note-formula">3 &times; 3</span> invertible matrix with <span class="note-formula">|A| = 5</span>, find <span class="note-formula">|2A|</span>, <span class="note-formula">|adj A|</span>, and <span class="note-formula">|A&#8315;&sup1;|</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">|2A| = 2&sup3; |A| = 8 &times; 5 = 40</span>. <span class="note-formula">|adj A| = |A|&sup2; = 25</span>. <span class="note-formula">|A&#8315;&sup1;| = 1/5</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Matrix Method for Linear System</span>
          <p><strong>Problem:</strong> Solve <span class="note-formula">2x + 5y = 1</span>, <span class="note-formula">3x + 2y = 7</span> using matrices.</p>
          <p><strong>Solution:</strong> <span class="note-formula">A = [[2, 5], [3, 2]]</span> &rArr; <span class="note-formula">|A| = 4 - 15 = -11 &ne; 0</span>. <span class="note-formula">adj(A) = [[2, -5], [-3, 2]]</span>. <span class="note-formula">X = A&#8315;&sup1;B = (-1/11)[[2, -5], [-3, 2]][[1], [7]] = (-1/11)[[-33], [11]] = [[3], [-1]]</span>. Thus <span class="note-formula">x = 3, y = -1</span>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Cofactor Expansion Rule</span>
          <p>The sum of products of elements of one row with cofactors of the <strong>same</strong> row equals <span class="note-formula">|A|</span>, whereas with cofactors of a <strong>different</strong> row it equals <strong>0</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "If A is a square matrix of order 3 such that |adj A| = 64, what are the possible values of |A|?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8 only" },
            { id: "b", text: "±8" },
            { id: "c", text: "±4" },
            { id: "d", text: "64" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "|adj A| = |A|^(3-1) = |A|² = 64 ⇒ |A| = ±8.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If A is a 3 × 3 matrix with |A| = 4, what is the value of |3A|?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12" },
            { id: "b", text: "36" },
            { id: "c", text: "108" },
            { id: "d", text: "81" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "|kA| = k^n |A| = 3³ × 4 = 27 × 4 = 108.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about determinants and invertible matrices are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A square matrix A is invertible iff |A| ≠ 0" },
            { id: "b", text: "|AB| = |A| |B| for square matrices of the same order" },
            { id: "c", text: "If three points are collinear, the determinant area formula gives zero" },
            { id: "d", text: "Multiplying a single row by k multiplies the determinant by k^n" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Multiplying a SINGLE row by k multiplies the determinant by k (not k^n). Options a, b, and c are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: For any square matrix A, |A'| = |A|.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The determinant of a matrix remains unchanged when its rows and columns are interchanged (transposed).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Continuity and Differentiability",
      description:
        "NCERT Ch. 5 — Limit continuity, differentiability vs continuity, chain rule, implicit & inverse trig differentiation, logarithmic differentiation, parametric forms, and second-order derivatives.",
      htmlContent: `
        <h2>1. Learning Objectives & Continuity</h2>
        <p>Differential calculus models instantaneous rates of change. A function is smooth only where its graph has no breaks (<strong>continuous</strong>) and no sharp corners or vertical tangents (<strong>differentiable</strong>).</p>
        <ul>
          <li>Test continuity at a point via <span class="note-formula">LHL = RHL = f(c)</span>.</li>
          <li>Recall: <strong>Every differentiable function is continuous</strong>, but the converse fails (e.g., <span class="note-formula">|x|</span> at <span class="note-formula">x = 0</span>).</li>
          <li>Master chain rule, implicit differentiation, logarithmic differentiation (<span class="note-formula">u^v</span>), parametric <span class="note-formula">d&sup2;y/dx&sup2;</span>, and second-order differential proofs.</li>
        </ul>

        <h2>2. Standard Derivatives Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Function <span class="note-formula">f(x)</span></th>
              <th>Derivative <span class="note-formula">f'(x)</span></th>
              <th>Function <span class="note-formula">f(x)</span></th>
              <th>Derivative <span class="note-formula">f'(x)</span></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">sin&#8315;&sup1; x</span></td>
              <td><span class="note-formula">1 / &radic;(1 - x&sup2;)</span></td>
              <td><span class="note-formula">cos&#8315;&sup1; x</span></td>
              <td><span class="note-formula">-1 / &radic;(1 - x&sup2;)</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">tan&#8315;&sup1; x</span></td>
              <td><span class="note-formula">1 / (1 + x&sup2;)</span></td>
              <td><span class="note-formula">cot&#8315;&sup1; x</span></td>
              <td><span class="note-formula">-1 / (1 + x&sup2;)</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">sec&#8315;&sup1; x</span></td>
              <td><span class="note-formula">1 / (|x|&radic;(x&sup2; - 1))</span></td>
              <td><span class="note-formula">a^x</span> / <span class="note-formula">e^x</span></td>
              <td><span class="note-formula">a^x ln a</span> / <span class="note-formula">e^x</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">ln x</span></td>
              <td><span class="note-formula">1 / x</span></td>
              <td><span class="note-formula">log_a x</span></td>
              <td><span class="note-formula">1 / (x ln a)</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Logarithmic & Parametric Differentiation Rules</span>
          <ul>
            <li><strong>Variable Power (<span class="note-formula">y = u^v + w^z</span>):</strong> NEVER take log directly across a sum! Let <span class="note-formula">y = P + Q</span>, take logs separately on <span class="note-formula">P</span> and <span class="note-formula">Q</span>, find <span class="note-formula">dP/dx</span> and <span class="note-formula">dQ/dx</span>, then add.</li>
            <li><strong>Parametric 2nd Derivative:</strong> <span class="note-formula">dy/dx = (dy/dt) / (dx/dt)</span>, and <span class="note-formula">d&sup2;y/dx&sup2; = [d/dt(dy/dx)] / (dx/dt)</span>! (Do NOT forget dividing by <span class="note-formula">dx/dt</span>!)</li>
          </ul>
        </div>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Piecewise Continuity at x = π/2</span>
          <p><strong>Problem:</strong> Find <span class="note-formula">k</span> if <span class="note-formula">f(x) = (k cos x)/(&pi; - 2x)</span> for <span class="note-formula">x &ne; &pi;/2</span> and <span class="note-formula">f(&pi;/2) = 3</span> is continuous at <span class="note-formula">x = &pi;/2</span>.</p>
          <p><strong>Solution:</strong> Let <span class="note-formula">x = &pi;/2 + h</span> (<span class="note-formula">h &rarr; 0</span>). Then <span class="note-formula">cos(&pi;/2 + h) = -sin h</span> and <span class="note-formula">&pi; - 2(&pi;/2 + h) = -2h</span>. Limit = <span class="note-formula">lim(h&rarr;0) (k sin h)/(2h) = k/2</span>. Equating to <span class="note-formula">f(&pi;/2) = 3 &rArr; k = 6</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Logarithmic Differentiation</span>
          <p><strong>Problem:</strong> Differentiate <span class="note-formula">y = x^(sin x)</span> with respect to <span class="note-formula">x</span> (<span class="note-formula">x &gt; 0</span>).</p>
          <p><strong>Solution:</strong> <span class="note-formula">ln y = sin x &middot; ln x</span>. Differentiating: <span class="note-formula">(1/y)(dy/dx) = (sin x)/x + cos x &middot; ln x &rArr; dy/dx = x^(sin x) [ (sin x)/x + cos x ln x ]</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Second-Order Derivative Identity</span>
          <p><strong>Problem:</strong> If <span class="note-formula">y = (tan&#8315;&sup1; x)&sup2;</span>, show that <span class="note-formula">(x&sup2; + 1)&sup2; y&#8322; + 2x(x&sup2; + 1) y&#8321; = 2</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">y&#8321; = 2(tan&#8315;&sup1; x)/(1 + x&sup2;) &rArr; (1 + x&sup2;)y&#8321; = 2 tan&#8315;&sup1; x</span>. Differentiating again: <span class="note-formula">(1 + x&sup2;)y&#8322; + 2x y&#8321; = 2/(1 + x&sup2;)</span>. Multiplying through by <span class="note-formula">(1 + x&sup2;)</span> yields <span class="note-formula">(x&sup2; + 1)&sup2; y&#8322; + 2x(x&sup2; + 1)y&#8321; = 2</span>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Parametric Second-Derivative Trap</span>
          <p>A classic mistake is writing <span class="note-formula">d&sup2;y/dx&sup2; = (d&sup2;y/dt&sup2;)/(d&sup2;x/dt&sup2;)</span>, which is completely wrong! Always compute <span class="note-formula">d/dt(dy/dx) &divide; (dx/dt)</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "The function f(x) = |x - 2| is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Discontinuous and non-differentiable at x = 2" },
            { id: "b", text: "Continuous everywhere, and differentiable at x = 2" },
            { id: "c", text: "Continuous at x = 2, but NOT differentiable at x = 2" },
            { id: "d", text: "Differentiable at x = 2, but discontinuous there" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "At x = 2, LHL = RHL = f(2) = 0 (continuous), whereas LHD = -1 and RHD = +1 (sharp corner, so not differentiable).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If x = a t² and y = 2 a t, what is d²y/dx² at t = 1?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 / (2a)" },
            { id: "b", text: "-1 / (2a)" },
            { id: "c", text: "0" },
            { id: "d", text: "-1 / a" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "dy/dx = (2a)/(2at) = 1/t. Then d²y/dx² = d/dt(1/t) / (dx/dt) = (-1/t²) / (2at) = -1/(2at³). At t = 1, it is -1/(2a).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements about continuity and differentiability are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Every differentiable function is necessarily continuous" },
            { id: "b", text: "Every continuous function is necessarily differentiable" },
            { id: "c", text: "Polynomial functions are continuous and differentiable on all of R" },
            { id: "d", text: "The greatest integer function [x] is discontinuous at every integer" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Continuous functions need not be differentiable (e.g., |x| at 0), so (b) is false. Options a, c, and d are true.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The derivative of e^(log x) with respect to x (for x > 0) is 1.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "For x > 0, e^(ln x) = x, whose derivative is d/dx(x) = 1.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Application of Derivatives",
      description:
        "NCERT Ch. 6 — Rate of change of quantities, increasing/decreasing functions, critical points, First & Second Derivative Tests, and absolute/applied optimization problems.",
      htmlContent: `
        <h2>1. Learning Objectives & Core Tests</h2>
        <p>Derivatives translate geometric curves and physical rates into solvable algebraic equations—finding when a function rises or falls, and optimizing areas, volumes, profits, or costs.</p>
        <ul>
          <li>Solve related-rates word problems (<span class="note-formula">dV/dt</span>, <span class="note-formula">dA/dt</span>, ladder/shadow rates).</li>
          <li>Find intervals where <span class="note-formula">f(x)</span> is strictly increasing (<span class="note-formula">f'(x) &gt; 0</span>) or decreasing (<span class="note-formula">f'(x) &lt; 0</span>).</li>
          <li>Apply First and Second Derivative Tests to local extrema and absolute maxima/minima on closed intervals <span class="note-formula">[a, b]</span>.</li>
        </ul>

        <h2>2. Derivative Tests & Optimization Rules</h2>
        <table>
          <thead>
            <tr>
              <th>Concept / Test</th>
              <th>Mathematical Criterion</th>
              <th>Conclusion</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Strictly Increasing / Decreasing</td>
              <td><span class="note-formula">f'(x) &gt; 0</span> / <span class="note-formula">f'(x) &lt; 0</span> on <span class="note-formula">(a, b)</span></td>
              <td>Sign chart of <span class="note-formula">f'(x)</span> gives intervals</td>
            </tr>
            <tr>
              <td>Critical Points</td>
              <td><span class="note-formula">f'(c) = 0</span> or <span class="note-formula">f'(c)</span> does not exist</td>
              <td>Only candidates for local/global extrema</td>
            </tr>
            <tr>
              <td>First Derivative Test</td>
              <td><span class="note-formula">f'(x)</span> changes sign <span class="note-formula">+ &rarr; -</span> / <span class="note-formula">- &rarr; +</span> across <span class="note-formula">c</span></td>
              <td><span class="note-formula">+ &rarr; -</span>: Local Max; <span class="note-formula">- &rarr; +</span>: Local Min; No change: Inflection</td>
            </tr>
            <tr>
              <td>Second Derivative Test</td>
              <td>At <span class="note-formula">f'(c) = 0</span>: check <span class="note-formula">f''(c)</span></td>
              <td><span class="note-formula">f''(c) &lt; 0</span>: Local Max; <span class="note-formula">f''(c) &gt; 0</span>: Local Min; <span class="note-formula">0</span>: Use 1st Test</td>
            </tr>
            <tr>
              <td>Absolute Extrema on <span class="note-formula">[a, b]</span></td>
              <td>Evaluate <span class="note-formula">f</span> at all critical points in <span class="note-formula">(a, b)</span> AND endpoints <span class="note-formula">a, b</span></td>
              <td>Largest value = Absolute Max; Smallest = Absolute Min</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Related Rates (Conical Sand Pile)</span>
          <p><strong>Problem:</strong> Sand pours from a pipe at <span class="note-formula">12 cm&sup3;/s</span> forming a cone whose height is always <span class="note-formula">1/6</span> of its base radius. How fast is the height increasing when <span class="note-formula">h = 4 cm</span>?</p>
          <p><strong>Solution:</strong> Given <span class="note-formula">h = r/6 &rArr; r = 6h</span>. Volume <span class="note-formula">V = (1/3)&pi; r&sup2; h = (1/3)&pi;(36h&sup2;)h = 12&pi; h&sup3;</span>. Differentiating: <span class="note-formula">dV/dt = 36&pi; h&sup2; (dh/dt)</span>. At <span class="note-formula">h = 4</span>: <span class="note-formula">12 = 36&pi;(16)(dh/dt) &rArr; dh/dt = 1 / (48&pi;) cm/s</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Intervals of Increase / Decrease</span>
          <p><strong>Problem:</strong> Find intervals where <span class="note-formula">f(x) = 2x&sup3; - 3x&sup2; - 36x + 7</span> is strictly increasing or decreasing.</p>
          <p><strong>Solution:</strong> <span class="note-formula">f'(x) = 6x&sup2; - 6x - 36 = 6(x - 3)(x + 2)</span>. Critical points: <span class="note-formula">x = -2, 3</span>. Sign chart: <span class="note-formula">f'(x) &gt; 0</span> on <span class="note-formula">(-&infin;, -2) &cup; (3, &infin;)</span> (strictly increasing) and <span class="note-formula">f'(x) &lt; 0</span> on <span class="note-formula">(-2, 3)</span> (strictly decreasing).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Board 5-Mark Optimization (Cylinder in Sphere)</span>
          <p><strong>Problem:</strong> Show that the height of a right circular cylinder of maximum volume inscribed in a sphere of radius <span class="note-formula">R</span> is <span class="note-formula">2R/&radic;3</span>.</p>
          <p><strong>Solution:</strong> By Pythagoras, <span class="note-formula">r&sup2; + (h/2)&sup2; = R&sup2; &rArr; r&sup2; = R&sup2; - h&sup2;/4</span>. Volume <span class="note-formula">V(h) = &pi;(R&sup2; - h&sup2;/4)h = &pi;(R&sup2;h - h&sup3;/4)</span>. Setting <span class="note-formula">V'(h) = &pi;(R&sup2; - 3h&sup2;/4) = 0 &rArr; h = 2R/&radic;3</span>. Check <span class="note-formula">V''(h) = -3&pi;h/2 &lt; 0</span> (maximum confirmed!).</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Always Prove Maximum/Minimum!</span>
          <p>In 5-mark NCERT optimization problems, setting <span class="note-formula">f'(x) = 0</span> alone loses marks—you MUST verify <span class="note-formula">f''(x) &lt; 0</span> (or sign change of <span class="note-formula">f'</span>) to prove it is indeed a maximum (or minimum)!</p>
        </div>
      `,
      questions: [
        {
          text: "On which interval is the function f(x) = x² - 4x + 6 strictly increasing?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(-∞, 2)" },
            { id: "b", text: "(2, ∞)" },
            { id: "c", text: "(-2, ∞)" },
            { id: "d", text: "(-∞, -2)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "f'(x) = 2x - 4 > 0 ⇒ x > 2, so f(x) is strictly increasing on (2, ∞).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The radius of a circle increases at 0.5 cm/s. At what rate is its area increasing when the radius is 7 cm? (Use π = 22/7)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11 cm²/s" },
            { id: "b", text: "22 cm²/s" },
            { id: "c", text: "44 cm²/s" },
            { id: "d", text: "7 cm²/s" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "A = πr² ⇒ dA/dt = 2πr (dr/dt) = 2 × (22/7) × 7 × 0.5 = 22 cm²/s.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "For f(x) = x³ - 3x on the closed interval [-2, 2], which statements are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Critical points are x = -1 and x = 1" },
            { id: "b", text: "Local maximum occurs at x = -1 with value 2" },
            { id: "c", text: "Local minimum occurs at x = 1 with value -2" },
            { id: "d", text: "Absolute maximum on [-2, 2] is 4" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "f'(x) = 3(x²-1) = 0 ⇒ x = ±1. f''(-1) = -6 < 0 (local max = 2), f''(1) = 6 > 0 (local min = -2). Endpoints: f(-2) = -2, f(2) = 2, so absolute max is 2, not 4.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: If f'(c) = 0 and f''(c) > 0, then x = c is a point of local maximum.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "f''(c) > 0 means the curve is concave upward, so x = c is a point of local MINIMUM.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Integrals",
      description:
        "NCERT Ch. 7 — Indefinite integration by substitution, partial fractions, integration by parts (ILATE), special standard integrals, Fundamental Theorem of Calculus, and definite integral properties (King's property).",
      htmlContent: `
        <h2>1. Learning Objectives & Integration Techniques</h2>
        <p>Integration is the inverse process of differentiation (antiderivative) and the tool for summing continuous accumulations. Board exams test fluency across substitution, partial fractions, parts, and symmetry properties of definite integrals.</p>
        <ul>
          <li>Apply standard formulas for algebraic, trigonometric, exponential, and quadratic-denominator integrals.</li>
          <li>Decompose rational functions using <strong>Partial Fractions</strong> and integrate products via <strong>ILATE Integration by Parts</strong>.</li>
          <li>Simplify definite integrals instantaneously using <strong>King's Property</strong> and <strong>even/odd symmetry</strong>.</li>
        </ul>

        <h2>2. Standard Integrals & Special Forms</h2>
        <table>
          <thead>
            <tr>
              <th>Integral</th>
              <th>Antiderivative (<span class="note-formula">+ C</span>)</th>
              <th>Integral</th>
              <th>Antiderivative (<span class="note-formula">+ C</span>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">&int; 1/(x&sup2; - a&sup2;) dx</span></td>
              <td><span class="note-formula">(1/2a) ln|(x-a)/(x+a)|</span></td>
              <td><span class="note-formula">&int; 1/(a&sup2; - x&sup2;) dx</span></td>
              <td><span class="note-formula">(1/2a) ln|(a+x)/(a-x)|</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">&int; 1/(x&sup2; + a&sup2;) dx</span></td>
              <td><span class="note-formula">(1/a) tan&#8315;&sup1;(x/a)</span></td>
              <td><span class="note-formula">&int; 1/&radic;(a&sup2; - x&sup2;) dx</span></td>
              <td><span class="note-formula">sin&#8315;&sup1;(x/a)</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">&int; 1/&radic;(x&sup2; &plusmn; a&sup2;) dx</span></td>
              <td><span class="note-formula">ln|x + &radic;(x&sup2; &plusmn; a&sup2;)|</span></td>
              <td><span class="note-formula">&int; e^x [f(x) + f'(x)] dx</span></td>
              <td><span class="note-formula">e^x f(x)</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">&int; tan x dx</span></td>
              <td><span class="note-formula">ln|sec x|</span></td>
              <td><span class="note-formula">&int; sec x dx</span></td>
              <td><span class="note-formula">ln|sec x + tan x|</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">ILATE & Definite Integral Properties</span>
          <ul>
            <li><strong>Integration by Parts:</strong> <span class="note-formula">&int; u v dx = u &int; v dx - &int; [u' &int; v dx] dx</span> (choose <span class="note-formula">u</span> in order: <strong>I</strong>nverse, <strong>L</strong>og, <strong>A</strong>lgebraic, <strong>T</strong>rig, <strong>E</strong>xp).</li>
            <li><strong>King's Property (<span class="note-formula">P&#8324;</span>):</strong> <span class="note-formula">&int;_0^a f(x) dx = &int;_0^a f(a - x) dx</span> (generalized: <span class="note-formula">&int;_a^b f(x) dx = &int;_a^b f(a + b - x) dx</span>).</li>
            <li><strong>Even / Odd (<span class="note-formula">P&#8327;</span>):</strong> On <span class="note-formula">[-a, a]</span>, <span class="note-formula">&int; f(x)dx = 0</span> if <span class="note-formula">f(-x) = -f(x)</span> (odd); <span class="note-formula">2 &int;_0^a f(x)dx</span> if <span class="note-formula">f(-x) = f(x)</span> (even).</li>
          </ul>
        </div>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — King's Property Classic</span>
          <p><strong>Problem:</strong> Evaluate <span class="note-formula">I = &int;_0^(&pi;/2) [&radic;(sin x) / (&radic;(sin x) + &radic;(cos x))] dx</span>.</p>
          <p><strong>Solution:</strong> Apply <span class="note-formula">x &rarr; &pi;/2 - x</span>: <span class="note-formula">I = &int;_0^(&pi;/2) [&radic;(cos x) / (&radic;(cos x) + &radic;(sin x))] dx</span>. Adding both expressions: <span class="note-formula">2I = &int;_0^(&pi;/2) 1 dx = &pi;/2 &rArr; I = &pi;/4</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — e^x [f(x) + f'(x)] Pattern</span>
          <p><strong>Problem:</strong> Evaluate <span class="note-formula">&int; e^x [ (x - 3)/(x - 1)&sup3; ] dx</span>.</p>
          <p><strong>Solution:</strong> Split numerator: <span class="note-formula">(x - 1 - 2)/(x - 1)&sup3; = 1/(x - 1)&sup2; - 2/(x - 1)&sup3;</span>. Notice <span class="note-formula">d/dx [1/(x - 1)&sup2;] = -2/(x - 1)&sup3;</span>! By the <span class="note-formula">e^x[f(x) + f'(x)]</span> rule, the integral is <strong><span class="note-formula">e^x / (x - 1)&sup2; + C</span></strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Partial Fractions</span>
          <p><strong>Problem:</strong> Evaluate <span class="note-formula">&int; 1 / [(x - 1)(x - 2)] dx</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">1/[(x-1)(x-2)] = 1/(x-2) - 1/(x-1)</span>. Integrating gives <span class="note-formula">ln|(x-2)/(x-1)| + C</span>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Check Limits When Substituting!</span>
          <p>In definite integration by substitution, always update the lower and upper limits to the new variable (and watch out for modulus breaks like <span class="note-formula">&int;_(-2)^2 |x| dx</span>).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Integrals — Complete Antiderivative & Property Sheet",
          description: "Quick reference for all NCERT Chapter 7 standard integrals and definite integral properties.",
          htmlContent: `
            <h2>Chapter 7 Quick Sheet</h2>
            <ul>
              <li><span class="note-formula">&int; &radic;(a&sup2; - x&sup2;) dx = (x/2)&radic;(a&sup2;-x&sup2;) + (a&sup2;/2)sin&#8315;&sup1;(x/a) + C</span></li>
              <li><span class="note-formula">&int;_(-a)^a f(x) dx = 0</span> (if f is odd); <span class="note-formula">2&int;_0^a f(x)dx</span> (if f is even)</li>
              <li><span class="note-formula">&int;_0^(2a) f(x) dx = 2&int;_0^a f(x) dx</span> if <span class="note-formula">f(2a - x) = f(x)</span>, and 0 if <span class="note-formula">f(2a - x) = -f(x)</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the value of ∫_{-π/2}^{π/2} sin⁷(x) dx?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2" },
            { id: "b", text: "1" },
            { id: "c", text: "0" },
            { id: "d", text: "π/7" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Since sin⁷(-x) = (-sin x)⁷ = -sin⁷(x), the integrand is an odd function integrated over symmetric interval [-π/2, π/2], giving 0.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Evaluate ∫ e^x (sin x + cos x) dx.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "e^x cos x + C" },
            { id: "b", text: "e^x sin x + C" },
            { id: "c", text: "e^x (sin x - cos x) + C" },
            { id: "d", text: "-e^x sin x + C" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Taking f(x) = sin x, we have f'(x) = cos x. Using ∫ e^x[f(x) + f'(x)]dx = e^x f(x) + C yields e^x sin x + C.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following definite integrals evaluate to π/4?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "∫_0^{π/2} sin x / (sin x + cos x) dx" },
            { id: "b", text: "∫_0^1 1 / (1 + x²) dx" },
            { id: "c", text: "∫_0^{π/2} cos²x / (sin²x + cos²x) dx" },
            { id: "d", text: "∫_0^1 x dx" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a) equals π/4 by King's property. (b) equals [tan⁻¹x]_0^1 = π/4. (c) equals ∫_0^{π/2} cos²x dx = π/4. (d) equals 1/2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Integration by Parts using ILATE, to integrate ∫ x ln(x) dx, we choose u = ln(x) and v = x.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "L (Logarithmic) precedes A (Algebraic) in ILATE, so u = ln(x) and dv = x dx.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Application of Integrals",
      description:
        "NCERT Ch. 8 — Area bounded by a simple curve and axes/lines (lines, circles, parabolas, ellipses) using vertical and horizontal strips.",
      htmlContent: `
        <h2>1. Learning Objectives & Strip Method</h2>
        <p>Definite integration computes exact areas bounded by curves—lines, circles, parabolas, and ellipses—by summing infinitesimal rectangular strips along the x-axis or y-axis.</p>
        <ul>
          <li>Sketch the curve accurately, locate intercepts/intersections, and shade the bounded region.</li>
          <li>Choose vertical strips (<span class="note-formula">&int; y dx</span>) or horizontal strips (<span class="note-formula">&int; x dy</span>) and exploit symmetry whenever applicable.</li>
        </ul>

        <h2>2. Standard Area Formulas & Symmetry</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Area Rules</span>
          <ul>
            <li><strong>Vertical Strip (above/below x-axis):</strong> <span class="note-formula">Area = &int;_a^b |f(x)| dx</span>.</li>
            <li><strong>Horizontal Strip (left/right of y-axis):</strong> <span class="note-formula">Area = &int;_c^d |g(y)| dy</span>.</li>
            <li><strong>Circle <span class="note-formula">x&sup2; + y&sup2; = a&sup2;</span>:</strong> Total area = <span class="note-formula">4 &int;_0^a &radic;(a&sup2; - x&sup2;) dx = &pi;a&sup2;</span>.</li>
            <li><strong>Ellipse <span class="note-formula">x&sup2;/a&sup2; + y&sup2;/b&sup2; = 1</span>:</strong> Total area = <span class="note-formula">4 (b/a) &int;_0^a &radic;(a&sup2; - x&sup2;) dx = &pi;ab</span>.</li>
          </ul>
        </div>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Area of an Ellipse</span>
          <p><strong>Problem:</strong> Find the area enclosed by the ellipse <span class="note-formula">x&sup2;/16 + y&sup2;/9 = 1</span> using integration.</p>
          <p><strong>Solution:</strong> By 4-quadrant symmetry, <span class="note-formula">Area = 4 &int;_0^4 (3/4)&radic;(16 - x&sup2;) dx = 3 [ (x/2)&radic;(16 - x&sup2;) + (16/2)sin&#8315;&sup1;(x/4) ]_0^4 = 3 [ 0 + 8(&pi;/2) ] = 12&pi; sq. units</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Parabola & Latus Rectum</span>
          <p><strong>Problem:</strong> Find the area bounded by the parabola <span class="note-formula">y&sup2; = 4ax</span> and its latus rectum <span class="note-formula">x = a</span>.</p>
          <p><strong>Solution:</strong> Symmetric about x-axis: <span class="note-formula">Area = 2 &int;_0^a 2&radic;a &radic;x dx = 4&radic;a [ (2/3) x^(3/2) ]_0^a = (8/3)a&sup2; sq. units</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Circle Sector via Line x = a/√2</span>
          <p><strong>Problem:</strong> Find the area of the smaller part of the circle <span class="note-formula">x&sup2; + y&sup2; = a&sup2;</span> cut off by the line <span class="note-formula">x = a/&radic;2</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">Area = 2 &int;_(a/&radic;2)^a &radic;(a&sup2; - x&sup2;) dx = 2 [ (x/2)&radic;(a&sup2;-x&sup2;) + (a&sup2;/2)sin&#8315;&sup1;(x/a) ]_(a/&radic;2)^a = 2 [ (a&sup2;/2)(&pi;/2) - (a&sup2;/4 + (a&sup2;/2)(&pi;/4)) ] = (a&sup2;/2)(&pi;/2 - 1)</span>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Signed Integral vs Geometric Area</span>
          <p>Area is always non-negative! If a curve crosses the x-axis (e.g., <span class="note-formula">y = sin x</span> on <span class="note-formula">[0, 2&pi;]</span>), split the integral at the zero crossing and take absolute values so positive and negative lobes do not cancel out.</p>
        </div>
      `,
      questions: [
        {
          text: "Using integration, what is the area enclosed by the ellipse x²/25 + y²/16 = 1?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10π sq. units" },
            { id: "b", text: "20π sq. units" },
            { id: "c", text: "40π sq. units" },
            { id: "d", text: "25π sq. units" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Here a = 5 and b = 4, so enclosed area = πab = π(5)(4) = 20π sq. units.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the total area bounded by the curve y = cos x, the x-axis, and lines x = 0 and x = π?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0" },
            { id: "b", text: "1" },
            { id: "c", text: "2" },
            { id: "d", text: "4" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "cos x >= 0 on [0, π/2] and <= 0 on [π/2, π]. Splitting at π/2: Area = ∫_0^{π/2} cos x dx + |∫_{π/2}^π cos x dx| = 1 + |-1| = 2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements about computing areas by integration are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Using horizontal strips gives Area = ∫_c^d |x| dy" },
            { id: "b", text: "Area enclosed by x² + y² = r² is 4 ∫_0^r √(r² - x²) dx" },
            { id: "c", text: "If f(x) < 0 on [a, b], the geometric area is negative" },
            { id: "d", text: "The area between y = |x|, x-axis, x = -2 and x = 2 is 4 sq. units" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Geometric area is always positive (|∫ f(x)dx| when f(x) < 0). Options a, b, and d are true.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The area bounded by the parabola y² = 4x and the line x = 1 is 8/3 sq. units.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Here a = 1, so Area = 2 ∫_0^1 2√x dx = (8/3)[x^(3/2)]_0^1 = 8/3 sq. units.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Differential Equations",
      description:
        "NCERT Ch. 9 — Order & degree, general vs particular solutions, variable separable method, homogeneous differential equations, and linear first-order differential equations (integrating factor).",
      htmlContent: `
        <h2>1. Learning Objectives & Order vs Degree</h2>
        <p>Differential equations describe how physical, biological, and economic quantities evolve—from radioactive decay to compound interest and circuit currents.</p>
        <ul>
          <li>Determine the <strong>order</strong> and <strong>degree</strong> of any ordinary differential equation (ODE).</li>
          <li>Solve first-order ODEs by <strong>Variable Separable</strong>, <strong>Homogeneous (<span class="note-formula">y = vx</span>)</strong>, and <strong>Linear Integrating Factor</strong> methods.</li>
        </ul>

        <h2>2. Solving Methods Reference</h2>
        <table>
          <thead>
            <tr>
              <th>Type of ODE</th>
              <th>Standard Form</th>
              <th>Solution Strategy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Variable Separable</td>
              <td><span class="note-formula">dy/dx = f(x)g(y)</span></td>
              <td>Rewrite as <span class="note-formula">dy/g(y) = f(x)dx</span> and integrate both sides</td>
            </tr>
            <tr>
              <td>Homogeneous ODE</td>
              <td><span class="note-formula">dy/dx = F(y/x)</span></td>
              <td>Put <span class="note-formula">y = vx &rArr; dy/dx = v + x(dv/dx)</span>; separates <span class="note-formula">v</span> and <span class="note-formula">x</span></td>
            </tr>
            <tr>
              <td>Linear ODE (in y)</td>
              <td><span class="note-formula">dy/dx + P(x)y = Q(x)</span></td>
              <td><span class="note-formula">IF = e^(&int; P dx)</span>; Solution: <span class="note-formula">y &middot; IF = &int; (Q &middot; IF) dx + C</span></td>
            </tr>
            <tr>
              <td>Linear ODE (in x)</td>
              <td><span class="note-formula">dx/dy + P&#8321;(y)x = Q&#8321;(y)</span></td>
              <td><span class="note-formula">IF = e^(&int; P&#8321; dy)</span>; Solution: <span class="note-formula">x &middot; IF = &int; (Q&#8321; &middot; IF) dy + C</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Order & Degree</span>
          <p><strong>Problem:</strong> Find the order and degree of <span class="note-formula">y''' + y&sup2; + e^(y') = 0</span> and <span class="note-formula">[1 + (dy/dx)&sup2;]^(3/2) = k (d&sup2;y/dx&sup2;)</span>.</p>
          <p><strong>Solution:</strong> First ODE: Highest derivative is <span class="note-formula">y'''</span> &rarr; <strong>Order = 3</strong>; because <span class="note-formula">e^(y')</span> is not a polynomial in derivatives, <strong>Degree = Not defined</strong>. Second ODE: Squaring clears fractional power: <span class="note-formula">[1 + (y')&sup2;]&sup3; = k&sup2;(y'')&sup2;</span> &rarr; <strong>Order = 2, Degree = 2</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Linear Differential Equation</span>
          <p><strong>Problem:</strong> Solve <span class="note-formula">(1 + x&sup2;) dy/dx + 2xy = 4x&sup2;</span> given <span class="note-formula">y(0) = 0</span>.</p>
          <p><strong>Solution:</strong> Divide by <span class="note-formula">(1 + x&sup2;)</span>: <span class="note-formula">dy/dx + [2x/(1 + x&sup2;)]y = 4x&sup2;/(1 + x&sup2;)</span>. Integrating factor <span class="note-formula">IF = e^(&int; 2x/(1+x&sup2;) dx) = e^(ln(1+x&sup2;)) = 1 + x&sup2;</span>. Solution: <span class="note-formula">y(1 + x&sup2;) = &int; 4x&sup2; dx = (4/3)x&sup3; + C</span>. Since <span class="note-formula">y(0) = 0 &rArr; C = 0</span>, so <span class="note-formula">y = 4x&sup3; / [3(1 + x&sup2;)]</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Homogeneous Equation</span>
          <p><strong>Problem:</strong> Solve <span class="note-formula">x dy/dx - y + x sin(y/x) = 0</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">dy/dx = y/x - sin(y/x)</span>. Put <span class="note-formula">y = vx &rArr; v + x dv/dx = v - sin v &rArr; cosec v dv = -dx/x</span>. Integrating: <span class="note-formula">ln|cosec v - cot v| = -ln|x| + C &rArr; x(cosec(y/x) - cot(y/x)) = k</span>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Arbitrary Constants Rule</span>
          <p>The number of arbitrary constants in the <strong>general solution</strong> of an <span class="note-formula">n</span>-th order differential equation is always <span class="note-formula">n</span>, whereas in a <strong>particular solution</strong> it is <strong>0</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "What are the order and degree of the differential equation d²y/dx² + sin(dy/dx) = 0?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Order 2, Degree 1" },
            { id: "b", text: "Order 1, Degree 2" },
            { id: "c", text: "Order 2, Degree not defined" },
            { id: "d", text: "Order 1, Degree not defined" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Highest derivative is d²y/dx² (order = 2). Because sin(dy/dx) cannot be written as a polynomial in derivatives, the degree is not defined.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the integrating factor (IF) of the linear differential equation dy/dx + y tan x = sec x?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "cos x" },
            { id: "b", text: "sec x" },
            { id: "c", text: "sin x" },
            { id: "d", text: "e^(tan x)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "IF = exp(∫ tan x dx) = exp(ln|sec x|) = sec x.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about differential equations are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A particular solution of a 3rd order ODE contains 0 arbitrary constants" },
            { id: "b", text: "The general solution of a 2nd order ODE contains 2 arbitrary constants" },
            { id: "c", text: "Homogeneous equations of form dy/dx = F(y/x) are solved by setting y = vx" },
            { id: "d", text: "Order of an ODE can be fractional if fractional powers appear" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Order is always a positive integer counting the highest derivative present. Options a, b, and c are true.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The equation dy/dx = (x + y)/(x - y) is a homogeneous differential equation of degree 0.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Replacing (x, y) by (λx, λy) leaves (λx + λy)/(λx - λy) = λ⁰ (x+y)/(x-y) unchanged, so it is homogeneous of degree 0.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Vector Algebra",
      description:
        "NCERT Ch. 10 — Position vectors, section formula, direction cosines, scalar (dot) product, projection, vector (cross) product, and geometric areas of triangles & parallelograms.",
      htmlContent: `
        <h2>1. Learning Objectives & Vector Operations</h2>
        <p>Vectors represent quantities with both magnitude and direction—essential for mechanics, electromagnetism, and 3D geometry.</p>
        <ul>
          <li>Compute unit vectors, collinear vectors, and section formula points.</li>
          <li>Apply <strong>dot product</strong> for angles, orthogonality (<span class="note-formula">a &middot; b = 0</span>), and vector projections.</li>
          <li>Apply <strong>cross product</strong> for perpendicular unit vectors and areas of triangles/parallelograms.</li>
        </ul>

        <h2>2. Dot Product vs Cross Product</h2>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Scalar (Dot) Product (<span class="note-formula">a &middot; b</span>)</th>
              <th>Vector (Cross) Product (<span class="note-formula">a &times; b</span>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Definition</td>
              <td><span class="note-formula">|a||b| cos&theta;</span> (scalar)</td>
              <td><span class="note-formula">|a||b| sin&theta; n&#770;</span> (vector &perp; both <span class="note-formula">a, b</span>)</td>
            </tr>
            <tr>
              <td>Commutativity</td>
              <td>Commutative: <span class="note-formula">a &middot; b = b &middot; a</span></td>
              <td>Anti-commutative: <span class="note-formula">a &times; b = -(b &times; a)</span></td>
            </tr>
            <tr>
              <td>Zero Condition (non-zero vectors)</td>
              <td>Perpendicular (<span class="note-formula">&theta; = 90&deg;</span>)</td>
              <td>Parallel / Collinear (<span class="note-formula">&theta; = 0&deg;, 180&deg;</span>)</td>
            </tr>
            <tr>
              <td>Geometric Application</td>
              <td>Projection of <span class="note-formula">a</span> on <span class="note-formula">b</span> = <span class="note-formula">(a &middot; b) / |b|</span></td>
              <td>Area of parallelogram = <span class="note-formula">|a &times; b|</span>; Area of triangle = <span class="note-formula">(1/2)|a &times; b|</span></td>
            </tr>
          </tbody>
        </table>
        <p><strong>Lagrange's Identity:</strong> <span class="note-formula">|a &times; b|&sup2; + (a &middot; b)&sup2; = |a|&sup2; |b|&sup2;</span>.</p>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Vector Orthogonal Sum</span>
          <p><strong>Problem:</strong> If <span class="note-formula">a, b, c</span> are unit vectors such that <span class="note-formula">a + b + c = 0</span>, find <span class="note-formula">a&middot;b + b&middot;c + c&middot;a</span>.</p>
          <p><strong>Solution:</strong> Square <span class="note-formula">|a + b + c|&sup2; = 0 &rArr; |a|&sup2; + |b|&sup2; + |c|&sup2; + 2(a&middot;b + b&middot;c + c&middot;a) = 0</span>. Since <span class="note-formula">|a|=|b|=|c|=1</span>, <span class="note-formula">3 + 2(&Sigma; a&middot;b) = 0 &rArr; a&middot;b + b&middot;c + c&middot;a = -3/2</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Unit Vector Perpendicular to Two Vectors</span>
          <p><strong>Problem:</strong> Find a unit vector perpendicular to both <span class="note-formula">a = i&#770; + j&#770; + k&#770;</span> and <span class="note-formula">b = i&#770; + 2j&#770; + 3k&#770;</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">a &times; b = det([i, j, k; 1, 1, 1; 1, 2, 3]) = i&#770; - 2j&#770; + k&#770;</span>. Magnitude <span class="note-formula">|a &times; b| = &radic;(1 + 4 + 1) = &radic;6</span>. Unit vector = <span class="note-formula">&plusmn;(1/&radic;6)(i&#770; - 2j&#770; + k&#770;)</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Parallelogram Area from Diagonals</span>
          <p><strong>Problem:</strong> Find the area of a parallelogram whose diagonals are <span class="note-formula">d&#8321; = 3i&#770; + j&#770; - 2k&#770;</span> and <span class="note-formula">d&#8322; = i&#770; - 3j&#770; + 4k&#770;</span>.</p>
          <p><strong>Solution:</strong> Area = <span class="note-formula">(1/2)|d&#8321; &times; d&#8322;|</span>. <span class="note-formula">d&#8321; &times; d&#8322; = -2i&#770; - 14j&#770; - 10k&#770;</span>. Area = <span class="note-formula">(1/2)&radic;(4 + 196 + 100) = (1/2)&radic;300 = 5&radic;3 sq. units</span>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Adjacent Sides vs Diagonals!</span>
          <p>If <span class="note-formula">a, b</span> are <strong>adjacent sides</strong> of a parallelogram, Area = <span class="note-formula">|a &times; b|</span>. If <span class="note-formula">d&#8321;, d&#8322;</span> are <strong>diagonals</strong>, remember the factor of <strong>1/2</strong>: Area = <span class="note-formula">(1/2)|d&#8321; &times; d&#8322;|</span>!</p>
        </div>
      `,
      questions: [
        {
          text: "What is the projection of vector a = 2î + 3ĵ + 2k̂ on vector b = î + 2ĵ + k̂?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 / √6" },
            { id: "b", text: "10 / √17" },
            { id: "c", text: "5 / √6" },
            { id: "d", text: "10 / 6" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Projection = (a·b)/|b| = (2(1) + 3(2) + 2(1)) / √(1² + 2² + 1²) = 10 / √6.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If |a| = 3, |b| = 4, and |a × b| = 6, what is the acute angle θ between vectors a and b?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30°" },
            { id: "b", text: "45°" },
            { id: "c", text: "60°" },
            { id: "d", text: "90°" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "|a × b| = |a||b| sin θ ⇒ 6 = 12 sin θ ⇒ sin θ = 1/2 ⇒ θ = 30°.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which vector identities are ALWAYS true for any 3D vectors a and b?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "|a × b|² + (a · b)² = |a|² |b|²" },
            { id: "b", text: "a × b = -(b × a)" },
            { id: "c", text: "î · (ĵ × k̂) = 1" },
            { id: "d", text: "a × b = b × a" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Cross product is anti-commutative (b × a = -a × b), so (d) is false. Lagrange's identity, anti-commutativity, and cyclic unit-vector product are all true.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: If two non-zero vectors a and b satisfy |a + b| = |a - b|, then a and b are perpendicular to each other.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Squaring both sides gives |a|² + |b|² + 2a·b = |a|² + |b|² - 2a·b ⇒ 4a·b = 0 ⇒ a ⊥ b.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Three Dimensional Geometry",
      description:
        "NCERT Ch. 11 — Direction cosines & direction ratios of a line, vector & Cartesian equations of lines in 3D space, angle between two lines, and shortest distance between skew and parallel lines.",
      htmlContent: `
        <h2>1. Learning Objectives & Direction Cosines</h2>
        <p>3D coordinate geometry generalizes lines into three-dimensional space using direction cosines and vector equations. Determining whether two 3D lines intersect, run parallel, or are <strong>skew</strong> (neither parallel nor intersecting) is a staple Class 12 board topic.</p>
        <ul>
          <li>Relate direction cosines <span class="note-formula">l, m, n</span> and direction ratios <span class="note-formula">a, b, c</span>.</li>
          <li>Convert seamlessly between <strong>Vector form</strong> (<span class="note-formula">r = a + &lambda;b</span>) and <strong>Cartesian form</strong> of a line.</li>
          <li>Calculate the angle between two lines and the <strong>shortest distance</strong> between skew and parallel lines.</li>
        </ul>

        <h2>2. Lines, Angles & Shortest Distance Formulas</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Vector Form</th>
              <th>Cartesian Form</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Direction Cosines (<span class="note-formula">l, m, n</span>)</td>
              <td><span class="note-formula">l = cos&alpha;, m = cos&beta;, n = cos&gamma;</span></td>
              <td><span class="note-formula">l&sup2; + m&sup2; + n&sup2; = 1</span>; <span class="note-formula">l = &plusmn;a / &radic;(a&sup2;+b&sup2;+c&sup2;)</span></td>
            </tr>
            <tr>
              <td>Equation of Line</td>
              <td><span class="note-formula">r = a + &lambda;b</span></td>
              <td><span class="note-formula">(x - x&#8321;)/a = (y - y&#8321;)/b = (z - z&#8321;)/c</span></td>
            </tr>
            <tr>
              <td>Angle Between Two Lines</td>
              <td><span class="note-formula">cos&theta; = |b&#8321; &middot; b&#8322;| / (|b&#8321;| |b&#8322;|)</span></td>
              <td><span class="note-formula">|a&#8321;a&#8322; + b&#8321;b&#8322; + c&#8321;c&#8322;| / &radic;(&Sigma;a&#8321;&sup2; &Sigma;a&#8322;&sup2;)</span></td>
            </tr>
            <tr>
              <td>Shortest Distance (Skew Lines)</td>
              <td><span class="note-formula">d = | (a&#8322; - a&#8321;) &middot; (b&#8321; &times; b&#8322;) | / |b&#8321; &times; b&#8322;|</span></td>
              <td>Lines intersect iff <span class="note-formula">d = 0</span></td>
            </tr>
            <tr>
              <td>Distance (Parallel Lines, <span class="note-formula">b&#8321; = b&#8322; = b</span>)</td>
              <td><span class="note-formula">d = | b &times; (a&#8322; - a&#8321;) | / |b|</span></td>
              <td>Always check if <span class="note-formula">b&#8321; &parallel; b&#8322;</span> first!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Direction Cosines of Equal-Angle Line</span>
          <p><strong>Problem:</strong> If a line makes equal acute angles with the three coordinate axes, find its direction cosines.</p>
          <p><strong>Solution:</strong> <span class="note-formula">l = m = n &rArr; l&sup2; + l&sup2; + l&sup2; = 1 &rArr; 3l&sup2; = 1 &rArr; l = 1/&radic;3</span>. Direction cosines: <span class="note-formula">(1/&radic;3, 1/&radic;3, 1/&radic;3)</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Shortest Distance Between Skew Lines</span>
          <p><strong>Problem:</strong> Find the shortest distance between <span class="note-formula">r&#8321; = (i&#770; + 2j&#770; + k&#770;) + &lambda;(i&#770; - j&#770; + k&#770;)</span> and <span class="note-formula">r&#8322; = (2i&#770; - j&#770; - k&#770;) + &mu;(2i&#770; + j&#770; + 2k&#770;)</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">a&#8322; - a&#8321; = i&#770; - 3j&#770; - 2k&#770;</span>. <span class="note-formula">b&#8321; &times; b&#8322; = det([i, j, k; 1, -1, 1; 2, 1, 2]) = -3i&#770; + 0j&#770; + 3k&#770;</span>. Magnitude <span class="note-formula">|b&#8321; &times; b&#8322;| = 3&radic;2</span>. Dot product <span class="note-formula">(a&#8322;-a&#8321;)&middot;(b&#8321;&times;b&#8322;) = -3 + 0 - 6 = -9</span>. Distance <span class="note-formula">d = |-9| / (3&radic;2) = 3/&radic;2 = (3&radic;2)/2 units</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Foot of Perpendicular from Point to Line</span>
          <p><strong>Problem:</strong> Find the distance of point <span class="note-formula">P(1, 0, 0)</span> from the line <span class="note-formula">(x - 1)/2 = (y + 1)/(-3) = (z + 10)/8</span>.</p>
          <p><strong>Solution:</strong> General point on line: <span class="note-formula">Q(2&lambda; + 1, -3&lambda; - 1, 8&lambda; - 10)</span>. Vector <span class="note-formula">PQ = (2&lambda;, -3&lambda; - 1, 8&lambda; - 10)</span> is perpendicular to direction <span class="note-formula">(2, -3, 8)</span>: <span class="note-formula">2(2&lambda;) - 3(-3&lambda; - 1) + 8(8&lambda; - 10) = 0 &rArr; 77&lambda; - 77 = 0 &rArr; &lambda; = 1</span>. Thus <span class="note-formula">Q = (3, -4, -2)</span> and <span class="note-formula">PQ = &radic;(2&sup2; + (-4)&sup2; + (-2)&sup2;) = &radic;24 = 2&radic;6 units</span>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Standard Cartesian Form Check</span>
          <p>Before reading direction ratios from a Cartesian line, make sure coefficients of <span class="note-formula">x, y, z</span> are strictly <strong>+1</strong>! For instance, <span class="note-formula">(2x - 1)/3 = (1 - y)/2</span> must be rewritten as <span class="note-formula">(x - 1/2)/(3/2) = (y - 1)/(-2)</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "If a line has direction ratios 2, -1, -2, what are its direction cosines?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2/3, -1/3, -2/3" },
            { id: "b", text: "2/9, -1/9, -2/9" },
            { id: "c", text: "1/3, 1/3, 1/3" },
            { id: "d", text: "2, -1, -2" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Divide each direction ratio by √(2² + (-1)² + (-2)²) = √9 = 3, giving 2/3, -1/3, -2/3.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the value of p so that lines (1-x)/3 = (7y-14)/(2p) = (z-3)/2 and (7-7x)/(3p) = (y-5)/1 = (6-z)/5 are perpendicular.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "70 / 11" },
            { id: "b", text: "11 / 70" },
            { id: "c", text: "7 / 11" },
            { id: "d", text: "-70 / 11" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Rewrite in standard form: DR1 = (-3, 2p/7, 2) and DR2 = (-3p/7, 1, -5). Dot product = 0 ⇒ 9p/7 + 2p/7 - 10 = 0 ⇒ 11p/7 = 10 ⇒ p = 70/11.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which statements about 3D lines and direction cosines are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "sin²α + sin²β + sin²γ = 2 for any line" },
            { id: "b", text: "If b₁ × b₂ = 0, the two lines are parallel or coincident" },
            { id: "c", text: "Skew lines lie in the same plane and never intersect" },
            { id: "d", text: "Direction cosines of the y-axis are (0, 1, 0)" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Skew lines are NON-COPLANAR lines that neither intersect nor are parallel. Options a (since Σcos² = 1 ⇒ Σ(1-sin²) = 1 ⇒ Σsin² = 2), b, and d are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Two skew lines can never lie in the same plane.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "By definition, coplanar lines either intersect or are parallel; skew lines are non-coplanar.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Linear Programming",
      description:
        "NCERT Ch. 12 — Objective function, linear constraints, feasible vs infeasible regions, Corner Point Theorem for bounded & unbounded regions, and manufacturing/diet optimization.",
      htmlContent: `
        <h2>1. Learning Objectives & Corner Point Method</h2>
        <p>Linear Programming Problems (LPP) optimize (maximize profit or minimize cost) a linear objective function <span class="note-formula">Z = ax + by</span> subject to linear inequality constraints (<span class="note-formula">x &ge; 0, y &ge; 0</span>).</p>
        <ul>
          <li>Graph linear inequalities accurately and identify the common <strong>feasible region</strong>.</li>
          <li>Apply the <strong>Corner Point Theorem</strong> for bounded feasible regions.</li>
          <li>Verify optimality for <strong>unbounded</strong> feasible regions using the open half-plane test.</li>
        </ul>

        <h2>2. Bounded vs Unbounded Feasible Regions</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Fundamental Theorem of LPP</span>
          <ul>
            <li>If the feasible region is <strong>bounded</strong>, the objective function <span class="note-formula">Z = ax + by</span> always attains BOTH a maximum and a minimum value at corner points (vertices) of the region.</li>
            <li>If two adjacent corner points give the same optimal value <span class="note-formula">M</span>, then <strong>every point on the line segment joining them</strong> also gives the optimal value <span class="note-formula">M</span> (infinitely many optimal solutions).</li>
            <li><strong>Unbounded Region Check:</strong> After finding candidate max <span class="note-formula">M</span> (or min <span class="note-formula">m</span>) at corner points, graph the open half-plane <span class="note-formula">ax + by &gt; M</span> (or <span class="note-formula">&lt; m</span>). If it has <em>no point in common</em> with the feasible region, <span class="note-formula">M</span> (or <span class="note-formula">m</span>) is optimal; otherwise, <strong>no optimal solution exists</strong>.</li>
          </ul>
        </div>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Bounded Maximization</span>
          <p><strong>Problem:</strong> Maximize <span class="note-formula">Z = 3x + 4y</span> subject to <span class="note-formula">x + y &le; 4, x &ge; 0, y &ge; 0</span>.</p>
          <p><strong>Solution:</strong> Corner points of the triangular feasible region are <span class="note-formula">O(0, 0), A(4, 0), B(0, 4)</span>. Evaluating <span class="note-formula">Z</span>: <span class="note-formula">Z(0,0) = 0</span>, <span class="note-formula">Z(4,0) = 12</span>, <span class="note-formula">Z(0,4) = 16</span>. Maximum value = <strong>16</strong> at <span class="note-formula">(0, 4)</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Unbounded Minimization</span>
          <p><strong>Problem:</strong> Minimize <span class="note-formula">Z = 3x + 5y</span> subject to <span class="note-formula">x + 3y &ge; 3, x + y &ge; 2, x &ge; 0, y &ge; 0</span>.</p>
          <p><strong>Solution:</strong> Corner points of the unbounded feasible region are <span class="note-formula">(3, 0)</span>, intersection <span class="note-formula">(3/2, 1/2)</span>, and <span class="note-formula">(0, 2)</span>. Values: <span class="note-formula">Z(3,0) = 9</span>, <span class="note-formula">Z(3/2, 1/2) = 7</span>, <span class="note-formula">Z(0, 2) = 10</span>. Testing open half-plane <span class="note-formula">3x + 5y &lt; 7</span>: it lies completely below the feasible region with zero overlap! Hence minimum value is <strong>7</strong> at <span class="note-formula">(3/2, 1/2)</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Multiple Optimal Solutions</span>
          <p><strong>Problem:</strong> Maximize <span class="note-formula">Z = 2x + 2y</span> subject to <span class="note-formula">x + y &le; 6, x &ge; 0, y &ge; 0</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">Z(6, 0) = 12</span> and <span class="note-formula">Z(0, 6) = 12</span>. Since the objective line is parallel to constraint <span class="note-formula">x + y = 6</span>, the maximum value 12 occurs at <strong>every point on the segment joining (6, 0) and (0, 6)</strong>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Non-Negativity Constraints</span>
          <p>Do not forget <span class="note-formula">x &ge; 0, y &ge; 0</span> restricts the feasible region strictly to the <strong>first quadrant</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "The corner points of a bounded feasible region are (0, 0), (5, 0), (3, 4), and (0, 5). What is the maximum value of Z = 4x + y?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "16" },
            { id: "b", text: "20" },
            { id: "c", text: "5" },
            { id: "d", text: "24" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Z(0,0)=0, Z(5,0)=20, Z(3,4)=16, Z(0,5)=5. Maximum value is 20 at (5, 0).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If an objective function Z = ax + by attains the same maximum value at two adjacent corner points P and Q of a feasible region, then:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "No optimal solution exists" },
            { id: "b", text: "The problem has a unique solution at the midpoint of PQ" },
            { id: "c", text: "Z attains the same maximum at every point on the line segment PQ" },
            { id: "d", text: "The feasible region must be unbounded" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Every convex combination on segment PQ yields the exact same linear objective value.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about Linear Programming Problems (LPP) are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A feasible region is always a convex polygon (when bounded)" },
            { id: "b", text: "An unbounded feasible region guarantees no minimum value exists" },
            { id: "c", text: "The constraints x ≥ 0, y ≥ 0 are called non-negativity restrictions" },
            { id: "d", text: "Infeasible LPP occurs when constraints have no common intersection region" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "An unbounded region CAN still have a minimum (if open half-plane ax + by < m does not intersect the feasible region), so (b) is false.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: For a bounded feasible region, the optimal value of a linear objective function always occurs at a corner point.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "By the Fundamental Corner Point Theorem of LPP, a linear function over a bounded convex feasible region always attains its extrema at vertices.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Probability",
      description:
        "NCERT Ch. 13 — Conditional probability, multiplication theorem, independent events, Law of Total Probability, Bayes' Theorem, and random variable probability distributions (mean).",
      htmlContent: `
        <h2>1. Learning Objectives & Conditional Probability</h2>
        <p>Probability in Class 12 moves from simple sample-space counting to updating beliefs given new evidence—culminating in <strong>Bayes' Theorem</strong>, the mathematical engine behind medical diagnostics, spam filtering, and modern AI.</p>
        <ul>
          <li>Compute conditional probability <span class="note-formula">P(A|B)</span> and distinguish <strong>independent</strong> vs <strong>mutually exclusive</strong> events.</li>
          <li>Apply the <strong>Law of Total Probability</strong> and <strong>Bayes' Theorem</strong>.</li>
          <li>Construct probability distributions of discrete random variables and calculate expected value (mean).</li>
        </ul>

        <h2>2. Key Theorems & Formulas</h2>
        <table>
          <thead>
            <tr>
              <th>Theorem / Concept</th>
              <th>Formula</th>
              <th>Key Condition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Conditional Probability</td>
              <td><span class="note-formula">P(A|B) = P(A &cap; B) / P(B)</span></td>
              <td><span class="note-formula">P(B) &gt; 0</span></td>
            </tr>
            <tr>
              <td>Multiplication Theorem</td>
              <td><span class="note-formula">P(A &cap; B) = P(A) P(B|A)</span></td>
              <td>Without replacement draws</td>
            </tr>
            <tr>
              <td>Independent Events</td>
              <td><span class="note-formula">P(A &cap; B) = P(A) P(B)</span></td>
              <td>Implies <span class="note-formula">A', B'</span> are also independent; <span class="note-formula">P(A &cup; B) = 1 - P(A')P(B')</span></td>
            </tr>
            <tr>
              <td>Law of Total Probability</td>
              <td><span class="note-formula">P(A) = &Sigma; P(E_i) P(A | E_i)</span></td>
              <td><span class="note-formula">{E&#8321;, ..., E_n}</span> partition sample space S</td>
            </tr>
            <tr>
              <td>Bayes' Theorem</td>
              <td><span class="note-formula">P(E_k | A) = [P(E_k) P(A|E_k)] / [&Sigma; P(E_i) P(A|E_i)]</span></td>
              <td>Posterior probability given observed event A</td>
            </tr>
            <tr>
              <td>Mean of Random Variable X</td>
              <td><span class="note-formula">E(X) = &mu; = &Sigma; x_i p_i</span></td>
              <td><span class="note-formula">&Sigma; p_i = 1</span>, <span class="note-formula">p_i &ge; 0</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Bayes' Theorem (Two Bags)</span>
          <p><strong>Problem:</strong> Bag I has 3 red and 4 black balls; Bag II has 5 red and 6 black balls. One ball is drawn at random from one of the bags and found to be red. Find the probability it came from Bag II.</p>
          <p><strong>Solution:</strong> Let <span class="note-formula">E&#8321;, E&#8322;</span> be selecting Bag I, II (<span class="note-formula">P(E&#8321;) = P(E&#8322;) = 1/2</span>), and <span class="note-formula">R</span> = drawing red. <span class="note-formula">P(R|E&#8321;) = 3/7</span>, <span class="note-formula">P(R|E&#8322;) = 5/11</span>. By Bayes' Theorem:</p>
          <p><span class="note-formula">P(E&#8322;|R) = [(1/2)(5/11)] / [(1/2)(3/7) + (1/2)(5/11)] = (5/11) / (68/77) = 35 / 68</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Independent Events ("At Least One")</span>
          <p><strong>Problem:</strong> A problem is given to three students whose chances of solving it are <span class="note-formula">1/2, 1/3, 1/4</span> independently. Find the probability that the problem is solved.</p>
          <p><strong>Solution:</strong> <span class="note-formula">P(solved) = 1 - P(none solves) = 1 - (1 - 1/2)(1 - 1/3)(1 - 1/4) = 1 - (1/2)(2/3)(3/4) = 1 - 1/4 = 3/4</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Mean Number of Heads</span>
          <p><strong>Problem:</strong> Find the probability distribution and mean of the number of heads <span class="note-formula">X</span> in two tosses of a fair coin.</p>
          <p><strong>Solution:</strong> <span class="note-formula">P(X=0) = 1/4, P(X=1) = 2/4, P(X=2) = 1/4</span>. Mean <span class="note-formula">&mu; = 0(1/4) + 1(2/4) + 2(1/4) = 1</span>.</p>
        </div>

        <h2>4. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Independent ≠ Mutually Exclusive!</span>
          <p>Two events with non-zero probabilities CANNOT be both independent and mutually exclusive! If they are mutually exclusive, <span class="note-formula">P(A &cap; B) = 0</span>, whereas <span class="note-formula">P(A)P(B) &gt; 0</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "If P(A) = 0.4, P(B) = 0.8, and P(B|A) = 0.6, what is P(A ∪ B)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.96" },
            { id: "b", text: "0.72" },
            { id: "c", text: "0.24" },
            { id: "d", text: "0.84" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "P(A ∩ B) = P(A) P(B|A) = 0.4 × 0.6 = 0.24. Then P(A ∪ B) = 0.4 + 0.8 - 0.24 = 0.96.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A die is thrown twice and the sum of numbers is observed to be 6. What is the conditional probability that the number 4 has appeared at least once?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 / 5" },
            { id: "b", text: "2 / 5" },
            { id: "c", text: "3 / 5" },
            { id: "d", text: "2 / 36" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Outcomes summing to 6 are {(1,5), (2,4), (3,3), (4,2), (5,1)} (5 outcomes). Of these, (2,4) and (4,2) contain 4, giving 2/5.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If A and B are independent events with P(A) > 0 and P(B) > 0, which statements are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "P(A ∩ B) = P(A) P(B)" },
            { id: "b", text: "A' and B' are also independent" },
            { id: "c", text: "A and B must be mutually exclusive" },
            { id: "d", text: "P(A|B) = P(A)" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Two events with positive probability cannot be both independent and mutually exclusive (c is false). Options a, b, and d hold for independent events.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In any valid discrete probability distribution, the sum of all probabilities Σ p_i equals 1.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Every probability satisfies p_i ≥ 0 and the probabilities across all possible values of X must sum to 1.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
