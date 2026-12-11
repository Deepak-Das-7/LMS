import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS12_PHYSICS: SeedSubjectSpec = {
  name: "Physics",
  description:
    "NCERT Class 12 Physics (Part I & Part II, 2026–27) — Complete derivations, vector & phasor analyses, tables, and board/competitive numericals across Electrostatics, Electrodynamics, Optics, Modern Physics, and Semiconductors.",
  books: [
    {
      title: "Class 12 Physics — Complete NCERT Formula, Derivation & Numerical Handbook",
      author: "EduPulse Physics Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Downloadable revision handbook covering all 14 NCERT Class 12 Physics chapters: Coulomb's & Gauss's laws, Kirchhoff & Wheatstone bridge, Biot-Savart & Ampere's laws, AC LCR resonance, Ray & Wave Optics, Bohr atom, Nuclear binding energy, and Semiconductor rectifiers.",
      fileName: "class12-physics-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Electrostatics & Current Electricity (Ch. 1 - 3)",
          lines: [
            "1. Coulomb's Law: F = (1 / 4*pi*eps_0) * (q1*q2 / r^2), where 1/(4*pi*eps_0) = 9 x 10^9 N m^2 C^-2.",
            "   Electric Dipole: p = q * 2a; E_axial = 2kp / r^3; E_equatorial = kp / r^3 (for r >> a); Torque tau = p x E.",
            "   Gauss's Law: Phi_E = closed integral E.dA = q_in / eps_0. Infinite wire: E = lambda / (2*pi*eps_0*r); Plane sheet: E = sigma / (2*eps_0).",
            "2. Potential & Capacitance: V = kq/r; E = -dV/dr; U = k*q1*q2/r; Parallel plate capacitor C = eps_0*A/d; with dielectric C = K*eps_0*A/d.",
            "   Energy stored: U = (1/2)CV^2 = Q^2/(2C); Energy density u = (1/2)*eps_0*E^2.",
            "3. Current Electricity: I = n*e*A*v_d; Drift velocity v_d = (eE/m)*tau; Resistivity rho = m / (n*e^2*tau); R_T = R_0[1 + alpha*(T - T_0)].",
            "   Kirchhoff's Rules: Junction rule Sum(I) = 0 (charge conservation); Loop rule Sum(V) = 0 (energy conservation). Balanced Wheatstone: P/Q = R/S.",
          ],
        },
        {
          heading: "Part I: Magnetism, EMI, AC & EM Waves (Ch. 4 - 8)",
          lines: [
            "4. Moving Charges: Lorentz Force F = q(E + v x B); Cyclotron radius r = mv/(qB); Biot-Savart dB = (mu_0/4*pi)*(I dl sin theta)/r^2.",
            "   Solenoid: B = mu_0 * n * I; Force per unit length between parallel wires: F/L = (mu_0 * I1 * I2)/(2*pi*d).",
            "5. Magnetism & Matter: Torque tau = m x B; Chi_m = M/H; mu_r = 1 + Chi_m. Dia (Chi < 0), Para (Chi > 0, small), Ferro (Chi >> 1).",
            "6. EMI: Faraday's Law e = -dPhi_B/dt; Motional EMF e = B*l*v; Self-inductance L (Solenoid: mu_0*n^2*A*l); Energy U = (1/2)LI^2.",
            "7. Alternating Current: I_rms = I_0/sqrt(2); X_L = omega*L; X_C = 1/(omega*C); Z = sqrt(R^2 + (X_L - X_C)^2).",
            "   Resonance omega_0 = 1/sqrt(LC); Quality factor Q = (1/R)*sqrt(L/C); Power P = V_rms*I_rms*cos(phi). Transformer: V_s/V_p = N_s/N_p.",
            "8. EM Waves: Displacement current I_d = eps_0*(dPhi_E/dt); c = 1/sqrt(mu_0*eps_0) = E_0/B_0 = 3 x 10^8 m/s.",
          ],
        },
        {
          heading: "Part II: Optics, Modern Physics & Semiconductors (Ch. 9 - 14)",
          lines: [
            "9. Ray Optics: 1/f = 1/v + 1/u (Mirror); 1/f = (n - 1)(1/R1 - 1/R2) (Lensmaker); Prism n = sin((A+delta_m)/2) / sin(A/2).",
            "   Microscope M = (L/f_o)*(1 + D/f_e); Telescope M = f_o/f_e.",
            "10. Wave Optics: YDSE fringe width beta = lambda*D/d; Single-slit diffraction central max width = 2*lambda*D/a; Malus's Law I = I_0 cos^2(theta).",
            "11. Dual Nature: K_max = h*nu - phi_0 = e*V_0; de Broglie wavelength lambda = h/p = h/sqrt(2*m*q*V) = 1.227/sqrt(V) nm (electron).",
            "12. Atoms & Nuclei: Bohr radius r_n = 0.529*n^2/Z A; E_n = -13.6*Z^2/n^2 eV. Mass defect Delta_m = [Z*m_p + (A-Z)*m_n - M]; E_b = Delta_m*931.5 MeV.",
            "14. Semiconductors: Intrinsic n_e = n_h = n_i; Mass-action law n_e*n_h = n_i^2. Half-wave & Full-wave p-n junction rectifiers.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Physics — Part I Electromagnetism & AC Unit Test",
      description:
        "Board & competitive level assessment covering Chapters 1 to 8: Electrostatics, Current Electricity, Magnetism, EMI, AC, and EM Waves.",
      durationMinutes: 50,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Electric Charges and Fields",
        "Electrostatic Potential and Capacitance",
        "Current Electricity",
        "Moving Charges and Magnetism",
        "Magnetism and Matter",
        "Electromagnetic Induction",
        "Alternating Current",
        "Electromagnetic Waves",
      ],
    },
    {
      title: "Class 12 Physics — Part II Optics, Modern Physics & Electronics Unit Test",
      description:
        "Comprehensive Part II assessment covering Ray Optics, Wave Optics, Dual Nature, Atoms, Nuclei, and Semiconductor Electronics.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Ray Optics and Optical Instruments",
        "Wave Optics",
        "Dual Nature of Radiation and Matter",
        "Atoms",
        "Nuclei",
        "Semiconductor Electronics",
      ],
    },
  ],
  chapters: [
    {
      title: "Electric Charges and Fields",
      description:
        "NCERT Ch. 1 — Properties of charge, Coulomb's law, electric field, dipole torque & field, electric flux, and Gauss's theorem with applications.",
      htmlContent: `
        <h2>1. Learning Objectives & Core Concepts</h2>
        <p>Electrostatics studies stationary electric charges and the forces, fields, and flux they produce. Mastering vector superposition and symmetry-based Gauss's law is essential for both CBSE board derivations and JEE/NEET problem solving.</p>
        <ul>
          <li>Apply conservation, additivity, and quantization of electric charge (<span class="note-formula">q = &plusmn;ne</span>).</li>
          <li>Use vector form of Coulomb's law and the Principle of Superposition for discrete and continuous charge distributions.</li>
          <li>Derive electric field due to an electric dipole on axial and equatorial lines, and torque in a uniform field.</li>
          <li>Derive electric field of symmetric charge configurations using <strong>Gauss's Theorem</strong>.</li>
        </ul>

        <h2>2. Coulomb's Law, Electric Field & Electric Dipole</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Fundamental Equations of Electrostatics</span>
          <ul>
            <li><strong>Coulomb Force in Vacuum:</strong> <span class="note-formula">F = (1 / 4&pi;&epsilon;&#8320;) &middot; (q&#8321;q&#8322; / r&sup2;)</span>, where <span class="note-formula">k = 9 &times; 10&#8313; N&middot;m&sup2;/C&sup2;</span> and <span class="note-formula">&epsilon;&#8320; = 8.854 &times; 10&#8315;&#185;&sup2; C&sup2;/N&middot;m&sup2;</span>.</li>
            <li><strong>In a Dielectric Medium (K):</strong> <span class="note-formula">F_m = F_0 / K</span>, where <span class="note-formula">K = &epsilon; / &epsilon;&#8320;</span> is the dielectric constant.</li>
            <li><strong>Electric Field Intensity:</strong> <span class="note-formula">E = lim(q&#8320;&rarr;0) F / q&#8320; = kq / r&sup2;</span> (directed radially outward for +q, inward for -q).</li>
            <li><strong>Electric Dipole Moment:</strong> <span class="note-formula">p = q &middot; 2a</span> (vector directed from -q to +q).</li>
            <li><strong>Torque on Dipole in Uniform E:</strong> <span class="note-formula">&tau; = p &times; E = pE sin&theta;</span> (net force = 0 in uniform field; non-zero in non-uniform field).</li>
          </ul>
        </div>

        <h3>Derivation: Electric Field of a Dipole (Axial & Equatorial)</h3>
        <p>For a dipole of charges -q and +q separated by 2a, at distance <span class="note-formula">r</span> from its centre:</p>
        <ul>
          <li><strong>Axial Line:</strong> <span class="note-formula">E_axial = kq/(r-a)&sup2; - kq/(r+a)&sup2; = 2kpr / (r&sup2; - a&sup2;)&sup2;</span>. For short dipole (<span class="note-formula">r &gt;&gt; a</span>): <span class="note-formula">E_axial = 2kp / r&sup3;</span> (along <span class="note-formula">p</span>).</li>
          <li><strong>Equatorial Line:</strong> Vertical components cancel; horizontal components add: <span class="note-formula">E_eq = 2 &middot; [kq/(r&sup2;+a&sup2;)] &middot; cos&theta; = kp / (r&sup2; + a&sup2;)^(3/2)</span>. For <span class="note-formula">r &gt;&gt; a</span>: <span class="note-formula">E_eq = kp / r&sup3;</span> (opposite to <span class="note-formula">p</span>). Thus <span class="note-formula">E_axial = 2 E_eq</span>.</li>
        </ul>

        <h2>3. Gauss's Theorem & Symmetric Field Formulas</h2>
        <p><strong>Gauss's Law:</strong> The total electric flux through any closed Gaussian surface equals <span class="note-formula">1/&epsilon;&#8320;</span> times the net charge enclosed within it: <span class="note-formula">&Phi;_E = &oint; E &middot; dA = q_enclosed / &epsilon;&#8320;</span>.</p>
        <table>
          <thead>
            <tr>
              <th>Charge Configuration</th>
              <th>Gaussian Surface</th>
              <th>Electric Field Formula</th>
              <th>Distance Dependence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Infinitely long straight wire (linear density &lambda;)</td>
              <td>Coaxial cylinder of radius r, length L</td>
              <td><span class="note-formula">E = &lambda; / (2&pi;&epsilon;&#8320;r)</span></td>
              <td><span class="note-formula">E &prop; 1/r</span></td>
            </tr>
            <tr>
              <td>Infinite plane sheet (surface density &sigma;)</td>
              <td>Gaussian pillbox piercing the sheet</td>
              <td><span class="note-formula">E = &sigma; / (2&epsilon;&#8320;)</span></td>
              <td>Independent of r</td>
            </tr>
            <tr>
              <td>Uniformly charged thin spherical shell (R, Q)</td>
              <td>Concentric sphere of radius r</td>
              <td>Outside: <span class="note-formula">kQ/r&sup2;</span>; Inside (<span class="note-formula">r &lt; R</span>): <span class="note-formula">0</span></td>
              <td><span class="note-formula">1/r&sup2;</span> outside, 0 inside</td>
            </tr>
            <tr>
              <td>Uniformly charged solid non-conducting sphere</td>
              <td>Concentric sphere of radius r</td>
              <td>Inside: <span class="note-formula">E = &rho;r / (3&epsilon;&#8320;) = kQr / R&sup3;</span></td>
              <td><span class="note-formula">E &prop; r</span> inside</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Equilibrium of Three Collinear Charges</span>
          <p><strong>Problem:</strong> Two point charges <span class="note-formula">+4e</span> and <span class="note-formula">+e</span> are fixed at distance <span class="note-formula">a</span> apart. Where should a third charge <span class="note-formula">q</span> be placed on the line joining them so that it stays in equilibrium?</p>
          <p><strong>Solution:</strong> Since both charges are positive, the null point lies between them at distance <span class="note-formula">x</span> from <span class="note-formula">+4e</span> (and <span class="note-formula">a - x</span> from <span class="note-formula">+e</span>). Equating field magnitudes:</p>
          <p><span class="note-formula">k(4e)/x&sup2; = k(e)/(a - x)&sup2; &rArr; 2/x = 1/(a - x) &rArr; x = 2a/3</span> from <span class="note-formula">+4e</span> (or <span class="note-formula">a/3</span> from <span class="note-formula">+e</span>). Note: For stable equilibrium along the line when <span class="note-formula">q</span> is negative, the net force vanishes at <span class="note-formula">x = 2a/3</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Electric Flux Through a Cube Face</span>
          <p><strong>Problem:</strong> A point charge <span class="note-formula">q = 8.854 &mu;C</span> is placed at the centre of a cube of side 10 cm. Find the total flux through the cube and the flux through each face.</p>
          <p><strong>Solution:</strong> By Gauss's law, total flux <span class="note-formula">&Phi;_total = q / &epsilon;&#8320; = (8.854 &times; 10&#8315;&#8310;) / (8.854 &times; 10&#8315;&#185;&sup2;) = 10&#8310; N&middot;m&sup2;/C</span>. By symmetry across 6 identical faces, flux through each face = <span class="note-formula">&Phi;_total / 6 = 1.67 &times; 10&#8309; N&middot;m&sup2;/C</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Dipole Torque & Charge</span>
          <p><strong>Problem:</strong> An electric dipole with dipole moment <span class="note-formula">4 &times; 10&#8315;&#8313; C&middot;m</span> is aligned at <span class="note-formula">30&deg;</span> with a uniform electric field of <span class="note-formula">5 &times; 10&#8308; N/C</span>. Calculate the magnitude of torque acting on it.</p>
          <p><strong>Solution:</strong> <span class="note-formula">&tau; = pE sin&theta; = (4 &times; 10&#8315;&#8313;)(5 &times; 10&#8308;) sin 30&deg; = 20 &times; 10&#8315;&#8309; &times; 0.5 = 10&#8315;&#8308; N&middot;m</span>.</p>
        </div>

        <h2>5. Common Mistakes & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Board Exam Pitfalls to Avoid</span>
          <ul>
            <li><strong>Flux depends ONLY on enclosed charge:</strong> Charges outside the Gaussian surface contribute to the local field <span class="note-formula">E</span> on the surface, but their net flux over the closed surface is zero.</li>
            <li><strong>Conductor vs Sheet factor of 2:</strong> A thin non-conducting sheet has <span class="note-formula">E = &sigma;/(2&epsilon;&#8320;)</span>, whereas near the surface of a charged conductor <span class="note-formula">E = &sigma;/&epsilon;&#8320;</span>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Electric Charges and Fields — Rapid Formula Sheet",
          description: "Quick revision sheet for Coulomb's law, dipole fields, and Gauss's law results.",
          htmlContent: `
            <h2>Chapter 1 Formula Summary</h2>
            <ul>
              <li>Quantization: <span class="note-formula">q = &plusmn;ne</span> (<span class="note-formula">e = 1.6 &times; 10&#8315;&#185;&#8313; C</span>)</li>
              <li>Dipole Axial (<span class="note-formula">r &gt;&gt; a</span>): <span class="note-formula">E = 2kp/r&sup3;</span> | Equatorial: <span class="note-formula">E = kp/r&sup3;</span></li>
              <li>Gauss's Law: <span class="note-formula">&Phi; = q_in / &epsilon;&#8320;</span></li>
              <li>Line charge: <span class="note-formula">&lambda; / (2&pi;&epsilon;&#8320;r)</span> | Plane sheet: <span class="note-formula">&sigma; / (2&epsilon;&#8320;)</span> | Shell (r&gt;R): <span class="note-formula">kQ/r&sup2;</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "At a point on the axial line of a short electric dipole at distance r from its centre, the electric field intensity is proportional to:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 / r" },
            { id: "b", text: "1 / r²" },
            { id: "c", text: "1 / r³" },
            { id: "d", text: "r²" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "For a short dipole (r >> a), E_axial = 2kp/r³, which varies inversely as the cube of distance r.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A point charge +q is placed at one corner of a cube of side a. What is the electric flux passing through the entire cube?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "q / ε₀" },
            { id: "b", text: "q / (6ε₀)" },
            { id: "c", text: "q / (8ε₀)" },
            { id: "d", text: "q / (24ε₀)" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "By symmetry, 8 identical cubes are needed to surround the corner charge completely. Hence the flux through one cube is (1/8) of total flux q/ε₀ = q/(8ε₀).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which of the following statements about electric field lines and Gauss's Law are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Two electric field lines can never intersect each other" },
            { id: "b", text: "Electrostatic field lines always form closed loops" },
            { id: "c", text: "Electric field inside a uniformly charged spherical shell is zero" },
            { id: "d", text: "Net flux through a closed surface depends only on the charge enclosed" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Electrostatic field lines start on positive charges and end on negative charges—they NEVER form closed loops (conservative field). Options a, c, and d are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: An electric dipole placed in a non-uniform electric field always experiences zero net force.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "In a uniform field, forces +qE and -qE cancel, giving zero net force. In a non-uniform field, E differs at the two charges, producing a non-zero net force.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Electrostatic Potential and Capacitance",
      description:
        "NCERT Ch. 2 — Electrostatic potential, equipotential surfaces, potential energy of dipole & charge systems, parallel-plate capacitor, dielectrics, and energy density.",
      htmlContent: `
        <h2>1. Learning Objectives & Core Definitions</h2>
        <p>While electric field is a vector, <strong>electrostatic potential (V)</strong> is a scalar quantity representing work done per unit positive test charge in bringing it slowly from infinity to a point without acceleration.</p>
        <ul>
          <li>Compute potential due to point charges, dipoles, and spherical shells, and relate <span class="note-formula">E = -&nabla;V</span>.</li>
          <li>Analyze equipotential surfaces and calculate electrostatic potential energy of multi-charge and dipole systems.</li>
          <li>Derive capacitance of parallel plate capacitors with and without dielectric slabs, and compute energy stored upon series/parallel combination.</li>
        </ul>

        <h2>2. Potential, Equipotential Surfaces & Energy</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Potential & Energy Relations</span>
          <ul>
            <li><strong>Point Charge Potential:</strong> <span class="note-formula">V = kq / r</span> (Scalar; add algebraically with signs).</li>
            <li><strong>Dipole Potential at (r, &theta;):</strong> <span class="note-formula">V = kp cos&theta; / r&sup2;</span> (Zero everywhere on the equatorial plane <span class="note-formula">&theta; = 90&deg;</span>).</li>
            <li><strong>Field-Potential Relation:</strong> <span class="note-formula">E = -dV/dr</span>; electric field always points in the direction of steepest decrease of potential.</li>
            <li><strong>Equipotential Surfaces:</strong> Work done moving a charge between any two points on an equipotential surface is <strong>zero</strong>; <span class="note-formula">E</span> is always perpendicular to the surface.</li>
            <li><strong>Potential Energy of Two Charges:</strong> <span class="note-formula">U = kq&#8321;q&#8322; / r&#8321;&#8322;</span>.</li>
            <li><strong>Potential Energy of Dipole in E:</strong> <span class="note-formula">U = -p &middot; E = -pE cos&theta;</span> (Stable equilibrium at <span class="note-formula">&theta; = 0&deg;</span>, unstable at <span class="note-formula">180&deg;</span>).</li>
          </ul>
        </div>

        <h2>3. Capacitors, Combinations & Dielectrics</h2>
        <p>A parallel-plate capacitor of plate area <span class="note-formula">A</span> and separation <span class="note-formula">d</span> has capacitance <span class="note-formula">C&#8320; = &epsilon;&#8320;A / d</span>.</p>
        <h3>Derivation: Capacitor with Dielectric Slab of Thickness t (&lt; d)</h3>
        <p>Inside vacuum gap <span class="note-formula">(d - t)</span>, field is <span class="note-formula">E&#8320; = &sigma;/&epsilon;&#8320;</span>; inside dielectric slab of constant <span class="note-formula">K</span>, field reduces to <span class="note-formula">E = E&#8320;/K</span>. Potential difference is <span class="note-formula">V = E&#8320;(d - t) + (E&#8320;/K)t = (&sigma;/&epsilon;&#8320;)(d - t + t/K)</span>. Since <span class="note-formula">Q = &sigma;A</span>, <span class="note-formula">C = Q/V = &epsilon;&#8320;A / [d - t(1 - 1/K)]</span>. When completely filled (<span class="note-formula">t = d</span>), <span class="note-formula">C = K&epsilon;&#8320;A/d = KC&#8320;</span>.</p>
        <table>
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Series Combination</th>
              <th>Parallel Combination</th>
              <th>Dielectric Inserted (Battery Connected vs Disconnected)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Equivalent C</td>
              <td><span class="note-formula">1/C_s = 1/C&#8321; + 1/C&#8322;</span></td>
              <td><span class="note-formula">C_p = C&#8321; + C&#8322;</span></td>
              <td>Increases K times in both cases</td>
            </tr>
            <tr>
              <td>Charge Q</td>
              <td>Same on each capacitor</td>
              <td>Splits as <span class="note-formula">Q_i = C_i V</span></td>
              <td>Connected: <span class="note-formula">KQ&#8320;</span> | Disconnected: Constant <span class="note-formula">Q&#8320;</span></td>
            </tr>
            <tr>
              <td>Voltage V & Energy U</td>
              <td><span class="note-formula">U = Q&sup2;/(2C_s)</span></td>
              <td><span class="note-formula">U = (1/2)C_p V&sup2;</span></td>
              <td>Connected: V constant, <span class="note-formula">U = KU&#8320;</span> | Disconnected: <span class="note-formula">V = V&#8320;/K, U = U&#8320;/K</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Null Potential Point</span>
          <p><strong>Problem:</strong> Two charges <span class="note-formula">+5 &times; 10&#8315;&#8312; C</span> and <span class="note-formula">-3 &times; 10&#8315;&#8312; C</span> are located 16 cm apart. At what point(s) on the line joining them is the electric potential zero?</p>
          <p><strong>Solution:</strong> Point 1 (between charges, at <span class="note-formula">x</span> cm from +5): <span class="note-formula">5/x - 3/(16-x) = 0 &rArr; 5(16-x) = 3x &rArr; x = 10 cm</span>. Point 2 (outside, closer to -3 at <span class="note-formula">y</span> cm beyond -3, so <span class="note-formula">16+y</span> from +5): <span class="note-formula">5/(16+y) - 3/y = 0 &rArr; 5y = 48 + 3y &rArr; y = 24 cm</span> (i.e. 40 cm from +5 charge).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Common Potential & Energy Loss</span>
          <p><strong>Problem:</strong> A <span class="note-formula">600 pF</span> capacitor is charged by a <span class="note-formula">200 V</span> supply. It is then disconnected and connected to another uncharged <span class="note-formula">600 pF</span> capacitor. How much electrostatic energy is lost?</p>
          <p><strong>Solution:</strong> Initial energy <span class="note-formula">U_i = (1/2)C V&sup2; = 0.5 &times; 600 &times; 10&#8315;&#185;&sup2; &times; 40000 = 1.2 &times; 10&#8315;&#8309; J</span>. On sharing charge equally, common potential <span class="note-formula">V_c = 100 V</span>. Final energy <span class="note-formula">U_f = (1/2)(C+C)V_c&sup2; = 600 &times; 10&#8315;&#185;&sup2; &times; 10000 = 0.6 &times; 10&#8315;&#8309; J</span>. Energy lost = <span class="note-formula">U_i - U_f = 6 &times; 10&#8315;&#8310; J</span> (dissipated as heat/spark).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Work Done Rotating a Dipole</span>
          <p><strong>Problem:</strong> Find the work done in rotating a dipole of moment <span class="note-formula">2 &times; 10&#8315;&#8312; C&middot;m</span> from stable equilibrium (<span class="note-formula">0&deg;</span>) to unstable equilibrium (<span class="note-formula">180&deg;</span>) in a uniform electric field of <span class="note-formula">10&#8308; N/C</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">W = U_f - U_i = pE(cos 0&deg; - cos 180&deg;) = 2pE = 2 &times; (2 &times; 10&#8315;&#8312;) &times; 10&#8308; = 4 &times; 10&#8315;&#8308; J</span>.</p>
        </div>

        <h2>5. Common Mistakes & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Do not confuse potential <span class="note-formula">V</span> with electric field <span class="note-formula">E</span>: at the midpoint between two equal and opposite charges, <span class="note-formula">V = 0</span>, but <span class="note-formula">E &ne; 0</span>! Similarly, inside a charged spherical shell, <span class="note-formula">E = 0</span>, while <span class="note-formula">V = kQ/R</span> is constant and non-zero.</p>
        </div>
      `,
      questions: [
        {
          text: "Inside a uniformly charged spherical conducting shell of radius R and charge Q, at distance r < R from the centre:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both E and V are zero" },
            { id: "b", text: "E = 0 and V = kQ/R (constant)" },
            { id: "c", text: "E = kQ/r² and V = 0" },
            { id: "d", text: "E = 0 and V = kQ/r" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Because E = 0 inside a conducting shell and E = -dV/dr, V must be constant everywhere inside and equal to its value on the surface kQ/R.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A parallel-plate capacitor is charged and then disconnected from the battery. A dielectric slab of constant K = 4 is inserted to completely fill the gap. Which statements are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Capacitance increases by a factor of 4" },
            { id: "b", text: "Charge on the plates remains unchanged" },
            { id: "c", text: "Potential difference between plates increases 4 times" },
            { id: "d", text: "Stored electrostatic energy decreases to 1/4 of its initial value" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "When disconnected, Q stays constant. Since C = K*C0 = 4*C0, V = Q/C becomes V0/4, and U = Q²/(2C) drops to U0/4.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Two capacitors of 4 µF and 6 µF are connected in series across a 100 V battery. What is the equivalent capacitance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 µF" },
            { id: "b", text: "2.4 µF" },
            { id: "c", text: "5 µF" },
            { id: "d", text: "1.2 µF" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In series, C_eq = (C1 * C2)/(C1 + C2) = (4 * 6)/(4 + 6) = 24/10 = 2.4 µF.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Two equipotential surfaces can intersect each other at a point where electric field is maximum.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "If two equipotential surfaces intersected, the electric field (which is normal to the equipotential surface) would have two directions at that point, which is impossible.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Current Electricity",
      description:
        "NCERT Ch. 3 — Drift velocity, Ohm's law, resistivity & temperature dependence, EMF & internal resistance, Kirchhoff's laws, and Wheatstone bridge.",
      htmlContent: `
        <h2>1. Learning Objectives & Microscopic View of Current</h2>
        <p>Current electricity studies charges in steady motion inside conductors. Relating macroscopic resistance to microscopic electron drift and relaxation time explains why metals heat up and obey Ohm's law.</p>
        <ul>
          <li>Derive drift velocity <span class="note-formula">v_d</span>, current relation <span class="note-formula">I = neAv_d</span>, and conductivity <span class="note-formula">&sigma; = ne&sup2;&tau;/m</span>.</li>
          <li>Distinguish between EMF, terminal potential difference, and internal resistance of cells in series and parallel.</li>
          <li>Solve multi-loop DC networks using <strong>Kirchhoff's Junction and Loop Rules</strong> and the balanced <strong>Wheatstone Bridge</strong>.</li>
        </ul>

        <h2>2. Drift Velocity & Ohm's Law Derivation</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Microscopic Equations & Mobility</span>
          <ul>
            <li><strong>Drift Velocity:</strong> Free electrons accelerate opposite to field <span class="note-formula">E</span> with <span class="note-formula">a = -eE/m</span> over average relaxation time <span class="note-formula">&tau;</span>: <span class="note-formula">v_d = (eE / m)&tau;</span>.</li>
            <li><strong>Mobility:</strong> <span class="note-formula">&mu; = |v_d| / E = e&tau; / m</span> (unit: <span class="note-formula">m&sup2; V&#8315;&sup1; s&#8315;&sup1;</span>).</li>
            <li><strong>Current & Current Density:</strong> <span class="note-formula">I = neAv_d</span> and <span class="note-formula">J = I/A = nev_d = (ne&sup2;&tau;/m)E = &sigma;E</span> (Vector form of Ohm's Law).</li>
            <li><strong>Resistivity:</strong> <span class="note-formula">&rho; = m / (ne&sup2;&tau;)</span>; for metals, rising temperature decreases <span class="note-formula">&tau;</span> so <span class="note-formula">&rho;</span> increases; for semiconductors, <span class="note-formula">n</span> rises exponentially so <span class="note-formula">&rho;</span> decreases.</li>
            <li><strong>Temperature Formula:</strong> <span class="note-formula">&rho;_T = &rho;&#8320;[1 + &alpha;(T - T&#8320;)]</span>.</li>
          </ul>
        </div>

        <h2>3. Cells, Kirchhoff's Rules & Wheatstone Bridge</h2>
        <table>
          <thead>
            <tr>
              <th>Concept / Rule</th>
              <th>Mathematical Expression</th>
              <th>Physical Basis / Condition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Terminal Potential Difference</td>
              <td><span class="note-formula">V = &epsilon; - Ir</span> (discharging); <span class="note-formula">V = &epsilon; + Ir</span> (charging)</td>
              <td>Internal resistance <span class="note-formula">r</span> opposes internal ion flow</td>
            </tr>
            <tr>
              <td>Two Cells in Parallel</td>
              <td><span class="note-formula">&epsilon;_eq = (&epsilon;&#8321;r&#8322; + &epsilon;&#8322;r&#8321;)/(r&#8321; + r&#8322;)</span>, <span class="note-formula">1/r_eq = 1/r&#8321; + 1/r&#8322;</span></td>
              <td>Equivalent single cell across external load R</td>
            </tr>
            <tr>
              <td>Kirchhoff's Current Law (KCL)</td>
              <td><span class="note-formula">&Sigma; I_entering = &Sigma; I_leaving</span></td>
              <td>Conservation of electric charge at a junction</td>
            </tr>
            <tr>
              <td>Kirchhoff's Voltage Law (KVL)</td>
              <td><span class="note-formula">&Sigma; &Delta;V = 0</span> around any closed loop</td>
              <td>Conservation of energy in conservative electric field</td>
            </tr>
            <tr>
              <td>Balanced Wheatstone Bridge</td>
              <td><span class="note-formula">R&#8321; / R&#8322; = R&#8323; / R&#8324;</span></td>
              <td>Zero galvanometer current (<span class="note-formula">I_g = 0</span>); bridge nodes at equal potential</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Stretching a Wire</span>
          <p><strong>Problem:</strong> A wire of resistance <span class="note-formula">10 &Omega;</span> is stretched uniformly until its length becomes 3 times its original length. Find its new resistance.</p>
          <p><strong>Solution:</strong> Volume <span class="note-formula">V = A &middot; l</span> remains constant, so if <span class="note-formula">l' = 3l</span>, then <span class="note-formula">A' = A/3</span>. Therefore, <span class="note-formula">R' = &rho;l'/A' = &rho;(3l)/(A/3) = 9(&rho;l/A) = 9R = 90 &Omega;</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Kirchhoff's Loop Rule</span>
          <p><strong>Problem:</strong> Two cells of EMF <span class="note-formula">4 V (r = 1 &Omega;)</span> and <span class="note-formula">2 V (r = 2 &Omega;)</span> are connected in opposition in a single loop with an external <span class="note-formula">5 &Omega;</span> resistor. Find the current and terminal voltage of the 4 V cell.</p>
          <p><strong>Solution:</strong> Net EMF = <span class="note-formula">4 - 2 = 2 V</span>. Total resistance = <span class="note-formula">1 + 2 + 5 = 8 &Omega;</span>. Current <span class="note-formula">I = 2 / 8 = 0.25 A</span> (leaving +ve terminal of 4 V cell). Terminal voltage across 4 V cell: <span class="note-formula">V = &epsilon; - Ir = 4 - (0.25)(1) = 3.75 V</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Drift Velocity Calculation</span>
          <p><strong>Problem:</strong> A copper wire of cross-section <span class="note-formula">1 mm&sup2;</span> carries <span class="note-formula">1.6 A</span> current. If free electron density is <span class="note-formula">8 &times; 10&sup2;&#8312; m&#8315;&sup3;</span>, find the drift velocity.</p>
          <p><strong>Solution:</strong> <span class="note-formula">v_d = I / (neA) = 1.6 / (8 &times; 10&sup2;&#8312; &times; 1.6 &times; 10&#8315;&#185;&#8313; &times; 10&#8315;&#8310;) = 1.25 &times; 10&#8315;&#8308; m/s</span>.</p>
        </div>

        <h2>5. Common Mistakes & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Always check whether a cell is <strong>discharging</strong> (<span class="note-formula">V = &epsilon; - Ir</span>) or <strong>being charged</strong> (<span class="note-formula">V = &epsilon; + Ir</span>). Also note that maximum power is transferred to an external load when <span class="note-formula">R = r</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "Kirchhoff's First Rule (Junction Rule) and Second Rule (Loop Rule) are respectively based on conservation of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Energy and Charge" },
            { id: "b", text: "Charge and Energy" },
            { id: "c", text: "Momentum and Charge" },
            { id: "d", text: "Mass and Energy" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "KCL states sum of currents at a junction is zero (conservation of charge), while KVL states algebraic sum of potential changes around a closed loop is zero (conservation of energy).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When a metallic wire is heated, how do its relaxation time (τ) and resistivity (ρ) change?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "τ increases and ρ decreases" },
            { id: "b", text: "Both τ and ρ increase" },
            { id: "c", text: "τ decreases and ρ increases" },
            { id: "d", text: "Both τ and ρ decrease" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Higher temperature increases thermal velocity and collision frequency of free electrons, reducing relaxation time τ. Since ρ = m/(ne²τ), resistivity ρ increases.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A cell of EMF 2 V and internal resistance 0.5 Ω is connected to an external resistor R. Which statements are true?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Maximum current drawn from the cell (when R = 0) is 4 A" },
            { id: "b", text: "Maximum power is delivered to R when R = 0.5 Ω" },
            { id: "c", text: "Terminal voltage equals 2 V on open circuit (I = 0)" },
            { id: "d", text: "Terminal voltage is always greater than 2 V during discharge" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "I_max = ε/r = 2/0.5 = 4 A. Maximum power transfer occurs at R = r = 0.5 Ω. On open circuit, V = ε = 2 V. During discharge V = ε - Ir < 2 V.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In a balanced Wheatstone bridge, interchanging the battery and the galvanometer alters the balance condition.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "The balance condition R1/R2 = R3/R4 becomes R1/R3 = R2/R4 on interchanging the battery and galvanometer, which is mathematically identical.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Moving Charges and Magnetism",
      description:
        "NCERT Ch. 4 — Lorentz force, helical motion in B, Biot-Savart law, circular loop axis field, Ampere's circuital law, solenoid, parallel wires, torque on coil, and moving-coil galvanometer.",
      htmlContent: `
        <h2>1. Learning Objectives & Lorentz Force</h2>
        <p>Moving electric charges generate magnetic fields and experience magnetic forces perpendicular to both velocity and the magnetic field. Because magnetic force does <strong>zero work</strong>, it changes only direction, not speed.</p>
        <ul>
          <li>Analyze circular and helical trajectories of charged particles in uniform magnetic fields.</li>
          <li>Apply <strong>Biot-Savart Law</strong> to derive the magnetic field along the axis of a circular current loop.</li>
          <li>Apply <strong>Ampere's Circuital Law</strong> to straight wires and long solenoids.</li>
          <li>Derive force per unit length between parallel currents (definition of 1 Ampere) and convert a galvanometer into ammeter/voltmeter.</li>
        </ul>

        <h2>2. Biot-Savart Law & Ampere's Circuital Law</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Magnetic Field Formulas</span>
          <ul>
            <li><strong>Lorentz Force:</strong> <span class="note-formula">F = q(E + v &times; B)</span>; on a current-carrying wire: <span class="note-formula">F = I(L &times; B)</span>.</li>
            <li><strong>Circular Motion in B:</strong> <span class="note-formula">r = mv / (qB)</span>; Time period <span class="note-formula">T = 2&pi;m / (qB)</span> (independent of speed!).</li>
            <li><strong>Biot-Savart Law:</strong> <span class="note-formula">dB = (&mu;&#8320; / 4&pi;) &middot; (I dl sin&theta;) / r&sup2;</span>, where <span class="note-formula">&mu;&#8320;/4&pi; = 10&#8315;&#8311; T&middot;m/A</span>.</li>
            <li><strong>Axis of Circular Loop (radius R, N turns):</strong> <span class="note-formula">B = (&mu;&#8320; N I R&sup2;) / [2(R&sup2; + x&sup2;)^(3/2)]</span>; At centre (<span class="note-formula">x = 0</span>): <span class="note-formula">B = &mu;&#8320;NI / (2R)</span>.</li>
            <li><strong>Ampere's Circuital Law:</strong> <span class="note-formula">&oint; B &middot; dl = &mu;&#8320; I_enclosed</span>.</li>
            <li><strong>Long Solenoid (n turns/unit length):</strong> Inside <span class="note-formula">B = &mu;&#8320; n I</span>; at ends <span class="note-formula">B = &mu;&#8320; n I / 2</span>.</li>
          </ul>
        </div>

        <h2>3. Parallel Wires, Torque & Galvanometer Conversion</h2>
        <table>
          <thead>
            <tr>
              <th>Device / System</th>
              <th>Formula</th>
              <th>Key Direction / Design Rule</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Two Parallel Current Wires</td>
              <td><span class="note-formula">F/L = (&mu;&#8320; I&#8321; I&#8322;) / (2&pi;d)</span></td>
              <td>Same direction &rarr; Attract; Opposite &rarr; Repel</td>
            </tr>
            <tr>
              <td>Torque on Current Loop</td>
              <td><span class="note-formula">&tau; = N I A B sin&theta; = m &times; B</span></td>
              <td><span class="note-formula">&theta;</span> is angle between area normal <span class="note-formula">A</span> and <span class="note-formula">B</span></td>
            </tr>
            <tr>
              <td>Galvanometer &rarr; Ammeter</td>
              <td>Shunt in parallel: <span class="note-formula">S = (I_g &middot; G) / (I - I_g)</span></td>
              <td>Ideal ammeter has zero resistance</td>
            </tr>
            <tr>
              <td>Galvanometer &rarr; Voltmeter</td>
              <td>High resistance in series: <span class="note-formula">R = (V / I_g) - G</span></td>
              <td>Ideal voltmeter has infinite resistance</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Helical Pitch of an Electron</span>
          <p><strong>Problem:</strong> A proton enters a magnetic field <span class="note-formula">B = 0.5 T</span> at <span class="note-formula">60&deg;</span> with speed <span class="note-formula">2 &times; 10&#8309; m/s</span>. Find the radius of the circular component (<span class="note-formula">m_p = 1.67 &times; 10&#8315;&sup2;&#8311; kg</span>).</p>
          <p><strong>Solution:</strong> Perpendicular velocity <span class="note-formula">v_&perp; = v sin 60&deg; = 2 &times; 10&#8309; &times; 0.866 = 1.732 &times; 10&#8309; m/s</span>. Radius <span class="note-formula">r = mv_&perp; / (qB) = (1.67 &times; 10&#8315;&sup2;&#8311; &times; 1.732 &times; 10&#8309;) / (1.6 &times; 10&#8315;&#185;&#8313; &times; 0.5) &approx; 3.62 &times; 10&#8315;&sup3; m = 3.62 mm</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Galvanometer Conversion</span>
          <p><strong>Problem:</strong> A galvanometer of coil resistance <span class="note-formula">15 &Omega;</span> shows full-scale deflection for <span class="note-formula">4 mA</span>. How do you convert it into an ammeter of range <span class="note-formula">0 to 6 A</span>?</p>
          <p><strong>Solution:</strong> Connect a low-resistance shunt in parallel: <span class="note-formula">S = I_g G / (I - I_g) = (0.004 &times; 15) / (6 - 0.004) = 0.06 / 5.996 &approx; 0.01 &Omega; (10 m&Omega;)</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Force Between Parallel Conductors</span>
          <p><strong>Problem:</strong> Two long parallel wires 4 cm apart carry currents <span class="note-formula">8 A</span> and <span class="note-formula">5 A</span> in the same direction. Find the force on a 10 cm section of either wire.</p>
          <p><strong>Solution:</strong> <span class="note-formula">F = (&mu;&#8320; I&#8321; I&#8322; L) / (2&pi;d) = (2 &times; 10&#8315;&#8311; &times; 8 &times; 5 &times; 0.10) / 0.04 = 2 &times; 10&#8315;&#8309; N</span> (attractive).</p>
        </div>

        <h2>5. Common Mistakes & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>In <span class="note-formula">&tau; = NIAB sin&theta;</span>, <span class="note-formula">&theta;</span> is the angle between the <strong>normal to the coil</strong> and <span class="note-formula">B</span>. If the problem gives the angle <span class="note-formula">&alpha;</span> between the <em>plane of the coil</em> and <span class="note-formula">B</span>, use <span class="note-formula">cos&alpha;</span> instead of <span class="note-formula">sin&alpha;</span>! In a moving coil galvanometer, radial magnetic field keeps <span class="note-formula">&theta; = 90&deg;</span> so deflection is linear with current.</p>
        </div>
      `,
      questions: [
        {
          text: "A charged particle moves in a uniform magnetic field with velocity perpendicular to the field. Which quantity remains constant?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kinetic energy of the particle" },
            { id: "b", text: "Velocity vector of the particle" },
            { id: "c", text: "Speed of the particle" },
            { id: "d", text: "Angular frequency ω = qB/m" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Magnetic force is perpendicular to velocity, so work done is zero. Thus speed and kinetic energy stay constant while velocity direction continuously changes. ω = qB/m is also constant.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "To convert a galvanometer of resistance G into a voltmeter of range V, one connects:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A low resistance in parallel" },
            { id: "b", text: "A high resistance in series" },
            { id: "c", text: "A low resistance in series" },
            { id: "d", text: "A high resistance in parallel" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "A voltmeter must draw minimal current, so a high resistance R = V/I_g - G is connected in series with the galvanometer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A proton and an alpha particle enter a uniform magnetic field perpendicularly with the same speed. What is the ratio of their circular radii r_p : r_α?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 : 2" },
            { id: "b", text: "2 : 1" },
            { id: "c", text: "1 : 4" },
            { id: "d", text: "1 : 1" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "r = mv/(qB). For alpha particle, m_α = 4 m_p and q_α = 2 q_p, so r_α = (4/2) r_p = 2 r_p. Thus r_p : r_α = 1 : 2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Two parallel wires carrying currents in opposite directions attract each other.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Parallel currents in the same direction attract, whereas anti-parallel (opposite) currents repel each other.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Magnetism and Matter",
      description:
        "NCERT Ch. 5 — Bar magnet as equivalent solenoid, magnetic dipole field & energy, Gauss's law in magnetism, magnetisation, susceptibility, and dia-, para-, and ferromagnetic materials.",
      htmlContent: `
        <h2>1. Learning Objectives & Magnetic Dipole Equivalence</h2>
        <p>Unlike electric charges, isolated magnetic monopoles do not exist. A bar magnet behaves identically to a current-carrying solenoid at large distances, allowing direct analogy with electric dipoles.</p>
        <ul>
          <li>Compare electrostatic dipole formulas with magnetostatic bar-magnet formulas.</li>
          <li>Apply <strong>Gauss's Law for Magnetism</strong> (<span class="note-formula">&oint; B &middot; dA = 0</span>).</li>
          <li>Distinguish diamagnetic, paramagnetic, and ferromagnetic materials using magnetic susceptibility <span class="note-formula">&chi;</span> and Curie's Law.</li>
        </ul>

        <h2>2. Bar Magnet, Gauss's Law & Material Properties</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Magnetostatic Equivalents & Constants</span>
          <ul>
            <li><strong>Dipole Moment of Bar Magnet:</strong> <span class="note-formula">m = q_m &middot; 2l</span> (for solenoid: <span class="note-formula">m = N I A</span>, unit: <span class="note-formula">A&middot;m&sup2;</span> or <span class="note-formula">J/T</span>).</li>
            <li><strong>Axial Field (r &gt;&gt; l):</strong> <span class="note-formula">B_axial = (&mu;&#8320; / 4&pi;) &middot; (2m / r&sup3;)</span>.</li>
            <li><strong>Equatorial Field (r &gt;&gt; l):</strong> <span class="note-formula">B_eq = (&mu;&#8320; / 4&pi;) &middot; (m / r&sup3;)</span>.</li>
            <li><strong>Torque & Potential Energy:</strong> <span class="note-formula">&tau; = mB sin&theta;</span>; <span class="note-formula">U = -mB cos&theta;</span>.</li>
            <li><strong>Gauss's Law in Magnetism:</strong> <span class="note-formula">&Phi;_B = &oint; B &middot; dA = 0</span> (magnetic field lines always form closed continuous loops).</li>
            <li><strong>Magnetisation & Permeability:</strong> <span class="note-formula">B = &mu;&#8320;(H + M)</span>, <span class="note-formula">M = &chi;H</span>, <span class="note-formula">&mu;_r = 1 + &chi;</span>, <span class="note-formula">&mu; = &mu;&#8320;&mu;_r</span>.</li>
          </ul>
        </div>

        <h2>3. Comparison of Dia-, Para-, and Ferromagnetic Materials</h2>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Diamagnetic</th>
              <th>Paramagnetic</th>
              <th>Ferromagnetic</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Susceptibility <span class="note-formula">&chi;</span></td>
              <td>Small &amp; Negative (<span class="note-formula">-1 &le; &chi; &lt; 0</span>)</td>
              <td>Small &amp; Positive (<span class="note-formula">0 &lt; &chi; &lt;&lt; 1</span>)</td>
              <td>Very Large &amp; Positive (<span class="note-formula">&chi; &gt;&gt; 10&sup3;</span>)</td>
            </tr>
            <tr>
              <td>Relative Permeability <span class="note-formula">&mu;_r</span></td>
              <td><span class="note-formula">0 &le; &mu;_r &lt; 1</span></td>
              <td><span class="note-formula">&mu;_r &gt; 1</span> (slightly)</td>
              <td><span class="note-formula">&mu;_r &gt;&gt; 1</span></td>
            </tr>
            <tr>
              <td>Behaviour in Non-uniform B</td>
              <td>Moves from stronger to weaker field</td>
              <td>Moves from weaker to stronger field</td>
              <td>Strongly pulled toward stronger field</td>
            </tr>
            <tr>
              <td>Temperature Effect</td>
              <td>Independent of T</td>
              <td>Curie's Law: <span class="note-formula">&chi; = C / T</span></td>
              <td>Becomes paramagnetic above Curie temp <span class="note-formula">T_c</span></td>
            </tr>
            <tr>
              <td>Examples</td>
              <td>Bi, Cu, Water, Superconductors (<span class="note-formula">&chi; = -1</span>)</td>
              <td>Al, Na, O&#8322;, CuCl&#8322;</td>
              <td>Fe, Co, Ni, Alnico</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Bar Magnet Torque & Work</span>
          <p><strong>Problem:</strong> A short bar magnet of magnetic moment <span class="note-formula">0.48 J/T</span> is placed in a uniform magnetic field of <span class="note-formula">0.15 T</span> at <span class="note-formula">30&deg;</span>. Find the torque and the work required to rotate it from <span class="note-formula">30&deg;</span> to <span class="note-formula">90&deg;</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">&tau; = mB sin 30&deg; = 0.48 &times; 0.15 &times; 0.5 = 0.036 N&middot;m</span>. Work <span class="note-formula">W = mB(cos 30&deg; - cos 90&deg;) = 0.072 &times; 0.866 = 0.0624 J</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Susceptibility & Permeability</span>
          <p><strong>Problem:</strong> A solenoid has a core of relative permeability <span class="note-formula">400</span>. If its windings carry <span class="note-formula">2 A</span> with <span class="note-formula">1000 turns/m</span>, find <span class="note-formula">H</span>, <span class="note-formula">B</span>, and magnetisation <span class="note-formula">M</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">H = nI = 1000 &times; 2 = 2000 A/m</span>. <span class="note-formula">B = &mu;_r &mu;&#8320; H = 400 &times; 4&pi; &times; 10&#8315;&#8311; &times; 2000 &approx; 1.0 T</span>. <span class="note-formula">&chi; = &mu;_r - 1 = 399</span>, so <span class="note-formula">M = &chi;H = 399 &times; 2000 = 7.98 &times; 10&#8309; A/m</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Cutting a Bar Magnet</span>
          <p><strong>Problem:</strong> A bar magnet of magnetic moment <span class="note-formula">M</span> is cut into two equal halves (a) along its length and (b) perpendicular to its length. What is the magnetic moment of each piece?</p>
          <p><strong>Solution:</strong> (a) Cutting lengthwise halves pole strength (<span class="note-formula">q_m/2</span>) while length stays <span class="note-formula">2l</span> &rarr; <span class="note-formula">M' = M/2</span>. (b) Cutting transversely keeps pole strength <span class="note-formula">q_m</span> while halving length (<span class="note-formula">l</span>) &rarr; <span class="note-formula">M' = M/2</span>. In both cases, each half has moment <span class="note-formula">M/2</span>.</p>
        </div>

        <h2>5. Exam Revision Notes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Meissner Effect & Superconductors</span>
          <p>Superconductors are perfect diamagnets: they expel all magnetic field lines (<span class="note-formula">B = 0</span> inside), meaning <span class="note-formula">&mu;_r = 0</span> and <span class="note-formula">&chi; = -1</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "Which class of magnetic materials exhibits negative susceptibility and moves from stronger to weaker regions of a non-uniform magnetic field?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Paramagnetic" },
            { id: "b", text: "Ferromagnetic" },
            { id: "c", text: "Diamagnetic" },
            { id: "d", text: "Ferrimagnetic" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Diamagnetic substances have small negative susceptibility (-1 ≤ χ < 0) and are weakly repelled by magnetic fields.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "According to Gauss's Law for Magnetism, the net magnetic flux through any closed surface is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "μ₀ times enclosed pole strength" },
            { id: "b", text: "Always zero" },
            { id: "c", text: "Proportional to the surface area" },
            { id: "d", text: "Equal to μ₀ I" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Because isolated magnetic monopoles do not exist, as many field lines enter any closed surface as leave it, making total magnetic flux identically zero.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements about magnetic materials are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Paramagnetic susceptibility varies inversely with absolute temperature (Curie's Law)" },
            { id: "b", text: "Diamagnetic susceptibility increases strongly with temperature" },
            { id: "c", text: "Above the Curie temperature, a ferromagnet becomes paramagnetic" },
            { id: "d", text: "A superconductor has relative permeability μ_r = 0" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Diamagnetism is independent of temperature, so (b) is false. Curie's law (χ = C/T), Curie temperature transition, and μ_r = 0 for superconductors are all true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Soft iron is preferred over steel for making the core of an electromagnet because it has low retentivity and low coercivity.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Electromagnets require high permeability and low hysteresis loss (low retentivity and low coercivity) so they demagnetize quickly when current is switched off.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Electromagnetic Induction",
      description:
        "NCERT Ch. 6 — Magnetic flux, Faraday's laws, Lenz's law & energy conservation, motional EMF, self & mutual inductance, and AC generator.",
      htmlContent: `
        <h2>1. Learning Objectives & Faraday's Laws</h2>
        <p>Whenever the magnetic flux linked with a circuit changes, an electromotive force (EMF) is induced. This discovery by Faraday powers every electrical generator, transformer, and induction cooktop.</p>
        <ul>
          <li>State and apply <strong>Faraday's Laws</strong> and <strong>Lenz's Law</strong> (conservation of energy).</li>
          <li>Derive <strong>Motional EMF</strong> (<span class="note-formula">e = Blv</span>) for moving rods and rotating spokes.</li>
          <li>Derive <strong>Self-Inductance</strong> of a long solenoid and <strong>Mutual Inductance</strong> of two coaxial solenoids.</li>
        </ul>

        <h2>2. Flux, Lenz's Law & Inductance Formulas</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core EMI Laws & Equations</span>
          <ul>
            <li><strong>Magnetic Flux:</strong> <span class="note-formula">&Phi;_B = B &middot; A = BA cos&theta;</span> (Unit: Weber, <span class="note-formula">1 Wb = 1 T&middot;m&sup2;</span>).</li>
            <li><strong>Faraday-Lenz Law:</strong> <span class="note-formula">e = -N (d&Phi;_B / dt)</span>; Induced charge <span class="note-formula">q = -&Delta;&Phi;_B / R</span> (independent of time taken!).</li>
            <li><strong>Motional EMF (straight rod):</strong> <span class="note-formula">e = B l v</span> (when B, l, v are mutually perpendicular).</li>
            <li><strong>Rotating Rod in Uniform B:</strong> <span class="note-formula">e = (1/2) B &omega; l&sup2; = &pi; f B l&sup2;</span>.</li>
            <li><strong>Self-Inductance (L):</strong> <span class="note-formula">&Phi; = L I &rArr; e = -L(dI/dt)</span>. For solenoid: <span class="note-formula">L = &mu;&#8320; n&sup2; A l = &mu;&#8320; N&sup2; A / l</span>.</li>
            <li><strong>Energy Stored in Inductor:</strong> <span class="note-formula">U = (1/2) L I&sup2;</span>; Magnetic energy density <span class="note-formula">u_B = B&sup2; / (2&mu;&#8320;)</span>.</li>
            <li><strong>Mutual Inductance (M):</strong> <span class="note-formula">M&#8321;&#8322; = M&#8322;&#8321; = &mu;&#8320; n&#8321; n&#8322; &pi; r&#8321;&sup2; l</span>; Maximum coupling <span class="note-formula">M = k&radic;(L&#8321;L&#8322;)</span>.</li>
          </ul>
        </div>

        <h2>3. Three Ways to Change Flux & AC Generator</h2>
        <p>Since <span class="note-formula">&Phi; = NBA cos(&omega;t)</span> in an AC generator rotating at angular speed <span class="note-formula">&omega; = 2&pi;f</span>:</p>
        <p><span class="note-formula">e = -d&Phi;/dt = NBA&omega; sin(&omega;t) = e&#8320; sin(&omega;t)</span>, where peak EMF <span class="note-formula">e&#8320; = NBA&omega;</span>.</p>
        <table>
          <thead>
            <tr>
              <th>Quantity</th>
              <th>Formula</th>
              <th>SI Unit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Inductance (Self L / Mutual M)</td>
              <td><span class="note-formula">&Phi;/I</span> or <span class="note-formula">|e| / |dI/dt|</span></td>
              <td>Henry (H)</td>
            </tr>
            <tr>
              <td>Motional Power Dissipated</td>
              <td><span class="note-formula">P = Fv = B&sup2;l&sup2;v&sup2;/R = e&sup2;/R</span></td>
              <td>Watt (W)</td>
            </tr>
            <tr>
              <td>Series Inductors (no coupling)</td>
              <td><span class="note-formula">L_s = L&#8321; + L&#8322;</span></td>
              <td>Henry (H)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Rotating Wheel Spokes</span>
          <p><strong>Problem:</strong> A metallic wheel with 10 spokes each 0.5 m long rotates at <span class="note-formula">120 rpm</span> perpendicular to Earth's horizontal magnetic field <span class="note-formula">0.4 G (0.4 &times; 10&#8315;&#8308; T)</span>. Find the induced EMF between the axle and rim.</p>
          <p><strong>Solution:</strong> Frequency <span class="note-formula">f = 120/60 = 2 rps</span>; <span class="note-formula">&omega; = 2&pi;f = 4&pi; rad/s</span>. Each spoke acts as a battery of identical EMF connected in parallel! So <span class="note-formula">e = (1/2)B&omega;l&sup2; = 0.5 &times; 0.4 &times; 10&#8315;&#8308; &times; 4&pi; &times; (0.5)&sup2; = 6.28 &times; 10&#8315;&#8309; V</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Mutual Induction EMF</span>
          <p><strong>Problem:</strong> Current in a primary coil drops from <span class="note-formula">5 A</span> to <span class="note-formula">0 A</span> in <span class="note-formula">0.01 s</span>, inducing <span class="note-formula">150 V</span> in the secondary coil. Find mutual inductance and energy stored if <span class="note-formula">L&#8321; = 0.2 H</span> initially.</p>
          <p><strong>Solution:</strong> <span class="note-formula">M = |e| / |dI/dt| = 150 / (5 / 0.01) = 150 / 500 = 0.3 H</span>. Initial energy in primary <span class="note-formula">U = (1/2)L&#8321;I&sup2; = 0.5 &times; 0.2 &times; 25 = 2.5 J</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Induced Charge</span>
          <p><strong>Problem:</strong> A 50-turn coil of area <span class="note-formula">0.02 m&sup2;</span> and resistance <span class="note-formula">10 &Omega;</span> is flipped by <span class="note-formula">180&deg;</span> in a <span class="note-formula">0.5 T</span> field. Find the total charge flowing.</p>
          <p><strong>Solution:</strong> <span class="note-formula">&Delta;&Phi; = NBA cos 0&deg; - NBA cos 180&deg; = 2NBA = 2 &times; 50 &times; 0.5 &times; 0.02 = 1 Wb</span>. Charge <span class="note-formula">q = &Delta;&Phi;/R = 1/10 = 0.1 C</span>.</p>
        </div>

        <h2>5. Common Mistakes & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Lenz's Law & Right-Hand Check</span>
          <p>Lenz's law states that induced current opposes the <em>cause</em> (change in flux), NOT the magnetic field itself. If flux is decreasing, induced field supports the existing B to keep flux constant.</p>
        </div>
      `,
      questions: [
        {
          text: "Lenz's law is a direct consequence of the law of conservation of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Charge" },
            { id: "b", text: "Linear momentum" },
            { id: "c", text: "Energy" },
            { id: "d", text: "Angular momentum" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Mechanical work done against the opposing magnetic force due to induced current converts into electrical energy, upholding conservation of energy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The self-inductance of a long air-core solenoid of length l, cross-sectional area A, and total turns N is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "μ₀ N A / l" },
            { id: "b", text: "μ₀ N² A / l" },
            { id: "c", text: "μ₀ N² l / A" },
            { id: "d", text: "μ₀ N A l" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "B = μ₀(N/l)I, so total flux NΦ = N(BA) = (μ₀N²A/l)I. Comparing with NΦ = LI gives L = μ₀N²A/l.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A coil of resistance R has magnetic flux changing from Φ₁ to Φ₂ in time Δt. Which statements are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Magnitude of average induced EMF depends on Δt" },
            { id: "b", text: "Total induced charge Δq = |Φ₂ - Φ₁|/R is independent of Δt" },
            { id: "c", text: "Heat dissipated in the coil is independent of Δt" },
            { id: "d", text: "If the circuit is open, EMF is still induced though current is zero" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Average EMF = ΔΦ/Δt depends on Δt, while Δq = ΔΦ/R is independent of Δt. Heat H = (ΔΦ)²/(RΔt) DOES depend on Δt. EMF exists even in an open circuit.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Increasing the number of spokes in a conducting wheel rotating perpendicular to a uniform magnetic field increases the EMF between the axle and rim.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "All spokes connect between the same two terminals (axle and rim) in parallel, so net EMF remains (1/2)Bωl² regardless of spoke count.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Alternating Current",
      description:
        "NCERT Ch. 7 — RMS & peak values, AC through R, L, C, series LCR phasor impedance, resonance, quality factor, power factor, wattless current, and transformers.",
      htmlContent: `
        <h2>1. Learning Objectives & AC Fundamentals</h2>
        <p>Alternating voltage <span class="note-formula">v = V_m sin(&omega;t)</span> drives modern power grids because transformers can step AC voltages up or down efficiently. Phasor diagrams simplify tracking phase shifts between voltage and current across inductors and capacitors.</p>
        <ul>
          <li>Relate peak and RMS values (<span class="note-formula">I_rms = I_m / &radic;2</span>).</li>
          <li>Derive impedance <span class="note-formula">Z</span>, phase angle <span class="note-formula">&phi;</span>, and resonance frequency <span class="note-formula">&omega;&#8320;</span> for a series LCR circuit.</li>
          <li>Compute average power, power factor <span class="note-formula">cos&phi;</span>, wattless current, and transformer efficiency.</li>
        </ul>

        <h2>2. Pure Elements & Series LCR Phasor Derivation</h2>
        <table>
          <thead>
            <tr>
              <th>Circuit Element</th>
              <th>Opposition / Reactance</th>
              <th>Phase of Current vs Voltage</th>
              <th>Average Power</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Pure Resistor R</td>
              <td><span class="note-formula">R</span> (freq-independent)</td>
              <td>In phase (<span class="note-formula">&phi; = 0&deg;</span>)</td>
              <td><span class="note-formula">V_rms I_rms</span></td>
            </tr>
            <tr>
              <td>Pure Inductor L</td>
              <td><span class="note-formula">X_L = &omega;L = 2&pi;fL</span></td>
              <td>Lags voltage by <span class="note-formula">&pi;/2</span></td>
              <td><span class="note-formula">0</span> (wattless)</td>
            </tr>
            <tr>
              <td>Pure Capacitor C</td>
              <td><span class="note-formula">X_C = 1/(&omega;C) = 1/(2&pi;fC)</span></td>
              <td>Leads voltage by <span class="note-formula">&pi;/2</span></td>
              <td><span class="note-formula">0</span> (wattless)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Series LCR Impedance, Resonance & Power</span>
          <ul>
            <li><strong>Resultant Voltage Phasor:</strong> <span class="note-formula">V_m = &radic;[V_R&sup2; + (V_L - V_C)&sup2;]</span>.</li>
            <li><strong>Impedance:</strong> <span class="note-formula">Z = &radic;[R&sup2; + (X_L - X_C)&sup2;]</span>; Phase angle <span class="note-formula">tan&phi; = (X_L - X_C) / R</span>.</li>
            <li><strong>Series Resonance:</strong> Occurs when <span class="note-formula">X_L = X_C &rArr; &omega;&#8320; = 1 / &radic;(LC)</span>. Here <span class="note-formula">Z_min = R</span>, current <span class="note-formula">I_max = V/R</span>, and <span class="note-formula">cos&phi; = 1</span>.</li>
            <li><strong>Quality Factor (Sharpness):</strong> <span class="note-formula">Q = (&omega;&#8320;L)/R = (1/R)&radic;(L/C)</span>.</li>
            <li><strong>Average Power:</strong> <span class="note-formula">P = V_rms I_rms cos&phi;</span>, where <span class="note-formula">cos&phi; = R/Z</span> is the power factor.</li>
            <li><strong>Ideal Transformer:</strong> <span class="note-formula">V_s / V_p = N_s / N_p = I_p / I_s</span>. Core losses: flux leakage, copper (<span class="note-formula">I&sup2;R</span>), eddy current (minimized by laminated core), hysteresis (soft iron core).</li>
          </ul>
        </div>

        <h2>3. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Series LCR Impedance & Power</span>
          <p><strong>Problem:</strong> A <span class="note-formula">200 V, 50 Hz</span> AC source is connected across <span class="note-formula">R = 30 &Omega;</span>, <span class="note-formula">X_L = 80 &Omega;</span>, and <span class="note-formula">X_C = 40 &Omega;</span> in series. Find Z, RMS current, power factor, and active power.</p>
          <p><strong>Solution:</strong> <span class="note-formula">Z = &radic;[30&sup2; + (80 - 40)&sup2;] = &radic;(900 + 1600) = 50 &Omega;</span>. <span class="note-formula">I_rms = 200 / 50 = 4 A</span>. Power factor <span class="note-formula">cos&phi; = R/Z = 30/50 = 0.6</span>. Power <span class="note-formula">P = V_rms I_rms cos&phi; = 200 &times; 4 &times; 0.6 = 480 W</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Resonance & Q-Factor</span>
          <p><strong>Problem:</strong> A series LCR circuit has <span class="note-formula">L = 2 H</span>, <span class="note-formula">C = 32 &mu;F</span>, and <span class="note-formula">R = 10 &Omega;</span>. Find the resonant angular frequency and Q-value.</p>
          <p><strong>Solution:</strong> <span class="note-formula">&omega;&#8320; = 1 / &radic;(2 &times; 32 &times; 10&#8315;&#8310;) = 1 / (8 &times; 10&#8315;&sup3;) = 125 rad/s</span>. Quality factor <span class="note-formula">Q = &omega;&#8320;L / R = (125 &times; 2) / 10 = 25</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Step-Down Transformer</span>
          <p><strong>Problem:</strong> A transformer with <span class="note-formula">N_p = 4000</span> and <span class="note-formula">N_s = 200</span> is connected to a <span class="note-formula">2200 V</span> line. If secondary draws <span class="note-formula">10 A</span> at 90% efficiency, find <span class="note-formula">V_s</span> and <span class="note-formula">I_p</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">V_s = V_p (N_s/N_p) = 2200 &times; (200/4000) = 110 V</span>. Output power <span class="note-formula">P_out = 110 &times; 10 = 1100 W</span>. Input power <span class="note-formula">P_in = P_out / 0.9 = 1222.2 W &rArr; I_p = 1222.2 / 2200 = 0.556 A</span>.</p>
        </div>

        <h2>5. Common Mistakes & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>An AC voltmeter or ammeter always reads <strong>RMS</strong> values, NOT peak values. Also, at resonance in a series LCR circuit, <span class="note-formula">V_L</span> and <span class="note-formula">V_C</span> individually can be much larger than the source voltage <span class="note-formula">V</span> (by a factor of Q), even though <span class="note-formula">V_L - V_C = 0</span>!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Alternating Current — Phasor & Transformer Quick Sheet",
          description: "Quick revision of reactance, resonance, power factor, and transformer loss remedies.",
          htmlContent: `
            <h2>AC & Transformer Cheat Sheet</h2>
            <ul>
              <li><span class="note-formula">V_rms = V_0 / &radic;2 &approx; 0.707 V_0</span>; <span class="note-formula">V_avg (half cycle) = 2V_0 / &pi; &approx; 0.637 V_0</span></li>
              <li>Resonance: <span class="note-formula">f_0 = 1 / (2&pi;&radic;(LC))</span>, <span class="note-formula">Z = R</span>, <span class="note-formula">cos&phi; = 1</span></li>
              <li>Wattless current component: <span class="note-formula">I_rms sin&phi;</span></li>
              <li>Transformer losses: Laminated core &rarr; reduces eddy currents; Soft iron &rarr; reduces hysteresis; Thick copper wire &rarr; reduces Joule heating.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "In a series LCR circuit at resonance, which of the following holds true?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Inductive reactance X_L equals capacitive reactance X_C" },
            { id: "b", text: "Impedance Z equals resistance R (minimum)" },
            { id: "c", text: "Power factor cos φ equals 1" },
            { id: "d", text: "Current lags voltage by 90°" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "At resonance X_L = X_C, so Z = R (minimum), current is maximum and in phase with voltage (φ = 0, cos φ = 1).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the peak voltage of a standard 220 V AC household supply?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "220 V" },
            { id: "b", text: "311 V" },
            { id: "c", text: "155.5 V" },
            { id: "d", text: "440 V" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Household rating 220 V is RMS voltage. Peak voltage V_0 = V_rms * √2 = 220 * 1.414 ≈ 311 V.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is the core of a transformer laminated using thin insulated sheets of soft iron?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To reduce flux leakage" },
            { id: "b", text: "To reduce copper resistance" },
            { id: "c", text: "To reduce eddy current losses" },
            { id: "d", text: "To increase frequency of AC" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Laminating the core increases resistance perpendicular to the laminations, breaking up circulating eddy current loops and minimizing eddy current heat loss.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: A capacitor blocks direct current (DC) in steady state while allowing alternating current (AC) to pass.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Since X_C = 1/(2πfC), for DC (f = 0) capacitive reactance is infinite (blocks steady DC), whereas for AC (f > 0) X_C is finite.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Electromagnetic Waves",
      description:
        "NCERT Ch. 8 — Maxwell's displacement current, Ampere-Maxwell law, transverse nature and properties of EM waves, Poynting/energy density, and the complete electromagnetic spectrum.",
      htmlContent: `
        <h2>1. Learning Objectives & Displacement Current</h2>
        <p>James Clerk Maxwell discovered that not only do changing magnetic fields create electric fields (Faraday), but <strong>changing electric fields also create magnetic fields</strong>. This symmetry unified electricity, magnetism, and light as electromagnetic waves.</p>
        <ul>
          <li>Explain why Ampere's circuital law needed Maxwell's <strong>displacement current</strong> correction for a charging capacitor.</li>
          <li>State key wave properties: <span class="note-formula">c = 1/&radic;(&mu;&#8320;&epsilon;&#8320;)</span>, <span class="note-formula">E&#8320;/B&#8320; = c</span>, and equal electric/magnetic energy densities.</li>
          <li>Order the entire electromagnetic spectrum by wavelength/frequency and identify sources and applications of each band.</li>
        </ul>

        <h2>2. Displacement Current & EM Wave Equations</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Maxwell's Equations & Wave Parameters</span>
          <ul>
            <li><strong>Displacement Current:</strong> <span class="note-formula">I_d = &epsilon;&#8320; (d&Phi;_E / dt)</span>. Inside a charging parallel-plate capacitor, conduction current <span class="note-formula">I_c</span> outside equals displacement current <span class="note-formula">I_d</span> between the plates!</li>
            <li><strong>Ampere-Maxwell Law:</strong> <span class="note-formula">&oint; B &middot; dl = &mu;&#8320;(I_c + &epsilon;&#8320; d&Phi;_E/dt)</span>.</li>
            <li><strong>Wave Equations (propagating along +x):</strong> <span class="note-formula">E_y = E&#8320; sin(kx - &omega;t)</span>, <span class="note-formula">B_z = B&#8320; sin(kx - &omega;t)</span> (in phase, mutually perpendicular, direction along <span class="note-formula">E &times; B</span>).</li>
            <li><strong>Speed & Field Ratio:</strong> <span class="note-formula">c = &omega;/k = 1/&radic;(&mu;&#8320;&epsilon;&#8320;) = E&#8320;/B&#8320; = 3 &times; 10&#8312; m/s</span>; in a medium: <span class="note-formula">v = c / &radic;(&mu;_r &epsilon;_r)</span>.</li>
            <li><strong>Energy Density & Momentum:</strong> <span class="note-formula">u_E = (1/2)&epsilon;&#8320;E&sup2; = u_B = B&sup2;/(2&mu;&#8320;)</span>; Total <span class="note-formula">u_avg = (1/2)&epsilon;&#8320;E&#8320;&sup2;</span>; Radiation momentum <span class="note-formula">p = U / c</span> (total absorption).</li>
          </ul>
        </div>

        <h2>3. The Electromagnetic Spectrum</h2>
        <table>
          <thead>
            <tr>
              <th>Band (Decreasing &lambda;)</th>
              <th>Wavelength Range</th>
              <th>Production / Source</th>
              <th>Key Applications</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Radio Waves</td>
              <td><span class="note-formula">&gt; 0.1 m</span></td>
              <td>Oscillating LC circuits / accelerated charges in antennas</td>
              <td>AM/FM radio, TV, cellular communication</td>
            </tr>
            <tr>
              <td>Microwaves</td>
              <td><span class="note-formula">0.1 m to 1 mm</span></td>
              <td>Klystron, Magnetron, Gunn diodes</td>
              <td>RADAR, satellite links, microwave ovens (water resonance)</td>
            </tr>
            <tr>
              <td>Infrared (IR)</td>
              <td><span class="note-formula">1 mm to 700 nm</span></td>
              <td>Hot bodies, molecular vibrations</td>
              <td>Night vision, remote controls, greenhouse warmth</td>
            </tr>
            <tr>
              <td>Visible Light</td>
              <td><span class="note-formula">700 nm to 400 nm</span></td>
              <td>Atomic outer-electron transitions</td>
              <td>Human vision, optical fibres, photography</td>
            </tr>
            <tr>
              <td>Ultraviolet (UV)</td>
              <td><span class="note-formula">400 nm to 1 nm</span></td>
              <td>Special lamps, very hot bodies (Sun), welding arcs</td>
              <td>LASIK eye surgery, water purifiers, absorbed by ozone</td>
            </tr>
            <tr>
              <td>X-Rays</td>
              <td><span class="note-formula">1 nm to 10&#8315;&sup3; nm</span></td>
              <td>Bombarding high-Z metal target with fast electrons</td>
              <td>Medical diagnostics, crystallography</td>
            </tr>
            <tr>
              <td>Gamma Rays</td>
              <td><span class="note-formula">&lt; 10&#8315;&sup3; nm</span></td>
              <td>Radioactive nuclear decay</td>
              <td>Radiotherapy (cancer treatment), food sterilization</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Displacement Current in a Capacitor</span>
          <p><strong>Problem:</strong> A parallel-plate capacitor with circular plates of radius <span class="note-formula">12 cm</span> and separation <span class="note-formula">5 mm</span> is charged by a steady current <span class="note-formula">0.15 A</span>. Find the rate of change of potential difference <span class="note-formula">dV/dt</span> between the plates.</p>
          <p><strong>Solution:</strong> <span class="note-formula">C = &epsilon;&#8320;A/d = 8.854 &times; 10&#8315;&#185;&sup2; &times; &pi;(0.12)&sup2; / 0.005 &approx; 80.1 pF</span>. Since <span class="note-formula">I_d = I_c = C(dV/dt)</span>, <span class="note-formula">dV/dt = 0.15 / (80.1 &times; 10&#8315;&#185;&sup2;) &approx; 1.87 &times; 10&#8313; V/s</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Magnetic Field Amplitude & Direction</span>
          <p><strong>Problem:</strong> In a plane EM wave, <span class="note-formula">E_y = 60 sin(0.5 &times; 10&sup3; x + 1.5 &times; 10&sup1;&sup1; t) V/m</span>. Find the wavelength, frequency, amplitude <span class="note-formula">B&#8320;</span>, and direction of propagation.</p>
          <p><strong>Solution:</strong> The "+ " sign inside <span class="note-formula">(kx + &omega;t)</span> means propagation along <strong>-x axis</strong>. <span class="note-formula">k = 500 m&#8315;&sup1; &rArr; &lambda; = 2&pi;/500 = 1.26 cm</span>. <span class="note-formula">f = &omega;/(2&pi;) = 1.5 &times; 10&sup1;&sup1;/(2&pi;) &approx; 23.9 GHz</span>. <span class="note-formula">B&#8320; = E&#8320;/c = 60 / (3 &times; 10&#8312;) = 2 &times; 10&#8315;&#8311; T</span> (along -z so <span class="note-formula">E &times; B</span> points along -x).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Radiation Pressure Force</span>
          <p><strong>Problem:</strong> Light of energy flux <span class="note-formula">18 W/cm&sup2;</span> falls normally on a non-reflecting surface of area <span class="note-formula">20 cm&sup2;</span> for 30 minutes. Find total momentum delivered.</p>
          <p><strong>Solution:</strong> Total energy <span class="note-formula">U = I &middot; A &middot; t = 18 &times; 20 &times; (30 &times; 60) = 6.48 &times; 10&#8309; J</span>. Momentum delivered <span class="note-formula">p = U / c = 6.48 &times; 10&#8309; / (3 &times; 10&#8312;) = 2.16 &times; 10&#8315;&sup3; kg&middot;m/s</span>.</p>
        </div>

        <h2>5. Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistake</span>
          <p>Remember that <span class="note-formula">E</span> and <span class="note-formula">B</span> in an EM wave in vacuum are <strong>in phase</strong> (they reach maxima and zeroes simultaneously), NOT 90&deg; out of phase!</p>
        </div>
      `,
      questions: [
        {
          text: "Which of the following electromagnetic waves have wavelengths shorter than visible light?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Infrared rays" },
            { id: "b", text: "Ultraviolet rays" },
            { id: "c", text: "X-rays" },
            { id: "d", text: "Gamma rays" },
          ],
          correctAnswers: ["b", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Visible light spans 400-700 nm. UV (<400 nm), X-rays, and Gamma rays all have shorter wavelengths and higher frequencies than visible light.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An electromagnetic wave propagates along the +z direction with its electric field momentarily along +x. What is the direction of the magnetic field?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "+y" },
            { id: "b", text: "-y" },
            { id: "c", text: "+x" },
            { id: "d", text: "-z" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Propagation direction is along E × B. Since (+i) × (+j) = +k (+z), B must point along +y.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If the peak electric field of an EM wave in vacuum is 90 V/m, what is the peak magnetic field B₀?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 × 10⁻⁷ T" },
            { id: "b", text: "2.7 × 10¹⁰ T" },
            { id: "c", text: "3 × 10⁻⁸ T" },
            { id: "d", text: "9 × 10⁻⁷ T" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "B₀ = E₀ / c = 90 / (3 × 10⁸) = 3 × 10⁻⁷ T.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In a vacuum electromagnetic wave, the average energy density of the electric field equals the average energy density of the magnetic field.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Since E₀ = cB₀ and c² = 1/(μ₀ε₀), (1/4)ε₀E₀² = (1/4)B₀²/μ₀, meaning energy is shared equally between E and B fields.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Ray Optics and Optical Instruments",
      description:
        "NCERT Ch. 9 — Reflection at spherical mirrors, refraction & TIR, spherical surface refraction, Lensmaker's formula, combination of lenses, prism dispersion, and compound microscope & astronomical telescope.",
      htmlContent: `
        <h2>1. Learning Objectives & Sign Convention</h2>
        <p>Ray optics models light as rays travelling in straight lines through homogeneous media, bending at mirrors, lenses, and prisms. Using the <strong>New Cartesian Sign Convention</strong> consistently eliminates sign errors in every derivation and numerical.</p>
        <ul>
          <li>Apply mirror formula, magnification, and Snell's Law including <strong>Total Internal Reflection (TIR)</strong>.</li>
          <li>Derive the <strong>Lensmaker's Formula</strong> from refraction at two spherical surfaces.</li>
          <li>Derive the prism refractive index formula at minimum deviation and magnifying powers of microscopes and telescopes.</li>
        </ul>

        <h2>2. Derivations: Lensmaker's Formula & Prism Minimum Deviation</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Spherical Refraction & Lensmaker's Derivation</span>
          <p>Refraction at a single spherical surface (from <span class="note-formula">n&#8321;</span> to <span class="note-formula">n&#8322;</span>): <span class="note-formula">n&#8322;/v - n&#8321;/u = (n&#8322; - n&#8321;)/R</span>.</p>
          <ul>
            <li>At first surface (radius <span class="note-formula">R&#8321;</span>): <span class="note-formula">n&#8322;/v&#8321; - n&#8321;/u = (n&#8322; - n&#8321;)/R&#8321;</span>.</li>
            <li>At second surface (radius <span class="note-formula">R&#8322;</span>, object at <span class="note-formula">v&#8321;</span>): <span class="note-formula">n&#8321;/v - n&#8322;/v&#8321; = (n&#8321; - n&#8322;)/R&#8322;</span>.</li>
            <li>Adding both equations and setting <span class="note-formula">u = &infin; &rArr; v = f</span> yields the <strong>Lensmaker's Formula</strong>:</li>
          </ul>
          <p><span class="note-formula">1/f = (n&#8322;/n&#8321; - 1) (1/R&#8321; - 1/R&#8322;)</span></p>
        </div>

        <p><strong>Prism Formula:</strong> For prism angle <span class="note-formula">A</span>, <span class="note-formula">r&#8321; + r&#8322; = A</span> and deviation <span class="note-formula">&delta; = i + e - A</span>. At <strong>minimum deviation</strong> (<span class="note-formula">&delta; = &delta;_m</span>), <span class="note-formula">i = e</span> and <span class="note-formula">r&#8321; = r&#8322; = A/2</span>, giving:</p>
        <p><span class="note-formula">n = sin[(A + &delta;_m)/2] / sin(A/2)</span> (for thin prism: <span class="note-formula">&delta;_m = (n - 1)A</span>).</p>

        <h2>3. Mirrors, Lenses & Optical Instruments Summary</h2>
        <table>
          <thead>
            <tr>
              <th>System / Instrument</th>
              <th>Key Formula</th>
              <th>Important Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Spherical Mirror</td>
              <td><span class="note-formula">1/v + 1/u = 1/f</span>; <span class="note-formula">m = -v/u</span></td>
              <td>Concave <span class="note-formula">f &lt; 0</span>; Convex <span class="note-formula">f &gt; 0</span></td>
            </tr>
            <tr>
              <td>Total Internal Reflection</td>
              <td><span class="note-formula">sin(i_c) = n_rarer / n_denser</span></td>
              <td>Requires ray going denser &rarr; rarer with <span class="note-formula">i &gt; i_c</span></td>
            </tr>
            <tr>
              <td>Thin Lens Power & Contact</td>
              <td><span class="note-formula">P = 1/f(m)</span>; <span class="note-formula">1/f = 1/f&#8321; + 1/f&#8322;</span></td>
              <td>In dioptres (D); <span class="note-formula">P = P&#8321; + P&#8322;</span></td>
            </tr>
            <tr>
              <td>Compound Microscope</td>
              <td><span class="note-formula">M = (L / f_o)(1 + D / f_e)</span> (at D); <span class="note-formula">(L/f_o)(D/f_e)</span> (&infin;)</td>
              <td>Both <span class="note-formula">f_o</span> and <span class="note-formula">f_e</span> are small; <span class="note-formula">f_o &lt; f_e</span></td>
            </tr>
            <tr>
              <td>Astronomical Telescope</td>
              <td><span class="note-formula">M = (f_o / f_e)(1 + f_e / D)</span> (at D); <span class="note-formula">f_o / f_e</span> (&infin;)</td>
              <td>Normal tube length <span class="note-formula">L = f_o + f_e</span>; <span class="note-formula">f_o &gt;&gt; f_e</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Immersion of a Lens in Liquid</span>
          <p><strong>Problem:</strong> A double convex glass lens (<span class="note-formula">n_g = 1.5</span>) has focal length <span class="note-formula">20 cm</span> in air. Find its focal length when immersed in water (<span class="note-formula">n_w = 4/3</span>).</p>
          <p><strong>Solution:</strong> In air: <span class="note-formula">1/20 = (1.5 - 1)(1/R&#8321; - 1/R&#8322;) = 0.5 &middot; K &rArr; K = 1/10</span>. In water: <span class="note-formula">1/f_w = (1.5/(4/3) - 1) &middot; K = (9/8 - 1)(1/10) = 1/80 &rArr; f_w = +80 cm</span> (focal length increases 4 times!).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Prism Minimum Deviation</span>
          <p><strong>Problem:</strong> An equilateral glass prism (<span class="note-formula">A = 60&deg;</span>) produces minimum deviation <span class="note-formula">30&deg;</span>. Calculate its refractive index.</p>
          <p><strong>Solution:</strong> <span class="note-formula">n = sin[(60&deg; + 30&deg;)/2] / sin(60&deg;/2) = sin 45&deg; / sin 30&deg; = (1/&radic;2) / (1/2) = &radic;2 &approx; 1.414</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Astronomical Telescope</span>
          <p><strong>Problem:</strong> A refracting telescope has objective focal length <span class="note-formula">140 cm</span> and eyepiece focal length <span class="note-formula">5 cm</span>. Find magnifying power and tube length in normal adjustment.</p>
          <p><strong>Solution:</strong> In normal adjustment (final image at infinity), <span class="note-formula">M = f_o / f_e = 140 / 5 = 28</span>, and tube length <span class="note-formula">L = f_o + f_e = 140 + 5 = 145 cm</span>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Reflecting vs Refracting Telescopes</span>
          <p>Cassegrain reflecting telescopes use parabolic mirrors instead of large objective lenses, completely eliminating <strong>chromatic aberration</strong> and reducing spherical aberration while being lighter and easier to support.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Ray Optics — Lensmaker, Prism & Instrument Formula Sheet",
          description: "Quick revision table of signs, TIR, lens combinations, and optical instruments.",
          htmlContent: `
            <h2>Ray Optics Quick Reference</h2>
            <ul>
              <li>Apparent depth: <span class="note-formula">d_app = d_real / n</span></li>
              <li>Lensmaker: <span class="note-formula">1/f = (n_rel - 1)(1/R&#8321; - 1/R&#8322;)</span> (for equiconvex: <span class="note-formula">R&#8321; = +R, R&#8322; = -R</span>)</li>
              <li>Two lenses separated by <span class="note-formula">d</span>: <span class="note-formula">1/f = 1/f&#8321; + 1/f&#8322; - d/(f&#8321;f&#8322;)</span></li>
              <li>Prism: <span class="note-formula">n = sin[(A+&delta;_m)/2] / sin(A/2)</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A glass lens (n = 1.5) of focal length 15 cm in air is immersed in a liquid of refractive index 1.65. How does the lens behave in the liquid?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Remains converging with smaller focal length" },
            { id: "b", text: "Becomes a diverging lens" },
            { id: "c", text: "Acts as a plane glass plate (f = ∞)" },
            { id: "d", text: "Focal length stays 15 cm" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "By Lensmaker's formula, (n_lens/n_med - 1) = (1.5/1.65 - 1) becomes negative, reversing the sign of f and turning a convex lens into a diverging lens.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following phenomena rely on Total Internal Reflection (TIR)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Optical fibre communication" },
            { id: "b", text: "Brilliance of a cut diamond" },
            { id: "c", text: "Mirage in a desert" },
            { id: "d", text: "Rainbow formation by dispersion alone without internal reflection" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Optical fibres, diamond sparkle, and mirages are classic applications of TIR. Rainbows involve refraction, dispersion, and internal reflection.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "To increase the magnifying power of an astronomical telescope in normal adjustment, one should use:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Small focal length objective and large focal length eyepiece" },
            { id: "b", text: "Large focal length objective and small focal length eyepiece" },
            { id: "c", text: "Small focal lengths for both" },
            { id: "d", text: "Large focal lengths for both" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Magnifying power M = f_o / f_e, so M is large when objective focal length f_o is large and eyepiece focal length f_e is small.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: When light travels from air into glass, its frequency decreases while its wavelength stays constant.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Frequency depends solely on the source and remains unchanged during refraction; speed and wavelength both decrease by factor n.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Wave Optics",
      description:
        "NCERT Ch. 10 — Huygens' principle, reflection & refraction proofs, coherent sources, Young's Double Slit Experiment (YDSE), fringe width, single-slit diffraction, and intensity distribution.",
      htmlContent: `
        <h2>1. Learning Objectives & Huygens' Principle</h2>
        <p>Wave optics treats light as a transverse wave capable of <strong>interference</strong> and <strong>diffraction</strong>. Huygens' geometric construction successfully derives both Snell's Law of refraction and the law of reflection without particles.</p>
        <ul>
          <li>State Huygens' principle and verify laws of reflection and refraction using plane wavefronts.</li>
          <li>Derive fringe positions and fringe width <span class="note-formula">&beta; = &lambda;D/d</span> in <strong>Young's Double Slit Experiment (YDSE)</strong>.</li>
          <li>Compare interference fringes with <strong>Fraunhofer single-slit diffraction</strong> patterns.</li>
        </ul>

        <h2>2. Interference & YDSE Theory</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Interference Intensity & Fringe Conditions</span>
          <ul>
            <li><strong>Resultant Intensity:</strong> For two coherent waves of intensities <span class="note-formula">I&#8321;, I&#8322;</span> and phase difference <span class="note-formula">&phi;</span>: <span class="note-formula">I = I&#8321; + I&#8322; + 2&radic;(I&#8321;I&#8322;) cos&phi;</span>. If <span class="note-formula">I&#8321; = I&#8322; = I&#8320;</span>, <span class="note-formula">I = 4I&#8320; cos&sup2;(&phi;/2)</span>.</li>
            <li><strong>Intensity Extremes:</strong> <span class="note-formula">I_max = (&radic;I&#8321; + &radic;I&#8322;)&sup2;</span>; <span class="note-formula">I_min = (&radic;I&#8321; - &radic;I&#8322;)&sup2;</span>.</li>
            <li><strong>Constructive Interference (Bright):</strong> Path difference <span class="note-formula">&Delta;x = n&lambda;</span> (<span class="note-formula">n = 0, 1, 2...</span>); Position <span class="note-formula">y_n = n&lambda;D / d</span>.</li>
            <li><strong>Destructive Interference (Dark):</strong> Path difference <span class="note-formula">&Delta;x = (n - 1/2)&lambda;</span> (<span class="note-formula">n = 1, 2...</span>); Position <span class="note-formula">y_n = (2n - 1)&lambda;D / (2d)</span>.</li>
            <li><strong>Fringe Width:</strong> <span class="note-formula">&beta; = &lambda;D / d</span> (equal for bright and dark fringes); Angular fringe width <span class="note-formula">&theta; = &beta;/D = &lambda;/d</span>.</li>
          </ul>
        </div>

        <h2>3. Interference vs Single-Slit Diffraction</h2>
        <p>In Fraunhofer diffraction at a single slit of width <span class="note-formula">a</span>, secondary wavelets from the two halves cancel in pairs to produce <strong>minima</strong> at <span class="note-formula">a sin&theta; = n&lambda;</span> (<span class="note-formula">n = &plusmn;1, &plusmn;2...</span>) and secondary maxima at <span class="note-formula">a sin&theta; = (n + 1/2)&lambda;</span>.</p>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>YDSE Interference (2 Slits)</th>
              <th>Single-Slit Diffraction (width a)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Origin</td>
              <td>Superposition of waves from two distinct coherent slits</td>
              <td>Superposition of secondary wavelets within one wavefront</td>
            </tr>
            <tr>
              <td>Fringe Width</td>
              <td>All fringes have equal width <span class="note-formula">&beta; = &lambda;D/d</span></td>
              <td>Central maximum is twice as wide: <span class="note-formula">2&lambda;D/a</span></td>
            </tr>
            <tr>
              <td>Intensity of Maxima</td>
              <td>All bright fringes have equal intensity (<span class="note-formula">4I&#8320;</span>)</td>
              <td>Rapidly decreases away from central maximum</td>
            </tr>
            <tr>
              <td>Condition for Minima</td>
              <td><span class="note-formula">d sin&theta; = (2n - 1)&lambda;/2</span></td>
              <td><span class="note-formula">a sin&theta; = n&lambda;</span> (<span class="note-formula">n &ne; 0</span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — YDSE Fringe Width & Wavelength Shift</span>
          <p><strong>Problem:</strong> In YDSE, slits are <span class="note-formula">0.28 mm</span> apart and the screen is <span class="note-formula">1.4 m</span> away. The 4th bright fringe is at <span class="note-formula">1.2 cm</span> from the central maximum. Find the wavelength of light.</p>
          <p><strong>Solution:</strong> <span class="note-formula">y_4 = 4&lambda;D/d &rArr; &lambda; = (y_4 &middot; d) / (4D) = (1.2 &times; 10&#8315;&sup2; &times; 0.28 &times; 10&#8315;&sup3;) / (4 &times; 1.4) = 6 &times; 10&#8315;&#8311; m = 600 nm</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Intensity Ratio from Slit Widths</span>
          <p><strong>Problem:</strong> Two slits in YDSE have widths in ratio <span class="note-formula">9 : 1</span>. Find the ratio of maximum to minimum intensity in the interference pattern.</p>
          <p><strong>Solution:</strong> Intensity is proportional to slit width: <span class="note-formula">I&#8321;/I&#8322; = 9/1 &rArr; A&#8321;/A&#8322; = 3/1</span>. Thus <span class="note-formula">I_max / I_min = (A&#8321; + A&#8322;)&sup2; / (A&#8321; - A&#8322;)&sup2; = (3 + 1)&sup2; / (3 - 1)&sup2; = 16 / 4 = 4 : 1</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Single-Slit Central Maximum Width</span>
          <p><strong>Problem:</strong> Light of wavelength <span class="note-formula">500 nm</span> falls on a single slit of width <span class="note-formula">0.2 mm</span>. Find the linear width of the central maximum on a screen <span class="note-formula">2 m</span> away.</p>
          <p><strong>Solution:</strong> Width <span class="note-formula">W = 2&lambda;D / a = (2 &times; 500 &times; 10&#8315;&#8313; &times; 2) / (0.2 &times; 10&#8315;&sup3;) = 10&#8315;&sup2; m = 1 cm</span>.</p>
        </div>

        <h2>5. Common Mistakes & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Energy Conservation in Interference</span>
          <p>Interference does <strong>not</strong> violate conservation of energy: energy missing at dark minima is simply redistributed to bright maxima, keeping average intensity equal to <span class="note-formula">I&#8321; + I&#8322; = 2I&#8320;</span>. Also, immersing YDSE in water shrinks fringe width to <span class="note-formula">&beta;/n</span> because wavelength decreases.</p>
        </div>
      `,
      questions: [
        {
          text: "If the entire Young's Double Slit Experiment apparatus is immersed in water (n = 4/3), how does the fringe width β change?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Increases to (4/3)β" },
            { id: "b", text: "Decreases to (3/4)β" },
            { id: "c", text: "Remains unchanged" },
            { id: "d", text: "Fringes disappear completely" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In water, wavelength becomes λ' = λ/n = 3λ/4. Since β = λD/d, the fringe width decreases to (3/4)β.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a single-slit diffraction experiment, if the slit width is halved, the width of the central maximum:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Halves" },
            { id: "b", text: "Doubles" },
            { id: "c", text: "Quadruples" },
            { id: "d", text: "Remains same" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Central maximum width is 2λD/a, which is inversely proportional to slit width a. Halving a doubles the central maximum width.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which conditions are essential to obtain a sustained, observable interference pattern in YDSE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The two sources must be coherent (constant phase difference)" },
            { id: "b", text: "The two sources should emit waves of the same wavelength/frequency" },
            { id: "c", text: "Two independent sodium lamps must be used" },
            { id: "d", text: "The slit separation d should be small compared to screen distance D" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Two independent lamps emit light with randomly fluctuating phases and are incoherent. Coherent sources of identical frequency with small d give clear fringes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: According to Huygens' wave theory, when light refracts from air into glass, its speed decreases.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Huygens' proof of Snell's law shows n = v_air / v_glass > 1, confirming experimentally that light slows down in optically denser media.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Dual Nature of Radiation and Matter",
      description:
        "NCERT Ch. 11 — Electron emission, Hertz & Lenard observations, Einstein's photoelectric equation, stopping potential, photon properties, and de Broglie matter waves.",
      htmlContent: `
        <h2>1. Learning Objectives & Failure of Wave Theory</h2>
        <p>Classical wave theory predicted that photoelectric emission should occur at any frequency if light is intense enough and that kinetic energy should grow with intensity. Experiments proved the exact opposite—giving birth to quantum mechanics.</p>
        <ul>
          <li>Explain threshold frequency <span class="note-formula">&nu;&#8320;</span>, work function <span class="note-formula">&phi;&#8320;</span>, and stopping potential <span class="note-formula">V&#8320;</span>.</li>
          <li>Apply <strong>Einstein's Photoelectric Equation</strong> and interpret <span class="note-formula">V&#8320;</span> vs <span class="note-formula">&nu;</span> graphs.</li>
          <li>Calculate <strong>de Broglie wavelengths</strong> for electrons, protons, and macroscopic objects.</li>
        </ul>

        <h2>2. Einstein's Photoelectric Equation & de Broglie Waves</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Quantum Radiation & Matter-Wave Equations</span>
          <ul>
            <li><strong>Photon Energy & Momentum:</strong> <span class="note-formula">E = h&nu; = hc/&lambda;</span>; <span class="note-formula">p = h/&lambda; = E/c</span> (rest mass = 0).</li>
            <li><strong>Practical Shortcut:</strong> <span class="note-formula">E(eV) &approx; 1240 / &lambda;(nm) = 12400 / &lambda;(&Aring;)</span>.</li>
            <li><strong>Einstein's Equation:</strong> <span class="note-formula">K_max = h&nu; - &phi;&#8320; = h(&nu; - &nu;&#8320;)</span>, where <span class="note-formula">&phi;&#8320; = h&nu;&#8320;</span> is the work function.</li>
            <li><strong>Stopping Potential:</strong> <span class="note-formula">eV&#8320; = K_max &rArr; V&#8320; = (h/e)&nu; - &phi;&#8320;/e</span>. Slope of <span class="note-formula">V&#8320; vs &nu;</span> is universal (<span class="note-formula">h/e</span>), independent of the metal!</li>
            <li><strong>de Broglie Wavelength:</strong> <span class="note-formula">&lambda; = h/p = h/(mv) = h / &radic;(2mK) = h / &radic;(2mqV)</span>.</li>
            <li><strong>Electron Accelerated through V volts:</strong> <span class="note-formula">&lambda;_e = 1.227 / &radic;V nm = 12.27 / &radic;V &Aring;</span>.</li>
          </ul>
        </div>

        <h2>3. Photoelectric Experimental Dependencies</h2>
        <table>
          <thead>
            <tr>
              <th>Parameter Varied (<span class="note-formula">&nu; &gt; &nu;&#8320;</span>)</th>
              <th>Photocurrent / Saturation Current</th>
              <th>Stopping Potential (<span class="note-formula">V&#8320;</span>) &amp; <span class="note-formula">K_max</span></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Increase Light Intensity (fixed <span class="note-formula">&nu;</span>)</td>
              <td>Increases linearly (more photons &rarr; more electrons)</td>
              <td>Unchanged (energy per photon fixed)</td>
            </tr>
            <tr>
              <td>Increase Frequency <span class="note-formula">&nu;</span> (fixed intensity)</td>
              <td>Saturation current unchanged (same photon count if power constant, or drops slightly at fixed intensity)</td>
              <td>Increases linearly with <span class="note-formula">&nu;</span></td>
            </tr>
            <tr>
              <td>Change Metal (higher <span class="note-formula">&phi;&#8320;</span>)</td>
              <td>Requires higher <span class="note-formula">&nu;&#8320;</span> to emit</td>
              <td>Decreases; <span class="note-formula">V&#8320;-&nu;</span> graph shifts right with same slope <span class="note-formula">h/e</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Stopping Potential & Threshold Wavelength</span>
          <p><strong>Problem:</strong> Light of wavelength <span class="note-formula">310 nm</span> falls on potassium whose work function is <span class="note-formula">2.3 eV</span>. Find the maximum kinetic energy of photoelectrons and stopping potential.</p>
          <p><strong>Solution:</strong> Photon energy <span class="note-formula">E = 1240 / 310 = 4.0 eV</span>. <span class="note-formula">K_max = E - &phi;&#8320; = 4.0 - 2.3 = 1.7 eV</span>. Hence stopping potential <span class="note-formula">V&#8320; = 1.7 V</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — de Broglie Wavelength of Electron vs Proton</span>
          <p><strong>Problem:</strong> An electron is accelerated from rest through <span class="note-formula">100 V</span>. Find its de Broglie wavelength.</p>
          <p><strong>Solution:</strong> Using the electron shortcut: <span class="note-formula">&lambda; = 12.27 / &radic;100 = 1.227 &Aring; = 0.1227 nm</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Equal Kinetic Energy Wavelength Ratio</span>
          <p><strong>Problem:</strong> A proton and an alpha particle have the same kinetic energy. Find the ratio of their de Broglie wavelengths <span class="note-formula">&lambda;_p / &lambda;_&alpha;</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">&lambda; = h / &radic;(2mK) &prop; 1/&radic;m</span> (since K is equal). Because <span class="note-formula">m_&alpha; = 4m_p</span>, <span class="note-formula">&lambda;_p / &lambda;_&alpha; = &radic;(m_&alpha;/m_p) = &radic;4 = 2 : 1</span>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Time Lag & Slope Trap</span>
          <p>Photoelectric emission is instantaneous (<span class="note-formula">&lt; 10&#8315;&#8313; s</span>) with no time lag as long as <span class="note-formula">&nu; &ge; &nu;&#8320;</span>. On a <span class="note-formula">K_max vs &nu;</span> graph, the slope is <span class="note-formula">h</span>, whereas on a <span class="note-formula">V&#8320; vs &nu;</span> graph, the slope is <span class="note-formula">h/e</span>.</p>
        </div>
      `,
      questions: [
        {
          text: "On a graph plotting stopping potential V₀ (y-axis) against frequency ν (x-axis) for different photosensitive metals, the slope of the straight lines:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Depends on the work function of the metal" },
            { id: "b", text: "Equals h (Planck's constant)" },
            { id: "c", text: "Equals h/e and is the same for all metals" },
            { id: "d", text: "Increases with light intensity" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "From eV₀ = hν - φ₀, V₀ = (h/e)ν - φ₀/e. Thus the slope h/e is a universal constant independent of the metal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An electron, a proton, and an alpha particle are accelerated from rest through the same potential difference V. Which particle has the shortest de Broglie wavelength?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Electron" },
            { id: "b", text: "Proton" },
            { id: "c", text: "Alpha particle" },
            { id: "d", text: "All have the same wavelength" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "λ = h / √(2mqV). The alpha particle has the largest product mq (4m_p * 2e = 8 m_p e), so it has the shortest de Broglie wavelength.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If the intensity of monochromatic light (with ν > ν₀) falling on a photocell is doubled, which changes occur?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Number of photons incident per second doubles" },
            { id: "b", text: "Saturation photoelectric current doubles" },
            { id: "c", text: "Stopping potential V₀ doubles" },
            { id: "d", text: "Maximum kinetic energy of emitted electrons stays constant" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Doubling intensity at fixed frequency doubles photon flux and saturation current, while energy per photon (hν) and hence K_max and V₀ remain unchanged.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Photoelectric emission can occur below the threshold frequency if a very intense beam is shone for a long duration.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Below threshold frequency ν₀, individual photons have energy hν < φ₀ and cannot eject an electron regardless of intensity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Atoms",
      description:
        "NCERT Ch. 12 — Rutherford's alpha-scattering experiment, distance of closest approach, Bohr's postulates, radius/velocity/energy derivations, hydrogen spectral series, and de Broglie justification.",
      htmlContent: `
        <h2>1. Learning Objectives & Rutherford to Bohr</h2>
        <p>Rutherford's gold-foil alpha-particle scattering revealed that an atom's positive charge and nearly all its mass reside in a tiny dense nucleus (<span class="note-formula">~10&#8315;&#185;&#8308; m</span>). Niels Bohr stabilized this planetary atom using quantized angular momentum.</p>
        <ul>
          <li>Compute <strong>distance of closest approach</strong> and impact parameter in Rutherford scattering.</li>
          <li>Derive Bohr's quantized orbital radius <span class="note-formula">r_n</span>, speed <span class="note-formula">v_n</span>, and total energy <span class="note-formula">E_n</span> for hydrogen-like atoms.</li>
          <li>Identify all spectral series of hydrogen (Lyman, Balmer, Paschen, Brackett, Pfund) and explain Bohr's quantization via de Broglie standing waves.</li>
        </ul>

        <h2>2. Bohr's Quantization & Derivations</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Bohr Model Equations (Hydrogen-Like Ion, Atomic Number Z)</span>
          <ul>
            <li><strong>Postulate 1 (Centripetal Force):</strong> <span class="note-formula">mv&sup2;/r = kZe&sup2;/r&sup2;</span>.</li>
            <li><strong>Postulate 2 (Angular Momentum):</strong> <span class="note-formula">L = mvr = nh / (2&pi;)</span> (<span class="note-formula">n = 1, 2, 3...</span>).</li>
            <li><strong>Postulate 3 (Transition Photon):</strong> <span class="note-formula">h&nu; = E_i - E_f</span>.</li>
            <li><strong>Orbital Radius:</strong> <span class="note-formula">r_n = (&epsilon;&#8320; h&sup2; n&sup2;) / (&pi; m Z e&sup2;) = 0.529 &middot; (n&sup2;/Z) &Aring;</span>.</li>
            <li><strong>Orbital Speed:</strong> <span class="note-formula">v_n = (Z e&sup2;) / (2&epsilon;&#8320; h n) = (2.18 &times; 10&#8310;) &middot; (Z/n) m/s</span>.</li>
            <li><strong>Energy Levels:</strong> <span class="note-formula">K = -E_total</span> and <span class="note-formula">U = 2 E_total</span>, with <span class="note-formula">E_n = -13.6 &middot; (Z&sup2;/n&sup2;) eV</span>.</li>
            <li><strong>de Broglie Explanation:</strong> Circumference holds an integer number of electron wavelengths: <span class="note-formula">2&pi;r_n = n&lambda; = nh/(mv) &rArr; mvr = nh/(2&pi;)</span>.</li>
          </ul>
        </div>

        <h2>3. Hydrogen Spectral Series (<span class="note-formula">1/&lambda; = R (1/n_f&sup2; - 1/n_i&sup2;)</span>)</h2>
        <p>Rydberg constant <span class="note-formula">R = 1.097 &times; 10&#8311; m&#8315;&sup1;</span>.</p>
        <table>
          <thead>
            <tr>
              <th>Series</th>
              <th>Lower State (<span class="note-formula">n_f</span>)</th>
              <th>Upper States (<span class="note-formula">n_i</span>)</th>
              <th>EM Spectrum Region</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Lyman</td>
              <td><span class="note-formula">1</span></td>
              <td><span class="note-formula">2, 3, 4...</span></td>
              <td>Ultraviolet (UV)</td>
            </tr>
            <tr>
              <td>Balmer</td>
              <td><span class="note-formula">2</span></td>
              <td><span class="note-formula">3, 4, 5...</span></td>
              <td>Visible</td>
            </tr>
            <tr>
              <td>Paschen</td>
              <td><span class="note-formula">3</span></td>
              <td><span class="note-formula">4, 5, 6...</span></td>
              <td>Near Infrared</td>
            </tr>
            <tr>
              <td>Brackett &amp; Pfund</td>
              <td><span class="note-formula">4</span> &amp; <span class="note-formula">5</span></td>
              <td><span class="note-formula">5, 6...</span> &amp; <span class="note-formula">6, 7...</span></td>
              <td>Infrared / Far Infrared</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Distance of Closest Approach</span>
          <p><strong>Problem:</strong> A <span class="note-formula">5 MeV</span> alpha particle heads straight toward a gold nucleus (<span class="note-formula">Z = 79</span>). Estimate the distance of closest approach <span class="note-formula">r&#8320;</span>.</p>
          <p><strong>Solution:</strong> At <span class="note-formula">r&#8320;</span>, kinetic energy converts into electrostatic PE: <span class="note-formula">K = k(Ze)(2e)/r&#8320; &rArr; r&#8320; = 2kZe&sup2;/K</span>. Substituting <span class="note-formula">K = 5 &times; 1.6 &times; 10&#8315;&#185;&sup3; = 8 &times; 10&#8315;&#185;&sup3; J</span>: <span class="note-formula">r&#8320; = (2 &times; 9 &times; 10&#8313; &times; 79 &times; (1.6 &times; 10&#8315;&#185;&#8313;)&sup2;) / (8 &times; 10&#8315;&#185;&sup3;) &approx; 4.55 &times; 10&#8315;&#185;&#8308; m (45.5 fm)</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Number of Spectral Lines & Transitions</span>
          <p><strong>Problem:</strong> A hydrogen atom is excited to the <span class="note-formula">n = 4</span> state. How many distinct emission lines are possible, and what is the energy of the H-&alpha; line (<span class="note-formula">n = 3 &rarr; 2</span>)?</p>
          <p><strong>Solution:</strong> Total possible emission lines = <span class="note-formula">n(n - 1)/2 = 4(3)/2 = 6</span>. Energy of <span class="note-formula">3 &rarr; 2</span> transition: <span class="note-formula">&Delta;E = -1.51 - (-3.40) = 1.89 eV</span> (wavelength <span class="note-formula">&approx; 656 nm</span>, red).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Kinetic vs Potential Energy in Orbit</span>
          <p><strong>Problem:</strong> The total energy of an electron in the first excited state (<span class="note-formula">n = 2</span>) of hydrogen is <span class="note-formula">-3.4 eV</span>. Find its kinetic energy and potential energy.</p>
          <p><strong>Solution:</strong> <span class="note-formula">K = -E = +3.4 eV</span>; <span class="note-formula">U = 2E = -6.8 eV</span>. Notice <span class="note-formula">K + U = 3.4 - 6.8 = -3.4 eV</span>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Terminology Check</span>
          <p>The <strong>first excited state</strong> corresponds to <span class="note-formula">n = 2</span> (NOT <span class="note-formula">n = 1</span>, which is the ground state!). Also note Bohr's model fails for multi-electron atoms and cannot explain fine structure or relative line intensities.</p>
        </div>
      `,
      questions: [
        {
          text: "In the Bohr model of the hydrogen atom, the ratio of kinetic energy (K) to potential energy (U) of an electron in any stationary orbit is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 : 2" },
            { id: "b", text: "-1 : 2" },
            { id: "c", text: "-2 : 1" },
            { id: "d", text: "1 : -1" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "K = k e²/(2r) and U = -k e²/r, so K / U = -1/2 (-1 : 2).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which transition in the hydrogen atom emits a photon in the visible region (Balmer series) with the longest wavelength?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "n = 2 to n = 1" },
            { id: "b", text: "n = 3 to n = 2" },
            { id: "c", text: "n = ∞ to n = 2" },
            { id: "d", text: "n = 4 to n = 3" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Longest wavelength corresponds to minimum energy difference in the Balmer series (ending at n_f = 2), which is the H-alpha transition n = 3 → n = 2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Rutherford's alpha-scattering experiment, which conclusions were drawn?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Most of the space inside an atom is empty" },
            { id: "b", text: "The entire positive charge and most mass are concentrated in a tiny nucleus" },
            { id: "c", text: "Electrons move in discrete quantized orbits without radiating" },
            { id: "d", text: "Smaller impact parameter results in a larger scattering angle" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Quantized non-radiating orbits were proposed later by Niels Bohr (1913), not Rutherford. Options a, b, and d are Rutherford's findings.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The ionization energy of the ground state of a hydrogen atom is 13.6 eV.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Energy required to take the electron from n = 1 (E = -13.6 eV) to n = ∞ (E = 0) is 13.6 eV.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Nuclei",
      description:
        "NCERT Ch. 13 — Atomic mass unit, nuclear size & constant density, mass-energy equivalence, mass defect, binding energy per nucleon curve, and nuclear fission & fusion.",
      htmlContent: `
        <h2>1. Learning Objectives & Nuclear Size</h2>
        <p>The atomic nucleus occupies just <span class="note-formula">10&#8315;&#185;&#8309;</span> of the atom's volume yet contains 99.95% of its mass. Understanding the binding energy curve explains both why heavy nuclei undergo fission and why light nuclei fuse inside stars.</p>
        <ul>
          <li>Compute nuclear radii using <span class="note-formula">R = R&#8320; A^(1/3)</span> and prove nuclear density is independent of mass number <span class="note-formula">A</span>.</li>
          <li>Calculate mass defect <span class="note-formula">&Delta;m</span> and nuclear binding energy <span class="note-formula">E_b</span>.</li>
          <li>Interpret the <strong>Binding Energy per Nucleon vs A</strong> curve for nuclear stability, fission, and fusion.</li>
        </ul>

        <h2>2. Nuclear Density, Mass Defect & Binding Energy</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Fundamental Nuclear Relations</span>
          <ul>
            <li><strong>Nuclear Radius:</strong> <span class="note-formula">R = R&#8320; A^(1/3)</span>, where <span class="note-formula">R&#8320; &approx; 1.2 &times; 10&#8315;&#185;&#8309; m (1.2 fm)</span>.</li>
            <li><strong>Nuclear Density:</strong> <span class="note-formula">&rho; = (A &middot; m_n) / [(4/3)&pi; R&#8320;&sup3; A] &approx; 2.3 &times; 10&sup1;&#8311; kg/m&sup3;</span> (constant for all nuclei!).</li>
            <li><strong>Mass-Energy Equivalence:</strong> <span class="note-formula">E = mc&sup2;</span>; <span class="note-formula">1 u = 931.5 MeV/c&sup2;</span>.</li>
            <li><strong>Mass Defect:</strong> <span class="note-formula">&Delta;m = [Z m_p + (A - Z) m_n] - M_nucleus</span> (if using atomic masses, use <span class="note-formula">Z m_H</span> instead of <span class="note-formula">Z m_p</span> so electron masses cancel).</li>
            <li><strong>Binding Energy:</strong> <span class="note-formula">E_b = &Delta;m &times; 931.5 MeV</span>; Binding Energy per Nucleon = <span class="note-formula">E_bn = E_b / A</span>.</li>
          </ul>
        </div>

        <h2>3. Nuclear Force, Fission & Fusion</h2>
        <table>
          <thead>
            <tr>
              <th>Property / Process</th>
              <th>Key Characteristics</th>
              <th>Example / Energy Release</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Strong Nuclear Force</td>
              <td>Strongest force; short-ranged (~2 fm); charge-independent (n-n &approx; p-p &approx; n-p); saturating; repulsive below 0.8 fm</td>
              <td>Causes plateau of <span class="note-formula">E_b/A &approx; 8.0-8.8 MeV</span> for <span class="note-formula">30 &lt; A &lt; 170</span></td>
            </tr>
            <tr>
              <td>Nuclear Fission</td>
              <td>Heavy nucleus (<span class="note-formula">A &gt; 200</span>) splits into two medium nuclei with higher <span class="note-formula">E_b/A</span></td>
              <td><span class="note-formula">U-235 + n &rarr; Ba-141 + Kr-92 + 3n + ~200 MeV</span></td>
            </tr>
            <tr>
              <td>Nuclear Fusion</td>
              <td>Two light nuclei (<span class="note-formula">A &lt; 20</span>) combine at <span class="note-formula">~10&#8311; K</span> (thermonuclear) into a tighter nucleus</td>
              <td><span class="note-formula">4 H-1 &rarr; He-4 + 2e&#8314; + 2&nu; + 26.7 MeV</span> (powers the Sun)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Ratio of Nuclear Radii & Densities</span>
          <p><strong>Problem:</strong> Compare the radii and densities of <span class="note-formula">&sup2;&#8311;Al</span> and <span class="note-formula">&sup1;&sup2;&#8309;Te</span> nuclei.</p>
          <p><strong>Solution:</strong> <span class="note-formula">R_Al / R_Te = (27 / 125)^(1/3) = 3 / 5</span>. Because nuclear density is independent of mass number, <span class="note-formula">&rho;_Al : &rho;_Te = 1 : 1</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Binding Energy of Nitrogen Nucleus</span>
          <p><strong>Problem:</strong> Given <span class="note-formula">m(&sup1;&sup4;_7N) = 14.00307 u</span>, <span class="note-formula">m_H = 1.00783 u</span>, and <span class="note-formula">m_n = 1.00867 u</span>, find the binding energy per nucleon of <span class="note-formula">&sup1;&sup4;_7N</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">&Delta;m = 7(1.00783) + 7(1.00867) - 14.00307 = 14.11550 - 14.00307 = 0.11243 u</span>. Total <span class="note-formula">E_b = 0.11243 &times; 931.5 = 104.73 MeV</span>. Per nucleon: <span class="note-formula">104.73 / 14 = 7.48 MeV</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Q-Value of a Nuclear Reaction</span>
          <p><strong>Problem:</strong> Calculate the energy released in <span class="note-formula">&sup2;H + &sup2;H &rarr; &sup3;He + n</span> given <span class="note-formula">m(&sup2;H) = 2.0141 u</span>, <span class="note-formula">m(&sup3;He) = 3.0160 u</span>, <span class="note-formula">m_n = 1.0087 u</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">&Delta;m = 2(2.0141) - (3.0160 + 1.0087) = 4.0282 - 4.0247 = 0.0035 u</span>. Energy released <span class="note-formula">Q = 0.0035 &times; 931.5 = 3.26 MeV</span>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Peaks on the Binding Energy Curve</span>
          <p><span class="note-formula">&sup5;&#8310;Fe</span> has the maximum binding energy per nucleon (<span class="note-formula">~8.75 MeV</span>), making iron-56 one of the most stable nuclei. Note that <span class="note-formula">&sup4;He</span>, <span class="note-formula">&sup1;&sup2;C</span>, and <span class="note-formula">&sup1;&#8310;O</span> show sharp local peaks because of even-even alpha-cluster stability.</p>
        </div>
      `,
      questions: [
        {
          text: "What is the ratio of the nuclear radii of mass numbers A = 8 and A = 64?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 : 8" },
            { id: "b", text: "1 : 4" },
            { id: "c", text: "1 : 2" },
            { id: "d", text: "1 : 1" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "R = R₀ A^(1/3), so R₁/R₂ = (8/64)^(1/3) = (1/8)^(1/3) = 1/2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe the strong nuclear force?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It is much stronger than the electrostatic repulsion between protons at ~1 fm" },
            { id: "b", text: "It is charge-independent (nearly equal for p-p, n-n, and n-p pairs)" },
            { id: "c", text: "It obeys an inverse-square law over macroscopic distances" },
            { id: "d", text: "It turns repulsive at distances smaller than ~0.8 fm" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The strong nuclear force is short-ranged (drops rapidly to zero beyond a few femtometres), not inverse-square macroscopic. Options a, b, and d are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Energy release in both nuclear fission of heavy nuclei and nuclear fusion of light nuclei occurs because:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Product nuclei have higher mass than reactants" },
            { id: "b", text: "Product nuclei have greater binding energy per nucleon than reactant nuclei" },
            { id: "c", text: "Electrons annihilate inside the nucleus" },
            { id: "d", text: "Nuclear density decreases after reaction" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Moving toward the middle-A plateau increases binding energy per nucleon, so total mass decreases and Δm c² is released as energy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Nuclear matter density increases rapidly with increasing atomic mass number A.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Since nuclear volume V ∝ R³ ∝ A and mass M ∝ A, density M/V is constant (~2.3 × 10¹⁷ kg/m³) independent of A.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Semiconductor Electronics",
      description:
        "NCERT Ch. 14 — Energy bands in solids, intrinsic & extrinsic (n-type, p-type) semiconductors, p-n junction depletion layer, forward/reverse biasing, and half-wave & full-wave rectifiers.",
      htmlContent: `
        <h2>1. Learning Objectives & Energy Band Theory</h2>
        <p>Semiconductors like Silicon (<span class="note-formula">E_g = 1.1 eV</span>) and Germanium (<span class="note-formula">E_g = 0.7 eV</span>) bridge conductors and insulators. Controlled doping transforms them into diodes that power every microprocessor and power rectifier.</p>
        <ul>
          <li>Classify metals, insulators, and semiconductors using valence band, conduction band, and forbidden energy gap <span class="note-formula">E_g</span>.</li>
          <li>Distinguish between <strong>n-type</strong> (pentavalent donor) and <strong>p-type</strong> (trivalent acceptor) semiconductors.</li>
          <li>Explain p-n junction barrier formation, I-V characteristics in forward &amp; reverse bias, and <strong>rectifier</strong> operation.</li>
        </ul>

        <h2>2. Band Classification & Extrinsic Semiconductors</h2>
        <table>
          <thead>
            <tr>
              <th>Material / Type</th>
              <th>Band Gap / Dopant</th>
              <th>Majority Carriers</th>
              <th>Key Properties</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Metals (Conductors)</td>
              <td>Overlapping bands or partially filled CB (<span class="note-formula">E_g = 0</span>)</td>
              <td>Free electrons</td>
              <td>Positive temperature coefficient of resistance</td>
            </tr>
            <tr>
              <td>Insulators</td>
              <td><span class="note-formula">E_g &gt; 3 eV</span> (e.g., Diamond ~5.4 eV)</td>
              <td>Negligible carriers</td>
              <td>Extremely high resistivity</td>
            </tr>
            <tr>
              <td>Intrinsic Semiconductor</td>
              <td>Pure Si (<span class="note-formula">1.1 eV</span>) or Ge (<span class="note-formula">0.7 eV</span>)</td>
              <td><span class="note-formula">n_e = n_h = n_i</span></td>
              <td>Conductivity rises exponentially with T</td>
            </tr>
            <tr>
              <td>n-type Semiconductor</td>
              <td>Pentavalent dopants (P, As, Sb — Group 15)</td>
              <td>Electrons (<span class="note-formula">n_e &gt;&gt; n_h</span>)</td>
              <td>Electrically neutral; <span class="note-formula">n_e n_h = n_i&sup2;</span></td>
            </tr>
            <tr>
              <td>p-type Semiconductor</td>
              <td>Trivalent dopants (B, Al, In — Group 13)</td>
              <td>Holes (<span class="note-formula">n_h &gt;&gt; n_e</span>)</td>
              <td>Electrically neutral; <span class="note-formula">n_e n_h = n_i&sup2;</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. p-n Junction Diode & Rectifiers</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Biasing & Rectification Mechanisms</span>
          <ul>
            <li><strong>Depletion Region:</strong> Diffusion of electrons (n&rarr;p) and holes (p&rarr;n) leaves behind immobile positive donor ions on the n-side and negative acceptor ions on the p-side, creating a barrier potential (<span class="note-formula">~0.7 V</span> for Si, <span class="note-formula">~0.3 V</span> for Ge).</li>
            <li><strong>Forward Bias (p to +, n to -):</strong> Applied field opposes barrier &rarr; depletion width shrinks, barrier drops, large current (mA) flows once <span class="note-formula">V &gt; V_knee</span>.</li>
            <li><strong>Reverse Bias (p to -, n to +):</strong> Applied field reinforces barrier &rarr; depletion width widens, only tiny minority drift current (&mu;A) flows until breakdown.</li>
            <li><strong>Half-Wave Rectifier:</strong> Uses 1 diode; conducts only during positive half-cycles; output ripple frequency = <span class="note-formula">f_in</span>.</li>
            <li><strong>Full-Wave Rectifier:</strong> Uses 2 diodes with centre-tapped transformer (or 4-diode bridge); conducts on both half-cycles; output ripple frequency = <span class="note-formula">2 f_in</span>; smoothed by a parallel capacitor filter.</li>
          </ul>
        </div>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Mass-Action Law in Doped Silicon</span>
          <p><strong>Problem:</strong> Pure silicon has <span class="note-formula">n_i = 1.5 &times; 10&sup1;&#8310; m&#8315;&sup3;</span>. It is doped with <span class="note-formula">5 &times; 10&sup2;&sup2; m&#8315;&sup3;</span> Indium atoms. Identify the type and find the minority electron concentration.</p>
          <p><strong>Solution:</strong> Indium (Group 13) is a trivalent acceptor, producing a <strong>p-type</strong> semiconductor with <span class="note-formula">n_h &approx; 5 &times; 10&sup2;&sup2; m&#8315;&sup3;</span>. By mass-action law, <span class="note-formula">n_e = n_i&sup2; / n_h = (1.5 &times; 10&sup1;&#8310;)&sup2; / (5 &times; 10&sup2;&sup2;) = 2.25 &times; 10&sup3;&sup2; / (5 &times; 10&sup2;&sup2;) = 4.5 &times; 10&#8313; m&#8315;&sup3;</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Dynamic Resistance & Knee Voltage</span>
          <p><strong>Problem:</strong> A silicon diode (<span class="note-formula">V_knee = 0.7 V</span>, forward resistance <span class="note-formula">10 &Omega;</span>) is in series with a <span class="note-formula">190 &Omega;</span> resistor and a <span class="note-formula">4.7 V</span> battery in forward bias. Find the circuit current.</p>
          <p><strong>Solution:</strong> Net voltage available across total resistance = <span class="note-formula">4.7 - 0.7 = 4.0 V</span>. Total resistance = <span class="note-formula">10 + 190 = 200 &Omega;</span>. Current <span class="note-formula">I = 4.0 / 200 = 0.02 A = 20 mA</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Rectifier Output Frequency</span>
          <p><strong>Problem:</strong> An AC mains supply of <span class="note-formula">50 Hz</span> is fed to (a) a half-wave rectifier and (b) a full-wave rectifier. What are the fundamental ripple frequencies?</p>
          <p><strong>Solution:</strong> (a) Half-wave rectifier outputs 1 pulse per input cycle &rarr; <strong>50 Hz</strong>. (b) Full-wave rectifier outputs 2 pulses per input cycle &rarr; <strong>100 Hz</strong>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Charge Neutrality Trap</span>
          <p>A common misconception is that an n-type semiconductor is negatively charged and a p-type is positively charged. <strong>Both are strictly electrically neutral</strong> because each neutral dopant atom brings equal protons and electrons!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Semiconductor Electronics — Doping & Rectifier Quick Sheet",
          description: "Quick revision of band gaps, dopants, biasing, and rectifier comparisons.",
          htmlContent: `
            <h2>Semiconductor Quick Reference</h2>
            <ul>
              <li>Si <span class="note-formula">E_g = 1.1 eV</span>, Ge <span class="note-formula">E_g = 0.7 eV</span></li>
              <li>n-type: Group 15 (P, As, Sb) | p-type: Group 13 (B, Al, In)</li>
              <li>Mass-action law: <span class="note-formula">n_e &middot; n_h = n_i&sup2;</span></li>
              <li>Half-wave ripple = <span class="note-formula">f</span> | Full-wave ripple = <span class="note-formula">2f</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which impurity element should be added to pure Silicon to obtain a p-type semiconductor?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Phosphorus" },
            { id: "b", text: "Arsenic" },
            { id: "c", text: "Boron" },
            { id: "d", text: "Antimony" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Boron is trivalent (Group 13) and creates electron vacancies (holes), yielding a p-type semiconductor. P, As, and Sb are pentavalent.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When a p-n junction diode is reverse biased, which of the following occur?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Width of the depletion layer increases" },
            { id: "b", text: "Effective barrier potential increases" },
            { id: "c", text: "Majority carrier diffusion increases strongly" },
            { id: "d", text: "A small drift current due to minority carriers flows" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Reverse bias widens the depletion region and raises the barrier height, suppressing majority diffusion while letting minority carriers drift (μA).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If an AC input of frequency 60 Hz is applied to a full-wave rectifier, what is the fundamental frequency of the pulsating DC output?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30 Hz" },
            { id: "b", text: "60 Hz" },
            { id: "c", text: "120 Hz" },
            { id: "d", text: "0 Hz" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "A full-wave rectifier flips the negative half-cycle positive, producing two pulses per input cycle (2 × 60 = 120 Hz).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: An n-type semiconductor carries a net negative electric charge because electrons are its majority carriers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! The extra electrons are balanced by the positively charged donor nuclei (immobile ions) in the crystal lattice, so the net charge is zero.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
