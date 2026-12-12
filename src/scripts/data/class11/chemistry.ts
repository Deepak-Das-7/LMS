import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS11_CHEMISTRY: SeedSubjectSpec = {
  name: "Chemistry",
  description:
    "NCERT Class 11 Chemistry (Rationalized 9-Chapter Syllabus) — Physical, Inorganic, and Organic Chemistry foundation covering mole concept, quantum atomic structure, periodicity, VSEPR & MOT bonding, chemical thermodynamics, equilibrium, redox, IUPAC & GOC, and hydrocarbons.",
  books: [
    {
      title: "Class 11 Chemistry — NCERT Formula, VSEPR, MOT & Organic Reaction Compendium",
      author: "EduPulse Chemistry Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF handbook covering stoichiometry, quantum numbers, periodic trends, VSEPR geometries, MO bond order, thermodynamics, pH & Ksp, redox balancing, IUPAC rules, and hydrocarbon reactions.",
      fileName: "class11-chemistry-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Stoichiometry, Atomic Structure & Periodicity (Ch. 1 - 3)",
          lines: [
            "1. Mole Concept: n = m/M = N/N_A = V(STP)/22.4 L (or 22.7 L at 1 bar, 273 K). Molarity M = n/V(L); Molality m = n/W_solvent(kg).",
            "   Limiting Reagent: Divide given moles by stoichiometric coefficient; smallest value identifies LR.",
            "2. Atomic Structure: Bohr r_n = 0.529 n^2/Z A; E_n = -13.6 Z^2/n^2 eV. de Broglie lambda = h/(mv); Heisenberg Dx * Dp >= h/(4 pi).",
            "   Quantum numbers: n (1..inf), l (0..n-1), m_l (-l..+l), m_s (+1/2, -1/2). Nodes: radial = n - l - 1, angular = l, total = n - 1.",
            "3. Periodicity: Effective nuclear charge Z_eff increases across a period -> size decreases, IE and EN increase. Be > B and N > O in IE1 due to stable s^2 and half-filled p^3 subshells.",
          ],
        },
        {
          heading: "Part I: Chemical Bonding, Thermodynamics & Equilibrium (Ch. 4 - 6)",
          lines: [
            "4. VSEPR & MOT: Steric number = 1/2 (V + M - C + A). sp linear (180), sp2 trigonal planar (120), sp3 tetrahedral (109.5), sp3d TBP, sp3d2 octahedral.",
            "   MOT Bond Order = 1/2 (N_b - N_a). O2 (BO = 2, paramagnetic, 2 unpaired e-); N2 (BO = 3, diamagnetic).",
            "5. Thermodynamics (IUPAC): dU = q + w, w = -P_ext dV. Enthalpy H = U + PV => dH = dU + dn_g RT. Gibbs dG = dH - T dS (spontaneous if dG < 0).",
            "6. Equilibrium: Kp = Kc (RT)^dn_g. Le Chatelier shifts oppose perturbation. Ostwald dilution alpha = sqrt(Ka/c); pH = -log[H+].",
            "   Henderson-Hasselbalch (acidic buffer): pH = pKa + log([Salt]/[Acid]). Solubility product Ksp = (x^x y^y) S^(x+y).",
          ],
        },
        {
          heading: "Part II: Redox, Organic GOC & Hydrocarbons (Ch. 7 - 9)",
          lines: [
            "7. Redox: Oxidation = loss of e- / rise in oxidation number; Reduction = gain of e- / fall in ON. Balance via Half-Reaction or ON method.",
            "8. GOC: IUPAC order: 2 deg prefix + 1 deg prefix + Word root + 1 deg suffix + 2 deg suffix. Carbocation stability: 3 deg > 2 deg > 1 deg > CH3+.",
            "   Inductive (-I/+I), Resonance (+R/-R), Hyperconjugation (alpha-H count). Aromaticity (Huckel): planar, cyclic, conjugated, (4n+2) pi e-.",
            "9. Hydrocarbons: Alkanes -> free radical halogenation (Br selectivity 3 deg > 2 deg > 1 deg). Alkenes -> Markovnikov addition, anti-Markovnikov with HBr/peroxide, ozonolysis.",
            "   Alkynes -> acidic terminal H, Lindlar (cis-alkene), Na/liq NH3 (trans-alkene). Benzene -> EAS (nitration, Friedel-Crafts, halogenation).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Chemistry — Physical & Inorganic Chemistry Unit Exam",
      description:
        "Comprehensive assessment covering Mole Concept, Atomic Structure, Periodicity, Chemical Bonding, Thermodynamics, Equilibrium, and Redox Reactions (Chapters 1 to 7).",
      durationMinutes: 60,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Some Basic Concepts of Chemistry",
        "Structure of Atom",
        "Classification of Elements and Periodicity in Properties",
        "Chemical Bonding and Molecular Structure",
        "Thermodynamics",
        "Equilibrium",
        "Redox Reactions",
      ],
    },
    {
      title: "Class 11 Chemistry — Organic Chemistry & Hydrocarbons Unit Exam",
      description:
        "Focused exam on IUPAC nomenclature, isomerism, electronic effects, reaction intermediates, alkanes, alkenes, alkynes, and aromatic hydrocarbons (Chapters 8 & 9).",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Organic Chemistry – Some Basic Principles and Techniques",
        "Hydrocarbons",
      ],
    },
  ],
  chapters: [
    {
      title: "Some Basic Concepts of Chemistry",
      description:
        "Ch. 1 — Laws of chemical combination, Dalton's atomic theory, mole concept, empirical & molecular formulas, stoichiometry, limiting reagent, and concentration terms.",
      htmlContent: `
        <h2>1. Learning Objectives & Quantitative Chemistry</h2>
        <p>Chemistry is the quantitative study of matter and its transformations. This foundational chapter equips you with the <strong>mole concept</strong>, empirical/molecular formula determination, limiting reagent analysis, and solution concentration units used throughout physical chemistry.</p>
        <ul>
          <li>Apply the five Laws of Chemical Combination (Conservation of Mass, Definite Proportions, Multiple Proportions, Gay-Lussac, Avogadro).</li>
          <li>Convert seamlessly among mass, moles, particle count (<span class="note-formula">N<sub>A</sub> = 6.022 &times; 10<sup>23</sup></span>), and gas volume at STP.</li>
          <li>Determine empirical and molecular formulas from percentage composition.</li>
          <li>Identify the Limiting Reagent (LR) and compute Molarity (<span class="note-formula">M</span>), Molality (<span class="note-formula">m</span>), and Mole Fraction (<span class="note-formula">&chi;</span>).</li>
        </ul>

        <h2>2. Mole Concept & Concentration Expressions</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Mole Conversions</span>
          <p><span class="note-formula">Moles (n) = Given Mass / Molar Mass = Particles / N<sub>A</sub> = Volume at STP (L) / 22.4 L</span></p>
          <p>(Note: Under modern IUPAC STP of 1 bar &amp; 273.15 K, molar volume = <span class="note-formula">22.7 L</span>; NCERT numericals specify <span class="note-formula">22.4 L</span> at 1 atm, 273 K.)</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Concentration Term</th>
              <th>Formula</th>
              <th>Temperature Dependent?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mass Percent (<span class="note-formula">% w/w</span>)</td>
              <td><span class="note-formula">(Mass of solute / Mass of solution) &times; 100</span></td>
              <td>No (mass-only)</td>
            </tr>
            <tr>
              <td>Mole Fraction (<span class="note-formula">&chi;<sub>A</sub></span>)</td>
              <td><span class="note-formula">n<sub>A</sub> / (n<sub>A</sub> + n<sub>B</sub>)</span> (<span class="note-formula">&Sigma;&chi;<sub>i</sub> = 1</span>)</td>
              <td>No</td>
            </tr>
            <tr>
              <td>Molarity (<span class="note-formula">M</span>, mol/L)</td>
              <td><span class="note-formula">n<sub>solute</sub> / V<sub>solution (L)</sub></span></td>
              <td><strong>Yes</strong> (volume expands with T)</td>
            </tr>
            <tr>
              <td>Molality (<span class="note-formula">m</span>, mol/kg)</td>
              <td><span class="note-formula">n<sub>solute</sub> / W<sub>solvent (kg)</sub></span></td>
              <td>No (most accurate across T)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Useful Shortcut Relations</span>
          <ul>
            <li><strong>Dilution Law:</strong> <span class="note-formula">M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub></span>; Mixing two non-reacting solutions: <span class="note-formula">M<sub>mix</sub> = (M<sub>1</sub>V<sub>1</sub> + M<sub>2</sub>V<sub>2</sub>) / (V<sub>1</sub> + V<sub>2</sub>)</span>.</li>
            <li><strong>Molarity from % w/w &amp; density <span class="note-formula">d</span> (g/mL):</strong> <span class="note-formula">M = (10 &times; % w/w &times; d) / M<sub>solute</sub></span>.</li>
            <li><strong>Molarity to Molality:</strong> <span class="note-formula">m = (1000 M) / (1000 d - M &middot; M<sub>solute</sub>)</span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Empirical & Molecular Formula</span>
          <p><strong>Problem:</strong> An organic compound contains <span class="note-formula">40% C</span>, <span class="note-formula">6.67% H</span>, and <span class="note-formula">53.33% O</span> by mass. Its molar mass is <span class="note-formula">180 g/mol</span>. Find its molecular formula.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Mole ratio in 100 g: <span class="note-formula">C: 40/12 = 3.33</span>; <span class="note-formula">H: 6.67/1 = 6.67</span>; <span class="note-formula">O: 53.33/16 = 3.33</span>.</li>
            <li>Divide by smallest (3.33): <span class="note-formula">C : H : O = 1 : 2 : 1</span> &rArr; Empirical Formula = <span class="note-formula">CH<sub>2</sub>O</span> (mass = <span class="note-formula">30 g/mol</span>).</li>
            <li><span class="note-formula">n = 180 / 30 = 6</span> &rArr; Molecular Formula = <span class="note-formula">C<sub>6</sub>H<sub>12</sub>O<sub>6</sub></span> (glucose).</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Limiting Reagent in Haber Process</span>
          <p><strong>Problem:</strong> <span class="note-formula">50.0 kg</span> of <span class="note-formula">N<sub>2</sub></span> and <span class="note-formula">10.0 kg</span> of <span class="note-formula">H<sub>2</sub></span> are mixed to produce <span class="note-formula">NH<sub>3</sub></span>. Identify the limiting reagent and calculate the mass of <span class="note-formula">NH<sub>3</sub></span> formed.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Reaction: <span class="note-formula">N<sub>2</sub> + 3H<sub>2</sub> &rarr; 2NH<sub>3</sub></span>.</li>
            <li>Moles: <span class="note-formula">n(N<sub>2</sub>) = 50000/28 = 1785.7 mol</span>; <span class="note-formula">n(H<sub>2</sub>) = 10000/2 = 5000 mol</span>.</li>
            <li>Divide by stoichiometric coeff: <span class="note-formula">N<sub>2</sub>: 1785.7/1 = 1785.7</span>; <span class="note-formula">H<sub>2</sub>: 5000/3 = 1666.7</span> (smaller!) &rArr; <strong>H<sub>2</sub> is the Limiting Reagent</strong>.</li>
            <li>Moles of <span class="note-formula">NH<sub>3</sub> = (2/3) &times; 5000 = 3333.3 mol</span> &rArr; Mass = <span class="note-formula">3333.3 &times; 17 = 56.67 kg</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Molarity & Molality of Aqueous Solution</span>
          <p><strong>Problem:</strong> A <span class="note-formula">2 M</span> aqueous solution of <span class="note-formula">NaOH</span> (<span class="note-formula">M<sub>NaOH</sub> = 40 g/mol</span>) has density <span class="note-formula">1.08 g/mL</span>. Find its molality.</p>
          <p><strong>Solution:</strong> In <span class="note-formula">1 L</span> solution: mass = <span class="note-formula">1080 g</span>; solute mass = <span class="note-formula">2 &times; 40 = 80 g</span>; solvent (water) mass = <span class="note-formula">1080 - 80 = 1000 g = 1 kg</span>. Thus <span class="note-formula">m = 2 / 1 = 2 m</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Traps</span>
          <ul>
            <li>Never determine the limiting reagent from raw masses—always compare <strong>moles divided by stoichiometric coefficients</strong>.</li>
            <li>Molarity changes with temperature because solution volume changes, whereas molality and mole fraction are temperature-independent.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which of the following concentration terms are completely independent of temperature?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Molality (m)" },
            { id: "b", text: "Molarity (M)" },
            { id: "c", text: "Mole fraction (chi)" },
            { id: "d", text: "Mass percentage (% w/w)" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Molality, mole fraction, and % w/w depend solely on masses and moles, which do not change with temperature. Molarity depends on solution volume, which varies with temperature.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When 20 g of CaCO3 (M = 100 g/mol) is treated with 20 g of HCl (M = 36.5 g/mol) via CaCO3 + 2HCl -> CaCl2 + H2O + CO2, how many moles of CO2 are produced?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.20 mol" },
            { id: "b", text: "0.274 mol" },
            { id: "c", text: "0.548 mol" },
            { id: "d", text: "0.10 mol" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "n(CaCO3) = 20/100 = 0.20 mol; n(HCl) = 20/36.5 = 0.548 mol. Ratio by coeff: CaCO3 = 0.20/1 = 0.20; HCl = 0.548/2 = 0.274. CaCO3 is the limiting reagent, producing 0.20 mol CO2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which sample contains the greatest total number of atoms?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 g of H2 (M = 2)" },
            { id: "b", text: "4 g of He (M = 4)" },
            { id: "c", text: "16 g of CH4 (M = 16)" },
            { id: "d", text: "44 g of CO2 (M = 44)" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Atoms = moles * atomicity * N_A. (a) 0.5*2 = 1 N_A; (b) 1*1 = 1 N_A; (c) 1*5 = 5 N_A; (d) 1*3 = 3 N_A. CH4 has 5 N_A atoms.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In a 1 molar (1 M) aqueous solution, the molality is always strictly less than 1 molal if the solute raises solution volume beyond 1 L per kg of water.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False! In a 1 M aqueous solution (density ~ 1 g/mL), 1 L of solution weighs ~1000 g, which equals W_solvent + W_solute, so W_solvent < 1000 g (< 1 kg), making molality m = 1 / W_solvent(kg) > 1 M in typical aqueous solutions!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "An organic compound on analysis contains 40% Carbon, 6.67% Hydrogen, and 53.33% Oxygen by mass. If its molar mass is 180 g/mol, what is its molecular formula?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "CH2O" },
            { id: "b", text: "C3H6O3" },
            { id: "c", text: "C6H12O6" },
            { id: "d", text: "C2H4O2" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Mole ratio C : H : O = (40/12) : (6.67/1) : (53.33/16) = 3.33 : 6.67 : 3.33 = 1 : 2 : 1, giving empirical formula CH2O (empirical mass = 30 g/mol). n = 180 / 30 = 6, so molecular formula is C6H12O6.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What volume of 2 M H2SO4 solution is required to prepare 500 mL of 0.25 M H2SO4 solution by dilution with water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "62.5 mL" },
            { id: "b", text: "125 mL" },
            { id: "c", text: "31.25 mL" },
            { id: "d", text: "250 mL" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Using the molarity dilution equation M1 V1 = M2 V2: 2 * V1 = 0.25 * 500 => V1 = 125 / 2 = 62.5 mL.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Both 1 mole of H2O and 1 mole of CO2 contain 6.022 x 10^23 molecules. Reason (R): One mole of any substance always contains Avogadro's number of specified elementary entities regardless of its molar mass.",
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
            "One mole is defined as exactly 6.02214076 x 10^23 elementary entities, independent of the chemical identity or molar mass (18 g vs 44 g).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: According to the Law of Definite Proportions, a pure chemical compound always contains the same elements combined together in a fixed proportion by mass regardless of its source.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Joseph Proust's Law of Definite Proportions states that a given pure compound always has fixed elemental composition by mass (e.g., H:O = 1:8 in pure water).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following pairs illustrate the Law of Multiple Proportions?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "CO and CO2" },
            { id: "b", text: "H2O and H2O2" },
            { id: "c", text: "NO and NO2" },
            { id: "d", text: "H2O and D2O" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "CO/CO2, H2O/H2O2, and NO/NO2 are pairs of different compounds formed by the same two elements in simple whole-number mass ratios. H2O and D2O involve isotopes of hydrogen, which does not illustrate the Law of Multiple Proportions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Structure of Atom",
      description:
        "Ch. 2 — Bohr model & hydrogen spectrum, de Broglie matter waves, Heisenberg uncertainty principle, Schrödinger orbitals, quantum numbers, radial/angular nodes, and Aufbau/Hund/Pauli rules.",
      htmlContent: `
        <h2>1. Learning Objectives & Quantum Model</h2>
        <p>Moving from Rutherford's nuclear atom to Bohr's quantized orbits and finally Schrödinger's wave-mechanical orbitals unlocks how electrons arrange inside atoms—explaining chemical bonding and the entire Periodic Table.</p>
        <ul>
          <li>Compute Bohr orbit radius, electron velocity, energy levels, and hydrogen spectral lines (Lyman to Pfund).</li>
          <li>Apply de Broglie's wavelength <span class="note-formula">&lambda; = h/p</span> and Heisenberg's Uncertainty Principle.</li>
          <li>Assign the four quantum numbers (<span class="note-formula">n, l, m<sub>l</sub>, m<sub>s</sub></span>), count radial and angular nodes, and write electronic configurations including Cu and Cr exceptions.</li>
        </ul>

        <h2>2. Bohr Model & Wave-Particle Duality</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Bohr Equations (Hydrogen-like single-electron species of atomic number Z)</span>
          <ul>
            <li><strong>Angular Momentum Quantization:</strong> <span class="note-formula">mvr = n (h / 2&pi;)</span>.</li>
            <li><strong>Radius:</strong> <span class="note-formula">r<sub>n</sub> = 0.529 (n<sup>2</sup> / Z) &Aring;</span>.</li>
            <li><strong>Velocity:</strong> <span class="note-formula">v<sub>n</sub> = 2.18 &times; 10<sup>6</sup> (Z / n) m/s</span>.</li>
            <li><strong>Energy:</strong> <span class="note-formula">E<sub>n</sub> = -13.6 (Z<sup>2</sup> / n<sup>2</sup>) eV/atom</span> (<span class="note-formula">K = -E</span>, <span class="note-formula">U = 2E</span>).</li>
            <li><strong>Rydberg Formula:</strong> <span class="note-formula">1/&lambda; = R<sub>H</sub> Z<sup>2</sup> (1/n<sub>1</sub><sup>2</sup> - 1/n<sub>2</sub><sup>2</sup>)</span>, <span class="note-formula">R<sub>H</sub> = 109,677 cm<sup>-1</sup></span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">de Broglie, Heisenberg & Orbital Nodes</span>
          <ul>
            <li><strong>de Broglie Wavelength:</strong> <span class="note-formula">&lambda; = h / (mv) = h / &radic;(2m qV)</span> (for electron accelerated through <span class="note-formula">V</span> volts: <span class="note-formula">&lambda; &approx; 12.27 / &radic;V &Aring;</span>).</li>
            <li><strong>Heisenberg Uncertainty:</strong> <span class="note-formula">&Delta;x &middot; &Delta;p &ge; h / (4&pi;)</span> or <span class="note-formula">&Delta;x &middot; &Delta;v &ge; h / (4&pi;m)</span>.</li>
            <li><strong>Nodes in Orbital <span class="note-formula">(n, l)</span>:</strong> Radial (spherical) nodes = <span class="note-formula">n - l - 1</span>; Angular (nodal planes) = <span class="note-formula">l</span>; Total nodes = <span class="note-formula">n - 1</span>.</li>
          </ul>
        </div>

        <h2>3. Quantum Numbers & Filling Rules</h2>
        <table>
          <thead>
            <tr>
              <th>Quantum Number</th>
              <th>Symbol & Range</th>
              <th>Physical Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Principal</td>
              <td><span class="note-formula">n = 1, 2, 3...</span></td>
              <td>Shell size and energy (in H-atom)</td>
            </tr>
            <tr>
              <td>Azimuthal (Orbital Angular Momentum)</td>
              <td><span class="note-formula">l = 0 to (n-1)</span> (<span class="note-formula">s, p, d, f</span>)</td>
              <td>Subshell shape; orbital angular momentum = <span class="note-formula">&radic;[l(l+1)] h/(2&pi;)</span></td>
            </tr>
            <tr>
              <td>Magnetic</td>
              <td><span class="note-formula">m<sub>l</sub> = -l ... 0 ... +l</span></td>
              <td>Spatial orientation (<span class="note-formula">2l+1</span> orbitals per subshell)</td>
            </tr>
            <tr>
              <td>Spin</td>
              <td><span class="note-formula">m<sub>s</sub> = +&frac12;, -&frac12;</span></td>
              <td>Intrinsic spin; Spin magnetic moment <span class="note-formula">&mu; = &radic;[n(n+2)] BM</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Ionization Energy of He<sup>+</sup></span>
          <p><strong>Problem:</strong> Calculate the energy required to remove the electron from the ground state of <span class="note-formula">He<sup>+</sup></span> (<span class="note-formula">Z = 2</span>).</p>
          <p><strong>Solution:</strong> <span class="note-formula">E<sub>1</sub>(He<sup>+</sup>) = -13.6 &times; 2<sup>2</sup> / 1<sup>2</sup> = -54.4 eV</span>. Thus Ionization Energy = <span class="note-formula">+54.4 eV/ion</span> (or <span class="note-formula">54.4 &times; 96.485 &approx; 5249 kJ/mol</span>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Counting Spectral Lines & Nodes</span>
          <p><strong>Problem:</strong> (a) An electron in a hydrogen sample is excited to <span class="note-formula">n = 5</span>. How many distinct emission spectral lines are possible? (b) Find radial and angular nodes in a <span class="note-formula">4d</span> orbital.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Distinct transitions down to <span class="note-formula">n = 1</span>: <span class="note-formula">N = n(n - 1)/2 = 5(4)/2 = 10 lines</span>.</li>
            <li>For <span class="note-formula">4d</span>: <span class="note-formula">n = 4, l = 2</span>. Radial nodes = <span class="note-formula">4 - 2 - 1 = 1</span>; Angular nodes = <span class="note-formula">l = 2</span>; Total = <span class="note-formula">3</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Heisenberg Uncertainty Calculation</span>
          <p><strong>Problem:</strong> A microscope locates an electron (<span class="note-formula">m = 9.1 &times; 10<sup>-31</sup> kg</span>) within <span class="note-formula">&Delta;x = 0.1 &Aring; = 10<sup>-11</sup> m</span>. Find the minimum uncertainty in its velocity.</p>
          <p><strong>Solution:</strong> <span class="note-formula">&Delta;v &ge; h / (4&pi; m &Delta;x) = (6.626 &times; 10<sup>-34</sup>) / (4 &times; 3.1416 &times; 9.1 &times; 10<sup>-31</sup> &times; 10<sup>-11</sup>) &approx; 5.79 &times; 10<sup>6</sup> m/s</span>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exceptions & Subtle Rules</span>
          <ul>
            <li><strong>Cr (Z=24) &amp; Cu (Z=29):</strong> Extra exchange stability of half-filled (<span class="note-formula">3d<sup>5</sup> 4s<sup>1</sup></span>) and fully-filled (<span class="note-formula">3d<sup>10</sup> 4s<sup>1</sup></span>) subshells overrides the normal <span class="note-formula">4s<sup>2</sup></span> order.</li>
            <li>In multi-electron atoms, orbital energy depends on <strong>both <span class="note-formula">n</span> and <span class="note-formula">l</span></strong> (<span class="note-formula">(n + l)</span> rule), whereas in H-atom it depends ONLY on <span class="note-formula">n</span> (<span class="note-formula">3s = 3p = 3d</span>)!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "How many radial nodes and angular nodes are present in a 3p orbital respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 radial node and 1 angular node" },
            { id: "b", text: "2 radial nodes and 1 angular node" },
            { id: "c", text: "1 radial node and 2 angular nodes" },
            { id: "d", text: "0 radial nodes and 2 angular nodes" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "For 3p: n = 3, l = 1. Radial nodes = n - l - 1 = 3 - 1 - 1 = 1. Angular nodes = l = 1.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following electronic transitions in a Hydrogen atom emits a photon of the shortest wavelength (highest energy)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "n = 3 to n = 2" },
            { id: "b", text: "n = 4 to n = 2" },
            { id: "c", text: "n = 2 to n = 1" },
            { id: "d", text: "n = 5 to n = 3" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Energy gap Delta E(2->1) = 13.6(1 - 1/4) = 10.2 eV (Lyman series), which is far larger than Balmer (<= 3.4 eV) or Paschen transitions. Larger Delta E => shortest wavelength.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sets of quantum numbers (n, l, m_l, m_s) are physically permissible for an electron in an atom?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(3, 2, -2, +1/2)" },
            { id: "b", text: "(2, 2, 0, -1/2)" },
            { id: "c", text: "(4, 1, +1, -1/2)" },
            { id: "d", text: "(1, 0, 0, +1/2)" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "l must satisfy 0 <= l <= n - 1, and |m_l| <= l. Set (b) has n = 2, l = 2, which violates l < n. Sets (a), (c), and (d) satisfy all rules.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In a multi-electron atom, the 4s orbital is always lower in energy than the 3d orbital, even after electrons enter 3d.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. When empty (Z=19, 20), 4s fills before 3d via (n+l), but once 3d is occupied (e.g., Sc onward), 3d drops lower in energy than 4s—which is why 4s electrons are removed FIRST during ionization!",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "What is the de Broglie wavelength of a 0.1 kg ball moving at a speed of 33.13 m/s (h = 6.626 x 10^-34 J.s)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 x 10^-34 m" },
            { id: "b", text: "2 x 10^-31 m" },
            { id: "c", text: "5 x 10^-34 m" },
            { id: "d", text: "1 x 10^-33 m" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "lambda = h / (m v) = (6.626 x 10^-34) / (0.1 * 33.13) = (6.626 x 10^-34) / 3.313 = 2 x 10^-34 m.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "According to Bohr's model, what is the ratio of the radius of the 3rd orbit of He+ ion (Z = 2) to the radius of the 1st orbit of Hydrogen atom (Z = 1)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9 : 2" },
            { id: "b", text: "3 : 2" },
            { id: "c", text: "9 : 1" },
            { id: "d", text: "2 : 9" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Bohr radius r_n = a_0 * n^2 / Z. For He+ (n=3, Z=2): r = 9 a_0 / 2. For H (n=1, Z=1): r = a_0. Thus ratio = 9 : 2.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): In Chromium (Z = 24), the ground-state valence electronic configuration is [Ar] 3d^5 4s^1 rather than [Ar] 3d^4 4s^2. Reason (R): Half-filled 3d^5 subshells possess extra stability due to symmetrical electron distribution and high exchange energy.",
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
            "Both A and R are true: maximizing parallel-spin exchanges in 3d^5 and symmetry stabilizes [Ar] 3d^5 4s^1 over 3d^4 4s^2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In the photoelectric effect, increasing the intensity of incident light (above threshold frequency) increases the maximum kinetic energy of emitted photoelectrons.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Intensity increases the number of emitted photoelectrons (photocurrent), whereas maximum kinetic energy K_max = h nu - W_0 depends only on the frequency of incident light.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements about atomic orbitals and Heisenberg's Uncertainty Principle are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A 2s orbital is spherically symmetric and has 1 radial node." },
            { id: "b", text: "For any orbital, the total number of nodes equals (n - 1)." },
            { id: "c", text: "Heisenberg's principle rules out the existence of definite circular Bohr trajectories for electrons." },
            { id: "d", text: "All five 3d orbitals have identical shapes and identical orientation in space." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a) Radial nodes in 2s = n - l - 1 = 2 - 0 - 1 = 1. (b) Total nodes = (n-l-1) + l = n - 1. (c) Exact position and momentum cannot be known simultaneously. (d) is false because d_z^2 has a unique doughnut-ring shape and all 5 have distinct spatial orientations.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Classification of Elements and Periodicity in Properties",
      description:
        "Ch. 3 — Modern Periodic Law, s/p/d/f block classification, atomic/ionic radii, isoelectronic species, ionization enthalpy exceptions, electron gain enthalpy, and electronegativity.",
      htmlContent: `
        <h2>1. Learning Objectives & Periodic Trends</h2>
        <p>The Modern Periodic Table organizes elements by increasing <strong>atomic number (<span class="note-formula">Z</span>)</strong>, where outer-shell electronic configurations recur periodically. Understanding nuclear charge vs shielding (<span class="note-formula">Z<sub>eff</sub> = Z - &sigma;</span>) lets you predict almost every physical and chemical trend.</p>
        <ul>
          <li>Locate period, group, and block (<span class="note-formula">s, p, d, f</span>) from electronic configuration and write IUPAC names for <span class="note-formula">Z &gt; 100</span>.</li>
          <li>Rank atomic/ionic radii, especially across isoelectronic series.</li>
          <li>Explain crucial exceptions in Ionization Enthalpy (Be vs B, N vs O) and Electron Gain Enthalpy (Cl vs F, S vs O).</li>
        </ul>

        <h2>2. Master Periodic Trends Table</h2>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Across Period (L &rarr; R)</th>
              <th>Down Group (Top &rarr; Bottom)</th>
              <th>Key Exceptions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Atomic Radius</td>
              <td>Decreases (<span class="note-formula">Z<sub>eff</sub></span> rises)</td>
              <td>Increases (new shells added)</td>
              <td>Noble gas van der Waals radius is largest in period; <span class="note-formula">Al &approx; Ga</span> (d-contraction)</td>
            </tr>
            <tr>
              <td>Ionization Enthalpy (<span class="note-formula">&Delta;<sub>i</sub>H</span>)</td>
              <td>Increases generally</td>
              <td>Decreases</td>
              <td><span class="note-formula">Be &gt; B</span> (<span class="note-formula">2s<sup>2</sup></span> vs <span class="note-formula">2p<sup>1</sup></span>); <span class="note-formula">N &gt; O</span> (half-filled <span class="note-formula">2p<sup>3</sup></span>)</td>
            </tr>
            <tr>
              <td>Electron Gain Enthalpy (<span class="note-formula">|\Delta<sub>eg</sub>H|</span>)</td>
              <td>Becomes more negative</td>
              <td>Becomes less negative</td>
              <td><strong>Cl &gt; F</strong>, <strong>S &gt; O</strong> (compact 2p inter-electronic repulsion)</td>
            </tr>
            <tr>
              <td>Electronegativity (Pauling)</td>
              <td>Increases (<span class="note-formula">F = 4.0</span> max)</td>
              <td>Decreases</td>
              <td><span class="note-formula">F &gt; O &gt; N &approx; Cl</span></td>
            </tr>
            <tr>
              <td>Oxide Nature</td>
              <td>Basic &rarr; Amphoteric &rarr; Acidic</td>
              <td>More basic down group</td>
              <td>Amphoteric: <span class="note-formula">Al<sub>2</sub>O<sub>3</sub>, ZnO, BeO</span>; Neutral: <span class="note-formula">CO, NO, N<sub>2</sub>O</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Isoelectronic Species Rule</span>
          <p>Species having the exact same number of electrons (e.g., <span class="note-formula">N<sup>3-</sup>, O<sup>2-</sup>, F<sup>-</sup>, Ne, Na<sup>+</sup>, Mg<sup>2+</sup>, Al<sup>3+</sup></span>, all 10 e<sup>-</sup>) obey: <strong>Radius &prop; 1 / Z</strong> (higher positive charge pulls the electron cloud tighter):</p>
          <p><span class="note-formula">Al<sup>3+</sup> &lt; Mg<sup>2+</sup> &lt; Na<sup>+</sup> &lt; F<sup>-</sup> &lt; O<sup>2-</sup> &lt; N<sup>3-</sup></span></p>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Diagonal Relationship & Valency</span>
          <p><strong>Problem:</strong> Why do <span class="note-formula">Li</span> and <span class="note-formula">Mg</span> (and <span class="note-formula">Be</span> and <span class="note-formula">Al</span>) show similar chemical properties?</p>
          <p><strong>Solution:</strong> Moving across a period decreases size and raises polarizing power, while moving down a group increases size and lowers polarizing power. Diagonally adjacent Period 2 &amp; Period 3 elements therefore have nearly identical <strong>charge/radius ratio (ionic potential)</strong> and electronegativity.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Predicting Formula from Successive Ionization Enthalpies</span>
          <p><strong>Problem:</strong> Element X has <span class="note-formula">IE<sub>1</sub> = 577</span>, <span class="note-formula">IE<sub>2</sub> = 1817</span>, <span class="note-formula">IE<sub>3</sub> = 2745</span>, and <span class="note-formula">IE<sub>4</sub> = 11577 kJ/mol</span>. Predict its valence and chloride formula.</p>
          <p><strong>Solution:</strong> A huge jump occurs between <span class="note-formula">IE<sub>3</sub></span> and <span class="note-formula">IE<sub>4</sub></span>, meaning removing the 4th electron breaks into a stable noble-gas core. Thus X has <strong>3 valence electrons</strong> (Group 13, like Al) and forms <span class="note-formula">XCl<sub>3</sub></span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — IUPAC Name & Group Prediction for Z = 117</span>
          <p><strong>Problem:</strong> Write the IUPAC systematic name, symbol, period, and group of element <span class="note-formula">Z = 117</span>.</p>
          <p><strong>Solution:</strong> Digits <span class="note-formula">1-1-7</span> &rarr; <em>un-un-sept-ium</em> = <strong>Ununseptium (Uus)</strong> (modern name Tennessine, Ts). Configuration <span class="note-formula">[Rn] 5f<sup>14</sup> 6d<sup>10</sup> 7s<sup>2</sup> 7p<sup>5</sup></span> &rArr; <strong>Period 7, Group 17 (p-block)</strong>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Yield Exam Traps</span>
          <ul>
            <li>For second ionization enthalpy (<span class="note-formula">IE<sub>2</sub></span>) in Period 2, remember we remove from the <strong>+1 ion</strong>: so <span class="note-formula">O<sup>+</sup> (2p<sup>3</sup>) &gt; N<sup>+</sup> (2p<sup>2</sup>)</span>!</li>
            <li>For any element, adding the <strong>second electron</strong> (<span class="note-formula">&Delta;<sub>eg2</sub>H</span>, e.g., <span class="note-formula">O<sup>-</sup> + e<sup>-</sup> &rarr; O<sup>2-</sup></span>) is ALWAYS <strong>endothermic (+ve)</strong> due to electrostatic repulsion.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Arrange the following isoelectronic species in order of INCREASING ionic radius: Na+, Mg2+, F-, O2-, N3-",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "N3- < O2- < F- < Na+ < Mg2+" },
            { id: "b", text: "Mg2+ < Na+ < F- < O2- < N3-" },
            { id: "c", text: "Na+ < Mg2+ < F- < O2- < N3-" },
            { id: "d", text: "F- < O2- < N3- < Mg2+ < Na+" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "All five species have 10 electrons. Higher atomic number Z pulls the 10 electrons closer: Z = 12 (Mg2+) > 11 (Na+) > 9 (F-) > 8 (O2-) > 7 (N3-), so radius increases from Mg2+ to N3-.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which element in the Periodic Table has the most negative electron gain enthalpy (highest electron affinity)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fluorine (F)" },
            { id: "b", text: "Chlorine (Cl)" },
            { id: "c", text: "Oxygen (O)" },
            { id: "d", text: "Sulfur (S)" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Chlorine (-349 kJ/mol) has a more negative electron gain enthalpy than Fluorine (-328 kJ/mol) because F's tiny 2p orbital experiences strong inter-electronic repulsion with the incoming electron.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements about Period 2 ionization enthalpies are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "First ionization enthalpy of Be is greater than that of B" },
            { id: "b", text: "First ionization enthalpy of N is greater than that of O" },
            { id: "c", text: "Second ionization enthalpy of O is greater than that of N" },
            { id: "d", text: "First ionization enthalpy of F is greater than that of Ne" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Be(2s^2) > B(2p^1) (a); N(2p^3) > O(2p^4) (b). For IE2, O+(2p^3) is half-filled and exceeds N+(2p^2) (c). Ne has the highest IE1 in Period 2, greater than F (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Carbon monoxide (CO) and nitrous oxide (N2O) are acidic oxides.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. CO, NO, and N2O are classic neutral oxides (neither acidic nor basic).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the official IUPAC name and symbol for the element with atomic number Z = 119?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ununennium, Uue" },
            { id: "b", text: "Unnilennium, Une" },
            { id: "c", text: "Unbiunium, Ubu" },
            { id: "d", text: "Ununbium, Uub" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Using IUPAC temporary nomenclature roots (1 = un, 9 = enn + ium), 119 is un + un + enn + ium = Ununennium with symbol Uue.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An element X belongs to Period 3 and Group 16 of the Modern Periodic Table. Which set of properties correctly describes X and its highest oxide?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Valence shell 3s^2 3p^4; oxide XO3 is strongly acidic" },
            { id: "b", text: "Valence shell 3s^2 3p^2; oxide XO2 is amphoteric" },
            { id: "c", text: "Valence shell 3s^2 3p^5; oxide X2O7 is neutral" },
            { id: "d", text: "Valence shell 3s^2 3p^3; oxide X2O5 is strongly basic" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Period 3, Group 16 is Sulfur (Z = 16, [Ne] 3s^2 3p^4). Its highest oxide is SO3 (XO3), which dissolves in water to form H2SO4 and is strongly acidic.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): The second ionization enthalpy (IE2) of Oxygen is higher than that of Nitrogen. Reason (R): Removing one electron from Oxygen (2p^4) leaves O+ with a half-filled, extra-stable 2p^3 configuration.",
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
            "While IE1(N) > IE1(O), after losing 1 electron O+ achieves 2s^2 2p^3 (half-filled) while N+ has 2s^2 2p^2. Removing the next electron from half-filled O+ requires much higher energy, so IE2(O) > IE2(N).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Among the Group 13 elements, Aluminium hydroxide Al(OH)3 is amphoteric, reacting with both acids and strong alkalis.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Like Al2O3, Al(OH)3 is amphoteric: it reacts with HCl to form AlCl3 and with NaOH to form Na[Al(OH)4].",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements regarding periodic trends and diagonal relationships are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Lithium shows diagonal similarity with Magnesium due to comparable ionic radii and charge-to-radius ratio." },
            { id: "b", text: "On the Pauling scale, Fluorine has the highest electronegativity (4.0)." },
            { id: "c", text: "Across a period from left to right, atomic radius generally decreases as effective nuclear charge increases." },
            { id: "d", text: "Noble gases have large negative electron gain enthalpies because of their high nuclear charge." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are true periodic trends. (d) is false because noble gases have stable closed-shell octets and therefore possess large POSITIVE electron gain enthalpies.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Chemical Bonding and Molecular Structure",
      description:
        "Ch. 4 — Lewis structures, formal charge, Fajans' rules, VSEPR theory, Valence Bond Theory & hybridization, dipole moment, Molecular Orbital Theory (MOT), and hydrogen bonding.",
      htmlContent: `
        <h2>1. Learning Objectives & Bonding Theories</h2>
        <p>Chemical bonds determine molecular shape, polarity, reactivity, and boiling points. This cornerstone chapter progresses from Lewis octets and VSEPR shapes to hybridization and Molecular Orbital Theory (MOT).</p>
        <ul>
          <li>Calculate formal charges and predict ionic vs covalent character using Fajans' rules.</li>
          <li>Predict electron-pair geometry, molecular shape, and bond angles via VSEPR &amp; hybridization.</li>
          <li>Draw MO energy-level diagrams for <span class="note-formula">B<sub>2</sub>, C<sub>2</sub>, N<sub>2</sub>, O<sub>2</sub>, F<sub>2</sub></span> to compute bond order and magnetic character.</li>
        </ul>

        <h2>2. VSEPR Theory & Hybridization Master Table</h2>
        <p><strong>Steric Number Formula:</strong> <span class="note-formula">H = &frac12; (V + M - C + A)</span>, where <span class="note-formula">V</span> = central atom valence e<sup>-</sup>, <span class="note-formula">M</span> = monovalent side atoms (H, F, Cl...), <span class="note-formula">C</span> = cation charge, <span class="note-formula">A</span> = anion charge.</p>
        <table>
          <thead>
            <tr>
              <th>Steric No. &amp; Hybridization</th>
              <th>Lone Pairs</th>
              <th>Molecular Shape &amp; Bond Angle</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2 (<span class="note-formula">sp</span>)</td>
              <td>0</td>
              <td>Linear (<span class="note-formula">180&deg;</span>)</td>
              <td><span class="note-formula">BeCl<sub>2</sub>, CO<sub>2</sub>, C<sub>2</sub>H<sub>2</sub></span></td>
            </tr>
            <tr>
              <td>3 (<span class="note-formula">sp<sup>2</sup></span>)</td>
              <td>0 / 1</td>
              <td>Trigonal planar (<span class="note-formula">120&deg;</span>) / Bent (&lt;<span class="note-formula">120&deg;</span>)</td>
              <td><span class="note-formula">BF<sub>3</sub></span> / <span class="note-formula">SO<sub>2</sub>, O<sub>3</sub></span></td>
            </tr>
            <tr>
              <td>4 (<span class="note-formula">sp<sup>3</sup></span>)</td>
              <td>0 / 1 / 2</td>
              <td>Tetrahedral (<span class="note-formula">109.5&deg;</span>) / Pyramidal (<span class="note-formula">107&deg;</span>) / Bent (<span class="note-formula">104.5&deg;</span>)</td>
              <td><span class="note-formula">CH<sub>4</sub></span> / <span class="note-formula">NH<sub>3</sub></span> / <span class="note-formula">H<sub>2</sub>O</span></td>
            </tr>
            <tr>
              <td>5 (<span class="note-formula">sp<sup>3</sup>d</span>)</td>
              <td>0 / 1 / 2 / 3</td>
              <td>TBP / See-saw / T-shaped / Linear</td>
              <td><span class="note-formula">PCl<sub>5</sub> / SF<sub>4</sub> / ClF<sub>3</sub> / XeF<sub>2</sub></span></td>
            </tr>
            <tr>
              <td>6 (<span class="note-formula">sp<sup>3</sup>d<sup>2</sup></span>)</td>
              <td>0 / 1 / 2</td>
              <td>Octahedral (<span class="note-formula">90&deg;</span>) / Square pyramidal / Square planar</td>
              <td><span class="note-formula">SF<sub>6</sub> / BrF<sub>5</sub> / XeF<sub>4</sub></span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Molecular Orbital Theory (MOT) — Crucial s-p Mixing Shift</span>
          <ul>
            <li><strong>Up to 14 electrons (<span class="note-formula">B<sub>2</sub>, C<sub>2</sub>, N<sub>2</sub></span>):</strong> <span class="note-formula">&sigma;1s &lt; &sigma;*1s &lt; &sigma;2s &lt; &sigma;*2s &lt; (&pi;2p<sub>x</sub> = &pi;2p<sub>y</sub>) &lt; &sigma;2p<sub>z</sub> &lt; (&pi;*2p<sub>x</sub> = &pi;*2p<sub>y</sub>) &lt; &sigma;*2p<sub>z</sub></span>.</li>
            <li><strong>15 to 20 electrons (<span class="note-formula">O<sub>2</sub>, F<sub>2</sub>, Ne<sub>2</sub></span>):</strong> <span class="note-formula">&sigma;2p<sub>z</sub></span> drops BELOW <span class="note-formula">&pi;2p<sub>x</sub> = &pi;2p<sub>y</sub></span>!</li>
            <li><strong>Bond Order:</strong> <span class="note-formula">BO = &frac12; (N<sub>b</sub> - N<sub>a</sub>)</span>. Higher BO &rArr; shorter bond length &amp; higher bond dissociation energy.</li>
            <li><strong>Magnetic Behaviour:</strong> <span class="note-formula">B<sub>2</sub></span> (10 e<sup>-</sup>) and <span class="note-formula">O<sub>2</sub></span> (16 e<sup>-</sup>) have 2 unpaired e<sup>-</sup> in <span class="note-formula">&pi;</span> / <span class="note-formula">&pi;*</span> &rArr; <strong>Paramagnetic</strong>!</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Shape & Hybridization of XeF<sub>4</sub> and ClF<sub>3</sub></span>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><strong><span class="note-formula">XeF<sub>4</sub></span>:</strong> <span class="note-formula">H = &frac12;(8 + 4) = 6</span> (<span class="note-formula">sp<sup>3</sup>d<sup>2</sup></span>, octahedral e<sup>-</sup> geometry). With 4 bond pairs and 2 lone pairs on opposite axial sites, shape is <strong>Square Planar</strong> (dipole moment <span class="note-formula">&mu; = 0</span>).</li>
            <li><strong><span class="note-formula">ClF<sub>3</sub></span>:</strong> <span class="note-formula">H = &frac12;(7 + 3) = 5</span> (<span class="note-formula">sp<sup>3</sup>d</span>, TBP). Both lone pairs occupy equatorial sites (to minimize 90&deg; LP-BP repulsion), giving a <strong>bent T-shaped</strong> molecule.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Comparing O<sub>2</sub>, O<sub>2</sub><sup>+</sup>, O<sub>2</sub><sup>-</sup>, and O<sub>2</sub><sup>2-</sup> via MOT</span>
          <p><strong>Solution:</strong> Adding electrons enters the antibonding <span class="note-formula">&pi;*2p</span> orbitals, lowering Bond Order:</p>
          <ul>
            <li><span class="note-formula">O<sub>2</sub><sup>+</sup></span> (15 e<sup>-</sup>): BO = <span class="note-formula">2.5</span> (shortest bond, paramagnetic).</li>
            <li><span class="note-formula">O<sub>2</sub></span> (16 e<sup>-</sup>): BO = <span class="note-formula">2.0</span> (paramagnetic).</li>
            <li><span class="note-formula">O<sub>2</sub><sup>-</sup></span> (17 e<sup>-</sup>): BO = <span class="note-formula">1.5</span> (paramagnetic).</li>
            <li><span class="note-formula">O<sub>2</sub><sup>2-</sup></span> (18 e<sup>-</sup>): BO = <span class="note-formula">1.0</span> (longest bond, <strong>diamagnetic</strong>).</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Dipole Moment: NH<sub>3</sub> vs NF<sub>3</sub></span>
          <p><strong>Problem:</strong> Why is the dipole moment of <span class="note-formula">NH<sub>3</sub></span> (<span class="note-formula">1.47 D</span>) much larger than <span class="note-formula">NF<sub>3</sub></span> (<span class="note-formula">0.24 D</span>) despite F being far more electronegative?</p>
          <p><strong>Solution:</strong> In <span class="note-formula">NH<sub>3</sub></span>, all three N&larr;H bond dipoles point upward toward N, reinforcing the upward lone-pair orbital dipole. In <span class="note-formula">NF<sub>3</sub></span>, the three N&rarr;F dipoles point downward toward F, largely cancelling the upward lone-pair dipole.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Important Reminders</span>
          <ul>
            <li><strong>Bent's Rule:</strong> In <span class="note-formula">sp<sup>3</sup>d</span> TBP geometry (<span class="note-formula">PCl<sub>5</sub></span>), lone pairs and less electronegative groups prefer equatorial positions, while more electronegative atoms (F) occupy axial positions (axial bonds are longer &amp; weaker).</li>
            <li><strong>Hydrogen Bonding:</strong> Intermolecular H-bonding (e.g., <em>p</em>-nitrophenol) raises boiling point; intramolecular H-bonding (e.g., <em>o</em>-nitrophenol) lowers boiling point and enhances steam volatility.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Chemical Bonding — VSEPR & MOT Cheat Sheet",
          description: "Quick revision table of molecular shapes, bond angles, and MO bond orders.",
          htmlContent: `
            <h2>High-Yield Bonding Summary</h2>
            <ul>
              <li><strong>Zero Dipole Moment Symmetrical Shapes:</strong> <span class="note-formula">BF<sub>3</sub>, CH<sub>4</sub>, PCl<sub>5</sub>, SF<sub>6</sub>, XeF<sub>2</sub>, XeF<sub>4</sub>, CO<sub>2</sub></span>.</li>
              <li><strong>MOT Paramagnetic Species (10, 16, odd e<sup>-</sup>):</strong> <span class="note-formula">B<sub>2</sub> (BO=1), O<sub>2</sub> (BO=2), O<sub>2</sub><sup>+</sup> (2.5), O<sub>2</sub><sup>-</sup> (1.5), NO (2.5)</span>.</li>
              <li><strong>Fajans' Rules (More Covalent Character):</strong> Small cation + large polarizable anion + high charge + pseudo-noble gas <span class="note-formula">18 e<sup>-</sup></span> shell (e.g., <span class="note-formula">Cu<sup>+</sup></span> vs <span class="note-formula">Na<sup>+</sup></span>).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which of the following molecules/ions are paramagnetic according to Molecular Orbital Theory?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "O2" },
            { id: "b", text: "B2" },
            { id: "c", text: "N2" },
            { id: "d", text: "C2" },
          ],
          correctAnswers: ["a", "b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "B2 (10 e-) has 2 unpaired electrons in degenerate pi2p orbitals, and O2 (16 e-) has 2 unpaired electrons in pi*2p orbitals, making both paramagnetic. C2 (12 e-) and N2 (14 e-) have all electrons paired (diamagnetic).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What are the hybridization of the central atom and the molecular geometry of SF4?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "sp3, Tetrahedral" },
            { id: "b", text: "sp3d, See-saw" },
            { id: "c", text: "sp3d2, Square planar" },
            { id: "d", text: "sp3d, T-shaped" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "For SF4: steric number H = 1/2(6 + 4) = 5 => sp3d hybridization. With 4 bond pairs and 1 equatorial lone pair, the molecular shape is see-saw.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Arrange O2+, O2, O2-, and O2(2-) in order of INCREASING O-O bond length:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "O2(2-) < O2- < O2 < O2+" },
            { id: "b", text: "O2+ < O2 < O2- < O2(2-)" },
            { id: "c", text: "O2 < O2+ < O2- < O2(2-)" },
            { id: "d", text: "O2+ < O2- < O2 < O2(2-)" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Bond Orders are O2+ (2.5) > O2 (2.0) > O2- (1.5) > O2(2-) (1.0). Higher bond order means shorter bond length, so length increases from O2+ to O2(2-).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: o-Nitrophenol has a higher boiling point than p-nitrophenol because o-nitrophenol forms strong intermolecular hydrogen bonds.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. o-Nitrophenol forms INTRAMOLECULAR H-bonding (chelation), making it steam-volatile with a LOWER boiling point than p-nitrophenol (which associates via intermolecular H-bonds).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "According to VSEPR theory, what are the molecular shapes of BrF5 and XeF4 respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Square pyramidal and Square planar" },
            { id: "b", text: "Trigonal bipyramidal and Tetrahedral" },
            { id: "c", text: "Octahedral and See-saw" },
            { id: "d", text: "Pentagonal planar and Tetrahedral" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "BrF5 has 5 bond pairs + 1 lone pair (steric number 6, sp^3 d^2) => Square pyramidal. XeF4 has 4 bond pairs + 2 lone pairs (steric number 6, sp^3 d^2) => Square planar.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following molecules has a ZERO net dipole moment despite having polar covalent bonds?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "NF3" },
            { id: "b", text: "BF3" },
            { id: "c", text: "NH3" },
            { id: "d", text: "H2O" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "BF3 is symmetrical trigonal planar (sp^2, 120 deg), so the three B-F bond dipoles cancel exactly to give mu = 0 D. NF3, NH3, and H2O have lone-pair asymmetries yielding non-zero dipole moments.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): The dipole moment of NH3 (1.47 D) is significantly greater than that of NF3 (0.23 D). Reason (R): In NH3 the orbital dipole of the lone pair reinforces the N-H bond dipoles, whereas in NF3 the lone-pair orbital dipole opposes the resultant of the three N-F bond dipoles.",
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
            "Because N is more electronegative than H, N-H dipoles point toward N (same direction as the lone pair), while F is more electronegative than N, so N-F dipoles point away from N (opposing the lone pair).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In the carbonate ion (CO3^2-), all three carbon-oxygen bonds have identical bond length and a formal bond order of 1.33 due to resonance.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. CO3^2- is a resonance hybrid of 3 equivalent canonical structures (one C=O and two C-O^-), yielding an average C-O bond order of (2 + 1 + 1)/3 = 4/3 = 1.33.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements regarding Fajans' rules and Molecular Orbital Theory (MOT) are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Smaller cation size and larger anion size increase covalent character in an ionic bond." },
            { id: "b", text: "According to MOT, C2 has a bond order of 2 consisting of two pi bonds and zero sigma bonds." },
            { id: "c", text: "Be2 and He2 do not exist as stable diatomic molecules because their MOT bond order is zero." },
            { id: "d", text: "The sigma(2p_z) orbital is lower in energy than pi(2p_x) and pi(2p_y) for N2." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are accurate NCERT/MOT facts. (d) is false because due to s-p mixing in B2, C2, and N2, pi(2p_x) = pi(2p_y) lie LOWER in energy than sigma(2p_z).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Thermodynamics",
      description:
        "Ch. 5 — System & surroundings, IUPAC First Law (Delta U = q + w), enthalpy (Delta H = Delta U + Delta ng RT), Hess's law, bond enthalpies, entropy, and Gibbs free energy (Delta G = Delta H - T Delta S).",
      htmlContent: `
        <h2>1. Learning Objectives & Chemical Energetics</h2>
        <p>Chemical thermodynamics answers two fundamental questions: how much heat is absorbed or released in a reaction, and whether the reaction proceeds spontaneously under given conditions.</p>
        <ul>
          <li>Apply IUPAC First Law sign conventions (<span class="note-formula">&Delta;U = q + w</span>) and compute reversible vs irreversible work.</li>
          <li>Convert between <span class="note-formula">&Delta;H</span> and <span class="note-formula">&Delta;U</span> using <span class="note-formula">&Delta;H = &Delta;U + &Delta;n<sub>g</sub>RT</span>.</li>
          <li>Calculate reaction enthalpies via Hess's Law, enthalpies of formation, and bond enthalpies.</li>
          <li>Predict spontaneity using entropy (<span class="note-formula">&Delta;S</span>) and Gibbs free energy (<span class="note-formula">&Delta;G = &Delta;H - T&Delta;S</span>).</li>
        </ul>

        <h2>2. IUPAC First Law, Enthalpy & Spontaneity</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">IUPAC Sign Convention (Chemistry)</span>
          <ul>
            <li><strong>First Law:</strong> <span class="note-formula">&Delta;U = q + w</span>, where <span class="note-formula">q &gt; 0</span> (heat absorbed BY system) and <span class="note-formula">w &gt; 0</span> (work done ON system, compression).</li>
            <li><strong>Irreversible PV Work:</strong> <span class="note-formula">w = -P<sub>ext</sub>(V<sub>2</sub> - V<sub>1</sub>)</span>.</li>
            <li><strong>Reversible Isothermal Work:</strong> <span class="note-formula">w<sub>rev</sub> = -2.303 nRT log<sub>10</sub>(V<sub>2</sub>/V<sub>1</sub>) = -2.303 nRT log<sub>10</sub>(P<sub>1</sub>/P<sub>2</sub>)</span>.</li>
            <li><strong>Enthalpy Relation:</strong> <span class="note-formula">&Delta;H = &Delta;U + &Delta;n<sub>g</sub>RT</span> (<span class="note-formula">&Delta;n<sub>g</sub></span> = gaseous moles of products &minus; gaseous moles of reactants).</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th><span class="note-formula">&Delta;H</span></th>
              <th><span class="note-formula">&Delta;S</span></th>
              <th><span class="note-formula">&Delta;G = &Delta;H - T&Delta;S</span></th>
              <th>Spontaneity Condition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">-ve</span> (Exothermic)</td>
              <td><span class="note-formula">+ve</span></td>
              <td>Always <span class="note-formula">-ve</span></td>
              <td>Spontaneous at ALL temperatures</td>
            </tr>
            <tr>
              <td><span class="note-formula">+ve</span> (Endothermic)</td>
              <td><span class="note-formula">-ve</span></td>
              <td>Always <span class="note-formula">+ve</span></td>
              <td>Non-spontaneous at ALL temperatures</td>
            </tr>
            <tr>
              <td><span class="note-formula">-ve</span></td>
              <td><span class="note-formula">-ve</span></td>
              <td><span class="note-formula">-ve</span> at low <span class="note-formula">T</span></td>
              <td>Spontaneous below <span class="note-formula">T = &Delta;H/&Delta;S</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">+ve</span></td>
              <td><span class="note-formula">+ve</span></td>
              <td><span class="note-formula">-ve</span> at high <span class="note-formula">T</span></td>
              <td>Spontaneous above <span class="note-formula">T = &Delta;H/&Delta;S</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Reaction Enthalpies & Equilibrium Link</span>
          <ul>
            <li>From standard enthalpies of formation: <span class="note-formula">&Delta;<sub>r</sub>H&deg; = &Sigma; &Delta;<sub>f</sub>H&deg;(products) - &Sigma; &Delta;<sub>f</sub>H&deg;(reactants)</span> (elements in standard reference state have <span class="note-formula">&Delta;<sub>f</sub>H&deg; = 0</span>).</li>
            <li>From bond enthalpies: <span class="note-formula">&Delta;<sub>r</sub>H&deg; = &Sigma; BE(reactant bonds broken) - &Sigma; BE(product bonds formed)</span>.</li>
            <li>Equilibrium Constant Link: <span class="note-formula">&Delta;<sub>r</sub>G&deg; = -2.303 RT log<sub>10</sub> K</span>.</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Converting Delta H and Delta U</span>
          <p><strong>Problem:</strong> For the combustion of benzene at <span class="note-formula">298 K</span>: <span class="note-formula">C<sub>6</sub>H<sub>6</sub>(l) + (15/2) O<sub>2</sub>(g) &rarr; 6 CO<sub>2</sub>(g) + 3 H<sub>2</sub>O(l)</span>, <span class="note-formula">&Delta;U = -3263.9 kJ/mol</span>. Find <span class="note-formula">&Delta;H</span> (<span class="note-formula">R = 8.314 J/mol&middot;K</span>).</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Count gaseous moles only: <span class="note-formula">&Delta;n<sub>g</sub> = 6 - 7.5 = -1.5 mol</span> (ignore liquids!).</li>
            <li><span class="note-formula">&Delta;n<sub>g</sub>RT = (-1.5)(8.314)(298) = -3716.4 J = -3.72 kJ</span>.</li>
            <li><span class="note-formula">&Delta;H = -3263.9 - 3.72 = -3267.6 kJ/mol</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Crossover Temperature for Spontaneity</span>
          <p><strong>Problem:</strong> For a reaction, <span class="note-formula">&Delta;H = +40 kJ/mol</span> and <span class="note-formula">&Delta;S = +100 J/mol&middot;K</span>. Above what temperature does the reaction become spontaneous?</p>
          <p><strong>Solution:</strong> At equilibrium <span class="note-formula">&Delta;G = 0 &rArr; T<sub>eq</sub> = &Delta;H / &Delta;S = 40,000 J / 100 J&middot;K<sup>-1</sup> = 400 K</span>. Above <span class="note-formula">400 K</span> (<span class="note-formula">127&deg;C</span>), <span class="note-formula">T&Delta;S &gt; &Delta;H</span> so <span class="note-formula">&Delta;G &lt; 0</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Calculating K from Delta G&deg;</span>
          <p><strong>Problem:</strong> If <span class="note-formula">&Delta;G&deg; = -11.41 kJ/mol</span> at <span class="note-formula">298 K</span>, find <span class="note-formula">K</span> (<span class="note-formula">2.303 &times; 8.314 &times; 298 = 5706 J/mol</span>).</p>
          <p><strong>Solution:</strong> <span class="note-formula">log<sub>10</sub> K = -&Delta;G&deg; / (2.303 RT) = 11410 / 5706 = 2.0 &rArr; K = 10<sup>2</sup> = 100</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch the Units & Signs!</span>
          <ul>
            <li><span class="note-formula">&Delta;H</span> is almost always given in <strong>kJ/mol</strong> while <span class="note-formula">&Delta;S</span> is given in <strong>J/mol&middot;K</strong>! Always convert both to Joules (or kJ) before computing <span class="note-formula">&Delta;G = &Delta;H - T&Delta;S</span>.</li>
            <li>For an ideal gas expanding into vacuum (free expansion), <span class="note-formula">P<sub>ext</sub> = 0 &rArr; w = 0</span>; if adiabatic too (<span class="note-formula">q = 0</span>), then <span class="note-formula">&Delta;U = 0</span> and <span class="note-formula">&Delta;T = 0</span>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "For the reaction 2 NH3(g) -> N2(g) + 3 H2(g), what is the relation between Delta H and Delta U?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Delta H = Delta U" },
            { id: "b", text: "Delta H = Delta U + 2RT" },
            { id: "c", text: "Delta H = Delta U - 2RT" },
            { id: "d", text: "Delta H = Delta U + RT" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Delta n_g = gaseous products - gaseous reactants = (1 + 3) - 2 = +2. Therefore Delta H = Delta U + 2RT.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In an isothermal reversible expansion of 2 moles of an ideal gas from 2 L to 20 L at 300 K (R = 8.314 J/mol.K), what is the IUPAC work done w?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "+11.49 kJ" },
            { id: "b", text: "-11.49 kJ" },
            { id: "c", text: "-5.74 kJ" },
            { id: "d", text: "0 kJ" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Under Chemistry IUPAC convention, w = -2.303 n R T log10(V2/V1) = -2.303 * 2 * 8.314 * 300 * log10(10) = -11488 J = -11.49 kJ (work done by the system is negative).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following are extensive thermodynamic properties?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Enthalpy (H)" },
            { id: "b", text: "Entropy (S)" },
            { id: "c", text: "Molar heat capacity (C_m)" },
            { id: "d", text: "Gibbs free energy (G)" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "H, S, and G scale directly with the amount/mass of substance (extensive). Molar heat capacity (J/mol.K), temperature, pressure, and density are intensive.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: An endothermic reaction with a decrease in entropy (Delta H > 0, Delta S < 0) can become spontaneous at sufficiently high temperatures.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Since Delta H > 0 and -T Delta S > 0, Delta G = Delta H - T Delta S is strictly positive at ALL temperatures (never spontaneous).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If the standard enthalpies of combustion of C(graphite), H2(g), and CH4(g) are -393.5 kJ/mol, -285.8 kJ/mol, and -890.3 kJ/mol respectively, what is the standard enthalpy of formation Delta_f H^o of CH4(g)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "-74.8 kJ/mol" },
            { id: "b", text: "+74.8 kJ/mol" },
            { id: "c", text: "-211.0 kJ/mol" },
            { id: "d", text: "-1855.4 kJ/mol" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "For C(s) + 2 H2(g) -> CH4(g): Delta_f H^o = Delta_c H^o(C) + 2*Delta_c H^o(H2) - Delta_c H^o(CH4) = -393.5 + 2(-285.8) - (-890.3) = -965.1 + 890.3 = -74.8 kJ/mol.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "At 300 K, an equilibrium reaction has standard Gibbs energy change Delta_r G^o = -5.744 kJ/mol. What is the value of its equilibrium constant K (R = 8.314 J/mol.K, 2.303 RT ~ 5744 J/mol)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10" },
            { id: "b", text: "100" },
            { id: "c", text: "1" },
            { id: "d", text: "0.1" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Delta_r G^o = -2.303 R T log10(K) => -5744 = -5744 * log10(K) => log10(K) = 1 => K = 10.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): The entropy of the universe increases in every spontaneous irreversible process. Reason (R): According to the Second Law of Thermodynamics, Delta S_system + Delta S_surroundings > 0 for any spontaneous process.",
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
            "Total entropy change Delta S_total = Delta S_sys + Delta S_surr is strictly positive for spontaneous (irreversible) changes and zero at equilibrium.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: By convention, the standard enthalpy of formation (Delta_f H^o) of O3(g) at 298 K and 1 bar is zero.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Delta_f H^o is zero ONLY for an element in its most stable reference state (O2(g) for oxygen, C(graphite) for carbon); O3(g) has a positive Delta_f H^o (+142.7 kJ/mol).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following processes are accompanied by an INCREASE in entropy (Delta S > 0)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sublimation of solid camphor into vapour" },
            { id: "b", text: "Decomposition of CaCO3(s) -> CaO(s) + CO2(g)" },
            { id: "c", text: "Dissolving crystalline NaCl in water" },
            { id: "d", text: "Crystallization of sucrose from a supersaturated aqueous solution" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Sublimation (solid -> gas), gas evolution (Delta n_g = +1), and dissolution of an ionic crystal all increase disorder (Delta S > 0). Crystallization orders solute particles into a crystal lattice (Delta S < 0).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Equilibrium",
      description:
        "Ch. 6 — Law of mass action, Kp vs Kc, reaction quotient Q, Le Chatelier's principle, Arrhenius/Bronsted/Lewis acids & bases, pH, buffers, hydrolysis, and solubility product Ksp.",
      htmlContent: `
        <h2>1. Learning Objectives & Dynamic Balance</h2>
        <p>Equilibrium splits into two vast pillars: <strong>Chemical Equilibrium</strong> (reversible gaseous/aqueous reactions and Le Chatelier's shifts) and <strong>Ionic Equilibrium</strong> (acids, bases, pH, buffers, salt hydrolysis, and sparingly soluble salts).</p>
        <ul>
          <li>Relate <span class="note-formula">K<sub>p</sub></span> and <span class="note-formula">K<sub>c</sub></span> and predict reaction direction by comparing <span class="note-formula">Q</span> with <span class="note-formula">K</span>.</li>
          <li>Apply Le Chatelier's principle to changes in concentration, pressure, inert gas, and temperature.</li>
          <li>Calculate pH of strong/weak acids, mixtures, buffers (Henderson-Hasselbalch), and salts.</li>
          <li>Solve common-ion and precipitation problems using Solubility Product <span class="note-formula">K<sub>sp</sub></span>.</li>
        </ul>

        <h2>2. Chemical Equilibrium & Le Chatelier's Principle</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Equilibrium Constants & Reaction Quotient</span>
          <ul>
            <li>For <span class="note-formula">aA + bB &rightleftharpoons; cC + dD</span>: <span class="note-formula">K<sub>c</sub> = [C]<sup>c</sup>[D]<sup>d</sup> / ([A]<sup>a</sup>[B]<sup>b</sup>)</span> (omit pure solids and pure liquids!).</li>
            <li><span class="note-formula">K<sub>p</sub> = K<sub>c</sub>(RT)<sup>&Delta;n<sub>g</sub></sup></span>.</li>
            <li><strong>Direction:</strong> If <span class="note-formula">Q &lt; K</span> &rArr; forward; <span class="note-formula">Q &gt; K</span> &rArr; backward; <span class="note-formula">Q = K</span> &rArr; equilibrium.</li>
            <li><strong>Only Temperature</strong> changes the numerical value of <span class="note-formula">K</span> (van 't Hoff: endothermic shifts forward on heating; exothermic shifts backward). Catalysts speed up both rates equally without altering <span class="note-formula">K</span>.</li>
          </ul>
        </div>

        <h2>3. Ionic Equilibrium Master Formula Table</h2>
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Key Equation</th>
              <th>Validity / Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Water Auto-ionization</td>
              <td><span class="note-formula">K<sub>w</sub> = [H<sup>+</sup>][OH<sup>-</sup>] = 10<sup>-14</sup></span> (298 K)</td>
              <td><span class="note-formula">pH + pOH = pK<sub>w</sub> = 14</span> (drops at higher T)</td>
            </tr>
            <tr>
              <td>Weak Acid (<span class="note-formula">HA</span>, conc. <span class="note-formula">c</span>)</td>
              <td><span class="note-formula">[H<sup>+</sup>] = c&alpha; = &radic;(K<sub>a</sub> c)</span></td>
              <td>Valid when <span class="note-formula">&alpha; &lt; 0.05</span>; <span class="note-formula">pH = &frac12;(pK<sub>a</sub> - log c)</span></td>
            </tr>
            <tr>
              <td>Acidic Buffer (<span class="note-formula">HA + NaA</span>)</td>
              <td><span class="note-formula">pH = pK<sub>a</sub> + log([Salt]/[Acid])</span></td>
              <td>Max buffer capacity when <span class="note-formula">[Salt] = [Acid]</span> (<span class="note-formula">pH = pK<sub>a</sub></span>)</td>
            </tr>
            <tr>
              <td>Salt of Weak Acid + Weak Base</td>
              <td><span class="note-formula">pH = 7 + &frac12;(pK<sub>a</sub> - pK<sub>b</sub>)</span></td>
              <td>Independent of salt concentration!</td>
            </tr>
            <tr>
              <td>Solubility Product (<span class="note-formula">A<sub>x</sub>B<sub>y</sub></span>)</td>
              <td><span class="note-formula">K<sub>sp</sub> = x<sup>x</sup> y<sup>y</sup> S<sup>x+y</sup></span></td>
              <td>Precipitation occurs iff <span class="note-formula">Q<sub>sp</sub> &gt; K<sub>sp</sub></span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — pH of Very Dilute Strong Acid</span>
          <p><strong>Problem:</strong> Calculate the pH of <span class="note-formula">10<sup>-8</sup> M HCl</span> aqueous solution at <span class="note-formula">298 K</span>.</p>
          <p><strong>Solution:</strong> Do NOT write <span class="note-formula">pH = 8</span> (an acid cannot be basic!). Water itself contributes <span class="note-formula">[H<sup>+</sup>]</span>:</p>
          <ol>
            <li>Let water produce <span class="note-formula">x</span> mol/L of <span class="note-formula">H<sup>+</sup></span> and <span class="note-formula">OH<sup>-</sup></span>. Total <span class="note-formula">[H<sup>+</sup>] = 10<sup>-8</sup> + x</span>; <span class="note-formula">[OH<sup>-</sup>] = x</span>.</li>
            <li><span class="note-formula">(10<sup>-8</sup> + x)x = 10<sup>-14</sup> &rArr; x<sup>2</sup> + 10<sup>-8</sup>x - 10<sup>-14</sup> = 0 &rArr; x = 0.95 &times; 10<sup>-7</sup> M</span>.</li>
            <li>Total <span class="note-formula">[H<sup>+</sup>] = 1.05 &times; 10<sup>-7</sup> M &rArr; pH = 7 - log(1.05) = 6.98</span> (slightly acidic!).</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Buffer pH Calculation</span>
          <p><strong>Problem:</strong> Find the pH of a buffer containing <span class="note-formula">0.1 M CH<sub>3</sub>COOH</span> (<span class="note-formula">K<sub>a</sub> = 1.8 &times; 10<sup>-5</sup></span>, <span class="note-formula">pK<sub>a</sub> = 4.74</span>) and <span class="note-formula">0.2 M CH<sub>3</sub>COONa</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">pH = 4.74 + log<sub>10</sub>(0.2 / 0.1) = 4.74 + 0.30 = 5.04</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Common Ion Effect on Solubility</span>
          <p><strong>Problem:</strong> The <span class="note-formula">K<sub>sp</sub></span> of <span class="note-formula">AgCl</span> is <span class="note-formula">1.8 &times; 10<sup>-10</sup></span>. Find its molar solubility in <span class="note-formula">0.1 M NaCl</span> solution.</p>
          <p><strong>Solution:</strong> Let solubility be <span class="note-formula">S</span>. <span class="note-formula">[Ag<sup>+</sup>] = S</span>, <span class="note-formula">[Cl<sup>-</sup>] = 0.1 + S &approx; 0.1 M</span>. Then <span class="note-formula">S(0.1) = 1.8 &times; 10<sup>-10</sup> &rArr; S = 1.8 &times; 10<sup>-9</sup> M</span> (vastly lower than <span class="note-formula">1.34 &times; 10<sup>-5</sup> M</span> in pure water!).</p>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">High-Yield Equilibrium Checks</span>
          <ul>
            <li>Adding an <strong>inert gas at constant volume</strong> does NOT alter molar concentrations or partial pressures of reacting gases, so equilibrium does NOT shift! At constant pressure, it lowers partial pressures and shifts toward <em>more gaseous moles</em>.</li>
            <li>Every Bronsted conjugate pair differs by exactly one <span class="note-formula">H<sup>+</sup></span> (e.g., conjugate base of <span class="note-formula">H<sub>2</sub>PO<sub>4</sub><sup>-</sup></span> is <span class="note-formula">HPO<sub>4</sub><sup>2-</sup></span>).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "For the exothermic Haber reaction N2(g) + 3H2(g) <=> 2NH3(g) (Delta H = -92.4 kJ), which changes will shift equilibrium toward higher NH3 yield?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Increasing total pressure by compressing the container" },
            { id: "b", text: "Decreasing temperature" },
            { id: "c", text: "Adding an iron catalyst" },
            { id: "d", text: "Adding an inert gas (Ar) at constant volume" },
          ],
          correctAnswers: ["a", "b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Higher pressure shifts toward fewer gas moles (4 -> 2, forward) (a). Exothermic reactions favour lower temperature (b). Catalysts (c) and inert gas at constant volume (d) do not shift equilibrium.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the conjugate base of HSO4- and the conjugate acid of NH3 respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "H2SO4 and NH2-" },
            { id: "b", text: "SO4(2-) and NH4+" },
            { id: "c", text: "SO4(2-) and NH2-" },
            { id: "d", text: "H2SO4 and NH4+" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Remove H+ from HSO4- to get its conjugate base SO4(2-). Add H+ to NH3 to get its conjugate acid NH4+.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If the solubility of sparingly soluble salt A2B3 is S mol/L, what is its solubility product K_sp in terms of S?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 S^5" },
            { id: "b", text: "36 S^5" },
            { id: "c", text: "108 S^5" },
            { id: "d", text: "27 S^4" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "A2B3 <=> 2A(3+) + 3B(2-). K_sp = (2S)^2 * (3S)^3 = 4S^2 * 27S^3 = 108 S^5.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: An aqueous solution of 10^-8 M HCl at 25 deg C has a pH of 8.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Accounting for water auto-ionization ([H+] ~ 1.05 x 10^-7 M), the pH is 6.98 (acidic, < 7).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "For the gas-phase equilibrium PCl5(g) <=> PCl3(g) + Cl2(g) at 500 K, K_c = 0.04 mol/L. What is K_p in terms of R and T?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.04 * (RT)" },
            { id: "b", text: "0.04 / (RT)" },
            { id: "c", text: "0.04 * (RT)^2" },
            { id: "d", text: "0.04" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Delta n_g = (1 + 1) - 1 = +1. Since K_p = K_c (RT)^(Delta n_g), K_p = 0.04 * (RT)^1.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A buffer solution is prepared by mixing 0.1 M CH3COOH (pK_a = 4.74) and 0.1 M CH3COONa in equal volumes. What is the pH of this acidic buffer?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4.74" },
            { id: "b", text: "5.74" },
            { id: "c", text: "3.74" },
            { id: "d", text: "7.00" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By the Henderson-Hasselbalch equation, pH = pK_a + log10([Salt]/[Acid]). When equal volumes of equal molarity are mixed, [Salt] = [Acid], so log10(1) = 0 and pH = pK_a = 4.74.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Addition of an inert gas at constant volume does not alter the equilibrium composition of N2(g) + 3H2(g) <=> 2NH3(g). Reason (R): At constant volume, adding an inert gas increases total pressure without changing the partial pressures or molar concentrations of the reacting species.",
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
            "At constant volume, molar concentrations [reactants] and [products] remain unchanged, so the reaction quotient Q remains equal to K_c and no shift occurs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Addition of NaCl to a saturated aqueous solution of AgCl suppresses the solubility of AgCl due to the Common Ion Effect.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. NaCl supplies excess Cl- ions; to keep [Ag+][Cl-] = K_sp constant, equilibrium shifts backward and AgCl precipitates out.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following species can act as Lewis Acids (electron-pair acceptors)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "BF3" },
            { id: "b", text: "AlCl3" },
            { id: "c", text: "Fe3+" },
            { id: "d", text: "NH3" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "BF3 and AlCl3 are electron-deficient (incomplete octet of 6 electrons on B/Al) and Fe3+ has vacant d-orbitals, making them Lewis acids. NH3 has a lone pair on N and acts as a Lewis base.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Redox Reactions",
      description:
        "Ch. 7 — Oxidation number rules, disproportionation, balancing via oxidation-number & ion-electron (half-reaction) methods, n-factor, and electrochemical cells / SHE.",
      htmlContent: `
        <h2>1. Learning Objectives & Electron Transfer</h2>
        <p>Oxidation-reduction (redox) reactions drive respiration, batteries, metallurgy, and titrations. You will learn to track oxidation states systematically, balance complex ionic equations in acidic and basic media, and interpret standard electrode potentials.</p>
        <ul>
          <li>Assign oxidation numbers accurately—including peroxides, superoxides, and fractional/structural averages.</li>
          <li>Identify oxidizing agents, reducing agents, and disproportionation reactions.</li>
          <li>Balance redox equations by both the Oxidation Number method and Half-Reaction (Ion-Electron) method.</li>
          <li>Compute <span class="note-formula">E&deg;<sub>cell</sub></span> from Standard Reduction Potentials.</li>
        </ul>

        <h2>2. Oxidation Number Rules & Types of Redox Reactions</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Oxidation State Rules & Exceptions</span>
          <ul>
            <li>Free elements (<span class="note-formula">O<sub>2</sub>, P<sub>4</sub>, S<sub>8</sub></span>) = <span class="note-formula">0</span>; Alkali metals = <span class="note-formula">+1</span>; Alkaline earth = <span class="note-formula">+2</span>; Fluorine = ALWAYS <span class="note-formula">-1</span>.</li>
            <li>Oxygen is <span class="note-formula">-2</span>, EXCEPT in peroxides (<span class="note-formula">H<sub>2</sub>O<sub>2</sub>, Na<sub>2</sub>O<sub>2</sub></span>: <span class="note-formula">-1</span>), superoxides (<span class="note-formula">KO<sub>2</sub></span>: <span class="note-formula">-1/2</span>), <span class="note-formula">OF<sub>2</sub></span> (<span class="note-formula">+2</span>), and <span class="note-formula">O<sub>2</sub>F<sub>2</sub></span> (<span class="note-formula">+1</span>).</li>
            <li><strong>Disproportionation:</strong> Same element in an intermediate oxidation state gets simultaneously oxidized and reduced (e.g., <span class="note-formula">2H<sub>2</sub>O<sub>2</sub> &rarr; 2H<sub>2</sub>O + O<sub>2</sub></span>; <span class="note-formula">Cl<sub>2</sub> + 2OH<sup>-</sup> &rarr; Cl<sup>-</sup> + ClO<sup>-</sup> + H<sub>2</sub>O</span>).</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Special Compound</th>
              <th>Central Atom Oxidation State(s)</th>
              <th>Structural Reason</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">CrO<sub>5</sub></span> (Butterfly peroxide)</td>
              <td>Cr = <strong>+6</strong> (not +10!)</td>
              <td>Contains 2 peroxo (<span class="note-formula">-O-O-</span>) bridges (<span class="note-formula">4 &times; (-1)</span>) + 1 oxo (<span class="note-formula">-2</span>)</td>
            </tr>
            <tr>
              <td><span class="note-formula">H<sub>2</sub>SO<sub>5</sub></span> (Caro's acid)</td>
              <td>S = <strong>+6</strong></td>
              <td>Contains one <span class="note-formula">-O-O-H</span> peroxide linkage</td>
            </tr>
            <tr>
              <td><span class="note-formula">Fe<sub>3</sub>O<sub>4</sub></span></td>
              <td>Avg +8/3 (1 Fe<sup>2+</sup> + 2 Fe<sup>3+</sup>)</td>
              <td>Mixed oxide <span class="note-formula">FeO &middot; Fe<sub>2</sub>O<sub>3</sub></span></td>
            </tr>
            <tr>
              <td><span class="note-formula">CaOCl<sub>2</sub></span> (Bleaching powder)</td>
              <td>Cl = <strong>+1</strong> and <strong>-1</strong></td>
              <td>Mixed salt <span class="note-formula">Ca(OCl)Cl</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Balancing in Acidic Medium (Half-Reaction Method)</span>
          <p><strong>Problem:</strong> Balance <span class="note-formula">MnO<sub>4</sub><sup>-</sup> + Fe<sup>2+</sup> &rarr; Mn<sup>2+</sup> + Fe<sup>3+</sup></span> in acidic medium.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Reduction half: <span class="note-formula">MnO<sub>4</sub><sup>-</sup> + 8H<sup>+</sup> + 5e<sup>-</sup> &rarr; Mn<sup>2+</sup> + 4H<sub>2</sub>O</span>.</li>
            <li>Oxidation half: <span class="note-formula">Fe<sup>2+</sup> &rarr; Fe<sup>3+</sup> + e<sup>-</sup></span> (multiply by 5).</li>
            <li>Add both: <span class="note-formula">MnO<sub>4</sub><sup>-</sup> + 5Fe<sup>2+</sup> + 8H<sup>+</sup> &rarr; Mn<sup>2+</sup> + 5Fe<sup>3+</sup> + 4H<sub>2</sub>O</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Balancing Disproportionation in Basic Medium</span>
          <p><strong>Problem:</strong> Balance <span class="note-formula">P<sub>4</sub> + OH<sup>-</sup> &rarr; PH<sub>3</sub> + H<sub>2</sub>PO<sub>2</sub><sup>-</sup></span>.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>P goes from <span class="note-formula">0 &rarr; -3</span> in <span class="note-formula">PH<sub>3</sub></span> (gain 3e<sup>-</sup> per P) and <span class="note-formula">0 &rarr; +1</span> in <span class="note-formula">H<sub>2</sub>PO<sub>2</sub><sup>-</sup></span> (loss 1e<sup>-</sup> per P).</li>
            <li>Cross-multiply electron exchange (1 : 3 ratio of P atoms): <span class="note-formula">P<sub>4</sub> &rarr; PH<sub>3</sub> + 3H<sub>2</sub>PO<sub>2</sub><sup>-</sup></span>.</li>
            <li>Balance charge (-3 on right) with <span class="note-formula">3OH<sup>-</sup></span> on left, then balance O &amp; H with <span class="note-formula">3H<sub>2</sub>O</span> on left: <span class="note-formula">P<sub>4</sub> + 3OH<sup>-</sup> + 3H<sub>2</sub>O &rarr; PH<sub>3</sub> + 3H<sub>2</sub>PO<sub>2</sub><sup>-</sup></span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Galvanic Cell & n-Factor</span>
          <p><strong>Problem:</strong> Given <span class="note-formula">E&deg;(Cu<sup>2+</sup>/Cu) = +0.34 V</span> and <span class="note-formula">E&deg;(Zn<sup>2+</sup>/Zn) = -0.76 V</span>, compute <span class="note-formula">E&deg;<sub>cell</sub></span> for a Daniell cell.</p>
          <p><strong>Solution:</strong> Cathode (higher SRP) = Cu, Anode = Zn. <span class="note-formula">E&deg;<sub>cell</sub> = E&deg;<sub>cathode</sub> - E&deg;<sub>anode</sub> = +0.34 - (-0.76) = +1.10 V</span>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Caution on Maximum Oxidation State</span>
          <ul>
            <li>An element can NEVER exceed its group valence electrons (e.g., S max +6, Cr max +6, N max +5). Whenever a blind algebraic calculation gives &gt; group number (like Cr = +10 in <span class="note-formula">CrO<sub>5</sub></span>), a <strong>peroxide (-O-O-) linkage</strong> is present!</li>
            <li><span class="note-formula">F<sub>2</sub></span> never disproportionates because fluorine is the most electronegative element and cannot show a positive oxidation state.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What are the oxidation numbers of Cr in CrO5 and S in H2SO5 (Caro's acid) respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "+10 and +8" },
            { id: "b", text: "+6 and +6" },
            { id: "c", text: "+6 and +8" },
            { id: "d", text: "+5 and +6" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "CrO5 has two peroxide linkages (4 O atoms at -1) and one oxo (O at -2), giving Cr = +6. H2SO5 has one peroxide bond (2 O at -1) and three O at -2, giving S = +6.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following reactions represent disproportionation reactions?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "2 H2O2 -> 2 H2O + O2" },
            { id: "b", text: "Cl2 + 2 OH- -> Cl- + ClO- + H2O" },
            { id: "c", text: "P4 + 3 OH- + 3 H2O -> PH3 + 3 H2PO2-" },
            { id: "d", text: "CaCO3 -> CaO + CO2" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "In (a) O goes from -1 to -2 and 0; in (b) Cl goes from 0 to -1 and +1; in (c) P goes from 0 to -3 and +1. Reaction (d) is non-redox thermal decomposition.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the balanced acidic equation: a MnO4- + b C2O4(2-) + c H+ -> d Mn2+ + e CO2 + f H2O, what is the ratio a : b?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 : 5" },
            { id: "b", text: "2 : 5" },
            { id: "c", text: "5 : 2" },
            { id: "d", text: "2 : 3" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "MnO4- gains 5e- (Mn +7 -> +2); C2O4(2-) loses 2e- (2C +3 -> 2C +4). Balancing e-: 2 MnO4- + 5 C2O4(2-) + 16 H+ -> 2 Mn2+ + 10 CO2 + 8 H2O. Ratio a : b = 2 : 5.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Fluorine (F2) undergoes disproportionation in cold dilute NaOH solution just like Chlorine (Cl2).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Fluorine cannot exhibit a positive oxidation state, so it never disproportionates; instead it reacts with NaOH to form F- and OF2/O2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many moles of KMnO4 are needed to completely oxidize 5 moles of FeC2O4 (ferrous oxalate) in acidic medium?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 moles" },
            { id: "b", text: "1 mole" },
            { id: "c", text: "5 moles" },
            { id: "d", text: "2 moles" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "In FeC2O4, Fe2+ -> Fe3+ (1 e-) AND C2O4^2- -> 2 CO2 (2 e-), so total n-factor of FeC2O4 = 3. For KMnO4 in acid, MnO4- -> Mn2+ has n-factor = 5. By equivalence: n(KMnO4) * 5 = 5 * 3 => n(KMnO4) = 3 moles.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Given standard reduction potentials: E^o(Zn2+/Zn) = -0.76 V, E^o(Cu2+/Cu) = +0.34 V, and E^o(Ag+/Ag) = +0.80 V. What is the standard EMF (E^o_cell) of a Daniell cell (Zn | Zn2+ || Cu2+ | Cu)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "+1.10 V" },
            { id: "b", text: "-0.42 V" },
            { id: "c", text: "+0.42 V" },
            { id: "d", text: "+1.56 V" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "E^o_cell = E^o_cathode - E^o_anode = E^o(Cu2+/Cu) - E^o(Zn2+/Zn) = +0.34 - (-0.76) = +1.10 V.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): In the reaction Fe3O4, the average oxidation state of Iron is +8/3, because Fe3O4 is a mixed oxide FeO . Fe2O3. Reason (R): One Fe atom is in the +2 oxidation state and two Fe atoms are in the +3 oxidation state.",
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
            "Averaging one Fe(+2) and two Fe(+3) gives (2 + 3 + 3)/3 = +8/3, confirming why fractional oxidation numbers arise as structural averages.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In a galvanic electrochemical cell, oxidation takes place at the anode, which carries a negative polarity, while reduction takes place at the positive cathode.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. In a galvanic cell (like Daniell cell), electrons are released at the anode (negative terminal) via oxidation and consumed at the cathode (positive terminal) via reduction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following compounds can act as BOTH an oxidizing agent and a reducing agent?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "H2O2 (O in -1 state)" },
            { id: "b", text: "SO2 (S in +4 state)" },
            { id: "c", text: "HNO2 (N in +3 state)" },
            { id: "d", text: "KMnO4 (Mn in +7 state)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Species in intermediate oxidation states (O in -1, S in +4, N in +3) can both increase and decrease their oxidation numbers. Mn in KMnO4 is already in its maximum (+7) state and can only act as an oxidizing agent.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Organic Chemistry – Some Basic Principles and Techniques",
      description:
        "Ch. 8 — Hybridization in organic molecules, IUPAC nomenclature, structural & stereoisomerism, inductive/resonance/hyperconjugation effects, reaction intermediates, and qualitative/quantitative analysis.",
      htmlContent: `
        <h2>1. Learning Objectives & General Organic Chemistry (GOC)</h2>
        <p>Every organic reaction mechanism in Class 11 and 12 rests on General Organic Chemistry (GOC). Mastering IUPAC naming, electron-displacement effects, and carbocation/carbanion/radical stability makes organic chemistry deeply logical.</p>
        <ul>
          <li>Determine carbon hybridization and <span class="note-formula">&sigma;/&pi;</span> bond counts.</li>
          <li>Apply IUPAC rules including priority table for polyfunctional compounds.</li>
          <li>Classify structural isomers and explain Inductive (<span class="note-formula">I</span>), Resonance (<span class="note-formula">R/M</span>), Electromeric (<span class="note-formula">E</span>), and Hyperconjugation effects.</li>
          <li>Understand Lassaigne's test (N, S, halogens) and Kjeldahl/Dumas/Carius estimation.</li>
        </ul>

        <h2>2. IUPAC Nomenclature & Priority Order</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">IUPAC Name Template & Group Priority</span>
          <p><span class="note-formula">2&deg; Prefix (Substituents) + 1&deg; Prefix (cyclo) + Word Root + 1&deg; Suffix (ane/ene/yne) + 2&deg; Suffix (Principal FG)</span></p>
          <p><strong>Priority Order (highest to lowest):</strong> <span class="note-formula">-COOH &gt; -SO<sub>3</sub>H &gt; -COOR &gt; -COCl &gt; -CONH<sub>2</sub> &gt; -CN &gt; -CHO &gt; &gt;C=O &gt; -OH &gt; -NH<sub>2</sub> &gt; C=C &gt; C&equiv;C &gt; -R/-X/-NO<sub>2</sub>/-OR</span>.</p>
        </div>

        <h2>3. Electronic Effects & Reactive Intermediates</h2>
        <table>
          <thead>
            <tr>
              <th>Intermediate</th>
              <th>Geometry &amp; Hybridization</th>
              <th>Stability Order</th>
              <th>Stabilized By</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Carbocation (<span class="note-formula">R<sub>3</sub>C<sup>+</sup></span>)</td>
              <td>Trigonal planar (<span class="note-formula">sp<sup>2</sup></span>, 6 e<sup>-</sup>)</td>
              <td>Benzyl/Allyl &gt; <span class="note-formula">3&deg; &gt; 2&deg; &gt; 1&deg; &gt; CH<sub>3</sub><sup>+</sup></span></td>
              <td><span class="note-formula">+R, +I</span>, Hyperconjugation (<span class="note-formula">&alpha;</span>-H)</td>
            </tr>
            <tr>
              <td>Carbanion (<span class="note-formula">R<sub>3</sub>C<sup>-</sup></span>)</td>
              <td>Pyramidal (<span class="note-formula">sp<sup>3</sup></span>, 8 e<sup>-</sup>)</td>
              <td><span class="note-formula">CH<sub>3</sub><sup>-</sup> &gt; 1&deg; &gt; 2&deg; &gt; 3&deg;</span> (resonance &gt; all)</td>
              <td><span class="note-formula">-R, -I</span>, higher s-character (<span class="note-formula">sp &gt; sp<sup>2</sup> &gt; sp<sup>3</sup></span>)</td>
            </tr>
            <tr>
              <td>Free Radical (<span class="note-formula">R<sub>3</sub>C&bull;</span>)</td>
              <td>Planar (<span class="note-formula">sp<sup>2</sup></span>, 7 e<sup>-</sup>)</td>
              <td>Benzyl/Allyl &gt; <span class="note-formula">3&deg; &gt; 2&deg; &gt; 1&deg; &gt; &bull;CH<sub>3</sub></span></td>
              <td><span class="note-formula">+R</span>, Hyperconjugation</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Qualitative Analysis (Lassaigne's Sodium Fusion Extract)</span>
          <ul>
            <li><strong>Nitrogen:</strong> Prussian blue colour (<span class="note-formula">Fe<sub>4</sub>[Fe(CN)<sub>6</sub>]<sub>3</sub></span>) on adding <span class="note-formula">FeSO<sub>4</sub> + FeCl<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub></span>.</li>
            <li><strong>Sulfur:</strong> Violet colour with sodium nitroprusside, or black <span class="note-formula">PbS</span> precipitate with lead acetate.</li>
            <li><strong>N &amp; S together:</strong> Blood-red colour (<span class="note-formula">[Fe(SCN)]<sup>2+</sup></span>) with <span class="note-formula">FeCl<sub>3</sub></span>.</li>
            <li><strong>Halogens:</strong> White (<span class="note-formula">AgCl</span>, soluble in <span class="note-formula">NH<sub>4</sub>OH</span>), pale yellow (<span class="note-formula">AgBr</span>, sparingly soluble), yellow (<span class="note-formula">AgI</span>, insoluble).</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Polyfunctional IUPAC Naming</span>
          <p><strong>Problem:</strong> Write the IUPAC name of <span class="note-formula">CH<sub>3</sub>-CO-CH<sub>2</sub>-CH(OH)-COOH</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">-COOH</span> is the principal functional group (C1). Numbering gives <span class="note-formula">C2(OH), C3(CH<sub>2</sub>), C4(C=O), C5(CH<sub>3</sub>)</span>. Alphabetical prefixes: <em>2-hydroxy-4-oxo</em> &rArr; <strong>2-Hydroxy-4-oxopentanoic acid</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Comparing Hyperconjugation in Alkenes & Carbocations</span>
          <p><strong>Problem:</strong> Rank <span class="note-formula">(CH<sub>3</sub>)<sub>2</sub>C=C(CH<sub>3</sub>)<sub>2</sub></span>, <span class="note-formula">CH<sub>3</sub>CH=CHCH<sub>3</sub></span>, and <span class="note-formula">CH<sub>2</sub>=CH<sub>2</sub></span> in increasing stability.</p>
          <p><strong>Solution:</strong> Count <span class="note-formula">&alpha;</span>-hydrogens attached to carbons adjacent to <span class="note-formula">C=C</span>: Ethene (<span class="note-formula">0 &alpha;-H</span>) &lt; But-2-ene (<span class="note-formula">6 &alpha;-H</span>) &lt; 2,3-Dimethylbut-2-ene (<span class="note-formula">12 &alpha;-H</span>). More <span class="note-formula">&alpha;</span>-H &rArr; greater hyperconjugation &rArr; higher stability.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Kjeldahl Percentage of Nitrogen</span>
          <p><strong>Problem:</strong> Ammonia evolved from <span class="note-formula">0.5 g</span> of an organic compound neutralized <span class="note-formula">10 mL</span> of <span class="note-formula">1 M H<sub>2</sub>SO<sub>4</sub></span>. Calculate the percentage of nitrogen.</p>
          <p><strong>Solution:</strong> <span class="note-formula">10 mL of 1 M H<sub>2</sub>SO<sub>4</sub> = 20 mL of 1 M NH<sub>3</sub></span>. <span class="note-formula">% N = (1.4 &times; M &times; V<sub>mL</sub> &times; basicity) / w = (1.4 &times; 1 &times; 10 &times; 2) / 0.5 = 56%</span>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Important Reminders</span>
          <ul>
            <li><strong>Kjeldahl's Method Limitation:</strong> It CANNOT estimate nitrogen present in nitro (<span class="note-formula">-NO<sub>2</sub></span>), azo (<span class="note-formula">-N=N-</span>), or ring nitrogen (pyridine) groups—use Dumas method instead!</li>
            <li>In <span class="note-formula">CH<sub>3</sub>-C&equiv;CH</span>, the terminal C is <span class="note-formula">sp</span> hybridized (50% s-character, very electronegative), making terminal alkyne H acidic!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "GOC — Resonance, Inductive & Hyperconjugation Quick Sheet",
          description: "Compact cheat sheet for acid/base strength, carbocation stability, and qualitative tests.",
          htmlContent: `
            <h2>GOC Stability & Effect Cheat Sheet</h2>
            <ul>
              <li><strong>Effect Strength Order:</strong> Resonance (<span class="note-formula">M/R</span>) &gt; Hyperconjugation (<span class="note-formula">H</span>) &gt; Inductive (<span class="note-formula">I</span>) (except halogens where <span class="note-formula">-I &gt; +R</span> for reactivity).</li>
              <li><strong>Acidic Strength:</strong> Increased by <span class="note-formula">-R, -I</span> (stabilizes conjugate base); decreased by <span class="note-formula">+R, +I</span>.</li>
              <li><strong>Electrophiles (e<sup>-</sup> lovers):</strong> <span class="note-formula">NO<sub>2</sub><sup>+</sup>, BF<sub>3</sub>, AlCl<sub>3</sub>, SO<sub>3</sub>, R<sup>+</sup></span>.</li>
              <li><strong>Nucleophiles (nucleus lovers):</strong> <span class="note-formula">OH<sup>-</sup>, CN<sup>-</sup>, NH<sub>3</sub>, R-MgX, H<sub>2</sub>O</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the correct IUPAC name of CH3-CH(CH3)-CH=CH-COOH?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2-Methylpent-3-enoic acid" },
            { id: "b", text: "4-Methylpent-2-enoic acid" },
            { id: "c", text: "4-Methylpent-3-enoic acid" },
            { id: "d", text: "1-Carboxy-3-methylbut-1-ene" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Numbering starts from the -COOH carbon (C1): C1(COOH)-C2(CH)=C3(CH)-C4(CH-CH3)-C5(CH3). Double bond is at C2, methyl at C4 => 4-methylpent-2-enoic acid.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements about Lassaigne's test and nitrogen estimation are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Nitrogen forms NaCN during sodium fusion" },
            { id: "b", text: "Presence of both N and S produces a blood-red colour with FeCl3" },
            { id: "c", text: "Kjeldahl's method works accurately for nitrobenzene and pyridine" },
            { id: "d", text: "Prussian blue colour confirms nitrogen" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Na + C + N -> NaCN (a) giving Prussian blue (d); N + S forms NaSCN giving blood-red [Fe(SCN)]2+ (b). Kjeldahl fails for nitro, azo, and ring-N compounds (c false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which carbocation is the MOST stable among the following?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "CH3-CH2+" },
            { id: "b", text: "(CH3)2CH+" },
            { id: "c", text: "(CH3)3C+" },
            { id: "d", text: "CH2=CH+" },
          ],
          correctAnswers: ["c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "tert-Butyl carbocation (CH3)3C+ has 9 alpha-hydrogens for hyperconjugation and three +I methyl groups, making it far more stable than 2 deg (6 alpha-H), 1 deg (3 alpha-H), or unstable vinyl cation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: All structural isomers must have the exact same molecular formula but different connectivity of atoms.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. Structural (constitutional) isomers share the same molecular formula while differing in bonding sequence/connectivity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many sigma and pi bonds are present in tetracyanoethylene, (CN)2C=C(CN)2?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9 sigma and 9 pi bonds" },
            { id: "b", text: "9 sigma and 8 pi bonds" },
            { id: "c", text: "8 sigma and 9 pi bonds" },
            { id: "d", text: "10 sigma and 8 pi bonds" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Bonds present: one C=C (1 sigma, 1 pi), four C-C single bonds (4 sigma), and four C≡N triple bonds (4 sigma, 8 pi). Total = (1 + 4 + 4) = 9 sigma bonds and (1 + 8) = 9 pi bonds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Dumas' method for nitrogen estimation, 0.30 g of an organic compound gave 50 mL of N2 gas collected at 300 K and 715 mmHg pressure (aqueous tension at 300 K = 15 mmHg). What is the approximate percentage of nitrogen in the compound?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "17.46%" },
            { id: "b", text: "28.00%" },
            { id: "c", text: "8.73%" },
            { id: "d", text: "34.92%" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Dry N2 pressure P1 = 715 - 15 = 700 mmHg. At STP (760 mmHg, 273 K): V_STP = (700 * 50 * 273) / (760 * 300) = 41.9 mL. %N = (28 * 41.9 * 100) / (22400 * 0.30) = 17.46%.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): A mixture of chloroform (b.p. 334 K) and aniline (b.p. 457 K) can be separated easily by simple distillation. Reason (R): Simple distillation is effective when liquids differ sufficiently in their boiling points and do not decompose below their boiling points.",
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
            "With a large boiling-point gap of 123 K, chloroform distils over first cleanly while aniline remains in the flask.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Metamerism is exhibited by ethers and ketones having different alkyl chains on either side of the divalent or carbonyl functional group (e.g., diethyl ether and methyl propyl ether).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "True. CH3CH2-O-CH2CH3 and CH3-O-CH2CH2CH3 share formula C4H10O and functional group (-O-) while differing in alkyl chain sizes on the two sides (metamers).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following statements about electronic displacement effects in organic chemistry are CORRECT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Inductive effect (I-effect) is a permanent sigma-bond polarization that decays rapidly beyond 3–4 carbons." },
            { id: "b", text: "Hyperconjugation ('no-bond resonance') explains the higher stability of (CH3)3C+ compared to CH3CH2+." },
            { id: "c", text: "Electromeric effect (E-effect) is a temporary effect occurring only in the presence of an attacking reagent." },
            { id: "d", text: "The -NO2 group exerts a strong +M (electron-donating resonance) effect on a benzene ring." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "(a), (b), and (c) are true GOC principles. (d) is false because -NO2 is a strong electron-withdrawing (-M and -I) meta-directing group.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Hydrocarbons",
      description:
        "Ch. 9 — Alkanes (conformations, Wurtz & Kolbe, halogenation), Alkenes (geometrical isomerism, Markovnikov/Kharasch addition, ozonolysis), Alkynes (acidic H, Lindlar vs Birch), and Benzene (aromaticity & EAS mechanisms).",
      htmlContent: `
        <h2>1. Learning Objectives & Hydrocarbon Families</h2>
        <p>Hydrocarbons—compounds of carbon and hydrogen only—form the backbone of organic synthesis. In this chapter you master preparation, conformations, stereoselective additions, ozonolysis, and Electrophilic Aromatic Substitution (EAS).</p>
        <ul>
          <li>Draw Sawhorse and Newman projections for ethane conformations (staggered vs eclipsed).</li>
          <li>Apply Markovnikov's rule (carbocation mechanism) and Kharasch peroxide effect (free-radical anti-Markovnikov, HBr only!).</li>
          <li>Reconstruct parent alkenes from ozonolysis products (<span class="note-formula">O<sub>3</sub> / Zn-H<sub>2</sub>O</span>).</li>
          <li>Predict products and directing effects (<span class="note-formula">o/p</span> vs <span class="note-formula">m</span>) in Benzene EAS reactions.</li>
        </ul>

        <h2>2. Key Reactions Across Alkanes, Alkenes, Alkynes & Arenes</h2>
        <table>
          <thead>
            <tr>
              <th>Class / Reaction</th>
              <th>Reagent &amp; Condition</th>
              <th>Product &amp; Stereochemistry / Regioselectivity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Wurtz Reaction (Alkanes)</td>
              <td><span class="note-formula">2 R-X + 2 Na / dry ether</span></td>
              <td><span class="note-formula">R-R</span> (best for symmetrical even-C alkanes)</td>
            </tr>
            <tr>
              <td>Alkene + <span class="note-formula">HX</span> (no peroxide)</td>
              <td><span class="note-formula">HCl / HBr / HI</span></td>
              <td><strong>Markovnikov:</strong> H adds to C with more H (via most stable carbocation)</td>
            </tr>
            <tr>
              <td>Alkene + <span class="note-formula">HBr / Peroxide</span></td>
              <td><span class="note-formula">HBr + (C<sub>6</sub>H<sub>5</sub>CO)<sub>2</sub>O<sub>2</sub></span></td>
              <td><strong>Anti-Markovnikov:</strong> Br adds to less substituted C (free radical; HBr ONLY!)</td>
            </tr>
            <tr>
              <td>Reductive Ozonolysis</td>
              <td><span class="note-formula">1. O<sub>3</sub>, 2. Zn / H<sub>2</sub>O</span></td>
              <td>Cleaves <span class="note-formula">C=C</span> into two <span class="note-formula">C=O</span> (aldehydes/ketones)</td>
            </tr>
            <tr>
              <td>Alkyne Partial Reduction</td>
              <td><span class="note-formula">H<sub>2</sub> / Pd-CaCO<sub>3</sub></span> (Lindlar) vs <span class="note-formula">Na / liq. NH<sub>3</sub></span></td>
              <td>Lindlar gives <strong>cis-alkene</strong>; Na/liq NH<sub>3</sub> gives <strong>trans-alkene</strong></td>
            </tr>
            <tr>
              <td>Alkyne Hydration</td>
              <td><span class="note-formula">HgSO<sub>4</sub> / H<sub>2</sub>SO<sub>4</sub> (333 K)</span></td>
              <td>Ethyne &rarr; Ethanal; Higher alkynes &rarr; Ketone (via enol tautomerism)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Aromaticity (Hückel's Rule) & Electrophilic Aromatic Substitution (EAS)</span>
          <ul>
            <li>A molecule is <strong>aromatic</strong> if it is: (1) Cyclic, (2) Planar, (3) Completely conjugated, and (4) Has <span class="note-formula">(4n + 2) &pi;</span> electrons (<span class="note-formula">2, 6, 10, 14...</span>).</li>
            <li><strong>Benzene EAS:</strong> Nitration (<span class="note-formula">conc. HNO<sub>3</sub> + conc. H<sub>2</sub>SO<sub>4</sub></span>, electrophile <span class="note-formula">NO<sub>2</sub><sup>+</sup></span>); Friedel-Crafts Alkylation/Acylation (<span class="note-formula">R-Cl / AlCl<sub>3</sub></span>); Sulfonation (<span class="note-formula">SO<sub>3</sub></span>).</li>
            <li><strong>Directing Groups:</strong> <span class="note-formula">-OH, -NH<sub>2</sub>, -OCH<sub>3</sub>, -R</span> (activating, <em>o/p</em>-directing); Halogens <span class="note-formula">-X</span> (deactivating, yet <em>o/p</em>-directing!); <span class="note-formula">-NO<sub>2</sub>, -CN, -CHO, -COOH</span> (deactivating, <em>meta</em>-directing).</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Mechanism & Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Ozonolysis Reverse Engineering</span>
          <p><strong>Problem:</strong> An alkene A on reductive ozonolysis gives equimolar ethanal (<span class="note-formula">CH<sub>3</sub>CHO</span>) and propanone (<span class="note-formula">(CH<sub>3</sub>)<sub>2</sub>C=O</span>). Identify A and its IUPAC name.</p>
          <p><strong>Solution:</strong> Remove both <span class="note-formula">=O</span> atoms and join the two carbonyl carbons with a <span class="note-formula">C=C</span> bond: <span class="note-formula">CH<sub>3</sub>-CH=C(CH<sub>3</sub>)<sub>2</sub></span> &rArr; <strong>2-Methylbut-2-ene</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Carbocation Rearrangement in HBr Addition</span>
          <p><strong>Problem:</strong> Predict the major product when <span class="note-formula">3-methylbut-1-ene</span> reacts with <span class="note-formula">HBr</span> (no peroxide).</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Protonation at C1 gives a <span class="note-formula">2&deg;</span> carbocation: <span class="note-formula">(CH<sub>3</sub>)<sub>2</sub>CH-CH<sup>+</sup>-CH<sub>3</sub></span>.</li>
            <li>A rapid <strong>1,2-hydride shift</strong> produces the much more stable <span class="note-formula">3&deg;</span> carbocation: <span class="note-formula">(CH<sub>3</sub>)<sub>2</sub>C<sup>+</sup>-CH<sub>2</sub>-CH<sub>3</sub></span>.</li>
            <li><span class="note-formula">Br<sup>-</sup></span> attacks to yield <strong>2-bromo-2-methylbutane</strong> as the major product!</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Converting Ethyne to Benzene & Acetophenone</span>
          <p><strong>Problem:</strong> Convert ethyne into acetophenone (<span class="note-formula">C<sub>6</sub>H<sub>5</sub>COCH<sub>3</sub></span>).</p>
          <p><strong>Solution:</strong> (1) Pass ethyne through red-hot iron tube at <span class="note-formula">873 K</span> &rarr; cyclic polymerization gives <strong>Benzene</strong>. (2) Friedel-Crafts acylation with <span class="note-formula">CH<sub>3</sub>COCl / anhydrous AlCl<sub>3</sub></span> &rarr; <strong>Acetophenone</strong>.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for These Classic Traps!</span>
          <ul>
            <li><strong>Peroxide Effect works ONLY with HBr:</strong> With <span class="note-formula">HCl</span> or <span class="note-formula">HI</span>, peroxide does NOT give anti-Markovnikov addition because one propagation step is endothermic.</li>
            <li><strong>Aniline &amp; Nitrobenzene fail Friedel-Crafts:</strong> Nitrobenzene is too strongly deactivated; aniline forms a salt with Lewis acid <span class="note-formula">AlCl<sub>3</sub></span>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Treatment of propene (CH3-CH=CH2) with HBr in the presence of benzoyl peroxide yields primarily:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2-Bromopropane" },
            { id: "b", text: "1-Bromopropane" },
            { id: "c", text: "1,2-Dibromopropane" },
            { id: "d", text: "2-Propanol" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Peroxide triggers free-radical anti-Markovnikov addition (Kharasch effect) with HBr: the Br radical adds to the terminal CH2 carbon to form the more stable secondary radical, giving 1-bromopropane.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following species are aromatic according to Hückel's (4n + 2) pi-electron rule?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Benzene (6 pi electrons)" },
            { id: "b", text: "Cyclopropenyl cation (2 pi electrons)" },
            { id: "c", text: "Cyclobutadiene (4 pi electrons)" },
            { id: "d", text: "Cyclopentadienyl anion (6 pi electrons)" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Benzene (6 pi, n=1), cyclopropenyl cation (2 pi, n=0), and cyclopentadienyl anion (6 pi, n=1) are cyclic, planar, fully conjugated (4n+2) systems. Cyclobutadiene has 4n = 4 pi electrons and is anti-aromatic (c false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An alkene on reductive ozonolysis (O3 followed by Zn/H2O) gives ONLY propanone (CH3COCH3) as the sole organic product. The alkene is:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2-Methylpropene" },
            { id: "b", text: "2,3-Dimethylbut-2-ene" },
            { id: "c", text: "But-2-ene" },
            { id: "d", text: "Hex-3-ene" },
          ],
          correctAnswers: ["b"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Joining two molecules of (CH3)2C=O at their carbonyl carbons gives (CH3)2C=C(CH3)2, which is 2,3-dimethylbut-2-ene.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Reduction of but-2-yne with Na in liquid NH3 produces cis-but-2-ene selectively.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. Birch reduction (Na/liq NH3) gives trans-but-2-ene selectively, whereas Lindlar's catalyst (H2/Pd-CaCO3) gives cis-but-2-ene.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many moles of CH4 gas at STP are formed when 16.4 g of anhydrous sodium acetate (CH3COONa, M = 82 g/mol) is heated strongly with soda-lime (NaOH + CaO)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.20 mol" },
            { id: "b", text: "0.40 mol" },
            { id: "c", text: "0.10 mol" },
            { id: "d", text: "0.50 mol" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Soda-lime decarboxylation: CH3COONa + NaOH --(CaO, heat)--> CH4 + Na2CO3. Moles of CH3COONa = 16.4 / 82 = 0.20 mol, yielding 0.20 mol of CH4.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which reagent distinguishes terminal alkynes (such as but-1-yne) from internal alkynes (such as but-2-yne) by forming a white precipitate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ammoniacal AgNO3 (Tollens' reagent)" },
            { id: "b", text: "Bromine in CCl4" },
            { id: "c", text: "Alkaline KMnO4 (Baeyer's reagent)" },
            { id: "d", text: "Lindlar's catalyst" },
          ],
          correctAnswers: ["a"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Terminal alkynes possess an acidic sp-hybridized C-H hydrogen and react with ammoniacal AgNO3 to form a white precipitate of silver alkynide (R-C≡C-Ag). Br2/CCl4 and Baeyer's reagent react with both terminal and internal alkynes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): In electrophilic aromatic substitution, phenol (-OH) and toluene (-CH3) undergo nitration much faster than benzene and yield mainly ortho- and para-products. Reason (R): Both -OH (+M) and -CH3 (+H/+I) increase electron density at the ortho and para positions of the benzene ring.",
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
            "Activating o/p-directing substituents stabilize the arenium ion intermediate specifically for ortho and para attack by donating electron density.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Newman projections of ethane, the staggered conformation has higher potential energy than the eclipsed conformation due to torsional strain.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "False. The staggered conformation has the LOWEST potential energy (most stable), whereas the eclipsed conformation is ~12.5 kJ/mol higher in energy due to torsional repulsion between aligned C-H bonds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following reactions yield benzene (C6H6) as the major organic product?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cyclic polymerization of ethyne passing through a red-hot iron tube at 873 K" },
            { id: "b", text: "Heating phenol with zinc dust" },
            { id: "c", text: "Decarboxylation of sodium benzoate with soda-lime" },
            { id: "d", text: "Friedel-Crafts acylation of chlorobenzene with CH3COCl / AlCl3" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "3 C2H2 -> C6H6 (red-hot Fe tube), C6H5OH + Zn -> C6H6 + ZnO, and C6H5COONa + NaOH -> C6H6 + Na2CO3 are the three classic NCERT preparations of benzene. (d) yields chloroacetophenone.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
