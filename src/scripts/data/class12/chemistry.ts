import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS12_CHEMISTRY: SeedSubjectSpec = {
  name: "Chemistry",
  description:
    "Rationalized NCERT Class 12 Chemistry (Part I & II, 2026–27) — Physical Chemistry (Solutions, Electrochemistry, Kinetics), Inorganic (d/f-Block, Coordination), and Organic & Biomolecules with named reactions, mechanisms, and board numericals.",
  books: [
    {
      title: "Class 12 Chemistry — Physical Formulas, Named Reactions & Mechanisms Compendium",
      author: "EduPulse Chemistry Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Complete downloadable Class 12 Chemistry handbook covering Raoult's law & van't Hoff factor, Nernst & Kohlrausch equations, integrated rate laws, CFT splitting, SN1/SN2 rules, all NCERT named organic reactions, and Biomolecules structures.",
      fileName: "class12-chemistry-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Physical Chemistry: Solutions, Electrochemistry & Kinetics (Ch. 1 - 3)",
          lines: [
            "1. Solutions: Henry's Law p = K_H * x; Raoult's Law p_total = p_1^0*x_1 + p_2^0*x_2.",
            "   Colligative Properties (with van't Hoff factor i): Delta_p/p_1^0 = i*x_2; Delta_T_b = i*K_b*m; Delta_T_f = i*K_f*m; Pi = i*C*R*T.",
            "   i = (1 + (n-1)*alpha) for dissociation; i = (1 - alpha + alpha/n) for association.",
            "2. Electrochemistry: Nernst Equation (298 K): E_cell = E_cell^0 - (0.059/n)*log(Q); Delta_G^0 = -n*F*E_cell^0 = -2.303*R*T*log(K_c).",
            "   Conductance: kappa = G*(l/A); Lambda_m = (kappa * 1000)/M; Kohlrausch's Law: Lambda_m^0 = nu_+*lambda_+^0 + nu_-*lambda_-^0.",
            "   Faraday's Laws: w = Z*I*t = (M*I*t)/(n*F).",
            "3. Chemical Kinetics: Zero order [R] = [R]_0 - kt, t_1/2 = [R]_0/(2k). First order k = (2.303/t)*log([R]_0/[R]), t_1/2 = 0.693/k.",
            "   Arrhenius Equation: k = A*exp(-E_a/RT); log(k_2/k_1) = (E_a / 2.303*R) * (1/T_1 - 1/T_2).",
          ],
        },
        {
          heading: "Inorganic Chemistry: d/f-Block & Coordination Compounds (Ch. 4 - 5)",
          lines: [
            "4. d- & f-Block: Spin-only magnetic moment mu = sqrt(n(n+2)) BM; Lanthanoid contraction lowers size from La to Lu, making 4d & 5d radii similar.",
            "   K2Cr2O7 (orange Cr2O7^2- <-> yellow CrO4^2- in base) and KMnO4 oxidizing reactions in acidic/neutral/alkaline media.",
            "5. Coordination Compounds: Werner's primary (ionizable) vs secondary (CN) valency; IUPAC naming; Crystal Field Splitting Delta_o vs P; Delta_t = (4/9)*Delta_o.",
          ],
        },
        {
          heading: "Organic Chemistry & Biomolecules (Ch. 6 - 10)",
          lines: [
            "6. Haloalkanes: SN1 (racemization, 3>2>1, polar protic) vs SN2 (Walden inversion, 1>2>3, polar aprotic). Finkelstein, Swarts, Sandmeyer, Wurtz-Fittig.",
            "7. Alcohols/Phenols/Ethers: Lucas test, Reimer-Tiemann, Kolbe's reaction, Williamson ether synthesis.",
            "8. Carbonyls & Acids: Rosenmund, Stephen, Etard, Clemmensen, Wolff-Kishner, Aldol, Cannizzaro, HVZ reaction.",
            "9. Amines: Gabriel phthalimide, Hoffmann bromamide degradation, Carbylamine test (1-deg only), Hinsberg test, Diazonium coupling.",
            "10. Biomolecules: Glucose cyclic hemiacetal, peptide bond, protein denaturation, DNA (A=T, G=C) vs RNA (A=U), Vitamins.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Chemistry — Physical & Inorganic Chemistry Unit Test",
      description:
        "Covers Solutions, Electrochemistry, Chemical Kinetics, d- and f-Block Elements, and Coordination Compounds.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Solutions",
        "Electrochemistry",
        "Chemical Kinetics",
        "The d- and f-Block Elements",
        "Coordination Compounds",
      ],
    },
    {
      title: "Class 12 Chemistry — Organic Chemistry & Biomolecules Unit Test",
      description:
        "Covers Haloalkanes/Haloarenes, Alcohols/Phenols/Ethers, Aldehydes/Ketones/Carboxylic Acids, Amines, and Biomolecules.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Haloalkanes and Haloarenes",
        "Alcohols, Phenols and Ethers",
        "Aldehydes, Ketones and Carboxylic Acids",
        "Amines",
        "Biomolecules",
      ],
    },
  ],
  chapters: [
    {
      title: "Solutions",
      description:
        "NCERT Ch. 1 — Concentration terms, Henry's law, Raoult's law, ideal vs non-ideal azeotropes, colligative properties, and van't Hoff factor.",
      htmlContent: `
        <h2>1. Learning Objectives & Concentration Units</h2>
        <p>A solution is a homogeneous mixture of two or more components. Understanding vapour pressure lowering and colligative properties is vital for desalination (reverse osmosis), antifreeze design, and molar mass determination of macromolecules.</p>
        <ul>
          <li>Convert between molarity (M), molality (m), mole fraction (<span class="note-formula">x</span>), and mass percentage.</li>
          <li>Apply <strong>Henry's Law</strong> and <strong>Raoult's Law</strong> to liquid-gas and liquid-liquid solutions.</li>
          <li>Distinguish positive/negative deviations from Raoult's law and calculate abnormal molar masses using the <strong>van't Hoff factor (i)</strong>.</li>
        </ul>

        <h2>2. Henry's Law, Raoult's Law & Deviations</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Vapour Pressure Laws</span>
          <ul>
            <li><strong>Henry's Law:</strong> <span class="note-formula">p = K_H &middot; x</span>. Higher <span class="note-formula">K_H</span> means <em>lower</em> gas solubility; <span class="note-formula">K_H</span> increases with temperature (aquatic species prefer cold water).</li>
            <li><strong>Raoult's Law (Volatile Components):</strong> <span class="note-formula">p&#8321; = p&#8321;&#8304; x&#8321;</span>, <span class="note-formula">p_total = p&#8322;&#8304; + (p&#8321;&#8304; - p&#8322;&#8304;)x&#8321;</span>.</li>
            <li><strong>Ideal Solution:</strong> <span class="note-formula">&Delta;H_mix = 0</span>, <span class="note-formula">&Delta;V_mix = 0</span> (e.g., n-hexane + n-heptane, benzene + toluene).</li>
            <li><strong>Positive Deviation:</strong> A-B interactions weaker than A-A &amp; B-B &rarr; <span class="note-formula">&Delta;H_mix &gt; 0, &Delta;V_mix &gt; 0</span> &rarr; Minimum-boiling azeotrope (e.g., ethanol + water).</li>
            <li><strong>Negative Deviation:</strong> A-B interactions stronger (H-bonding) &rarr; <span class="note-formula">&Delta;H_mix &lt; 0, &Delta;V_mix &lt; 0</span> &rarr; Maximum-boiling azeotrope (e.g., HNO&#8323; + water, acetone + chloroform).</li>
          </ul>
        </div>

        <h2>3. Colligative Properties & van't Hoff Factor (i)</h2>
        <table>
          <thead>
            <tr>
              <th>Colligative Property</th>
              <th>Formula (with van't Hoff factor i)</th>
              <th>Molar Mass Relation / Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Relative Lowering of Vapour Pressure</td>
              <td><span class="note-formula">(p&#8321;&#8304; - p&#8321;)/p&#8321;&#8304; = i &middot; x&#8322;</span></td>
              <td><span class="note-formula">x&#8322; &approx; n&#8322;/n&#8321;</span> for dilute solutions</td>
            </tr>
            <tr>
              <td>Elevation of Boiling Point</td>
              <td><span class="note-formula">&Delta;T_b = i &middot; K_b &middot; m</span></td>
              <td><span class="note-formula">K_b</span> = ebullioscopic constant (<span class="note-formula">K kg mol&#8315;&sup1;</span>)</td>
            </tr>
            <tr>
              <td>Depression of Freezing Point</td>
              <td><span class="note-formula">&Delta;T_f = i &middot; K_f &middot; m</span></td>
              <td><span class="note-formula">K_f</span> = cryoscopic constant</td>
            </tr>
            <tr>
              <td>Osmotic Pressure</td>
              <td><span class="note-formula">&Pi; = i &middot; C &middot; R &middot; T</span></td>
              <td>Best for proteins/polymers (measured at room T, large magnitude)</td>
            </tr>
          </tbody>
        </table>
        <p><strong>van't Hoff Factor:</strong> <span class="note-formula">i = M_normal / M_abnormal</span>. For dissociation into <span class="note-formula">n</span> ions: <span class="note-formula">i = 1 + (n - 1)&alpha;</span>. For association of <span class="note-formula">n</span> molecules: <span class="note-formula">i = 1 - (1 - 1/n)&alpha;</span>.</p>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Freezing Point Depression with Dissociation</span>
          <p><strong>Problem:</strong> Calculate the freezing point of a solution containing <span class="note-formula">1.9 g MgCl&#8322;</span> (<span class="note-formula">M = 95 g/mol</span>) in <span class="note-formula">50 g</span> water, assuming complete dissociation (<span class="note-formula">K_f = 1.86 K kg/mol</span>).</p>
          <p><strong>Solution:</strong> Moles of MgCl&#8322; = <span class="note-formula">1.9 / 95 = 0.02 mol</span>. Molality <span class="note-formula">m = 0.02 / 0.050 = 0.4 mol/kg</span>. MgCl&#8322; &rarr; Mg&sup2;&#8314; + 2Cl&#8315;, so <span class="note-formula">i = 3</span>. <span class="note-formula">&Delta;T_f = 3 &times; 1.86 &times; 0.4 = 2.232 K</span>. Freezing point = <span class="note-formula">273.15 - 2.232 = 270.92 K (-2.23&deg;C)</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Association of Benzoic Acid in Benzene</span>
          <p><strong>Problem:</strong> <span class="note-formula">2 g</span> benzoic acid (<span class="note-formula">M = 122 g/mol</span>) in <span class="note-formula">25 g</span> benzene shows <span class="note-formula">&Delta;T_f = 1.62 K</span> (<span class="note-formula">K_f = 4.9 K kg/mol</span>). Find the percentage association if it forms a dimer.</p>
          <p><strong>Solution:</strong> Molality <span class="note-formula">m = (2/122) / 0.025 = 0.6557 m</span>. <span class="note-formula">i = &Delta;T_f / (K_f m) = 1.62 / (4.9 &times; 0.6557) = 0.504</span>. For dimerization (<span class="note-formula">n = 2</span>), <span class="note-formula">i = 1 - &alpha;/2 &rArr; &alpha;/2 = 1 - 0.504 = 0.496 &rArr; &alpha; = 0.992 (99.2%)</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Osmotic Pressure & Isotonic Solutions</span>
          <p><strong>Problem:</strong> A 5% (w/v) solution of cane sugar (<span class="note-formula">M = 342</span>) is isotonic with a 0.877% (w/v) solution of substance X at the same temperature. Find the molar mass of X.</p>
          <p><strong>Solution:</strong> Isotonic means equal molarity: <span class="note-formula">5 / 342 = 0.877 / M_X &rArr; M_X = (0.877 &times; 342) / 5 &approx; 60 g/mol</span> (urea).</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Molarity vs Molality</span>
          <p>Molality (<span class="note-formula">m</span>) and mole fraction (<span class="note-formula">x</span>) are <strong>temperature-independent</strong> because they depend only on mass, whereas Molarity (<span class="note-formula">M</span>) depends on solution volume and changes with temperature.</p>
        </div>
      `,
      questions: [
        {
          text: "Which concentration term changes with a change in temperature?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Molality" },
            { id: "b", text: "Mole fraction" },
            { id: "c", text: "Molarity" },
            { id: "d", text: "Mass percentage (w/w)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Molarity equals moles per litre of solution. Since volume expands or contracts with temperature, molarity is temperature-dependent.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pairs form non-ideal solutions showing negative deviation from Raoult's Law (maximum-boiling azeotropes)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Acetone and Chloroform" },
            { id: "b", text: "Nitric acid and Water" },
            { id: "c", text: "Ethanol and Acetone" },
            { id: "d", text: "Phenol and Aniline" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Acetone-chloroform, HNO3-water, and phenol-aniline form stronger intermolecular H-bonds on mixing, giving negative deviation. Ethanol-acetone breaks ethanol H-bonds (positive deviation).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "At the same molarity (0.1 M), which aqueous solution will exhibit the highest boiling point (assuming 100% dissociation)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Glucose" },
            { id: "b", text: "NaCl" },
            { id: "c", text: "CaCl₂" },
            { id: "d", text: "Al₂(SO₄)₃" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "ΔT_b = i K_b m. Al₂(SO₄)₃ dissociates into 2 Al³⁺ + 3 SO₄²⁻ (i = 5), the largest van't Hoff factor among the options.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: According to Henry's Law, gases with a higher value of K_H are more soluble in a liquid at a given partial pressure.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Since p = K_H * x, mole fraction x = p / K_H. Higher K_H implies LOWER solubility at fixed pressure.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Electrochemistry",
      description:
        "NCERT Ch. 2 — Galvanic cells, standard electrode potential, Nernst equation, Gibbs energy & equilibrium constant, molar conductivity, Kohlrausch's law, Faraday's electrolysis laws, and batteries/fuel cells.",
      htmlContent: `
        <h2>1. Learning Objectives & Galvanic Cells</h2>
        <p>Electrochemistry connects chemical reactions with electrical energy—whether generating power spontaneously in Galvanic cells and fuel cells or driving non-spontaneous synthesis in electrolytic cells.</p>
        <ul>
          <li>Represent Galvanic cells using IUPAC notation (<span class="note-formula">Anode || Cathode</span>) and calculate <span class="note-formula">E&deg;_cell</span>.</li>
          <li>Apply the <strong>Nernst Equation</strong> to determine cell EMF, <span class="note-formula">&Delta;G&deg;</span>, and equilibrium constant <span class="note-formula">K_c</span>.</li>
          <li>Apply <strong>Kohlrausch's Law</strong> to weak electrolytes and <strong>Faraday's Laws</strong> to quantitative electrolysis.</li>
        </ul>

        <h2>2. Nernst Equation, Thermodynamics & Conductance</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Electrochemical Equations</span>
          <ul>
            <li><strong>Standard Cell Potential:</strong> <span class="note-formula">E&deg;_cell = E&deg;_cathode - E&deg;_anode</span> (using Standard Reduction Potentials).</li>
            <li><strong>Nernst Equation (at 298 K):</strong> For <span class="note-formula">aA + bB &rarr; cC + dD</span> transferring <span class="note-formula">n</span> electrons: <span class="note-formula">E_cell = E&deg;_cell - (0.0591 / n) log([C]^c [D]^d / [A]^a [B]^b)</span>.</li>
            <li><strong>Gibbs Free Energy & Equilibrium:</strong> <span class="note-formula">&Delta;G&deg; = -n F E&deg;_cell</span> (<span class="note-formula">1 F = 96487 C/mol &approx; 96500 C/mol</span>); At equilibrium (<span class="note-formula">E_cell = 0</span>): <span class="note-formula">E&deg;_cell = (0.0591 / n) log K_c</span>.</li>
            <li><strong>Conductivity & Molar Conductivity:</strong> <span class="note-formula">&kappa; = G &middot; G* = (1/R)(l/A)</span>; <span class="note-formula">&Lambda;_m = (&kappa; &times; 1000) / M</span> (<span class="note-formula">S cm&sup2; mol&#8315;&sup1;</span>).</li>
            <li><strong>Dilution Effect:</strong> On dilution, <span class="note-formula">&kappa;</span> <em>decreases</em> (fewer ions/cm&sup3;), while <span class="note-formula">&Lambda;_m</span> <em>increases</em> (greater inter-ionic separation/higher dissociation <span class="note-formula">&alpha;</span>).</li>
            <li><strong>Kohlrausch's Law:</strong> <span class="note-formula">&Lambda;&deg;_m(A_x B_y) = x &lambda;&deg;(A^y+) + y &lambda;&deg;(B^x-)</span>. Degree of dissociation <span class="note-formula">&alpha; = &Lambda;_m / &Lambda;&deg;_m</span>.</li>
          </ul>
        </div>

        <h2>3. Faraday's Laws & Commercial Cells</h2>
        <table>
          <thead>
            <tr>
              <th>Topic / Cell</th>
              <th>Key Reaction / Formula</th>
              <th>Applications / Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Faraday's 1st &amp; 2nd Laws</td>
              <td><span class="note-formula">w = (M &middot; I &middot; t) / (n &middot; F)</span>; <span class="note-formula">w&#8321;/E&#8321; = w&#8322;/E&#8322;</span></td>
              <td><span class="note-formula">1 F</span> deposits 1 gram-equivalent</td>
            </tr>
            <tr>
              <td>Lead Storage Battery</td>
              <td><span class="note-formula">Pb + PbO&#8322; + 2H&#8322;SO&#8324; &rarr; 2PbSO&#8324; + 2H&#8322;O</span></td>
              <td>Secondary (rechargeable) automotive battery</td>
            </tr>
            <tr>
              <td>H&#8322;-O&#8322; Fuel Cell</td>
              <td><span class="note-formula">2H&#8322; + O&#8322; &rarr; 2H&#8322;O</span> (eff. ~70%)</td>
              <td>Apollo space program; pollution-free water byproduct</td>
            </tr>
            <tr>
              <td>Rusting of Iron (Corrosion)</td>
              <td>Anode: <span class="note-formula">Fe &rarr; Fe&sup2;&#8314; + 2e&#8315;</span>; Cathode: <span class="note-formula">O&#8322; + 4H&#8314; + 4e&#8315; &rarr; 2H&#8322;O</span></td>
              <td>Prevented by galvanization (sacrificial Zn coating)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Nernst Equation & ΔG°</span>
          <p><strong>Problem:</strong> Calculate <span class="note-formula">E_cell</span> and <span class="note-formula">&Delta;G&deg;</span> at 298 K for: <span class="note-formula">Mg(s) | Mg&sup2;&#8314;(0.001 M) || Cu&sup2;&#8314;(0.0001 M) | Cu(s)</span>, given <span class="note-formula">E&deg;(Mg&sup2;&#8314;/Mg) = -2.36 V</span> and <span class="note-formula">E&deg;(Cu&sup2;&#8314;/Cu) = +0.34 V</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">E&deg;_cell = 0.34 - (-2.36) = 2.70 V</span>; <span class="note-formula">n = 2</span>. <span class="note-formula">E_cell = 2.70 - (0.059/2) log(10&#8315;&sup3; / 10&#8315;&#8308;) = 2.70 - 0.0295 log(10) = 2.6705 V</span>. <span class="note-formula">&Delta;G&deg; = -2 &times; 96500 &times; 2.70 = -521.1 kJ/mol</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Kohlrausch's Law for Acetic Acid</span>
          <p><strong>Problem:</strong> Given <span class="note-formula">&Lambda;&deg;_m</span> for HCl, NaCl, and CH&#8323;COONa as <span class="note-formula">426</span>, <span class="note-formula">126</span>, and <span class="note-formula">91 S cm&sup2;/mol</span>. If <span class="note-formula">0.001 M CH&#8323;COOH</span> has <span class="note-formula">&Lambda;_m = 49.5 S cm&sup2;/mol</span>, find <span class="note-formula">&alpha;</span> and <span class="note-formula">K_a</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">&Lambda;&deg;_m(CH&#8323;COOH) = 91 + 426 - 126 = 391 S cm&sup2;/mol</span>. <span class="note-formula">&alpha; = 49.5 / 391 = 0.1266</span>. <span class="note-formula">K_a = C&alpha;&sup2; / (1 - &alpha;) = 0.001 &times; (0.1266)&sup2; / 0.8734 &approx; 1.83 &times; 10&#8315;&#8309;</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Faraday's Electrolysis</span>
          <p><strong>Problem:</strong> A solution of <span class="note-formula">CuSO&#8324;</span> is electrolysed for 10 minutes with <span class="note-formula">1.5 A</span>. Find the mass of Cu deposited (<span class="note-formula">M_Cu = 63.5 g/mol</span>).</p>
          <p><strong>Solution:</strong> <span class="note-formula">Cu&sup2;&#8314; + 2e&#8315; &rarr; Cu</span> (<span class="note-formula">n = 2</span>). <span class="note-formula">w = (63.5 &times; 1.5 &times; 600) / (2 &times; 96500) = 0.296 g</span>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Intensive vs Extensive Property</span>
          <p><span class="note-formula">E&deg;_cell</span> is an <strong>intensive</strong> property (does NOT change if you multiply the cell equation by 2), whereas <span class="note-formula">&Delta;G&deg;</span> is <strong>extensive</strong>—so you must add <span class="note-formula">&Delta;G&deg;</span> values, never <span class="note-formula">E&deg;</span> values, when combining half-reactions!</p>
        </div>
      `,
      questions: [
        {
          text: "On diluting an aqueous solution of an electrolyte, how do conductivity (κ) and molar conductivity (Λ_m) change?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both κ and Λ_m increase" },
            { id: "b", text: "κ decreases while Λ_m increases" },
            { id: "c", text: "κ increases while Λ_m decreases" },
            { id: "d", text: "Both κ and Λ_m decrease" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Dilution reduces the number of ions per unit volume (decreasing κ), while total volume containing 1 mole increases faster than κ drops, raising Λ_m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many Faradays of electricity are required to reduce 1 mole of MnO₄⁻ to Mn²⁺ in acidic medium?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1 F" },
            { id: "b", text: "3 F" },
            { id: "c", text: "5 F" },
            { id: "d", text: "7 F" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Mn changes oxidation state from +7 in MnO₄⁻ to +2 in Mn²⁺, requiring 5 moles of electrons (5 F) per mole of MnO₄⁻.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements regarding Galvanic cells and thermodynamics are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Oxidation occurs at the anode, which is negatively charged in a Galvanic cell" },
            { id: "b", text: "A positive E°_cell corresponds to ΔG° < 0 and K_c > 1" },
            { id: "c", text: "Salt bridge allows flow of electrons between half-cells" },
            { id: "d", text: "Standard Hydrogen Electrode (SHE) is assigned E° = 0.00 V at all temperatures" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "A salt bridge completes the circuit via migration of IONS (not electrons), maintaining electrical neutrality. Options a, b, and d are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In a hydrogen-oxygen fuel cell, chemical energy of combustion is converted directly into electrical energy with higher efficiency than thermal power plants.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Fuel cells achieve ~70% efficiency compared to ~40% for conventional thermal plants.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Chemical Kinetics",
      description:
        "NCERT Ch. 3 — Rate of reaction, rate law, order vs molecularity, zero & first order integrated rate equations, half-life, pseudo-first-order reactions, Arrhenius equation, and collision theory.",
      htmlContent: `
        <h2>1. Learning Objectives & Rate Expressions</h2>
        <p>While thermodynamics tells whether a reaction is feasible (<span class="note-formula">&Delta;G &lt; 0</span>), <strong>chemical kinetics</strong> tells how fast it occurs and reveals the stepwise reaction mechanism.</p>
        <ul>
          <li>Distinguish between <strong>order of reaction</strong> (experimental) and <strong>molecularity</strong> (elementary step integer).</li>
          <li>Derive integrated rate laws and half-life formulas for <strong>zero-order</strong> and <strong>first-order</strong> reactions.</li>
          <li>Determine activation energy <span class="note-formula">E_a</span> using the <strong>Arrhenius Equation</strong> and explain catalyst action.</li>
        </ul>

        <h2>2. Integrated Rate Equations & Half-Life</h2>
        <table>
          <thead>
            <tr>
              <th>Order (n)</th>
              <th>Differential Rate Law</th>
              <th>Integrated Rate Law</th>
              <th>Half-Life (<span class="note-formula">t_1/2</span>)</th>
              <th>Units of Rate Constant <span class="note-formula">k</span></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Zero (<span class="note-formula">n = 0</span>)</td>
              <td><span class="note-formula">-d[R]/dt = k</span></td>
              <td><span class="note-formula">[R] = [R]&#8320; - kt</span></td>
              <td><span class="note-formula">[R]&#8320; / (2k)</span> (<span class="note-formula">&prop; [R]&#8320;</span>)</td>
              <td><span class="note-formula">mol L&#8315;&sup1; s&#8315;&sup1;</span></td>
            </tr>
            <tr>
              <td>First (<span class="note-formula">n = 1</span>)</td>
              <td><span class="note-formula">-d[R]/dt = k[R]</span></td>
              <td><span class="note-formula">k = (2.303/t) log([R]&#8320;/[R])</span></td>
              <td><span class="note-formula">0.693 / k</span> (independent of <span class="note-formula">[R]&#8320;</span>)</td>
              <td><span class="note-formula">s&#8315;&sup1;</span></td>
            </tr>
            <tr>
              <td>General <span class="note-formula">n</span></td>
              <td><span class="note-formula">k[R]^n</span></td>
              <td><span class="note-formula">t_1/2 &prop; [R]&#8320;^(1 - n)</span></td>
              <td>-</td>
              <td><span class="note-formula">(mol L&#8315;&sup1;)^(1-n) s&#8315;&sup1;</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Arrhenius Equation & Collision Theory</span>
          <ul>
            <li><strong>Arrhenius Equation:</strong> <span class="note-formula">k = A e^(-E_a / RT)</span> &rArr; <span class="note-formula">ln k = ln A - E_a/(RT)</span>. Slope of <span class="note-formula">log k</span> vs <span class="note-formula">1/T</span> is <span class="note-formula">-E_a / (2.303 R)</span>.</li>
            <li><strong>Two-Temperature Form:</strong> <span class="note-formula">log(k&#8322;/k&#8321;) = (E_a / 2.303 R) [ (T&#8322; - T&#8321;) / (T&#8321;T&#8322;) ]</span>.</li>
            <li><strong>Role of Catalyst:</strong> Provides an alternate pathway with <strong>lower activation energy <span class="note-formula">E_a</span></strong>; does NOT alter <span class="note-formula">&Delta;H</span>, <span class="note-formula">&Delta;G</span>, or equilibrium constant <span class="note-formula">K</span>.</li>
            <li><strong>Collision Theory:</strong> <span class="note-formula">Rate = P &middot; Z_AB &middot; e^(-E_a/RT)</span>, where <span class="note-formula">P</span> is steric/probability factor and <span class="note-formula">Z_AB</span> is collision frequency.</li>
          </ul>
        </div>

        <h2>3. Order vs Molecularity</h2>
        <ul>
          <li><strong>Order:</strong> Sum of concentration exponents in experimental rate law; can be 0, fractional, or integer; applies to both elementary and complex reactions.</li>
          <li><strong>Molecularity:</strong> Number of reacting species colliding simultaneously in an elementary step; always a positive integer (1, 2, or rarely 3); never 0 or fractional.</li>
          <li><strong>Pseudo-First-Order:</strong> Bimolecular reaction behaving as 1st order when one reactant is in huge excess (e.g., acid hydrolysis of ethyl acetate or inversion of cane sugar).</li>
        </ul>

        <h2>4. Worked Board & Competitive Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — 99.9% Completion vs Half-Life</span>
          <p><strong>Problem:</strong> Show that for a first-order reaction, the time required for 99.9% completion is 10 times its half-life (<span class="note-formula">t_1/2</span>).</p>
          <p><strong>Solution:</strong> At 99.9% completion, <span class="note-formula">[R] = 0.001 [R]&#8320;</span>. So <span class="note-formula">t_99.9% = (2.303/k) log(1000) = (2.303 &times; 3)/k = 6.909/k</span>. Since <span class="note-formula">t_1/2 = 0.693/k</span>, <span class="note-formula">t_99.9% / t_1/2 = 6.909 / 0.693 &approx; 10</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Arrhenius Activation Energy</span>
          <p><strong>Problem:</strong> The rate constant of a reaction doubles when temperature rises from <span class="note-formula">298 K</span> to <span class="note-formula">308 K</span>. Calculate <span class="note-formula">E_a</span> (<span class="note-formula">R = 8.314 J/mol&middot;K</span>).</p>
          <p><strong>Solution:</strong> <span class="note-formula">log(2) = (E_a / (2.303 &times; 8.314)) &times; [10 / (298 &times; 308)]</span>. Thus <span class="note-formula">E_a = (0.3010 &times; 19.147 &times; 91784) / 10 &approx; 52.9 kJ/mol</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Gas-Phase First-Order Pressure</span>
          <p><strong>Problem:</strong> For <span class="note-formula">A(g) &rarr; B(g) + C(g)</span>, initial pressure is <span class="note-formula">P_i = 0.5 atm</span> and total pressure after <span class="note-formula">100 s</span> is <span class="note-formula">0.6 atm</span>. Find <span class="note-formula">k</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">P_total = (P_i - p) + p + p = P_i + p &rArr; p = 0.6 - 0.5 = 0.1 atm</span>. Partial pressure of A left <span class="note-formula">P_A = P_i - p = 0.4 atm</span>. <span class="note-formula">k = (2.303 / 100) log(0.5 / 0.4) = 0.02303 &times; 0.0969 = 2.23 &times; 10&#8315;&sup3; s&#8315;&sup1;</span>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Units Give Away the Order!</span>
          <p>Always inspect the units of <span class="note-formula">k</span> in a numerical: <span class="note-formula">s&#8315;&sup1;</span> instantly identifies a <strong>first-order</strong> reaction, while <span class="note-formula">mol L&#8315;&sup1; s&#8315;&sup1;</span> identifies <strong>zero-order</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "If the rate constant k of a reaction has units L mol⁻¹ s⁻¹, what is the order of the reaction?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Zero order" },
            { id: "b", text: "First order" },
            { id: "c", text: "Second order" },
            { id: "d", text: "Third order" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "For order n, units of k are (mol L⁻¹)^(1-n) s⁻¹. Setting n = 2 gives mol⁻¹ L s⁻¹.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "For a first-order reaction, how does the half-life t_1/2 change if the initial concentration [R]₀ is doubled?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Doubles" },
            { id: "b", text: "Halves" },
            { id: "c", text: "Quadruples" },
            { id: "d", text: "Remains unchanged" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "For first-order kinetics, t_1/2 = 0.693/k, which is completely independent of initial concentration [R]₀.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about a positive catalyst in a reversible reaction are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It lowers the activation energy of both forward and backward reactions equally" },
            { id: "b", text: "It increases the equilibrium constant K_eq" },
            { id: "c", text: "It helps the system reach equilibrium faster" },
            { id: "d", text: "It leaves ΔH and ΔG of the reaction unchanged" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "A catalyst speeds up both forward and reverse rates equally by lowering E_a, so K_eq, ΔH, and ΔG remain unchanged.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The molecularity of an elementary reaction can be zero or fractional.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Molecularity counts colliding species in an elementary step and is always a positive integer (1, 2, or 3). Order can be zero or fractional.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The d- and f-Block Elements",
      description:
        "NCERT Ch. 4 — Electronic configurations (Cr, Cu exceptions), variable oxidation states, magnetic moments, coloured ions, catalytic activity, K2Cr2O7 & KMnO4 chemistry, and Lanthanoid contraction.",
      htmlContent: `
        <h2>1. Learning Objectives & Transition Elements</h2>
        <p>Transition elements (groups 3–11) have incompletely filled <span class="note-formula">(n-1)d</span> orbitals in their ground state or common oxidation states. Note that <strong>Zn, Cd, and Hg</strong> (<span class="note-formula">d&sup1;&#8304;</span> in both 0 and +2 states) are d-block elements but <em>not</em> true transition metals.</p>
        <ul>
          <li>Explain anomalies in electronic configurations (<span class="note-formula">Cr: 3d&#8309;4s&sup1;</span>, <span class="note-formula">Cu: 3d&sup1;&#8304;4s&sup1;</span>), high enthalpies of atomization, and variable oxidation states.</li>
          <li>Calculate spin-only magnetic moment <span class="note-formula">&mu; = &radic;[n(n + 2)] BM</span> and explain colour and catalytic behaviour.</li>
          <li>Master preparation and balanced redox reactions of <strong>K&#8322;Cr&#8322;O&#8327;</strong> and <strong>KMnO&#8324;</strong>, plus <strong>Lanthanoid contraction</strong>.</li>
        </ul>

        <h2>2. Key Properties of 3d Transition Series</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Transition Metals Are Special</span>
          <ul>
            <li><strong>Variable Oxidation States:</strong> Small energy difference between <span class="note-formula">(n-1)d</span> and <span class="note-formula">ns</span> allows both sets of electrons to bond. Mn shows maximum range (+2 to +7).</li>
            <li><strong>Colour & Magnetism:</strong> Unpaired d-electrons allow <strong>d-d transitions</strong> in visible light and paramagnetism: <span class="note-formula">&mu; = &radic;[n(n + 2)] BM</span>. Ions with <span class="note-formula">d&#8304;</span> (<span class="note-formula">Sc&sup3;&#8314;, Ti&#8308;&#8314;</span>) or <span class="note-formula">d&sup1;&#8304;</span> (<span class="note-formula">Cu&#8314;, Zn&sup2;&#8314;</span>) are colourless and diamagnetic!</li>
            <li><strong>Catalysts & Interstitial Compounds:</strong> Ability to adopt multiple oxidation states (e.g., <span class="note-formula">V&#8322;O&#8325;</span> in Contact process, <span class="note-formula">Fe</span> in Haber) and trap small H/C/N atoms in lattice voids.</li>
            <li><strong>E&deg; Anomaly of Copper:</strong> <span class="note-formula">E&deg;(Cu&sup2;&#8314;/Cu) = +0.34 V</span> (positive!) because high enthalpy of atomization and ionization is not compensated by hydration enthalpy, so Cu does not liberate H&#8322; from dilute acids.</li>
          </ul>
        </div>

        <h2>3. Potassium Dichromate, Potassium Permanganate & f-Block</h2>
        <table>
          <thead>
            <tr>
              <th>Compound / Concept</th>
              <th>Key Equations & Behaviour</th>
              <th>Important Facts</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="note-formula">K&#8322;Cr&#8322;O&#8327;</span> (Orange)</td>
              <td><span class="note-formula">Cr&#8322;O&#8327;&sup2;&#8315; + H&#8322;O &harr; 2CrO&#8324;&sup2;&#8315; + 2H&#8314;</span><br/>Acidic oxidant: <span class="note-formula">Cr&#8322;O&#8327;&sup2;&#8315; + 14H&#8314; + 6e&#8315; &rarr; 2Cr&sup3;&#8314; + 7H&#8322;O</span></td>
              <td>pH-dependent equilibrium: Orange in acid, Yellow (<span class="note-formula">CrO&#8324;&sup2;&#8315;</span>) in base; oxidizes <span class="note-formula">Fe&sup2;&#8314;, I&#8315;, H&#8322;S</span></td>
            </tr>
            <tr>
              <td><span class="note-formula">KMnO&#8324;</span> (Deep Purple)</td>
              <td>Acidic: <span class="note-formula">MnO&#8324;&#8315; + 8H&#8314; + 5e&#8315; &rarr; Mn&sup2;&#8314; + 4H&#8322;O</span><br/>Neutral/Faint Alkaline: <span class="note-formula">MnO&#8324;&#8315; + 2H&#8322;O + 3e&#8315; &rarr; MnO&#8322; + 4OH&#8315;</span></td>
              <td>Oxidizes <span class="note-formula">I&#8315; &rarr; I&#8322;</span> in acid, <span class="note-formula">I&#8315; &rarr; IO&#8323;&#8315;</span> in neutral/alkaline; <span class="note-formula">MnO&#8324;&#8315;</span> colour is due to ligand-to-metal charge transfer (<span class="note-formula">d&#8304;</span>!)</td>
            </tr>
            <tr>
              <td>Lanthanoid Contraction</td>
              <td>Steady decrease in atomic/ionic radii from <span class="note-formula">La&sup3;&#8314;</span> to <span class="note-formula">Lu&sup3;&#8314;</span></td>
              <td>Due to poor shielding by 4f electrons; makes Zr &amp; Hf almost identical in size; decreases basicity of <span class="note-formula">Ln(OH)&#8323;</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board Questions & Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Spin-Only Magnetic Moment</span>
          <p><strong>Problem:</strong> Calculate the spin-only magnetic moment of <span class="note-formula">Mn&sup2;&#8314; (Z = 25)</span> and <span class="note-formula">Cu&sup2;&#8314; (Z = 29)</span>.</p>
          <p><strong>Solution:</strong> <span class="note-formula">Mn&sup2;&#8314;</span> is <span class="note-formula">3d&#8309;</span> &rarr; <span class="note-formula">n = 5</span> unpaired electrons &rarr; <span class="note-formula">&mu; = &radic;(5 &times; 7) = &radic;35 &approx; 5.92 BM</span>. <span class="note-formula">Cu&sup2;&#8314;</span> is <span class="note-formula">3d&#8313;</span> &rarr; <span class="note-formula">n = 1</span> unpaired electron &rarr; <span class="note-formula">&mu; = &radic;(1 &times; 3) = &radic;3 &approx; 1.73 BM</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Cr²⁺ Reducing vs Mn³⁺ Oxidizing</span>
          <p><strong>Problem:</strong> Why is <span class="note-formula">Cr&sup2;&#8314;</span> a strong reducing agent while <span class="note-formula">Mn&sup3;&#8314;</span> is a strong oxidizing agent, even though both are <span class="note-formula">d&#8308;</span> ions?</p>
          <p><strong>Solution:</strong> <span class="note-formula">Cr&sup2;&#8314; (d&#8308;)</span> oxidizes to <span class="note-formula">Cr&sup3;&#8314; (d&sup3;)</span>, gaining a stable half-filled <span class="note-formula">t_2g&sup3;</span> configuration in water. Conversely, <span class="note-formula">Mn&sup3;&#8314; (d&#8308;)</span> reduces to <span class="note-formula">Mn&sup2;&#8314; (d&#8309;)</span>, achieving the extra stability of an exactly half-filled <span class="note-formula">3d&#8309;</span> shell.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Balanced Redox of KMnO₄ with Oxalate</span>
          <p><strong>Problem:</strong> Write the balanced ionic equation for <span class="note-formula">MnO&#8324;&#8315;</span> oxidizing oxalate ion <span class="note-formula">C&#8322;O&#8324;&sup2;&#8315;</span> in warm acidic medium.</p>
          <p><strong>Solution:</strong> <span class="note-formula">2MnO&#8324;&#8315; + 5C&#8322;O&#8324;&sup2;&#8315; + 16H&#8314; &rarr; 2Mn&sup2;&#8314; + 10CO&#8322; + 8H&#8322;O</span>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Actinoid vs Lanthanoid Contraction</span>
          <p>Actinoid contraction is <strong>greater</strong> from element to element than lanthanoid contraction because 5f electrons provide even poorer shielding than 4f electrons. Actinoids also display a wider range of oxidation states (+3 to +7) due to comparable energies of 5f, 6d, and 7s orbitals.</p>
        </div>
      `,
      questions: [
        {
          text: "Which of the following 3d transition metal ions has the maximum spin-only magnetic moment?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fe³⁺ (Z = 26)" },
            { id: "b", text: "Co²⁺ (Z = 27)" },
            { id: "c", text: "Ni²⁺ (Z = 28)" },
            { id: "d", text: "Cr³⁺ (Z = 24)" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Fe³⁺ has 3d⁵ configuration with 5 unpaired electrons, giving μ = √35 = 5.92 BM (Co²⁺ has 3, Ni²⁺ has 2, Cr³⁺ has 3).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do Zirconium (4d) and Hafnium (5d) exhibit almost identical atomic radii and similar chemical properties?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inert pair effect" },
            { id: "b", text: "Lanthanoid contraction" },
            { id: "c", text: "Diagonal relationship" },
            { id: "d", text: "Identical nuclear charge" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The filling of 4f orbitals before 5d elements causes lanthanoid contraction, cancelling out the expected shell-size increase between 4d (Zr) and 5d (Hf).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements about Potassium Dichromate and Potassium Permanganate are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Dichromate (orange) converts to chromate (yellow) on adding alkali" },
            { id: "b", text: "MnO₄⁻ is intense purple due to d-d transition of unpaired electrons" },
            { id: "c", text: "In acidic medium, MnO₄⁻ gains 5 electrons to form Mn²⁺" },
            { id: "d", text: "Both K₂Cr₂O₇ and KMnO₄ act as strong oxidizing agents" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Mn in MnO₄⁻ is +7 (d⁰, zero d-electrons!), so its purple colour arises from ligand-to-metal charge transfer (LMCT), NOT d-d transition. Options a, c, d are true.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Zinc, Cadmium, and Mercury are classified as d-block elements but are NOT regarded as transition elements.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Zn, Cd, and Hg have completely filled d¹⁰ configurations in both their ground states and +2 oxidation states.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Coordination Compounds",
      description:
        "NCERT Ch. 5 — Werner's theory, ligands & denticity, IUPAC nomenclature, structural & stereoisomerism, Valence Bond Theory (VBT), and Crystal Field Theory (CFT).",
      htmlContent: `
        <h2>1. Learning Objectives & Werner's Theory</h2>
        <p>Coordination compounds contain a central metal atom/ion bonded to neutral molecules or anions (ligands) via coordinate covalent bonds—powering haemoglobin, chlorophyll, vitamin B&#8321;&#8322;, and cisplatin.</p>
        <ul>
          <li>Differentiate <strong>primary valency</strong> (ionizable, oxidation state) from <strong>secondary valency</strong> (non-ionizable, coordination number).</li>
          <li>Apply IUPAC rules to name complex salts and write formulas from names.</li>
          <li>Predict geometrical/optical isomers, hybridization (inner vs outer orbital via VBT), and CFSE/magnetic moment using <strong>Crystal Field Theory (CFT)</strong>.</li>
        </ul>

        <h2>2. IUPAC Nomenclature & Isomerism</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">IUPAC Naming Order & Ligand Prefixes</span>
          <ul>
            <li>Name cation first, then anion. Inside coordination sphere: <strong>ligands alphabetically</strong> (ignore prefixes di/tri/bis/tris for alphabetical order) followed by <strong>metal(Oxidation State in Roman)</strong>.</li>
            <li>If the complex ion is anionic, metal name ends in <strong>-ate</strong> (e.g., ferrate, cuprate, argentate, platinate).</li>
            <li>Use <em>bis-, tris-, tetrakis-</em> when ligand name already contains di/tri (e.g., ethylenediamine = ethane-1,2-diamine, en).</li>
            <li><strong>Ambidentate Ligands (Linkage Isomerism):</strong> <span class="note-formula">NO&#8322;&#8315;</span> (nitro-N vs nitrito-O), <span class="note-formula">SCN&#8315;</span>, <span class="note-formula">CN&#8315;</span>.</li>
            <li><strong>Stereoisomerism:</strong> Square planar <span class="note-formula">[MA&#8322;B&#8322;]</span> shows cis-trans; tetrahedral <span class="note-formula">[MA&#8322;B&#8322;]</span> does NOT show cis-trans; octahedral <span class="note-formula">[MA&#8323;B&#8323;]</span> shows <em>fac-mer</em>; <span class="note-formula">cis-[M(en)&#8322;Cl&#8322;]&#8314;</span> and <span class="note-formula">[M(en)&#8323;]&sup3;&#8314;</span> are optically active!</li>
          </ul>
        </div>

        <h2>3. VBT vs Crystal Field Theory (CFT)</h2>
        <p><strong>Spectrochemical Series (increasing <span class="note-formula">&Delta;_o</span>):</strong> <span class="note-formula">I&#8315; &lt; Br&#8315; &lt; SCN&#8315; &lt; Cl&#8315; &lt; F&#8315; &lt; OH&#8315; &lt; C&#8322;O&#8324;&sup2;&#8315; &lt; H&#8322;O &lt; NCS&#8315; &lt; NH&#8323; &lt; en &lt; CN&#8315; &lt; CO</span>.</p>
        <table>
          <thead>
            <tr>
              <th>Geometry / Complex Type</th>
              <th>Splitting / Orbitals</th>
              <th>Pairing Condition &amp; Hybridization</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Octahedral (Strong Field, <span class="note-formula">&Delta;_o &gt; P</span>)</td>
              <td>Lower <span class="note-formula">t_2g</span> (<span class="note-formula">-0.4&Delta;_o</span>), Upper <span class="note-formula">e_g</span> (<span class="note-formula">+0.6&Delta;_o</span>)</td>
              <td>Low spin, inner orbital <span class="note-formula">d&sup2;sp&sup3;</span></td>
              <td><span class="note-formula">[Fe(CN)&#8326;]&#8308;&#8315;</span> (diamagnetic), <span class="note-formula">[Co(NH&#8323;)&#8326;]&sup3;&#8314;</span></td>
            </tr>
            <tr>
              <td>Octahedral (Weak Field, <span class="note-formula">&Delta;_o &lt; P</span>)</td>
              <td>Lower <span class="note-formula">t_2g</span>, Upper <span class="note-formula">e_g</span></td>
              <td>High spin, outer orbital <span class="note-formula">sp&sup3;d&sup2;</span></td>
              <td><span class="note-formula">[CoF&#8326;]&sup3;&#8315;</span> (4 unpaired e&#8315;), <span class="note-formula">[Fe(H&#8322;O)&#8326;]&sup2;&#8314;</span></td>
            </tr>
            <tr>
              <td>Tetrahedral (<span class="note-formula">CN = 4</span>)</td>
              <td>Lower <span class="note-formula">e</span>, Upper <span class="note-formula">t&#8322;</span>; <span class="note-formula">&Delta;_t = (4/9)&Delta;_o</span></td>
              <td>Always high spin (<span class="note-formula">&Delta;_t &lt; P</span>); <span class="note-formula">sp&sup3;</span></td>
              <td><span class="note-formula">[NiCl&#8324;]&sup2;&#8315;</span> (2 unpaired), <span class="note-formula">[Ni(CO)&#8324;]</span> (0 unpaired)</td>
            </tr>
            <tr>
              <td>Square Planar (<span class="note-formula">CN = 4, d&#8312;</span>)</td>
              <td>Strong field ligands</td>
              <td><span class="note-formula">dsp&sup2;</span></td>
              <td><span class="note-formula">[Ni(CN)&#8324;]&sup2;&#8315;</span>, <span class="note-formula">[Pt(NH&#8323;)&#8322;Cl&#8322;]</span></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — IUPAC Naming & Oxidation State</span>
          <p><strong>Problem:</strong> Write the IUPAC name of <span class="note-formula">[Pt(NH&#8323;)&#8322;Cl(NO&#8322;)]</span> and <span class="note-formula">K&#8323;[Fe(C&#8322;O&#8324;)&#8323;]</span>.</p>
          <p><strong>Solution:</strong> (1) Neutral complex, Pt oxidation state = +2 &rarr; <strong>Diamminechloridonitrito-N-platinum(II)</strong>. (2) Anionic complex with three oxalato ligands (charge -2 each), Fe = +3 &rarr; <strong>Potassium trioxalatoferrate(III)</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Hybridization & Magnetic Behaviour of Ni²⁺ Complexes</span>
          <p><strong>Problem:</strong> Contrast <span class="note-formula">[Ni(CN)&#8324;]&sup2;&#8315;</span> and <span class="note-formula">[NiCl&#8324;]&sup2;&#8315;</span> in geometry and magnetism.</p>
          <p><strong>Solution:</strong> Both have <span class="note-formula">Ni&sup2;&#8314; (3d&#8312;)</span>. Strong field <span class="note-formula">CN&#8315;</span> pairs up the two unpaired 3d electrons, freeing one 3d orbital &rarr; <span class="note-formula">dsp&sup2;</span>, <strong>square planar, diamagnetic</strong> (<span class="note-formula">n = 0</span>). Weak field <span class="note-formula">Cl&#8315;</span> cannot pair them &rarr; <span class="note-formula">sp&sup3;</span>, <strong>tetrahedral, paramagnetic</strong> (<span class="note-formula">n = 2, &mu; = 2.83 BM</span>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Werner's AgCl Precipitation</span>
          <p><strong>Problem:</strong> Treating <span class="note-formula">1 mol CoCl&#8323;&middot;5NH&#8323;</span> with excess <span class="note-formula">AgNO&#8323;</span> precipitates <span class="note-formula">2 mol AgCl</span>. Write its coordination formula and secondary valency.</p>
          <p><strong>Solution:</strong> Two <span class="note-formula">Cl&#8315;</span> ions are ionizable (outside bracket), leaving one <span class="note-formula">Cl&#8315;</span> and five <span class="note-formula">NH&#8323;</span> inside: <span class="note-formula">[Co(NH&#8323;)&#8325;Cl]Cl&#8322;</span>. Secondary valency (CN) = <strong>6</strong>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Synergic Bonding in Metal Carbonyls</span>
          <p>In <span class="note-formula">[Ni(CO)&#8324;]</span> or <span class="note-formula">[Fe(CO)&#8325;]</span>, CO donates a lone pair to metal (<span class="note-formula">&sigma;</span>-bond) AND the metal donates filled d-electrons back into CO's empty <span class="note-formula">&pi;*</span> antibonding orbital (<span class="note-formula">&pi;</span>-backbonding), strengthening the M-C bond.</p>
        </div>
      `,
      questions: [
        {
          text: "What is the hybridization, geometry, and magnetic nature of [Ni(CN)₄]²⁻?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "sp³, tetrahedral, paramagnetic" },
            { id: "b", text: "dsp², square planar, diamagnetic" },
            { id: "c", text: "sp³, square planar, diamagnetic" },
            { id: "d", text: "dsp², tetrahedral, paramagnetic" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Ni²⁺ is 3d⁸. Strong-field CN⁻ pairs all d-electrons, yielding dsp² hybridization, square planar geometry, and 0 unpaired electrons (diamagnetic).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which complex exhibits optical isomerism?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "trans-[Co(en)₂Cl₂]⁺" },
            { id: "b", text: "cis-[Co(en)₂Cl₂]⁺" },
            { id: "c", text: "[Pt(NH₃)₂Cl₂]" },
            { id: "d", text: "[Co(NH₃)₆]³⁺" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "cis-[Co(en)₂Cl₂]⁺ lacks a plane or centre of symmetry and forms a non-superimposable mirror-image enantiomer pair, whereas the trans isomer has a plane of symmetry.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following statements about Crystal Field Theory (CFT) are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "In octahedral fields, t_2g orbitals have lower energy than e_g orbitals" },
            { id: "b", text: "Tetrahedral splitting Δ_t is (4/9) of octahedral splitting Δ_o" },
            { id: "c", text: "When Δ_o < P (pairing energy), a d⁴ ion adopts configuration t_2g⁴ e_g⁰" },
            { id: "d", text: "Anhydrous CuSO₄ is white while hydrated [Cu(H₂O)₆]²⁺ is blue" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "When Δ_o < P (weak field), electrons remain unpaired first, giving t_2g³ e_g¹ (high spin), so (c) is false. Options a, b, and d are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Ethylenediaminetetraacetate ion (EDTA⁴⁻) is a hexadentate ligand.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "EDTA⁴⁻ binds a central metal ion through two nitrogen atoms and four carboxylate oxygen atoms (6 donor sites).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Haloalkanes and Haloarenes",
      description:
        "NCERT Ch. 6 — Classification, C-X bond nature, Sandmeyer & Finkelstein/Swarts reactions, SN1 vs SN2 mechanisms & stereochemistry, elimination (Saytzeff), and low reactivity of aryl halides.",
      htmlContent: `
        <h2>1. Learning Objectives & Synthesis Methods</h2>
        <p>Halogenated hydrocarbons serve as key synthetic intermediates in organic chemistry and pharmaceuticals. Understanding nucleophilic substitution (<span class="note-formula">S_N1</span> vs <span class="note-formula">S_N2</span>) and stereochemical inversion/racemization is the bedrock of Class 12 organic chemistry.</p>
        <ul>
          <li>Prepare haloalkanes via HX/SOCl&#8322;/PX&#8323;, free-radical halogenation, <strong>Finkelstein</strong>, and <strong>Swarts</strong> reactions, and haloarenes via <strong>Sandmeyer</strong> reaction.</li>
          <li>Contrast <strong>S_N1</strong> and <strong>S_N2</strong> kinetics, substrate reactivity order, and stereochemistry (retention, inversion, racemization).</li>
          <li>Explain why aryl and vinyl halides resist nucleophilic substitution and how electron-withdrawing groups (<span class="note-formula">-NO&#8322;</span>) activate haloarenes.</li>
        </ul>

        <h2>2. Key Named Preparations & Reactions</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Must-Know Haloalkane & Haloarene Reactions</span>
          <ul>
            <li><strong>Darzens (Best for R-Cl):</strong> <span class="note-formula">R-OH + SOCl&#8322; &rarr; R-Cl + SO&#8322;&uarr; + HCl&uarr;</span> (gaseous byproducts escape easily).</li>
            <li><strong>Finkelstein (Halide Exchange for R-I):</strong> <span class="note-formula">R-Cl/Br + NaI --(dry acetone)&rarr; R-I + NaCl/Br&darr;</span>.</li>
            <li><strong>Swarts (For R-F):</strong> <span class="note-formula">R-Br + AgF/Hg&#8322;F&#8322;/SbF&#8323; &rarr; R-F + AgBr</span>.</li>
            <li><strong>Sandmeyer Reaction:</strong> <span class="note-formula">Ar-N&#8322;&#8314;Cl&#8315; + Cu&#8322;X&#8322;/HX &rarr; Ar-X + N&#8322;</span> (<span class="note-formula">X = Cl, Br</span>; for I, just warm with KI!).</li>
            <li><strong>Ambident Nucleophiles:</strong> <span class="note-formula">R-X + KCN &rarr; R-CN</span> (ionic, C-attack), whereas <span class="note-formula">R-X + AgCN &rarr; R-NC</span> (covalent, N-attack!). Similarly <span class="note-formula">KNO&#8322; &rarr; R-O-N=O</span> vs <span class="note-formula">AgNO&#8322; &rarr; R-NO&#8322;</span>.</li>
            <li><strong>Wurtz &amp; Wurtz-Fittig:</strong> <span class="note-formula">2R-X + 2Na --(dry ether)&rarr; R-R</span>; <span class="note-formula">Ar-X + R-X + 2Na &rarr; Ar-R</span>.</li>
          </ul>
        </div>

        <h2>3. S_N1 vs S_N2 Mechanism Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>S_N1 (Unimolecular)</th>
              <th>S_N2 (Bimolecular)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rate Law &amp; Steps</td>
              <td><span class="note-formula">Rate = k[R-X]</span>; 2 steps via carbocation intermediate</td>
              <td><span class="note-formula">Rate = k[R-X][Nu&#8315;]</span>; 1 concerted step via transition state</td>
            </tr>
            <tr>
              <td>Reactivity Order (R-X)</td>
              <td><span class="note-formula">3&deg; &gt; 2&deg; &gt; 1&deg; &gt; CH&#8323;X</span> (benzylic/allylic fastest!)</td>
              <td><span class="note-formula">CH&#8323;X &gt; 1&deg; &gt; 2&deg; &gt; 3&deg;</span> (least steric hindrance)</td>
            </tr>
            <tr>
              <td>Stereochemistry</td>
              <td><strong>Racemization</strong> (planar carbocation attacked from both faces)</td>
              <td><strong>100% Walden Inversion</strong> (backside attack)</td>
            </tr>
            <tr>
              <td>Favoured Solvent</td>
              <td>Polar protic (H&#8322;O, ROH)</td>
              <td>Polar aprotic (Acetone, DMSO, DMF)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Predicting Faster S_N1 & S_N2 Substrates</span>
          <p><strong>Problem:</strong> Which reacts faster in S_N1: <span class="note-formula">C&#8326;H&#8325;CH(C&#8326;H&#8325;)Br</span> or <span class="note-formula">C&#8326;H&#8325;CH(CH&#8323;)Br</span>? And why are haloarenes less reactive than haloalkanes toward nucleophilic substitution?</p>
          <p><strong>Solution:</strong> <span class="note-formula">C&#8326;H&#8325;CH(C&#8326;H&#8325;)Br</span> forms a diphenylmethyl carbocation stabilized by resonance over <em>two</em> benzene rings, so it reacts much faster via S_N1. Haloarenes resist S_N reactions because of: (i) <strong>partial double-bond character</strong> in C-X due to resonance, (ii) <strong>sp&sup2; hybridized</strong> carbon holding electrons tighter, (iii) instability of phenyl cation, and (iv) electron-rich ring repelling nucleophiles.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Zaitsev/Saytzeff Elimination</span>
          <p><strong>Problem:</strong> Predict the major alkene formed when <span class="note-formula">2-bromopentane</span> is heated with alcoholic KOH.</p>
          <p><strong>Solution:</strong> By Saytzeff's rule, dehydrohalogenation gives the more substituted (more stable) alkene: <strong>pent-2-ene</strong> (~81%) as major product over pent-1-ene (~19%).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Grignard Reagent Care</span>
          <p><strong>Problem:</strong> Why must Grignard reagents (<span class="note-formula">R-Mg-X</span>) be prepared under strictly anhydrous conditions?</p>
          <p><strong>Solution:</strong> Grignard reagents are extremely strong bases/nucleophiles; even trace moisture protonates them instantly into alkanes: <span class="note-formula">R-Mg-X + H&#8322;O &rarr; R-H + Mg(OH)X</span>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Leaving Group & Stereochemistry</span>
          <p>For the same alkyl group, reactivity in BOTH S_N1 and S_N2 follows <span class="note-formula">R-I &gt; R-Br &gt; R-Cl &gt;&gt; R-F</span> because <span class="note-formula">I&#8315;</span> is the weakest base / best leaving group. Also note chloroform (<span class="note-formula">CHCl&#8323;</span>) oxidizes in light + air to toxic <strong>phosgene (<span class="note-formula">COCl&#8322;</span>)</strong>, so it is stored in dark bottles filled to the brim with 1% ethanol.</p>
        </div>
      `,
      questions: [
        {
          text: "Which alkyl halide undergoes nucleophilic substitution predominantly by the S_N2 mechanism with complete inversion of configuration?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(CH₃)₃C-Br" },
            { id: "b", text: "C₆H₅-CH(CH₃)-Br" },
            { id: "c", text: "CH₃-CH₂-Br" },
            { id: "d", text: "CH₂=CH-Br" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Ethyl bromide (CH₃CH₂Br) is a primary halide with minimal steric hindrance, favouring concerted backside S_N2 attack and Walden inversion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Heating bromoethane with AgCN yields primarily:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Propanenitrile (CH₃CH₂CN)" },
            { id: "b", text: "Ethyl isocyanide (CH₃CH₂NC)" },
            { id: "c", text: "Ethylamine" },
            { id: "d", text: "Ethane" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "AgCN is largely covalent; nitrogen's lone pair attacks the carbon of bromoethane to form ethyl isocyanide (carbylamine) as the major product.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which reasons explain why chlorobenzene is far less reactive than chloroethane toward nucleophilic substitution?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "C-Cl bond in chlorobenzene acquires partial double-bond character via resonance" },
            { id: "b", text: "Carbon attached to Cl is sp² hybridized and more electronegative" },
            { id: "c", text: "Phenyl cation formed in S_N1 is highly unstable" },
            { id: "d", text: "Chlorine has lower atomic mass in chlorobenzene" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Resonance partial double-bond character, sp² hybridization (shorter/stronger C-Cl bond), and unstable phenyl cation all suppress nucleophilic substitution in haloarenes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Reaction of an alkyl chloride with NaI in dry acetone to produce an alkyl iodide is called the Swarts reaction.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Using NaI in dry acetone to make alkyl iodides is the Finkelstein reaction. Swarts reaction uses AgF/Hg₂F₂/SbF₃ to synthesize alkyl fluorides.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Alcohols, Phenols and Ethers",
      description:
        "NCERT Ch. 7 — Hydroboration-oxidation, Grignard synthesis, acidity of phenols vs alcohols, Lucas test, dehydration mechanism, Reimer-Tiemann & Kolbe reactions, and Williamson ether synthesis.",
      htmlContent: `
        <h2>1. Learning Objectives & Synthesis Pathways</h2>
        <p>Alcohols, phenols, and ethers share the oxygen heteroatom yet show dramatically different acidities and reactivities because resonance stabilizes the phenoxide ion while destabilizing protonation on aryl rings.</p>
        <ul>
          <li>Prepare 1&deg;, 2&deg;, 3&deg; alcohols from carbonyls + Grignard reagents and alkenes (acid hydration vs hydroboration-oxidation).</li>
          <li>Compare acidity of substituted phenols and distinguish 1&deg;, 2&deg;, 3&deg; alcohols via the <strong>Lucas Test</strong>.</li>
          <li>Master <strong>Kolbe's reaction</strong>, <strong>Reimer-Tiemann reaction</strong>, and <strong>Williamson Ether Synthesis</strong>.</li>
        </ul>

        <h2>2. Alcohol Preparation, Dehydration & Acidity</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Reactions of Alcohols & Phenols</span>
          <ul>
            <li><strong>Hydroboration-Oxidation:</strong> <span class="note-formula">R-CH=CH&#8322; + (BH&#8323;)&#8322;/H&#8322;O&#8322;, OH&#8315; &rarr; R-CH&#8322;CH&#8322;OH</span> (<strong>anti-Markovnikov</strong> syn-addition).</li>
            <li><strong>Grignard + Carbonyl:</strong> <span class="note-formula">HCHO &rarr; 1&deg; alcohol</span>; other aldehydes <span class="note-formula">RCHO &rarr; 2&deg; alcohol</span>; ketones <span class="note-formula">RCOR' &rarr; 3&deg; alcohol</span>.</li>
            <li><strong>Lucas Test (conc. HCl + anhyd. ZnCl&#8322;):</strong> <span class="note-formula">3&deg; alcohol</span> &rarr; immediate turbidity; <span class="note-formula">2&deg;</span> &rarr; turbidity in ~5 min; <span class="note-formula">1&deg;</span> &rarr; no turbidity at room temperature.</li>
            <li><strong>Dehydration of Ethanol (<span class="note-formula">H&#8322;SO&#8324;</span>):</strong> At <span class="note-formula">443 K</span> &rarr; Ethene (<span class="note-formula">CH&#8322;=CH&#8322;</span>); At <span class="note-formula">413 K</span> &rarr; Ethoxyethane (<span class="note-formula">C&#8322;H&#8325;OC&#8322;H&#8325;</span>).</li>
            <li><strong>Acidity Order:</strong> <span class="note-formula">p-Nitrophenol &gt; Phenol &gt; o/p-Cresol &gt; H&#8322;O &gt; 1&deg; Alcohol &gt; 2&deg; &gt; 3&deg;</span> (Electron-withdrawing <span class="note-formula">-NO&#8322;</span> stabilizes phenoxide!).</li>
          </ul>
        </div>

        <h2>3. Named Reactions of Phenols & Ethers</h2>
        <table>
          <thead>
            <tr>
              <th>Named Reaction</th>
              <th>Reagents &amp; Conditions</th>
              <th>Product &amp; Mechanism Highlight</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Kolbe's Reaction</td>
              <td>Phenol + NaOH &rarr; <span class="note-formula">CO&#8322;</span> (400 K, 4-7 atm), then <span class="note-formula">H&#8314;</span></td>
              <td><strong>Salicylic acid</strong> (2-hydroxybenzoic acid)</td>
            </tr>
            <tr>
              <td>Reimer-Tiemann Reaction</td>
              <td>Phenol + <span class="note-formula">CHCl&#8323; + aq. NaOH</span>, then <span class="note-formula">H&#8314;</span></td>
              <td><strong>Salicylaldehyde</strong> (2-hydroxybenzaldehyde); electrophile is <span class="note-formula">:CCl&#8322;</span></td>
            </tr>
            <tr>
              <td>Bromination of Phenol</td>
              <td>(a) <span class="note-formula">Br&#8322;/H&#8322;O</span> vs (b) <span class="note-formula">Br&#8322;/CS&#8322;</span> (273 K)</td>
              <td>(a) White ppt of 2,4,6-tribromophenol; (b) 4-bromophenol (major)</td>
            </tr>
            <tr>
              <td>Williamson Ether Synthesis</td>
              <td><span class="note-formula">R-X (1&deg;!) + R'-O&#8315;Na&#8314; &rarr; R-O-R' + NaX</span></td>
              <td>S_N2 attack: halide MUST be primary; alkoxide can be 3&deg;!</td>
            </tr>
            <tr>
              <td>Cleavage of Ethers with HI</td>
              <td><span class="note-formula">R-O-R' + HI</span> (cold vs excess)</td>
              <td>If one group is 3&deg; (e.g. tert-butyl methyl ether), S_N1 yields <strong>tert-butyl iodide + CH&#8323;OH</strong>!</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Choosing Substrates for Williamson Synthesis</span>
          <p><strong>Problem:</strong> How do you synthesize <em>tert-butyl ethyl ether</em> using Williamson synthesis without alkene elimination?</p>
          <p><strong>Solution:</strong> Use <strong>sodium tert-butoxide (<span class="note-formula">(CH&#8323;)&#8323;CONa</span>) + bromoethane (<span class="note-formula">C&#8322;H&#8325;Br</span>)</strong>. Using tert-butyl bromide with sodium ethoxide would instead cause E2 elimination to 2-methylpropene!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Anisole + HI Cleavage</span>
          <p><strong>Problem:</strong> What products form when anisole (<span class="note-formula">C&#8326;H&#8325;-O-CH&#8323;</span>) reacts with HI?</p>
          <p><strong>Solution:</strong> <strong>Phenol (<span class="note-formula">C&#8326;H&#8325;OH</span>) + iodomethane (<span class="note-formula">CH&#8323;I</span>)</strong>. The <span class="note-formula">O-CH&#8323;</span> bond breaks because the <span class="note-formula">C_aryl-O</span> bond has partial double-bond character from resonance.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Steam Distillation of Nitrophenols</span>
          <p><strong>Problem:</strong> Why is <em>o-nitrophenol</em> steam-volatile whereas <em>p-nitrophenol</em> has a higher boiling point?</p>
          <p><strong>Solution:</strong> <em>o-Nitrophenol</em> forms <strong>intramolecular</strong> H-bonding (chelation), keeping molecules discrete and volatile. <em>p-Nitrophenol</em> forms <strong>intermolecular</strong> H-bonding, associating molecules together and raising its boiling point.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">PCC Oxidation vs KMnO₄</span>
          <p>Use <strong>PCC (Pyridinium chlorochromate)</strong> in <span class="note-formula">CH&#8322;Cl&#8322;</span> or Cu at 573 K to stop oxidation of a primary alcohol cleanly at the <strong>aldehyde</strong>; strong aqueous <span class="note-formula">KMnO&#8324;</span> oxidizes it all the way to a carboxylic acid.</p>
        </div>
      `,
      questions: [
        {
          text: "Heating phenol with chloroform (CHCl₃) and aqueous NaOH followed by acidification yields:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Salicylic acid" },
            { id: "b", text: "Salicylaldehyde" },
            { id: "c", text: "Benzoic acid" },
            { id: "d", text: "Picric acid" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "This is the Reimer-Tiemann reaction, introducing a -CHO group at the ortho position to give salicylaldehyde.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the products obtained when tert-butyl methyl ether ((CH₃)₃C-O-CH₃) reacts with 1 equivalent of HI?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(CH₃)₃C-OH and CH₃I" },
            { id: "b", text: "(CH₃)₃C-I and CH₃OH" },
            { id: "c", text: "(CH₃)₃C-I and CH₃I" },
            { id: "d", text: "2-Methylpropene and methanol" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Because a stable 3° tert-butyl carbocation can form, cleavage follows an S_N1 pathway yielding tert-butyl iodide and methanol.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements correctly describe phenols and alcohols?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Phenol is more acidic than ethanol because phenoxide ion is resonance-stabilized" },
            { id: "b", text: "o-Nitrophenol has a higher boiling point than p-nitrophenol" },
            { id: "c", text: "Lucas reagent reacts fastest with tertiary alcohols" },
            { id: "d", text: "Hydroboration-oxidation of propene gives propan-1-ol as the major product" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "p-Nitrophenol has a higher boiling point than o-nitrophenol due to intermolecular H-bonding. Options a, c, and d are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: To prepare tert-butyl methyl ether via Williamson synthesis, one should react sodium methoxide with tert-butyl bromide.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Reacting 3° halide with alkoxide gives elimination (alkene). One must react sodium tert-butoxide with methyl bromide (1° halide).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Aldehydes, Ketones and Carboxylic Acids",
      description:
        "NCERT Ch. 8 — Rosenmund, Stephen, Etard, Gattermann-Koch, nucleophilic addition reactivity, Tollens' & Fehling's tests, Aldol & Cannizzaro reactions, Clemmensen/Wolff-Kishner, and acidity & HVZ reaction of carboxylic acids.",
      htmlContent: `
        <h2>1. Learning Objectives & Carbonyl Polarity</h2>
        <p>The <span class="note-formula">C=O</span> carbonyl group is planar (<span class="note-formula">sp&sup2;</span>) and strongly polarized (<span class="note-formula">C&delta;&#8314;=O&delta;&#8315;</span>), making it susceptible to nucleophilic attack at carbon and rendering <span class="note-formula">&alpha;</span>-hydrogens acidic.</p>
        <ul>
          <li>Prepare aldehydes/ketones via <strong>Rosenmund</strong>, <strong>Stephen</strong>, <strong>Etard</strong>, <strong>Gattermann-Koch</strong>, and Friedel-Crafts acylation.</li>
          <li>Explain why aldehydes are more reactive than ketones toward nucleophilic addition.</li>
          <li>Distinguish <strong>Aldol Condensation</strong> (<span class="note-formula">&alpha;-H</span> present) vs <strong>Cannizzaro Reaction</strong> (no <span class="note-formula">&alpha;-H</span>), and <strong>HVZ reaction</strong> of carboxylic acids.</li>
        </ul>

        <h2>2. Named Preparations, Reductions & Distinction Tests</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Essential Carbonyl Conversions & Tests</span>
          <ul>
            <li><strong>Rosenmund Reduction:</strong> <span class="note-formula">R-COCl + H&#8322; --(Pd/BaSO&#8324;)&rarr; R-CHO + HCl</span> (catalyst poisoned so reduction stops at aldehyde).</li>
            <li><strong>Stephen Reaction:</strong> <span class="note-formula">R-CN + SnCl&#8322;/HCl &rarr; R-CH=NH --(H&#8323;O&#8314;)&rarr; R-CHO</span> (or use <strong>DIBAL-H</strong>).</li>
            <li><strong>Etard Reaction:</strong> Toluene + <span class="note-formula">CrO&#8322;Cl&#8322;/CS&#8322;</span> &rarr; hydrolysed to <strong>Benzaldehyde</strong>.</li>
            <li><strong>Deoxygenation (<span class="note-formula">&gt;C=O &rarr; &gt;CH&#8322;</span>):</strong> <strong>Clemmensen</strong> (<span class="note-formula">Zn-Hg / conc. HCl</span>, acidic) vs <strong>Wolff-Kishner</strong> (<span class="note-formula">NH&#8322;NH&#8322;, KOH/ethylene glycol</span>, basic).</li>
            <li><strong>Tollens' Test (Silver Mirror):</strong> Ammoniacal <span class="note-formula">AgNO&#8323;</span> oxidizes <em>all</em> aldehydes (aliphatic &amp; aromatic) to carboxylate + Ag&darr;.</li>
            <li><strong>Fehling's Test:</strong> Cu&sup2;&#8314; (red <span class="note-formula">Cu&#8322;O</span> ppt) oxidizes aliphatic aldehydes ONLY (aromatic aldehydes like benzaldehyde do NOT give Fehling's test!).</li>
            <li><strong>Iodoform Test (<span class="note-formula">I&#8322; + NaOH</span>):</strong> Positive (yellow <span class="note-formula">CHI&#8323;</span> ppt) for <span class="note-formula">CH&#8323;-C(=O)-</span> or <span class="note-formula">CH&#8323;-CH(OH)-</span> groups (acetaldehyde, methyl ketones, ethanol, propan-2-ol).</li>
          </ul>
        </div>

        <h2>3. Reactions of α-Hydrogen & Carboxylic Acids</h2>
        <table>
          <thead>
            <tr>
              <th>Reaction</th>
              <th>Requirement &amp; Reagents</th>
              <th>Major Product</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Aldol Condensation</td>
              <td>Aldehyde/ketone WITH <span class="note-formula">&alpha;-H</span> + dil. NaOH, then &Delta;</td>
              <td><span class="note-formula">&beta;</span>-hydroxy aldehyde/ketone &rarr; <span class="note-formula">&alpha;,&beta;</span>-unsaturated carbonyl</td>
            </tr>
            <tr>
              <td>Cannizzaro Reaction</td>
              <td>Aldehyde WITHOUT <span class="note-formula">&alpha;-H</span> (HCHO, C&#8326;H&#8325;CHO) + conc. NaOH</td>
              <td>Disproportionation: 1 mol alcohol + 1 mol carboxylate salt</td>
            </tr>
            <tr>
              <td>Hell-Volhard-Zelinsky (HVZ)</td>
              <td>Carboxylic acid with <span class="note-formula">&alpha;-H</span> + <span class="note-formula">X&#8322; / red P</span>, then H&#8322;O</td>
              <td><span class="note-formula">&alpha;</span>-halo carboxylic acid (<span class="note-formula">R-CH(X)-COOH</span>)</td>
            </tr>
            <tr>
              <td>Decarboxylation</td>
              <td>Sodium salt + soda-lime (<span class="note-formula">NaOH + CaO</span>), &Delta;</td>
              <td>Alkane with one less carbon (<span class="note-formula">R-H + Na&#8322;CO&#8323;</span>)</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Carboxylic Acid Strength:</strong> Electron-withdrawing groups (<span class="note-formula">-F, -Cl, -NO&#8322;</span>) increase acidity via -I effect: <span class="note-formula">CF&#8323;COOH &gt; CCl&#8323;COOH &gt; FCH&#8322;COOH &gt; HCOOH &gt; C&#8326;H&#8325;COOH &gt; CH&#8323;COOH</span>.</p>

        <h2>4. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Aldehyde vs Ketone Reactivity</span>
          <p><strong>Problem:</strong> Arrange ethanal, propanal, propanone, and butanone in increasing order of reactivity toward nucleophilic addition (HCN).</p>
          <p><strong>Solution:</strong> Both +I inductive effect and steric hindrance decrease electrophilicity of carbonyl carbon: <strong>Butanone &lt; Propanone &lt; Propanal &lt; Ethanal</strong>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Cross-Aldol vs Cannizzaro</span>
          <p><strong>Problem:</strong> Identify the products when (a) benzaldehyde is treated with 50% NaOH, and (b) ethanal is treated with dilute NaOH followed by heating.</p>
          <p><strong>Solution:</strong> (a) Benzaldehyde has no <span class="note-formula">&alpha;-H</span> &rarr; <strong>Cannizzaro reaction</strong> gives benzyl alcohol (<span class="note-formula">C&#8326;H&#8325;CH&#8322;OH</span>) + sodium benzoate (<span class="note-formula">C&#8326;H&#8325;COONa</span>). (b) Ethanal has <span class="note-formula">&alpha;-H</span> &rarr; <strong>Aldol condensation</strong> gives 3-hydroxybutanal &rarr; <strong>but-2-enal</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Chemical Distinction Tests</span>
          <p><strong>Problem:</strong> Give a single chemical test to distinguish: (i) Propanal and Propanone; (ii) Benzaldehyde and Acetophenone; (iii) Benzoic acid and Ethyl benzoate.</p>
          <p><strong>Solution:</strong> (i) <strong>Tollens' / Fehling's</strong> (Propanal positive, Propanone negative) or Iodoform (Propanone positive). (ii) <strong>Tollens' reagent</strong> (Benzaldehyde gives silver mirror) or Iodoform (Acetophenone gives yellow <span class="note-formula">CHI&#8323;</span>). (iii) <strong>NaHCO&#8323; test</strong> (Benzoic acid gives brisk <span class="note-formula">CO&#8322;</span> effervescence).</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Carboxylic Acids Do Not Give Friedel-Crafts!</span>
          <p>Benzoic acid does <strong>not</strong> undergo Friedel-Crafts alkylation/acylation because the <span class="note-formula">-COOH</span> group is strongly deactivating and forms a salt with the Lewis acid <span class="note-formula">AlCl&#8323;</span> catalyst.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Aldehydes, Ketones & Acids — Named Reactions Quick Sheet",
          description: "Complete checklist of Chapter 8 named reactions and chemical distinction tests.",
          htmlContent: `
            <h2>Chapter 8 Rapid Revision</h2>
            <ul>
              <li><strong>Rosenmund:</strong> <span class="note-formula">RCOCl &rarr; RCHO</span> (<span class="note-formula">H&#8322;, Pd/BaSO&#8324;</span>)</li>
              <li><strong>Etard:</strong> Toluene &rarr; Benzaldehyde (<span class="note-formula">CrO&#8322;Cl&#8322;</span>)</li>
              <li><strong>Aldol:</strong> <span class="note-formula">&alpha;-H</span> + dil. NaOH | <strong>Cannizzaro:</strong> No <span class="note-formula">&alpha;-H</span> + conc. NaOH</li>
              <li><strong>HVZ:</strong> <span class="note-formula">RCH&#8322;COOH + X&#8322;/red P &rarr; RCH(X)COOH</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which aldehyde does NOT have an α-hydrogen and therefore undergoes the Cannizzaro reaction with concentrated NaOH?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ethanal" },
            { id: "b", text: "Propanal" },
            { id: "c", text: "Benzaldehyde" },
            { id: "d", text: "2-Methylpropanal" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Benzaldehyde (C₆H₅CHO) has no hydrogen on the α-carbon of the benzene ring, so it undergoes disproportionation (Cannizzaro reaction) into benzyl alcohol and benzoate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which compounds give a positive Iodoform test (yellow precipitate of CHI₃ with I₂ + NaOH)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Acetophenone (C₆H₅COCH₃)" },
            { id: "b", text: "Ethanal (CH₃CHO)" },
            { id: "c", text: "Pentan-3-one" },
            { id: "d", text: "Propan-2-ol" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The iodoform test requires a CH₃-CO- or CH₃-CH(OH)- moiety. Pentan-3-one lacks a methyl group adjacent to the carbonyl, so it tests negative.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which reagent is best suited to convert a ketone (>C=O) to a methylene (>CH₂) group when the molecule also contains an acid-sensitive group?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Zn-Hg / conc. HCl (Clemmensen)" },
            { id: "b", text: "NH₂NH₂ followed by KOH / ethylene glycol (Wolff-Kishner)" },
            { id: "c", text: "LiAlH₄ / ether" },
            { id: "d", text: "Pd / BaSO₄" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Wolff-Kishner reduction operates in strongly basic conditions, avoiding concentrated acid used in Clemmensen reduction.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Benzaldehyde reduces Fehling's solution to give a red precipitate of Cu₂O.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Aromatic aldehydes like benzaldehyde do NOT respond to Fehling's test, though they do give a positive Tollens' silver-mirror test.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Amines",
      description:
        "NCERT Ch. 9 — Gabriel phthalimide & Hoffmann bromamide synthesis, basicity in gas vs aqueous phase, Carbylamine & Hinsberg distinction tests, electrophilic substitution of aniline, and diazonium salts.",
      htmlContent: `
        <h2>1. Learning Objectives & Synthesis of Pure Primary Amines</h2>
        <p>Simple ammonolysis of alkyl halides yields a messy mixture of 1&deg;, 2&deg;, 3&deg; amines and quaternary ammonium salts. Two classic named reactions—<strong>Gabriel Phthalimide</strong> and <strong>Hoffmann Bromamide</strong>—solve this cleanly.</p>
        <ul>
          <li>Prepare pure aliphatic 1&deg; amines via <strong>Gabriel Phthalimide</strong> and step-down 1&deg; amines via <strong>Hoffmann Bromamide Degradation</strong>.</li>
          <li>Explain why basicity order of methylamines and ethylamines changes between the gas phase and aqueous solution.</li>
          <li>Distinguish 1&deg;, 2&deg;, 3&deg; amines via <strong>Hinsberg</strong> and <strong>Carbylamine</strong> tests, and master <strong>diazonium salt</strong> coupling/substitutions.</li>
        </ul>

        <h2>2. Synthesis & Basicity Trends</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Reactions & Basic Strength</span>
          <ul>
            <li><strong>Gabriel Phthalimide Synthesis:</strong> Phthalimide + KOH &rarr; K-phthalimide + <span class="note-formula">R-X</span> &rarr; hydrolysed to <strong>pure 1&deg; aliphatic amine</strong>. <em>Cannot</em> make aniline because aryl halides resist S_N2!</li>
            <li><strong>Hoffmann Bromamide Degradation:</strong> <span class="note-formula">R-CONH&#8322; + Br&#8322; + 4NaOH &rarr; R-NH&#8322; + Na&#8322;CO&#8323; + 2NaBr + 2H&#8322;O</span> (1 carbon less!).</li>
            <li><strong>Gas-Phase Basicity:</strong> Purely +I effect &rarr; <span class="note-formula">3&deg; &gt; 2&deg; &gt; 1&deg; &gt; NH&#8323;</span>.</li>
            <li><strong>Aqueous Basicity (Inductive + Solvation + Steric):</strong>
              <ul>
                <li>Ethylamines: <span class="note-formula">(C&#8322;H&#8325;)&#8322;NH &gt; (C&#8322;H&#8325;)&#8323;N &gt; C&#8322;H&#8325;NH&#8322; &gt; NH&#8323;</span> (<span class="note-formula">2&deg; &gt; 3&deg; &gt; 1&deg;</span>).</li>
                <li>Methylamines: <span class="note-formula">(CH&#8323;)&#8322;NH &gt; CH&#8323;NH&#8322; &gt; (CH&#8323;)&#8323;N &gt; NH&#8323;</span> (<span class="note-formula">2&deg; &gt; 1&deg; &gt; 3&deg;</span>).</li>
                <li>Aryl vs Alkyl: <span class="note-formula">R-NH&#8322; &gt; NH&#8323; &gt; C&#8326;H&#8325;NH&#8322;</span> (lone pair on N delocalized into benzene ring).</li>
              </ul>
            </li>
          </ul>
        </div>

        <h2>3. Distinction Tests & Benzene Diazonium Chloride</h2>
        <table>
          <thead>
            <tr>
              <th>Test / Reaction</th>
              <th>1&deg; Amine (<span class="note-formula">RNH&#8322;</span>)</th>
              <th>2&deg; Amine (<span class="note-formula">R&#8322;NH</span>)</th>
              <th>3&deg; Amine (<span class="note-formula">R&#8323;N</span>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Carbylamine Test (<span class="note-formula">CHCl&#8323; + alc. KOH</span>)</td>
              <td>Foul-smelling isocyanide (<span class="note-formula">R-NC</span>)</td>
              <td>No reaction</td>
              <td>No reaction</td>
            </tr>
            <tr>
              <td>Hinsberg Test (<span class="note-formula">C&#8326;H&#8325;SO&#8322;Cl</span>)</td>
              <td>Sulphonamide <strong>soluble in KOH</strong> (has acidic N-H)</td>
              <td>Sulphonamide <strong>insoluble in KOH</strong> (no N-H)</td>
              <td>No reaction</td>
            </tr>
            <tr>
              <td>Nitrous Acid (<span class="note-formula">NaNO&#8322; + HCl, 273-278 K</span>)</td>
              <td>Aliphatic: <span class="note-formula">ROH + N&#8322;&uarr;</span>; Aromatic: <span class="note-formula">ArN&#8322;&#8314;Cl&#8315;</span></td>
              <td>Yellow oily nitrosamine</td>
              <td>Soluble nitrite salt</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Diazonium Coupling:</strong> <span class="note-formula">C&#8326;H&#8325;N&#8322;&#8314;Cl&#8315;</span> couples with phenol (pH 9-10) to give <strong>orange</strong> dye (p-hydroxyazobenzene) and with aniline (pH 4-5) to give <strong>yellow</strong> dye (p-aminoazobenzene).</p>

        <h2>4. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Nitration & Bromination of Aniline</span>
          <p><strong>Problem:</strong> Why does direct nitration of aniline yield 47% <em>meta</em>-nitroaniline even though <span class="note-formula">-NH&#8322;</span> is ortho/para directing? How do we obtain pure <em>p</em>-bromoaniline?</p>
          <p><strong>Solution:</strong> In strongly acidic nitrating mixture, <span class="note-formula">-NH&#8322;</span> protonates to <strong>anilinium ion (<span class="note-formula">-NH&#8323;&#8314;</span>)</strong>, which is strongly <em>meta</em>-directing. To prevent polybromination or meta-nitration, first protect <span class="note-formula">-NH&#8322;</span> by acetylation (<span class="note-formula">(CH&#8323;CO)&#8322;O</span>/pyridine) to acetanilide, perform bromination/nitration, and then hydrolyse.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Converting Aniline to Fluorobenzene & Benzonitrile</span>
          <p><strong>Problem:</strong> Outline steps to convert aniline into (a) fluorobenzene and (b) benzoic acid.</p>
          <p><strong>Solution:</strong> Diazotize aniline with <span class="note-formula">NaNO&#8322;/HCl</span> at 273–278 K to get <span class="note-formula">C&#8326;H&#8325;N&#8322;&#8314;Cl&#8315;</span>. (a) Treat with <span class="note-formula">HBF&#8324;</span> and heat (<strong>Balz-Schiemann reaction</strong>) &rarr; fluorobenzene. (b) Treat with <span class="note-formula">CuCN/KCN</span> (Sandmeyer) &rarr; benzonitrile, then acid hydrolysis (<span class="note-formula">H&#8323;O&#8314;</span>) &rarr; benzoic acid.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Identifying A, B, C</span>
          <p><strong>Problem:</strong> An amide A (<span class="note-formula">C&#8323;H&#8311;NO</span>) on treatment with <span class="note-formula">Br&#8322;/NaOH</span> gives amine B, which responds to the carbylamine test. Identify A and B.</p>
          <p><strong>Solution:</strong> Carbylamine test confirms B is a 1&deg; amine; Hoffmann bromamide reduces chain by 1 carbon. Hence A = <strong>Propanamide (<span class="note-formula">CH&#8323;CH&#8322;CONH&#8322;</span>)</strong> and B = <strong>Ethanamine (<span class="note-formula">CH&#8323;CH&#8322;NH&#8322;</span>)</strong>.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">No Friedel-Crafts & Zwitterion</span>
          <p>Aniline does not undergo Friedel-Crafts reaction because it forms a salt with <span class="note-formula">AlCl&#8323;</span> (<span class="note-formula">C&#8326;H&#8325;NH&#8322;&#8314;AlCl&#8323;&#8315;</span>). Sulphanilic acid (<span class="note-formula">H&#8322;N-C&#8326;H&#8324;-SO&#8323;H</span>) exists as a dipolar <strong>zwitterion</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "Which reaction cannot be used to prepare aniline (C₆H₅NH₂)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Reduction of nitrobenzene with Sn/HCl" },
            { id: "b", text: "Hoffmann bromamide degradation of benzamide" },
            { id: "c", text: "Gabriel phthalimide synthesis using chlorobenzene" },
            { id: "d", text: "Reduction of nitrobenzene with H₂/Pd" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Gabriel phthalimide synthesis relies on S_N2 nucleophilic substitution by potassium phthalimide, which fails on aryl halides like chlorobenzene.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct decreasing order of basic strength of methyl-substituted amines in aqueous solution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(CH₃)₃N > (CH₃)₂NH > CH₃NH₂ > NH₃" },
            { id: "b", text: "(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃" },
            { id: "c", text: "CH₃NH₂ > (CH₃)₂NH > (CH₃)₃N > NH₃" },
            { id: "d", text: "NH₃ > CH₃NH₂ > (CH₃)₂NH > (CH₃)₃N" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Combined inductive, solvation (H-bonding), and steric effects in water make 2° dimethylamine strongest, followed by 1° methylamine, then 3° trimethylamine.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements regarding amine distinction tests are TRUE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Both aliphatic and aromatic 1° amines give a positive carbylamine test" },
            { id: "b", text: "In the Hinsberg test, 1° amines form a product soluble in aqueous KOH" },
            { id: "c", text: "In the Hinsberg test, 2° amines form a product soluble in aqueous KOH" },
            { id: "d", text: "Benzenediazonium chloride is stabilized by resonance at 273–278 K" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "2° amines form N,N-dialkylbenzenesulphonamide lacking an acidic hydrogen on N, so it is INSOLUBLE in KOH. Options a, b, and d are true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Treating propanamide with Br₂ and NaOH yields ethanamine.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Hoffmann bromamide degradation converts an amide (3 C) to a primary amine with one fewer carbon atom (ethanamine, 2 C).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Biomolecules",
      description:
        "NCERT Ch. 10 — Carbohydrates (monosaccharides, glucose cyclic structure, disaccharides, glycogen/cellulose), amino acids & proteins (zwitterion, 1°–4° structures, denaturation), vitamins, and nucleic acids (DNA vs RNA).",
      htmlContent: `
        <h2>1. Learning Objectives & Carbohydrates</h2>
        <p>Living cells operate through four major classes of biomolecules: carbohydrates (fuel & structure), proteins (enzymes & tissues), nucleic acids (genetic blueprint), and vitamins (cofactors). Understanding stereochemistry and H-bonding links organic chemistry directly to molecular biology.</p>
        <ul>
          <li>Classify carbohydrates (reducing vs non-reducing sugars) and explain experimental evidence for the <strong>cyclic hemiacetal structure</strong> of glucose.</li>
          <li>Describe peptide bonds, zwitterion behaviour of <span class="note-formula">&alpha;</span>-amino acids, and <strong>protein denaturation</strong>.</li>
          <li>Distinguish DNA and RNA bases, glycosidic/phosphodiester linkages, and fat- vs water-soluble vitamins.</li>
        </ul>

        <h2>2. Carbohydrates: Glucose, Disaccharides & Polysaccharides</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Glucose Chemistry & Structural Proofs</span>
          <ul>
            <li><strong>Reaction with HI (&Delta;):</strong> Yields <em>n-hexane</em> (proving all 6 carbons lie in a straight chain).</li>
            <li><strong>With <span class="note-formula">Br&#8322;</span> water:</strong> Gives gluconic acid (mild oxidant proves <strong>-CHO</strong> aldehyde group); with <span class="note-formula">HNO&#8323;</span> gives saccharic acid (proves 1&deg; <span class="note-formula">-CH&#8322;OH</span> group).</li>
            <li><strong>With acetic anhydride:</strong> Forms pentaacetate (5 <span class="note-formula">-OH</span> groups on different carbons).</li>
            <li><strong>Need for Cyclic Hemiacetal (<span class="note-formula">&alpha;</span> &amp; <span class="note-formula">&beta;</span> anomers):</strong> Glucose pentaacetate does not react with <span class="note-formula">NH&#8322;OH</span>, glucose fails Schiff's test, and exists in two crystalline anomeric forms (<span class="note-formula">&alpha;-D-(+)-glucose</span> and <span class="note-formula">&beta;-D-(+)-glucose</span> differing at C-1).</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Carbohydrate / Biomolecule</th>
              <th>Monomer Units &amp; Linkage</th>
              <th>Reducing? / Key Fact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sucrose (Cane Sugar)</td>
              <td><span class="note-formula">&alpha;-D-glucose (C1) + &beta;-D-fructose (C2)</span></td>
              <td><strong>Non-reducing</strong> (both anomeric carbons locked); invert sugar</td>
            </tr>
            <tr>
              <td>Maltose &amp; Lactose</td>
              <td>Maltose: <span class="note-formula">2 &alpha;-D-glucose (C1-C4)</span>; Lactose: <span class="note-formula">&beta;-D-galactose + &beta;-D-glucose</span></td>
              <td><strong>Reducing</strong> (free hemiacetal C1 on one unit)</td>
            </tr>
            <tr>
              <td>Starch (Amylose + Amylopectin)</td>
              <td><span class="note-formula">&alpha;-D-glucose</span> (<span class="note-formula">C1-C4</span> linear; <span class="note-formula">C1-C6</span> branches in amylopectin)</td>
              <td>Plant energy reserve; glycogen is similar ("animal starch")</td>
            </tr>
            <tr>
              <td>Cellulose</td>
              <td><span class="note-formula">&beta;-D-glucose</span> (<span class="note-formula">C1-C4</span> <span class="note-formula">&beta;</span>-glycosidic)</td>
              <td>Structural plant cell wall; humans lack cellulase</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Proteins, Vitamins & Nucleic Acids</h2>
        <ul>
          <li><strong>Amino Acids:</strong> All natural <span class="note-formula">&alpha;</span>-amino acids except <strong>glycine</strong> are optically active (L-configuration). They exist as dipolar <strong>zwitterions</strong> (<span class="note-formula">H&#8323;N&#8314;-CHR-COO&#8315;</span>) and are linked by <strong>peptide bonds (-CO-NH-)</strong>.</li>
          <li><strong>Protein Structure:</strong> Primary (sequence), Secondary (<span class="note-formula">&alpha;-helix</span> &amp; <span class="note-formula">&beta;-pleated sheet</span> via H-bonds), Tertiary (3D folding: fibrous keratin/myosin vs globular insulin/albumin), Quaternary (multiple subunits like haemoglobin).</li>
          <li><strong>Denaturation:</strong> Heat or pH change destroys 2&deg; and 3&deg; structures (coagulation of egg white), leaving 1&deg; sequence intact!</li>
          <li><strong>Vitamins:</strong> Fat-soluble = <strong>A, D, E, K</strong> (stored in liver/adipose); Water-soluble = <strong>B-complex &amp; C</strong> (excreted in urine, except B&#8321;&#8322;).</li>
          <li><strong>Nucleic Acids:</strong> Nucleoside = Sugar + Base; Nucleotide = Sugar + Base + Phosphate (<span class="note-formula">3'-5'</span> phosphodiester bond). <strong>DNA</strong> has 2-deoxy-D-ribose and bases A, G, C, <strong>T</strong> (double helix: A=T, G&equiv;C); <strong>RNA</strong> has D-ribose and A, G, C, <strong>U</strong>.</li>
        </ul>

        <h2>4. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Why Sucrose Is Non-Reducing & Invert Sugar</span>
          <p><strong>Problem:</strong> Explain why sucrose does not reduce Tollens' reagent and why its hydrolysis product is called "invert sugar".</p>
          <p><strong>Solution:</strong> In sucrose, the glycosidic linkage joins C-1 of <span class="note-formula">&alpha;</span>-D-glucose and C-2 of <span class="note-formula">&beta;</span>-D-fructose, leaving no free hemiacetal/hemiketal group to open into an aldehyde. Sucrose is dextrorotatory (<span class="note-formula">+66.5&deg;</span>), but hydrolysis produces equimolar D-(+)-glucose (<span class="note-formula">+52.5&deg;</span>) and D-(-)-fructose (<span class="note-formula">-92.4&deg;</span>), turning the net optical rotation laevorotatory ("inverted").</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem 2 — Vitamin Deficiencies</span>
          <p><strong>Problem:</strong> Match vitamins A, B&#8321;, C, D, and K with their deficiency diseases.</p>
          <p><strong>Solution:</strong> Vitamin A &rarr; Xerophthalmia / Night blindness; Vitamin B&#8321; (Thiamine) &rarr; Beriberi; Vitamin C (Ascorbic acid) &rarr; Scurvy (bleeding gums); Vitamin D &rarr; Rickets / Osteomalacia; Vitamin K &rarr; Increased blood clotting time.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — Protein Denaturation Effect</span>
          <p><strong>Problem:</strong> What happens to the primary, secondary, and tertiary structures of a globular enzyme when boiled?</p>
          <p><strong>Solution:</strong> Thermal energy disrupts H-bonds, disulphide bridges, and hydrophobic interactions, unfolding the <strong>secondary and tertiary</strong> structures and destroying biological activity. The covalent peptide bonds of the <strong>primary</strong> structure remain intact.</p>
        </div>

        <h2>5. Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">D/L vs d/l Notation</span>
          <p>The capital letters <strong>D</strong> and <strong>L</strong> refer to relative configuration compared to D-(+)-glyceraldehyde—they do <em>not</em> indicate optical rotation! For example, D-fructose is strongly laevorotatory, written as <strong>D-(-)-fructose</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "Which disaccharide is a non-reducing sugar because both of its anomeric carbons are involved in the glycosidic linkage?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Maltose" },
            { id: "b", text: "Lactose" },
            { id: "c", text: "Sucrose" },
            { id: "d", text: "Cellobiose" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In sucrose, C1 of α-D-glucose and C2 of β-D-fructose form the glycosidic bond, leaving no free reducing group.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which nitrogenous bases are found in DNA?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Adenine (A)" },
            { id: "b", text: "Uracil (U)" },
            { id: "c", text: "Thymine (T)" },
            { id: "d", text: "Cytosine (C)" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "DNA contains Adenine, Guanine, Cytosine, and Thymine. Uracil replaces Thymine in RNA.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Deficiency of which vitamin leads to Scurvy (bleeding gums)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Vitamin A" },
            { id: "b", text: "Vitamin B₁" },
            { id: "c", text: "Vitamin C" },
            { id: "d", text: "Vitamin D" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Ascorbic acid (Vitamin C) deficiency impairs collagen synthesis and causes scurvy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: During denaturation of a protein, its primary amino-acid sequence is broken down into individual amino acids.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Denaturation unfolds secondary and tertiary structures while leaving covalent peptide bonds (primary structure) completely intact.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
