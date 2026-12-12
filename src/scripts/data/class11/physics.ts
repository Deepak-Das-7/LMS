import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS11_PHYSICS: SeedSubjectSpec = {
  name: "Physics",
  description:
    "NCERT Class 11 Physics (Part I & II) — Complete CBSE & JEE/NEET foundation covering units & dimensions, kinematics, Newton's laws, work-energy, rotational mechanics, gravitation, elasticity, fluid dynamics, thermal physics, thermodynamics, kinetic theory, oscillations, and waves.",
  books: [
    {
      title: "Class 11 Physics — Complete Formula, Derivation & Numerical Handbook",
      author: "EduPulse Physics Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF handbook covering SI base units, dimensional formulas, calculus kinematics, rotational inertia table, thermodynamic laws, SHM, and wave equations across all 14 NCERT Class 11 Physics chapters.",
      fileName: "class11-physics-formula-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Units, Kinematics & Laws of Motion (Ch. 1 - 4)",
          lines: [
            "1. SI Base Quantities: Length (m), Mass (kg), Time (s), Electric Current (A), Thermodynamic Temp (K), Amount (mol), Luminous Intensity (cd).",
            "   Dimensional Formulae: Force [M L T^-2], Energy/Work [M L^2 T^-2], Pressure [M L^-1 T^-2], Universal G [M^-1 L^3 T^-2], Planck h [M L^2 T^-1].",
            "   Error Propagation: If Z = A^a B^b / C^c, max fractional error dZ/Z = a(dA/A) + b(dB/B) + c(dC/C).",
            "2. 1D Calculus Kinematics: v = dx/dt, a = dv/dt = v(dv/dx). Constant a: v = u + at, s = ut + 1/2 a t^2, v^2 = u^2 + 2as, s_n = u + a(n - 1/2).",
            "3. Vectors & Projectiles: R = sqrt(A^2 + B^2 + 2AB cos theta). Dot: A.B = AB cos theta; Cross: |AxB| = AB sin theta.",
            "   Projectile: T = 2u sin theta / g, H = u^2 sin^2 theta / (2g), R = u^2 sin(2 theta) / g. Centripetal accel: a_c = v^2/r = omega^2 r.",
            "4. Laws of Motion: F = dp/dt = ma. Friction: f_s <= mu_s N, f_k = mu_k N. Banking angle with friction: v_max = sqrt(Rg(mu + tan theta)/(1 - mu tan theta)).",
          ],
        },
        {
          heading: "Part I: Work-Energy, Rotational Motion & Gravitation (Ch. 5 - 7)",
          lines: [
            "5. Work-Energy: W = integral(F.dr) = Delta K. Spring U = 1/2 k x^2. Vertical circle min speeds: bottom sqrt(5gR), top sqrt(gR).",
            "   1D Elastic Collision: e = 1; v1 = ((m1-m2)u1 + 2m2 u2)/(m1+m2); v2 = (2m1 u1 + (m2-m1)u2)/(m1+m2).",
            "6. Rotational Mechanics: R_cm = sum(m_i r_i)/M. Torque tau = r x F = I alpha; Angular momentum L = r x p = I omega.",
            "   Parallel axis: I = I_cm + M d^2. Perpendicular axis (planar): I_z = I_x + I_y. Rolling KE = 1/2 M v^2 (1 + k^2/R^2); accel on incline = g sin theta / (1 + k^2/R^2).",
            "7. Gravitation: F = G m1 m2 / r^2; g(h) = g(1 - 2h/R) for h << R; g(d) = g(1 - d/R). Escape speed v_e = sqrt(2GM/R) = sqrt(2gR) = 11.2 km/s. Orbital v_o = sqrt(GM/r).",
          ],
        },
        {
          heading: "Part II: Properties of Matter, Thermodynamics, KTG, SHM & Waves (Ch. 8 - 14)",
          lines: [
            "8. Solids: Young's Y = (F L)/(A dL); Bulk B = -V dP/dV; Shear G = F/(A theta); Elastic energy density u = 1/2 * stress * strain.",
            "9. Fluids: Bernoulli: P + 1/2 rho v^2 + rho g h = const. Stokes drag: F = 6 pi eta r v. Terminal speed v_t = 2 r^2 (rho - sigma) g / (9 eta). Excess pressure drop = 2T/R, bubble = 4T/R.",
            "10. Thermal Physics: dL = L alpha dT, gamma = 3 alpha. Conduction dQ/dt = -k A dT/dx. Wien's law lambda_m T = b; Stefan E = e sigma T^4.",
            "11. Thermodynamics: First Law dQ = dU + dW. Isothermal W = nRT ln(V2/V1). Adiabatic P V^gamma = const, W = nR(T1 - T2)/(gamma - 1). Carnot eta = 1 - T2/T1.",
            "12. Kinetic Theory: P = 1/3 rho v_rms^2; v_rms = sqrt(3RT/M); K_avg = f/2 k_B T per molecule; C_v = f/2 R, C_p = (f/2 + 1)R, gamma = 1 + 2/f.",
            "13. Oscillations: a = -omega^2 x, x = A sin(omega t + phi), v = omega sqrt(A^2 - x^2), T_spring = 2 pi sqrt(m/k), T_pendulum = 2 pi sqrt(L/g).",
            "14. Waves: y(x,t) = A sin(kx - omega t + phi), v = omega/k = f lambda. String speed v = sqrt(T/mu). Sound v = sqrt(gamma RT/M). Organ pipes: open f_n = n v/(2L), closed f_n = (2n-1)v/(4L).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Physics — Part I Mechanics & Gravitation Unit Exam",
      description:
        "Comprehensive Part I exam covering Units & Dimensions, 1D/2D Kinematics, Laws of Motion, Work-Energy-Power, Rotational Mechanics, and Gravitation (Chapters 1 to 7).",
      durationMinutes: 60,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Units and Measurements",
        "Motion in a Straight Line",
        "Motion in a Plane",
        "Laws of Motion",
        "Work, Energy and Power",
        "System of Particles and Rotational Motion",
        "Gravitation",
      ],
    },
    {
      title: "Class 11 Physics — Part II Matter, Thermodynamics & Waves Unit Exam",
      description:
        "Comprehensive Part II exam covering Elasticity, Fluids, Thermal Physics, Thermodynamics, Kinetic Theory, Oscillations, and Waves (Chapters 8 to 14).",
      durationMinutes: 60,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Mechanical Properties of Solids",
        "Mechanical Properties of Fluids",
        "Thermal Properties of Matter",
        "Thermodynamics",
        "Kinetic Theory",
        "Oscillations",
        "Waves",
      ],
    },
  ],
  chapters: [
    {
      title: "Units and Measurements",
      description:
        "Part I, Ch. 1 — SI base & supplementary units, significant figures, dimensional analysis, homogeneity principle, and error propagation.",
      htmlContent: `
        <h2>1. Learning Objectives & Chapter Scope</h2>
        <p>Physics relies on precise quantitative measurement. Every physical quantity is expressed as a numerical magnitude multiplied by a standard unit: <span class="note-formula">Q = n &times; u</span>. In this rationalized NCERT chapter, you will master the International System (SI) of units, rules of significant figures, dimensional equations, and the propagation of experimental uncertainties.</p>
        <ul>
          <li>Recall the seven SI base quantities and two supplementary dimensionless units (radian and steradian).</li>
          <li>Apply rounding and significant-figure rules in arithmetic operations.</li>
          <li>Derive dimensional formulas for mechanical, thermal, and electromagnetic constants.</li>
          <li>Verify physical equations, convert units, and deduce empirical relations using dimensional analysis.</li>
        </ul>

        <h2>2. SI Units & Dimensional Formulas</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Seven SI Base Quantities & Dimensions</span>
          <p>The dimensions of a physical quantity are the powers to which the base quantities are raised to represent it: Mass <span class="note-formula">[M]</span>, Length <span class="note-formula">[L]</span>, Time <span class="note-formula">[T]</span>, Electric Current <span class="note-formula">[A]</span>, Thermodynamic Temperature <span class="note-formula">[K]</span>, Amount of Substance <span class="note-formula">[mol]</span>, Luminous Intensity <span class="note-formula">[cd]</span>.</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Physical Quantity</th>
              <th>Formula</th>
              <th>SI Unit</th>
              <th>Dimensional Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Force (F)</td>
              <td>m &times; a</td>
              <td>N (kg&middot;m&middot;s<sup>-2</sup>)</td>
              <td><span class="note-formula">[M<sup>1</sup> L<sup>1</sup> T<sup>-2</sup>]</span></td>
            </tr>
            <tr>
              <td>Work / Energy / Torque</td>
              <td>F &middot; d</td>
              <td>J (N&middot;m)</td>
              <td><span class="note-formula">[M<sup>1</sup> L<sup>2</sup> T<sup>-2</sup>]</span></td>
            </tr>
            <tr>
              <td>Pressure / Stress / Modulus</td>
              <td>F / A</td>
              <td>Pa (N&middot;m<sup>-2</sup>)</td>
              <td><span class="note-formula">[M<sup>1</sup> L<sup>-1</sup> T<sup>-2</sup>]</span></td>
            </tr>
            <tr>
              <td>Universal Gravitational Constant (G)</td>
              <td>F r<sup>2</sup> / (m<sub>1</sub> m<sub>2</sub>)</td>
              <td>N&middot;m<sup>2</sup>&middot;kg<sup>-2</sup></td>
              <td><span class="note-formula">[M<sup>-1</sup> L<sup>3</sup> T<sup>-2</sup>]</span></td>
            </tr>
            <tr>
              <td>Coefficient of Viscosity (&eta;)</td>
              <td>F / (A dv/dx)</td>
              <td>Pa&middot;s (Poiseuille)</td>
              <td><span class="note-formula">[M<sup>1</sup> L<sup>-1</sup> T<sup>-1</sup>]</span></td>
            </tr>
            <tr>
              <td>Planck's Constant (h) / Angular Momentum</td>
              <td>E / &nu; ; r &times; p</td>
              <td>J&middot;s</td>
              <td><span class="note-formula">[M<sup>1</sup> L<sup>2</sup> T<sup>-1</sup>]</span></td>
            </tr>
            <tr>
              <td>Surface Tension (T)</td>
              <td>F / L</td>
              <td>N&middot;m<sup>-1</sup></td>
              <td><span class="note-formula">[M<sup>1</sup> L<sup>0</sup> T<sup>-2</sup>]</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Significant Figures & Error Propagation</h2>
        <p><strong>Significant figures</strong> include all reliable digits plus the first uncertain digit. Key rules:</p>
        <ul>
          <li>All non-zero digits and zeros between non-zero digits are significant (e.g., <span class="note-formula">20.04</span> has 4 sig figs).</li>
          <li>Leading zeros are never significant (<span class="note-formula">0.0052</span> has 2 sig figs). Trailing zeros after a decimal point ARE significant (<span class="note-formula">3.500</span> has 4 sig figs).</li>
          <li><strong>Addition/Subtraction:</strong> Round the result to the <em>fewest decimal places</em> among the operands.</li>
          <li><strong>Multiplication/Division:</strong> Round the result to the <em>fewest significant figures</em> among the operands.</li>
        </ul>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Combination of Errors (Calculus Derivation)</span>
          <p>Suppose <span class="note-formula">Z = A<sup>a</sup> B<sup>b</sup> / C<sup>c</sup></span>. Taking natural logarithms on both sides:</p>
          <p><span class="note-formula">ln Z = a ln A + b ln B - c ln C</span>. Differentiating: <span class="note-formula">&Delta;Z/Z = a(&Delta;A/A) + b(&Delta;B/B) - c(&Delta;C/C)</span>.</p>
          <p>For <strong>maximum possible fractional error</strong>, errors always add constructively regardless of sign:</p>
          <p><span class="note-formula">(&Delta;Z/Z)<sub>max</sub> = a(&Delta;A/A) + b(&Delta;B/B) + c(&Delta;C/C)</span></p>
        </div>

        <h2>4. Step-by-Step Solved Numericals (CBSE & JEE Level)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Deducing a Formula Dimensionally</span>
          <p><strong>Problem:</strong> The time period <span class="note-formula">T</span> of a small oscillating drop depends on its density <span class="note-formula">&rho;</span>, radius <span class="note-formula">r</span>, and surface tension <span class="note-formula">S</span>. Derive the relation using dimensional analysis.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Let <span class="note-formula">T = k &rho;<sup>a</sup> r<sup>b</sup> S<sup>c</sup></span>, where <span class="note-formula">k</span> is a dimensionless constant.</li>
            <li>Write dimensions: <span class="note-formula">[M<sup>0</sup> L<sup>0</sup> T<sup>1</sup>] = [M L<sup>-3</sup>]<sup>a</sup> [L]<sup>b</sup> [M T<sup>-2</sup>]<sup>c</sup> = [M<sup>a+c</sup> L<sup>-3a+b</sup> T<sup>-2c</sup>]</span>.</li>
            <li>Equating exponents: <span class="note-formula">-2c = 1 &rArr; c = -1/2</span>; <span class="note-formula">a + c = 0 &rArr; a = +1/2</span>; <span class="note-formula">-3a + b = 0 &rArr; b = 3/2</span>.</li>
            <li>Therefore, <span class="note-formula">T = k &radic;(&rho; r<sup>3</sup> / S)</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Percentage Error in Kinetic Energy / Compound Quantity</span>
          <p><strong>Problem:</strong> A physical quantity <span class="note-formula">P</span> is given by <span class="note-formula">P = a<sup>3</sup> b<sup>2</sup> / (&radic;c &middot; d)</span>. The percentage errors in <span class="note-formula">a, b, c, d</span> are 1%, 3%, 4%, and 2% respectively. Find the maximum percentage error in <span class="note-formula">P</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">% Error in P = 3(%a) + 2(%b) + (1/2)(%c) + 1(%d)</span></li>
            <li><span class="note-formula">= 3(1%) + 2(3%) + 0.5(4%) + 1(2%) = 3% + 6% + 2% + 2% = 13%</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Non-Standard Base Quantities</span>
          <p><strong>Problem:</strong> If Force (<span class="note-formula">F</span>), Velocity (<span class="note-formula">V</span>), and Time (<span class="note-formula">T</span>) are taken as fundamental units, express the dimensions of Mass (<span class="note-formula">M</span>) and Energy (<span class="note-formula">E</span>).</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>From <span class="note-formula">F = M a = M (V/T)</span>, we directly get <span class="note-formula">[M] = [F V<sup>-1</sup> T<sup>1</sup>]</span>.</li>
            <li>Energy = Force &times; Displacement = <span class="note-formula">F &times; (V &times; T)</span> &rArr; <span class="note-formula">[E] = [F<sup>1</sup> V<sup>1</sup> T<sup>1</sup>]</span>.</li>
          </ol>
        </div>

        <h2>5. Limitations & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Misconceptions & Limitations of Dimensional Analysis</span>
          <ul>
            <li>Dimensional analysis <strong>cannot</strong> determine dimensionless constants (like <span class="note-formula">1/2</span> or <span class="note-formula">2&pi;</span>), nor does it work for formulas involving <span class="note-formula">sin &theta;, e<sup>x</sup>, ln x</span>, or sums of multiple terms.</li>
            <li>The argument of any trigonometric, logarithmic, or exponential function MUST be dimensionless (e.g., in <span class="note-formula">y = A sin(&omega;t - kx)</span>, <span class="note-formula">[&omega;t] = [kx] = [M<sup>0</sup>L<sup>0</sup>T<sup>0</sup>]</span>).</li>
            <li>A dimensionally correct equation is not guaranteed to be physically exact (e.g., <span class="note-formula">s = ut + at<sup>2</sup></span> is dimensionally valid but physically false).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Units and Measurements — Dimensional & Error Quick Sheet",
          description: "High-frequency dimensional pairs and error rules for JEE/NEET & CBSE exams.",
          htmlContent: `
            <h2>Same Dimensions Pairs (High-Yield)</h2>
            <ul>
              <li><strong>[M L<sup>2</sup> T<sup>-2</sup>]:</strong> Work, Energy, Torque, Moment of Force, Couple.</li>
              <li><strong>[M L<sup>-1</sup> T<sup>-2</sup>]:</strong> Pressure, Stress, Young's/Bulk/Shear Modulus, Energy Density.</li>
              <li><strong>[M L<sup>2</sup> T<sup>-1</sup>]:</strong> Angular Momentum, Planck's Constant (<span class="note-formula">h</span>).</li>
              <li><strong>[M<sup>0</sup> L<sup>0</sup> T<sup>-1</sup>]:</strong> Frequency, Angular Velocity (<span class="note-formula">&omega;</span>), Velocity Gradient.</li>
              <li><strong>[M L<sup>0</sup> T<sup>-2</sup>]:</strong> Surface Tension, Spring Constant (<span class="note-formula">k</span>), Surface Energy per unit area.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which of the following pairs of physical quantities have identical dimensions?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Torque and Work" },
            { id: "b", text: "Planck's constant and Angular momentum" },
            { id: "c", text: "Surface tension and Pressure" },
            { id: "d", text: "Stress and Energy density" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Torque and Work both have [M L^2 T^-2]. Planck's constant h = E/nu and Angular momentum L = mvr both have [M L^2 T^-1]. Stress (F/A) and Energy density (E/V) both have [M L^-1 T^-2]. Surface tension is [M T^-2], distinct from Pressure.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the relation P = (a - t^2) / (b x), where P is pressure, x is distance, and t is time, what are the dimensions of a/b?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "[M L^0 T^-2]" },
            { id: "b", text: "[M L^2 T^-2]" },
            { id: "c", text: "[M^0 L^0 T^2]" },
            { id: "d", text: "[M L^-1 T^-4]" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By principle of homogeneity, [a] = [t^2] = [T^2]. Then [P] = [T^2]/([b][L]) => [b] = [T^2]/([M L^-1 T^-2][L]) = [M^-1 T^4]. Therefore [a/b] = [T^2]/[M^-1 T^4] = [M L^0 T^-2].",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The density of a cube is measured by measuring its mass and length of its sides. If the maximum errors in measurement of mass and length are 3% and 2% respectively, the maximum error in measurement of density is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5%" },
            { id: "b", text: "7%" },
            { id: "c", text: "9%" },
            { id: "d", text: "1%" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Density rho = M / L^3. Maximum percentage error = (% error in M) + 3(% error in L) = 3% + 3(2%) = 9%.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: A dimensionally consistent equation is always physically correct.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Dimensional consistency is a necessary condition but not sufficient; e.g., s = ut + at^2 is dimensionally consistent yet physically incorrect (missing 1/2).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If Force (F), Velocity (V), and Time (T) are chosen as fundamental physical quantities, what is the dimensional formula of Mass?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "[F V T]" },
            { id: "b", text: "[F V^-1 T]" },
            { id: "c", text: "[F V^-1 T^-1]" },
            { id: "d", text: "[F V T^-1]" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Since F = m * a = m * (V / T), rearranging gives m = F * T / V = [F V^-1 T].",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The number of significant figures in 0.0040500 and 2.30 x 10^4 are respectively:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5 and 3" },
            { id: "b", text: "7 and 2" },
            { id: "c", text: "5 and 5" },
            { id: "d", text: "3 and 3" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "In 0.0040500, leading zeros are not significant, while the trapped zero and trailing zeros after the decimal point are significant, giving 5 significant figures (4, 0, 5, 0, 0). In 2.30 x 10^4, only the mantissa 2.30 counts, giving 3 significant figures.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): When two measured quantities A = (10.0 +/- 0.2) cm and B = (4.0 +/- 0.1) cm are subtracted to get Z = A - B, the absolute error in Z is 0.1 cm. Reason (R): In both addition and subtraction, absolute errors always add up.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "For Z = A - B, the maximum absolute error is Delta Z = Delta A + Delta B = 0.2 + 0.1 = 0.3 cm (not 0.1 cm). Hence Assertion A is false, while Reason R is true.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In the van der Waals equation (P + a/V^2)(V - b) = RT, the constant 'b' has the dimensions of volume [M^0 L^3 T^0].",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. By the principle of homogeneity, only quantities with identical dimensions can be subtracted in (V - b), so [b] = [V] = [L^3].",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements regarding dimensionless quantities and SI units are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Plane angle (radian) is dimensionless yet possesses a supplementary SI unit." },
            { id: "b", text: "Relative density and refractive index are both dimensionless and unitless." },
            { id: "c", text: "Every dimensionless quantity must have no unit at all." },
            { id: "d", text: "Strain and Poisson's ratio have identical dimensions [M^0 L^0 T^0]." },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Plane angle and solid angle are dimensionless (ratios of like quantities) yet carry SI units (rad, sr), disproving (c). Relative density, refractive index, strain, and Poisson's ratio are all dimensionless [M^0 L^0 T^0].",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Motion in a Straight Line",
      description:
        "Part I, Ch. 2 — Instantaneous velocity and acceleration via calculus, graphical analysis (x-t, v-t, a-t), kinematic equations, and free fall.",
      htmlContent: `
        <h2>1. Learning Objectives & Kinematic Framework</h2>
        <p>Kinematics describes motion without reference to its causes. In one-dimensional motion along a straight line, direction is handled simply by positive and negative signs relative to a chosen origin and axis.</p>
        <ul>
          <li>Distinguish distance from displacement and average speed from average velocity.</li>
          <li>Derive instantaneous velocity and acceleration using differential calculus.</li>
          <li>Interpret slopes and areas under <span class="note-formula">x-t</span>, <span class="note-formula">v-t</span>, and <span class="note-formula">a-t</span> graphs.</li>
          <li>Derive all kinematic equations for uniform acceleration using integration and solve free-fall problems.</li>
        </ul>

        <h2>2. Instantaneous Quantities & Calculus Derivation</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Differential & Integral Definitions</span>
          <p><strong>Instantaneous Velocity:</strong> <span class="note-formula">v = dx/dt</span> (slope of <span class="note-formula">x-t</span> tangent).</p>
          <p><strong>Instantaneous Acceleration:</strong> <span class="note-formula">a = dv/dt = d<sup>2</sup>x/dt<sup>2</sup> = v (dv/dx)</span> (slope of <span class="note-formula">v-t</span> tangent).</p>
          <p><strong>Displacement from velocity:</strong> <span class="note-formula">&Delta;x = &int;<sub>t1</sub><sup>t2</sup> v dt</span> (signed area under <span class="note-formula">v-t</span> curve).</p>
          <p><strong>Change in velocity:</strong> <span class="note-formula">&Delta;v = &int;<sub>t1</sub><sup>t2</sup> a dt</span> (area under <span class="note-formula">a-t</span> curve).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Calculus Derivation of Kinematic Equations (Constant Acceleration a)</span>
          <ol>
            <li>Start with <span class="note-formula">dv/dt = a</span> &rArr; <span class="note-formula">&int;<sub>u</sub><sup>v</sup> dv = a &int;<sub>0</sub><sup>t</sup> dt</span> &rArr; <span class="note-formula">v = u + at</span>.</li>
            <li>Use <span class="note-formula">dx/dt = v = u + at</span> &rArr; <span class="note-formula">&int;<sub>0</sub><sup>s</sup> dx = &int;<sub>0</sub><sup>t</sup> (u + at) dt</span> &rArr; <span class="note-formula">s = ut + &frac12;at<sup>2</sup></span>.</li>
            <li>Use chain rule <span class="note-formula">a = v(dv/dx)</span> &rArr; <span class="note-formula">&int;<sub>u</sub><sup>v</sup> v dv = a &int;<sub>0</sub><sup>s</sup> dx</span> &rArr; <span class="note-formula">v<sup>2</sup> - u<sup>2</sup> = 2as</span>.</li>
            <li><strong>Distance in n<sup>th</sup> second:</strong> <span class="note-formula">s<sub>n</sub> = s(n) - s(n-1) = u + (a/2)(2n - 1)</span>.</li>
          </ol>
        </div>

        <h2>3. Graphical Interpretation Summary</h2>
        <table>
          <thead>
            <tr>
              <th>Graph</th>
              <th>Slope Gives</th>
              <th>Area Under Curve Gives</th>
              <th>Uniformly Accelerated Shape</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Position–Time (<span class="note-formula">x-t</span>)</td>
              <td>Instantaneous velocity (<span class="note-formula">v</span>)</td>
              <td>Not physically significant</td>
              <td>Parabola (opens up if <span class="note-formula">a &gt; 0</span>)</td>
            </tr>
            <tr>
              <td>Velocity–Time (<span class="note-formula">v-t</span>)</td>
              <td>Instantaneous acceleration (<span class="note-formula">a</span>)</td>
              <td>Displacement (<span class="note-formula">&Delta;x</span>); |Area| = Distance</td>
              <td>Inclined straight line</td>
            </tr>
            <tr>
              <td>Acceleration–Time (<span class="note-formula">a-t</span>)</td>
              <td>Jerk (<span class="note-formula">da/dt</span>)</td>
              <td>Change in velocity (<span class="note-formula">&Delta;v</span>)</td>
              <td>Horizontal line (<span class="note-formula">a = const</span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Variable Acceleration via Calculus</span>
          <p><strong>Problem:</strong> The position of a particle moving along the x-axis is <span class="note-formula">x(t) = 2t<sup>3</sup> - 9t<sup>2</sup> + 12t + 6</span> (in metres, <span class="note-formula">t</span> in seconds). Find (i) times when velocity is zero, and (ii) acceleration at those instants.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">v(t) = dx/dt = 6t<sup>2</sup> - 18t + 12 = 6(t - 1)(t - 2)</span>.</li>
            <li>Setting <span class="note-formula">v = 0</span> gives <span class="note-formula">t = 1 s</span> and <span class="note-formula">t = 2 s</span>.</li>
            <li><span class="note-formula">a(t) = dv/dt = 12t - 18</span>.</li>
            <li>At <span class="note-formula">t = 1 s</span>, <span class="note-formula">a = -6 m/s<sup>2</sup></span>; at <span class="note-formula">t = 2 s</span>, <span class="note-formula">a = +6 m/s<sup>2</sup></span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Galileo's Law of Odd Numbers (Free Fall)</span>
          <p><strong>Problem:</strong> Water drops fall at regular intervals from a tap 5 m above the ground. The third drop leaves the tap at the instant the first drop touches the ground. Find the height of the second drop at that instant (<span class="note-formula">g = 10 m/s<sup>2</sup></span>).</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Total time of fall for first drop: <span class="note-formula">5 = &frac12;(10)t<sup>2</sup> &rArr; t = 1 s</span>.</li>
            <li>Since drops fall at equal intervals and the 3<sup>rd</sup> leaves when the 1<sup>st</sup> hits, the interval is <span class="note-formula">&Delta;t = 1/2 = 0.5 s</span>.</li>
            <li>At <span class="note-formula">t = 1 s</span>, the 2<sup>nd</sup> drop has fallen for <span class="note-formula">0.5 s</span>: distance fallen = <span class="note-formula">&frac12;(10)(0.5)<sup>2</sup> = 1.25 m</span>.</li>
            <li>Height above ground = <span class="note-formula">5 - 1.25 = 3.75 m</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Velocity as a Function of Position</span>
          <p><strong>Problem:</strong> A particle's velocity varies as <span class="note-formula">v = &alpha;&radic;x</span>. Find the acceleration and displacement as a function of time starting from <span class="note-formula">x = 0</span> at <span class="note-formula">t = 0</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">a = v(dv/dx) = (&alpha;&radic;x) &middot; (&alpha; / 2&radic;x) = &alpha;<sup>2</sup>/2</span> (constant!).</li>
            <li>Since <span class="note-formula">u = 0</span> at <span class="note-formula">x = 0</span> and acceleration is constant, <span class="note-formula">x(t) = &frac12; a t<sup>2</sup> = (&alpha;<sup>2</sup>/4) t<sup>2</sup></span>.</li>
          </ul>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for These Traps!</span>
          <ul>
            <li><strong>Zero velocity &ne; Zero acceleration:</strong> At the highest point of vertical throw, <span class="note-formula">v = 0</span>, but <span class="note-formula">a = -g &ne; 0</span>.</li>
            <li><strong>Distance vs Displacement when reversing:</strong> Always check if <span class="note-formula">v(t) = 0</span> inside the time interval before computing total distance! Split the integral at turning points.</li>
            <li><strong>Average speed:</strong> For equal distances at <span class="note-formula">v<sub>1</sub>, v<sub>2</sub></span>, average speed is the harmonic mean <span class="note-formula">2v<sub>1</sub>v<sub>2</sub>/(v<sub>1</sub> + v<sub>2</sub>)</span>, NOT <span class="note-formula">(v<sub>1</sub> + v<sub>2</sub>)/2</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A particle moves along the x-axis with velocity v(t) = 3t^2 - 6t (m/s). What is the total distance travelled between t = 0 and t = 3 s?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0 m" },
            { id: "b", text: "4 m" },
            { id: "c", text: "8 m" },
            { id: "d", text: "9 m" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "v(t) = 3t(t - 2) = 0 at t = 2 s. From t=0 to 2, displacement = integral (3t^2 - 6t)dt = [t^3 - 3t^2]_0^2 = 8 - 12 = -4 m (distance = 4 m). From t=2 to 3, displacement = (27 - 27) - (-4) = +4 m. Total distance = 4 + 4 = 8 m.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A body dropped from rest falls freely under gravity. The ratio of distances travelled in the 1st, 2nd, and 3rd seconds of its fall is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 : 2 : 3" },
            { id: "b", text: "1 : 4 : 9" },
            { id: "c", text: "1 : 3 : 5" },
            { id: "d", text: "1 : 1 : 1" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Distance in nth second from rest is s_n = (g/2)(2n - 1). For n = 1, 2, 3, the odd integers give 1 : 3 : 5 (Galileo's law of odd numbers).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are necessarily true for a particle moving in a straight line?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "If acceleration is zero, velocity is constant" },
            { id: "b", text: "If velocity is zero at an instant, acceleration must also be zero at that instant" },
            { id: "c", text: "The magnitude of displacement can never exceed the distance travelled" },
            { id: "d", text: "Negative acceleration always implies the particle is slowing down" },
          ],
          correctAnswers: ["a", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "dv/dt = 0 => v = const (a is true). |Displacement| <= distance always (c is true). At the top of vertical throw, v = 0 while a = -g != 0 (b is false). If both v < 0 and a < 0, the particle speeds up in the negative direction (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The area enclosed by an acceleration-time (a-t) graph between t1 and t2 gives the displacement during that interval.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. The area under an a-t graph gives the change in velocity (Delta v), whereas the area under a v-t graph gives displacement.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A car covers the first half of the total distance with speed 40 km/h and the second half of the distance with speed 60 km/h. What is its average speed for the entire journey?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "50 km/h" },
            { id: "b", text: "48 km/h" },
            { id: "c", text: "52 km/h" },
            { id: "d", text: "45 km/h" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "For equal distances covered at v1 and v2, v_avg = 2 v1 v2 / (v1 + v2) = (2 * 40 * 60) / (40 + 60) = 4800 / 100 = 48 km/h.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A ball is thrown vertically upward with speed u and takes total time T to return to the thrower. If the ball passes a certain height h at times t1 and t2, then t1 * t2 equals:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "h / g" },
            { id: "b", text: "2h / g" },
            { id: "c", text: "u / g" },
            { id: "d", text: "2u / g" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "From h = u t - (1/2) g t^2, we get the quadratic (1/2) g t^2 - u t + h = 0, or g t^2 - 2u t + 2h = 0. Product of roots t1 * t2 = 2h / g.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): A particle can have zero instantaneous velocity while its instantaneous acceleration is non-zero. Reason (R): At the highest point of vertical throw under gravity, velocity is zero while acceleration remains g downward.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Both statements are true, and vertical motion at the apex is the classic example showing v = 0 does not imply a = 0.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: If two trains A (length 100 m, speed 20 m/s) and B (length 150 m, speed 30 m/s) move in opposite directions on parallel tracks, they take 5 s to completely cross each other.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Total distance to cross = 100 + 150 = 250 m. Relative speed in opposite directions = 20 + 30 = 50 m/s. Time = 250 / 50 = 5 s.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "For a particle moving along the x-axis with position x(t) = t^3 - 6t^2 + 9t + 4 (x in m, t in s), which statements are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The particle comes to rest instantaneously at t = 1 s and t = 3 s." },
            { id: "b", text: "The acceleration of the particle is zero at t = 2 s." },
            { id: "c", text: "The initial velocity at t = 0 is 9 m/s." },
            { id: "d", text: "The particle moves with constant positive acceleration throughout." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "v(t) = dx/dt = 3t^2 - 12t + 9 = 3(t - 1)(t - 3), so v = 0 at t = 1 s and 3 s, and v(0) = 9 m/s. a(t) = dv/dt = 6t - 12, which is zero at t = 2 s and varies linearly with t (not constant).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Motion in a Plane",
      description:
        "Part I, Ch. 3 — Vector algebra, dot and cross products, relative velocity in 2D, projectile motion trajectory, and uniform circular motion.",
      htmlContent: `
        <h2>1. Learning Objectives & 2D Motion Strategy</h2>
        <p>Motion in two dimensions—such as a cricket ball flying through the air, a boat crossing a flowing river, or a satellite orbiting Earth—is analysed by decomposing position, velocity, and acceleration into <strong>independent perpendicular x and y components</strong>.</p>
        <ul>
          <li>Perform vector addition, subtraction, resolution, dot products, and cross products.</li>
          <li>Solve relative velocity problems (rain-umbrella and river-boat).</li>
          <li>Derive the parabolic trajectory, time of flight, maximum height, and range of a projectile.</li>
          <li>Derive centripetal acceleration <span class="note-formula">a<sub>c</sub> = v<sup>2</sup>/R</span> for uniform circular motion.</li>
        </ul>

        <h2>2. Vector Algebra & Products</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Triangle / Parallelogram Law & Orthogonal Resolution</span>
          <p>For vectors <span class="note-formula">A</span> and <span class="note-formula">B</span> at angle <span class="note-formula">&theta;</span>:</p>
          <ul>
            <li>Resultant magnitude: <span class="note-formula">R = &radic;(A<sup>2</sup> + B<sup>2</sup> + 2AB cos &theta;)</span>; angle with <span class="note-formula">A</span>: <span class="note-formula">tan &alpha; = (B sin &theta;) / (A + B cos &theta;)</span>.</li>
            <li>Unit vector: <span class="note-formula">&Acirc; = A / |A|</span>. In 3D: <span class="note-formula">A = A<sub>x</sub>&icirc; + A<sub>y</sub>&jcirc; + A<sub>z</sub>k&#770;</span>.</li>
            <li><strong>Dot (Scalar) Product:</strong> <span class="note-formula">A &middot; B = AB cos &theta; = A<sub>x</sub>B<sub>x</sub> + A<sub>y</sub>B<sub>y</sub> + A<sub>z</sub>B<sub>z</sub></span> (zero if perpendicular).</li>
            <li><strong>Cross (Vector) Product:</strong> <span class="note-formula">|A &times; B| = AB sin &theta;</span>, direction via right-hand thumb rule (zero if parallel).</li>
          </ul>
        </div>

        <h2>3. Projectile Motion & Uniform Circular Motion</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Derivation of Projectile Trajectory</span>
          <p>A projectile launched from origin with speed <span class="note-formula">u</span> at angle <span class="note-formula">&theta;</span> has <span class="note-formula">u<sub>x</sub> = u cos &theta;</span> (<span class="note-formula">a<sub>x</sub> = 0</span>) and <span class="note-formula">u<sub>y</sub> = u sin &theta;</span> (<span class="note-formula">a<sub>y</sub> = -g</span>).</p>
          <ol>
            <li><span class="note-formula">x = (u cos &theta;) t &rArr; t = x / (u cos &theta;)</span>.</li>
            <li>Substitute into <span class="note-formula">y = (u sin &theta;) t - &frac12; g t<sup>2</sup></span>:</li>
            <li><strong>Equation of Trajectory:</strong> <span class="note-formula">y = x tan &theta; - (g x<sup>2</sup>) / (2 u<sup>2</sup> cos<sup>2</sup> &theta;) = x tan &theta; (1 - x/R)</span> (a downward parabola).</li>
          </ol>
        </div>
        <table>
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Formula</th>
              <th>Special Condition / Insight</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Time of Flight (<span class="note-formula">T</span>)</td>
              <td><span class="note-formula">2u sin &theta; / g</span></td>
              <td>Depends only on vertical component <span class="note-formula">u<sub>y</sub></span></td>
            </tr>
            <tr>
              <td>Maximum Height (<span class="note-formula">H</span>)</td>
              <td><span class="note-formula">u<sup>2</sup> sin<sup>2</sup> &theta; / (2g)</span></td>
              <td>At top: <span class="note-formula">v<sub>y</sub> = 0</span>, speed = <span class="note-formula">u cos &theta;</span></td>
            </tr>
            <tr>
              <td>Horizontal Range (<span class="note-formula">R</span>)</td>
              <td><span class="note-formula">u<sup>2</sup> sin(2&theta;) / g</span></td>
              <td>Max at <span class="note-formula">&theta; = 45&deg;</span>; equal for <span class="note-formula">&theta;</span> and <span class="note-formula">90&deg;-&theta;</span></td>
            </tr>
            <tr>
              <td>Centripetal Acceleration (<span class="note-formula">a<sub>c</sub></span>)</td>
              <td><span class="note-formula">v<sup>2</sup>/R = &omega;<sup>2</sup>R</span></td>
              <td>Always directed radially inward; <span class="note-formula">v &perp; a<sub>c</sub></span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Projectile Range vs Maximum Height</span>
          <p><strong>Problem:</strong> Find the launch angle <span class="note-formula">&theta;</span> for which the horizontal range <span class="note-formula">R</span> of a projectile equals 4 times its maximum height <span class="note-formula">H</span>.</p>
          <p><strong>Solution:</strong> Using <span class="note-formula">R = 4H &rArr; (u<sup>2</sup> &middot; 2 sin &theta; cos &theta;)/g = 4 (u<sup>2</sup> sin<sup>2</sup> &theta;)/(2g)</span>. Simplifying gives <span class="note-formula">tan &theta; = 1 &rArr; &theta; = 45&deg;</span>. (In general, <span class="note-formula">R tan &theta; = 4H</span>!)</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — River-Boat Shortest Path</span>
          <p><strong>Problem:</strong> A river of width <span class="note-formula">400 m</span> flows at <span class="note-formula">3 m/s</span>. A swimmer capable of <span class="note-formula">5 m/s</span> in still water wants to cross directly to the opposite point. Find the heading angle and crossing time.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>To cancel river drift (<span class="note-formula">v<sub>r</sub> = 3 m/s</span>), swim upstream at angle <span class="note-formula">&theta;</span> with the normal such that <span class="note-formula">v<sub>s</sub> sin &theta; = v<sub>r</sub> &rArr; sin &theta; = 3/5 &rArr; &theta; = 37&deg;</span> upstream of perpendicular.</li>
            <li>Net cross-river speed = <span class="note-formula">v<sub>s</sub> cos &theta; = 5 &times; (4/5) = 4 m/s</span>.</li>
            <li>Crossing time = <span class="note-formula">400 / 4 = 100 s</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Horizontal Projection from a Cliff</span>
          <p><strong>Problem:</strong> A ball is thrown horizontally at <span class="note-formula">20 m/s</span> from a tower <span class="note-formula">45 m</span> high (<span class="note-formula">g = 10 m/s<sup>2</sup></span>). Find the time to hit the ground and its speed on impact.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Vertical fall: <span class="note-formula">h = &frac12; g t<sup>2</sup> &rArr; 45 = 5 t<sup>2</sup> &rArr; t = 3 s</span>.</li>
            <li>Final components: <span class="note-formula">v<sub>x</sub> = 20 m/s</span>, <span class="note-formula">v<sub>y</sub> = gt = 30 m/s</span>.</li>
            <li>Impact speed <span class="note-formula">v = &radic;(20<sup>2</sup> + 30<sup>2</sup>) = &radic;1300 &approx; 36.06 m/s</span>.</li>
          </ul>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Exam Reminders</span>
          <ul>
            <li><strong>Uniform Circular Motion is accelerated:</strong> Speed is constant, yet velocity changes direction continuously, so <span class="note-formula">|a| = v<sup>2</sup>/R &ne; 0</span>.</li>
            <li><strong>Relative velocity:</strong> Velocity of A with respect to B is <span class="note-formula">v<sub>AB</sub> = v<sub>A</sub> - v<sub>B</sub></span> (vector subtraction!).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A projectile is launched with speed u at angle theta above the horizontal. Which statements are true during its flight (neglecting air resistance)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The horizontal component of velocity remains constant throughout" },
            { id: "b", text: "The velocity and acceleration vectors are perpendicular at the highest point" },
            { id: "c", text: "The speed at the highest point is zero" },
            { id: "d", text: "Two complementary launch angles (theta and 90 deg - theta) give the same horizontal range" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Since a_x = 0, v_x = u cos theta is constant (a). At the peak, v is purely horizontal while g is vertical, so v perp a (b). Speed at peak is u cos theta != 0 (c is false). sin(2(90-theta)) = sin(2 theta) gives equal range (d).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If |A + B| = |A - B| for two non-zero vectors A and B, the angle between A and B is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0 deg" },
            { id: "b", text: "45 deg" },
            { id: "c", text: "90 deg" },
            { id: "d", text: "180 deg" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Squaring both sides: A^2 + B^2 + 2AB cos theta = A^2 + B^2 - 2AB cos theta => 4AB cos theta = 0 => cos theta = 0 => theta = 90 deg.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An insect trapped in a circular groove of radius 12 cm moves steadily and completes 7 revolutions in 100 s. What is the magnitude of its centripetal acceleration?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.23 cm/s^2" },
            { id: "b", text: "2.32 cm/s^2" },
            { id: "c", text: "4.40 cm/s^2" },
            { id: "d", text: "1.16 cm/s^2" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "omega = 2*pi*7 / 100 = 0.44 rad/s. Centripetal acceleration a_c = omega^2 * R = (0.44)^2 * 12 = 0.1936 * 12 = 2.32 cm/s^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: For a particle moving in a horizontal circle with constant speed, its acceleration vector is constant.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. The magnitude v^2/R is constant, but its direction continuously changes to point toward the centre of the circle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A projectile is fired with speed u such that its maximum height H equals half of its horizontal range R. What is the angle of projection theta with the horizontal?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "tan^-1(1)" },
            { id: "b", text: "tan^-1(2)" },
            { id: "c", text: "tan^-1(4)" },
            { id: "d", text: "tan^-1(1/2)" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Using H / R = (tan theta) / 4: given H = R / 2, we get (tan theta) / 4 = 1/2 => tan theta = 2, so theta = tan^-1(2).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A swimmer can swim at 5 km/h in still water and wishes to cross a 1 km wide river flowing at 3 km/h in the shortest possible time. What is the shortest crossing time and downstream drift?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12 minutes and 0.6 km" },
            { id: "b", text: "15 minutes and 0.75 km" },
            { id: "c", text: "12 minutes and 0 km" },
            { id: "d", text: "20 minutes and 1.0 km" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "For shortest time, swim perpendicular to the river current: t_min = d / v_s = 1 km / 5 km/h = 0.2 h = 12 minutes. Downstream drift = v_r * t_min = 3 * 0.2 = 0.6 km.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): Two projectiles launched with the same speed at complementary angles 30 deg and 60 deg achieve the same horizontal range on level ground. Reason (R): sin(2 * 30 deg) equals sin(2 * 60 deg).",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Range R = u^2 sin(2 theta) / g. Since sin(60 deg) = sin(120 deg) = sqrt(3)/2, complementary angles yield identical ranges.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The vector A = 2i + 3j - 6k and the vector B = 3i - 4j - k are mutually perpendicular.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Their dot product is A . B = (2)(3) + (3)(-4) + (-6)(-1) = 6 - 12 + 6 = 0, so the vectors are orthogonal.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following statements about vector products and 2D motion are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A x B = -(B x A) because the cross product is anti-commutative." },
            { id: "b", text: "The magnitude |A x B| equals the area of the parallelogram formed by A and B." },
            { id: "c", text: "In non-uniform circular motion, net acceleration has both tangential and centripetal components." },
            { id: "d", text: "A . (A x B) is equal to |A|^2 |B|." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are standard properties of cross products and circular motion. (d) is false because (A x B) is perpendicular to A, so A . (A x B) = 0.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Laws of Motion",
      description:
        "Part I, Ch. 4 — Newton's three laws, impulse-momentum, conservation of linear momentum, friction, connected bodies, and banked circular roads.",
      htmlContent: `
        <h2>1. Learning Objectives & Dynamics Principles</h2>
        <p>Dynamics connects forces to the changes in motion they produce. Mastering Free Body Diagrams (FBDs) is the single most valuable problem-solving tool in mechanics.</p>
        <ul>
          <li>State and apply Newton's three laws of motion in inertial frames.</li>
          <li>Distinguish static, limiting, and kinetic friction and draw accurate FBDs.</li>
          <li>Apply conservation of linear momentum to recoil and explosion problems.</li>
          <li>Derive the maximum safe speed on level and banked curved roads with friction.</li>
        </ul>

        <h2>2. Newton's Laws, Impulse & Momentum</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Laws & Equations</span>
          <ul>
            <li><strong>First Law (Inertia):</strong> An object remains at rest or in uniform straight-line motion unless acted on by a net external force.</li>
            <li><strong>Second Law:</strong> <span class="note-formula">F<sub>ext</sub> = dp/dt</span>. For constant mass: <span class="note-formula">F<sub>net</sub> = ma</span>.</li>
            <li><strong>Impulse:</strong> <span class="note-formula">J = &int; F dt = &Delta;p = mv - mu</span> (area under F–t graph).</li>
            <li><strong>Third Law:</strong> Action and reaction are equal and opposite (<span class="note-formula">F<sub>AB</sub> = -F<sub>BA</sub></span>) and act on <em>different</em> bodies simultaneously.</li>
            <li><strong>Conservation of Momentum:</strong> If <span class="note-formula">F<sub>ext</sub> = 0</span>, total momentum <span class="note-formula">&Sigma;p<sub>i</sub> = constant</span>.</li>
          </ul>
        </div>

        <h2>3. Friction & Circular Dynamics</h2>
        <table>
          <thead>
            <tr>
              <th>Type / Scenario</th>
              <th>Governing Formula</th>
              <th>Key Behaviour</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Static Friction (<span class="note-formula">f<sub>s</sub></span>)</td>
              <td><span class="note-formula">0 &le; f<sub>s</sub> &le; &mu;<sub>s</sub>N</span></td>
              <td>Self-adjusting force matching applied tangential push up to limiting value</td>
            </tr>
            <tr>
              <td>Kinetic Friction (<span class="note-formula">f<sub>k</sub></span>)</td>
              <td><span class="note-formula">f<sub>k</sub> = &mu;<sub>k</sub>N</span></td>
              <td>Constant during sliding; typically <span class="note-formula">&mu;<sub>k</sub> &lt; &mu;<sub>s</sub></span></td>
            </tr>
            <tr>
              <td>Angle of Repose (<span class="note-formula">&alpha;</span>)</td>
              <td><span class="note-formula">tan &alpha; = &mu;<sub>s</sub></span></td>
              <td>Max incline angle where a block stays at rest without slipping</td>
            </tr>
            <tr>
              <td>Level Circular Road</td>
              <td><span class="note-formula">v<sub>max</sub> = &radic;(&mu;<sub>s</sub>Rg)</span></td>
              <td>Friction provides centripetal force</td>
            </tr>
            <tr>
              <td>Banked Road (Frictionless)</td>
              <td><span class="note-formula">v<sub>opt</sub> = &radic;(Rg tan &theta;)</span></td>
              <td>Horizontal component of Normal force provides centripetal force</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Derivation: Banked Road with Friction</span>
          <p>For a car moving at maximum speed <span class="note-formula">v<sub>max</sub></span> on a road banked at <span class="note-formula">&theta;</span>, limiting friction <span class="note-formula">f = &mu;<sub>s</sub>N</span> acts down the incline:</p>
          <p>Vertical balance: <span class="note-formula">N cos &theta; - f sin &theta; = mg &rArr; N(cos &theta; - &mu;<sub>s</sub> sin &theta;) = mg</span>.</p>
          <p>Horizontal centripetal force: <span class="note-formula">N sin &theta; + f cos &theta; = mv<sub>max</sub><sup>2</sup>/R &rArr; N(sin &theta; + &mu;<sub>s</sub> cos &theta;) = mv<sub>max</sub><sup>2</sup>/R</span>.</p>
          <p>Dividing the two equations yields: <span class="note-formula">v<sub>max</sub> = &radic;[Rg (&mu;<sub>s</sub> + tan &theta;) / (1 - &mu;<sub>s</sub> tan &theta;)]</span>.</p>
        </div>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Atwood Machine (Connected Masses)</span>
          <p><strong>Problem:</strong> Masses <span class="note-formula">m<sub>1</sub> = 4 kg</span> and <span class="note-formula">m<sub>2</sub> = 6 kg</span> hang from a light inextensible string over a smooth pulley (<span class="note-formula">g = 10 m/s<sup>2</sup></span>). Find the acceleration and tension in the string.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>For <span class="note-formula">m<sub>2</sub></span> (downward): <span class="note-formula">m<sub>2</sub>g - T = m<sub>2</sub>a</span>. For <span class="note-formula">m<sub>1</sub></span> (upward): <span class="note-formula">T - m<sub>1</sub>g = m<sub>1</sub>a</span>.</li>
            <li>Adding: <span class="note-formula">a = (m<sub>2</sub> - m<sub>1</sub>)g / (m<sub>1</sub> + m<sub>2</sub>) = (6 - 4)(10) / 10 = 2 m/s<sup>2</sup></span>.</li>
            <li>Tension: <span class="note-formula">T = 2m<sub>1</sub>m<sub>2</sub>g / (m<sub>1</sub> + m<sub>2</sub>) = 2(4)(6)(10)/10 = 48 N</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Block on Rough Horizontal Surface</span>
          <p><strong>Problem:</strong> A <span class="note-formula">5 kg</span> block rests on a rough floor (<span class="note-formula">&mu;<sub>s</sub> = 0.4, &mu;<sub>k</sub> = 0.3, g = 10 m/s<sup>2</sup></span>). Find the frictional force when a horizontal pull of (i) <span class="note-formula">15 N</span> and (ii) <span class="note-formula">25 N</span> is applied.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Normal force <span class="note-formula">N = mg = 50 N</span>. Limiting static friction <span class="note-formula">f<sub>max</sub> = 0.4 &times; 50 = 20 N</span>.</li>
            <li>(i) Applied force <span class="note-formula">15 N &lt; 20 N</span> &rArr; block stays at rest, so static friction adjusts to <span class="note-formula">15 N</span>!</li>
            <li>(ii) Applied force <span class="note-formula">25 N &gt; 20 N</span> &rArr; block slides, so kinetic friction acts: <span class="note-formula">f<sub>k</sub> = 0.3 &times; 50 = 15 N</span>, and <span class="note-formula">a = (25 - 15)/5 = 2 m/s<sup>2</sup></span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Apparent Weight in an Elevator</span>
          <p><strong>Problem:</strong> A <span class="note-formula">70 kg</span> person stands on a weighing scale inside a lift accelerating downward at <span class="note-formula">2 m/s<sup>2</sup></span> (<span class="note-formula">g = 10 m/s<sup>2</sup></span>). What is the scale reading?</p>
          <p><strong>Solution:</strong> <span class="note-formula">mg - N = ma &rArr; N = m(g - a) = 70(10 - 2) = 560 N</span> (equivalent to <span class="note-formula">56 kg</span>).</p>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes</span>
          <ul>
            <li>Do NOT blindly plug <span class="note-formula">&mu;<sub>s</sub>N</span> when the body is stationary! Static friction equals the applied force whenever <span class="note-formula">F<sub>app</sub> &le; &mu;<sub>s</sub>N</span>.</li>
            <li>Normal force <span class="note-formula">N</span> is not always <span class="note-formula">mg</span>; on an incline it is <span class="note-formula">mg cos &theta;</span>, and with an angled pull <span class="note-formula">F</span>, <span class="note-formula">N = mg - F sin &theta;</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A 10 kg block rests on a horizontal floor with mu_s = 0.5 and mu_k = 0.4 (g = 10 m/s^2). If a horizontal force of 35 N is applied, the frictional force acting on the block is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "50 N" },
            { id: "b", text: "40 N" },
            { id: "c", text: "35 N" },
            { id: "d", text: "0 N" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Limiting static friction f_max = mu_s * N = 0.5 * 100 = 50 N. Since applied force 35 N < 50 N, the block does not move, and static friction equals the applied force = 35 N.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A cricketer catches a 150 g ball moving at 20 m/s and brings it to rest in 0.1 s. The average force exerted by the ball on his hands is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 N" },
            { id: "b", text: "15 N" },
            { id: "c", text: "30 N" },
            { id: "d", text: "300 N" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "F = Delta p / Delta t = (0.15 kg * 20 m/s) / 0.1 s = 3.0 / 0.1 = 30 N.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements correctly describe action-reaction forces in Newton's Third Law?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "They are always equal in magnitude and opposite in direction" },
            { id: "b", text: "They always act on two different bodies" },
            { id: "c", text: "They cancel each other to produce zero net force on a single body" },
            { id: "d", text: "They are of the same physical nature (e.g., both gravitational or both contact)" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Action and reaction are equal, opposite, simultaneous, of the same nature, and act on DIFFERENT bodies (so they never cancel each other on one body; c is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: On a frictionless banked curve of radius R and banking angle theta, the optimum speed for no tendency to skid is sqrt(R g tan theta).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Balancing vertical N cos theta = mg and horizontal N sin theta = mv^2/R gives v = sqrt(Rg tan theta).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Two blocks of masses 4 kg and 6 kg are connected by a light inextensible string passing over a frictionless pulley (Atwood machine, g = 10 m/s^2). What is the tension in the string?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "48 N" },
            { id: "b", text: "50 N" },
            { id: "c", text: "24 N" },
            { id: "d", text: "40 N" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "For an Atwood machine, T = 2 m1 m2 g / (m1 + m2) = (2 * 4 * 6 * 10) / (4 + 6) = 480 / 10 = 48 N.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A 60 kg person stands on a weighing machine inside a lift accelerating downward at 2 m/s^2 (g = 10 m/s^2). What reading does the weighing machine show?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "720 N" },
            { id: "b", text: "600 N" },
            { id: "c", text: "480 N" },
            { id: "d", text: "120 N" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Apparent weight N = m(g - a) = 60 * (10 - 2) = 480 N.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): It is easier to pull a lawn roller than to push it at the same angle to the horizontal. Reason (R): Pulling reduces the normal reaction N between the roller and the ground, thereby reducing kinetic friction.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "When pulling at angle theta above horizontal, N = mg - F sin theta (smaller friction mu N), whereas pushing adds a downward component giving N = mg + F sin theta (larger friction).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The angle of repose for a block on a rough inclined plane is equal to the angle of friction, where tan(theta_r) = mu_s.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. At impending slip on an incline, mg sin(theta_r) = mu_s mg cos(theta_r), giving tan(theta_r) = mu_s, which equals tan(lambda) for angle of friction lambda.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A 5 kg mass is suspended by a massless rope inside a rocket accelerating upward at 4 m/s^2 (g = 10 m/s^2). Which statements are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The tension in the rope is 70 N." },
            { id: "b", text: "In the rocket's non-inertial frame, a pseudo force of 20 N acts downward on the mass." },
            { id: "c", text: "If the rope suddenly snaps, the block falls with acceleration 10 m/s^2 relative to the ground." },
            { id: "d", text: "The tension in the rope is 30 N." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "T = m(g + a) = 5(10 + 4) = 70 N, so (a) is correct and (d) is wrong. Pseudo force F_p = m a = 5 * 4 = 20 N opposite to rocket acceleration (downward). Once free, only gravity acts in the ground frame (10 m/s^2 downward).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Work, Energy and Power",
      description:
        "Part I, Ch. 5 — Work by variable forces, Work-Energy Theorem, conservative forces & potential energy, vertical circular motion, power, and 1D/2D collisions.",
      htmlContent: `
        <h2>1. Learning Objectives & Energy Approach</h2>
        <p>Energy methods bypass the need to know intermediate acceleration details by directly connecting initial and final states. This chapter develops work, kinetic and potential energy, power, and elastic/inelastic collisions.</p>
        <ul>
          <li>Compute work done by constant and variable forces using <span class="note-formula">W = &int; F &middot; dr</span>.</li>
          <li>Prove and apply the Work-Energy Theorem (<span class="note-formula">W<sub>net</sub> = &Delta;K</span>).</li>
          <li>Distinguish conservative vs non-conservative forces and apply mechanical energy conservation.</li>
          <li>Analyse 1D elastic and inelastic collisions using coefficient of restitution <span class="note-formula">e</span>.</li>
        </ul>

        <h2>2. Work-Energy Theorem & Conservative Forces</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Fundamental Definitions</span>
          <ul>
            <li><strong>Work:</strong> <span class="note-formula">W = F &middot; d = Fd cos &theta;</span>; for variable force <span class="note-formula">W = &int; F<sub>x</sub> dx</span> (area under F–x graph).</li>
            <li><strong>Work-Energy Theorem:</strong> <span class="note-formula">W<sub>all forces</sub> = K<sub>f</sub> - K<sub>i</sub> = &frac12;mv<sup>2</sup> - &frac12;mu<sup>2</sup></span> (valid in all inertial frames, even for non-conservative forces).</li>
            <li><strong>Conservative Force & Potential Energy:</strong> <span class="note-formula">F = -dU/dx</span>; gravitational <span class="note-formula">U = mgh</span>; spring <span class="note-formula">U = &frac12;kx<sup>2</sup></span>.</li>
            <li><strong>Power:</strong> <span class="note-formula">P = dW/dt = F &middot; v = Fv cos &theta;</span> (1 hp = 746 W).</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Vertical Circular Motion (String / Track of Radius R)</span>
          <p>Using energy conservation <span class="note-formula">&frac12;mv<sub>bottom</sub><sup>2</sup> = &frac12;mv<sub>top</sub><sup>2</sup> + mg(2R)</span> and tension condition <span class="note-formula">T<sub>top</sub> + mg = mv<sub>top</sub><sup>2</sup>/R &ge; mg</span>:</p>
          <ul>
            <li>Minimum speed at top to just complete the loop: <span class="note-formula">v<sub>top,min</sub> = &radic;(gR)</span> (where <span class="note-formula">T<sub>top</sub> = 0</span>).</li>
            <li>Minimum speed at bottom to complete the loop: <span class="note-formula">v<sub>bottom,min</sub> = &radic;(5gR)</span>.</li>
            <li>Speed at horizontal position: <span class="note-formula">v<sub>mid</sub> = &radic;(3gR)</span>; tension difference <span class="note-formula">T<sub>bottom</sub> - T<sub>top</sub> = 6mg</span>.</li>
          </ul>
        </div>

        <h2>3. Collisions Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Collision Type</th>
              <th>Restitution (<span class="note-formula">e</span>)</th>
              <th>Momentum</th>
              <th>Kinetic Energy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Perfectly Elastic</td>
              <td><span class="note-formula">e = 1</span></td>
              <td>Conserved</td>
              <td>Conserved (<span class="note-formula">K<sub>i</sub> = K<sub>f</sub></span>)</td>
            </tr>
            <tr>
              <td>Inelastic</td>
              <td><span class="note-formula">0 &lt; e &lt; 1</span></td>
              <td>Conserved</td>
              <td>Lost as heat/sound/deformation</td>
            </tr>
            <tr>
              <td>Perfectly Inelastic</td>
              <td><span class="note-formula">e = 0</span></td>
              <td>Conserved (bodies stick)</td>
              <td>Maximum KE loss: <span class="note-formula">&frac12;[m<sub>1</sub>m<sub>2</sub>/(m<sub>1</sub>+m<sub>2</sub>)](u<sub>1</sub>-u<sub>2</sub>)<sup>2</sup></span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Variable Force Work-Energy</span>
          <p><strong>Problem:</strong> A <span class="note-formula">2 kg</span> block initially at rest moves under a force <span class="note-formula">F = (3x<sup>2</sup> + 2x)</span> N along the x-axis. Find its speed at <span class="note-formula">x = 2 m</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">W = &int;<sub>0</sub><sup>2</sup> (3x<sup>2</sup> + 2x) dx = [x<sup>3</sup> + x<sup>2</sup>]<sub>0</sub><sup>2</sup> = 8 + 4 = 12 J</span>.</li>
            <li>By Work-Energy Theorem: <span class="note-formula">&frac12; m v<sup>2</sup> - 0 = 12 &rArr; &frac12;(2)v<sup>2</sup> = 12 &rArr; v = &radic;12 = 2&radic;3 m/s</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Spring Compression with Friction</span>
          <p><strong>Problem:</strong> A <span class="note-formula">1 kg</span> block moving at <span class="note-formula">4 m/s</span> hits a horizontal spring (<span class="note-formula">k = 100 N/m</span>) on a rough floor (<span class="note-formula">&mu; = 0.2, g = 10 m/s<sup>2</sup></span>). Find the maximum compression <span class="note-formula">x</span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Work-Energy Theorem: <span class="note-formula">W<sub>spring</sub> + W<sub>friction</sub> = K<sub>f</sub> - K<sub>i</sub></span>.</li>
            <li><span class="note-formula">-&frac12;(100)x<sup>2</sup> - (0.2)(1)(10)x = 0 - &frac12;(1)(4)<sup>2</sup> &rArr; 50x<sup>2</sup> + 2x - 8 = 0</span>.</li>
            <li><span class="note-formula">25x<sup>2</sup> + x - 4 = 0 &rArr; x = [-1 + &radic;(1 + 400)] / 50 = (20.025 - 1)/50 &approx; 0.38 m</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Oblique 2D Elastic Collision of Equal Masses</span>
          <p><strong>Problem:</strong> A billiard ball moving at <span class="note-formula">u</span> collides elastically with an identical stationary ball off-centre. Show that they move apart at <span class="note-formula">90&deg;</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Momentum conservation (<span class="note-formula">m<sub>1</sub> = m<sub>2</sub> = m</span>): <span class="note-formula">u = v<sub>1</sub> + v<sub>2</sub></span>.</li>
            <li>Squaring: <span class="note-formula">u<sup>2</sup> = v<sub>1</sub><sup>2</sup> + v<sub>2</sub><sup>2</sup> + 2 v<sub>1</sub> &middot; v<sub>2</sub></span>.</li>
            <li>Elastic KE conservation: <span class="note-formula">&frac12;mu<sup>2</sup> = &frac12;mv<sub>1</sub><sup>2</sup> + &frac12;mv<sub>2</sub><sup>2</sup> &rArr; u<sup>2</sup> = v<sub>1</sub><sup>2</sup> + v<sub>2</sub><sup>2</sup></span>.</li>
            <li>Comparing gives <span class="note-formula">2 v<sub>1</sub> &middot; v<sub>2</sub> = 0 &rArr; &theta; = 90&deg;</span>.</li>
          </ul>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Important Clarifications</span>
          <ul>
            <li>In a collision, momentum is conserved along the line of impact even if KE is lost—provided no external impulse acts during the brief impact.</li>
            <li>The equilibrium point of a potential energy curve <span class="note-formula">U(x)</span> occurs where <span class="note-formula">dU/dx = 0</span>: stable if <span class="note-formula">d<sup>2</sup>U/dx<sup>2</sup> &gt; 0</span>, unstable if <span class="note-formula">&lt; 0</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A particle moves from x = 0 to x = 4 m under a force F = (6x - 4) N. What is the work done by this force?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "16 J" },
            { id: "b", text: "32 J" },
            { id: "c", text: "48 J" },
            { id: "d", text: "64 J" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "W = integral from 0 to 4 of (6x - 4) dx = [3x^2 - 4x]_0^4 = 3(16) - 4(4) = 48 - 16 = 32 J.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A bob of mass m tied to a string of length L is given a horizontal speed sqrt(5gL) at the lowest point. Which statements are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It just completes the full vertical circle" },
            { id: "b", text: "Its speed at the highest point is sqrt(gL)" },
            { id: "c", text: "The tension in the string at the highest point is zero" },
            { id: "d", text: "The tension at the lowest point is 5mg" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "sqrt(5gL) is the exact minimum speed at bottom to reach the top with v_top = sqrt(gL) and T_top = 0 (a, b, c true). At the bottom, T - mg = m(5gL)/L => T_bottom = 6mg (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A 2 kg body moving at 6 m/s collides head-on and sticks to a stationary 4 kg body. The loss in kinetic energy during the collision is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12 J" },
            { id: "b", text: "24 J" },
            { id: "c", text: "36 J" },
            { id: "d", text: "18 J" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Delta K = (1/2) * [m1*m2/(m1+m2)] * (u1 - u2)^2 = 0.5 * (2*4 / 6) * 6^2 = 0.5 * (4/3) * 36 = 24 J.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Work done by a conservative force around any closed path is zero.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. By definition, work done by a conservative force depends only on initial and final positions, so over a closed loop (r_i = r_f), net work is zero.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A pump raises water from a 10 m deep well at a constant rate of 30 kg/min and discharges it at 10 m/s. What is the minimum mechanical power of the pump (g = 10 m/s^2)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "75 W" },
            { id: "b", text: "50 W" },
            { id: "c", text: "100 W" },
            { id: "d", text: "150 W" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Mass flow rate dm/dt = 30 kg / 60 s = 0.5 kg/s. Power P = (dm/dt)(gh + (1/2)v^2) = 0.5 * (10*10 + 0.5*10^2) = 0.5 * (100 + 50) = 75 W.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A spring of force constant k = 800 N/m is initially stretched by 5 cm. How much additional work is required to stretch it from 5 cm to 15 cm?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8 J" },
            { id: "b", text: "9 J" },
            { id: "c", text: "1 J" },
            { id: "d", text: "4 J" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "W = (1/2) k (x2^2 - x1^2) = 0.5 * 800 * (0.15^2 - 0.05^2) = 400 * (0.0225 - 0.0025) = 400 * 0.02 = 8 J.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): When a body of mass m collides elastically head-on with an identical stationary body of mass m, the two bodies exchange their velocities completely. Reason (R): Both linear momentum and kinetic energy are conserved in an elastic collision.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "For m1 = m2 and e = 1, solving momentum and KE conservation gives v1 = u2 = 0 and v2 = u1, i.e., complete velocity exchange.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The Work-Energy Theorem (W_total = Delta K) holds only when all forces acting on the system are conservative.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. The Work-Energy Theorem applies universally to all forces—conservative, non-conservative (like friction), external, and internal.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A particle of mass 2 kg moves under a conservative potential energy U(x) = x^2 - 4x + 7 (in Joules, x in metres). Which statements are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The equilibrium position of the particle is at x = 2 m." },
            { id: "b", text: "The equilibrium at x = 2 m is a stable equilibrium." },
            { id: "c", text: "The force acting on the particle at x = 4 m is -4 N." },
            { id: "d", text: "The minimum potential energy is 7 J." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "F = -dU/dx = -(2x - 4) = 4 - 2x. At equilibrium F = 0 => x = 2 m. Since d^2U/dx^2 = +2 > 0, x = 2 m is stable. At x = 4 m, F = 4 - 8 = -4 N. Minimum U at x = 2 m is 4 - 8 + 7 = 3 J (not 7 J).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "System of Particles and Rotational Motion",
      description:
        "Part I, Ch. 6 — Centre of mass, torque, angular momentum conservation, moment of inertia (parallel/perpendicular axes), and rolling motion on an incline.",
      htmlContent: `
        <h2>1. Learning Objectives & Rigid Body Mechanics</h2>
        <p>Extended rigid bodies can both translate and rotate. By tracking the <strong>Centre of Mass (COM)</strong> for translation and rotational quantities (<span class="note-formula">&tau;, I, &alpha;, L</span>) about an axis, we describe complex motions cleanly.</p>
        <ul>
          <li>Locate the COM of discrete particle systems and continuous symmetric bodies.</li>
          <li>Apply torque <span class="note-formula">&tau; = r &times; F = I&alpha;</span> and conservation of angular momentum <span class="note-formula">L = I&omega;</span>.</li>
          <li>Compute Moments of Inertia using Parallel and Perpendicular Axis Theorems.</li>
          <li>Analyse pure rolling motion and acceleration down an inclined plane.</li>
        </ul>

        <h2>2. Centre of Mass & Rotational Analogs</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Linear vs Rotational Dictionary</span>
          <ul>
            <li><strong>Centre of Mass:</strong> <span class="note-formula">R<sub>cm</sub> = (&Sigma; m<sub>i</sub> r<sub>i</sub>) / M</span>; <span class="note-formula">M a<sub>cm</sub> = F<sub>ext</sub></span> (internal forces cancel!).</li>
            <li><strong>Torque:</strong> <span class="note-formula">&tau; = r &times; F</span>, magnitude <span class="note-formula">r F sin &theta; = F r<sub>&perp;</sub></span>.</li>
            <li><strong>Angular Momentum:</strong> <span class="note-formula">L = r &times; p = I&omega;</span>; <span class="note-formula">&tau;<sub>ext</sub> = dL/dt</span>. If <span class="note-formula">&tau;<sub>ext</sub> = 0</span>, <span class="note-formula">I<sub>1</sub>&omega;<sub>1</sub> = I<sub>2</sub>&omega;<sub>2</sub></span>.</li>
            <li><strong>Parallel Axis Theorem:</strong> <span class="note-formula">I = I<sub>cm</sub> + Md<sup>2</sup></span> (any body, parallel axes).</li>
            <li><strong>Perpendicular Axis Theorem:</strong> <span class="note-formula">I<sub>z</sub> = I<sub>x</sub> + I<sub>y</sub></span> (planar lamina ONLY, axes in plane).</li>
          </ul>
        </div>

        <h2>3. Standard Moments of Inertia & Rolling Ratios</h2>
        <table>
          <thead>
            <tr>
              <th>Symmetric Body (Mass M)</th>
              <th>Axis</th>
              <th>Moment of Inertia (<span class="note-formula">I</span>)</th>
              <th><span class="note-formula">k<sup>2</sup>/R<sup>2</sup></span> (for rolling)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Thin Ring / Hollow Cylinder (R)</td>
              <td>Central perpendicular / symmetry axis</td>
              <td><span class="note-formula">M R<sup>2</sup></span></td>
              <td><span class="note-formula">1</span></td>
            </tr>
            <tr>
              <td>Circular Disc / Solid Cylinder (R)</td>
              <td>Central perpendicular / symmetry axis</td>
              <td><span class="note-formula">&frac12; M R<sup>2</sup></span></td>
              <td><span class="note-formula">1/2</span></td>
            </tr>
            <tr>
              <td>Solid Sphere (R)</td>
              <td>Diameter</td>
              <td><span class="note-formula">(2/5) M R<sup>2</sup></span></td>
              <td><span class="note-formula">2/5</span></td>
            </tr>
            <tr>
              <td>Hollow Spherical Shell (R)</td>
              <td>Diameter</td>
              <td><span class="note-formula">(2/3) M R<sup>2</sup></span></td>
              <td><span class="note-formula">2/3</span></td>
            </tr>
            <tr>
              <td>Thin Uniform Rod (Length L)</td>
              <td>Perp. through centre / through one end</td>
              <td><span class="note-formula">ML<sup>2</sup>/12</span> ; <span class="note-formula">ML<sup>2</sup>/3</span></td>
              <td>—</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Derivation: Pure Rolling on an Inclined Plane</span>
          <p>For pure rolling without slipping, <span class="note-formula">v<sub>cm</sub> = &omega;R</span> and <span class="note-formula">a<sub>cm</sub> = &alpha;R</span>. Static friction <span class="note-formula">f</span> acts up the incline:</p>
          <p>Translation: <span class="note-formula">Mg sin &theta; - f = Ma</span>. Rotation: <span class="note-formula">fR = I&alpha; = (Mk<sup>2</sup>)(a/R) &rArr; f = Ma(k<sup>2</sup>/R<sup>2</sup>)</span>.</p>
          <p>Substituting <span class="note-formula">f</span> gives: <span class="note-formula">a<sub>rolling</sub> = g sin &theta; / (1 + k<sup>2</sup>/R<sup>2</sup>)</span>, and total KE = <span class="note-formula">&frac12; Mv<sup>2</sup> (1 + k<sup>2</sup>/R<sup>2</sup>)</span>.</p>
          <p><strong>Race Result:</strong> Solid sphere (<span class="note-formula">2/5</span>) wins over Disc (<span class="note-formula">1/2</span>), which beats Hollow sphere (<span class="note-formula">2/3</span>) and Ring (<span class="note-formula">1</span>)!</p>
        </div>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Conservation of Angular Momentum</span>
          <p><strong>Problem:</strong> A solid disc of mass <span class="note-formula">2 kg</span> and radius <span class="note-formula">0.5 m</span> rotates at <span class="note-formula">10 rad/s</span>. A second identical stationary disc is dropped coaxially onto it. Find the common angular speed and KE lost.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">I<sub>1</sub> = &frac12; M R<sup>2</sup> = 0.5(2)(0.25) = 0.25 kg&middot;m<sup>2</sup></span>. Combined inertia <span class="note-formula">I<sub>2</sub> = 2 I<sub>1</sub> = 0.50 kg&middot;m<sup>2</sup></span>.</li>
            <li>No external torque: <span class="note-formula">I<sub>1</sub>&omega;<sub>1</sub> = I<sub>2</sub>&omega;<sub>2</sub> &rArr; &omega;<sub>2</sub> = (0.25 &times; 10)/0.50 = 5 rad/s</span>.</li>
            <li><span class="note-formula">K<sub>i</sub> = &frac12;(0.25)(100) = 12.5 J</span>; <span class="note-formula">K<sub>f</sub> = &frac12;(0.50)(25) = 6.25 J</span> &rArr; Loss = <span class="note-formula">6.25 J</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Moment of Inertia via Parallel Axis Theorem</span>
          <p><strong>Problem:</strong> Find the moment of inertia of a solid sphere of mass <span class="note-formula">M</span> and radius <span class="note-formula">R</span> about a tangent line.</p>
          <p><strong>Solution:</strong> <span class="note-formula">I<sub>tangent</sub> = I<sub>cm</sub> + MR<sup>2</sup> = (2/5)MR<sup>2</sup> + MR<sup>2</sup> = (7/5)MR<sup>2</sup></span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Velocity of Rolling Solid Sphere at Bottom</span>
          <p><strong>Problem:</strong> A solid sphere rolls without slipping down an incline of vertical height <span class="note-formula">h = 1.4 m</span> (<span class="note-formula">g = 10 m/s<sup>2</sup></span>). Find its translational speed at the bottom.</p>
          <p><strong>Solution:</strong> <span class="note-formula">Mgh = &frac12; Mv<sup>2</sup> (1 + 2/5) = (7/10) Mv<sup>2</sup> &rArr; v = &radic;(10gh / 7) = &radic;(10 &times; 10 &times; 1.4 / 7) = &radic;20 = 2&radic;5 m/s</span>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out!</span>
          <ul>
            <li>In pure rolling, the point of contact with the ground is instantaneously at rest (<span class="note-formula">v<sub>contact</sub> = 0</span>), so static friction does <strong>zero work</strong> and mechanical energy is conserved!</li>
            <li>Never apply the Perpendicular Axis Theorem (<span class="note-formula">I<sub>z</sub> = I<sub>x</sub> + I<sub>y</sub></span>) to 3D bodies like spheres or cylinders—it holds strictly for flat 2D laminas.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Rotational Motion — Moment of Inertia & Rolling Master Table",
          description: "Quick exam reference for moments of inertia, axes theorems, and rolling speeds.",
          htmlContent: `
            <h2>Rotational Quick Reference</h2>
            <ul>
              <li><strong>Ring:</strong> <span class="note-formula">I<sub>axis</sub> = MR<sup>2</sup></span>, <span class="note-formula">I<sub>diameter</sub> = &frac12;MR<sup>2</sup></span>, <span class="note-formula">I<sub>tangent(in plane)</sub> = (3/2)MR<sup>2</sup></span>.</li>
              <li><strong>Disc:</strong> <span class="note-formula">I<sub>axis</sub> = &frac12;MR<sup>2</sup></span>, <span class="note-formula">I<sub>diameter</sub> = &frac14;MR<sup>2</sup></span>, <span class="note-formula">I<sub>tangent(in plane)</sub> = (5/4)MR<sup>2</sup></span>.</li>
              <li><strong>Rolling Acceleration:</strong> <span class="note-formula">a = g sin &theta; / (1 + I/(MR<sup>2</sup>))</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A solid sphere, a hollow sphere, a circular disc, and a thin ring of the same mass and radius are released simultaneously from rest at the top of an inclined plane. If all roll without slipping, which reaches the bottom first?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thin ring" },
            { id: "b", text: "Circular disc" },
            { id: "c", text: "Solid sphere" },
            { id: "d", text: "All reach together" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Rolling acceleration a = g sin theta / (1 + k^2/R^2). Solid sphere has the smallest k^2/R^2 = 2/5 = 0.40 (vs disc 0.50, hollow sphere 0.67, ring 1.0), so it has the largest acceleration and reaches first.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the moment of inertia of a circular disc of mass M and radius R about a tangent in its own plane?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(1/2) M R^2" },
            { id: "b", text: "(3/2) M R^2" },
            { id: "c", text: "(5/4) M R^2" },
            { id: "d", text: "(3/4) M R^2" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By perpendicular axis theorem, I_diameter = (1/2) I_axis = (1/4) M R^2. By parallel axis theorem, I_tangent = I_diameter + M R^2 = (1/4 + 1) M R^2 = (5/4) M R^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are valid regarding a system of particles?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Internal forces can change the total kinetic energy of the system" },
            { id: "b", text: "Internal forces cannot change the velocity of the centre of mass" },
            { id: "c", text: "If net external torque is zero, total angular momentum is conserved" },
            { id: "d", text: "The Perpendicular Axis Theorem applies to solid spheres" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Internal forces (like explosions or springs) can change total KE (a), but cancel in pairs so COM velocity only responds to F_ext (b). Zero external torque preserves L (c). Perpendicular axis theorem only holds for planar laminas (d false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In pure rolling motion on a stationary surface, static friction acts as a dissipative force and reduces total mechanical energy.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. The instantaneous contact point has zero velocity, so static friction does zero work and mechanical energy is conserved.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An ice skater spinning with angular speed 5 rad/s and moment of inertia 4 kg.m^2 pulls her arms inward so her moment of inertia drops to 2.5 kg.m^2. What is her new angular speed and factor of change in rotational kinetic energy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8 rad/s; KE increases by a factor of 1.6" },
            { id: "b", text: "8 rad/s; KE remains unchanged" },
            { id: "c", text: "3.125 rad/s; KE decreases" },
            { id: "d", text: "10 rad/s; KE doubles" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By conservation of angular momentum, I1 omega1 = I2 omega2 => 4 * 5 = 2.5 * omega2 => omega2 = 8 rad/s. Since K_rot = L^2 / (2I), K2 / K1 = I1 / I2 = 4 / 2.5 = 1.6 (internal muscular work increases KE).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Two uniform circular discs of the same thickness and same material have radii R and 2R respectively. What is the ratio of their moments of inertia I1 : I2 about their central perpendicular axes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 : 4" },
            { id: "b", text: "1 : 8" },
            { id: "c", text: "1 : 16" },
            { id: "d", text: "1 : 2" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Mass M = rho * t * pi R^2 is proportional to R^2. Therefore I = (1/2) M R^2 is proportional to R^4. Hence I1 : I2 = R^4 : (2R)^4 = 1 : 16.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): The centre of mass of an L-shaped uniform metal plate can lie outside the physical material of the plate. Reason (R): Centre of mass is a mass-weighted average position and need not coincide with any occupied point of the body.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Both are true: like a ring, boomerang, or L-shaped plate, the centre of mass frequently lies in empty space outside the body.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The Perpendicular Axis Theorem (I_z = I_x + I_y) applies to any three-dimensional solid object such as a solid sphere or cylinder.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. The Perpendicular Axis Theorem applies strictly to planar (2D flat) laminae, whereas the Parallel Axis Theorem holds for all 2D and 3D bodies.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "For a uniform solid cylinder of mass M and radius R rolling purely without slipping on a horizontal floor with centre-of-mass speed v, which statements are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The speed of the topmost point relative to the floor is 2v." },
            { id: "b", text: "The total kinetic energy is (3/4) M v^2." },
            { id: "c", text: "The ratio of rotational KE to total KE is 1 : 3." },
            { id: "d", text: "The speed of the bottommost contact point relative to the floor is v." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "In pure rolling, v = omega R, so bottom speed is v - omega R = 0 (disproving d) and top speed is v + omega R = 2v. K_trans = (1/2)Mv^2, K_rot = (1/2)((1/2)MR^2)(v/R)^2 = (1/4)Mv^2, K_total = (3/4)Mv^2, and K_rot/K_total = (1/4)/(3/4) = 1/3.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Gravitation",
      description:
        "Part I, Ch. 7 — Kepler's laws, Newton's universal law, variation of g with altitude and depth, gravitational potential energy, escape speed, and satellite orbits.",
      htmlContent: `
        <h2>1. Learning Objectives & Universal Gravitation</h2>
        <p>From planetary orbits around the Sun to artificial geostationary satellites, gravity governs cosmic architecture. This chapter connects Kepler's empirical laws with Newton's inverse-square law and energy conservation.</p>
        <ul>
          <li>State Kepler's three laws and relate the Law of Areas to angular momentum conservation.</li>
          <li>Calculate variation of acceleration due to gravity <span class="note-formula">g</span> with height, depth, and latitude.</li>
          <li>Derive gravitational potential <span class="note-formula">V</span>, potential energy <span class="note-formula">U</span>, orbital speed <span class="note-formula">v<sub>o</sub></span>, and escape speed <span class="note-formula">v<sub>e</sub></span>.</li>
        </ul>

        <h2>2. Kepler's Laws & Variation of g</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Kepler's Laws & Newton's Law</span>
          <ul>
            <li><strong>1st Law (Orbits):</strong> Planets move in elliptical orbits with the Sun at one focus.</li>
            <li><strong>2nd Law (Areas):</strong> Areal velocity <span class="note-formula">dA/dt = L / (2m) = constant</span> (direct consequence of <span class="note-formula">&tau; = 0</span> since gravity is central).</li>
            <li><strong>3rd Law (Periods):</strong> <span class="note-formula">T<sup>2</sup> &prop; a<sup>3</sup></span>; for circular orbits <span class="note-formula">T<sup>2</sup> = (4&pi;<sup>2</sup> / GM) r<sup>3</sup></span>.</li>
            <li><strong>Universal Force:</strong> <span class="note-formula">F = G m<sub>1</sub> m<sub>2</sub> / r<sup>2</sup></span>, where <span class="note-formula">G = 6.67 &times; 10<sup>-11</sup> N&middot;m<sup>2</sup>&middot;kg<sup>-2</sup></span>.</li>
          </ul>
        </div>
        <table>
          <thead>
            <tr>
              <th>Location</th>
              <th>Formula for <span class="note-formula">g'</span></th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Earth Surface (<span class="note-formula">r = R</span>)</td>
              <td><span class="note-formula">g = GM/R<sup>2</sup> &approx; 9.8 m/s<sup>2</sup></span></td>
              <td>Independent of mass of falling object</td>
            </tr>
            <tr>
              <td>Altitude <span class="note-formula">h</span></td>
              <td><span class="note-formula">g(h) = g [R/(R+h)]<sup>2</sup> &approx; g(1 - 2h/R)</span></td>
              <td>Binomial approx valid only when <span class="note-formula">h &ll; R</span></td>
            </tr>
            <tr>
              <td>Depth <span class="note-formula">d</span></td>
              <td><span class="note-formula">g(d) = g (1 - d/R)</span></td>
              <td>Exact for uniform density; <span class="note-formula">g = 0</span> at Earth's centre</td>
            </tr>
            <tr>
              <td>Latitude <span class="note-formula">&lambda;</span> (rotation)</td>
              <td><span class="note-formula">g' = g - R&omega;<sup>2</sup> cos<sup>2</sup> &lambda;</span></td>
              <td>Max at poles (<span class="note-formula">&lambda;=90&deg;</span>), min at equator (<span class="note-formula">&lambda;=0&deg;</span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Potential Energy, Escape Speed & Satellites</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Derivations of Escape Speed & Satellite Energy</span>
          <p>Gravitational Potential Energy of mass <span class="note-formula">m</span> at distance <span class="note-formula">r</span> from planet mass <span class="note-formula">M</span>: <span class="note-formula">U(r) = -GMm / r</span> (zero at infinity).</p>
          <ol>
            <li><strong>Escape Speed (<span class="note-formula">v<sub>e</sub></span>):</strong> Set total energy at surface equal to 0 at infinity: <span class="note-formula">&frac12;mv<sub>e</sub><sup>2</sup> - GMm/R = 0 &rArr; v<sub>e</sub> = &radic;(2GM/R) = &radic;(2gR) &approx; 11.2 km/s</span>.</li>
            <li><strong>Orbital Speed (<span class="note-formula">v<sub>o</sub></span>):</strong> <span class="note-formula">mv<sub>o</sub><sup>2</sup>/r = GMm/r<sup>2</sup> &rArr; v<sub>o</sub> = &radic;(GM/r)</span>. Near surface: <span class="note-formula">v<sub>o</sub> = &radic;(gR) = v<sub>e</sub>/&radic;2 &approx; 7.9 km/s</span>.</li>
            <li><strong>Satellite Energy:</strong> <span class="note-formula">K = +GMm/(2r)</span>, <span class="note-formula">U = -GMm/r</span>, Total Energy <span class="note-formula">E = K + U = -GMm/(2r) = -K = U/2</span>.</li>
          </ol>
        </div>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Comparing Height and Depth</span>
          <p><strong>Problem:</strong> At what height <span class="note-formula">h</span> above Earth's surface (assumed <span class="note-formula">h &ll; R</span>) is <span class="note-formula">g</span> the same as at depth <span class="note-formula">d = 100 km</span> below the surface?</p>
          <p><strong>Solution:</strong> Set <span class="note-formula">g(1 - 2h/R) = g(1 - d/R) &rArr; 2h = d &rArr; h = d/2 = 50 km</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Exact Energy to Lift a Satellite</span>
          <p><strong>Problem:</strong> Calculate the minimum energy required to launch a <span class="note-formula">500 kg</span> satellite from Earth's surface into a circular orbit at altitude <span class="note-formula">h = R</span> (<span class="note-formula">g = 10 m/s<sup>2</sup>, R = 6.4 &times; 10<sup>6</sup> m</span>).</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Initial energy on surface (neglecting rotation): <span class="note-formula">E<sub>i</sub> = -GMm/R = -mgR</span>.</li>
            <li>Final orbital radius <span class="note-formula">r = R + h = 2R</span> &rArr; Total orbital energy <span class="note-formula">E<sub>f</sub> = -GMm/(2r) = -GMm/(4R) = -mgR/4</span>.</li>
            <li>Energy needed <span class="note-formula">&Delta;E = E<sub>f</sub> - E<sub>i</sub> = (3/4)mgR = 0.75 &times; 500 &times; 10 &times; 6.4 &times; 10<sup>6</sup> = 2.4 &times; 10<sup>10</sup> J</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Escape Speed from Another Planet</span>
          <p><strong>Problem:</strong> Planet X has twice Earth's mass and half Earth's radius. Find its escape speed if Earth's escape speed is <span class="note-formula">11.2 km/s</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">v<sub>e</sub> &prop; &radic;(M/R) &rArr; v<sub>X</sub> / v<sub>E</sub> = &radic;(2 / 0.5) = &radic;4 = 2 &rArr; v<sub>X</sub> = 22.4 km/s</span>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out!</span>
          <ul>
            <li>Never use <span class="note-formula">&Delta;U = mgh</span> when <span class="note-formula">h</span> is comparable to <span class="note-formula">R</span>! Always use <span class="note-formula">U = -GMm/r</span>; e.g., lifting to height <span class="note-formula">h = R</span> gives <span class="note-formula">&Delta;U = mgR/2</span>, NOT <span class="note-formula">mgR</span>.</li>
            <li>Astronauts feel weightless in orbit NOT because <span class="note-formula">g = 0</span>, but because both astronaut and spacecraft are in continuous free fall with normal contact force <span class="note-formula">N = 0</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If the radius of Earth shrinks by 2% while its mass remains unchanged, the acceleration due to gravity on the surface will:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Decrease by 2%" },
            { id: "b", text: "Increase by 2%" },
            { id: "c", text: "Increase by 4%" },
            { id: "d", text: "Decrease by 4%" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "g = GM/R^2. Taking fractional change for small variations: Delta g / g = -2 (Delta R / R) = -2(-2%) = +4% (increases by 4%).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A satellite orbits Earth in a circular path of radius r with kinetic energy K. What are its potential energy U and total mechanical energy E?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "U = -2K, E = -K" },
            { id: "b", text: "U = -K, E = 0" },
            { id: "c", text: "U = 2K, E = 3K" },
            { id: "d", text: "U = -K/2, E = K/2" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "For circular satellite orbit: K = GMm/(2r), U = -GMm/r = -2K, and E = K + U = -GMm/(2r) = -K.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about escape velocity v_e from a planet's surface are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It is independent of the mass of the projected body" },
            { id: "b", text: "It is independent of the angle of projection (neglecting air drag)" },
            { id: "c", text: "For Earth, v_e is approximately 11.2 km/s" },
            { id: "d", text: "A body projected at v_e stops at a distance 2R from Earth's centre" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "v_e = sqrt(2GM/R) depends only on planet M and R, not projectile mass or launch angle (a, b, c true). A body launched at v_e reaches infinity with zero speed (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Kepler's Second Law (equal areas in equal times) is a consequence of conservation of angular momentum.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Gravitational force is purely radial (tau = r x F = 0), so L is constant and dA/dt = L/(2m) is constant.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "At what height h above Earth's surface (of radius R) does the acceleration due to gravity drop to 1/9th of its value at the surface?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2R" },
            { id: "b", text: "3R" },
            { id: "c", text: "8R" },
            { id: "d", text: "R / 2" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "g(h) = g * (R / (R + h))^2. Setting g(h) = g/9 gives R / (R + h) = 1/3 => R + h = 3R => h = 2R.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A geostationary satellite orbits Earth at a distance of roughly 6.6 R_E with a period of 24 h. What would be the orbital period of another satellite orbiting in the equatorial plane at a radius of 1.65 R_E?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 hours" },
            { id: "b", text: "6 hours" },
            { id: "c", text: "12 hours" },
            { id: "d", text: "1.5 hours" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By Kepler's Third Law, T^2 proportional to r^3. Since r2 / r1 = 1.65 / 6.6 = 1/4, T2 = T1 * (1/4)^(3/2) = 24 * (1/8) = 3 hours.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): An astronaut inside an orbiting artificial satellite experiences apparent weightlessness. Reason (R): The gravitational pull of Earth on the astronaut at orbital altitude is zero.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "A is true, but R is false: gravity is NOT zero in orbit (it provides the centripetal acceleration!). Weightlessness occurs because both satellite and astronaut are in continuous free fall together, so normal contact force N = 0.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Gravitational potential energy inside a uniform hollow spherical shell is non-zero and constant, while the gravitational field inside the shell is zero.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Inside a uniform spherical shell of mass M and radius R, E = 0 everywhere, so V = -GM/R remains constant at its surface value.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which of the following statements about Earth's satellites and gravitational potential are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Geostationary satellites must orbit in the equatorial plane from West to East." },
            { id: "b", text: "Polar satellites orbit at low altitudes (500–800 km) and are used for remote sensing and weather mapping." },
            { id: "c", text: "The minimum energy required to launch a mass m from Earth's surface into a circular orbit of radius 2R is 3GMm / (4R)." },
            { id: "d", text: "Orbital velocity of a close-Earth satellite is sqrt(2) times the escape velocity." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a) and (b) are standard NCERT facts. For (c), E_initial = -GMm/R and E_orbit = -GMm/(2 * 2R) = -GMm/(4R), so Delta E = 3GMm/(4R). (d) is reversed: escape velocity is sqrt(2) times close-Earth orbital velocity.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Mechanical Properties of Solids",
      description:
        "Part II, Ch. 8 — Stress, strain, Hooke's law, stress-strain curve, Young's/Bulk/Shear moduli, Poisson's ratio, and elastic potential energy.",
      htmlContent: `
        <h2>1. Learning Objectives & Elasticity</h2>
        <p>Rigid bodies are an idealization; real solids deform under load and resist distortion via interatomic restoring forces. Elasticity quantifies how solids stretch, compress, or shear under stress.</p>
        <ul>
          <li>Define tensile, compressive, volumetric, and shearing stress and strain.</li>
          <li>Interpret the stress-strain curve (proportional limit, yield point, ultimate strength, fracture).</li>
          <li>Apply Young's, Bulk, and Shear moduli and compute elastic energy stored in a stretched wire.</li>
        </ul>

        <h2>2. Stress, Strain & Moduli of Elasticity</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Hooke's Law & Three Elastic Moduli</span>
          <p>Within the proportional limit, <strong>Stress &prop; Strain</strong>: <span class="note-formula">Stress / Strain = Modulus of Elasticity (E)</span>.</p>
          <ul>
            <li><strong>Young's Modulus (<span class="note-formula">Y</span>):</strong> <span class="note-formula">Y = (F/A) / (&Delta;L/L) = (F L) / (A &Delta;L)</span> (solids only).</li>
            <li><strong>Bulk Modulus (<span class="note-formula">B</span>):</strong> <span class="note-formula">B = -&Delta;P / (&Delta;V/V)</span>; Compressibility <span class="note-formula">K = 1/B</span> (solids, liquids, gases).</li>
            <li><strong>Shear Modulus (<span class="note-formula">G</span>):</strong> <span class="note-formula">G = (F<sub>t</sub>/A) / &theta;</span>, where <span class="note-formula">&theta; = &Delta;x/L</span> (solids only).</li>
            <li><strong>Poisson's Ratio (<span class="note-formula">&sigma;</span>):</strong> <span class="note-formula">&sigma; = -(&Delta;D/D) / (&Delta;L/L)</span> (typically <span class="note-formula">0 &lt; &sigma; &lt; 0.5</span>).</li>
          </ul>
        </div>

        <h2>3. Stress-Strain Curve & Elastic Energy</h2>
        <table>
          <thead>
            <tr>
              <th>Region / Concept</th>
              <th>Formula / Feature</th>
              <th>Physical Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Proportional to Elastic Limit</td>
              <td>Linear region obeys Hooke's Law</td>
              <td>Material returns completely to original length on unloading</td>
            </tr>
            <tr>
              <td>Yield Point & Plastic Region</td>
              <td>Permanent set remains after unloading</td>
              <td>Large strain occurs for small extra stress; ductile metals stretch easily</td>
            </tr>
            <tr>
              <td>Brittle vs Ductile vs Elastomer</td>
              <td>Brittle: fracture near elastic limit; Elastomer: no linear Hooke region</td>
              <td>Steel (high Y) is MORE elastic than rubber!</td>
            </tr>
            <tr>
              <td>Elastic Energy Density (<span class="note-formula">u</span>)</td>
              <td><span class="note-formula">u = &frac12; &times; Stress &times; Strain = &frac12; Y (Strain)<sup>2</sup></span></td>
              <td>Total work stored <span class="note-formula">U = &frac12; F &Delta;L = u &times; Volume</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Stretching a Steel Wire</span>
          <p><strong>Problem:</strong> A steel wire of length <span class="note-formula">2 m</span> and cross-sectional area <span class="note-formula">2 &times; 10<sup>-6</sup> m<sup>2</sup></span> supports a load of <span class="note-formula">400 N</span> (<span class="note-formula">Y = 2 &times; 10<sup>11</sup> N/m<sup>2</sup></span>). Find the elongation and elastic potential energy stored.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">&Delta;L = FL / (AY) = (400 &times; 2) / (2 &times; 10<sup>-6</sup> &times; 2 &times; 10<sup>11</sup>) = 800 / (4 &times; 10<sup>5</sup>) = 2 &times; 10<sup>-3</sup> m = 2 mm</span>.</li>
            <li>Stored energy <span class="note-formula">U = &frac12; F &Delta;L = 0.5 &times; 400 &times; 2 &times; 10<sup>-3</sup> = 0.4 J</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Elongation Under Own Weight</span>
          <p><strong>Problem:</strong> Derive the elongation of a uniform vertical wire of length <span class="note-formula">L</span>, density <span class="note-formula">&rho;</span>, and Young's modulus <span class="note-formula">Y</span> hanging under its own weight.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>At distance <span class="note-formula">x</span> from the bottom, tension <span class="note-formula">T(x) = (&rho; A x) g</span>.</li>
            <li>Elongation of element <span class="note-formula">dx</span>: <span class="note-formula">d(&Delta;L) = T(x) dx / (AY) = (&rho; g x / Y) dx</span>.</li>
            <li>Integrating <span class="note-formula">0</span> to <span class="note-formula">L</span>: <span class="note-formula">&Delta;L = &rho; g L<sup>2</sup> / (2Y) = MgL / (2AY)</span> (half of end-load extension!).</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Fractional Volume Change in Deep Ocean</span>
          <p><strong>Problem:</strong> At the bottom of the Mariana Trench, water pressure increases by <span class="note-formula">&Delta;P = 1.1 &times; 10<sup>8</sup> Pa</span>. Given Bulk modulus of water <span class="note-formula">B = 2.2 &times; 10<sup>9</sup> Pa</span>, find the percentage decrease in volume of a sample.</p>
          <p><strong>Solution:</strong> <span class="note-formula">|\Delta V / V| = \Delta P / B = (1.1 &times; 10<sup>8</sup>) / (2.2 &times; 10<sup>9</sup>) = 0.05 = 5%</span>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Elasticity Facts</span>
          <ul>
            <li><strong>Steel vs Rubber:</strong> Elasticity measures <em>resistance to deformation</em> (<span class="note-formula">Y</span>), not stretchability. For the same stress, steel suffers far smaller strain, so steel is much more elastic than rubber!</li>
            <li><strong>Breaking Stress</strong> depends solely on the material (intensive property), whereas breaking force scales with cross-sectional area (<span class="note-formula">F<sub>break</sub> = &sigma;<sub>ult</sub> &times; A</span>).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A wire of length L and radius r is stretched by a force F, producing an extension e. If another wire of the same material has length 2L and radius 2r and is stretched by force 2F, its extension will be:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "e/2" },
            { id: "b", text: "e" },
            { id: "c", text: "2e" },
            { id: "d", text: "4e" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Extension e = FL/(pi r^2 Y). New extension e' = (2F)(2L) / (pi (2r)^2 Y) = 4FL / (4 pi r^2 Y) = e.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following statements about elastic moduli and material behaviour are true?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Steel has a higher Young's modulus than rubber" },
            { id: "b", text: "Liquids and gases cannot sustain static shearing stress (G = 0)" },
            { id: "c", text: "Elastic energy density equals 1/2 x Stress x Strain" },
            { id: "d", text: "Breaking stress of a wire doubles if its diameter is doubled" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Steel has much higher Y than rubber (a); fluids flow under shear so G=0 (b); energy per unit volume is (1/2) stress * strain (c). Breaking stress is an intensive material property independent of area, though breaking FORCE quadruples (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A uniform metallic bar of length 4 m hangs vertically from a rigid ceiling. If the same bar were laid horizontally on a table and pulled at one end by a force equal to its own weight, the ratio of its vertical self-weight elongation to the horizontal elongation is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 : 1" },
            { id: "b", text: "1 : 2" },
            { id: "c", text: "2 : 1" },
            { id: "d", text: "1 : 4" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Self-weight elongation = MgL/(2AY), whereas end-load elongation = MgL/(AY). Their ratio is 1 : 2.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Compressibility of a material is the reciprocal of its Young's modulus.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Compressibility is the reciprocal of the Bulk modulus (K = 1/B), not Young's modulus.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A steel cable of cross-sectional area 2 cm^2 and Young's modulus Y = 2 x 10^11 N/m^2 has a breaking stress of 5 x 10^8 N/m^2. What is the maximum load it can safely support?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10^5 N" },
            { id: "b", text: "2.5 x 10^4 N" },
            { id: "c", text: "10^9 N" },
            { id: "d", text: "4 x 10^5 N" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Maximum load F_max = breaking stress * A = (5 x 10^8 N/m^2) * (2 x 10^-4 m^2) = 10^5 N.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A steel wire of length 2 m and cross-sectional area 1 mm^2 is stretched by 1 mm under a tensile load (Y = 2 x 10^11 N/m^2). What is the elastic potential energy stored in the wire?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.05 J" },
            { id: "b", text: "0.10 J" },
            { id: "c", text: "0.20 J" },
            { id: "d", text: "0.50 J" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "U = (1/2) * Y * (strain)^2 * Volume = 0.5 * (2 x 10^11) * (10^-3 / 2)^2 * (10^-6 * 2) = 10^11 * 2.5 x 10^-7 * 2 x 10^-6 = 0.05 J.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Steel is more elastic than rubber. Reason (R): For the same applied stress, steel undergoes much smaller strain than rubber, giving steel a much larger Young's modulus.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "In physics, elasticity measures resistance to deformation (modulus Y = stress/strain). Because Y_steel >> Y_rubber, steel is far more elastic.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: For a wire stretched within its elastic limit, Poisson's ratio is defined as the ratio of longitudinal strain to lateral strain.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Poisson's ratio (sigma) is defined as lateral strain divided by longitudinal strain: sigma = -(Delta d / d) / (Delta L / L).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following statements regarding the stress-strain curve and engineering design of beams are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Elastomers like rubber and aorta tissue do not obey Hooke's law and exhibit a non-linear stress-strain curve." },
            { id: "b", text: "A material with a very small plastic region after the ultimate tensile strength is classified as brittle." },
            { id: "c", text: "I-shaped cross-sections are used for girders because they maximize bending resistance while minimizing material weight." },
            { id: "d", text: "The Bulk modulus is defined exclusively for solids and cannot be defined for liquids or gases." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are key NCERT concepts. (d) is false because Bulk modulus B = -V dP/dV applies to solids, liquids, AND gases (unlike Young's and Shear moduli, which apply only to solids).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Mechanical Properties of Fluids",
      description:
        "Part II, Ch. 9 — Hydrostatic pressure, Pascal's law, Archimedes' principle, continuity & Bernoulli's equations, viscosity, Stokes' law, surface tension & capillarity.",
      htmlContent: `
        <h2>1. Learning Objectives & Fluid Physics</h2>
        <p>Fluids (liquids and gases) deform continuously under shear stress. We study both <strong>hydrostatics</strong> (fluids at rest) and <strong>fluid dynamics</strong> (streamline flow, viscosity, and surface phenomena).</p>
        <ul>
          <li>Apply Pascal's Law and gauge vs absolute pressure <span class="note-formula">P = P<sub>a</sub> + &rho;gh</span>.</li>
          <li>Derive Continuity Equation and Bernoulli's Principle for ideal incompressible steady flow.</li>
          <li>Compute terminal velocity using Stokes' Law and viscous drag.</li>
          <li>Calculate excess pressure inside drops/bubbles and capillary rise height.</li>
        </ul>

        <h2>2. Fluid Statics & Ideal Fluid Dynamics</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Pressure, Continuity & Bernoulli's Equation</span>
          <ul>
            <li><strong>Hydrostatic Pressure:</strong> <span class="note-formula">P = P<sub>atm</sub> + &rho;gh</span> (depends on vertical depth, not container shape).</li>
            <li><strong>Pascal's Law (Hydraulic Lift):</strong> <span class="note-formula">F<sub>1</sub>/A<sub>1</sub> = F<sub>2</sub>/A<sub>2</sub></span>.</li>
            <li><strong>Equation of Continuity (Mass Conservation):</strong> <span class="note-formula">A<sub>1</sub>v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub></span> (narrower pipe &rArr; faster flow).</li>
            <li><strong>Bernoulli's Theorem (Energy Conservation):</strong> Along a streamline of ideal fluid: <span class="note-formula">P + &frac12;&rho;v<sup>2</sup> + &rho;gh = constant</span>.</li>
            <li><strong>Torricelli's Law (Efflux Speed):</strong> From an orifice at depth <span class="note-formula">h</span> below free surface in wide tank: <span class="note-formula">v = &radic;(2gh)</span>.</li>
          </ul>
        </div>

        <h2>3. Viscosity & Surface Tension Summary</h2>
        <table>
          <thead>
            <tr>
              <th>Phenomenon</th>
              <th>Formula</th>
              <th>Key Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Newton's Law of Viscosity</td>
              <td><span class="note-formula">F = -&eta; A (dv/dx)</span></td>
              <td>Viscosity <span class="note-formula">&eta;</span> decreases with T in liquids, increases in gases</td>
            </tr>
            <tr>
              <td>Stokes' Drag & Terminal Speed</td>
              <td><span class="note-formula">F = 6&pi;&eta;rv</span> ; <span class="note-formula">v<sub>t</sub> = 2r<sup>2</sup>(&rho; - &sigma;)g / (9&eta;)</span></td>
              <td>Valid for laminar flow around smooth sphere</td>
            </tr>
            <tr>
              <td>Excess Pressure</td>
              <td>Liquid drop: <span class="note-formula">2T/R</span> ; Soap bubble: <span class="note-formula">4T/R</span></td>
              <td>Soap bubble has 2 free air-liquid interfaces</td>
            </tr>
            <tr>
              <td>Capillary Rise</td>
              <td><span class="note-formula">h = (2T cos &theta;) / (&rho;gr)</span></td>
              <td>Water rises (<span class="note-formula">&theta; &lt; 90&deg;</span>); Mercury depresses (<span class="note-formula">&theta; &gt; 90&deg;</span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Bernoulli & Venturi Pipe</span>
          <p><strong>Problem:</strong> Water (<span class="note-formula">&rho; = 1000 kg/m<sup>3</sup></span>) flows horizontally through a pipe tapering from area <span class="note-formula">4 cm<sup>2</sup></span> (speed <span class="note-formula">2 m/s</span>) to <span class="note-formula">2 cm<sup>2</sup></span>. Find the pressure difference between the two sections.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Continuity: <span class="note-formula">v<sub>2</sub> = (A<sub>1</sub>/A<sub>2</sub>) v<sub>1</sub> = (4/2) &times; 2 = 4 m/s</span>.</li>
            <li>Bernoulli (horizontal, <span class="note-formula">h<sub>1</sub> = h<sub>2</sub></span>): <span class="note-formula">P<sub>1</sub> - P<sub>2</sub> = &frac12;&rho;(v<sub>2</sub><sup>2</sup> - v<sub>1</sub><sup>2</sup>) = 0.5(1000)(16 - 4) = 6000 Pa = 6 kPa</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Terminal Velocity Scaling</span>
          <p><strong>Problem:</strong> Eight identical spherical raindrops of radius <span class="note-formula">r</span> falling at terminal velocity <span class="note-formula">5 cm/s</span> coalesce to form one big drop. Find the new terminal velocity.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Volume conservation: <span class="note-formula">(4/3)&pi;R<sup>3</sup> = 8 &times; (4/3)&pi;r<sup>3</sup> &rArr; R = 2r</span>.</li>
            <li>Since <span class="note-formula">v<sub>t</sub> &prop; r<sup>2</sup></span>, <span class="note-formula">v<sub>new</sub> = (2)<sup>2</sup> &times; 5 = 20 cm/s</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Work Done Blowing a Soap Bubble</span>
          <p><strong>Problem:</strong> Calculate the work done in blowing a soap bubble of radius <span class="note-formula">5 cm</span> if the surface tension of soap solution is <span class="note-formula">0.03 N/m</span>.</p>
          <p><strong>Solution:</strong> A soap bubble has 2 surfaces, so <span class="note-formula">&Delta;A = 2 &times; 4&pi;r<sup>2</sup> = 8&pi;(0.05)<sup>2</sup> = 0.02&pi; m<sup>2</sup></span>. <span class="note-formula">W = T &Delta;A = 0.03 &times; 0.02 &times; 3.1416 &approx; 1.88 &times; 10<sup>-3</sup> J</span>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Exam Traps</span>
          <ul>
            <li><strong>Drop vs Bubble:</strong> Always check whether the problem says liquid drop (1 surface, <span class="note-formula">2T/R</span>) or soap bubble (2 surfaces, <span class="note-formula">4T/R</span>)!</li>
            <li>In a tube of insufficient length (<span class="note-formula">l &lt; h</span>), water does NOT overflow; instead the meniscus flattens (radius of curvature increases) to satisfy <span class="note-formula">R' l = R h</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Water rises to a height of 6 cm in a capillary tube of radius r. If another tube of the same glass has radius 2r, to what height will water rise in it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12 cm" },
            { id: "b", text: "6 cm" },
            { id: "c", text: "3 cm" },
            { id: "d", text: "1.5 cm" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Capillary rise h = (2T cos theta)/(rho g r), so h is inversely proportional to r. Doubling radius halves the height: 6 / 2 = 3 cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following phenomena are direct applications of Bernoulli's Principle?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Aerodynamic lift on an aeroplane wing" },
            { id: "b", text: "Magnus effect (curving of a spinning ball)" },
            { id: "c", text: "Operation of a hydraulic brake" },
            { id: "d", text: "Venturimeter flow-rate measurement" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Wing lift, Magnus effect, and Venturimeter rely on pressure-velocity trade-off (Bernoulli's principle). Hydraulic brakes rely on Pascal's Law for static enclosed fluids (c false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Two soap bubbles of radii 3 cm and 6 cm are in contact through a tiny open connecting tube. Which way will air flow?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "From the 6 cm bubble to the 3 cm bubble" },
            { id: "b", text: "From the 3 cm bubble to the 6 cm bubble" },
            { id: "c", text: "No air flows because both have atmospheric pressure inside" },
            { id: "d", text: "Until both attain equal radius of 4.5 cm" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Excess pressure Delta P = 4T/R is LARGER in the smaller (3 cm) bubble! Air therefore flows from high pressure (3 cm) to low pressure (6 cm), shrinking the smaller bubble.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The viscosity of most liquids decreases as temperature increases.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Higher temperature weakens cohesive intermolecular forces in liquids, reducing viscosity (whereas gas viscosity increases with temperature due to faster molecular momentum exchange).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Eight spherical raindrops of radius r each fall through air at a terminal velocity of 2 cm/s. If they coalesce to form a single large drop, what will be the new terminal velocity?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4 cm/s" },
            { id: "b", text: "8 cm/s" },
            { id: "c", text: "16 cm/s" },
            { id: "d", text: "6 cm/s" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Volume conservation: (4/3) pi R^3 = 8 * (4/3) pi r^3 => R = 2r. Since terminal velocity v_t is proportional to r^2, new v_t = 2 * (2)^2 = 8 cm/s.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A cylindrical tank filled with water has a small hole punctured at a depth of 5 m below the free water surface (g = 10 m/s^2). What is the speed of efflux of water from the hole?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5 m/s" },
            { id: "b", text: "10 m/s" },
            { id: "c", text: "15 m/s" },
            { id: "d", text: "20 m/s" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By Torricelli's theorem, speed of efflux v = sqrt(2gh) = sqrt(2 * 10 * 5) = sqrt(100) = 10 m/s.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Small mercury droplets take a spherical shape, whereas a large pool of mercury flattens on a glass plate. Reason (R): For small droplets, surface tension energy dominates over gravitational potential energy, whereas for large pools gravity dominates.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Surface area scales as R^2 while weight scales as R^3, so small drops minimize surface area (sphere), while large volumes lower their centre of mass under gravity (flatten).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: For an incompressible fluid flowing steadily through a pipe of non-uniform cross-section, the fluid speed is greater at the narrower constriction.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. By the Equation of Continuity (A1 v1 = A2 v2), smaller cross-sectional area A implies larger flow speed v.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements about surface tension and capillarity are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Adding soluble detergent reduces the surface tension of water, helping clean oily stains." },
            { id: "b", text: "The angle of contact between pure water and clean glass is acute (near 0 deg), whereas for mercury and glass it is obtuse (~135 deg)." },
            { id: "c", text: "The work done in blowing a soap bubble of radius R and surface tension T is 8 pi R^2 T." },
            { id: "d", text: "If a capillary tube is of insufficient length, water overflows like a continuous fountain from the top." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are true (soap bubble has 2 free surfaces, so W = 2 * 4 pi R^2 T = 8 pi R^2 T). (d) is false: in a capillary of insufficient height, the meniscus flattens (radius of curvature increases) and water stays at the rim without overflowing.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Thermal Properties of Matter",
      description:
        "Part II, Ch. 10 — Temperature scales, linear/area/volume thermal expansion, calorimetry & latent heat, conduction, convection, Newton's cooling & Stefan/Wien laws.",
      htmlContent: `
        <h2>1. Learning Objectives & Thermal Behaviour</h2>
        <p>Temperature governs the direction of spontaneous heat flow. This chapter studies how solids and liquids expand when heated, how heat capacity and phase changes govern calorimetry, and the three modes of heat transfer.</p>
        <ul>
          <li>Convert temperatures across Celsius, Fahrenheit, and Kelvin scales.</li>
          <li>Solve thermal expansion and thermal stress problems (<span class="note-formula">&gamma; = 3&alpha;, &beta; = 2&alpha;</span>).</li>
          <li>Perform calorimetry calculations including latent heat of fusion and vaporization.</li>
          <li>Apply Fourier's law of conduction, Wien's displacement law, Stefan-Boltzmann law, and Newton's law of cooling.</li>
        </ul>

        <h2>2. Expansion, Calorimetry & Heat Transfer Formulas</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Equations</span>
          <ul>
            <li><strong>Temperature Scales:</strong> <span class="note-formula">C / 100 = (F - 32) / 180 = (K - 273.15) / 100</span>.</li>
            <li><strong>Thermal Expansion:</strong> <span class="note-formula">&Delta;L = L&alpha;&Delta;T</span>, <span class="note-formula">&Delta;A = A&beta;&Delta;T</span>, <span class="note-formula">&Delta;V = V&gamma;&Delta;T</span> where <span class="note-formula">&alpha; : &beta; : &gamma; = 1 : 2 : 3</span>.</li>
            <li><strong>Thermal Stress (clamped rod):</strong> <span class="note-formula">&sigma; = Y &alpha; &Delta;T</span>.</li>
            <li><strong>Calorimetry:</strong> Sensible heat <span class="note-formula">Q = mc&Delta;T</span>; Latent heat <span class="note-formula">Q = mL</span> (Ice: <span class="note-formula">L<sub>f</sub> = 80 cal/g</span>; Steam: <span class="note-formula">L<sub>v</sub> = 540 cal/g</span>).</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Heat Transfer Law</th>
              <th>Formula</th>
              <th>Variables & Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Thermal Conduction (Fourier)</td>
              <td><span class="note-formula">H = dQ/dt = kA(T<sub>1</sub> - T<sub>2</sub>)/L</span></td>
              <td>Thermal resistance <span class="note-formula">R<sub>th</sub> = L/(kA)</span></td>
            </tr>
            <tr>
              <td>Wien's Displacement Law</td>
              <td><span class="note-formula">&lambda;<sub>m</sub> T = b &approx; 2.898 &times; 10<sup>-3</sup> m&middot;K</span></td>
              <td>Hotter blackbody radiates peak at shorter wavelength</td>
            </tr>
            <tr>
              <td>Stefan-Boltzmann Law</td>
              <td><span class="note-formula">P = e &sigma; A (T<sup>4</sup> - T<sub>0</sub><sup>4</sup>)</span></td>
              <td><span class="note-formula">&sigma; = 5.67 &times; 10<sup>-8</sup> W&middot;m<sup>-2</sup>&middot;K<sup>-4</sup></span></td>
            </tr>
            <tr>
              <td>Newton's Law of Cooling</td>
              <td><span class="note-formula">(T<sub>1</sub> - T<sub>2</sub>)/t = K [(T<sub>1</sub> + T<sub>2</sub>)/2 - T<sub>0</sub>]</span></td>
              <td>Valid for small excess temperature (<span class="note-formula">&Delta;T &ll; T<sub>0</sub></span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Mixing Ice and Water</span>
          <p><strong>Problem:</strong> <span class="note-formula">50 g</span> of ice at <span class="note-formula">0&deg;C</span> is mixed with <span class="note-formula">50 g</span> of water at <span class="note-formula">60&deg;C</span>. Find the final temperature and composition (<span class="note-formula">c<sub>w</sub> = 1 cal/g&deg;C, L<sub>f</sub> = 80 cal/g</span>).</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Heat needed to melt all ice: <span class="note-formula">Q<sub>melt</sub> = 50 &times; 80 = 4000 cal</span>.</li>
            <li>Max heat available from cooling water to <span class="note-formula">0&deg;C</span>: <span class="note-formula">Q<sub>avail</sub> = 50 &times; 1 &times; 60 = 3000 cal</span>.</li>
            <li>Since <span class="note-formula">Q<sub>avail</sub> &lt; Q<sub>melt</sub></span>, only part of the ice melts: <span class="note-formula">m<sub>melted</sub> = 3000 / 80 = 37.5 g</span>.</li>
            <li>Final state: <strong>0&deg;C</strong> mixture with <span class="note-formula">12.5 g</span> ice and <span class="note-formula">87.5 g</span> water.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Series Composite Slab Conduction</span>
          <p><strong>Problem:</strong> Two slabs of equal thickness and area with conductivities <span class="note-formula">k<sub>1</sub> = 200</span> and <span class="note-formula">k<sub>2</sub> = 300 W/m&middot;K</span> are placed in series between <span class="note-formula">100&deg;C</span> and <span class="note-formula">0&deg;C</span>. Find the junction temperature <span class="note-formula">T</span> and equivalent conductivity.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Steady state heat current is equal: <span class="note-formula">k<sub>1</sub>(100 - T) = k<sub>2</sub>(T - 0) &rArr; 200(100 - T) = 300 T &rArr; 500T = 20000 &rArr; T = 40&deg;C</span>.</li>
            <li>Series equivalent: <span class="note-formula">k<sub>eq</sub> = 2k<sub>1</sub>k<sub>2</sub>/(k<sub>1</sub> + k<sub>2</sub>) = 2(200)(300)/500 = 240 W/m&middot;K</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Newton's Law of Cooling</span>
          <p><strong>Problem:</strong> A body cools from <span class="note-formula">60&deg;C</span> to <span class="note-formula">50&deg;C</span> in <span class="note-formula">10 min</span> in a room at <span class="note-formula">25&deg;C</span>. Find its temperature after the next <span class="note-formula">10 min</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Interval 1: <span class="note-formula">(60 - 50)/10 = K (55 - 25) &rArr; 1 = 30K &rArr; K = 1/30 min<sup>-1</sup></span>.</li>
            <li>Interval 2: <span class="note-formula">(50 - T)/10 = (1/30) [(50 + T)/2 - 25] &rArr; 3(50 - T) = T/2 &rArr; 150 = 3.5 T &rArr; T &approx; 42.86&deg;C</span>.</li>
          </ul>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Important Notes</span>
          <ul>
            <li>Always use <strong>absolute Kelvin temperature</strong> in Stefan's Law (<span class="note-formula">T<sup>4</sup></span>) and Wien's Law (<span class="note-formula">&lambda;<sub>m</sub> T</span>).</li>
            <li>Water exhibits anomalous expansion between <span class="note-formula">0&deg;C</span> and <span class="note-formula">4&deg;C</span>, reaching maximum density (<span class="note-formula">1000 kg/m<sup>3</sup></span>) at <span class="note-formula">4&deg;C</span>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Two stars A and B emit maximum radiation intensity at wavelengths 400 nm and 600 nm respectively. What is the ratio of their absolute surface temperatures T_A : T_B?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 : 3" },
            { id: "b", text: "3 : 2" },
            { id: "c", text: "4 : 9" },
            { id: "d", text: "9 : 4" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By Wien's displacement law, lambda_m * T = b => T_A / T_B = lambda_B / lambda_A = 600 / 400 = 3 / 2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A hole is drilled in a flat copper plate. When the plate is heated uniformly, the diameter of the hole:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Decreases" },
            { id: "b", text: "Remains unchanged" },
            { id: "c", text: "Increases at the same fractional rate as a solid copper disc of that diameter" },
            { id: "d", text: "Increases only if the plate is thin" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Uniform thermal expansion acts like a photographic enlargement: every linear dimension, including internal cavities and holes, expands by Delta D = D * alpha * Delta T.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements regarding thermal properties of matter are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Water has its maximum density at 4 deg C" },
            { id: "b", text: "Coefficient of volume expansion gamma equals 3 alpha for isotropic solids" },
            { id: "c", text: "At -40 deg, Celsius and Fahrenheit scales show the exact same reading" },
            { id: "d", text: "Steam at 100 deg C and water at 100 deg C have the same internal heat content per gram" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Water max density is at 4 deg C (a); gamma = 3 alpha (b); C = (5/9)(C - 32) => C = -40 (c). Steam holds extra latent heat of 540 cal/g (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In Stefan-Boltzmann Law, if the Kelvin temperature of a blackbody is doubled, the rate of radiant energy emission increases by a factor of 8.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Radiant power P is proportional to T^4, so doubling T increases power by 2^4 = 16 times.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "50 g of ice at 0 deg C is mixed with 50 g of water at 80 deg C in an insulated calorimeter (L_f = 80 cal/g, s_water = 1 cal/g.deg C). What is the final equilibrium temperature of the mixture?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0 deg C" },
            { id: "b", text: "20 deg C" },
            { id: "c", text: "40 deg C" },
            { id: "d", text: "10 deg C" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Heat required to melt 50 g ice at 0 deg C = 50 * 80 = 4000 cal. Heat released by 50 g water cooling from 80 to 0 deg C = 50 * 1 * 80 = 4000 cal. Thus all ice just melts, leaving 100 g of water at 0 deg C.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A body cools from 62 deg C to 54 deg C in 10 minutes in surroundings kept at 30 deg C. Using the average form of Newton's Law of Cooling, how long will it take to cool from 54 deg C to 46 deg C?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 minutes" },
            { id: "b", text: "14 minutes" },
            { id: "c", text: "8 minutes" },
            { id: "d", text: "20 minutes" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "In interval 1: (62 - 54)/10 = K * ((62 + 54)/2 - 30) => 0.8 = K * (58 - 30) = 28 K => K = 0.8/28. In interval 2: (54 - 46)/t = K * ((54 + 46)/2 - 30) => 8/t = (0.8/28) * 20 => t = 8 * 28 / 16 = 14 minutes.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): In cold countries, lakes freeze from the top surface downward rather than from the bottom upward. Reason (R): Water reaches its maximum density at 4 deg C and expands upon cooling from 4 deg C to 0 deg C, causing colder water to stay at the surface.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Due to anomalous expansion between 4 deg C and 0 deg C, 4 deg C dense water sinks to the lake bed while less dense 0–4 deg C water remains at the top and freezes into a surface ice sheet, insulating aquatic life below.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: When two identical rods of thermal conductivities k1 and k2 are joined in series, their equivalent thermal conductivity is (k1 + k2) / 2.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. For two equal-length rods in series, thermal resistances add up, giving equivalent conductivity k_eq = 2 k1 k2 / (k1 + k2) (harmonic mean), whereas (k1 + k2)/2 applies to parallel combination.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following statements about thermal expansion and heat transfer are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "For an isotropic solid, alpha : beta : gamma = 1 : 2 : 3." },
            { id: "b", text: "A bimetallic strip made of brass and invar bends toward the invar side when heated because brass has a larger alpha." },
            { id: "c", text: "At -40 deg, the Celsius and Fahrenheit thermometer readings are numerically equal." },
            { id: "d", text: "Thermal radiation requires a material medium to propagate through space." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are true (C/5 = (F-32)/9 gives -40 deg C = -40 deg F). (d) is false because radiation travels via electromagnetic waves even through vacuum.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Thermodynamics",
      description:
        "Part II, Ch. 11 — Zeroth and First Laws, work in isothermal/adiabatic/isobaric/isochoric processes, Mayer's relation Cp - Cv = R, Second Law, and Carnot engine.",
      htmlContent: `
        <h2>1. Learning Objectives & Macroscopic Energy</h2>
        <p>Thermodynamics relates macroscopic state variables (<span class="note-formula">P, V, T</span>), heat (<span class="note-formula">Q</span>), work (<span class="note-formula">W</span>), and internal energy (<span class="note-formula">U</span>). Unlike Chemistry's IUPAC convention, Physics defines <span class="note-formula">W</span> as <strong>work done BY the gas</strong>.</p>
        <ul>
          <li>Apply the Zeroth Law (thermal equilibrium) and First Law (<span class="note-formula">&Delta;Q = &Delta;U + &Delta;W</span>).</li>
          <li>Derive <span class="note-formula">C<sub>P</sub> - C<sub>V</sub> = R</span> and work expressions for all four standard processes.</li>
          <li>State Kelvin-Planck and Clausius statements of the Second Law and compute Carnot efficiency.</li>
        </ul>

        <h2>2. First Law & Ideal Gas Processes</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">First Law Sign Convention (Physics)</span>
          <p><span class="note-formula">dQ = dU + dW = n C<sub>V</sub> dT + P dV</span></p>
          <ul>
            <li><span class="note-formula">dQ &gt; 0</span>: heat absorbed by system; <span class="note-formula">dW &gt; 0</span>: work done BY system (expansion, <span class="note-formula">dV &gt; 0</span>).</li>
            <li><span class="note-formula">U</span> is a state function (depends only on <span class="note-formula">T</span> for an ideal gas); <span class="note-formula">Q</span> and <span class="note-formula">W</span> are path-dependent.</li>
            <li><strong>Mayer's Relation:</strong> For 1 mole at constant pressure, <span class="note-formula">C<sub>P</sub> dT = C<sub>V</sub> dT + P dV = (C<sub>V</sub> + R) dT &rArr; C<sub>P</sub> - C<sub>V</sub> = R</span>.</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Process</th>
              <th>Constant / Condition</th>
              <th>Work Done (<span class="note-formula">W</span>)</th>
              <th>First Law Outcome</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Isochoric</td>
              <td><span class="note-formula">V = const</span></td>
              <td><span class="note-formula">0</span></td>
              <td><span class="note-formula">&Delta;Q = &Delta;U = n C<sub>V</sub> &Delta;T</span></td>
            </tr>
            <tr>
              <td>Isobaric</td>
              <td><span class="note-formula">P = const</span></td>
              <td><span class="note-formula">P(V<sub>2</sub> - V<sub>1</sub>) = nR&Delta;T</span></td>
              <td><span class="note-formula">&Delta;Q = n C<sub>P</sub> &Delta;T</span></td>
            </tr>
            <tr>
              <td>Isothermal</td>
              <td><span class="note-formula">T = const</span> (<span class="note-formula">PV = const</span>)</td>
              <td><span class="note-formula">nRT ln(V<sub>2</sub>/V<sub>1</sub>)</span></td>
              <td><span class="note-formula">&Delta;U = 0 &rArr; &Delta;Q = W</span></td>
            </tr>
            <tr>
              <td>Adiabatic</td>
              <td><span class="note-formula">&Delta;Q = 0</span> (<span class="note-formula">PV<sup>&gamma;</sup> = const</span>)</td>
              <td><span class="note-formula">(P<sub>1</sub>V<sub>1</sub> - P<sub>2</sub>V<sub>2</sub>)/(&gamma;-1) = nR(T<sub>1</sub>-T<sub>2</sub>)/(&gamma;-1)</span></td>
              <td><span class="note-formula">W = -&Delta;U</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Second Law & Carnot Engine Efficiency</span>
          <p>A reversible Carnot engine operates between a hot reservoir at <span class="note-formula">T<sub>1</sub></span> (K) and cold sink at <span class="note-formula">T<sub>2</sub></span> (K):</p>
          <p><span class="note-formula">&eta; = W / Q<sub>1</sub> = 1 - (Q<sub>2</sub>/Q<sub>1</sub>) = 1 - (T<sub>2</sub>/T<sub>1</sub>)</span>. For a Carnot refrigerator, Coefficient of Performance <span class="note-formula">&beta; = Q<sub>2</sub>/W = T<sub>2</sub> / (T<sub>1</sub> - T<sub>2</sub>) = (1 - &eta;)/&eta;</span>.</p>
        </div>

        <h2>3. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Adiabatic Compression Temperature</span>
          <p><strong>Problem:</strong> A monatomic ideal gas (<span class="note-formula">&gamma; = 5/3</span>) initially at <span class="note-formula">300 K</span> is compressed adiabatically to <span class="note-formula">1/8</span> of its original volume. Find the final temperature.</p>
          <p><strong>Solution:</strong> Using <span class="note-formula">T<sub>1</sub> V<sub>1</sub><sup>&gamma;-1</sup> = T<sub>2</sub> V<sub>2</sub><sup>&gamma;-1</sup></span>: <span class="note-formula">T<sub>2</sub> = 300 &times; (8)<sup>(5/3 - 1)</sup> = 300 &times; 8<sup>2/3</sup> = 300 &times; 4 = 1200 K</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Isobaric Heat Partition</span>
          <p><strong>Problem:</strong> Heat <span class="note-formula">Q</span> is supplied to a diatomic gas (<span class="note-formula">&gamma; = 7/5</span>) expanding at constant pressure. What fraction of <span class="note-formula">Q</span> goes into work done by the gas?</p>
          <p><strong>Solution:</strong> <span class="note-formula">W / Q = (nR&Delta;T) / (nC<sub>P</sub>&Delta;T) = R / C<sub>P</sub> = (&gamma; - 1)/&gamma; = (7/5 - 1) / (7/5) = 2/7</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Carnot Engine Power</span>
          <p><strong>Problem:</strong> A Carnot engine operates between <span class="note-formula">227&deg;C</span> and <span class="note-formula">27&deg;C</span> and absorbs <span class="note-formula">1000 J</span> per cycle from the source. Find the work output and heat rejected per cycle.</p>
          <p><strong>Solution:</strong> Convert to Kelvin: <span class="note-formula">T<sub>1</sub> = 500 K, T<sub>2</sub> = 300 K</span>. <span class="note-formula">&eta; = 1 - 300/500 = 0.40</span>. Work <span class="note-formula">W = 0.40 &times; 1000 = 400 J</span>; Heat rejected <span class="note-formula">Q<sub>2</sub> = 1000 - 400 = 600 J</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Caution on Physics vs Chemistry Signs & Curves</span>
          <ul>
            <li>The slope of an adiabatic curve on a <span class="note-formula">P-V</span> diagram is <span class="note-formula">-&gamma; (P/V)</span>, which is <span class="note-formula">&gamma;</span> times steeper than an isothermal curve (<span class="note-formula">-P/V</span>).</li>
            <li>In a cyclic process, <span class="note-formula">&Delta;U<sub>cycle</sub> = 0</span>, so <span class="note-formula">W<sub>cycle</sub> = Q<sub>cycle</sub> = Area enclosed</span> (+ for clockwise, - for anticlockwise on P–V graph).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "An ideal gas undergoes a cyclic process ABCDA in the clockwise direction on a P-V diagram (P on vertical axis, V on horizontal axis). Which statements are true?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Net change in internal energy over the full cycle is zero" },
            { id: "b", text: "Net work done by the gas over the cycle is positive" },
            { id: "c", text: "Net heat absorbed by the gas equals the area enclosed by the loop" },
            { id: "d", text: "Work done in every individual segment must be positive" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "U is a state function so Delta U_cycle = 0 (a). Clockwise P-V loop gives positive net work W = area (b), and by First Law Q_net = W_net (c). Compression segments have negative work (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A diatomic ideal gas (gamma = 1.4) expands at constant pressure. The ratio Delta U : Delta Q is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 : 7" },
            { id: "b", text: "5 : 7" },
            { id: "c", text: "5 : 2" },
            { id: "d", text: "7 : 5" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Delta U / Delta Q = (n C_V Delta T) / (n C_P Delta T) = 1 / gamma = 1 / 1.4 = 5 / 7.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A Carnot engine has an efficiency of 25% when its sink is at 27 deg C. To raise the efficiency to 50% (keeping the sink temperature fixed), the source temperature must be raised to:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "327 deg C" },
            { id: "b", text: "400 K" },
            { id: "c", text: "600 K" },
            { id: "d", text: "Both (a) and (c) are identical temperatures" },
          ],
          correctAnswers: ["d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "T_sink = 300 K. For eta = 0.50 = 1 - 300/T_source => T_source = 600 K = 327 deg C. Both (a) and (c) represent the same temperature!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: On a P-V diagram passing through the same point (P, V), an adiabatic curve is steeper than an isothermal curve.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Adiabatic slope is -gamma(P/V) and isothermal slope is -(P/V); since gamma > 1, the adiabatic is steeper.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a thermodynamic process, 400 J of heat is supplied to a gas while the gas performs 150 J of external work. What is the change in internal energy Delta U of the gas?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "+250 J" },
            { id: "b", text: "+550 J" },
            { id: "c", text: "-250 J" },
            { id: "d", text: "+150 J" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By the First Law of Thermodynamics, Delta Q = Delta U + Delta W => Delta U = Delta Q - Delta W = 400 J - 150 J = +250 J.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "1 mole of a monoatomic ideal gas (gamma = 5/3) initially at 300 K undergoes an adiabatic expansion until its temperature drops to 200 K. How much work is done by the gas (in terms of R)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "150 R" },
            { id: "b", text: "100 R" },
            { id: "c", text: "250 R" },
            { id: "d", text: "300 R" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Adiabatic work W = n R (T1 - T2) / (gamma - 1) = 1 * R * (300 - 200) / (5/3 - 1) = 100 R / (2/3) = 150 R.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): The molar specific heat capacity of an ideal gas in an isothermal process is infinite. Reason (R): During an isothermal change, heat can enter or leave the system while Delta T = 0, so C = Delta Q / (n Delta T) diverges.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Both A and R are true: since Delta T = 0 while Delta Q != 0, C_isothermal = infinity (whereas C_adiabatic = 0 since Delta Q = 0 while Delta T != 0).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Internal energy (U) of a system is a state function, whereas heat (Q) and work (W) are path functions.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Internal energy depends solely on the thermodynamic state (P, V, T), while Q and W depend on the path taken between states.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements regarding the Second Law of Thermodynamics and Carnot engines are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "No real heat engine operating between two temperatures T1 and T2 can exceed Carnot efficiency 1 - T2/T1." },
            { id: "b", text: "All reversible engines operating between the same two reservoirs have identical efficiency regardless of the working substance." },
            { id: "c", text: "For an ideal gas undergoing free expansion into vacuum, Delta T = 0, Delta U = 0, and W = 0." },
            { id: "d", text: "A Carnot engine can achieve 100% efficiency if the source temperature is kept at 1000 K and the sink at 273 K." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a) and (b) express Carnot's Theorem, and (c) describes adiabatic free expansion (Q = 0, W = 0 => Delta U = 0 => Delta T = 0). (d) is false because 100% efficiency requires T2 = 0 K (unattainable).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Kinetic Theory",
      description:
        "Part II, Ch. 12 — Ideal gas assumptions, kinetic pressure formula P = (1/3)rho v_rms^2, equipartition of energy, specific heats (monatomic/diatomic/polyatomic), and mean free path.",
      htmlContent: `
        <h2>1. Learning Objectives & Microscopic Bridge</h2>
        <p>Kinetic Theory of Gases (KTG) explains macroscopic pressure and temperature from the Newtonian collisions of trillions of gas molecules.</p>
        <ul>
          <li>Derive the kinetic pressure relation <span class="note-formula">P = (1/3) &rho; v<sub>rms</sub><sup>2</sup></span>.</li>
          <li>Compare <span class="note-formula">v<sub>rms</sub>, v<sub>avg</sub></span>, and <span class="note-formula">v<sub>mp</sub></span> speeds.</li>
          <li>Apply the Law of Equipartition of Energy to predict <span class="note-formula">C<sub>V</sub>, C<sub>P</sub></span>, and <span class="note-formula">&gamma;</span> for monatomic, diatomic, and polyatomic gases.</li>
          <li>Compute the mean free path <span class="note-formula">&lambda;</span> of gas molecules.</li>
        </ul>

        <h2>2. Kinetic Pressure & Molecular Speeds</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Pressure, Temperature & Speed Formulas</span>
          <ul>
            <li><strong>Pressure:</strong> <span class="note-formula">P = (1/3) (mN/V) v<sub>rms</sub><sup>2</sup> = (1/3) &rho; v<sub>rms</sub><sup>2</sup></span>.</li>
            <li><strong>Translational KE:</strong> Per mole = <span class="note-formula">(3/2)RT</span>; per molecule = <span class="note-formula">(3/2)k<sub>B</sub>T</span> (depends ONLY on <span class="note-formula">T</span>!).</li>
            <li><strong>Root-Mean-Square Speed:</strong> <span class="note-formula">v<sub>rms</sub> = &radic;(3RT/M) = &radic;(3k<sub>B</sub>T/m) = &radic;(3P/&rho;)</span>.</li>
            <li><strong>Average Speed:</strong> <span class="note-formula">v<sub>avg</sub> = &radic;(8RT/&pi;M) &approx; 0.921 v<sub>rms</sub></span>.</li>
            <li><strong>Most Probable Speed:</strong> <span class="note-formula">v<sub>mp</sub> = &radic;(2RT/M) &approx; 0.816 v<sub>rms</sub></span>. Order: <span class="note-formula">v<sub>rms</sub> &gt; v<sub>avg</sub> &gt; v<sub>mp</sub></span>.</li>
          </ul>
        </div>

        <h2>3. Equipartition of Energy & Degrees of Freedom</h2>
        <p>Each quadratic degree of freedom contributes <span class="note-formula">&frac12; k<sub>B</sub>T</span> per molecule (or <span class="note-formula">&frac12; RT</span> per mole) to internal energy. Thus for <span class="note-formula">f</span> degrees of freedom: <span class="note-formula">C<sub>V</sub> = (f/2)R</span>, <span class="note-formula">C<sub>P</sub> = (f/2 + 1)R</span>, <span class="note-formula">&gamma; = 1 + 2/f</span>.</p>
        <table>
          <thead>
            <tr>
              <th>Gas Atomicity</th>
              <th>f (moderate T)</th>
              <th><span class="note-formula">C<sub>V</sub></span></th>
              <th><span class="note-formula">C<sub>P</sub></span></th>
              <th><span class="note-formula">&gamma; = C<sub>P</sub>/C<sub>V</sub></span></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monatomic (He, Ar, Ne)</td>
              <td>3 (trans)</td>
              <td><span class="note-formula">(3/2) R</span></td>
              <td><span class="note-formula">(5/2) R</span></td>
              <td><span class="note-formula">5/3 = 1.67</span></td>
            </tr>
            <tr>
              <td>Diatomic rigid (N<sub>2</sub>, O<sub>2</sub>, H<sub>2</sub>)</td>
              <td>5 (3 trans + 2 rot)</td>
              <td><span class="note-formula">(5/2) R</span></td>
              <td><span class="note-formula">(7/2) R</span></td>
              <td><span class="note-formula">7/5 = 1.40</span></td>
            </tr>
            <tr>
              <td>Diatomic with vibration (high T)</td>
              <td>7 (5 + 2 vib)</td>
              <td><span class="note-formula">(7/2) R</span></td>
              <td><span class="note-formula">(9/2) R</span></td>
              <td><span class="note-formula">9/7 = 1.29</span></td>
            </tr>
            <tr>
              <td>Non-linear Polyatomic (H<sub>2</sub>O, CH<sub>4</sub>)</td>
              <td>6 (3 trans + 3 rot)</td>
              <td><span class="note-formula">3 R</span></td>
              <td><span class="note-formula">4 R</span></td>
              <td><span class="note-formula">4/3 = 1.33</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Mean Free Path</span>
          <p>The average distance travelled by a molecule between two successive collisions is: <span class="note-formula">&lambda; = 1 / (&radic;2 &pi; d<sup>2</sup> n) = (k<sub>B</sub>T) / (&radic;2 &pi; d<sup>2</sup> P)</span>, where <span class="note-formula">d</span> is molecular diameter and <span class="note-formula">n = N/V</span> is number density.</p>
        </div>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Mixture of Gases</span>
          <p><strong>Problem:</strong> 1 mole of Helium (<span class="note-formula">C<sub>V1</sub> = 3R/2</span>) is mixed with 2 moles of Oxygen (<span class="note-formula">C<sub>V2</sub> = 5R/2</span>). Find the effective <span class="note-formula">&gamma;<sub>mix</sub></span> of the mixture.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">C<sub>V,mix</sub> = (n<sub>1</sub>C<sub>V1</sub> + n<sub>2</sub>C<sub>V2</sub>) / (n<sub>1</sub> + n<sub>2</sub>) = [1(1.5R) + 2(2.5R)] / 3 = (6.5/3) R = (13/6) R</span>.</li>
            <li><span class="note-formula">C<sub>P,mix</sub> = C<sub>V,mix</sub> + R = (19/6) R &rArr; &gamma;<sub>mix</sub> = 19 / 13 &approx; 1.46</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Equal RMS Speeds</span>
          <p><strong>Problem:</strong> At what temperature will the rms speed of Hydrogen (<span class="note-formula">M = 2 g/mol</span>) equal that of Oxygen (<span class="note-formula">M = 32 g/mol</span>) at <span class="note-formula">47&deg;C</span>?</p>
          <p><strong>Solution:</strong> <span class="note-formula">v<sub>rms</sub> &prop; &radic;(T/M) &rArr; T<sub>H2</sub> / 2 = (273 + 47) / 32 = 320 / 32 = 10 &rArr; T<sub>H2</sub> = 20 K</span> (<span class="note-formula">-253&deg;C</span>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Mean Free Path Scaling</span>
          <p><strong>Problem:</strong> If gas pressure in a closed tank doubles while temperature doubles, how does the mean free path change?</p>
          <p><strong>Solution:</strong> Since <span class="note-formula">&lambda; = k<sub>B</sub>T / (&radic;2 &pi; d<sup>2</sup> P)</span>, doubling both <span class="note-formula">T</span> and <span class="note-formula">P</span> keeps <span class="note-formula">n = P/(k<sub>B</sub>T)</span> constant, so <strong>&lambda; remains unchanged</strong>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Yield Reminders</span>
          <ul>
            <li>At the same temperature <span class="note-formula">T</span>, ALL ideal gases (whether light H<sub>2</sub> or heavy CO<sub>2</sub>) have the exact same average translational kinetic energy per molecule (<span class="note-formula">3/2 k<sub>B</sub>T</span>), though lighter molecules move faster!</li>
            <li>Each vibrational mode contributes <strong>two</strong> degrees of freedom (1 kinetic + 1 potential = <span class="note-formula">k<sub>B</sub>T</span>).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "At room temperature (300 K), compare the average translational kinetic energy per molecule of Nitrogen (N2, M=28) and Helium (He, M=4) gases:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Helium has 7 times more energy" },
            { id: "b", text: "Nitrogen has 7 times more energy" },
            { id: "c", text: "Both have the exact same average translational kinetic energy" },
            { id: "d", text: "Nitrogen has 5/3 times more energy" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Average translational kinetic energy per molecule is (3/2) k_B T, which depends solely on absolute temperature T and is independent of molar mass or atomicity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If the absolute temperature of an ideal gas is increased from 300 K to 1200 K, its rms speed increases by a factor of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4" },
            { id: "b", text: "2" },
            { id: "c", text: "16" },
            { id: "d", text: "sqrt(2)" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "v_rms = sqrt(3RT/M), so v_rms is proportional to sqrt(T). When T quadruples (300 -> 1200 K), v_rms doubles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following correctly represent properties of an ideal rigid diatomic gas at 300 K?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Degrees of freedom f = 5" },
            { id: "b", text: "Molar specific heat at constant volume C_V = (5/2) R" },
            { id: "c", text: "Adiabatic exponent gamma = 1.4" },
            { id: "d", text: "Molar specific heat at constant pressure C_P = (5/2) R" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Rigid diatomic molecules have 3 translational + 2 rotational = 5 degrees of freedom (a), giving C_V = (5/2)R (b), C_P = (7/2)R (so d is false), and gamma = 7/5 = 1.4 (c).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: For any gas obeying the Maxwell-Boltzmann speed distribution, the root-mean-square speed is greater than both the average speed and the most probable speed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. In units of sqrt(RT/M), v_rms = sqrt(3) ~ 1.732, v_avg = sqrt(8/pi) ~ 1.596, and v_mp = sqrt(2) ~ 1.414.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "At what temperature will the rms speed of oxygen (O2, M = 32 g/mol) molecules equal the rms speed of hydrogen (H2, M = 2 g/mol) molecules at 27 deg C?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4800 K" },
            { id: "b", text: "2400 K" },
            { id: "c", text: "1200 K" },
            { id: "d", text: "432 K" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "v_rms = sqrt(3RT/M). Equal rms speeds require T_O2 / M_O2 = T_H2 / M_H2. Here T_H2 = 27 + 273 = 300 K, so T_O2 = 300 * (32 / 2) = 4800 K.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A gas mixture consists of 2 moles of Helium (monoatomic, f = 3) and 1 mole of Nitrogen (rigid diatomic, f = 5) at 300 K. What is the effective molar specific heat capacity C_v of the mixture?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(11 / 6) R" },
            { id: "b", text: "(7 / 4) R" },
            { id: "c", text: "2 R" },
            { id: "d", text: "(5 / 3) R" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "C_v1 = (3/2) R, C_v2 = (5/2) R. Mixture C_v = (n1 C_v1 + n2 C_v2) / (n1 + n2) = (2 * 1.5 R + 1 * 2.5 R) / (2 + 1) = 5.5 R / 3 = (11/6) R.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): According to the Law of Equipartition of Energy, a polyatomic gas molecule at high temperature has more degrees of freedom than at low temperature. Reason (R): Vibrational modes become thermally active at elevated temperatures, adding 2 degrees of freedom (kinetic + potential) per vibrational mode.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Both statements are true: at room temperature vibrational modes are frozen, whereas at high temperature each vibrational mode contributes 2*(1/2)k_B T = k_B T.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The mean free path (lambda) of gas molecules is inversely proportional to the number density (n) and directly proportional to the square of molecular diameter (d^2).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Mean free path lambda = 1 / (sqrt(2) * pi * n * d^2), so it is inversely proportional to BOTH n and d^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following are valid assumptions of the Kinetic Theory of an Ideal Gas?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The volume occupied by the gas molecules themselves is negligible compared to the container volume." },
            { id: "b", text: "Intermolecular attractive and repulsive forces are negligible except during brief elastic collisions." },
            { id: "c", text: "Collisions between molecules and with container walls are perfectly elastic." },
            { id: "d", text: "All molecules in a gas sample move with the exact same speed at a given temperature." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are core postulates of KTG. (d) is false because molecular speeds follow the broad Maxwell-Boltzmann distribution.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Oscillations",
      description:
        "Part II, Ch. 13 — Simple Harmonic Motion (SHM) equation, velocity/acceleration phase relations, kinetic and potential energy, spring combinations, and simple pendulum.",
      htmlContent: `
        <h2>1. Learning Objectives & Simple Harmonic Motion</h2>
        <p>Periodic oscillations appear everywhere from pendulums and vibrating atoms to alternating electric circuits. Simple Harmonic Motion (SHM) is the cleanest archetype where restoring force is linearly proportional to displacement.</p>
        <ul>
          <li>Write and solve the differential equation of SHM: <span class="note-formula">d<sup>2</sup>x/dt<sup>2</sup> + &omega;<sup>2</sup>x = 0</span>.</li>
          <li>Calculate displacement, velocity, acceleration, and phase at any instant.</li>
          <li>Analyse energy exchange between kinetic and potential energy in SHM.</li>
          <li>Find time periods for series/parallel springs and simple pendulums.</li>
        </ul>

        <h2>2. Kinematics & Energy of SHM</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core SHM Equations</span>
          <ul>
            <li><strong>Displacement:</strong> <span class="note-formula">x(t) = A sin(&omega;t + &phi;)</span> (amplitude <span class="note-formula">A</span>, angular frequency <span class="note-formula">&omega; = 2&pi;/T</span>).</li>
            <li><strong>Velocity:</strong> <span class="note-formula">v = A&omega; cos(&omega;t + &phi;) = &plusmn;&omega;&radic;(A<sup>2</sup> - x<sup>2</sup>)</span> (max <span class="note-formula">A&omega;</span> at mean position <span class="note-formula">x = 0</span>).</li>
            <li><strong>Acceleration:</strong> <span class="note-formula">a = -&omega;<sup>2</sup> x</span> (max <span class="note-formula">&omega;<sup>2</sup>A</span> at extremes <span class="note-formula">x = &plusmn;A</span>; leads <span class="note-formula">x</span> by <span class="note-formula">&pi;</span> rad).</li>
            <li><strong>Energies:</strong> <span class="note-formula">K = &frac12;m&omega;<sup>2</sup>(A<sup>2</sup> - x<sup>2</sup>)</span>; <span class="note-formula">U = &frac12;m&omega;<sup>2</sup>x<sup>2</sup></span>; Total <span class="note-formula">E = &frac12;m&omega;<sup>2</sup>A<sup>2</sup> = &frac12;kA<sup>2</sup></span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Derivation: Time Period of Simple Pendulum</span>
          <p>For small angular displacement <span class="note-formula">&theta;</span> (<span class="note-formula">sin &theta; &approx; &theta;</span>), restoring torque about pivot: <span class="note-formula">&tau; = -mgL sin &theta; &approx; -mgL &theta;</span>.</p>
          <p>Since <span class="note-formula">I = mL<sup>2</sup></span>, <span class="note-formula">&alpha; = &tau;/I = -(g/L)&theta; = -&omega;<sup>2</sup>&theta; &rArr; &omega; = &radic;(g/L)</span> &rArr; <span class="note-formula">T = 2&pi; &radic;(L/g)</span>.</p>
          <p>(In an accelerating lift or electric field, replace <span class="note-formula">g</span> by effective acceleration <span class="note-formula">g<sub>eff</sub> = |g - a<sub>frame</sub>|</span>.)</p>
        </div>

        <h2>3. Standard Oscillating Systems</h2>
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Time Period (<span class="note-formula">T</span>)</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Single Spring-Mass</td>
              <td><span class="note-formula">2&pi; &radic;(m/k)</span></td>
              <td>Independent of <span class="note-formula">g</span> and orientation (horizontal/vertical)</td>
            </tr>
            <tr>
              <td>Parallel Springs (<span class="note-formula">k<sub>1</sub>, k<sub>2</sub></span>)</td>
              <td><span class="note-formula">k<sub>eq</sub> = k<sub>1</sub> + k<sub>2</sub></span></td>
              <td>Same displacement, forces add</td>
            </tr>
            <tr>
              <td>Series Springs (<span class="note-formula">k<sub>1</sub>, k<sub>2</sub></span>)</td>
              <td><span class="note-formula">1/k<sub>eq</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub></span></td>
              <td>Same tension, extensions add; cutting spring in <span class="note-formula">n</span> parts gives <span class="note-formula">k' = nk</span></td>
            </tr>
            <tr>
              <td>Simple Pendulum (short L)</td>
              <td><span class="note-formula">2&pi; &radic;(L/g)</span></td>
              <td>For very long pendulum (<span class="note-formula">L &sim; R</span>): <span class="note-formula">T = 2&pi;&radic;[1 / (g(1/L + 1/R))]</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Where K = U in SHM</span>
          <p><strong>Problem:</strong> At what displacement <span class="note-formula">x</span> (in terms of amplitude <span class="note-formula">A</span>) is the kinetic energy of a particle in SHM equal to its potential energy?</p>
          <p><strong>Solution:</strong> Set <span class="note-formula">K = U &rArr; &frac12;k(A<sup>2</sup> - x<sup>2</sup>) = &frac12;kx<sup>2</sup> &rArr; A<sup>2</sup> = 2x<sup>2</sup> &rArr; x = &plusmn; A/&radic;2</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Time from Mean Position to A/2</span>
          <p><strong>Problem:</strong> A particle performs SHM of period <span class="note-formula">T = 12 s</span> starting from the mean position <span class="note-formula">x = 0</span>. Find the minimum time taken to reach <span class="note-formula">x = A/2</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">x = A sin(&omega;t) &rArr; A/2 = A sin(2&pi;t/T) &rArr; sin(2&pi;t/12) = 1/2 &rArr; 2&pi;t/12 = &pi;/6 &rArr; t = 1 s</span> (<span class="note-formula">T/12</span>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Pendulum in Accelerating Elevator</span>
          <p><strong>Problem:</strong> A second's pendulum (<span class="note-formula">T = 2 s</span> at rest) is placed in an elevator accelerating upward at <span class="note-formula">g/3</span>. Find its new time period.</p>
          <p><strong>Solution:</strong> <span class="note-formula">g<sub>eff</sub> = g + g/3 = 4g/3</span>. Since <span class="note-formula">T &prop; 1/&radic;g<sub>eff</sub></span>, <span class="note-formula">T' = 2 &radic;(3/4) = &radic;3 &approx; 1.732 s</span>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out!</span>
          <ul>
            <li>The frequency of oscillation of <strong>Kinetic Energy and Potential Energy is <span class="note-formula">2f</span></strong> (twice the SHM frequency <span class="note-formula">f</span>!), because <span class="note-formula">sin<sup>2</sup>(&omega;t) = (1 - cos 2&omega;t)/2</span>.</li>
            <li>Velocity in SHM is NOT uniform—a particle spends much longer near the extremes (<span class="note-formula">A/2</span> to <span class="note-formula">A</span> takes <span class="note-formula">T/6</span>, while <span class="note-formula">0</span> to <span class="note-formula">A/2</span> takes only <span class="note-formula">T/12</span>).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If a simple harmonic oscillator has frequency f, what is the frequency with which its kinetic energy oscillates?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "f/2" },
            { id: "b", text: "f" },
            { id: "c", text: "2f" },
            { id: "d", text: "4f" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "K = (1/2)m omega^2 A^2 cos^2(omega t) = (1/4)m omega^2 A^2 (1 + cos 2 omega t). Angular frequency is 2 omega, so frequency is 2f.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A spring of force constant k is cut into two equal halves, and both halves are attached in parallel to support a mass m. The effective force constant of this parallel arrangement is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "k/2" },
            { id: "b", text: "k" },
            { id: "c", text: "2k" },
            { id: "d", text: "4k" },
          ],
          correctAnswers: ["d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Cutting a spring in half doubles its stiffness: each half has k' = 2k. Connecting both in parallel adds their constants: k_eq = 2k + 2k = 4k.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are true for a particle executing SHM of amplitude A and angular frequency omega?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Speed is maximum at the mean position and equals omega A" },
            { id: "b", text: "Acceleration magnitude is maximum at the extreme positions and equals omega^2 A" },
            { id: "c", text: "Velocity leads displacement by pi/2 radians" },
            { id: "d", text: "Total mechanical energy depends on the instantaneous position x" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "v_max = omega A at x=0 (a), a_max = omega^2 A at x=+-A (b), cos(wt) = sin(wt + pi/2) so v leads x by pi/2 (c). Total energy (1/2)kA^2 is constant and independent of x (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The time period of a spring-mass oscillator on the Moon is 6 times larger than on Earth.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. T = 2 pi sqrt(m/k) is completely independent of g, so a spring-mass system has the exact same period on the Moon as on Earth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A particle executes SHM with amplitude A = 10 cm and time period T = 4 s. At what displacement x from the mean position is its kinetic energy equal to three times its potential energy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5 cm" },
            { id: "b", text: "5 sqrt(2) cm" },
            { id: "c", text: "5 sqrt(3) cm" },
            { id: "d", text: "2.5 cm" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Total energy E = K + U = 3U + U = 4U. Thus (1/2) k A^2 = 4 * (1/2) k x^2 => x^2 = A^2 / 4 => x = A / 2 = 10 / 2 = 5 cm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A simple pendulum has a time period T on Earth. If it is taken inside a lift accelerating upward at g/3, what will its new time period be?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(sqrt(3) / 2) T" },
            { id: "b", text: "(2 / sqrt(3)) T" },
            { id: "c", text: "(3 / 4) T" },
            { id: "d", text: "sqrt(2) T" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Effective gravity inside upward-accelerating lift is g_eff = g + g/3 = (4/3)g. Since T proportional to 1/sqrt(g_eff), T_new = T * sqrt(g / (4g/3)) = (sqrt(3)/2) T.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): In Simple Harmonic Motion, the phase difference between displacement x(t) and acceleration a(t) is pi radians (180 deg). Reason (R): Acceleration in SHM is given by a = -omega^2 x, so it is always directed opposite to displacement.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Since x = A sin(omega t) and a = -omega^2 A sin(omega t) = omega^2 A sin(omega t + pi), the phase difference between x and a is pi radians.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Every periodic motion is necessarily a Simple Harmonic Motion.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Every SHM is periodic, but periodic motions like uniform circular motion or a bouncing elastic ball do not satisfy a = -omega^2 x and hence are not SHM.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following expressions represent Simple Harmonic Motion?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "x(t) = 3 sin(omega t) + 4 cos(omega t)" },
            { id: "b", text: "x(t) = A cos^2(omega t)" },
            { id: "c", text: "x(t) = 5 sin(2t + pi/6)" },
            { id: "d", text: "x(t) = sin(omega t) + sin(2 omega t)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a) combines to 5 sin(omega t + phi), which is SHM. (b) equals (A/2) + (A/2)cos(2 omega t), which is SHM of angular frequency 2 omega about x = A/2. (c) is a standard SHM. (d) is periodic (with period 2 pi/omega) but not a single-frequency SHM.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Waves",
      description:
        "Part II, Ch. 14 — Progressive wave equations, transverse waves on strings, Newton-Laplace sound speed formula, superposition, standing waves in strings & organ pipes, and beats.",
      htmlContent: `
        <h2>1. Learning Objectives & Wave Mechanics</h2>
        <p>Waves transport energy and momentum without net transport of medium particles. This concluding chapter covers travelling sinusoidal waves, sound speed, standing wave harmonics, and beats.</p>
        <ul>
          <li>Interpret progressive wave equations <span class="note-formula">y(x, t) = A sin(&omega;t &mp; kx + &phi;)</span>.</li>
          <li>Calculate wave speeds on stretched strings and sound speeds via the Newton-Laplace formula.</li>
          <li>Determine fundamental frequencies and overtones of stretched strings, open pipes, and closed pipes.</li>
          <li>Compute beat frequency when two close frequencies interfere.</li>
        </ul>

        <h2>2. Progressive Waves & Speed Formulas</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Travelling Wave Parameters</span>
          <p><span class="note-formula">y(x, t) = A sin(kx - &omega;t + &phi;)</span> (+x direction) or <span class="note-formula">A sin(kx + &omega;t + &phi;)</span> (-x direction).</p>
          <ul>
            <li>Wave number <span class="note-formula">k = 2&pi;/&lambda;</span>; Angular frequency <span class="note-formula">&omega; = 2&pi;f = 2&pi;/T</span>.</li>
            <li>Wave speed <span class="note-formula">v = f&lambda; = &omega;/k</span>; Max particle speed <span class="note-formula">v<sub>p,max</sub> = &omega;A</span>.</li>
            <li><strong>Phase Difference vs Path Difference:</strong> <span class="note-formula">&Delta;&phi; = (2&pi;/&lambda;) &Delta;x</span>.</li>
            <li><strong>Transverse Wave on String:</strong> <span class="note-formula">v = &radic;(T / &mu;)</span> (<span class="note-formula">T</span> = tension, <span class="note-formula">&mu;</span> = linear mass density <span class="note-formula">m/L</span>).</li>
            <li><strong>Sound in Gas (Laplace Adiabatic Correction):</strong> <span class="note-formula">v = &radic;(&gamma;P / &rho;) = &radic;(&gamma;RT / M)</span> (independent of pressure at constant T!).</li>
          </ul>
        </div>

        <h2>3. Standing Waves, Organ Pipes & Beats</h2>
        <table>
          <thead>
            <tr>
              <th>System (Length L)</th>
              <th>Allowed Harmonics</th>
              <th>Fundamental (<span class="note-formula">f<sub>1</sub></span>) & Series</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Stretched String (both ends fixed)</td>
              <td>All harmonics (1, 2, 3...)</td>
              <td><span class="note-formula">f<sub>n</sub> = (n / 2L)&radic;(T/&mu;)</span></td>
            </tr>
            <tr>
              <td>Open Organ Pipe (both ends open)</td>
              <td>All harmonics (1, 2, 3...)</td>
              <td><span class="note-formula">f<sub>n</sub> = n v / (2L)</span></td>
            </tr>
            <tr>
              <td>Closed Organ Pipe (one end closed)</td>
              <td>ONLY Odd harmonics (1, 3, 5...)</td>
              <td><span class="note-formula">f<sub>n</sub> = (2n - 1) v / (4L)</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Standing Waves & Beats</span>
          <ul>
            <li>Superposition of <span class="note-formula">A sin(kx - &omega;t) + A sin(kx + &omega;t)</span> gives standing wave <span class="note-formula">y = [2A sin(kx)] cos(&omega;t)</span>.</li>
            <li>Distance between adjacent Nodes (or Antinodes) = <span class="note-formula">&lambda;/2</span>; Node to nearest Antinode = <span class="note-formula">&lambda;/4</span>.</li>
            <li><strong>Beats:</strong> Superposition of <span class="note-formula">f<sub>1</sub></span> and <span class="note-formula">f<sub>2</sub></span> produces beat frequency <span class="note-formula">f<sub>beat</sub> = |f<sub>1</sub> - f<sub>2</sub>|</span>.</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Reading a Wave Equation</span>
          <p><strong>Problem:</strong> A transverse wave on a string is given by <span class="note-formula">y(x, t) = 0.04 sin(20&pi;t - 0.5&pi;x)</span> (SI units). Find (i) wave speed and direction, (ii) wavelength, and (iii) maximum particle speed.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">&omega; = 20&pi; rad/s</span>, <span class="note-formula">k = 0.5&pi; rad/m</span>. Opposite signs of <span class="note-formula">t</span> and <span class="note-formula">x</span> &rArr; travels along <strong>+x direction</strong>.</li>
            <li>Wave speed <span class="note-formula">v = &omega;/k = 20&pi; / 0.5&pi; = 40 m/s</span>.</li>
            <li>Wavelength <span class="note-formula">&lambda; = 2&pi;/k = 2&pi; / 0.5&pi; = 4 m</span>.</li>
            <li>Max particle speed <span class="note-formula">v<sub>p,max</sub> = &omega;A = 20&pi; &times; 0.04 = 0.8&pi; &approx; 2.51 m/s</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Beats & Waxing/Filing Tuning Forks</span>
          <p><strong>Problem:</strong> Tuning fork A (<span class="note-formula">256 Hz</span>) produces 4 beats/s with fork B. When a little wax is put on B, the beat frequency becomes 2 beats/s. Find the original frequency of B.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Initially, <span class="note-formula">f<sub>B</sub> = 256 &plusmn; 4</span> &rArr; <span class="note-formula">260 Hz</span> or <span class="note-formula">252 Hz</span>.</li>
            <li>Adding wax increases inertia and <strong>lowers</strong> <span class="note-formula">f<sub>B</sub></span>. Since beat frequency dropped from 4 to 2 (moved closer to 256), <span class="note-formula">f<sub>B</sub></span> must have been above 256 &rArr; <strong>260 Hz</strong>!</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Open vs Closed Organ Pipe</span>
          <p><strong>Problem:</strong> The fundamental frequency of a closed organ pipe is <span class="note-formula">150 Hz</span>. If the closed end is opened, what is the new fundamental frequency and first overtone?</p>
          <p><strong>Solution:</strong> Closed pipe <span class="note-formula">f<sub>1,closed</sub> = v/(4L) = 150 Hz</span>. Opening it gives <span class="note-formula">f<sub>1,open</sub> = v/(2L) = 2 &times; 150 = 300 Hz</span>; first overtone (2nd harmonic) = <span class="note-formula">2 &times; 300 = 600 Hz</span>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Yield Wave Facts</span>
          <ul>
            <li><strong>Pressure effect on sound speed:</strong> Changing pressure at constant temperature changes density proportionately (<span class="note-formula">P/&rho; = RT/M</span>), so sound speed in an ideal gas is <strong>independent of pressure</strong>!</li>
            <li><strong>String vs Particle velocity:</strong> <span class="note-formula">v<sub>wave</sub> = &omega;/k</span> is constant along a uniform string, whereas <span class="note-formula">v<sub>particle</sub> = &part;y/&part;t</span> oscillates with time.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A progressive wave is represented by y = 0.02 sin(100 pi t + 2 pi x) in SI units. What is the speed and direction of propagation of this wave?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "50 m/s along +x axis" },
            { id: "b", text: "50 m/s along -x axis" },
            { id: "c", text: "200 m/s along -x axis" },
            { id: "d", text: "25 m/s along +x axis" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "omega = 100 pi, k = 2 pi => v = omega/k = 50 m/s. Because the t and x terms have the same (+) sign, the wave propagates along the negative x direction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A closed organ pipe and an open organ pipe of the same length L are sounded in air. Which statements are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The open pipe's fundamental frequency is twice that of the closed pipe" },
            { id: "b", text: "The closed pipe produces only odd harmonics" },
            { id: "c", text: "The second overtone of the closed pipe is its 5th harmonic" },
            { id: "d", text: "Both pipes produce all integer harmonics" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "f_open = v/(2L) = 2 * v/(4L) = 2 * f_closed (a). Closed pipes only support odd harmonics (1, 3, 5...) (b), so 1st overtone = 3rd harmonic and 2nd overtone = 5th harmonic (c). Open pipes produce all harmonics (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "At constant temperature, if the atmospheric pressure doubles, the speed of sound in dry air:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Doubles" },
            { id: "b", text: "Increases by sqrt(2)" },
            { id: "c", text: "Halves" },
            { id: "d", text: "Remains unchanged" },
          ],
          correctAnswers: ["d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By Laplace's formula v = sqrt(gamma P / rho) = sqrt(gamma R T / M). At constant temperature T, P/rho stays constant, so speed of sound is independent of pressure.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In a standing wave, the distance between two consecutive nodes is equal to one full wavelength (lambda).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Adjacent nodes are separated by lambda/2 (half a wavelength).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A stretched steel wire of length 1.5 m and mass 30 g is kept under a tension of 180 N. What is the speed of transverse waves along this wire?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "94.9 m/s" },
            { id: "b", text: "60 m/s" },
            { id: "c", text: "30 m/s" },
            { id: "d", text: "120 m/s" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Linear mass density mu = m / L = 0.030 kg / 1.5 m = 0.02 kg/m. Speed v = sqrt(T / mu) = sqrt(180 / 0.02) = sqrt(9000) = 30 sqrt(10) ~ 94.9 m/s.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Two tuning forks A and B produce 4 beats/s when sounded together. Fork A has frequency 256 Hz. When a small piece of wax is attached to fork B, the beat frequency decreases to 2 beats/s. What was the original frequency of fork B?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "260 Hz" },
            { id: "b", text: "252 Hz" },
            { id: "c", text: "258 Hz" },
            { id: "d", text: "254 Hz" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Initially f_B = 256 +/- 4 = 260 Hz or 252 Hz. Loading B with wax decreases f_B. Since beat frequency decreases (4 -> 2), f_B must have been above 256 Hz so it moved closer to 256 Hz; thus f_B = 260 Hz.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): Laplace corrected Newton's formula for the speed of sound in air by assuming sound propagation is an adiabatic process rather than isothermal. Reason (R): Air is a poor conductor of heat and pressure variations occur so rapidly that negligible heat is exchanged between compressions and rarefactions.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Laplace replaced isothermal bulk modulus P with adiabatic bulk modulus gamma P, yielding v = sqrt(gamma P / rho) = 331 m/s at STP, matching experiment.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Longitudinal mechanical waves can propagate through solids, liquids, and gases, whereas transverse mechanical waves cannot propagate through the interior of gases or non-viscous liquids.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Transverse mechanical waves require shear elasticity (rigidity), which fluids lack inside their bulk; longitudinal waves require bulk elasticity, which all three states possess.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Two coherent waves of intensities I and 4I interfere at a point. Which statements are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The maximum possible resultant intensity is 9I." },
            { id: "b", text: "The minimum possible resultant intensity is I." },
            { id: "c", text: "The ratio of maximum to minimum amplitude is 3 : 1." },
            { id: "d", text: "At destructive interference, the resultant intensity is always zero." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "I_max = (sqrt(I) + sqrt(4I))^2 = (3 sqrt(I))^2 = 9I. I_min = (sqrt(4I) - sqrt(I))^2 = I (not zero, so d is false). Amplitude ratio A_max / A_min = sqrt(9I / I) = 3 : 1.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
