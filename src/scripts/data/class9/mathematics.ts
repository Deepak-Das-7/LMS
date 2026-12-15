import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS9_MATHEMATICS: SeedSubjectSpec = {
  name: "Mathematics",
  description:
    "Ganita Manjari (NCERT 2026–27) — Complete secondary mathematics covering coordinates, algebra, number systems, geometry, sequences, algorithms, probability, and mensuration.",
  books: [
    {
      title: "Class 9 Ganita Manjari — Complete Formula & Concept Handbook",
      author: "EduPulse Mathematics Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering every formula, identity, theorem, coordinate rule, mensuration formula, and worked board-level example across Chapters 1 to 14 of Class 9 Ganita Manjari.",
      fileName: "class9-ganita-manjari-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Coordinates, Numbers & Algebraic Identities (Ch. 1 - 4)",
          lines: [
            "1. Cartesian Coordinate System: Origin O(0, 0); Quadrants I (+,+), II (-,+), III (-,-), IV (+,-).",
            "   Point on x-axis: (x, 0). Point on y-axis: (0, y). Horizontal distance = |x2 - x1|; Vertical = |y2 - y1|.",
            "2. Linear Polynomials: p(x) = ax + b (a != 0) has unique zero x = -b/a.",
            "3. Real Numbers: Rational = p/q (q != 0, terminating or repeating decimal); Irrational = non-terminating non-repeating.",
            "   Exponent Laws: a^m * a^n = a^(m+n), (a^m)^n = a^(mn), a^(-n) = 1/a^n. Rationalize 1/(a+sqrt(b)) via conjugate (a-sqrt(b)).",
            "4. Core Identities: (a+b)^2 = a^2 + 2ab + b^2; (a-b)^2 = a^2 - 2ab + b^2; a^2 - b^2 = (a+b)(a-b).",
            "   (x+a)(x+b) = x^2 + (a+b)x + ab; (a+b)^3 = a^3 + b^3 + 3ab(a+b); a^3 + b^3 + c^3 - 3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca).",
          ],
        },
        {
          heading: "Part I: Geometry, Heron's Formula, Probability & Sequences (Ch. 5 - 8)",
          lines: [
            "5. Angles & Circles: Angle subtended by an arc at centre = 2 x angle at remaining circle.",
            "   Angles in same segment are equal; angle in a semicircle = 90 deg; cyclic quadrilateral opposite angles sum to 180 deg.",
            "6. Heron's Formula: Semi-perimeter s = (a+b+c)/2; Area = sqrt(s(s-a)(s-b)(s-c)).",
            "7. Probability: P(E) = (Favourable outcomes)/(Total equally likely outcomes); 0 <= P(E) <= 1; P(E) + P(not E) = 1.",
            "8. Arithmetic Progression: a_n = a + (n-1)d; Triangular numbers T_n = n(n+1)/2; Square numbers S_n = n^2.",
          ],
        },
        {
          heading: "Part II: Logic, Data, Algorithms, Quadrilaterals, Lines & 3D Space (Ch. 9 - 14)",
          lines: [
            "9. Propositions & Converses: If P -> Q is true, converse Q -> P need NOT hold; one counterexample disproves a universal claim.",
            "10. Combined / Weighted Mean: X_bar = (n1*x1 + n2*x2)/(n1 + n2). Histogram bar area proportional to frequency.",
            "11. Euclid's Algorithm: gcd(a, b) = gcd(b, a mod b) until remainder = 0; LCM(a,b) * HCF(a,b) = a * b.",
            "12. Midpoint & Varignon Theorems: Midpoint segment || third side and equals half of it; midpoints of any quad form a parallelogram.",
            "13. Linear Equations in Two Variables: ax + by + c = 0 represents a line with infinitely many solutions.",
            "14. Mensuration: Cone CSA = pi*r*l, Vol = (1/3)pi*r^2*h; Sphere SA = 4*pi*r^2, Vol = (4/3)pi*r^3; Hemisphere CSA = 2*pi*r^2, TSA = 3*pi*r^2, Vol = (2/3)pi*r^3.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 9 Mathematics — Ganita Manjari Part I Unit Exam",
      description:
        "Comprehensive Part I exam covering Coordinates, Polynomials, Real Numbers, Algebraic Identities, Angles/Circles, Mensuration, Probability, and Sequences.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Orienting Yourself: The Use of Coordinates",
        "Introduction to Linear Polynomials",
        "The World of Numbers",
        "Exploring Algebraic Identities",
        "I’m Up and Down, and Round and Round",
        "Measuring Space: Perimeter and Area",
        "The Mathematics of Maybe: Introduction to Probability",
        "Predicting What Comes Next: Exploring Sequences and Progressions",
      ],
    },
    {
      title: "Class 9 Mathematics — Ganita Manjari Part II Unit Exam",
      description:
        "Comprehensive Part II exam covering Propositions & Converses, Data & Weighted Averages, Algorithms, Quadrilaterals, Linear Lines, and Surface Area & Volume.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Propositions and Its Converses",
        "How Quantities Combine: Understanding Data",
        "The World of Algorithms",
        "Quadrilaterals",
        "Two Variables, One Line",
        "Math of Space: Surface Area and Volume",
      ],
    },
  ],
  chapters: [
    {
      title: "Orienting Yourself: The Use of Coordinates",
      description:
        "Part I, Ch. 1 — Cartesian plane, axes, ordered pairs, four quadrants, plotting points, and grid-based navigation.",
      htmlContent: `
        <h2>1. Learning Objectives & Real-World Motivation</h2>
        <p>How do GPS maps, chessboards, architectural blueprints, and seating charts pinpoint an exact location on a flat surface? A single number line tells position left or right, but locating any point on a plane requires <strong>two perpendicular measurements</strong>. This foundation is the <strong>Cartesian Coordinate System</strong>, introduced systematically in <em>Ganita Manjari</em> Chapter 1.</p>
        <ul>
          <li>Identify the horizontal <strong>x-axis</strong>, vertical <strong>y-axis</strong>, and <strong>origin O(0, 0)</strong>.</li>
          <li>Read and plot ordered pairs <span class="note-formula">(x, y)</span> accurately across all four quadrants.</li>
          <li>Recognize sign conventions and special properties of points lying on the coordinate axes.</li>
          <li>Calculate horizontal/vertical distances and reflect points across axes.</li>
        </ul>

        <h2>2. Components of the Cartesian Plane</h2>
        <p>Two mutually perpendicular number lines intersect at zero, called the <strong>Origin (O)</strong>, dividing the plane into four regions called <strong>Quadrants</strong> (numbered anti-clockwise I to IV).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Abscissa & Ordinate</span>
          <p>For any point <span class="note-formula">P(x, y)</span>:</p>
          <ul>
            <li><strong>x-coordinate (Abscissa):</strong> Perpendicular distance of P from the y-axis (measured right as + and left as -).</li>
            <li><strong>y-coordinate (Ordinate):</strong> Perpendicular distance of P from the x-axis (measured up as + and down as -).</li>
            <li><strong>Order matters:</strong> Unless <span class="note-formula">x = y</span>, <span class="note-formula">(x, y) &ne; (y, x)</span>.</li>
          </ul>
        </div>

        <h2>3. Quadrant Sign Rules & Axis Positions</h2>
        <table>
          <thead>
            <tr>
              <th>Region / Axis</th>
              <th>Sign / Form</th>
              <th>Condition</th>
              <th>Example Points</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Quadrant I</td>
              <td><span class="note-formula">(+, +)</span></td>
              <td>x &gt; 0, y &gt; 0</td>
              <td>(3, 5), (1.5, 4)</td>
            </tr>
            <tr>
              <td>Quadrant II</td>
              <td><span class="note-formula">(-, +)</span></td>
              <td>x &lt; 0, y &gt; 0</td>
              <td>(-4, 2), (-1, 7)</td>
            </tr>
            <tr>
              <td>Quadrant III</td>
              <td><span class="note-formula">(-, -)</span></td>
              <td>x &lt; 0, y &lt; 0</td>
              <td>(-3, -6), (-5, -1)</td>
            </tr>
            <tr>
              <td>Quadrant IV</td>
              <td><span class="note-formula">(+, -)</span></td>
              <td>x &gt; 0, y &lt; 0</td>
              <td>(6, -2), (2, -8)</td>
            </tr>
            <tr>
              <td>On x-axis</td>
              <td><span class="note-formula">(x, 0)</span></td>
              <td>y = 0 (neither quadrant)</td>
              <td>(5, 0), (-3, 0), (0, 0)</td>
            </tr>
            <tr>
              <td>On y-axis</td>
              <td><span class="note-formula">(0, y)</span></td>
              <td>x = 0 (neither quadrant)</td>
              <td>(0, 4), (0, -7), (0, 0)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Identifying Quadrants & Distances</span>
          <p><strong>Problem:</strong> State the quadrant or axis for <span class="note-formula">A(-5, 3)</span>, <span class="note-formula">B(0, -6)</span>, and <span class="note-formula">C(4, -2)</span>. Also find the distance of A from both axes.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><strong>A(-5, 3):</strong> x is negative and y is positive &rarr; <strong>Quadrant II</strong>. Distance from y-axis = |-5| = <strong>5 units</strong>; distance from x-axis = |3| = <strong>3 units</strong>.</li>
            <li><strong>B(0, -6):</strong> x = 0 and y = -6 &rarr; Lies on the <strong>negative y-axis</strong> (not inside any quadrant).</li>
            <li><strong>C(4, -2):</strong> x is positive and y is negative &rarr; <strong>Quadrant IV</strong>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Geometry on the Coordinate Grid</span>
          <p><strong>Problem:</strong> Three vertices of rectangle PQRS are <span class="note-formula">P(1, 2)</span>, <span class="note-formula">Q(6, 2)</span>, and <span class="note-formula">R(6, 5)</span>. Find the fourth vertex S and the area of PQRS.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Segment PQ lies along the horizontal line y = 2 with length <span class="note-formula">6 - 1 = 5 units</span>.</li>
            <li>Segment QR lies along the vertical line x = 6 with width <span class="note-formula">5 - 2 = 3 units</span>.</li>
            <li>To complete rectangle PQRS, S must share the x-coordinate of P (1) and the y-coordinate of R (5) &rarr; <span class="note-formula">S(1, 5)</span>.</li>
            <li>Area = length &times; breadth = <span class="note-formula">5 &times; 3 = 15 sq. units</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Mirror Reflections</span>
          <p><strong>Problem:</strong> Find the mirror image of <span class="note-formula">M(3, -4)</span> across (i) the x-axis and (ii) the y-axis.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Reflection in the x-axis flips the sign of y: <span class="note-formula">(x, y) &rarr; (x, -y)</span>, giving <span class="note-formula">(3, 4)</span>.</li>
            <li>Reflection in the y-axis flips the sign of x: <span class="note-formula">(x, y) &rarr; (-x, y)</span>, giving <span class="note-formula">(-3, -4)</span>.</li>
          </ul>
        </div>

        <h2>5. Common Mistakes & Exam Revision Takeaways</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li><strong>Swapping axes:</strong> Distance from the <em>y-axis</em> equals |x|, NOT |y|! Always double check which axis the distance is measured from.</li>
            <li><strong>Origin / Axis classification:</strong> Points with 0 in either coordinate do not belong to any quadrant—state the specific axis instead.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Orienting Yourself: The Use of Coordinates — Quick Formula Sheet",
          description: "Rapid exam reference for coordinate signs, reflections, and grid distances.",
          htmlContent: `
            <h2>Coordinate Geometry Quick Sheet</h2>
            <ul>
              <li><strong>Origin:</strong> <span class="note-formula">(0, 0)</span></li>
              <li><strong>Distance from x-axis:</strong> <span class="note-formula">|y|</span> | <strong>Distance from y-axis:</strong> <span class="note-formula">|x|</span></li>
              <li><strong>Reflection across x-axis:</strong> <span class="note-formula">(x, -y)</span></li>
              <li><strong>Reflection across y-axis:</strong> <span class="note-formula">(-x, y)</span></li>
              <li><strong>Reflection across origin:</strong> <span class="note-formula">(-x, -y)</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which point lies in Quadrant III of the Cartesian plane?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(-4, 5)" },
            { id: "b", text: "(4, -5)" },
            { id: "c", text: "(-4, -5)" },
            { id: "d", text: "(0, -5)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In Quadrant III both abscissa (x) and ordinate (y) are strictly negative, so (-4, -5) lies in Quadrant III. (0, -5) lies on the y-axis.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the perpendicular distance of the point P(-7, 4) from the y-axis?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 units" },
            { id: "b", text: "7 units" },
            { id: "c", text: "-7 units" },
            { id: "d", text: "11 units" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Distance from the y-axis equals |x-coordinate| = |-7| = 7 units. Distance is always non-negative.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The point (0, 9) lies in Quadrant I because 9 is positive.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Since the x-coordinate is 0, (0, 9) lies directly on the positive y-axis, not inside Quadrant I.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that are ALWAYS true for points on the Cartesian plane:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Every point on the x-axis has ordinate equal to 0." },
            { id: "b", text: "The reflection of (2, -5) across the x-axis is (2, 5)." },
            { id: "c", text: "If x != y, then (x, y) and (y, x) denote the same point." },
            { id: "d", text: "The origin (0, 0) lies on both axes." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a) x-axis points have form (x,0); (b) x-axis reflection negates y; (d) (0,0) is the intersection of both axes. (c) is false because ordered pairs depend on order.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which quadrant of the Cartesian plane contains points with a negative abscissa (x < 0) and a positive ordinate (y > 0), such as (-5, 3)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Quadrant I" },
            { id: "b", text: "Quadrant II" },
            { id: "c", text: "Quadrant III" },
            { id: "d", text: "Quadrant IV" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Quadrants are numbered anti-clockwise: I (+, +), II (-, +), III (-, -), and IV (+, -). Thus (-5, 3) lies in Quadrant II.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Three vertices of rectangle ABCD are A(-2, 1), B(5, 1), and C(5, 6). What are the coordinates of the fourth vertex D and the area of rectangle ABCD?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "D(6, -2); Area = 30 sq. units" },
            { id: "b", text: "D(-2, 5); Area = 28 sq. units" },
            { id: "c", text: "D(5, -2); Area = 35 sq. units" },
            { id: "d", text: "D(-2, 6); Area = 35 sq. units" },
          ],
          correctAnswers: ["d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Segment AB along y = 1 has length 5 − (−2) = 7 units; BC along x = 5 has height 6 − 1 = 5 units. D shares x = −2 with A and y = 6 with C, giving D(−2, 6) and Area = 7 × 5 = 35 sq. units.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: A mapping drone positioned at P(-3, 4) reflects its target across the y-axis to Q, and then reflects Q across the x-axis to R. What are the coordinates of R, and which single transformation maps P directly to R?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "R(3, -4); reflection across the Origin (0, 0)" },
            { id: "b", text: "R(-3, -4); reflection across the x-axis" },
            { id: "c", text: "R(3, 4); reflection across the y-axis" },
            { id: "d", text: "R(4, -3); swapping axes" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Reflecting P(-3, 4) across the y-axis negates x to Q(3, 4); reflecting Q across the x-axis negates y to R(3, -4). Since (-3, 4) -> (3, -4) follows (-x, -y), it equals reflection across the Origin.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "For any point P(x, y) on the Cartesian plane, its perpendicular distance from the x-axis equals |x| and its distance from the y-axis equals |y|.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The roles are reversed: distance from the x-axis is |y| (vertical height), and distance from the y-axis is |x| (horizontal offset).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that are mathematically accurate on the Cartesian plane:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The point (0, -6) lies on the negative y-axis and belongs to no quadrant" },
            { id: "b", text: "The line segment joining (-4, 3) and (5, 3) is parallel to the x-axis with length 9 units" },
            { id: "c", text: "Points (4, -2) and (-2, 4) lie inside the same quadrant" },
            { id: "d", text: "Every point on the line y = x has equal abscissa and ordinate" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and d are true. (4, -2) lies in Quadrant IV whereas (-2, 4) lies in Quadrant II, so option c is false.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Introduction to Linear Polynomials",
      description:
        "Part I, Ch. 2 — Algebraic expressions, polynomial conditions, degree, zeroes of linear polynomials, and real-world linear modelling.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Linear relationships describe constant rates of change—taxi fares with a fixed flag-down charge, uniform speed travel, and simple-interest growth. In Chapter 2, we formalize algebraic expressions into <strong>polynomials</strong> and analyze <strong>linear polynomials</strong> algebraically and graphically.</p>

        <h2>2. What Makes an Expression a Polynomial?</h2>
        <p>An algebraic expression in one variable <span class="note-formula">x</span> of the form <span class="note-formula">p(x) = a<sub>n</sub>x<sup>n</sup> + ... + a<sub>1</sub>x + a<sub>0</sub></span> is a <strong>polynomial</strong> only if every exponent of <span class="note-formula">x</span> is a <strong>whole number</strong> (0, 1, 2, 3, ...).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Definition — Linear Polynomial</span>
          <p>A polynomial of <strong>degree 1</strong> in variable x has the standard form:</p>
          <p><span class="note-formula">p(x) = ax + b</span>, where <span class="note-formula">a, b</span> are real numbers and <span class="note-formula">a &ne; 0</span>.</p>
          <p>Its graph <span class="note-formula">y = ax + b</span> is always a straight line, and it has <strong>exactly one unique zero</strong>: <span class="note-formula">x = -b / a</span>.</p>
        </div>

        <h2>3. Polynomial vs Non-Polynomial & Degree Classification</h2>
        <table>
          <thead>
            <tr>
              <th>Expression</th>
              <th>Polynomial?</th>
              <th>Degree</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">5x - 12</span></td>
              <td>Yes (Linear)</td>
              <td>1</td>
              <td>Highest power of x is 1 (whole number)</td>
            </tr>
            <tr>
              <td><span class="note-formula">7</span></td>
              <td>Yes (Constant)</td>
              <td>0</td>
              <td><span class="note-formula">7 = 7x<sup>0</sup></span></td>
            </tr>
            <tr>
              <td><span class="note-formula">x + 3/x</span></td>
              <td>No</td>
              <td>—</td>
              <td><span class="note-formula">3/x = 3x<sup>-1</sup></span> has negative exponent -1</td>
            </tr>
            <tr>
              <td><span class="note-formula">&radic;x + 4</span></td>
              <td>No</td>
              <td>—</td>
              <td><span class="note-formula">&radic;x = x<sup>1/2</sup></span> has fractional exponent 1/2</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Examples & Linear Modelling</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Evaluating & Finding Zeroes</span>
          <p><strong>Problem:</strong> Given <span class="note-formula">p(x) = 3x - 7</span>, find <span class="note-formula">p(4)</span> and the zero of <span class="note-formula">p(x)</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">p(4) = 3(4) - 7 = 12 - 7 = 5</span>.</li>
            <li>For the zero, set <span class="note-formula">p(x) = 0 &rArr; 3x - 7 = 0 &rArr; x = 7/3</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Modelling a Fare Plan</span>
          <p><strong>Problem:</strong> An e-rickshaw charges Rs. 20 base fare plus Rs. 12 per km. Write total fare <span class="note-formula">F(d)</span> as a linear polynomial in distance <span class="note-formula">d</span> km, find the fare for 8.5 km, and find the distance travelled if the fare was Rs. 140.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Model: <span class="note-formula">F(d) = 12d + 20</span> (degree 1, leading coefficient 12, constant term 20).</li>
            <li>At <span class="note-formula">d = 8.5</span>: <span class="note-formula">F(8.5) = 12(8.5) + 20 = 102 + 20 = Rs. 122</span>.</li>
            <li>If <span class="note-formula">12d + 20 = 140 &rArr; 12d = 120 &rArr; d = 10 km</span>.</li>
          </ol>
        </div>

        <h2>5. Common Mistakes & Exam Takeaways</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out</span>
          <ul>
            <li>In <span class="note-formula">p(x) = &radic;5 &middot; x + 2</span>, the root is on the <em>coefficient</em> 5, NOT on x, so it <strong>IS</strong> a linear polynomial!</li>
            <li>The zero of <span class="note-formula">ax + b</span> is <span class="note-formula">-b/a</span> (don’t forget the minus sign!).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the zero of the linear polynomial p(x) = 4x + 12?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3" },
            { id: "b", text: "-3" },
            { id: "c", text: "1/3" },
            { id: "d", text: "-12" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Setting 4x + 12 = 0 gives 4x = -12, hence x = -3.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following is NOT a polynomial?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "sqrt(2) x - 5" },
            { id: "b", text: "3x + 2/x" },
            { id: "c", text: "(1/2)x + 7" },
            { id: "d", text: "-9" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "2/x equals 2x^(-1), which has a negative exponent -1. Polynomials require whole-number exponents on variables.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Every linear polynomial p(x) = ax + b (with a != 0) has exactly one real zero.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Since a != 0, ax + b = 0 solves uniquely to x = -b/a.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A student scores 5x - 3 points on a bonus puzzle where x = 4. If p(x) = 5x - 3, which statements are true?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The degree of p(x) is 1." },
            { id: "b", text: "p(4) = 17." },
            { id: "c", text: "The zero of p(x) is 3/5." },
            { id: "d", text: "The constant term is 3." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "p(4) = 20 - 3 = 17; zero is x = 3/5; degree is 1. The constant term is -3 (not +3).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is p(x) = sqrt(7)*x + 9 classified as a valid linear polynomial in x, whereas q(x) = 7*sqrt(x) + 9 is NOT a polynomial?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because sqrt(7) is a prime integer" },
            { id: "b", text: "Because q(x) has degree 2" },
            { id: "c", text: "Because in p(x) the exponent of variable x is whole number 1, whereas in q(x) the exponent of x is the fraction 1/2" },
            { id: "d", text: "Because constant terms cannot exceed 7" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A polynomial requires every exponent on the variable x to be a whole number (0, 1, 2, ...). Irrational coefficients on x are allowed, but fractional powers like x^(1/2) are not.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A community water tanker charges a fixed delivery fee of Rs. 150 plus Rs. 18 per litre of water w. Write the linear cost polynomial C(w) and determine how many litres were delivered if the total bill was Rs. 600:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "C(w) = 18w + 150; 25 litres" },
            { id: "b", text: "C(w) = 150w + 18; 25 litres" },
            { id: "c", text: "C(w) = 18w + 150; 33.3 litres" },
            { id: "d", text: "C(w) = 18w - 150; 41.6 litres" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "C(w) = 18w + 150. Setting 18w + 150 = 600 gives 18w = 450, so w = 450 / 18 = 25 litres.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): The constant polynomial p(x) = 7 has degree 0 and no zero, whereas g(x) = 3x - 7 has degree 1 and exactly one zero x = 7/3. Reason (R): Setting ax + b = 0 (for a != 0) gives a unique real root -b/a, whereas 7 = 7x^0 never equals 0 for any real x.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "A non-zero constant polynomial has degree 0 and zero roots; every linear polynomial ax + b (a != 0) has degree 1 and unique zero -b/a.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The zero of the linear polynomial p(x) = 6x - 5 is -5/6.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Setting 6x - 5 = 0 yields 6x = 5, so x = +5/6 (not -5/6).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Given linear polynomials p(x) = -2x + 8 and q(x) = 3x + 6, select ALL true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The zero of p(x) is x = 4" },
            { id: "b", text: "The zero of q(x) is x = -2" },
            { id: "c", text: "p(3) + q(-1) equals 5" },
            { id: "d", text: "The graph of y = -2x + 8 is a curved parabola" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "p(4) = 0, q(-2) = 0, and p(3) + q(-1) = 2 + 3 = 5. Every degree-1 polynomial graphs as a straight line, not a parabola.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The World of Numbers",
      description:
        "Part I, Ch. 3 — Rational & irrational numbers, decimal expansions, representing surds on the number line, rationalisation, and real exponent laws.",
      htmlContent: `
        <h2>1. The Hierarchy of Real Numbers</h2>
        <p>Every measurement, coordinate, and algebraic root lives inside the <strong>Real Number System (&reals;)</strong>. Understanding how rational and irrational numbers behave is crucial for higher algebra and geometry.</p>
        <table>
          <thead>
            <tr>
              <th>Number Set</th>
              <th>Symbol</th>
              <th>Decimal Behaviour</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Natural Numbers</td>
              <td>N</td>
              <td>Counting integers &ge; 1</td>
              <td>1, 2, 3, ...</td>
            </tr>
            <tr>
              <td>Whole Numbers</td>
              <td>W</td>
              <td>0 and all Natural numbers</td>
              <td>0, 1, 2, ...</td>
            </tr>
            <tr>
              <td>Integers</td>
              <td>Z</td>
              <td>Whole numbers + negatives</td>
              <td>..., -2, -1, 0, 1, 2, ...</td>
            </tr>
            <tr>
              <td>Rational Numbers</td>
              <td>Q</td>
              <td>Terminating OR Non-terminating recurring</td>
              <td>3/4 = 0.75; 1/3 = 0.333...</td>
            </tr>
            <tr>
              <td>Irrational Numbers</td>
              <td>Q'</td>
              <td>Non-terminating AND Non-recurring</td>
              <td>&radic;2, &radic;3, &pi;, 0.1010010001...</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Terminating Decimals & Converting Recurring Decimals</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Prime Factor Rule for Terminating Decimals</span>
          <p>A rational number <span class="note-formula">p/q</span> in lowest form has a <strong>terminating</strong> decimal expansion if and only if the prime factorization of <span class="note-formula">q</span> is of the form <span class="note-formula">2<sup>m</sup> &times; 5<sup>n</sup></span> (non-negative integers m, n).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Express 0.2353535... (i.e. 0.2<span style="text-decoration:overline">35</span>) in p/q form</span>
          <ol>
            <li>Let <span class="note-formula">x = 0.2353535...</span></li>
            <li>Multiply by 10 to shift non-repeating digit 2: <span class="note-formula">10x = 2.353535...</span> (Eq. 1)</li>
            <li>Multiply Eq. 1 by 100 (since 2 digits repeat): <span class="note-formula">1000x = 235.353535...</span> (Eq. 2)</li>
            <li>Subtract Eq. 1 from Eq. 2: <span class="note-formula">990x = 233 &rArr; x = 233/990</span>.</li>
          </ol>
        </div>

        <h2>3. Rationalising the Denominator & Laws of Exponents</h2>
        <p>When a denominator contains a square-root surd like <span class="note-formula">a + &radic;b</span>, multiply numerator and denominator by its <strong>conjugate</strong> <span class="note-formula">a - &radic;b</span> using <span class="note-formula">(a + &radic;b)(a - &radic;b) = a<sup>2</sup> - b</span>.</p>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Rationalisation & Exponents</span>
          <p><strong>(A)</strong> Simplify <span class="note-formula">6 / (&radic;5 - &radic;2)</span>:</p>
          <p>Multiply by <span class="note-formula">(&radic;5 + &radic;2)/(&radic;5 + &radic;2)</span> = <span class="note-formula">6(&radic;5 + &radic;2) / (5 - 2) = 2(&radic;5 + &radic;2)</span>.</p>
          <p><strong>(B)</strong> Evaluate <span class="note-formula">(64)<sup>-2/3</sup></span> = <span class="note-formula">(4<sup>3</sup>)<sup>-2/3</sup> = 4<sup>-2</sup> = 1/16</span>.</p>
        </div>

        <h2>4. Real Number Laws & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Truths About Operations</span>
          <ul>
            <li><strong>Rational &plusmn; Irrational</strong> is ALWAYS Irrational (e.g., <span class="note-formula">2 + &radic;3</span>).</li>
            <li><strong>Irrational &times; Irrational</strong> can be Rational! Example: <span class="note-formula">&radic;2 &times; &radic;8 = &radic;16 = 4</span>.</li>
            <li>Between any two distinct rational numbers, there exist <strong>infinitely many</strong> rational and irrational numbers.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which of the following fractions has a terminating decimal expansion?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7 / 30" },
            { id: "b", text: "13 / 40" },
            { id: "c", text: "5 / 14" },
            { id: "d", text: "11 / 21" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "40 = 2^3 * 5^1 contains only prime factors 2 and 5, so 13/40 = 0.325 terminates. The others contain 3 or 7 in the reduced denominator.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Rationalising 1 / (sqrt(7) - sqrt(6)) yields:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "sqrt(7) - sqrt(6)" },
            { id: "b", text: "sqrt(7) + sqrt(6)" },
            { id: "c", text: "(sqrt(7) + sqrt(6)) / 13" },
            { id: "d", text: "7 - 6" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Multiplying numerator and denominator by (sqrt(7)+sqrt(6)) gives (sqrt(7)+sqrt(6))/(7 - 6) = sqrt(7) + sqrt(6).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The product of two irrational numbers is always an irrational number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Counterexample: sqrt(3) * sqrt(3) = 3, which is rational.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL expressions equal to 2:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "16^(1/4)" },
            { id: "b", text: "(sqrt(5) - sqrt(3))(sqrt(5) + sqrt(3))" },
            { id: "c", text: "8^(2/3) / 2" },
            { id: "d", text: "32^(2/5)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "16^(1/4) = 2; 5 - 3 = 2; 8^(2/3)/2 = 4/2 = 2; whereas 32^(2/5) = 2^2 = 4.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which statement accurately describes the decimal expansion of every irrational number such as sqrt(2) or pi?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Terminating after a finite number of decimal places" },
            { id: "b", text: "Non-terminating but repeating a fixed block of digits" },
            { id: "c", text: "Always representable as p/q where q = 2^m * 5^n" },
            { id: "d", text: "Non-terminating and non-recurring" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rational numbers have either terminating or non-terminating recurring decimals, whereas irrational numbers have non-terminating, non-recurring decimal expansions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Express the recurring decimal 0.2353535... (with '35' repeating infinitely) in simplified rational p/q form:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "235 / 999" },
            { id: "b", text: "233 / 99" },
            { id: "c", text: "233 / 990" },
            { id: "d", text: "235 / 1000" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Let x = 0.23535... Then 10x = 2.3535... and 1000x = 235.3535... Subtracting gives 990x = 233, so x = 233/990.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Simplify [12 / (sqrt(7) - sqrt(3))] - 3*sqrt(7) and evaluate (125)^(-2/3):",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3*sqrt(3); 1/25" },
            { id: "b", text: "3*sqrt(7); 25" },
            { id: "c", text: "3*sqrt(3); -25" },
            { id: "d", text: "4*sqrt(3); 1/125" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Rationalising gives 12(sqrt(7)+sqrt(3))/(7-3) = 3*sqrt(7) + 3*sqrt(3); subtracting 3*sqrt(7) leaves 3*sqrt(3). Also (5^3)^(-2/3) = 5^(-2) = 1/25.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The sum or difference of a rational number and an irrational number (such as 5 + sqrt(2)) is always irrational.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. If (r + i) were rational q, then i = q - r would also be rational, contradicting that i is irrational.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL mathematically valid statements about the Real Number system:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Between 1/3 and 1/2, there exist infinitely many rational and irrational numbers" },
            { id: "b", text: "(64)^(-2/3) simplifies to 1/16" },
            { id: "c", text: "In lowest terms, p/q terminates if and only if q = 2^m * 5^n for whole numbers m, n" },
            { id: "d", text: "0.101001000100001... is rational because it uses only the digits 0 and 1" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are true. 0.1010010001... never terminates and never repeats a fixed block, so it is irrational.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Exploring Algebraic Identities",
      description:
        "Part I, Ch. 4 — Geometric proof & expansion of square and cubic identities, factorisation tricks, and mental computation.",
      htmlContent: `
        <h2>1. Visualising & Mastering Algebraic Identities</h2>
        <p>An <strong>algebraic identity</strong> holds true for <em>every</em> real value of its variables. Identities allow us to factorize complicated polynomials quickly and compute large numerical products mentally.</p>

        <h2>2. Complete Table of 8 Essential Identities</h2>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Identity Formula</th>
              <th>Key Application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>I</td>
              <td><span class="note-formula">(x + y)<sup>2</sup> = x<sup>2</sup> + 2xy + y<sup>2</sup></span></td>
              <td>Squaring sums like <span class="note-formula">103<sup>2</sup></span></td>
            </tr>
            <tr>
              <td>II</td>
              <td><span class="note-formula">(x - y)<sup>2</sup> = x<sup>2</sup> - 2xy + y<sup>2</sup></span></td>
              <td>Squaring differences like <span class="note-formula">98<sup>2</sup></span></td>
            </tr>
            <tr>
              <td>III</td>
              <td><span class="note-formula">x<sup>2</sup> - y<sup>2</sup> = (x + y)(x - y)</span></td>
              <td>Difference of two squares</td>
            </tr>
            <tr>
              <td>IV</td>
              <td><span class="note-formula">(x + a)(x + b) = x<sup>2</sup> + (a + b)x + ab</span></td>
              <td>Multiplying close numbers <span class="note-formula">104 &times; 96</span></td>
            </tr>
            <tr>
              <td>V</td>
              <td><span class="note-formula">(x + y + z)<sup>2</sup> = x<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup> + 2xy + 2yz + 2zx</span></td>
              <td>Three-term square expansions</td>
            </tr>
            <tr>
              <td>VI</td>
              <td><span class="note-formula">(x + y)<sup>3</sup> = x<sup>3</sup> + y<sup>3</sup> + 3xy(x + y)</span></td>
              <td>Cube of binomial sums (<span class="note-formula">102<sup>3</sup></span>)</td>
            </tr>
            <tr>
              <td>VII</td>
              <td><span class="note-formula">(x - y)<sup>3</sup> = x<sup>3</sup> - y<sup>3</sup> - 3xy(x - y)</span></td>
              <td>Cube of differences (<span class="note-formula">99<sup>3</sup></span>)</td>
            </tr>
            <tr>
              <td>VIII</td>
              <td><span class="note-formula">x<sup>3</sup>+y<sup>3</sup>+z<sup>3</sup>-3xyz = (x+y+z)(x<sup>2</sup>+y<sup>2</sup>+z<sup>2</sup>-xy-yz-zx)</span></td>
              <td>Conditional identity when <span class="note-formula">x+y+z=0</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Conditional Cubic Shortcut</span>
          <p><strong>Problem:</strong> Without calculating cubes directly, evaluate <span class="note-formula">(-12)<sup>3</sup> + 7<sup>3</sup> + 5<sup>3</sup></span>.</p>
          <p><strong>Solution:</strong> Let <span class="note-formula">x = -12, y = 7, z = 5</span>. Check sum: <span class="note-formula">x + y + z = -12 + 7 + 5 = 0</span>. Therefore by Identity VIII, <span class="note-formula">x<sup>3</sup> + y<sup>3</sup> + z<sup>3</sup> = 3xyz = 3(-12)(7)(5) = -1260</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Factorising Trinomials & Cubes</span>
          <p><strong>(A)</strong> Factorise <span class="note-formula">4x<sup>2</sup> + 9y<sup>2</sup> + 16z<sup>2</sup> + 12xy - 24yz - 16xz</span>:</p>
          <p>Notice the negative signs occur in terms containing <strong>z</strong>! Rewrite as <span class="note-formula">(2x)<sup>2</sup> + (3y)<sup>2</sup> + (-4z)<sup>2</sup> + 2(2x)(3y) + 2(3y)(-4z) + 2(-4z)(2x)</span> = <span class="note-formula">(2x + 3y - 4z)<sup>2</sup></span>.</p>
          <p><strong>(B)</strong> Using <span class="note-formula">a<sup>3</sup> + b<sup>3</sup> = (a+b)(a<sup>2</sup>-ab+b<sup>2</sup>)</span>, factorise <span class="note-formula">27x<sup>3</sup> + 125y<sup>3</sup></span> = <span class="note-formula">(3x + 5y)(9x<sup>2</sup> - 15xy + 25y<sup>2</sup>)</span>.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <p>Never write <span class="note-formula">(a + b)<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup></span>! Always include the middle cross-term <span class="note-formula">+ 2ab</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "If x + 1/x = 5, what is the value of x^2 + 1/x^2?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "25" },
            { id: "b", text: "23" },
            { id: "c", text: "27" },
            { id: "d", text: "21" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Squaring both sides: (x + 1/x)^2 = x^2 + 2 + 1/x^2 = 25, so x^2 + 1/x^2 = 25 - 2 = 23.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Without actual multiplication, 105 * 95 equals:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9975" },
            { id: "b", text: "9925" },
            { id: "c", text: "10025" },
            { id: "d", text: "9875" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "(100 + 5)(100 - 5) = 100^2 - 5^2 = 10000 - 25 = 9975.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a + b + c = 0, then a^3 + b^3 + c^3 = 3abc.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "From Identity VIII, setting a+b+c = 0 makes the right-hand side 0, leaving a^3 + b^3 + c^3 - 3abc = 0.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following are valid factorisations?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "49a^2 - 16b^2 = (7a - 4b)(7a + 4b)" },
            { id: "b", text: "x^2 - 10x + 25 = (x - 5)^2" },
            { id: "c", text: "8x^3 - y^3 = (2x - y)(4x^2 + 2xy + y^2)" },
            { id: "d", text: "x^2 + 16 = (x + 4)(x - 4)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are exact identities; (d) is wrong because (x+4)(x-4) = x^2 - 16, not x^2 + 16.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which standard identity directly expands a three-term squared expression like (2x + 3y - 4z)^2?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(a + b)^3 = a^3 + b^3 + 3ab(a + b)" },
            { id: "b", text: "(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca" },
            { id: "c", text: "a^2 - b^2 = (a + b)(a - b)" },
            { id: "d", text: "a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Identity V expands the square of a trinomial into the sum of three squares plus twice each pairwise product.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Without computing cubes individually, evaluate (-14)^3 + 9^3 + 5^3 using a conditional algebraic identity:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-630" },
            { id: "b", text: "1890" },
            { id: "c", text: "-1890" },
            { id: "d", text: "-1260" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Since -14 + 9 + 5 = 0, Identity VIII gives x^3 + y^3 + z^3 = 3xyz = 3(-14)(9)(5) = -1890.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If x - 1/x = 4, what is the exact value of x^3 - 1/x^3?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "52" },
            { id: "b", text: "64" },
            { id: "c", text: "72" },
            { id: "d", text: "76" },
          ],
          correctAnswers: ["d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Using (x - 1/x)^3 = x^3 - 1/x^3 - 3(x)(1/x)(x - 1/x): 4^3 = (x^3 - 1/x^3) - 3(4) => 64 = (x^3 - 1/x^3) - 12 => x^3 - 1/x^3 = 76.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "For all real numbers a and b, the identity (a + b)^2 = a^2 + b^2 holds true.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The middle cross-term + 2ab is missing: (a + b)^2 = a^2 + 2ab + b^2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL algebraically correct expansions or factorisations:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "27x^3 + 125y^3 = (3x + 5y)(9x^2 - 15xy + 25y^2)" },
            { id: "b", text: "4x^2 + 9y^2 + 16z^2 + 12xy - 24yz - 16xz = (2x + 3y - 4z)^2" },
            { id: "c", text: "103 * 97 = 100^2 - 3^2 = 9991" },
            { id: "d", text: "(a - b)^3 = a^3 - b^3 - 3ab(a + b)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are valid identities; option d has a sign error because (a - b)^3 = a^3 - b^3 - 3ab(a - b).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "I’m Up and Down, and Round and Round",
      description:
        "Part I, Ch. 5 — Circular geometry, chords, arcs, central vs inscribed angles, cyclic quadrilaterals, and rotational angle patterns.",
      htmlContent: `
        <h2>1. Circles, Chords & Angular Relationships</h2>
        <p>From Ferris wheels and gears to planetary orbits, circular motion and circular geometry govern periodic patterns. Chapter 5 connects angles in triangles and circles through landmark geometric theorems.</p>

        <h2>2. Essential Theorems on Circles & Angles</h2>
        <table>
          <thead>
            <tr>
              <th>Theorem</th>
              <th>Geometric Property</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Equal Chords & Angles</td>
              <td>Equal chords subtend equal angles at the centre (and conversely).</td>
            </tr>
            <tr>
              <td>Perpendicular Bisector of Chord</td>
              <td>Perpendicular from the centre to a chord bisects the chord.</td>
            </tr>
            <tr>
              <td>Central vs Circumference Angle</td>
              <td>Angle subtended by an arc at the centre is <strong>double</strong> the angle subtended at any point on the remaining circle: <span class="note-formula">&ang;AOB = 2&ang;ACB</span>.</td>
            </tr>
            <tr>
              <td>Same Segment & Semicircle</td>
              <td>Angles in the same segment are equal; angle in a semicircle is always <span class="note-formula">90&deg;</span>.</td>
            </tr>
            <tr>
              <td>Cyclic Quadrilateral</td>
              <td>Sum of either pair of opposite angles is <span class="note-formula">180&deg;</span>.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Perpendicular from Centre to Chord</span>
          <p><strong>Problem:</strong> A chord of length 24 cm is at a distance of 5 cm from the centre of a circle. Find the radius.</p>
          <p><strong>Solution:</strong> The perpendicular OM from centre O bisects chord AB, so <span class="note-formula">AM = 24/2 = 12 cm</span>. In right &Delta;OMA, <span class="note-formula">r = &radic;(12<sup>2</sup> + 5<sup>2</sup>) = &radic;(144 + 25) = &radic;169 = 13 cm</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Cyclic Quadrilateral & Inscribed Angle</span>
          <p><strong>Problem:</strong> In cyclic quadrilateral PQRS, <span class="note-formula">&ang;P = (3x + 10)&deg;</span> and <span class="note-formula">&ang;R = (2x + 20)&deg;</span>. Find &ang;P and &ang;R.</p>
          <p><strong>Solution:</strong> Opposite angles of a cyclic quadrilateral are supplementary: <span class="note-formula">(3x + 10) + (2x + 20) = 180 &rArr; 5x + 30 = 180 &rArr; 5x = 150 &rArr; x = 30</span>. Hence <span class="note-formula">&ang;P = 100&deg;</span> and <span class="note-formula">&ang;R = 80&deg;</span>.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <p>Remember: The exterior angle of a cyclic quadrilateral equals its <strong>interior opposite angle</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "An arc subtends 110 deg at the centre O of a circle. What angle does it subtend at a point P on the remaining part of the circle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "220 deg" },
            { id: "b", text: "55 deg" },
            { id: "c", text: "70 deg" },
            { id: "d", text: "110 deg" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Angle at the remaining circle is half the central angle: 110 / 2 = 55 deg.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A chord 16 cm long is drawn in a circle of radius 10 cm. Its perpendicular distance from the centre is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 cm" },
            { id: "b", text: "8 cm" },
            { id: "c", text: "12 cm" },
            { id: "d", text: "4 cm" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Half-chord = 8 cm, radius = 10 cm. Distance d = sqrt(10^2 - 8^2) = sqrt(36) = 6 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Any angle inscribed in a semicircle is a right angle (90 deg).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The diameter subtends a straight angle (180 deg) at the centre, so at the circumference it subtends 180/2 = 90 deg.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which properties hold true for every cyclic quadrilateral ABCD?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "angle A + angle C = 180 deg" },
            { id: "b", text: "All four vertices lie on a common circle" },
            { id: "c", text: "All four sides must be equal" },
            { id: "d", text: "angle B + angle D = 180 deg" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By definition vertices lie on one circle and opposite angles sum to 180 deg. Side lengths need not be equal.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In any cyclic quadrilateral, how is an exterior angle formed by extending one side related to the quadrilateral's interior angles?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It equals half the adjacent interior angle" },
            { id: "b", text: "It always equals 90 deg" },
            { id: "c", text: "It equals the interior opposite angle" },
            { id: "d", text: "It equals the sum of all three other angles" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Since an exterior angle and its adjacent interior angle sum to 180 deg, and opposite interior angles also sum to 180 deg, the exterior angle equals the interior opposite angle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a circle of radius 13 cm, a chord AB lies at a perpendicular distance of 5 cm from the centre O. What is the total length of chord AB?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12 cm" },
            { id: "b", text: "24 cm" },
            { id: "c", text: "18 cm" },
            { id: "d", text: "26 cm" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "The perpendicular from O bisects AB at M. By Pythagoras in right triangle OMA, AM = sqrt(13^2 - 5^2) = 12 cm, so AB = 2 * 12 = 24 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In cyclic quadrilateral PQRS, angle P = (4x - 10) deg, angle R = (2x + 40) deg, and angle Q = 105 deg. Find angle P and angle S:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "angle P = 90 deg, angle S = 75 deg" },
            { id: "b", text: "angle P = 100 deg, angle S = 85 deg" },
            { id: "c", text: "angle P = 80 deg, angle S = 75 deg" },
            { id: "d", text: "angle P = 90 deg, angle S = 105 deg" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Opposite angles are supplementary: (4x - 10) + (2x + 40) = 180 => 6x = 150 => x = 25, so angle P = 90 deg. Also angle S = 180 - 105 = 75 deg.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In any circle, equal chords always subtend equal angles at the centre of the circle.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. By SSS congruence on the two radii and equal chords, equal chords always subtend equal central angles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Let O be the centre of a circle with points A, B, C, D lying on its circumference in order. Select ALL statements that are ALWAYS true:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Angles subtended in the same segment (such as angle ADB and angle ACB) are equal" },
            { id: "b", text: "The perpendicular drawn from centre O to chord AB bisects chord AB" },
            { id: "c", text: "If AB is a diameter, then angle ACB equals 90 deg" },
            { id: "d", text: "The perpendicular from centre O to chord AB triples the length of AB" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are standard circle theorems; the perpendicular from the centre bisects a chord rather than tripling it.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Measuring Space: Perimeter and Area",
      description:
        "Part I, Ch. 6 — Heron's formula for triangles, quadrilaterals split by diagonals, composite polygons, and real land-surveying problems.",
      htmlContent: `
        <h2>1. Going Beyond Base &times; Height</h2>
        <p>While <span class="note-formula">Area = &frac12; &times; base &times; height</span> works when altitude is known, land surveyors and engineers often only know the three side lengths <span class="note-formula">a, b, c</span>. <strong>Heron of Alexandria</strong> gave a direct formula needing zero altitude measurements.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Heron's Formula</span>
          <p>Let side lengths of &Delta;ABC be <span class="note-formula">a, b, c</span>. First compute semi-perimeter:</p>
          <p><span class="note-formula">s = (a + b + c) / 2</span></p>
          <p>Then <span class="note-formula">Area = &radic;[ s(s - a)(s - b)(s - c) ]</span></p>
        </div>

        <h2>2. Standard Polygon Area Reference</h2>
        <table>
          <thead>
            <tr>
              <th>Shape</th>
              <th>Perimeter</th>
              <th>Area Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Equilateral Triangle (side a)</td>
              <td><span class="note-formula">3a</span></td>
              <td><span class="note-formula">(&radic;3 / 4) a<sup>2</sup></span></td>
            </tr>
            <tr>
              <td>Parallelogram</td>
              <td><span class="note-formula">2(a + b)</span></td>
              <td><span class="note-formula">base &times; height</span></td>
            </tr>
            <tr>
              <td>Rhombus (diagonals d1, d2)</td>
              <td><span class="note-formula">4a</span></td>
              <td><span class="note-formula">&frac12; &times; d<sub>1</sub> &times; d<sub>2</sub></span></td>
            </tr>
            <tr>
              <td>Trapezium (parallel sides a, b)</td>
              <td>Sum of 4 sides</td>
              <td><span class="note-formula">&frac12;(a + b) &times; h</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Scalene Triangular Park</span>
          <p><strong>Problem:</strong> A triangular park has sides 120 m, 80 m, and 50 m. Find its area and the cost of planting grass at Rs. 25 per m<sup>2</sup>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">s = (120 + 80 + 50)/2 = 125 m</span></li>
            <li><span class="note-formula">s - a = 5, s - b = 45, s - c = 75</span></li>
            <li><span class="note-formula">Area = &radic;(125 &times; 5 &times; 45 &times; 75) = &radic;(25&times;5 &times; 5 &times; 9&times;5 &times; 25&times;3) = 5&times;5&times;5&times;3&radic;15 = 375&radic;15 m<sup>2</sup></span> (~1452.37 m<sup>2</sup>).</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Triangle with Sides in Ratio</span>
          <p><strong>Problem:</strong> Sides of a triangle are in ratio 3 : 4 : 5 and perimeter is 144 cm. Find the area.</p>
          <p><strong>Solution:</strong> Let sides be 3k, 4k, 5k &rArr; 12k = 144 &rArr; k = 12. Sides are 36 cm, 48 cm, 60 cm. Notice <span class="note-formula">36<sup>2</sup> + 48<sup>2</sup> = 60<sup>2</sup></span> (right triangle!), or via Heron's with s = 72: <span class="note-formula">Area = &frac12; &times; 36 &times; 48 = 864 cm<sup>2</sup></span>.</p>
        </div>
      `,
      questions: [
        {
          text: "The sides of a triangle are 13 cm, 14 cm, and 15 cm. Using Heron's formula, its area is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "72 cm^2" },
            { id: "b", text: "84 cm^2" },
            { id: "c", text: "90 cm^2" },
            { id: "d", text: "105 cm^2" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "s = (13+14+15)/2 = 21. Area = sqrt(21 * 8 * 7 * 6) = sqrt(7056) = 84 cm^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An equilateral triangle has perimeter 36 cm. Its area is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "18*sqrt(3) cm^2" },
            { id: "b", text: "36*sqrt(3) cm^2" },
            { id: "c", text: "72*sqrt(3) cm^2" },
            { id: "d", text: "144*sqrt(3) cm^2" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Side a = 36/3 = 12 cm. Area = (sqrt(3)/4) * 12^2 = 36*sqrt(3) cm^2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Heron's formula, s represents the total perimeter of the triangle.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "s represents the semi-perimeter (half of the perimeter): s = (a+b+c)/2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct area results:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Right triangle with legs 9 cm and 12 cm has area 54 cm^2" },
            { id: "b", text: "Rhombus with diagonals 10 cm and 14 cm has area 70 cm^2" },
            { id: "c", text: "Triangle with sides 5, 5, 6 has area 12 sq. units" },
            { id: "d", text: "Equilateral triangle of side 4 has area 8*sqrt(3) sq. units" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a) 1/2*9*12=54; (b) 1/2*10*14=70; (c) s=8, sqrt(8*3*3*2)=12; (d) is 4*sqrt(3), not 8*sqrt(3).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is Heron's formula particularly valuable to land surveyors compared with Area = 1/2 * base * height?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It works only for equilateral triangles" },
            { id: "b", text: "It requires measuring three interior angles with a protractor" },
            { id: "c", text: "It computes exact area directly from the three boundary lengths a, b, c without needing an internal perpendicular height" },
            { id: "d", text: "It gives the perimeter instead of the area" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Field boundaries are easy to chain along the three sides; Heron's formula avoids constructing an internal right-angle altitude across uneven terrain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The sides of a triangular park are in the ratio 5 : 12 : 13 and its perimeter is 120 m. Find the area of the park:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "240 m^2" },
            { id: "b", text: "480 m^2" },
            { id: "c", text: "520 m^2" },
            { id: "d", text: "960 m^2" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "30k = 120 => k = 4, giving sides 20 m, 48 m, 52 m. Since 20^2 + 48^2 = 52^2 (or via Heron's with s = 60), Area = 1/2 * 20 * 48 = 480 m^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An isosceles trapezium plot has parallel sides 22 m and 38 m, and each non-parallel side measures 10 m. Find its exact area:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "120 m^2" },
            { id: "b", text: "150 m^2" },
            { id: "c", text: "180 m^2" },
            { id: "d", text: "240 m^2" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Dropping two altitudes leaves symmetric overhangs of (38 - 22)/2 = 8 m each. Height h = sqrt(10^2 - 8^2) = 6 m. Area = 1/2 * (22 + 38) * 6 = 180 m^2.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A parallelogram with base 14 cm and altitude 9 cm has the exact same area as a rhombus whose diagonals are 14 cm and 18 cm.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Parallelogram area = 14 * 9 = 126 cm^2, and Rhombus area = 1/2 * 14 * 18 = 126 cm^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL mathematically correct area statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A triangle with sides 20 cm, 21 cm, and 29 cm has semi-perimeter 35 cm and area 210 cm^2" },
            { id: "b", text: "An equilateral triangle of side 10 cm has area 25*sqrt(3) cm^2" },
            { id: "c", text: "A trapezium with parallel sides 12 m and 18 m and height 7 m has area 105 m^2" },
            { id: "d", text: "Doubling every side length of a triangle doubles its area" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are exact; scaling every side by 2 scales the area by 2^2 = 4 (quadruples it), not 2.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Mathematics of Maybe: Introduction to Probability",
      description:
        "Part I, Ch. 7 — Experiments, sample space, theoretical vs empirical probability, complementary events, and real-world decision analysis.",
      htmlContent: `
        <h2>1. Measuring Uncertainty Mathematically</h2>
        <p>Whether forecasting rain, estimating clinical trial success, or analyzing games of chance, probability gives a precise numerical scale between <strong>0</strong> (impossible) and <strong>1</strong> (certain) for how likely an event is.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Probability Formulas</span>
          <ul>
            <li><strong>Theoretical Probability:</strong> <span class="note-formula">P(E) = Number of outcomes favourable to E / Total equally likely outcomes</span></li>
            <li><strong>Experimental (Empirical) Probability:</strong> <span class="note-formula">P(E) = Trials where E occurred / Total trials</span></li>
            <li><strong>Bounds:</strong> <span class="note-formula">0 &le; P(E) &le; 1</span></li>
            <li><strong>Complementary Rule:</strong> <span class="note-formula">P(E) + P(not E) = 1 &rArr; P(not E) = 1 - P(E)</span></li>
          </ul>
        </div>

        <h2>2. Standard Sample Spaces</h2>
        <table>
          <thead>
            <tr>
              <th>Experiment</th>
              <th>Sample Space S</th>
              <th>Total Outcomes n(S)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1 Fair Coin</td>
              <td>{H, T}</td>
              <td>2</td>
            </tr>
            <tr>
              <td>2 Fair Coins</td>
              <td>{HH, HT, TH, TT}</td>
              <td>4</td>
            </tr>
            <tr>
              <td>1 Standard Die</td>
              <td>{1, 2, 3, 4, 5, 6}</td>
              <td>6</td>
            </tr>
            <tr>
              <td>Standard Card Deck</td>
              <td>4 suits &times; 13 ranks (26 red, 26 black; 12 face cards)</td>
              <td>52</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Empirical vs Theoretical</span>
          <p><strong>Problem:</strong> A die is thrown 200 times and lands on prime numbers (2, 3, 5) 104 times. Find the empirical probability of getting (i) a prime number and (ii) a composite/1 outcome. Compare with theoretical probability.</p>
          <ul>
            <li>Empirical <span class="note-formula">P(prime) = 104/200 = 0.52</span>; <span class="note-formula">P(not prime) = 1 - 0.52 = 0.48</span>.</li>
            <li>Theoretical <span class="note-formula">P(prime) = 3/6 = 0.50</span>. Notice empirical gets closer to 0.50 as trials increase!</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Two Coins Tossed Together</span>
          <p><strong>Problem:</strong> Two coins are tossed once. Find the probability of getting <em>at least one head</em>.</p>
          <p><strong>Solution:</strong> Sample space = {HH, HT, TH, TT}. At least one head occurs in {HH, HT, TH} (3 outcomes) &rArr; <span class="note-formula">P(at least 1 H) = 3/4</span>. Or use complement: <span class="note-formula">1 - P(TT) = 1 - 1/4 = 3/4</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "A bag contains 5 red, 3 blue, and 2 green balls. One ball is drawn at random. What is the probability it is NOT red?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1/2" },
            { id: "b", text: "3/10" },
            { id: "c", text: "1/5" },
            { id: "d", text: "2/5" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Non-red balls = 3 + 2 = 5 out of 10 total. P(not red) = 5/10 = 1/2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If P(win) = 0.37, what is P(not win)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.37" },
            { id: "b", text: "0.73" },
            { id: "c", text: "0.63" },
            { id: "d", text: "1.37" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "P(not E) = 1 - 0.37 = 0.63.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The probability of an event can be 1.15 if an experiment is repeated many times.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Probability ALWAYS satisfies 0 <= P(E) <= 1.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A fair 6-sided die is rolled once. Select ALL events with probability 1/2:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Getting an even number" },
            { id: "b", text: "Getting a prime number (2, 3, or 5)" },
            { id: "c", text: "Getting a number strictly greater than 3" },
            { id: "d", text: "Getting a multiple of 3" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Even {2,4,6}, prime {2,3,5}, and >3 {4,5,6} each have 3/6 = 1/2 probability. Multiples of 3 are {3,6} -> 2/6 = 1/3.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does Empirical (Experimental) Probability differ from Theoretical Probability?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Empirical probability can exceed 1, whereas theoretical cannot" },
            { id: "b", text: "Empirical probability divides observed occurrences by total trials performed, whereas theoretical probability uses equally likely outcomes in the sample space" },
            { id: "c", text: "Theoretical probability requires repeating an experiment 1000 times" },
            { id: "d", text: "Empirical probability applies only to playing cards" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Experimental probability is measured from actual trial frequencies, while theoretical probability assumes ideal symmetry across all outcomes in sample space S.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two fair coins are tossed simultaneously once. What is the probability of getting AT LEAST ONE head?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1/4" },
            { id: "b", text: "1/2" },
            { id: "c", text: "3/4" },
            { id: "d", text: "2/3" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sample space is {HH, HT, TH, TT}. Three outcomes {HH, HT, TH} have at least one head (or use 1 - P(TT) = 1 - 1/4 = 3/4).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "One card is drawn at random from a well-shuffled standard 52-card deck. What is the probability that the card is a RED FACE card (Jack, Queen, or King of Hearts or Diamonds)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3/26" },
            { id: "b", text: "3/13" },
            { id: "c", text: "1/26" },
            { id: "d", text: "6/13" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "There are 2 red suits (Hearts, Diamonds) × 3 face cards (J, Q, K) = 6 red face cards out of 52, giving 6/52 = 3/26.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "For every event E in a random experiment, P(E) + P(not E) always equals 1.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. An event either occurs or fails to occur, so their probabilities partition the certain outcome (sum = 1).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A fair 6-sided die is rolled 200 times and lands on prime numbers (2, 3, 5) 104 times and on 6 exactly 34 times. Select ALL accurate probability results:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The empirical probability of rolling a prime number is 0.52" },
            { id: "b", text: "The empirical probability of rolling a non-prime (1, 4, or 6) is 0.48" },
            { id: "c", text: "The theoretical probability of rolling a prime number on a single roll is 0.50" },
            { id: "d", text: "The empirical probability of rolling a 6 in this experiment is 0.34" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "104/200 = 0.52; complement is 1 - 0.52 = 0.48; theoretical P(prime) = 3/6 = 0.50. Empirical P(6) is 34/200 = 0.17, not 0.34.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Predicting What Comes Next: Exploring Sequences and Progressions",
      description:
        "Part I, Ch. 8 — Arithmetic & visual number sequences, n-th term rules, triangular & square numbers, Fibonacci patterns, and predicting growth.",
      htmlContent: `
        <h2>1. Seeing Rules Behind Sequences</h2>
        <p>A <strong>sequence</strong> is an ordered list of numbers following a mathematical pattern. Discovering the general rule (the <strong>n-th term</strong> <span class="note-formula">a<sub>n</sub></span>) lets us jump straight to the 100th or 1000th term without listing everything between.</p>

        <h2>2. Key Classes of Sequences in Ganita Manjari</h2>
        <table>
          <thead>
            <tr>
              <th>Sequence Type</th>
              <th>First Few Terms</th>
              <th>Rule / Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Arithmetic Sequence</td>
              <td>5, 9, 13, 17, 21, ...</td>
              <td>Constant difference d: <span class="note-formula">a<sub>n</sub> = a + (n - 1)d</span></td>
            </tr>
            <tr>
              <td>Square Numbers</td>
              <td>1, 4, 9, 16, 25, ...</td>
              <td><span class="note-formula">S<sub>n</sub> = n<sup>2</sup></span> (odd differences 1,3,5,7,...)</td>
            </tr>
            <tr>
              <td>Triangular Numbers</td>
              <td>1, 3, 6, 10, 15, ...</td>
              <td><span class="note-formula">T<sub>n</sub> = n(n + 1) / 2</span></td>
            </tr>
            <tr>
              <td>Geometric Doubling</td>
              <td>3, 6, 12, 24, 48, ...</td>
              <td>Constant ratio r: <span class="note-formula">a<sub>n</sub> = a &middot; r<sup>n-1</sup></span></td>
            </tr>
            <tr>
              <td>Virahanka-Fibonacci</td>
              <td>1, 1, 2, 3, 5, 8, 13, ...</td>
              <td><span class="note-formula">F<sub>n</sub> = F<sub>n-1</sub> + F<sub>n-2</sub></span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Finding the 25th Term of an Arithmetic Sequence</span>
          <p><strong>Problem:</strong> Consider the sequence of matchsticks in shapes: 4, 7, 10, 13, ... Find the rule for the n-th shape and the number of matchsticks in the 25th shape.</p>
          <p><strong>Solution:</strong> Here <span class="note-formula">a<sub>1</sub> = 4</span> and common difference <span class="note-formula">d = 7 - 4 = 3</span>. So <span class="note-formula">a<sub>n</sub> = 4 + (n - 1)(3) = 3n + 1</span>. For n = 25, <span class="note-formula">a<sub>25</sub> = 3(25) + 1 = 76</span> matchsticks.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Sum of Consecutive Odd Numbers</span>
          <p>Observe: <span class="note-formula">1 = 1<sup>2</sup></span>; <span class="note-formula">1+3 = 4 = 2<sup>2</sup></span>; <span class="note-formula">1+3+5 = 9 = 3<sup>2</sup></span>. Hence the sum of the first n odd numbers is always <span class="note-formula">n<sup>2</sup></span>! So the sum of the first 20 odd numbers is <span class="note-formula">20<sup>2</sup> = 400</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "What is the 15th term of the arithmetic sequence 7, 12, 17, 22, ...?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "72" },
            { id: "b", text: "77" },
            { id: "c", text: "82" },
            { id: "d", text: "67" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "a = 7, d = 5. a_15 = 7 + (15 - 1)*5 = 7 + 70 = 77.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which number is the 6th triangular number (1, 3, 6, 10, 15, ...)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "20" },
            { id: "b", text: "21" },
            { id: "c", text: "25" },
            { id: "d", text: "28" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "T_6 = 6 * 7 / 2 = 21 (also 15 + 6 = 21).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The sum of the first n positive odd integers equals n^2.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "1 = 1^2, 1+3 = 2^2, 1+3+5 = 3^2, ..., sum of n odd integers = n^2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the Virahanka-Fibonacci sequence 1, 1, 2, 3, 5, 8, 13, 21, ..., select ALL true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The next two terms after 21 are 34 and 55." },
            { id: "b", text: "Every 3rd term is even." },
            { id: "c", text: "It has a constant common difference." },
            { id: "d", text: "Each term from the 3rd onward is the sum of the two preceding terms." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "21+13=34, 34+21=55; odd+odd=even so every 3rd term (2, 8, 34...) is even; differences are not constant.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What rule distinguishes a Geometric sequence (e.g., 3, 6, 12, 24, ...) from an Arithmetic sequence (e.g., 5, 9, 13, 17, ...)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A Geometric sequence always decreases to zero" },
            { id: "b", text: "An Arithmetic sequence multiplies consecutive terms by a constant ratio" },
            { id: "c", text: "A Geometric sequence uses only triangular numbers" },
            { id: "d", text: "A Geometric sequence multiplies each term by a constant ratio r, whereas an Arithmetic sequence adds a constant difference d" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Arithmetic progressions add a fixed difference d each step (a + (n-1)d), while geometric progressions multiply by a fixed ratio r (a * r^(n-1)).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A matchstick shape pattern requires 4, 7, 10, 13, ... sticks for shapes 1, 2, 3, 4, ... respectively. Find the general n-th term formula and the number of matchsticks needed for the 30th shape:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3n + 1; 91 matchsticks" },
            { id: "b", text: "3n + 4; 94 matchsticks" },
            { id: "c", text: "4n - 1; 119 matchsticks" },
            { id: "d", text: "3n - 1; 89 matchsticks" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "First term a = 4 and common difference d = 3, so a_n = 4 + (n - 1)*3 = 3n + 1. At n = 30, a_30 = 3(30) + 1 = 91.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Find the sum of the first 25 consecutive positive odd numbers (1 + 3 + 5 + ... + 49) and the value of the 10th triangular number T_10:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "525; 45" },
            { id: "b", text: "625; 55" },
            { id: "c", text: "625; 110" },
            { id: "d", text: "650; 55" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Sum of first n odd numbers is n^2 = 25^2 = 625. The 10th triangular number is T_10 = 10*(10 + 1)/2 = 55.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In the geometric doubling sequence 3, 6, 12, 24, ..., the 6th term is 96.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. With a = 3 and r = 2, the 6th term is 3 * 2^(6 - 1) = 3 * 32 = 96.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "For square numbers S_n = n^2 (1, 4, 9, 16, ...) and triangular numbers T_n = n(n+1)/2 (1, 3, 6, 10, ...), select ALL true properties:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Successive differences between square numbers form the odd sequence 3, 5, 7, 9, ..." },
            { id: "b", text: "Adding two consecutive triangular numbers T_n + T_(n-1) always gives the square number n^2" },
            { id: "c", text: "Every triangular number is strictly odd" },
            { id: "d", text: "S_12 = 144 and T_8 = 36" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and d hold universally (e.g., T_4 + T_3 = 10 + 6 = 16 = 4^2). Option c is false because triangular numbers include even numbers like 6, 10, and 28.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Propositions and Its Converses",
      description:
        "Part II, Ch. 9 — Mathematical statements, hypothesis & conclusion, converses, counterexamples, deductive proof, and proof by contradiction.",
      htmlContent: `
        <h2>1. Structure of Mathematical Proofs</h2>
        <p>Mathematics is built on <strong>deductive reasoning</strong>, not mere observation. A few verified examples suggest a conjecture, whereas a formal <strong>proof</strong> guarantees truth for infinitely many cases.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Statement vs Converse</span>
          <ul>
            <li><strong>Conditional Proposition (<span class="note-formula">P &rArr; Q</span>):</strong> "If <em>hypothesis P</em> holds, then <em>conclusion Q</em> follows."</li>
            <li><strong>Converse (<span class="note-formula">Q &rArr; P</span>):</strong> Swaps hypothesis and conclusion: "If Q holds, then P follows."</li>
            <li><strong>Crucial Rule:</strong> A true statement does <strong>NOT</strong> automatically have a true converse!</li>
          </ul>
        </div>

        <h2>2. Comparing Statements and Their Converses</h2>
        <table>
          <thead>
            <tr>
              <th>Original Statement (P &rArr; Q)</th>
              <th>Converse (Q &rArr; P)</th>
              <th>Converse True?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>If a number ends in 0, it is divisible by 5.</td>
              <td>If a number is divisible by 5, it ends in 0.</td>
              <td><strong>False</strong> (Counterexample: 15)</td>
            </tr>
            <tr>
              <td>If a polygon is a square, all angles are 90&deg;.</td>
              <td>If all angles are 90&deg;, it is a square.</td>
              <td><strong>False</strong> (Counterexample: non-square rectangle)</td>
            </tr>
            <tr>
              <td>If two sides of a triangle are equal, opposite angles are equal.</td>
              <td>If two angles of a triangle are equal, opposite sides are equal.</td>
              <td><strong>True</strong> (Isosceles Triangle Theorem)</td>
            </tr>
            <tr>
              <td>In &Delta;ABC, if &ang;C = 90&deg;, then a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>.</td>
              <td>If a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>, then &ang;C = 90&deg;.</td>
              <td><strong>True</strong> (Converse of Pythagoras)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Proof Methods</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Disproving via Counterexample</span>
          <p><strong>Claim:</strong> "If n is prime, then n + 2 is also prime."</p>
          <p><strong>Counterexample:</strong> Let <span class="note-formula">n = 7</span> (prime). Then <span class="note-formula">n + 2 = 9</span>, which is composite (3 &times; 3). One valid counterexample completely disproves a universal statement!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Proof by Contradiction</span>
          <p><strong>Theorem:</strong> Prove that the sum of an odd integer and an even integer is always odd.</p>
          <p><strong>Direct Proof:</strong> Let odd integer = <span class="note-formula">2k + 1</span> and even integer = <span class="note-formula">2m</span> (k, m &isin; Z). Sum = <span class="note-formula">(2k + 1) + 2m = 2(k + m) + 1</span>, which is of form <span class="note-formula">2q + 1</span>, hence strictly odd for all integers.</p>
        </div>
      `,
      questions: [
        {
          text: "Consider the statement: 'If x = 3, then x^2 = 9.' What is its converse, and is it true for all real x?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'If x^2 = 9, then x = 3' — True" },
            { id: "b", text: "'If x^2 = 9, then x = 3' — False (x could be -3)" },
            { id: "c", text: "'If x != 3, then x^2 != 9' — True" },
            { id: "d", text: "'If x = -3, then x^2 = 9' — False" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "The converse swaps P and Q: 'If x^2 = 9, then x = 3'. It is false because x = -3 satisfies (-3)^2 = 9.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How many counterexamples are required to prove a general 'for all' statement false?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "At least one valid counterexample" },
            { id: "b", text: "At least ten counterexamples" },
            { id: "c", text: "Infinitely many counterexamples" },
            { id: "d", text: "Counterexamples cannot disprove statements" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "A single counterexample violates 'for all' and disproves the statement immediately.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a conditional statement P => Q is true, its converse Q => P must also be true.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Example: 'All squares are rectangles' is true, but 'All rectangles are squares' is false.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements whose converses are ALSO true:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "If two lines are parallel, alternate interior angles are equal." },
            { id: "b", text: "If a triangle has a 90 deg angle, a^2 + b^2 = c^2." },
            { id: "c", text: "If n is divisible by 6, then n is even." },
            { id: "d", text: "If a number is divisible by 10, it ends in 0." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (d) are 'if and only if' equivalences whose converses hold. (c)'s converse fails for n = 4.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Given a conditional mathematical proposition P => Q ('If hypothesis P, then conclusion Q'), how is its Converse formed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By negating P without changing Q" },
            { id: "b", text: "By negating both P and Q simultaneously" },
            { id: "c", text: "By swapping the hypothesis and conclusion to form Q => P" },
            { id: "d", text: "By replacing Q with an unrelated counterexample" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The converse of 'If P, then Q' simply reverses the implication direction to 'If Q, then P' (which must be proved independently).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Consider the claim: 'For every prime number n, n + 2 is also a prime number.' Which value serves as a valid counterexample disproving this claim?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "n = 3" },
            { id: "b", text: "n = 5" },
            { id: "c", text: "n = 7" },
            { id: "d", text: "n = 9" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "n = 7 satisfies the hypothesis (7 is prime), yet n + 2 = 9 = 3 × 3 is composite. Note n = 9 is invalid because 9 is not prime to begin with.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): The statement 'If a quadrilateral is a square, all four interior angles equal 90 deg' is true, while its converse 'If all four angles of a quadrilateral equal 90 deg, it is a square' is false. Reason (R): A non-square rectangle such as 6 cm by 4 cm has four 90 deg angles without equal sides, giving a counterexample to the converse.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Every square is a rectangle, but a 6 × 4 rectangle satisfies the four-right-angle hypothesis while failing the equal-side requirement of a square.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Verifying a general algebraic statement on fifty consecutive positive integers without exception constitutes a complete deductive mathematical proof for all integers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Checking finite examples only supports a conjecture; a deductive proof is required to guarantee truth across infinitely many integers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL mathematically valid statements regarding deductive proofs and converses:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sum of odd (2k + 1) and even (2m) equals 2(k + m) + 1, proving odd + even is always odd" },
            { id: "b", text: "If two angles of a triangle are equal, the sides opposite to them are equal (Isosceles Converse)" },
            { id: "c", text: "The converse of 'If a number ends in 0, it is divisible by 5' is always true" },
            { id: "d", text: "In triangle ABC, if a^2 + b^2 = c^2, then angle C = 90 deg (Converse of Pythagoras Theorem)" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and d are rigorously true; option c fails because 15 is divisible by 5 yet does not end in 0.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "How Quantities Combine: Understanding Data",
      description:
        "Part II, Ch. 10 — Weighted averages, combined means, histograms with varying widths, frequency polygons, and visualising data combines.",
      htmlContent: `
        <h2>1. Combining Datasets & Weighted Averages</h2>
        <p>When combining test scores from two sections of different sizes, simply averaging their averages gives the WRONG answer! Each group must be weighted by its size or weight.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Combined Mean & Weighted Average Formula</span>
          <p>If group 1 has size <span class="note-formula">n<sub>1</sub></span> with mean <span class="note-formula">x&#772;<sub>1</sub></span>, and group 2 has size <span class="note-formula">n<sub>2</sub></span> with mean <span class="note-formula">x&#772;<sub>2</sub></span>:</p>
          <p><span class="note-formula">Combined Mean = (n<sub>1</sub>x&#772;<sub>1</sub> + n<sub>2</sub>x&#772;<sub>2</sub>) / (n<sub>1</sub> + n<sub>2</sub>)</span></p>
        </div>

        <h2>2. Comparing Graphical Representations</h2>
        <table>
          <thead>
            <tr>
              <th>Chart Type</th>
              <th>Best Used For</th>
              <th>Key Construction Rule</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Bar Graph</td>
              <td>Discrete categories</td>
              <td>Equal gaps between bars; uniform bar width</td>
            </tr>
            <tr>
              <td>Histogram</td>
              <td>Continuous class intervals</td>
              <td>Adjacent bars; for varying widths use adjusted height <span class="note-formula">(freq / width) &times; min width</span></td>
            </tr>
            <tr>
              <td>Frequency Polygon</td>
              <td>Comparing two distributions</td>
              <td>Plot (Class Mark, Frequency) where Class Mark = <span class="note-formula">(Upper + Lower)/2</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Combining Two Classes</span>
          <p><strong>Problem:</strong> Section A (30 students) averaged 72 marks, while Section B (20 students) averaged 82 marks. Find the combined class average.</p>
          <p><strong>Solution:</strong> Total marks = <span class="note-formula">30&times;72 + 20&times;82 = 2160 + 1640 = 3800</span>. Total students = <span class="note-formula">50</span>. Combined Mean = <span class="note-formula">3800 / 50 = 76</span> (notice it pulls closer to Section A since A is larger!).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Weighted Subject Marks</span>
          <p><strong>Problem:</strong> A course weights Homework 20%, Midterm 30%, and Final Exam 50%. If a student scores 85, 70, and 90 respectively, find the final weighted percentage.</p>
          <p><strong>Solution:</strong> <span class="note-formula">0.20(85) + 0.30(70) + 0.50(90) = 17 + 21 + 45 = 83%</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "Class A of 40 students has a mean score of 60, and Class B of 10 students has a mean score of 80. What is the combined mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "70" },
            { id: "b", text: "64" },
            { id: "c", text: "68" },
            { id: "d", text: "62" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Combined mean = (40*60 + 10*80)/(40+10) = (2400 + 800)/50 = 3200/50 = 64.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the class mark of the continuous interval 30–50?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "20" },
            { id: "b", text: "40" },
            { id: "c", text: "35" },
            { id: "d", text: "45" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Class Mark = (Lower limit + Upper limit)/2 = (30 + 50)/2 = 40.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a histogram with unequal class widths, bar heights must be adjusted so area remains proportional to frequency.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Frequency density keeps bar areas proportional to frequencies.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "For the dataset {4, 7, 7, 9, 13}, select ALL correct measures:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Mean = 8" },
            { id: "b", text: "Median = 7" },
            { id: "c", text: "Mode = 7" },
            { id: "d", text: "Range = 7" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation: "Mean = 40/5 = 8; middle value = 7; most frequent = 7; Range = 13 - 4 = 9.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is taking the simple average (Mean_1 + Mean_2) / 2 incorrect when merging test scores from two sections of different sizes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because averages cannot be added or multiplied" },
            { id: "b", text: "Because each section's mean must be weighted by its student count so larger sections contribute proportionally to the combined total" },
            { id: "c", text: "Because only the median can be combined across sections" },
            { id: "d", text: "Because dividing by 2 always gives a negative score" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Combined Mean = (n1 * xbar1 + n2 * xbar2) / (n1 + n2); unweighted averaging assumes equal sizes n1 = n2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A Science course weights Homework 20%, Midterm 30%, and Final Exam 50%. If a student scores 85, 70, and 90 respectively, what is the weighted final score?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "81.67%" },
            { id: "b", text: "85%" },
            { id: "c", text: "80%" },
            { id: "d", text: "83%" },
          ],
          correctAnswers: ["d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Weighted score = 0.20(85) + 0.30(70) + 0.50(90) = 17 + 21 + 45 = 83%.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a histogram with unequal class widths, the minimum class width is 10 (with interval 0–10 having frequency 6). If the wider interval 20–50 (width 30) has frequency 24, what adjusted bar height should be plotted for 20–50?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "24" },
            { id: "b", text: "12" },
            { id: "c", text: "8" },
            { id: "d", text: "10" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Adjusted height = (Frequency / Class Width) × Minimum Width = (24 / 30) × 10 = 8, ensuring rectangle area remains proportional to frequency.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A Frequency Polygon is constructed by plotting (Class Mark, Frequency) for consecutive intervals, making it effective for comparing two distributions on one graph.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Plotting class midpoints (Upper + Lower)/2 against frequency yields crisp overlaid curves without cluttered overlapping bars.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Section X (30 students) averaged 72 marks while Section Y (20 students) averaged 82 marks. Select ALL true statements about combining these two groups:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The combined total marks across all 50 students is 30*72 + 20*82 = 3800" },
            { id: "b", text: "The combined mean is 76, lying closer to 72 because Section X is larger" },
            { id: "c", text: "The unweighted average (72 + 82)/2 = 77 overestimates the true combined mean" },
            { id: "d", text: "Even if Section Y also had 30 students, the combined mean would still remain 76" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are correct (3800 / 50 = 76). If both sections had 30 students, equal weights would give (72 + 82)/2 = 77.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The World of Algorithms",
      description:
        "Part II, Ch. 11 — Algorithmic thinking, Euclid's division algorithm for GCD/HCF, invariants, termination, and prime sieving.",
      htmlContent: `
        <h2>1. What Is an Algorithm?</h2>
        <p>An <strong>algorithm</strong> is a finite, unambiguous, step-by-step procedure that transforms valid inputs into the desired output and is guaranteed to terminate. Chapter 11 bridges classical mathematics and modern computing.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Pillars of a Valid Algorithm</span>
          <ol>
            <li><strong>Precision:</strong> Every step has a clear, unambiguous instruction.</li>
            <li><strong>Finiteness:</strong> It must terminate after a finite number of steps.</li>
            <li><strong>Correctness (Invariants):</strong> A key mathematical property stays preserved across steps.</li>
            <li><strong>Efficiency:</strong> Faster algorithms scale cleanly to huge inputs (e.g., Euclid's GCD vs checking all divisors).</li>
          </ol>
        </div>

        <h2>2. Euclid's Division Algorithm for HCF (GCD)</h2>
        <p>For positive integers <span class="note-formula">a &gt; b</span>, write <span class="note-formula">a = bq + r</span> (<span class="note-formula">0 &le; r &lt; b</span>). The key invariant is: <span class="note-formula">gcd(a, b) = gcd(b, r)</span>. Replace (a, b) with (b, r) until <span class="note-formula">r = 0</span>; the last non-zero divisor is the HCF!</p>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Tracing Euclid's Algorithm</span>
          <p><strong>Problem:</strong> Find <span class="note-formula">HCF(252, 105)</span> and <span class="note-formula">LCM(252, 105)</span>.</p>
          <ol>
            <li><span class="note-formula">252 = 105 &times; 2 + 42</span></li>
            <li><span class="note-formula">105 = 42 &times; 2 + 21</span></li>
            <li><span class="note-formula">42 = 21 &times; 2 + 0</span> &rarr; Remainder is 0! Last divisor = <strong>21</strong>.</li>
            <li>So <span class="note-formula">HCF = 21</span>, and <span class="note-formula">LCM = (252 &times; 105) / 21 = 1260</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Sieve of Eratosthenes</span>
          <p>To find all primes up to N (say N = 50), list 2..50, keep 2 and cross out multiples of 2; keep 3 and cross out multiples of 3; repeat for primes <span class="note-formula">p &le; &radic;N</span> (here p &le; 7: 2, 3, 5, 7). Every uncrossed number is guaranteed prime!</p>
        </div>
      `,
      questions: [
        {
          text: "Applying Euclid's algorithm to (196, 56), what is the remainder after the first division step?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "14" },
            { id: "b", text: "28" },
            { id: "c", text: "0" },
            { id: "d", text: "42" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "196 = 56 * 3 + 28, so the first remainder is 28 (and then 56 = 28*2 + 0, giving HCF = 28).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If HCF(a, b) = 12 and a * b = 2160, what is LCM(a, b)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "120" },
            { id: "b", text: "160" },
            { id: "c", text: "180" },
            { id: "d", text: "240" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "LCM = (a * b) / HCF = 2160 / 12 = 180.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Euclid's division step a = bq + r, the remainder r strictly decreases with each iteration until it hits 0.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Since 0 <= r < b, the sequence of remainders is strictly decreasing non-negative integers, guaranteeing termination.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are true about algorithmic thinking & the Sieve of Eratosthenes?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "To sieve primes up to 100, we only need to cross out multiples of primes <= 10." },
            { id: "b", text: "An algorithm must terminate in finite steps." },
            { id: "c", text: "gcd(a, b) equals gcd(b, a mod b)." },
            { id: "d", text: "1 is the smallest prime number." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation: "(a), (b), (c) are true. 2 is the smallest prime; 1 is neither prime nor composite.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which mathematical invariant guarantees that Euclid's Division Algorithm (a = bq + r) preserves the exact HCF at every iterative step?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "gcd(a, b) = gcd(a, q)" },
            { id: "b", text: "gcd(a, b) = a + b" },
            { id: "c", text: "gcd(a, b) = gcd(b, r)" },
            { id: "d", text: "gcd(a, b) = q * r" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Since any common divisor of a and b also divides r = a - bq (and vice versa), gcd(a, b) = gcd(b, r) remains invariant until r = 0.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Trace Euclid's Division Algorithm completely on (252, 105) to find HCF(252, 105) and LCM(252, 105):",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "HCF = 21; LCM = 1260" },
            { id: "b", text: "HCF = 7; LCM = 3780" },
            { id: "c", text: "HCF = 42; LCM = 630" },
            { id: "d", text: "HCF = 21; LCM = 2520" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "252 = 105*2 + 42; 105 = 42*2 + 21; 42 = 21*2 + 0 => HCF = 21. Then LCM = (252 * 105) / 21 = 1260.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: To find every prime number up to N = 200 using the Sieve of Eratosthenes, after crossing out multiples of 2, 3, 5, 7, 11, and 13, why can we stop without sieving multiples of 17?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because 17 is not an odd prime" },
            { id: "b", text: "Because 17^2 = 289 > 200, so every composite <= 200 already has at least one prime factor <= 13" },
            { id: "c", text: "Because 200 is a multiple of 10" },
            { id: "d", text: "Because the sieve never tests primes above 11 for any N" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Any composite c <= 200 must have a factor <= sqrt(200) (~14.14), so its smallest prime factor is <= 13 and has already been crossed out.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A step-by-step mathematical procedure that loops infinitely without ever reaching a stopping condition still qualifies as a valid algorithm as long as every step is precise.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Finiteness (guaranteed termination after a finite number of steps) is one of the four mandatory pillars of an algorithm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about algorithmic thinking and Euclid's Division Algorithm:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The four pillars of an algorithm are Precision, Finiteness, Correctness (Invariants), and Efficiency" },
            { id: "b", text: "When remainder r hits 0 in Euclid's algorithm, the last non-zero divisor equals the HCF" },
            { id: "c", text: "For positive integers a and b, HCF(a, b) * LCM(a, b) = a * b" },
            { id: "d", text: "In the division step 252 = 105 * 2 + 42, the remainder is 105" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; in 252 = 105 * 2 + 42, 105 is the divisor and 42 is the remainder.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Quadrilaterals",
      description:
        "Part II, Ch. 12 — Properties of parallelograms, rectangles, rhombuses, squares, Midpoint Theorem, Varignon's theorem, and centroids.",
      htmlContent: `
        <h2>1. Classification & Diagonal Properties</h2>
        <p>Every four-sided polygon has interior angle sum <span class="note-formula">360&deg;</span>. Special quadrilaterals inherit symmetry properties depending on parallel sides, side equality, and right angles.</p>
        <table>
          <thead>
            <tr>
              <th>Quadrilateral</th>
              <th>Sides</th>
              <th>Diagonals</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Parallelogram</td>
              <td>Opposite sides parallel & equal</td>
              <td>Bisect each other</td>
            </tr>
            <tr>
              <td>Rectangle</td>
              <td>Opposite equal, all angles 90&deg;</td>
              <td>Equal & bisect each other</td>
            </tr>
            <tr>
              <td>Rhombus</td>
              <td>All 4 sides equal</td>
              <td>Bisect each other at <strong>90&deg;</strong></td>
            </tr>
            <tr>
              <td>Square</td>
              <td>All sides equal, all angles 90&deg;</td>
              <td>Equal & bisect each other at 90&deg;</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Midpoint Theorem & Varignon's Theorem</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Landmark Theorems</span>
          <ul>
            <li><strong>Midpoint Theorem:</strong> The line segment joining midpoints of any two sides of a triangle is <strong>parallel to the third side</strong> and <strong>half of its length</strong>.</li>
            <li><strong>Varignon's Theorem:</strong> Joining the midpoints of consecutive sides of <em>any</em> quadrilateral ALWAYS produces a <strong>parallelogram</strong>!</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Midpoint Theorem Application</span>
          <p><strong>Problem:</strong> In &Delta;PQR, sides PQ = 10 cm, QR = 14 cm, PR = 12 cm. A, B, C are midpoints of PQ, QR, PR respectively. Find the perimeter of &Delta;ABC.</p>
          <p><strong>Solution:</strong> By the Midpoint Theorem, <span class="note-formula">AB = &frac12;PR = 6</span>, <span class="note-formula">BC = &frac12;PQ = 5</span>, <span class="note-formula">AC = &frac12;QR = 7</span>. Perimeter = <span class="note-formula">6 + 5 + 7 = 18 cm</span> (half the perimeter of &Delta;PQR).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Parallelogram Angle Bisectors</span>
          <p>Adjacent angles of a parallelogram are supplementary (<span class="note-formula">&ang;A + &ang;B = 180&deg;</span>). Therefore bisectors of two adjacent angles meet at <span class="note-formula">&frac12;(180&deg;) = 90&deg;</span>, forming an internal rectangle!</p>
        </div>
      `,
      questions: [
        {
          text: "If the diagonals of a quadrilateral bisect each other at right angles (90 deg) and are unequal in length, the figure is always a:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rectangle" },
            { id: "b", text: "Rhombus" },
            { id: "c", text: "Square" },
            { id: "d", text: "Trapezium" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Bisecting diagonals => parallelogram; perpendicular diagonals => rhombus; unequal diagonals exclude square.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In triangle ABC, D and E are midpoints of AB and AC. If BC = 18 cm, then DE equals:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9 cm" },
            { id: "b", text: "6 cm" },
            { id: "c", text: "36 cm" },
            { id: "d", text: "12 cm" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "By the Midpoint Theorem, DE = (1/2) * BC = 9 cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Joining the midpoints of adjacent sides of ANY quadrilateral always forms a parallelogram (Varignon's theorem).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Two opposite midpoint segments are both parallel to and half the diagonal, hence parallel and equal to each other.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements true for every parallelogram ABCD:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Opposite sides are equal and parallel" },
            { id: "b", text: "Opposite angles are equal" },
            { id: "c", text: "Adjacent angles sum to 180 deg" },
            { id: "d", text: "Diagonals are always equal in length" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation: "(a), (b), (c) always hold in every parallelogram. Equal diagonals only occur in rectangles/squares.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which landmark theorem guarantees that joining the midpoints of consecutive sides of ANY quadrilateral always forms a parallelogram?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pythagoras Theorem" },
            { id: "b", text: "Heron's Theorem" },
            { id: "c", text: "Varignon's Theorem" },
            { id: "d", text: "Euclid's Division Lemma" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Varignon's Theorem applies the Midpoint Theorem to the two diagonals of any quadrilateral, proving the midpoint quadrilateral has parallel, equal opposite sides.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In triangle PQR, PQ = 14 cm, QR = 18 cm, and PR = 16 cm. Points A, B, and C are the midpoints of PQ, QR, and PR respectively. Find the perimeter of triangle ABC:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "48 cm" },
            { id: "b", text: "16 cm" },
            { id: "c", text: "24 cm" },
            { id: "d", text: "32 cm" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "By the Midpoint Theorem, AB = 1/2 PR = 8 cm, BC = 1/2 PQ = 7 cm, AC = 1/2 QR = 9 cm. Perimeter = 8 + 7 + 9 = 24 cm (half of 48 cm).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): In any parallelogram ABCD, the bisectors of two adjacent interior angles A and B always intersect at 90 deg. Reason (R): Adjacent angles of a parallelogram are supplementary (A + B = 180 deg), so A/2 + B/2 = 90 deg, leaving 90 deg for the angle of intersection.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Because half of two supplementary angles sum to 90 deg, the angle-sum property of a triangle forces the bisectors to meet perpendicularly—forming an inner rectangle.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If the diagonals of a quadrilateral are equal in length and bisect each other at right angles (90 deg), the quadrilateral is always a square.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Bisecting diagonals make it a parallelogram; equal diagonals make it a rectangle; perpendicular diagonals make it a rhombus—combined, it is a square.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Let PQRS be any rectangle. Select ALL properties that ALWAYS hold true for PQRS:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Diagonals PR and QS are equal in length and bisect each other" },
            { id: "b", text: "Every interior angle measures 90 deg" },
            { id: "c", text: "Diagonals PR and QS always intersect at 90 deg" },
            { id: "d", text: "Opposite sides are parallel and equal" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and d hold for every rectangle; perpendicular diagonals occur only in squares (not general non-square rectangles).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Two Variables, One Line",
      description:
        "Part II, Ch. 13 — Linear equations ax + by + c = 0, infinite solutions, intercepts, horizontal/vertical lines, and line intersection.",
      htmlContent: `
        <h2>1. Linear Equations in Two Variables</h2>
        <p>Unlike <span class="note-formula">ax + b = 0</span> (one solution), an equation <span class="note-formula">ax + by + c = 0</span> (where a and b are not both zero) represents a straight line containing <strong>infinitely many ordered-pair solutions</strong> <span class="note-formula">(x, y)</span>.</p>

        <h2>2. Special Lines & Intercept Form</h2>
        <table>
          <thead>
            <tr>
              <th>Equation</th>
              <th>Geometric Line</th>
              <th>Intercepts</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">y = k</span> (a = 0)</td>
              <td>Horizontal line parallel to x-axis</td>
              <td>y-intercept at (0, k)</td>
            </tr>
            <tr>
              <td><span class="note-formula">x = h</span> (b = 0)</td>
              <td>Vertical line parallel to y-axis</td>
              <td>x-intercept at (h, 0)</td>
            </tr>
            <tr>
              <td><span class="note-formula">y = mx</span> (c = 0)</td>
              <td>Line passing through Origin (0, 0)</td>
              <td>Both intercepts at (0, 0)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Finding Intercepts & Plotting</span>
          <p><strong>Problem:</strong> Express <span class="note-formula">3x + 4y = 12</span> in standard form and find where it cuts the x-axis and y-axis.</p>
          <ul>
            <li>Standard form: <span class="note-formula">3x + 4y - 12 = 0</span> (a = 3, b = 4, c = -12).</li>
            <li>x-intercept (set y = 0): <span class="note-formula">3x = 12 &rArr; (4, 0)</span>.</li>
            <li>y-intercept (set x = 0): <span class="note-formula">4y = 12 &rArr; (0, 3)</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Parameter k</span>
          <p>If <span class="note-formula">(2, -3)</span> lies on the line <span class="note-formula">2x - ky = 10</span>, substitute x = 2, y = -3: <span class="note-formula">2(2) - k(-3) = 10 &rArr; 4 + 3k = 10 &rArr; 3k = 6 &rArr; k = 2</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "How many ordered-pair solutions does the equation 2x + 5y = 10 have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Unique solution" },
            { id: "b", text: "Exactly two solutions" },
            { id: "c", text: "Infinitely many solutions" },
            { id: "d", text: "No solution" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "For any real x, y = (10 - 2x)/5 gives a valid point on the line, yielding infinitely many solutions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where does the line 5x - 2y = 20 intersect the x-axis?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(0, -10)" },
            { id: "b", text: "(4, 0)" },
            { id: "c", text: "(0, 4)" },
            { id: "d", text: "(-4, 0)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "On the x-axis, y = 0. Substituting gives 5x = 20 => x = 4, so the point is (4, 0).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The graph of x = -5 is a straight line parallel to the y-axis at a distance of 5 units to the left of the origin.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Every point on x = -5 has x-coordinate -5 regardless of y, forming a vertical line parallel to the y-axis.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which points lie on the line y = 3x - 1?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(0, -1)" },
            { id: "b", text: "(2, 5)" },
            { id: "c", text: "(-1, -4)" },
            { id: "d", text: "(1, 3)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "At x=0, y=-1; at x=2, y=5; at x=-1, y=-4. For x=1, y = 3(1)-1 = 2 (not 3).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What geometric property is shared by every linear equation of the form y = mx (where c = 0, such as y = 4x or y = -2x)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Its graph is always parallel to the x-axis" },
            { id: "b", text: "Its graph never enters Quadrant I or III" },
            { id: "c", text: "Its graph is a vertical line parallel to the y-axis" },
            { id: "d", text: "Its straight-line graph passes directly through the Origin (0, 0)" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Substituting x = 0 into y = mx yields y = 0, confirming (0, 0) satisfies every equation with c = 0.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If the ordered pair (3, -2) lies on the line 4x - ky = 18, what is the value of k?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-3" },
            { id: "b", text: "3" },
            { id: "c", text: "6" },
            { id: "d", text: "2" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Substituting x = 3 and y = -2 gives 4(3) - k(-2) = 18 => 12 + 2k = 18 => 2k = 6 => k = 3.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Find the x-intercept and y-intercept of the line 3x + 4y = 24, and calculate the area of the right triangle formed between this line and the two coordinate axes:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(8, 0) and (0, 6); Area = 24 sq. units" },
            { id: "b", text: "(6, 0) and (0, 8); Area = 48 sq. units" },
            { id: "c", text: "(8, 0) and (0, 6); Area = 48 sq. units" },
            { id: "d", text: "(4, 0) and (0, 3); Area = 6 sq. units" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Setting y = 0 gives x = 8 -> (8, 0); setting x = 0 gives y = 6 -> (0, 6). Triangle area = 1/2 * 8 * 6 = 24 sq. units.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The graph of 2y - 7 = 0 is a vertical straight line parallel to the y-axis.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. 2y - 7 = 0 simplifies to y = 3.5, which is a horizontal line parallel to the x-axis at height 3.5.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Consider the linear equation 2x + 3y - 12 = 0. Select ALL mathematically true statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "In standard form ax + by + c = 0, we have a = 2, b = 3, and c = -12" },
            { id: "b", text: "Its line crosses the x-axis at (6, 0) and the y-axis at (0, 4)" },
            { id: "c", text: "The point (3, 2) lies on this line" },
            { id: "d", text: "It has at most two ordered-pair solutions (x, y)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are true (2(3) + 3(2) - 12 = 0). Every two-variable linear equation has infinitely many solutions along its line.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Math of Space: Surface Area and Volume",
      description:
        "Part II, Ch. 14 — Surface areas and volumes of cuboids, cylinders, right circular cones, pyramids, spheres, hemispheres, and capacity conversions.",
      htmlContent: `
        <h2>1. Master 3D Mensuration Formulas</h2>
        <p>Understanding surface area (wrapping material required) vs volume (capacity held inside) is essential across packaging, architecture, and engineering. Remember <span class="note-formula">1 m<sup>3</sup> = 1000 litres</span> and <span class="note-formula">1000 cm<sup>3</sup> = 1 litre</span>.</p>
        <table>
          <thead>
            <tr>
              <th>3D Solid</th>
              <th>Curved / Lateral SA</th>
              <th>Total Surface Area (TSA)</th>
              <th>Volume</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cuboid (l, b, h)</td>
              <td><span class="note-formula">2h(l + b)</span></td>
              <td><span class="note-formula">2(lb + bh + hl)</span></td>
              <td><span class="note-formula">l &times; b &times; h</span></td>
            </tr>
            <tr>
              <td>Right Cylinder (r, h)</td>
              <td><span class="note-formula">2&pi;rh</span></td>
              <td><span class="note-formula">2&pi;r(r + h)</span></td>
              <td><span class="note-formula">&pi;r<sup>2</sup>h</span></td>
            </tr>
            <tr>
              <td>Right Cone (<span class="note-formula">l=&radic;(r<sup>2</sup>+h<sup>2</sup>)</span>)</td>
              <td><span class="note-formula">&pi;rl</span></td>
              <td><span class="note-formula">&pi;r(r + l)</span></td>
              <td><span class="note-formula">&frac13;&pi;r<sup>2</sup>h</span></td>
            </tr>
            <tr>
              <td>Sphere (radius r)</td>
              <td><span class="note-formula">4&pi;r<sup>2</sup></span></td>
              <td><span class="note-formula">4&pi;r<sup>2</sup></span></td>
              <td><span class="note-formula">(4/3)&pi;r<sup>3</sup></span></td>
            </tr>
            <tr>
              <td>Hemisphere (radius r)</td>
              <td><span class="note-formula">2&pi;r<sup>2</sup></span></td>
              <td><span class="note-formula">3&pi;r<sup>2</sup></span></td>
              <td><span class="note-formula">(2/3)&pi;r<sup>3</sup></span></td>
            </tr>
          </tbody>
        </table>

        <h2>2. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Conical Tent Canvas & Volume</span>
          <p><strong>Problem:</strong> A conical tent has radius r = 7 m and vertical height h = 24 m. Find the canvas area required (ignoring waste) and the air volume inside. (Take <span class="note-formula">&pi; = 22/7</span>)</p>
          <ol>
            <li>Slant height <span class="note-formula">l = &radic;(r<sup>2</sup> + h<sup>2</sup>) = &radic;(7<sup>2</sup> + 24<sup>2</sup>) = &radic;(49 + 576) = &radic;625 = 25 m</span>.</li>
            <li>Canvas Area (CSA) = <span class="note-formula">&pi;rl = (22/7) &times; 7 &times; 25 = 550 m<sup>2</sup></span>.</li>
            <li>Volume = <span class="note-formula">&frac13;&pi;r<sup>2</sup>h = &frac13; &times; (22/7) &times; 49 &times; 24 = 22 &times; 7 &times; 8 = 1232 m<sup>3</sup></span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Hemisphere Total Surface Area & Ratio</span>
          <p>If a solid sphere is sliced through its centre into two equal hemispheres, each hemisphere gains a flat circular face of area <span class="note-formula">&pi;r<sup>2</sup></span>, making TSA = <span class="note-formula">2&pi;r<sup>2</sup> + &pi;r<sup>2</sup> = 3&pi;r<sup>2</sup></span>!</p>
        </div>
      `,
      questions: [
        {
          text: "A cone has radius 6 cm and height 8 cm. What is its curved surface area in terms of pi?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "48 pi cm^2" },
            { id: "b", text: "60 pi cm^2" },
            { id: "c", text: "96 pi cm^2" },
            { id: "d", text: "36 pi cm^2" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Slant height l = sqrt(6^2 + 8^2) = 10 cm. CSA = pi * r * l = pi * 6 * 10 = 60 pi cm^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If the radius of a sphere is doubled, its volume becomes how many times the original volume?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 times" },
            { id: "b", text: "4 times" },
            { id: "c", text: "8 times" },
            { id: "d", text: "16 times" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Volume is proportional to r^3; (2r)^3 = 8r^3.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The volume of a right circular cone is one-third the volume of a cylinder having the same base radius and height.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "V_cone = (1/3) pi r^2 h = (1/3) V_cylinder.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct statements about a hemisphere of radius 7 cm (pi = 22/7):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Curved surface area = 308 cm^2" },
            { id: "b", text: "Total surface area = 462 cm^2" },
            { id: "c", text: "Base area = 154 cm^2" },
            { id: "d", text: "Total surface area = 308 cm^2" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "CSA = 2*(22/7)*49 = 308 cm^2; base area = pi*49 = 154 cm^2; TSA = 3*154 = 462 cm^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is the Total Surface Area (TSA) of a solid hemisphere 3*pi*r^2 rather than 2*pi*r^2?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because its curved surface area equals 3*pi*r^2" },
            { id: "b", text: "Because slicing adds two triangular faces" },
            { id: "c", text: "Because slicing a sphere through its centre exposes a flat circular base of area pi*r^2 in addition to the curved surface 2*pi*r^2" },
            { id: "d", text: "Because a sphere has surface area 6*pi*r^2" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A solid hemisphere consists of half the sphere's curved shell (2*pi*r^2) plus the newly exposed circular cross-section (pi*r^2), totalling 3*pi*r^2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A conical tent has radius r = 7 m and vertical height h = 24 m. Taking pi = 22/7, find the canvas area (CSA) required and its inner air volume:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "550 m^2; 1232 m^3" },
            { id: "b", text: "704 m^2; 3696 m^3" },
            { id: "c", text: "550 m^2; 3696 m^3" },
            { id: "d", text: "1100 m^2; 1232 m^3" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Slant height l = sqrt(7^2 + 24^2) = 25 m. CSA = (22/7)*7*25 = 550 m^2. Volume = (1/3)*(22/7)*49*24 = 1232 m^3.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A cylindrical water tank has internal radius 1.4 m and height 2.5 m. Taking pi = 22/7 and 1 m^3 = 1000 litres, how many litres of water does it hold when completely full?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1,540 litres" },
            { id: "b", text: "30,800 litres" },
            { id: "c", text: "7,700 litres" },
            { id: "d", text: "15,400 litres" },
          ],
          correctAnswers: ["d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "V = pi * r^2 * h = (22/7) * 1.4 * 1.4 * 2.5 = 15.4 m^3. Multiplying by 1000 gives 15,400 litres.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In capacity conversions, 1 cubic metre (1 m^3) equals 1,000 litres, whereas 1,000 cubic centimetres (1,000 cm^3) equals 1 litre.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Since 1 m^3 = 1,000,000 cm^3 and 1,000 cm^3 = 1 litre, 1 m^3 holds 1,000 litres.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate 3D mensuration formulas (with radius r, height h, slant height l):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Surface area of a sphere = 4*pi*r^2 and Volume = (4/3)*pi*r^3" },
            { id: "b", text: "Lateral surface area of a cuboid = 2h(l + b)" },
            { id: "c", text: "Total surface area of a closed cylinder = 2*pi*r(r + h)" },
            { id: "d", text: "For every right circular cone, slant height l equals r + h" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Formulas a, b, and c are exact; for a right circular cone, slant height satisfies Pythagoras' theorem l = sqrt(r^2 + h^2), not r + h.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
