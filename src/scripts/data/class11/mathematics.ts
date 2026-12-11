import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS11_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "NCERT Class 11 Mathematics (Rationalized 14-Chapter Syllabus) — Complete foundation for CBSE Boards & JEE covering sets, relations & functions, trigonometry, complex numbers, inequalities, combinatorics, binomial theorem, sequences, straight lines, conics, 3D geometry, limits & derivatives, statistics, and probability.",
  books: [
    {
      title: "Class 11 Mathematics — Complete Formula, Identity & Conics Compendium",
      author: "EduPulse Mathematics Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF handbook covering set algebra, trigonometric identities, Argand plane, combinatorics, binomial coefficients, GP sums, straight lines, conics, standard limits, derivatives, variance, and probability.",
      fileName: "class11-mathematics-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Sets, Functions, Trigonometry & Complex Numbers (Ch. 1 - 4)",
          lines: [
            "1. Sets: n(A U B) = n(A) + n(B) - n(A n B); Power set |P(A)| = 2^n; De Morgan: (A U B)' = A' n B'.",
            "2. Relations & Functions: Number of relations from A(m) to B(n) = 2^(mn). Domain & Range of sqrt, 1/f(x), |x|, [x].",
            "3. Trigonometry: sin(A+-B) = sin A cos B +- cos A sin B; cos(A+-B) = cos A cos B -+ sin A sin B.",
            "   sin 2x = 2 sin x cos x = 2 tan x/(1+tan^2 x); cos 2x = cos^2 x - sin^2 x = 2 cos^2 x - 1 = 1 - 2 sin^2 x.",
            "   Sum-to-product: sin C + sin D = 2 sin((C+D)/2) cos((C-D)/2); cos C - cos D = -2 sin((C+D)/2) sin((C-D)/2).",
            "4. Complex Numbers: i^2 = -1. z = x + iy; |z| = sqrt(x^2+y^2); z_bar = x - iy; z * z_bar = |z|^2; z^-1 = z_bar/|z|^2.",
          ],
        },
        {
          heading: "Part II: Inequalities, P&C, Binomial & Sequences (Ch. 5 - 8)",
          lines: [
            "5. Linear Inequalities: Multiplying/dividing by negative number reverses inequality sign. |x| <= a <=> -a <= x <= a.",
            "6. Permutations & Combinations: nPr = n!/(n-r)!; nCr = n!/[r!(n-r)!]; nCr + nC(r-1) = (n+1)Cr; word permutations n!/(p! q!).",
            "7. Binomial Theorem: (a+b)^n = sum C(n,r) a^(n-r) b^r; General term T_(r+1) = C(n,r) a^(n-r) b^r.",
            "8. Sequences & Series: GP a_n = a r^(n-1), S_n = a(r^n - 1)/(r - 1), S_inf = a/(1 - r) for |r| < 1. AM >= GM: (a+b)/2 >= sqrt(ab).",
          ],
        },
        {
          heading: "Part III: Coordinate Geometry, Calculus, Statistics & Probability (Ch. 9 - 14)",
          lines: [
            "9. Straight Lines: Slope m = (y2-y1)/(x2-x1); Point-slope y-y1 = m(x-x1); Normal x cos w + y sin w = p. Distance |Ax1+By1+C|/sqrt(A^2+B^2).",
            "10. Conics: Circle (x-h)^2+(y-k)^2=r^2. Parabola y^2=4ax (latus rectum 4a). Ellipse x^2/a^2+y^2/b^2=1 (c^2=a^2-b^2). Hyperbola x^2/a^2-y^2/b^2=1 (c^2=a^2+b^2).",
            "11. 3D Geometry: Distance = sqrt((x2-x1)^2+(y2-y1)^2+(z2-z1)^2); Section ((mx2+nx1)/(m+n), ...).",
            "12. Limits & Derivatives: lim(x->0) sin x / x = 1; lim(x->a) (x^n-a^n)/(x-a) = n a^(n-1). (u/v)' = (v u' - u v')/v^2.",
            "13. Statistics: Mean Dev MD = sum|x_i - x_bar|/N; Variance sigma^2 = (sum x_i^2)/N - (x_bar)^2; SD = sqrt(sigma^2).",
            "14. Probability: Axioms 0 <= P(E) <= 1, P(S) = 1. P(A U B) = P(A) + P(B) - P(A n B); P(A') = 1 - P(A).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Mathematics — Algebra & Trigonometry Unit Exam",
      description:
        "Comprehensive Unit I exam covering Sets, Relations & Functions, Trigonometric Functions, Complex Numbers, Linear Inequalities, P&C, Binomial Theorem, and Sequences & Series (Chapters 1 to 8).",
      durationMinutes: 60,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Sets",
        "Relations and Functions",
        "Trigonometric Functions",
        "Complex Numbers and Quadratic Equations",
        "Linear Inequalities",
        "Permutations and Combinations",
        "Binomial Theorem",
        "Sequences and Series",
      ],
    },
    {
      title: "Class 11 Mathematics — Coordinate Geometry, Calculus & Statistics Unit Exam",
      description:
        "Comprehensive Unit II exam covering Straight Lines, Conic Sections, 3D Geometry, Limits & Derivatives, Statistics, and Probability (Chapters 9 to 14).",
      durationMinutes: 60,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Straight Lines",
        "Conic Sections",
        "Introduction to Three Dimensional Geometry",
        "Limits and Derivatives",
        "Statistics",
        "Probability",
      ],
    },
  ],
  chapters: [
    {
      title: "Sets",
      description:
        "Ch. 1 — Roster & set-builder forms, subsets & power sets, intervals, Venn diagrams, set operations, De Morgan's laws, and cardinality applications.",
      htmlContent: `
        <h2>1. Learning Objectives & Set Theory Foundations</h2>
        <p>A <strong>set</strong> is a well-defined collection of distinct objects. Sets form the universal language of modern mathematics, underpinning functions, probability, and logic.</p>
        <ul>
          <li>Convert fluently between Roster and Set-Builder forms and represent real subsets as open/closed intervals.</li>
          <li>Count subsets and proper subsets using Power Set cardinality <span class="note-formula">|P(A)| = 2<sup>n</sup></span>.</li>
          <li>Apply Set Operations (Union, Intersection, Difference, Complement) and De Morgan's Laws.</li>
          <li>Solve 2-set and 3-set real-world cardinality word problems via Venn diagrams.</li>
        </ul>

        <h2>2. Laws of Algebra of Sets & Cardinality</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Set Identities</span>
          <ul>
            <li><strong>De Morgan's Laws:</strong> <span class="note-formula">(A &cup; B)' = A' &cap; B'</span> and <span class="note-formula">(A &cap; B)' = A' &cup; B'</span>.</li>
            <li><strong>Symmetric Difference:</strong> <span class="note-formula">A &Delta; B = (A - B) &cup; (B - A) = (A &cup; B) - (A &cap; B)</span>.</li>
            <li><strong>2-Set Formula:</strong> <span class="note-formula">n(A &cup; B) = n(A) + n(B) - n(A &cap; B)</span>.</li>
            <li><strong>3-Set Inclusion-Exclusion:</strong> <span class="note-formula">n(A &cup; B &cup; C) = n(A) + n(B) + n(C) - n(A &cap; B) - n(B &cap; C) - n(C &cap; A) + n(A &cap; B &cap; C)</span>.</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Interval Notation</th>
              <th>Set-Builder Form</th>
              <th>Endpoints Included?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">(a, b)</span></td>
              <td><span class="note-formula">{x &isin; R : a &lt; x &lt; b}</span></td>
              <td>Neither <span class="note-formula">a</span> nor <span class="note-formula">b</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">[a, b]</span></td>
              <td><span class="note-formula">{x &isin; R : a &le; x &le; b}</span></td>
              <td>Both <span class="note-formula">a</span> and <span class="note-formula">b</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">[a, b)</span></td>
              <td><span class="note-formula">{x &isin; R : a &le; x &lt; b}</span></td>
              <td><span class="note-formula">a</span> included, <span class="note-formula">b</span> excluded</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Power Set of Power Set</span>
          <p><strong>Problem:</strong> If <span class="note-formula">A = &empty;</span>, find the number of elements in <span class="note-formula">P(P(P(A)))</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">n(A) = 0</span> &rArr; <span class="note-formula">n(P(A)) = 2<sup>0</sup> = 1</span> &rArr; <span class="note-formula">n(P(P(A))) = 2<sup>1</sup> = 2</span> &rArr; <span class="note-formula">n(P(P(P(A)))) = 2<sup>2</sup> = 4</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Two Finite Sets Subset Count</span>
          <p><strong>Problem:</strong> Two finite sets have <span class="note-formula">m</span> and <span class="note-formula">n</span> elements. The total number of subsets of the first set is <span class="note-formula">56</span> more than the total number of subsets of the second set. Find <span class="note-formula">m</span> and <span class="note-formula">n</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">2<sup>m</sup> - 2<sup>n</sup> = 56 &rArr; 2<sup>n</sup>(2<sup>m-n</sup> - 1) = 8 &times; 7 = 2<sup>3</sup> &times; (2<sup>3</sup> - 1)</span>. Comparing powers gives <span class="note-formula">n = 3</span> and <span class="note-formula">m - n = 3 &rArr; m = 6</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Survey Venn Diagram Problem</span>
          <p><strong>Problem:</strong> In a group of 70 people, 37 like coffee, 52 like tea, and each person likes at least one of the two drinks. How many like BOTH coffee and tea, and how many like ONLY coffee?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">n(C &cup; T) = 70 = 37 + 52 - n(C &cap; T) &rArr; n(C &cap; T) = 89 - 70 = 19</span>.</li>
            <li>Only coffee = <span class="note-formula">n(C) - n(C &cap; T) = 37 - 19 = 18</span>.</li>
          </ol>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Element (&isin;) vs Subset (&sub;)</span>
          <ul>
            <li>If <span class="note-formula">A = {1, {2, 3}}</span>, then <span class="note-formula">{2, 3} &isin; A</span> (it is an element!), whereas <span class="note-formula">{{2, 3}} &sub; A</span> (wrapped in extra braces to form a subset).</li>
            <li>The empty set <span class="note-formula">&empty;</span> is a subset of EVERY set, and every set is a subset of itself. Number of <em>proper</em> subsets = <span class="note-formula">2<sup>n</sup> - 1</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Let A = {1, 2, {3, 4}, 5}. Which of the following statements are INCORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "{3, 4} belongs to A" },
            { id: "b", text: "{3, 4} is a subset of A" },
            { id: "c", text: "{{3, 4}} is a subset of A" },
            { id: "d", text: "1 is a subset of A" },
          ],
          correctAnswers: ["b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "{3, 4} is an ELEMENT of A, not a subset (so b is incorrect; {{3, 4}} is the subset). Similarly, 1 is an element of A, not a set/subset (d is incorrect).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If n(A) = 4 and n(B) = 7, what are the minimum and maximum possible values of n(A union B)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Min = 4, Max = 11" },
            { id: "b", text: "Min = 7, Max = 11" },
            { id: "c", text: "Min = 3, Max = 11" },
            { id: "d", text: "Min = 7, Max = 28" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Minimum union occurs when A is a subset of B => n(A U B) = 7. Maximum union occurs when A and B are disjoint => n(A U B) = 4 + 7 = 11.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a class of 60 students, 35 play cricket, 25 play football, and 10 play both. How many students play NEITHER cricket nor football?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0" },
            { id: "b", text: "10" },
            { id: "c", text: "15" },
            { id: "d", text: "20" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "n(C U F) = 35 + 25 - 10 = 50 students play at least one sport. Neither = 60 - 50 = 10.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: For any two sets A and B, (A - B) union (B - A) equals (A union B) - (A intersection B).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Both expressions define the symmetric difference A Delta B.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Relations and Functions",
      description:
        "Ch. 2 — Cartesian product A x B, relations, domain, codomain, range, standard real functions (modulus, signum, greatest integer), and algebra of functions.",
      htmlContent: `
        <h2>1. Learning Objectives & Functional Mapping</h2>
        <p>Functions model dependency in mathematics, physics, and economics. Starting from ordered pairs and Cartesian products, we define relations and specialize to real-valued functions, analyzing their graphs, domains, and ranges.</p>
        <ul>
          <li>Compute Cartesian products and count relations from <span class="note-formula">A</span> to <span class="note-formula">B</span>.</li>
          <li>Distinguish general relations from functions (every input has a unique output).</li>
          <li>Sketch and find domain &amp; range of Identity, Constant, Polynomial, Rational, Modulus, Signum, and Greatest Integer functions.</li>
        </ul>

        <h2>2. Standard Real Functions Table</h2>
        <table>
          <thead>
            <tr>
              <th>Function Name</th>
              <th>Definition <span class="note-formula">f(x)</span></th>
              <th>Domain</th>
              <th>Range</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Modulus Function</td>
              <td><span class="note-formula">|x| = x (x&ge;0), -x (x&lt;0)</span></td>
              <td><span class="note-formula">R</span></td>
              <td><span class="note-formula">[0, &infin;)</span></td>
            </tr>
            <tr>
              <td>Signum Function</td>
              <td><span class="note-formula">1 (x&gt;0), 0 (x=0), -1 (x&lt;0)</span></td>
              <td><span class="note-formula">R</span></td>
              <td><span class="note-formula">{-1, 0, 1}</span></td>
            </tr>
            <tr>
              <td>Greatest Integer <span class="note-formula">[x]</span></td>
              <td>Greatest integer <span class="note-formula">&le; x</span></td>
              <td><span class="note-formula">R</span></td>
              <td><span class="note-formula">Z</span> (all integers)</td>
            </tr>
            <tr>
              <td>Reciprocal Function</td>
              <td><span class="note-formula">1 / x</span></td>
              <td><span class="note-formula">R - {0}</span></td>
              <td><span class="note-formula">R - {0}</span></td>
            </tr>
            <tr>
              <td>Square Root Semi-circle</td>
              <td><span class="note-formula">&radic;(a<sup>2</sup> - x<sup>2</sup>)</span></td>
              <td><span class="note-formula">[-a, a]</span></td>
              <td><span class="note-formula">[0, a]</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Counting Rules & Domain Checklist</span>
          <ul>
            <li>If <span class="note-formula">n(A) = p</span> and <span class="note-formula">n(B) = q</span>, then <span class="note-formula">n(A &times; B) = pq</span>, and total relations from <span class="note-formula">A</span> to <span class="note-formula">B</span> = <span class="note-formula">2<sup>pq</sup></span>.</li>
            <li>For real functions: (1) Denominator <span class="note-formula">&ne; 0</span>; (2) Expression under even root (<span class="note-formula">&radic;</span>) must be <span class="note-formula">&ge; 0</span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Domain & Range of Radical Function</span>
          <p><strong>Problem:</strong> Find the domain and range of <span class="note-formula">f(x) = &radic;(16 - x<sup>2</sup>)</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><strong>Domain:</strong> Require <span class="note-formula">16 - x<sup>2</sup> &ge; 0 &rArr; x<sup>2</sup> &le; 16 &rArr; x &isin; [-4, 4]</span>.</li>
            <li><strong>Range:</strong> Let <span class="note-formula">y = &radic;(16 - x<sup>2</sup>) &ge; 0</span>. Since <span class="note-formula">0 &le; x<sup>2</sup> &le; 16</span>, <span class="note-formula">0 &le; 16 - x<sup>2</sup> &le; 16 &rArr; y &isin; [0, 4]</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Domain of Rational Function & Range of Fractional Function</span>
          <p><strong>Problem:</strong> Find the domain of <span class="note-formula">g(x) = (x<sup>2</sup> + 2x + 1)/(x<sup>2</sup> - 8x + 12)</span> and range of <span class="note-formula">h(x) = |x - 2| / (x - 2)</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>For <span class="note-formula">g(x)</span>: Factor denominator <span class="note-formula">(x - 2)(x - 6) = 0 &rArr; x = 2, 6</span>. Domain = <span class="note-formula">R - {2, 6}</span>.</li>
            <li>For <span class="note-formula">h(x)</span> (<span class="note-formula">x &ne; 2</span>): If <span class="note-formula">x &gt; 2</span>, <span class="note-formula">h(x) = 1</span>; if <span class="note-formula">x &lt; 2</span>, <span class="note-formula">h(x) = -1</span>. Range = <span class="note-formula">{-1, 1}</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Range of Quadratic-over-Quadratic</span>
          <p><strong>Problem:</strong> Find the range of <span class="note-formula">f(x) = x<sup>2</sup> / (1 + x<sup>2</sup>)</span> for <span class="note-formula">x &isin; R</span>.</p>
          <p><strong>Solution:</strong> Rewrite <span class="note-formula">f(x) = 1 - 1/(1 + x<sup>2</sup>)</span>. Since <span class="note-formula">1 + x<sup>2</sup> &ge; 1</span>, we have <span class="note-formula">0 &lt; 1/(1 + x<sup>2</sup>) &le; 1</span>. Hence <span class="note-formula">0 &le; 1 - 1/(1 + x<sup>2</sup>) &lt; 1</span> &rArr; Range = <span class="note-formula">[0, 1)</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for Negative Inputs in [x]</span>
          <ul>
            <li><span class="note-formula">[-2.3] = -3</span> (NOT <span class="note-formula">-2</span>!), because <span class="note-formula">-3</span> is the greatest integer less than or equal to <span class="note-formula">-2.3</span>.</li>
            <li>Always check the <strong>Vertical Line Test</strong>: a graph represents a function iff every vertical line cuts it at most once.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If set A has 3 elements and set B = {3, 4, 5}, what is the total number of non-empty relations from A to B?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "512" },
            { id: "b", text: "511" },
            { id: "c", text: "64" },
            { id: "d", text: "9" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "n(A x B) = 3 * 3 = 9. Total relations = 2^9 = 512. Subtracting the empty relation gives 512 - 1 = 511 non-empty relations.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the value of [-3.7] + [2.9] where [x] denotes the greatest integer function?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-1" },
            { id: "b", text: "-2" },
            { id: "c", text: "0" },
            { id: "d", text: "1" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "[-3.7] = -4 and [2.9] = 2. Their sum is -4 + 2 = -2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements about the function f(x) = 1 / sqrt(9 - x^2) are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Its domain is the open interval (-3, 3)" },
            { id: "b", text: "x = 3 is excluded from the domain" },
            { id: "c", text: "Its minimum value is 1/3 at x = 0" },
            { id: "d", text: "Its range is [0, infinity)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Denominator requires 9 - x^2 > 0 => -3 < x < 3 (a, b true). At x=0, f(0) = 1/3 (min value, c true). As x -> +-3, f(x) -> infinity, so range is [1/3, infinity), NOT [0, infinity) (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Every function is a relation, and every relation is a function.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Every function is a special relation, but a relation in which one domain element maps to multiple outputs is NOT a function.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Trigonometric Functions",
      description:
        "Ch. 3 — Radian vs degree measure, circular functions in all quadrants, compound & multiple angle identities, sum-to-product and product-to-sum formulas.",
      htmlContent: `
        <h2>1. Learning Objectives & Angular Measure</h2>
        <p>Trigonometry in Class 11 generalizes ratios from acute right triangles to arbitrary real angles using the <strong>unit circle</strong> and <strong>radian measure</strong>, forming the toolkit for calculus, vectors, and waves.</p>
        <ul>
          <li>Convert between degrees and radians (<span class="note-formula">&pi; rad = 180&deg;</span>) and use arc length <span class="note-formula">l = r&theta;</span>.</li>
          <li>Evaluate trigonometric functions across all four quadrants using ASTC rules and allied angles.</li>
          <li>Prove and apply compound-angle, double-angle, triple-angle, and sum/product transformation identities.</li>
        </ul>

        <h2>2. Essential Trigonometric Identities</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Compound, Multiple & Transformation Identities</span>
          <ul>
            <li><strong>Sum/Difference:</strong> <span class="note-formula">sin(A&plusmn;B) = sin A cos B &plusmn; cos A sin B</span>; <span class="note-formula">cos(A&plusmn;B) = cos A cos B &mp; sin A sin B</span>; <span class="note-formula">tan(A&plusmn;B) = (tan A &plusmn; tan B)/(1 &mp; tan A tan B)</span>.</li>
            <li><strong>Double Angle:</strong> <span class="note-formula">sin 2x = 2 sin x cos x = 2 tan x / (1 + tan<sup>2</sup> x)</span>; <span class="note-formula">cos 2x = cos<sup>2</sup> x - sin<sup>2</sup> x = 2 cos<sup>2</sup> x - 1 = 1 - 2 sin<sup>2</sup> x = (1 - tan<sup>2</sup> x)/(1 + tan<sup>2</sup> x)</span>.</li>
            <li><strong>Triple Angle:</strong> <span class="note-formula">sin 3x = 3 sin x - 4 sin<sup>3</sup> x</span>; <span class="note-formula">cos 3x = 4 cos<sup>3</sup> x - 3 cos x</span>; <span class="note-formula">tan 3x = (3 tan x - tan<sup>3</sup> x)/(1 - 3 tan<sup>2</sup> x)</span>.</li>
            <li><strong>Sum-to-Product:</strong> <span class="note-formula">sin C + sin D = 2 sin((C+D)/2) cos((C-D)/2)</span>; <span class="note-formula">cos C - cos D = -2 sin((C+D)/2) sin((C-D)/2)</span>.</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Function</th>
              <th>Domain</th>
              <th>Range</th>
              <th>Period</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">sin x, cos x</span></td>
              <td><span class="note-formula">R</span></td>
              <td><span class="note-formula">[-1, 1]</span></td>
              <td><span class="note-formula">2&pi;</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">tan x</span></td>
              <td><span class="note-formula">R - {(2n+1)&pi;/2}</span></td>
              <td><span class="note-formula">R</span></td>
              <td><span class="note-formula">&pi;</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">cosec x, sec x</span></td>
              <td>Exclude multiples of <span class="note-formula">&pi;</span> / odd <span class="note-formula">&pi;/2</span></td>
              <td><span class="note-formula">(-&infin;, -1] &cup; [1, &infin;)</span></td>
              <td><span class="note-formula">2&pi;</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Exact Value of tan 15&deg; &amp; sin 18&deg;</span>
          <p><strong>Problem:</strong> Find <span class="note-formula">tan 15&deg;</span> and prove <span class="note-formula">sin 18&deg; = (&radic;5 - 1)/4</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">tan 15&deg; = tan(45&deg; - 30&deg;) = (1 - 1/&radic;3)/(1 + 1/&radic;3) = (&radic;3 - 1)/(&radic;3 + 1) = 2 - &radic;3</span>.</li>
            <li>For <span class="note-formula">&theta; = 18&deg;</span>: <span class="note-formula">5&theta; = 90&deg; &rArr; 2&theta; = 90&deg; - 3&theta; &rArr; sin 2&theta; = cos 3&theta;</span>.</li>
            <li><span class="note-formula">2 sin &theta; cos &theta; = 4 cos<sup>3</sup> &theta; - 3 cos &theta;</span>. Divide by <span class="note-formula">cos &theta; &ne; 0</span>: <span class="note-formula">2 sin &theta; = 4(1 - sin<sup>2</sup> &theta;) - 3 &rArr; 4 sin<sup>2</sup> &theta; + 2 sin &theta; - 1 = 0</span>.</li>
            <li>Since <span class="note-formula">sin 18&deg; &gt; 0</span>, quadratic formula gives <span class="note-formula">sin 18&deg; = (-2 + &radic;20)/8 = (&radic;5 - 1)/4</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Half-Angle Evaluation in Quadrant II</span>
          <p><strong>Problem:</strong> If <span class="note-formula">tan x = -4/3</span> and <span class="note-formula">x</span> lies in Quadrant II, find <span class="note-formula">sin(x/2)</span> and <span class="note-formula">cos(x/2)</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>In Q-II, <span class="note-formula">cos x = -3/5</span> and <span class="note-formula">&pi;/2 &lt; x &lt; &pi; &rArr; &pi;/4 &lt; x/2 &lt; &pi;/2</span> (Q-I, so both <span class="note-formula">sin(x/2), cos(x/2) &gt; 0</span>!).</li>
            <li><span class="note-formula">sin(x/2) = &radic;[(1 - cos x)/2] = &radic;[(1 + 3/5)/2] = 2/&radic;5</span>; <span class="note-formula">cos(x/2) = &radic;[(1 + cos x)/2] = 1/&radic;5</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Trigonometric Identity Proof</span>
          <p><strong>Problem:</strong> Evaluate <span class="note-formula">(sin 5x - 2 sin 3x + sin x) / (cos 5x - cos x)</span>.</p>
          <p><strong>Solution:</strong> Numerator = <span class="note-formula">(sin 5x + sin x) - 2 sin 3x = 2 sin 3x cos 2x - 2 sin 3x = 2 sin 3x (cos 2x - 1)</span>. Denominator = <span class="note-formula">-2 sin 3x sin 2x</span>. Ratio = <span class="note-formula">(1 - cos 2x) / sin 2x = (2 sin<sup>2</sup> x)/(2 sin x cos x) = tan x</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out!</span>
          <ul>
            <li>In <span class="note-formula">l = r&theta;</span>, <span class="note-formula">&theta;</span> MUST be in <strong>radians</strong>, never degrees!</li>
            <li>When computing half-angles (<span class="note-formula">x/2</span>), always halve the quadrant inequality first to pick the correct <span class="note-formula">+</span> or <span class="note-formula">-</span> sign.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Trigonometric Functions — Master Identity Reference Sheet",
          description: "All compound, half-angle, triple-angle, and sum/product identities on one page.",
          htmlContent: `
            <h2>Trigonometry Rapid Formula Sheet</h2>
            <ul>
              <li><strong>Radian Conversion:</strong> <span class="note-formula">1 rad &approx; 57&deg; 16'</span>; <span class="note-formula">rad = (&pi;/180) &times; deg</span>.</li>
              <li><strong>Product-to-Sum:</strong> <span class="note-formula">2 sin A cos B = sin(A+B) + sin(A-B)</span>; <span class="note-formula">2 cos A cos B = cos(A+B) + cos(A-B)</span>; <span class="note-formula">2 sin A sin B = cos(A-B) - cos(A+B)</span>.</li>
              <li><strong>Extreme Value of <span class="note-formula">a sin x + b cos x</span>:</strong> Lies in <span class="note-formula">[ -&radic;(a<sup>2</sup>+b<sup>2</sup>), +&radic;(a<sup>2</sup>+b<sup>2</sup>) ]</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the value of cos(pi/12) - sin(pi/12)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 / 2" },
            { id: "b", text: "1 / sqrt(2)" },
            { id: "c", text: "sqrt(3) / 2" },
            { id: "d", text: "sqrt(2)" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "pi/12 = 15 deg. cos 15 - sin 15 = sqrt(2) * cos(15 + 45) = sqrt(2) * cos 60 = sqrt(2) * (1/2) = 1/sqrt(2).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If sin x + cosec x = 2, then what is the value of sin^10(x) + cosec^10(x)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2" },
            { id: "b", text: "1024" },
            { id: "c", text: "20" },
            { id: "d", text: "1" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "sin x + 1/sin x = 2 => (sin x - 1)^2 = 0 => sin x = 1 and cosec x = 1. Therefore sin^10(x) + cosec^10(x) = 1 + 1 = 2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following identities are ALWAYS true for all valid real values of x?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "cos 2x = (1 - tan^2 x) / (1 + tan^2 x)" },
            { id: "b", text: "1 + cos 2x = 2 cos^2 x" },
            { id: "c", text: "1 - cos 2x = 2 sin^2 x" },
            { id: "d", text: "sin 2x = (1 - tan^2 x) / (1 + tan^2 x)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are standard double-angle identities. For sin 2x, the tangent formula has 2 tan x in the numerator (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The maximum value of the expression 3 sin x + 4 cos x + 5 is 10.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Maximum of 3 sin x + 4 cos x is sqrt(3^2 + 4^2) = 5, so 5 + 5 = 10.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Complex Numbers and Quadratic Equations",
      description:
        "Ch. 4 — Imaginary unit i, algebra of complex numbers, conjugate & modulus properties, Argand plane representation, and quadratic equations with negative discriminant.",
      htmlContent: `
        <h2>1. Learning Objectives & Expanding the Number System</h2>
        <p>Equations like <span class="note-formula">x<sup>2</sup> + 1 = 0</span> have no real solutions. Introducing the imaginary unit <span class="note-formula">i = &radic;(-1)</span> (<span class="note-formula">i<sup>2</sup> = -1</span>) creates the field of <strong>Complex Numbers <span class="note-formula">C</span></strong>, ensuring every polynomial equation of degree <span class="note-formula">n</span> has <span class="note-formula">n</span> roots.</p>
        <ul>
          <li>Simplify powers of <span class="note-formula">i</span> and perform complex arithmetic in standard form <span class="note-formula">a + ib</span>.</li>
          <li>Compute modulus <span class="note-formula">|z|</span>, conjugate <span class="note-formula">z&#772;</span>, and multiplicative inverse <span class="note-formula">z<sup>-1</sup></span>.</li>
          <li>Plot complex numbers on the Argand plane and solve quadratic equations with <span class="note-formula">D &lt; 0</span>.</li>
        </ul>

        <h2>2. Powers of i, Conjugate & Modulus Properties</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Complex Identities</span>
          <ul>
            <li><strong>Cyclic Powers of <span class="note-formula">i</span>:</strong> <span class="note-formula">i<sup>4k</sup> = 1</span>, <span class="note-formula">i<sup>4k+1</sup> = i</span>, <span class="note-formula">i<sup>4k+2</sup> = -1</span>, <span class="note-formula">i<sup>4k+3</sup> = -i</span>. Sum of any 4 consecutive powers of <span class="note-formula">i</span> = <span class="note-formula">0</span>!</li>
            <li><strong>Conjugate of <span class="note-formula">z = x + iy</span>:</strong> <span class="note-formula">z&#772; = x - iy</span>; <span class="note-formula">z &middot; z&#772; = |z|<sup>2</sup> = x<sup>2</sup> + y<sup>2</sup></span>.</li>
            <li><strong>Multiplicative Inverse:</strong> <span class="note-formula">z<sup>-1</sup> = z&#772; / |z|<sup>2</sup></span> (<span class="note-formula">z &ne; 0</span>).</li>
            <li><strong>Modulus Laws:</strong> <span class="note-formula">|z<sub>1</sub> z<sub>2</sub>| = |z<sub>1</sub>||z<sub>2</sub>|</span>; <span class="note-formula">|z<sub>1</sub>/z<sub>2</sub>| = |z<sub>1</sub>|/|z<sub>2</sub>|</span>; Triangle inequality: <span class="note-formula">||z<sub>1</sub>| - |z<sub>2</sub>|| &le; |z<sub>1</sub> + z<sub>2</sub>| &le; |z<sub>1</sub>| + |z<sub>2</sub>|</span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Expressing Quotient in a + ib Form & Inverse</span>
          <p><strong>Problem:</strong> Express <span class="note-formula">z = (3 + 2i) / (1 - 2i)</span> in standard form <span class="note-formula">a + ib</span> and find its modulus.</p>
          <p><strong>Solution:</strong> Multiply numerator &amp; denominator by conjugate <span class="note-formula">(1 + 2i)</span>: <span class="note-formula">z = [(3 + 2i)(1 + 2i)] / (1<sup>2</sup> + 2<sup>2</sup>) = (3 + 6i + 2i - 4)/5 = -1/5 + (8/5)i</span>. Modulus <span class="note-formula">|z| = |3 + 2i| / |1 - 2i| = &radic;13 / &radic;5 = &radic;(13/5)</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Modulus Trick Without Finding x + iy</span>
          <p><strong>Problem:</strong> If <span class="note-formula">x + iy = &radic;[(a + ib) / (c + id)]</span>, prove that <span class="note-formula">(x<sup>2</sup> + y<sup>2</sup>)<sup>2</sup> = (a<sup>2</sup> + b<sup>2</sup>) / (c<sup>2</sup> + d<sup>2</sup>)</span>.</p>
          <p><strong>Solution:</strong> Take modulus on both sides: <span class="note-formula">|x + iy| = &radic;(x<sup>2</sup> + y<sup>2</sup>) = &radic;[|a + ib| / |c + id|]</span>. Squaring twice yields <span class="note-formula">(x<sup>2</sup> + y<sup>2</sup>)<sup>2</sup> = (a<sup>2</sup> + b<sup>2</sup>) / (c<sup>2</sup> + d<sup>2</sup>)</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Quadratic with Negative Discriminant</span>
          <p><strong>Problem:</strong> Solve <span class="note-formula">2x<sup>2</sup> + x + 1 = 0</span> over <span class="note-formula">C</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">D = 1<sup>2</sup> - 4(2)(1) = -7</span>. Roots: <span class="note-formula">x = [-1 &plusmn; &radic;(-7)] / 4 = (-1 &plusmn; i&radic;7)/4</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Classic Pitfalls</span>
          <ul>
            <li><strong><span class="note-formula">&radic;a &middot; &radic;b = &radic;(ab)</span> FAILS when both <span class="note-formula">a, b &lt; 0</span>!</strong> <span class="note-formula">&radic;(-4) &times; &radic;(-9) = (2i)(3i) = 6i<sup>2</sup> = -6</span>, NOT <span class="note-formula">&radic;36 = +6</span>!</li>
            <li>Inequalities like <span class="note-formula">z<sub>1</sub> &gt; z<sub>2</sub></span> have NO meaning for non-real complex numbers; only their moduli <span class="note-formula">|z<sub>1</sub>| &gt; |z<sub>2</sub>|</span> can be compared.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the value of i^9 + i^10 + i^11 + i^12 + i^13?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0" },
            { id: "b", text: "1" },
            { id: "c", text: "i" },
            { id: "d", text: "-i" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Four consecutive powers (i^9 + i^10 + i^11 + i^12) sum to 0. Only i^13 = i^(4*3 + 1) = i remains.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the multiplicative inverse of the complex number z = 4 - 3i?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(4 + 3i) / 25" },
            { id: "b", text: "(4 - 3i) / 25" },
            { id: "c", text: "(4 + 3i) / 5" },
            { id: "d", text: "(-4 + 3i) / 25" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "z^-1 = z_bar / |z|^2 = (4 + 3i) / (4^2 + (-3)^2) = (4 + 3i)/25.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements about complex numbers z1 and z2 are ALWAYS true?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "|z1 * z2| = |z1| * |z2|" },
            { id: "b", text: "conjugate(z1 + z2) = conjugate(z1) + conjugate(z2)" },
            { id: "c", text: "z + conjugate(z) is always purely real" },
            { id: "d", text: "sqrt(-2) * sqrt(-8) = 4" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) (since (x+iy)+(x-iy) = 2x) are always true. sqrt(-2)*sqrt(-8) = (i sqrt(2))(i sqrt(8)) = -4, not +4 (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: For any complex number z, if z = conjugate(z), then z must be purely real.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. x + iy = x - iy => 2iy = 0 => y = 0, so z = x is purely real.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Linear Inequalities",
      description:
        "Ch. 5 — Algebraic solutions of linear inequalities in one variable, interval representation on the number line, modulus inequalities, and word-problem modelling.",
      htmlContent: `
        <h2>1. Learning Objectives & Rules of Inequalities</h2>
        <p>Unlike equations that yield isolated points, linear inequalities describe entire ranges (intervals) of feasible values—essential for constraints in optimization, linear programming, and domain analysis.</p>
        <ul>
          <li>Solve single-variable linear inequalities and double inequalities algebraically.</li>
          <li>Represent solution sets accurately using open/closed intervals and number lines.</li>
          <li>Solve absolute-value inequalities (<span class="note-formula">|x - a| &lt; r</span>) and acid-dilution/marks word problems.</li>
        </ul>

        <h2>2. Algebraic Rules & Modulus Inequalities</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rules of Inequalities</span>
          <ul>
            <li>Adding or subtracting the same number on both sides preserves the inequality sign.</li>
            <li>Multiplying/dividing by a <strong>positive</strong> number preserves the sign.</li>
            <li>Multiplying/dividing by a <strong>negative</strong> number <strong>REVERSES</strong> the inequality sign!</li>
            <li><strong>Modulus Intervals (for <span class="note-formula">a &gt; 0</span>):</strong> <span class="note-formula">|x| &le; a &hArr; x &isin; [-a, a]</span>; <span class="note-formula">|x| &ge; a &hArr; x &isin; (-&infin;, -a] &cup; [a, &infin;)</span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Linear Inequality with Fractions</span>
          <p><strong>Problem:</strong> Solve <span class="note-formula">(2x - 1)/3 &ge; (3x - 2)/4 - (2 - x)/5</span> for real <span class="note-formula">x</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>LCM of <span class="note-formula">3, 4, 5</span> is <span class="note-formula">60</span> (positive, so multiplying preserves sign):</li>
            <li><span class="note-formula">20(2x - 1) &ge; 15(3x - 2) - 12(2 - x)</span></li>
            <li><span class="note-formula">40x - 20 &ge; 45x - 30 - 24 + 12x = 57x - 54</span></li>
            <li><span class="note-formula">-17x &ge; -34 &rArr; x &le; 2</span> (sign flipped on dividing by <span class="note-formula">-17</span>!). Solution: <span class="note-formula">(-&infin;, 2]</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — System of Simultaneous Inequalities</span>
          <p><strong>Problem:</strong> Find all pairs of consecutive odd natural numbers both larger than 10 whose sum is less than 40.</p>
          <p><strong>Solution:</strong> Let numbers be <span class="note-formula">x</span> and <span class="note-formula">x + 2</span> (odd). Conditions: <span class="note-formula">x &gt; 10</span> and <span class="note-formula">x + (x + 2) &lt; 40 &rArr; 2x &lt; 38 &rArr; x &lt; 19</span>. Odd integers in <span class="note-formula">(10, 19)</span> are <span class="note-formula">11, 13, 15, 17</span>. Pairs: <span class="note-formula">(11,13), (13,15), (15,17), (17,19)</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Chemistry Acid Dilution Problem</span>
          <p><strong>Problem:</strong> How many litres of water must be added to <span class="note-formula">1125 L</span> of <span class="note-formula">45%</span> acid solution so that the resulting mixture contains between <span class="note-formula">25%</span> and <span class="note-formula">30%</span> acid?</p>
          <p><strong>Solution:</strong> Let <span class="note-formula">x</span> L of water be added. Pure acid = <span class="note-formula">0.45 &times; 1125</span>. Condition: <span class="note-formula">0.25(1125 + x) &lt; 0.45(1125) &lt; 0.30(1125 + x)</span>. Solving gives <span class="note-formula">562.5 &lt; x &lt; 900</span> litres.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Cross-Multiply Unknown Variables!</span>
          <ul>
            <li>If <span class="note-formula">1/x &gt; 2</span>, do NOT multiply both sides by <span class="note-formula">x</span> (since <span class="note-formula">x</span> could be negative!). Instead bring 2 to LHS: <span class="note-formula">(1 - 2x)/x &gt; 0 &rArr; x &isin; (0, 1/2)</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Solve the inequality: -3x + 17 < -13 for real x.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(-infinity, 10)" },
            { id: "b", text: "(10, infinity)" },
            { id: "c", text: "[10, infinity)" },
            { id: "d", text: "(-infinity, -10)" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "-3x < -30. Dividing both sides by -3 reverses the inequality sign: x > 10, i.e., (10, infinity).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the solution set of |2x - 3| <= 5?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "[-1, 4]" },
            { id: "b", text: "(-1, 4)" },
            { id: "c", text: "[-4, 1]" },
            { id: "d", text: "(-infinity, -1] union [4, infinity)" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "-5 <= 2x - 3 <= 5 => -2 <= 2x <= 8 => -1 <= x <= 4, i.e., [-1, 4].",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which integer values of x satisfy the system: 5x - 1 < 3x + 7 and 2x + 3 >= 5?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "x = 1" },
            { id: "b", text: "x = 2" },
            { id: "c", text: "x = 3" },
            { id: "d", text: "x = 4" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "First inequality: 2x < 8 => x < 4. Second: 2x >= 2 => x >= 1. Integer values in [1, 4) are 1, 2, and 3 (4 is excluded).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: If a < b and c < 0, then a/c > b/c.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Dividing an inequality by a negative number c < 0 always reverses the inequality direction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Permutations and Combinations",
      description:
        "Ch. 6 — Fundamental principle of counting, factorial notation, nPr permutations (distinct & repeated objects, gap/string methods), and nCr combinations & Pascal identities.",
      htmlContent: `
        <h2>1. Learning Objectives & Combinatorics</h2>
        <p>Permutations and Combinations teach systematic counting without listing every outcome—critical for Binomial Theorem, Probability, and discrete algorithms.</p>
        <ul>
          <li>Apply the Multiplication and Addition Principles of counting.</li>
          <li>Distinguish ordered arrangements (<strong>Permutations</strong>) from unordered selections (<strong>Combinations</strong>).</li>
          <li>Handle repetitions (MISSISSIPPI), restricted positions (gap &amp; string methods), and committee selection constraints.</li>
        </ul>

        <h2>2. Key Formulas & Identities</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Counting Toolkit</span>
          <ul>
            <li><strong>Permutations (<span class="note-formula">r</span> from <span class="note-formula">n</span> distinct):</strong> <span class="note-formula"><sup>n</sup>P<sub>r</sub> = n! / (n - r)!</span> (with repetition allowed: <span class="note-formula">n<sup>r</sup></span>).</li>
            <li><strong>Alike Objects:</strong> Permutations of <span class="note-formula">n</span> items where <span class="note-formula">p</span> are alike of one kind, <span class="note-formula">q</span> of another: <span class="note-formula">n! / (p! q!)</span>.</li>
            <li><strong>Combinations:</strong> <span class="note-formula"><sup>n</sup>C<sub>r</sub> = n! / [r! (n - r)!] = <sup>n</sup>C<sub>n-r</sub></span>.</li>
            <li><strong>Pascal's Identity:</strong> <span class="note-formula"><sup>n</sup>C<sub>r</sub> + <sup>n</sup>C<sub>r-1</sub> = <sup>n+1</sup>C<sub>r</sub></span>.</li>
            <li><strong>Equality Rule:</strong> If <span class="note-formula"><sup>n</sup>C<sub>a</sub> = <sup>n</sup>C<sub>b</sub></span>, then either <span class="note-formula">a = b</span> or <span class="note-formula">a + b = n</span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Gap & String Method (MISSISSIPPI / DAUGHTER)</span>
          <p><strong>Problem:</strong> In how many ways can the letters of <strong>DAUGHTER</strong> be arranged so that (i) all vowels come together, and (ii) no two vowels are together?</p>
          <p><strong>Solution:</strong> 8 distinct letters: 3 vowels (A, U, E) and 5 consonants (D, G, H, T, R).</p>
          <ol>
            <li><strong>String Method (Together):</strong> Tie (AUE) as 1 block + 5 consonants = 6 units &rArr; <span class="note-formula">6! &times; 3! = 720 &times; 6 = 4320</span>.</li>
            <li><strong>Gap Method (Never Together):</strong> Arrange 5 consonants in <span class="note-formula">5!</span> ways, creating 6 gaps (<span class="note-formula">_ C _ C _ C _ C _ C _</span>). Place 3 vowels in 6 gaps: <span class="note-formula">5! &times; <sup>6</sup>P<sub>3</sub> = 120 &times; 120 = 14,400</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Permutations with Repeated Letters</span>
          <p><strong>Problem:</strong> Find the number of distinct arrangements of <strong>MISSISSIPPI</strong> in which the four I's do NOT come together.</p>
          <p><strong>Solution:</strong> Total letters = 11 (4 I's, 4 S's, 2 P's, 1 M). Total arrangements = <span class="note-formula">11! / (4! 4! 2!) = 34,650</span>. Arrangements with all 4 I's tied as 1 block (8 units: 4 S, 2 P, 1 M, 1 block) = <span class="note-formula">8! / (4! 2!) = 840</span>. Desired = <span class="note-formula">34,650 - 840 = 33,810</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Committee Selection ("At Least")</span>
          <p><strong>Problem:</strong> A committee of 5 is to be formed from 6 men and 4 women. In how many ways can this be done if at least 2 women are included?</p>
          <p><strong>Solution:</strong> Cases: (2W, 3M) + (3W, 2M) + (4W, 1M) = <span class="note-formula"><sup>4</sup>C<sub>2</sub>&middot;<sup>6</sup>C<sub>3</sub> + <sup>4</sup>C<sub>3</sub>&middot;<sup>6</sup>C<sub>2</sub> + <sup>4</sup>C<sub>4</sub>&middot;<sup>6</sup>C<sub>1</sub> = 6(20) + 4(15) + 1(6) = 120 + 60 + 6 = 186</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Never Subtract "All Together" for "No Two Together"!</span>
          <ul>
            <li>When there are 3+ restricted items (like 3 vowels), <span class="note-formula">Total - All Together</span> counts cases where 2 vowels are still adjacent! For "no two together", ALWAYS use the <strong>Gap Method</strong>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If C(n, 8) = C(n, 6), what is the value of C(n, 2)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "14" },
            { id: "b", text: "91" },
            { id: "c", text: "182" },
            { id: "d", text: "28" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "C(n, 8) = C(n, 6) implies n = 8 + 6 = 14. Then C(14, 2) = (14 * 13)/2 = 91.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many 4-digit even numbers can be formed using the digits 1, 2, 3, 4, 5, 6 if no digit is repeated?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "120" },
            { id: "b", text: "180" },
            { id: "c", text: "360" },
            { id: "d", text: "240" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Units place must be even (2, 4, or 6 => 3 choices). The remaining 3 places are filled from the remaining 5 digits in 5P3 = 5*4*3 = 60 ways. Total = 3 * 60 = 180.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which combinatorial identities are ALWAYS true for positive integers 1 <= r <= n?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "nCr + nC(r-1) = (n+1)Cr" },
            { id: "b", text: "nPr = r! * nCr" },
            { id: "c", text: "nC0 + nC1 + ... + nCn = 2^n" },
            { id: "d", text: "nCr = nC(n-r+1)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a) is Pascal's identity, (b) relates permutations and combinations, and (c) is total subsets = 2^n. Complementary rule is nCr = nC(n-r), so (d) is false.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The number of ways to select 3 books from 7 distinct books is identical to the number of ways to select 4 books from 7 distinct books.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. C(7, 3) = C(7, 7-3) = C(7, 4) = 35.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Binomial Theorem",
      description:
        "Ch. 7 — Expansion of (a + b)^n for positive integer index n, Pascal's triangle, general term T_{r+1}, middle term(s), and divisibility/remainder applications.",
      htmlContent: `
        <h2>1. Learning Objectives & Binomial Expansion</h2>
        <p>The Binomial Theorem gives an exact closed-form expansion of <span class="note-formula">(a + b)<sup>n</sup></span> for any positive integer <span class="note-formula">n</span>, enabling rapid calculation of specific terms, constant terms, and remainder proofs.</p>
        <ul>
          <li>Expand <span class="note-formula">(a + b)<sup>n</sup></span> and recognize its <span class="note-formula">(n + 1)</span> terms and symmetry of binomial coefficients.</li>
          <li>Use the General Term <span class="note-formula">T<sub>r+1</sub></span> to find any desired power of <span class="note-formula">x</span> or the term independent of <span class="note-formula">x</span>.</li>
          <li>Determine middle term(s) and solve divisibility/approximation problems.</li>
        </ul>

        <h2>2. General Term & Middle Term Formulas</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Binomial Expansion Toolkit</span>
          <p><span class="note-formula">(a + b)<sup>n</sup> = &Sigma;<sub>r=0</sub><sup>n</sup> <sup>n</sup>C<sub>r</sub> a<sup>n-r</sup> b<sup>r</sup></span></p>
          <ul>
            <li><strong>General Term (<span class="note-formula">(r + 1)</span>-th term):</strong> <span class="note-formula">T<sub>r+1</sub> = <sup>n</sup>C<sub>r</sub> a<sup>n-r</sup> b<sup>r</sup></span>.</li>
            <li><strong>Middle Term(s):</strong>
              <ul>
                <li>If <span class="note-formula">n</span> is <strong>even</strong>: 1 middle term, <span class="note-formula">T<sub>(n/2)+1</sub></span>.</li>
                <li>If <span class="note-formula">n</span> is <strong>odd</strong>: 2 middle terms, <span class="note-formula">T<sub>(n+1)/2</sub></span> and <span class="note-formula">T<sub>(n+3)/2</sub></span>.</li>
              </ul>
            </li>
            <li><strong>Special Sums:</strong> <span class="note-formula">&Sigma; <sup>n</sup>C<sub>r</sub> = 2<sup>n</sup></span>; alternating sum <span class="note-formula">C<sub>0</sub> - C<sub>1</sub> + C<sub>2</sub> - ... = 0</span>; Even-index sum = Odd-index sum = <span class="note-formula">2<sup>n-1</sup></span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Term Independent of x</span>
          <p><strong>Problem:</strong> Find the term independent of <span class="note-formula">x</span> in <span class="note-formula">(2x<sup>2</sup> - 1/x)<sup>9</sup></span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">T<sub>r+1</sub> = <sup>9</sup>C<sub>r</sub> (2x<sup>2</sup>)<sup>9-r</sup> (-x<sup>-1</sup>)<sup>r</sup> = <sup>9</sup>C<sub>r</sub> 2<sup>9-r</sup> (-1)<sup>r</sup> x<sup>18 - 3r</sup></span>.</li>
            <li>For term independent of <span class="note-formula">x</span>, set <span class="note-formula">18 - 3r = 0 &rArr; r = 6</span>.</li>
            <li><span class="note-formula">T<sub>7</sub> = <sup>9</sup>C<sub>6</sub> 2<sup>3</sup> (-1)<sup>6</sup> = 84 &times; 8 = 672</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Divisibility Proof</span>
          <p><strong>Problem:</strong> Show that <span class="note-formula">9<sup>n+1</sup> - 8n - 9</span> is divisible by <span class="note-formula">64</span> for all positive integers <span class="note-formula">n</span>.</p>
          <p><strong>Solution:</strong> Write <span class="note-formula">9<sup>n+1</sup> = (1 + 8)<sup>n+1</sup> = 1 + <sup>n+1</sup>C<sub>1</sub>(8) + <sup>n+1</sup>C<sub>2</sub>(8<sup>2</sup>) + ... = 1 + 8(n + 1) + 64 k = 8n + 9 + 64k</span>. Hence <span class="note-formula">9<sup>n+1</sup> - 8n - 9 = 64k</span>, always divisible by <span class="note-formula">64</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Comparing (1.01)<sup>1000000</sup> vs 10000</span>
          <p><strong>Problem:</strong> Which is larger: <span class="note-formula">(1.01)<sup>1000000</sup></span> or <span class="note-formula">10,000</span>?</p>
          <p><strong>Solution:</strong> <span class="note-formula">(1 + 0.01)<sup>1000000</sup> = 1 + 1000000(0.01) + (positive terms) = 1 + 10,000 + ... &gt; 10,000</span>. So <span class="note-formula">(1.01)<sup>1000000</sup></span> is larger!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Index Trap</span>
          <ul>
            <li>For the <span class="note-formula">k</span>-th term, remember <span class="note-formula">r = k - 1</span> in <span class="note-formula">T<sub>r+1</sub></span>! For example, the 4th term uses <span class="note-formula"><sup>n</sup>C<sub>3</sub></span>, NOT <span class="note-formula"><sup>n</sup>C<sub>4</sub></span>.</li>
            <li>Distinguish <strong>coefficient of <span class="note-formula">x<sup>k</sup></span></strong> from <strong>binomial coefficient <span class="note-formula"><sup>n</sup>C<sub>r</sub></span></strong> (the former includes numerical powers like <span class="note-formula">2<sup>n-r</sup></span>).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "How many terms are there in the expansion of (x + y)^10 after combining like terms?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10" },
            { id: "b", text: "11" },
            { id: "c", text: "20" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "The binomial expansion of (a + b)^n contains exactly n + 1 terms; for n = 10, there are 11 terms.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the coefficient of x^5 in the expansion of (x + 3)^8:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "56 * 27 = 1512" },
            { id: "b", text: "56 * 9 = 504" },
            { id: "c", text: "28 * 27 = 756" },
            { id: "d", text: "56" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "T_(r+1) = C(8, r) x^(8-r) 3^r. Setting 8 - r = 5 gives r = 3. Coefficient = C(8, 3) * 3^3 = 56 * 27 = 1512.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about (1 + x)^n (n >= 1) are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The sum of all binomial coefficients C(n,0) + C(n,1) + ... + C(n,n) equals 2^n" },
            { id: "b", text: "If n is even, there is a unique middle term T_(n/2 + 1)" },
            { id: "c", text: "C(n,0) - C(n,1) + C(n,2) - ... + (-1)^n C(n,n) = 0" },
            { id: "d", text: "The middle term always has the smallest coefficient" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Setting x = 1 gives (a), setting x = -1 gives (c), and even n has n+1 (odd) terms with 1 middle term (b). Middle term(s) actually have the LARGEST binomial coefficient (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: When (a + b)^n is expanded for an odd positive integer n, there are two middle terms with equal binomial coefficients.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. For odd n, C(n, (n-1)/2) = C(n, (n+1)/2) by symmetry.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Sequences and Series",
      description:
        "Ch. 8 — Arithmetic & Geometric Progressions (AP & GP), infinite GP sum, inserting arithmetic and geometric means, and AM >= GM inequality.",
      htmlContent: `
        <h2>1. Learning Objectives & Progressions</h2>
        <p>In the rationalized Class 11 NCERT syllabus, Sequences and Series centres on <strong>Geometric Progressions (GP)</strong>, infinite geometric series, Geometric Means (GM), and the fundamental <strong>AM &ge; GM</strong> inequality (building on AP from Class 10).</p>
        <ul>
          <li>Compute the <span class="note-formula">n</span>-th term and sum of <span class="note-formula">n</span> terms of a GP, plus infinite GP sum for <span class="note-formula">|r| &lt; 1</span>.</li>
          <li>Insert <span class="note-formula">n</span> geometric means between two positive numbers.</li>
          <li>Prove and apply <span class="note-formula">AM &ge; GM</span> to find minimum values of positive algebraic sums.</li>
        </ul>

        <h2>2. AP, GP & Means Summary Table</h2>
        <table>
          <thead>
            <tr>
              <th>Progression</th>
              <th><span class="note-formula">n</span>-th Term</th>
              <th>Sum of <span class="note-formula">n</span> Terms (<span class="note-formula">S<sub>n</sub></span>)</th>
              <th>Mean between <span class="note-formula">a, b</span></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>AP (diff <span class="note-formula">d</span>)</td>
              <td><span class="note-formula">a + (n-1)d</span></td>
              <td><span class="note-formula">(n/2)[2a + (n-1)d]</span></td>
              <td><span class="note-formula">A = (a + b)/2</span></td>
            </tr>
            <tr>
              <td>GP (ratio <span class="note-formula">r &ne; 1</span>)</td>
              <td><span class="note-formula">a r<sup>n-1</sup></span></td>
              <td><span class="note-formula">a(r<sup>n</sup> - 1)/(r - 1)</span></td>
              <td><span class="note-formula">G = &radic;(ab)</span></td>
            </tr>
            <tr>
              <td>Infinite GP (<span class="note-formula">|r| &lt; 1</span>)</td>
              <td><span class="note-formula">a r<sup>n-1</sup> &rarr; 0</span></td>
              <td><span class="note-formula">S<sub>&infin;</sub> = a / (1 - r)</span></td>
              <td>—</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">The AM &ge; GM Inequality</span>
          <p>For any positive numbers <span class="note-formula">a, b &gt; 0</span>: <span class="note-formula">A - G = (a + b)/2 - &radic;(ab) = (&radic;a - &radic;b)<sup>2</sup> / 2 &ge; 0 &rArr; AM &ge; GM</span> (equality holds iff <span class="note-formula">a = b</span>).</p>
          <p>If AM and GM of two numbers are <span class="note-formula">A</span> and <span class="note-formula">G</span>, the numbers are roots of <span class="note-formula">x<sup>2</sup> - 2Ax + G<sup>2</sup> = 0</span>.</p>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Sum of 8 + 88 + 888 + ... to n terms</span>
          <p><strong>Problem:</strong> Find the sum of <span class="note-formula">8 + 88 + 888 + ...</span> to <span class="note-formula">n</span> terms.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Factor out 8 and multiply/divide by 9: <span class="note-formula">S<sub>n</sub> = (8/9)[9 + 99 + 999 + ...] = (8/9)[(10-1) + (10<sup>2</sup>-1) + ... + (10<sup>n</sup>-1)]</span>.</li>
            <li>Group powers of 10 (a GP with <span class="note-formula">a=10, r=10</span>) and <span class="note-formula">-1</span>'s: <span class="note-formula">S<sub>n</sub> = (8/9)[ 10(10<sup>n</sup> - 1)/9 - n ]</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Inserting Geometric Means</span>
          <p><strong>Problem:</strong> Insert 3 geometric means between <span class="note-formula">1</span> and <span class="note-formula">256</span>.</p>
          <p><strong>Solution:</strong> Let <span class="note-formula">1, G<sub>1</sub>, G<sub>2</sub>, G<sub>3</sub>, 256</span> be in GP (5 terms). Then <span class="note-formula">a<sub>5</sub> = 1 &middot; r<sup>4</sup> = 256 &rArr; r = &plusmn;4</span>. Taking <span class="note-formula">r = 4</span> gives <span class="note-formula">4, 16, 64</span> (or for <span class="note-formula">r = -4</span>: <span class="note-formula">-4, 16, -64</span>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Finding Numbers from AM & GM</span>
          <p><strong>Problem:</strong> If the AM and GM of two positive numbers are 10 and 8 respectively, find the numbers.</p>
          <p><strong>Solution:</strong> Quadratic equation is <span class="note-formula">x<sup>2</sup> - 2(10)x + 8<sup>2</sup> = 0 &rArr; x<sup>2</sup> - 20x + 64 = 0 &rArr; (x - 4)(x - 16) = 0</span>. The numbers are <strong>4 and 16</strong>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Caution!</span>
          <ul>
            <li>The infinite GP formula <span class="note-formula">a/(1 - r)</span> is ONLY valid when <span class="note-formula">|r| &lt; 1</span>!</li>
            <li>In a GP, symmetric terms from the ends have equal products: <span class="note-formula">G<sub>1</sub> G<sub>n</sub> = G<sub>2</sub> G<sub>n-1</sub> = ab</span>, so the product of <span class="note-formula">n</span> GMs between <span class="note-formula">a</span> and <span class="note-formula">b</span> is <span class="note-formula">(ab)<sup>n/2</sup></span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the sum of the infinite geometric series 1 + 1/3 + 1/9 + 1/27 + ...?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4/3" },
            { id: "b", text: "3/2" },
            { id: "c", text: "2" },
            { id: "d", text: "3" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Here a = 1 and r = 1/3 (|r| < 1). S_inf = a / (1 - r) = 1 / (1 - 1/3) = 3/2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If x > 0, what is the minimum possible value of 4x + 9/x?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6" },
            { id: "b", text: "12" },
            { id: "c", text: "13" },
            { id: "d", text: "36" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By AM >= GM on positive terms 4x and 9/x: (4x + 9/x)/2 >= sqrt(4x * 9/x) = sqrt(36) = 6 => 4x + 9/x >= 12 (achieved at x = 3/2).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are true for three positive real numbers a, b, c in Geometric Progression (GP)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "b^2 = ac" },
            { id: "b", text: "log a, log b, log c are in Arithmetic Progression" },
            { id: "c", text: "1/a, 1/b, 1/c are also in GP" },
            { id: "d", text: "a + b = 2c" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "In GP: b^2 = ac (a), taking logs gives 2 log b = log a + log c so logs are in AP (b), and reciprocals have common ratio 1/r so they form a GP (c). (d) is false.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: For two distinct positive numbers a and b, their Arithmetic Mean is always strictly greater than their Geometric Mean.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. AM - GM = (sqrt(a) - sqrt(b))^2 / 2 > 0 whenever a != b.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Straight Lines",
      description:
        "Ch. 9 — Slope of a line, angle between two lines, five standard forms of line equations, distance of a point from a line, and distance between parallel lines.",
      htmlContent: `
        <h2>1. Learning Objectives & Linear Coordinate Geometry</h2>
        <p>Connecting algebra and geometry, every first-degree equation <span class="note-formula">Ax + By + C = 0</span> represents a straight line in the plane. Mastering all standard line forms lets you convert and solve intersection, perpendicularity, and distance problems effortlessly.</p>
        <ul>
          <li>Compute slope <span class="note-formula">m = tan &theta; = (y<sub>2</sub> - y<sub>1</sub>)/(x<sub>2</sub> - x<sub>1</sub>)</span> and test collinearity, parallelism, and perpendicularity.</li>
          <li>Find the acute angle between two lines using <span class="note-formula">tan &theta; = |(m<sub>2</sub> - m<sub>1</sub>)/(1 + m<sub>1</sub>m<sub>2</sub>)|</span>.</li>
          <li>Write lines in Point-Slope, Two-Point, Slope-Intercept, Intercept, Normal, and General forms.</li>
          <li>Compute perpendicular distance from a point to a line and between two parallel lines.</li>
        </ul>

        <h2>2. Five Forms of a Straight Line & Distance Formulas</h2>
        <table>
          <thead>
            <tr>
              <th>Form Name</th>
              <th>Equation</th>
              <th>Meaning of Parameters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Point-Slope</td>
              <td><span class="note-formula">y - y<sub>1</sub> = m(x - x<sub>1</sub>)</span></td>
              <td>Passes through <span class="note-formula">(x<sub>1</sub>, y<sub>1</sub>)</span> with slope <span class="note-formula">m</span></td>
            </tr>
            <tr>
              <td>Slope-Intercept</td>
              <td><span class="note-formula">y = mx + c</span></td>
              <td>Slope <span class="note-formula">m</span>, y-intercept <span class="note-formula">c</span></td>
            </tr>
            <tr>
              <td>Intercept Form</td>
              <td><span class="note-formula">x/a + y/b = 1</span></td>
              <td>x-intercept <span class="note-formula">a</span>, y-intercept <span class="note-formula">b</span></td>
            </tr>
            <tr>
              <td>Normal Form</td>
              <td><span class="note-formula">x cos &omega; + y sin &omega; = p</span></td>
              <td>Perp. from origin has length <span class="note-formula">p &ge; 0</span> at angle <span class="note-formula">&omega;</span></td>
            </tr>
            <tr>
              <td>General Form</td>
              <td><span class="note-formula">Ax + By + C = 0</span></td>
              <td>Slope <span class="note-formula">m = -A/B</span> (<span class="note-formula">B &ne; 0</span>)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Angle & Distance Formulas</span>
          <ul>
            <li><strong>Parallel:</strong> <span class="note-formula">m<sub>1</sub> = m<sub>2</sub></span>. <strong>Perpendicular:</strong> <span class="note-formula">m<sub>1</sub> m<sub>2</sub> = -1</span>.</li>
            <li><strong>Point-to-Line Distance:</strong> Distance of <span class="note-formula">(x<sub>1</sub>, y<sub>1</sub>)</span> from <span class="note-formula">Ax + By + C = 0</span> is <span class="note-formula">d = |Ax<sub>1</sub> + By<sub>1</sub> + C| / &radic;(A<sup>2</sup> + B<sup>2</sup>)</span>.</li>
            <li><strong>Parallel Lines Distance:</strong> Between <span class="note-formula">Ax + By + C<sub>1</sub> = 0</span> and <span class="note-formula">Ax + By + C<sub>2</sub> = 0</span> is <span class="note-formula">d = |C<sub>1</sub> - C<sub>2</sub>| / &radic;(A<sup>2</sup> + B<sup>2</sup>)</span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Lines at 45&deg; to a Given Line</span>
          <p><strong>Problem:</strong> Find the slopes of lines passing through <span class="note-formula">(3, 2)</span> that make an angle of <span class="note-formula">45&deg;</span> with the line <span class="note-formula">x - 2y = 3</span>.</p>
          <p><strong>Solution:</strong> Slope of given line <span class="note-formula">m<sub>1</sub> = 1/2</span>. Set <span class="note-formula">| (m - 1/2) / (1 + m/2) | = tan 45&deg; = 1</span> &rArr; <span class="note-formula">(2m - 1)/(2 + m) = &plusmn;1</span> &rArr; <span class="note-formula">m = 3</span> or <span class="note-formula">m = -1/3</span>. Equations: <span class="note-formula">3x - y - 7 = 0</span> and <span class="note-formula">x + 3y - 9 = 0</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Foot of Perpendicular</span>
          <p><strong>Problem:</strong> Find the coordinates of the foot of the perpendicular from <span class="note-formula">(-1, 3)</span> to the line <span class="note-formula">3x - 4y - 16 = 0</span>.</p>
          <p><strong>Solution:</strong> Using the direct formula <span class="note-formula">(h - x<sub>1</sub>)/A = (k - y<sub>1</sub>)/B = -(Ax<sub>1</sub> + By<sub>1</sub> + C)/(A<sup>2</sup> + B<sup>2</sup>)</span>: <span class="note-formula">(h + 1)/3 = (k - 3)/(-4) = -(3(-1) - 4(3) - 16)/(9 + 16) = 31/25</span> &rArr; <span class="note-formula">h = 68/25, k = -49/25</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Distance Between Parallel Lines</span>
          <p><strong>Problem:</strong> Find the distance between <span class="note-formula">3x - 4y + 7 = 0</span> and <span class="note-formula">6x - 8y - 11 = 0</span>.</p>
          <p><strong>Solution:</strong> First match the coefficients of <span class="note-formula">x</span> and <span class="note-formula">y</span>! Divide the second equation by 2: <span class="note-formula">3x - 4y - 5.5 = 0</span>. Now <span class="note-formula">d = |7 - (-5.5)| / &radic;(3<sup>2</sup> + (-4)<sup>2</sup>) = 12.5 / 5 = 2.5 units</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Coefficient Alignment Trap</span>
          <ul>
            <li>Never apply <span class="note-formula">|C<sub>1</sub> - C<sub>2</sub>| / &radic;(A<sup>2</sup> + B<sup>2</sup>)</span> until you make the <span class="note-formula">x</span> and <span class="note-formula">y</span> coefficients <strong>identical</strong> in both parallel line equations!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the perpendicular distance from the point (3, -5) to the line 3x - 4y - 26 = 0?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3/5" },
            { id: "b", text: "11/5" },
            { id: "c", text: "3" },
            { id: "d", text: "7/5" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "d = |3(3) - 4(-5) - 26| / sqrt(3^2 + (-4)^2) = |9 + 20 - 26| / 5 = 3/5.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Find the equation of a line passing through (2, 2) whose x and y intercepts sum to 9 (with positive intercepts):",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "x/6 + y/3 = 1 or x/3 + y/6 = 1" },
            { id: "b", text: "x/4 + y/5 = 1" },
            { id: "c", text: "x/2 + y/7 = 1" },
            { id: "d", text: "x/1 + y/8 = 1" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "x/a + y/(9-a) = 1 passing through (2,2) => 2/a + 2/(9-a) = 1 => 18 = a(9-a) => a^2 - 9a + 18 = 0 => a = 6 or 3, giving b = 3 or 6.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are true about the line 3x + 4y - 12 = 0?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Its slope is -3/4" },
            { id: "b", text: "It forms a triangle of area 6 sq. units with the coordinate axes" },
            { id: "c", text: "Its perpendicular distance from the origin is 12/5" },
            { id: "d", text: "It is parallel to 4x - 3y = 5" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Slope = -3/4 (a). Intercepts are a=4, b=3 => triangle area = 1/2 * 4 * 3 = 6 (b). Distance from (0,0) = 12/5 (c). 4x - 3y = 5 has slope 4/3, so it is PERPENDICULAR, not parallel (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Two vertical lines in the coordinate plane are perpendicular because neither has a defined slope.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Both vertical lines are parallel to the y-axis and therefore parallel to each other.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Conic Sections",
      description:
        "Ch. 10 — Sections of a cone, Circles, Parabolas, Ellipses, and Hyperbolas: standard equations, foci, vertices, eccentricity, directrix, and latus rectum.",
      htmlContent: `
        <h2>1. Learning Objectives & Conic Geometry</h2>
        <p>Slicing a double-napped right circular cone with a plane produces the four classical conics: <strong>Circle</strong>, <strong>Parabola</strong> (<span class="note-formula">e = 1</span>), <strong>Ellipse</strong> (<span class="note-formula">0 &lt; e &lt; 1</span>), and <strong>Hyperbola</strong> (<span class="note-formula">e &gt; 1</span>). These curves describe planetary orbits, parabolic antennas, and whispering galleries.</p>
        <ul>
          <li>Find centre and radius of a circle from standard and general equations.</li>
          <li>Extract vertex, focus, axis, directrix, and latus rectum of parabolas.</li>
          <li>Determine major/minor axes, foci, eccentricity, and latus rectum of ellipses and hyperbolas.</li>
        </ul>

        <h2>2. Complete Conic Sections Master Table</h2>
        <table>
          <thead>
            <tr>
              <th>Conic</th>
              <th>Standard Equation</th>
              <th>Foci &amp; Eccentricity</th>
              <th>Latus Rectum</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Circle</td>
              <td><span class="note-formula">(x - h)<sup>2</sup> + (y - k)<sup>2</sup> = r<sup>2</sup></span></td>
              <td>Centre <span class="note-formula">(h, k)</span>, <span class="note-formula">e = 0</span></td>
              <td>—</td>
            </tr>
            <tr>
              <td>Parabola (right)</td>
              <td><span class="note-formula">y<sup>2</sup> = 4ax</span></td>
              <td>Focus <span class="note-formula">(a, 0)</span>, Directrix <span class="note-formula">x = -a</span>, <span class="note-formula">e = 1</span></td>
              <td><span class="note-formula">4a</span></td>
            </tr>
            <tr>
              <td>Ellipse (<span class="note-formula">a &gt; b</span>)</td>
              <td><span class="note-formula">x<sup>2</sup>/a<sup>2</sup> + y<sup>2</sup>/b<sup>2</sup> = 1</span></td>
              <td><span class="note-formula">c = &radic;(a<sup>2</sup> - b<sup>2</sup>)</span>, Foci <span class="note-formula">(&plusmn;c, 0)</span>, <span class="note-formula">e = c/a &lt; 1</span></td>
              <td><span class="note-formula">2b<sup>2</sup> / a</span></td>
            </tr>
            <tr>
              <td>Hyperbola</td>
              <td><span class="note-formula">x<sup>2</sup>/a<sup>2</sup> - y<sup>2</sup>/b<sup>2</sup> = 1</span></td>
              <td><span class="note-formula">c = &radic;(a<sup>2</sup> + b<sup>2</sup>)</span>, Foci <span class="note-formula">(&plusmn;c, 0)</span>, <span class="note-formula">e = c/a &gt; 1</span></td>
              <td><span class="note-formula">2b<sup>2</sup> / a</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">General Circle & Focal Properties</span>
          <ul>
            <li><strong>General Circle:</strong> <span class="note-formula">x<sup>2</sup> + y<sup>2</sup> + 2gx + 2fy + c = 0</span> has centre <span class="note-formula">(-g, -f)</span> and radius <span class="note-formula">r = &radic;(g<sup>2</sup> + f<sup>2</sup> - c)</span>.</li>
            <li><strong>Ellipse Focal Sum:</strong> <span class="note-formula">PF<sub>1</sub> + PF<sub>2</sub> = 2a</span> (constant = major axis).</li>
            <li><strong>Hyperbola Focal Difference:</strong> <span class="note-formula">|PF<sub>1</sub> - PF<sub>2</sub>| = 2a</span> (constant = transverse axis).</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Circle Centre & Radius by Completing the Square</span>
          <p><strong>Problem:</strong> Find the centre and radius of <span class="note-formula">2x<sup>2</sup> + 2y<sup>2</sup> - 4x + 8y - 8 = 0</span>.</p>
          <p><strong>Solution:</strong> First divide by 2: <span class="note-formula">x<sup>2</sup> + y<sup>2</sup> - 2x + 4y - 4 = 0</span>. Comparing with <span class="note-formula">2g = -2, 2f = 4, c = -4</span>: Centre <span class="note-formula">(-g, -f) = (1, -2)</span>; Radius <span class="note-formula">r = &radic;(1<sup>2</sup> + (-2)<sup>2</sup> - (-4)) = &radic;9 = 3</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Analysing a Vertical Ellipse</span>
          <p><strong>Problem:</strong> For <span class="note-formula">16x<sup>2</sup> + 9y<sup>2</sup> = 144</span>, find vertices, foci, eccentricity, and latus rectum.</p>
          <p><strong>Solution:</strong> Divide by 144: <span class="note-formula">x<sup>2</sup>/9 + y<sup>2</sup>/16 = 1</span>. Larger denominator is under <span class="note-formula">y<sup>2</sup></span>, so major axis is vertical with <span class="note-formula">a = 4, b = 3</span>! <span class="note-formula">c = &radic;(16 - 9) = &radic;7</span>. Vertices: <span class="note-formula">(0, &plusmn;4)</span>; Foci: <span class="note-formula">(0, &plusmn;&radic;7)</span>; <span class="note-formula">e = &radic;7 / 4</span>; Latus rectum = <span class="note-formula">2(9)/4 = 9/2</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Building a Hyperbola Equation</span>
          <p><strong>Problem:</strong> Find the equation of the hyperbola with foci <span class="note-formula">(0, &plusmn;5)</span> and transverse axis length <span class="note-formula">6</span>.</p>
          <p><strong>Solution:</strong> Foci on y-axis &rArr; <span class="note-formula">y<sup>2</sup>/a<sup>2</sup> - x<sup>2</sup>/b<sup>2</sup> = 1</span>. <span class="note-formula">2a = 6 &rArr; a = 3</span>; <span class="note-formula">c = 5</span>; <span class="note-formula">b<sup>2</sup> = c<sup>2</sup> - a<sup>2</sup> = 25 - 9 = 16</span>. Equation: <span class="note-formula">y<sup>2</sup>/9 - x<sup>2</sup>/16 = 1</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Ellipse vs Hyperbola a &amp; b Convention</span>
          <ul>
            <li>In an <strong>Ellipse</strong>, <span class="note-formula">a<sup>2</sup></span> is ALWAYS the <em>larger</em> denominator (if under <span class="note-formula">y<sup>2</sup></span>, foci lie on the y-axis!).</li>
            <li>In a <strong>Hyperbola</strong>, <span class="note-formula">a<sup>2</sup></span> is ALWAYS the denominator of the <em>positive</em> term (even if <span class="note-formula">a &lt; b</span>!).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Conic Sections — Quick Identification & Formula Sheet",
          description: "Compare Circle, Parabola, Ellipse, and Hyperbola parameters side-by-side.",
          htmlContent: `
            <h2>Conic Sections Rapid Reference</h2>
            <ul>
              <li><strong>Circle:</strong> <span class="note-formula">x<sup>2</sup> + y<sup>2</sup> + 2gx + 2fy + c = 0</span> &rArr; Centre <span class="note-formula">(-g, -f)</span>, <span class="note-formula">r = &radic;(g<sup>2</sup>+f<sup>2</sup>-c)</span>.</li>
              <li><strong>4 Parabolas:</strong> <span class="note-formula">y<sup>2</sup>=4ax</span> (right), <span class="note-formula">y<sup>2</sup>=-4ax</span> (left), <span class="note-formula">x<sup>2</sup>=4ay</span> (up), <span class="note-formula">x<sup>2</sup>=-4ay</span> (down).</li>
              <li><strong>Ellipse vs Hyperbola:</strong> Ellipse <span class="note-formula">c<sup>2</sup> = a<sup>2</sup> - b<sup>2</sup></span>; Hyperbola <span class="note-formula">c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup></span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What are the focus and directrix of the parabola x^2 = -16y?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Focus (0, -4), Directrix y = 4" },
            { id: "b", text: "Focus (-4, 0), Directrix x = 4" },
            { id: "c", text: "Focus (0, 4), Directrix y = -4" },
            { id: "d", text: "Focus (0, -16), Directrix y = 16" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Compare with x^2 = -4ay (opens downward): 4a = 16 => a = 4. Focus is (0, -a) = (0, -4) and directrix is y = a = 4.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "For the hyperbola 9y^2 - 4x^2 = 36, find the eccentricity e:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "sqrt(5) / 2" },
            { id: "b", text: "sqrt(13) / 2" },
            { id: "c", text: "sqrt(13) / 3" },
            { id: "d", text: "5 / 3" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Divide by 36: y^2/4 - x^2/9 = 1. Positive term gives a^2 = 4 (a = 2), negative term gives b^2 = 9. c = sqrt(4 + 9) = sqrt(13), so e = c/a = sqrt(13)/2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are true for the ellipse x^2/25 + y^2/9 = 1?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Its foci are at (+-4, 0)" },
            { id: "b", text: "Its eccentricity is 4/5" },
            { id: "c", text: "The length of its latus rectum is 18/5" },
            { id: "d", text: "The sum of focal distances for any point on it is 8" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "a = 5, b = 3 => c = sqrt(25 - 9) = 4, so foci (+-4, 0) (a), e = 4/5 (b), LR = 2b^2/a = 18/5 (c). Sum of focal distances = 2a = 10, not 8 (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The equation x^2 + y^2 - 6x + 4y + 20 = 0 represents a real circle of radius sqrt(7).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. g = -3, f = 2, c = 20 => g^2 + f^2 - c = 9 + 4 - 20 = -7 < 0, so it represents an imaginary circle (no real points).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Introduction to Three Dimensional Geometry",
      description:
        "Ch. 11 — Coordinate axes & planes in 3D space, eight octants sign table, 3D distance formula, and section formula (internal & external division).",
      htmlContent: `
        <h2>1. Learning Objectives & 3D Space</h2>
        <p>Locating points in 3D space requires three mutually perpendicular coordinate axes (<span class="note-formula">X, Y, Z</span>) intersecting at the origin <span class="note-formula">O(0, 0, 0)</span>, dividing space into <strong>8 octants</strong>.</p>
        <ul>
          <li>Identify octant signs and equations of coordinate axes and coordinate planes.</li>
          <li>Compute distances between 3D points and verify right triangles, isosceles triangles, or collinearity.</li>
          <li>Apply the 3D section formula (internal and external) and centroid of a triangle/tetrahedron.</li>
        </ul>

        <h2>2. Octants, Axes, Planes & Core Formulas</h2>
        <table>
          <thead>
            <tr>
              <th>Coordinate Plane / Axis</th>
              <th>Condition / Coordinates</th>
              <th>Distance of <span class="note-formula">P(x, y, z)</span> from it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">xy</span>-plane (<span class="note-formula">z = 0</span>)</td>
              <td>Points <span class="note-formula">(x, y, 0)</span></td>
              <td><span class="note-formula">|z|</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">yz</span>-plane (<span class="note-formula">x = 0</span>)</td>
              <td>Points <span class="note-formula">(0, y, z)</span></td>
              <td><span class="note-formula">|x|</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">xz</span>-plane (<span class="note-formula">y = 0</span>)</td>
              <td>Points <span class="note-formula">(x, 0, z)</span></td>
              <td><span class="note-formula">|y|</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">x</span>-axis (<span class="note-formula">y = 0, z = 0</span>)</td>
              <td>Points <span class="note-formula">(x, 0, 0)</span></td>
              <td><span class="note-formula">&radic;(y<sup>2</sup> + z<sup>2</sup>)</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">3D Distance & Section Formulas</span>
          <ul>
            <li><strong>Distance:</strong> <span class="note-formula">PQ = &radic;[(x<sub>2</sub> - x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> - y<sub>1</sub>)<sup>2</sup> + (z<sub>2</sub> - z<sub>1</sub>)<sup>2</sup>]</span>.</li>
            <li><strong>Internal Division (<span class="note-formula">m : n</span>):</strong> <span class="note-formula">( (mx<sub>2</sub> + nx<sub>1</sub>)/(m + n), (my<sub>2</sub> + ny<sub>1</sub>)/(m + n), (mz<sub>2</sub> + nz<sub>1</sub>)/(m + n) )</span>.</li>
            <li><strong>Centroid of Triangle:</strong> <span class="note-formula">( (x<sub>1</sub>+x<sub>2</sub>+x<sub>3</sub>)/3, (y<sub>1</sub>+y<sub>2</sub>+y<sub>3</sub>)/3, (z<sub>1</sub>+z<sub>2</sub>+z<sub>3</sub>)/3 )</span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Ratio in Which a Coordinate Plane Divides a Segment</span>
          <p><strong>Problem:</strong> Find the ratio in which the <span class="note-formula">yz</span>-plane divides the line segment joining <span class="note-formula">A(4, 8, 10)</span> and <span class="note-formula">B(6, 10, -8)</span>.</p>
          <p><strong>Solution:</strong> Let the ratio be <span class="note-formula">k : 1</span>. On the <span class="note-formula">yz</span>-plane, <span class="note-formula">x = 0</span> &rArr; <span class="note-formula">(6k + 4)/(k + 1) = 0 &rArr; k = -2/3</span>. Negative sign indicates <strong>external division in the ratio 2 : 3</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Testing Collinearity via Distances or Section</span>
          <p><strong>Problem:</strong> Verify whether <span class="note-formula">P(-2, 3, 5)</span>, <span class="note-formula">Q(1, 2, 3)</span>, and <span class="note-formula">R(7, 0, -1)</span> are collinear.</p>
          <p><strong>Solution:</strong> <span class="note-formula">PQ = &radic;(9 + 1 + 4) = &radic;14</span>; <span class="note-formula">QR = &radic;(36 + 4 + 16) = &radic;56 = 2&radic;14</span>; <span class="note-formula">PR = &radic;(81 + 9 + 36) = &radic;126 = 3&radic;14</span>. Since <span class="note-formula">PQ + QR = PR</span>, the points are collinear!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Equidistant Locus in 3D</span>
          <p><strong>Problem:</strong> Find the equation of the set of points equidistant from <span class="note-formula">A(1, 2, 3)</span> and <span class="note-formula">B(3, 2, -1)</span>.</p>
          <p><strong>Solution:</strong> Set <span class="note-formula">PA<sup>2</sup> = PB<sup>2</sup></span>: <span class="note-formula">(x-1)<sup>2</sup> + (y-2)<sup>2</sup> + (z-3)<sup>2</sup> = (x-3)<sup>2</sup> + (y-2)<sup>2</sup> + (z+1)<sup>2</sup></span>. Expanding and cancelling <span class="note-formula">x<sup>2</sup>, y<sup>2</sup>, z<sup>2</sup></span> gives <span class="note-formula">4x - 8z - 4 = 0 &rArr; x - 2z - 1 = 0</span> (the perpendicular bisector plane!).</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Distance from an Axis vs Plane</span>
          <ul>
            <li>Distance of <span class="note-formula">(3, 4, 5)</span> from the <strong>xy-plane</strong> is <span class="note-formula">|z| = 5</span>, whereas its distance from the <strong>z-axis</strong> is <span class="note-formula">&radic;(3<sup>2</sup> + 4<sup>2</sup>) = 5</span>, and from the <strong>x-axis</strong> is <span class="note-formula">&radic;(4<sup>2</sup> + 5<sup>2</sup>) = &radic;41</span>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the perpendicular distance of the point P(3, -4, 12) from the x-axis?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3" },
            { id: "b", text: "5" },
            { id: "c", text: "13" },
            { id: "d", text: "4 sqrt(10)" },
          ],
          correctAnswers: ["d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Foot on x-axis is (3, 0, 0). Distance = sqrt(y^2 + z^2) = sqrt((-4)^2 + 12^2) = sqrt(16 + 144) = sqrt(160) = 4 sqrt(10).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In which octant does the point (-3, 1, -2) lie? (Using NCERT octant numbering I-IV for z > 0 and V-VIII for z < 0)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "II" },
            { id: "b", text: "VI" },
            { id: "c", text: "VII" },
            { id: "d", text: "VIII" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(-, +) in xy corresponds to Quadrant II; with z < 0, adding 4 gives Octant VI (-, +, -).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about 3D coordinate geometry are true?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Any point on the xz-plane has y-coordinate equal to 0" },
            { id: "b", text: "Any point on the z-axis has x = 0 and y = 0" },
            { id: "c", text: "The centroid of triangle ABC with A(1,2,3), B(2,4,0), C(3,0,6) is (2, 2, 3)" },
            { id: "d", text: "Distance of (a, b, c) from yz-plane is sqrt(b^2 + c^2)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) ((1+2+3)/3=2, (2+4+0)/3=2, (3+0+6)/3=3) are correct. Distance from the yz-plane (x=0) is simply |x| = |a| (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: If a point R divides segment PQ in ratio k : 1 and k turns out to be negative, then R divides PQ externally.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Using the internal division formula with ratio k : 1 yields k < 0 whenever the point lies outside segment PQ (external division).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Limits and Derivatives",
      description:
        "Ch. 12 — Intuitive limits, left/right-hand limits, polynomial/algebraic/trigonometric limit laws, first-principle derivatives, product & quotient rules.",
      htmlContent: `
        <h2>1. Learning Objectives & Gateway to Calculus</h2>
        <p>Calculus studies instantaneous rates of change. Class 11 introduces the two fundamental pillars: <strong>Limits</strong> (approaching a target without necessarily touching it) and <strong>Derivatives</strong> (slopes of tangent lines, velocities, and marginal rates).</p>
        <ul>
          <li>Evaluate algebraic and trigonometric limits including <span class="note-formula">0/0</span> indeterminate forms.</li>
          <li>Check existence of a limit via Left-Hand Limit (<span class="note-formula">LHL</span>) and Right-Hand Limit (<span class="note-formula">RHL</span>).</li>
          <li>Differentiate functions from First Principles and apply Sum, Product, and Quotient rules fluently.</li>
        </ul>

        <h2>2. Standard Limits & Derivative Formulas</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Standard Limits</span>
          <ul>
            <li><span class="note-formula">lim<sub>x&rarr;a</sub> (x<sup>n</sup> - a<sup>n</sup>)/(x - a) = n a<sup>n-1</sup></span></li>
            <li><span class="note-formula">lim<sub>x&rarr;0</sub> (sin x)/x = 1</span> ; <span class="note-formula">lim<sub>x&rarr;0</sub> (tan x)/x = 1</span> ; <span class="note-formula">lim<sub>x&rarr;0</sub> (1 - cos x)/x<sup>2</sup> = &frac12;</span> (<span class="note-formula">x</span> in <strong>radians</strong>!)</li>
            <li><strong>First Principle Derivative:</strong> <span class="note-formula">f'(x) = lim<sub>h&rarr;0</sub> [f(x + h) - f(x)] / h</span></li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Function <span class="note-formula">f(x)</span></th>
              <th>Derivative <span class="note-formula">f'(x)</span></th>
              <th>Rule / Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">x<sup>n</sup></span></td>
              <td><span class="note-formula">n x<sup>n-1</sup></span></td>
              <td>Valid for all real <span class="note-formula">n</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">sin x</span> / <span class="note-formula">cos x</span></td>
              <td><span class="note-formula">cos x</span> / <span class="note-formula">-sin x</span></td>
              <td><span class="note-formula">x</span> in radians</td>
            </tr>
            <tr>
              <td><span class="note-formula">tan x</span> / <span class="note-formula">cot x</span></td>
              <td><span class="note-formula">sec<sup>2</sup> x</span> / <span class="note-formula">-cosec<sup>2</sup> x</span></td>
              <td>Co-functions have <span class="note-formula">-</span> sign</td>
            </tr>
            <tr>
              <td><span class="note-formula">sec x</span> / <span class="note-formula">cosec x</span></td>
              <td><span class="note-formula">sec x tan x</span> / <span class="note-formula">-cosec x cot x</span></td>
              <td>—</td>
            </tr>
            <tr>
              <td>Product <span class="note-formula">(u &middot; v)'</span> &amp; Quotient <span class="note-formula">(u/v)'</span></td>
              <td><span class="note-formula">u'v + uv'</span> ; <span class="note-formula">(v u' - u v')/v<sup>2</sup></span></td>
              <td>Leibniz rules</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Trigonometric & Rationalization Limits</span>
          <p><strong>Problem:</strong> Evaluate (i) <span class="note-formula">lim<sub>x&rarr;0</sub> (1 - cos 4x) / x<sup>2</sup></span> and (ii) <span class="note-formula">lim<sub>x&rarr;0</sub> [&radic;(1 + x) - 1] / x</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">1 - cos 4x = 2 sin<sup>2</sup>(2x)</span>. So limit = <span class="note-formula">lim<sub>x&rarr;0</sub> 2 [sin(2x)/(2x)]<sup>2</sup> &times; 4 = 2(1)<sup>2</sup>(4) = 8</span>.</li>
            <li>Multiply by conjugate <span class="note-formula">&radic;(1 + x) + 1</span>: <span class="note-formula">lim<sub>x&rarr;0</sub> [(1 + x) - 1] / [x(&radic;(1+x) + 1)] = 1 / (1 + 1) = 1/2</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Derivative from First Principles</span>
          <p><strong>Problem:</strong> Find the derivative of <span class="note-formula">f(x) = sin x</span> using first principles.</p>
          <p><strong>Solution:</strong> <span class="note-formula">f'(x) = lim<sub>h&rarr;0</sub> [sin(x+h) - sin x]/h = lim<sub>h&rarr;0</sub> [2 cos(x + h/2) sin(h/2)] / h = lim<sub>h&rarr;0</sub> cos(x + h/2) &middot; [sin(h/2)/(h/2)] = cos x &middot; 1 = cos x</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Quotient Rule Differentiation</span>
          <p><strong>Problem:</strong> Differentiate <span class="note-formula">y = (x + cos x) / tan x</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">dy/dx = [tan x (1 - sin x) - (x + cos x) sec<sup>2</sup> x] / tan<sup>2</sup> x</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Degree vs Radian Trap</span>
          <ul>
            <li><span class="note-formula">lim<sub>x&rarr;0</sub> (sin x&deg;)/x</span> is NOT 1! Convert degrees to radians: <span class="note-formula">x&deg; = &pi;x/180</span>, so the limit is <span class="note-formula">&pi;/180</span>!</li>
            <li>For piecewise functions at a junction <span class="note-formula">x = a</span>, always verify <span class="note-formula">LHL = RHL</span> before concluding the limit exists.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Evaluate lim (x -> 0) (sin 5x) / (tan 3x):",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "3/5" },
            { id: "c", text: "5/3" },
            { id: "d", text: "0" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Divide numerator and denominator by x: [5 * (sin 5x)/(5x)] / [3 * (tan 3x)/(3x)] -> (5 * 1)/(3 * 1) = 5/3.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If f(x) = x^2 * sin x, what is f'(x)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2x cos x" },
            { id: "b", text: "2x sin x + x^2 cos x" },
            { id: "c", text: "2x sin x - x^2 cos x" },
            { id: "d", text: "x^2 cos x" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By Product Rule: (x^2)' sin x + x^2 (sin x)' = 2x sin x + x^2 cos x.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following limits exist and equal a finite real number?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "lim (x -> 0) |x| / x" },
            { id: "b", text: "lim (x -> 2) (x^3 - 8) / (x - 2)" },
            { id: "c", text: "lim (x -> 0) (1 - cos x) / x^2" },
            { id: "d", text: "lim (x -> 0) x * sin(1/x)" },
          ],
          correctAnswers: ["b", "c", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(b) equals 3(2^2) = 12; (c) equals 1/2; (d) equals 0 by Squeeze Theorem. For (a), LHL = -1 != RHL = +1, so the limit does NOT exist.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The derivative of a constant function f(x) = pi^2 + e^3 with respect to x is 2 pi + 3 e^2.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. pi^2 + e^3 has no x-dependence; it is a constant, so its derivative with respect to x is 0.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Statistics",
      description:
        "Ch. 13 — Measures of dispersion: Range, Mean Deviation about Mean & Median, Variance, Standard Deviation, and effect of linear scaling on variance.",
      htmlContent: `
        <h2>1. Learning Objectives & Measures of Dispersion</h2>
        <p>Two datasets can have the exact same mean (<span class="note-formula">50</span>) yet completely different spreads (e.g., <span class="note-formula">{49, 50, 51}</span> vs <span class="note-formula">{0, 50, 100}</span>). Statistics in Class 11 measures scatter systematically via Mean Deviation, Variance, and Standard Deviation.</p>
        <ul>
          <li>Compute Mean Deviation about Mean (<span class="note-formula">MD(x&#772;)</span>) and about Median (<span class="note-formula">MD(M)</span>) for ungrouped and grouped data.</li>
          <li>Compute Variance (<span class="note-formula">&sigma;<sup>2</sup></span>) and Standard Deviation (<span class="note-formula">&sigma;</span>) using direct and shortcut formulas.</li>
          <li>Apply shift and scale invariance rules to transform variance and SD instantly.</li>
        </ul>

        <h2>2. Dispersion Formulas & Scaling Laws</h2>
        <table>
          <thead>
            <tr>
              <th>Measure</th>
              <th>Ungrouped Data (<span class="note-formula">N</span> values)</th>
              <th>Grouped Data (<span class="note-formula">N = &Sigma;f<sub>i</sub></span>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mean Deviation about <span class="note-formula">A</span> (Mean/Median)</td>
              <td><span class="note-formula">(&Sigma;|x<sub>i</sub> - A|) / N</span></td>
              <td><span class="note-formula">(&Sigma; f<sub>i</sub>|x<sub>i</sub> - A|) / N</span></td>
            </tr>
            <tr>
              <td>Variance (<span class="note-formula">&sigma;<sup>2</sup></span>) — Direct</td>
              <td><span class="note-formula">&Sigma;(x<sub>i</sub> - x&#772;)<sup>2</sup> / N</span></td>
              <td><span class="note-formula">&Sigma; f<sub>i</sub>(x<sub>i</sub> - x&#772;)<sup>2</sup> / N</span></td>
            </tr>
            <tr>
              <td>Variance (<span class="note-formula">&sigma;<sup>2</sup></span>) — Shortcut</td>
              <td><span class="note-formula">(&Sigma;x<sub>i</sub><sup>2</sup>)/N - (x&#772;)<sup>2</sup></span></td>
              <td><span class="note-formula">(&Sigma; f<sub>i</sub>x<sub>i</sub><sup>2</sup>)/N - (x&#772;)<sup>2</sup></span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Change of Origin & Scale Rules</span>
          <p>If every observation <span class="note-formula">x<sub>i</sub></span> is transformed to <span class="note-formula">y<sub>i</sub> = a x<sub>i</sub> + b</span>:</p>
          <ul>
            <li><strong>Mean:</strong> <span class="note-formula">y&#772; = a x&#772; + b</span> (affected by BOTH shift <span class="note-formula">b</span> and scale <span class="note-formula">a</span>).</li>
            <li><strong>Standard Deviation:</strong> <span class="note-formula">&sigma;<sub>y</sub> = |a| &sigma;<sub>x</sub></span> (independent of shift <span class="note-formula">b</span>!).</li>
            <li><strong>Variance:</strong> <span class="note-formula">&sigma;<sub>y</sub><sup>2</sup> = a<sup>2</sup> &sigma;<sub>x</sub><sup>2</sup></span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Variance of First n Natural Numbers</span>
          <p><strong>Problem:</strong> Derive the variance of the first <span class="note-formula">n</span> natural numbers <span class="note-formula">1, 2, ..., n</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Mean <span class="note-formula">x&#772; = (n + 1)/2</span>.</li>
            <li><span class="note-formula">(&Sigma; x<sub>i</sub><sup>2</sup>)/n = n(n+1)(2n+1) / (6n) = (n+1)(2n+1)/6</span>.</li>
            <li><span class="note-formula">&sigma;<sup>2</sup> = (n+1)(2n+1)/6 - (n+1)<sup>2</sup>/4 = [(n+1)/12][4n+2 - 3n - 3] = (n<sup>2</sup> - 1) / 12</span>!</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Correcting Wrong Observation in Mean & SD</span>
          <p><strong>Problem:</strong> Mean and SD of 20 observations are 10 and 2. Later, one observation 8 was found wrong and replaced by 12. Find the corrected mean and SD.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Old <span class="note-formula">&Sigma;x = 20 &times; 10 = 200</span> &rArr; New <span class="note-formula">&Sigma;x = 200 - 8 + 12 = 204</span> &rArr; New Mean = <span class="note-formula">204/20 = 10.2</span>.</li>
            <li>Old <span class="note-formula">&sigma;<sup>2</sup> = 4 = (&Sigma;x<sup>2</sup>)/20 - 10<sup>2</sup> &rArr; Old &Sigma;x<sup>2</sup> = 20(104) = 2080</span>.</li>
            <li>New <span class="note-formula">&Sigma;x<sup>2</sup> = 2080 - 8<sup>2</sup> + 12<sup>2</sup> = 2080 - 64 + 144 = 2160</span>.</li>
            <li>New Variance = <span class="note-formula">2160/20 - (10.2)<sup>2</sup> = 108 - 104.04 = 3.96</span> &rArr; New SD = <span class="note-formula">&radic;3.96 &approx; 1.99</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Mean Deviation about Median</span>
          <p><strong>Problem:</strong> Find the Mean Deviation about the Median for <span class="note-formula">3, 9, 5, 3, 12, 10, 18, 4, 7, 19, 21</span>.</p>
          <p><strong>Solution:</strong> Sort ascending: <span class="note-formula">3, 3, 4, 5, 7, 9, 10, 12, 18, 19, 21</span> (<span class="note-formula">N = 11</span>). Median = 6th term = <span class="note-formula">9</span>. Deviations <span class="note-formula">|x<sub>i</sub> - 9|</span>: <span class="note-formula">6, 6, 5, 4, 2, 0, 1, 3, 9, 10, 12</span> (sum = <span class="note-formula">58</span>). <span class="note-formula">MD(M) = 58 / 11 &approx; 5.27</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Reminders</span>
          <ul>
            <li>Adding or subtracting a constant from every observation NEVER changes Variance, SD, or Mean Deviation!</li>
            <li>Note NCERT uses population divisor <span class="note-formula">N</span> (not <span class="note-formula">N - 1</span>) in Class 11 Variance formulas.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If the variance of a dataset of 15 observations is 9, and each observation is multiplied by 2 and then increased by 5, what is the new variance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "18" },
            { id: "b", text: "23" },
            { id: "c", text: "36" },
            { id: "d", text: "41" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Adding 5 does not affect variance. Multiplying by 2 scales variance by 2^2 = 4. New variance = 4 * 9 = 36.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the standard deviation of the first 7 natural numbers {1, 2, 3, 4, 5, 6, 7}?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "2" },
            { id: "c", text: "sqrt(2)" },
            { id: "d", text: "16" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Variance of first n natural numbers = (n^2 - 1)/12 = (49 - 1)/12 = 4. Standard deviation = sqrt(4) = 2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements about dispersion measures are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Standard deviation is always non-negative" },
            { id: "b", text: "Mean deviation is minimum when taken about the median" },
            { id: "c", text: "If all observations are equal, variance is zero" },
            { id: "d", text: "Variance can be negative for datasets with negative numbers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "SD >= 0 always (a), sum |x_i - A| is minimized at A = Median (b), and identical values have zero spread (c). Variance is an average of squared terms, so it can NEVER be negative (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Adding 100 to every observation in a dataset increases its standard deviation by 100.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Standard deviation is invariant under change of origin (shift); adding 100 shifts the mean by 100 but leaves SD unchanged.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Probability",
      description:
        "Ch. 14 — Random experiments, sample spaces, events (mutually exclusive & exhaustive), axiomatic probability, addition theorem, and combinatorics-based probability.",
      htmlContent: `
        <h2>1. Learning Objectives & Axiomatic Probability</h2>
        <p>Class 11 formalizes probability via <strong>Kolmogorov's axioms</strong> and combines set algebra with Permutations &amp; Combinations to calculate likelihoods in complex experiments (cards, dice, committees, arrangements).</p>
        <ul>
          <li>Construct sample spaces and classify compound, mutually exclusive, and exhaustive events.</li>
          <li>Apply probability axioms and the Addition Theorem for 2 and 3 events.</li>
          <li>Solve equally-likely probability problems using <span class="note-formula"><sup>n</sup>C<sub>r</sub></span> and complementary counting <span class="note-formula">1 - P(A')</span>.</li>
        </ul>

        <h2>2. Axioms, Set Translations & Addition Theorem</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Probability Rules & Event Algebra</span>
          <ul>
            <li><strong>Axioms:</strong> <span class="note-formula">0 &le; P(E) &le; 1</span>; <span class="note-formula">P(S) = 1</span>; <span class="note-formula">P(&empty;) = 0</span>.</li>
            <li><strong>Addition Law:</strong> <span class="note-formula">P(A &cup; B) = P(A) + P(B) - P(A &cap; B)</span>. (If mutually exclusive, <span class="note-formula">A &cap; B = &empty; &rArr; P(A &cap; B) = 0</span>.)</li>
            <li><strong>"Only A" (A but not B):</strong> <span class="note-formula">P(A &cap; B') = P(A) - P(A &cap; B)</span>.</li>
            <li><strong>"Neither A nor B":</strong> <span class="note-formula">P(A' &cap; B') = P((A &cup; B)') = 1 - P(A &cup; B)</span> (De Morgan!).</li>
            <li><strong>Exhaustive Events:</strong> <span class="note-formula">A<sub>1</sub> &cup; A<sub>2</sub> &cup; ... = S &rArr; P(A<sub>1</sub> &cup; A<sub>2</sub> &cup; ...) = 1</span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — 53 Sundays in a Leap Year</span>
          <p><strong>Problem:</strong> Find the probability that a randomly selected leap year has 53 Sundays.</p>
          <p><strong>Solution:</strong> A leap year has 366 days = <span class="note-formula">52 weeks + 2 extra days</span>. The 7 equally likely pairs for those 2 consecutive days are: (Sun, Mon), (Mon, Tue), (Tue, Wed), (Wed, Thu), (Thu, Fri), (Fri, Sat), (Sat, Sun). Exactly 2 pairs contain Sunday &rArr; <span class="note-formula">P = 2/7</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Combinatorial Probability (Lottery / Cards)</span>
          <p><strong>Problem:</strong> Four cards are drawn simultaneously from a standard 52-card deck. Find the probability of getting 3 diamonds and 1 spade.</p>
          <p><strong>Solution:</strong> Total ways = <span class="note-formula"><sup>52</sup>C<sub>4</sub></span>. Favourable ways = <span class="note-formula"><sup>13</sup>C<sub>3</sub> &times; <sup>13</sup>C<sub>1</sub> = 286 &times; 13</span>. Probability = <span class="note-formula">(286 &times; 13) / 270725 = 286 / 20825 = 22 / 1601.9... = 286/20825</span> (<span class="note-formula">&approx; 0.0137</span>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Addition Law & Complementary Event</span>
          <p><strong>Problem:</strong> If <span class="note-formula">P(A) = 0.54</span>, <span class="note-formula">P(B) = 0.69</span>, and <span class="note-formula">P(A &cap; B) = 0.35</span>, find <span class="note-formula">P(A' &cap; B')</span> and <span class="note-formula">P(B &cap; A')</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">P(A &cup; B) = 0.54 + 0.69 - 0.35 = 0.88</span>.</li>
            <li><span class="note-formula">P(A' &cap; B') = 1 - P(A &cup; B) = 1 - 0.88 = 0.12</span>.</li>
            <li><span class="note-formula">P(B &cap; A') = P(B) - P(A &cap; B) = 0.69 - 0.35 = 0.34</span>.</li>
          </ol>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Caution!</span>
          <ul>
            <li>Never assume <span class="note-formula">P(A &cup; B) = P(A) + P(B)</span> unless A and B are explicitly stated to be mutually exclusive!</li>
            <li>For "at least one" problems, it is almost always faster to calculate <span class="note-formula">1 - P(none)</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If A and B are mutually exclusive events with P(A) = 0.35 and P(B) = 0.45, what is P(A' intersection B')?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.80" },
            { id: "b", text: "0.20" },
            { id: "c", text: "0.10" },
            { id: "d", text: "0.35" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Mutually exclusive => P(A U B) = P(A) + P(B) = 0.35 + 0.45 = 0.80. By De Morgan's law, P(A' n B') = 1 - P(A U B) = 1 - 0.80 = 0.20.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two dice are thrown simultaneously. What is the probability that the sum of the numbers appearing is at least 10?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1/12" },
            { id: "b", text: "1/6" },
            { id: "c", text: "1/9" },
            { id: "d", text: "5/36" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Total outcomes = 36. Sums >= 10: (4,6),(5,5),(6,4) [sum 10]; (5,6),(6,5) [sum 11]; (6,6) [sum 12] => 6 favourable outcomes. P = 6/36 = 1/6.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are ALWAYS true for any two events A and B in a sample space S?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "P(A union B) = P(A) + P(B) - P(A intersection B)" },
            { id: "b", text: "P(A) + P(not A) = 1" },
            { id: "c", text: "P(A intersection B) <= P(A)" },
            { id: "d", text: "If A and B are mutually exclusive, P(A) + P(B) must equal 1" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) hold universally. Mutually exclusive events only require A n B = empty, not A U B = S (so P(A)+P(B) <= 1, not necessarily 1; d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The probability that a non-leap year has 53 Mondays is 1/7.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. A non-leap year has 365 days = 52 weeks + 1 extra day, which can be any of the 7 weekdays with probability 1/7.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
