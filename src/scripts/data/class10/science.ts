import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS10_SCIENCE: SeedSubjectSpec = {
  name: "Science",
  description:
    "NCERT Class 10 Science (2026–27) — Complete Physics, Chemistry, and Biology board preparation covering Chemical Reactions, Acids/Bases, Metals, Carbon Compounds, Life Processes, Control & Coordination, Reproduction, Heredity, Light, Human Eye, Electricity, Magnetism, and Our Environment.",
  books: [
    {
      title: "Class 10 Science — Board Equations, Ray Diagrams & Formulas Handbook",
      author: "EduPulse Science Faculty",
      publisher: "EduPulse CBSE Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering all balanced chemical equations, pH & salts tables, organic chemistry homologous series, biological pathways, Mendelian crosses, mirror/lens formulas, and electrical circuit laws across Chapters 1 to 13.",
      fileName: "class10-science-board-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Chemistry: Reactions, Acids/Bases, Metals & Carbon (Ch. 1 - 4)",
          lines: [
            "1. Chemical Reactions: 3Fe + 4H2O -> Fe3O4 + 4H2; 2Pb(NO3)2 -> 2PbO + 4NO2 + O2; 2AgCl -> 2Ag + Cl2 (sunlight).",
            "   OIL RIG: Oxidation Is Loss of e-/gain of O; Reduction Is Gain of e-/loss of O.",
            "2. Acids, Bases & Salts: Bleaching powder Ca(OCl)2, Baking soda NaHCO3, Washing soda Na2CO3.10H2O, POP CaSO4.1/2 H2O.",
            "3. Metals & Non-metals: Reactivity series K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au.",
            "   Amphoteric oxides: Al2O3, ZnO. Thermit: Fe2O3 + 2Al -> 2Fe + Al2O3 + Heat.",
            "4. Carbon Compounds: Alkanes CnH2n+2, Alkenes CnH2n, Alkynes CnH2n-2. Ethanol + Ethanoic acid -> Ester (sweet smell).",
          ],
        },
        {
          heading: "Biology: Life Processes, Control, Reproduction & Heredity (Ch. 5 - 8)",
          lines: [
            "5. Life Processes: Photosynthesis 6CO2 + 12H2O -> C6H12O6 + 6O2 + 6H2O. Double circulation in humans; Nephron filtration.",
            "6. Control & Coordination: Synapse chemical transmission; Auxin, Gibberellin, Cytokinin, Abscisic acid; Insulin, Thyroxine, Adrenaline.",
            "7. Reproduction: Binary fission, budding, fragmentation, spore formation; double fertilisation in angiosperms; placenta & STDs.",
            "8. Heredity: Monohybrid ratio 3:1 (phenotypic), 1:2:1 (genotypic); Dihybrid ratio 9:3:3:1; XX (female) vs XY (male) sex determination.",
          ],
        },
        {
          heading: "Physics & Environment: Light, Eye, Electricity, Magnetism & Ecology (Ch. 9 - 13)",
          lines: [
            "9. Light: Mirror formula 1/f = 1/v + 1/u, m = -v/u. Lens formula 1/f = 1/v - 1/u, m = v/u. Power P = 1/f(m) in Dioptre (D).",
            "10. Human Eye: Myopia corrected by concave lens; Hypermetropia by convex lens; Dispersion, scattering (Tyndall, blue sky).",
            "11. Electricity: V = IR, R = rho*(l/A), Rs = R1+R2+R3, 1/Rp = 1/R1+1/R2, H = I^2*R*t, P = VI = I^2*R = V^2/R, 1 kWh = 3.6 x 10^6 J.",
            "12. Magnetism: Right-hand thumb rule, Solenoid, Fleming's Left-Hand Rule (Force on current), Domestic AC 220 V / 50 Hz, Fuse.",
            "13. Environment: 10% energy transfer law, Biological magnification, Ozone layer (O3) depletion by CFCs.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 10 Science — Chemistry Unit Exam (Ch. 1 - 4)",
      description:
        "Board-style assessment on Chemical Reactions, Acids/Bases/Salts, Metals & Non-metals, and Carbon & its Compounds.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Chemical Reactions and Equations",
        "Acids, Bases and Salts",
        "Metals and Non-metals",
        "Carbon and its Compounds",
      ],
    },
    {
      title: "Class 10 Science — Biology Unit Exam (Ch. 5 - 8)",
      description:
        "Assessment covering Life Processes, Control and Coordination, How do Organisms Reproduce?, and Heredity.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Life Processes",
        "Control and Coordination",
        "How do Organisms Reproduce?",
        "Heredity",
      ],
    },
    {
      title: "Class 10 Science — Physics & Environment Unit Exam (Ch. 9 - 13)",
      description:
        "Numerical and conceptual exam on Light, Human Eye, Electricity, Magnetic Effects of Current, and Our Environment.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Light — Reflection and Refraction",
        "The Human Eye and the Colourful World",
        "Electricity",
        "Magnetic Effects of Electric Current",
        "Our Environment",
      ],
    },
  ],
  chapters: [
    {
      title: "Chemical Reactions and Equations",
      description:
        "Balancing chemical equations, types of reactions (combination, decomposition, displacement, double displacement), redox, corrosion, and rancidity.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Law of Conservation of Mass</h2>
        <p>A chemical change transforms reactants into new substances with distinct properties. By the <strong>Law of Conservation of Mass</strong>, the total number of atoms of each element must be identical on both sides of a chemical equation—hence every equation must be <strong>balanced</strong>.</p>

        <h2>2. Five Core Types of Chemical Reactions</h2>
        <table>
          <thead>
            <tr>
              <th>Reaction Type</th>
              <th>General Pattern</th>
              <th>Balanced NCERT Example &amp; Observation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Combination</strong></td>
              <td><span class="note-formula">A + B &rarr; AB</span></td>
              <td><span class="note-formula">CaO(s) + H<sub>2</sub>O(l) &rarr; Ca(OH)<sub>2</sub>(aq) + Heat</span> (Exothermic slaking of quick lime)</td>
            </tr>
            <tr>
              <td><strong>Decomposition (Thermal/Electro/Photo)</strong></td>
              <td><span class="note-formula">AB &rarr; A + B</span></td>
              <td><span class="note-formula">2Pb(NO<sub>3</sub>)<sub>2</sub>(s) &rarr; 2PbO(s) + 4NO<sub>2</sub>(g) + O<sub>2</sub>(g)</span> (Brown NO<sub>2</sub> fumes)<br><span class="note-formula">2AgCl(s) &rarr; 2Ag(s) + Cl<sub>2</sub>(g)</span> (Grey silver in sunlight; B&amp;W photography)</td>
            </tr>
            <tr>
              <td><strong>Displacement</strong></td>
              <td><span class="note-formula">A + BC &rarr; AC + B</span></td>
              <td><span class="note-formula">Fe(s) + CuSO<sub>4</sub>(aq) &rarr; FeSO<sub>4</sub>(aq) + Cu(s)</span> (Blue fades to pale green; brown Cu on nail)</td>
            </tr>
            <tr>
              <td><strong>Double Displacement (Precipitation)</strong></td>
              <td><span class="note-formula">AB + CD &rarr; AD + CB</span></td>
              <td><span class="note-formula">Na<sub>2</sub>SO<sub>4</sub>(aq) + BaCl<sub>2</sub>(aq) &rarr; BaSO<sub>4</sub>(s)&darr; + 2NaCl(aq)</span> (White BaSO<sub>4</sub> ppt)</td>
            </tr>
            <tr>
              <td><strong>Redox</strong></td>
              <td>Simultaneous Oxidation &amp; Reduction</td>
              <td><span class="note-formula">MnO<sub>2</sub> + 4HCl &rarr; MnCl<sub>2</sub> + 2H<sub>2</sub>O + Cl<sub>2</sub></span> (HCl oxidised to Cl<sub>2</sub>; MnO<sub>2</sub> reduced)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Oxidation, Reduction &amp; Agents</span>
          <ul>
            <li><strong>Oxidation:</strong> Gain of Oxygen or loss of Hydrogen (e.g., <span class="note-formula">2Cu + O<sub>2</sub> &rarr; 2CuO</span>, black copper(II) oxide).</li>
            <li><strong>Reduction:</strong> Loss of Oxygen or gain of Hydrogen (e.g., <span class="note-formula">CuO + H<sub>2</sub> &rarr; Cu + H<sub>2</sub>O</span>).</li>
            <li><strong>Oxidising Agent:</strong> Substance that causes oxidation (itself gets <strong>reduced</strong>).</li>
            <li><strong>Reducing Agent:</strong> Substance that causes reduction (itself gets <strong>oxidised</strong>).</li>
          </ul>
        </div>

        <h2>3. Effects of Oxidation in Everyday Life</h2>
        <ul>
          <li><strong>Corrosion:</strong> Attack of moisture, air, or acids on metals—rusting of iron (<span class="note-formula">Fe<sub>2</sub>O<sub>3</sub>&middot;xH<sub>2</sub>O</span>, reddish-brown), black coating on silver (<span class="note-formula">Ag<sub>2</sub>S</span>), green coating on copper (basic copper carbonate).</li>
          <li><strong>Rancidity:</strong> Aerial oxidation of fats and oils causing foul smell/taste. Prevented by antioxidants (BHA/BHT), airtight containers, refrigeration, and <strong>flushing chip bags with Nitrogen gas</strong>.</li>
        </ul>

        <h2>4. Worked Board Examples &amp; Equation Practice</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Balancing &amp; Identifying Reaction</span>
          <p><strong>Problem:</strong> Balance <span class="note-formula">Fe + H<sub>2</sub>O &rarr; Fe<sub>3</sub>O<sub>4</sub> + H<sub>2</sub></span> and state the physical state of water.</p>
          <p><strong>Solution:</strong> Balance Fe (3) and O (4) first, then H (8): <span class="note-formula">3Fe(s) + 4H<sub>2</sub>O(g) &rarr; Fe<sub>3</sub>O<sub>4</sub>(s) + 4H<sub>2</sub>(g)</span>. Water is in the form of <strong>steam (g)</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Whitewashing Chemistry</span>
          <p><strong>Problem:</strong> A solution of substance X is used for whitewashing. Name X, write its reaction with water, and explain why walls shine after 2&ndash;3 days.</p>
          <p><strong>Solution:</strong> X is <strong>Calcium oxide (Quick lime, CaO)</strong>. With water: <span class="note-formula">CaO + H<sub>2</sub>O &rarr; Ca(OH)<sub>2</sub></span> (slaked lime). Over 2&ndash;3 days, <span class="note-formula">Ca(OH)<sub>2</sub></span> reacts slowly with atmospheric <span class="note-formula">CO<sub>2</sub></span> to form a shiny layer of <strong>calcium carbonate</strong>: <span class="note-formula">Ca(OH)<sub>2</sub>(aq) + CO<sub>2</sub>(g) &rarr; CaCO<sub>3</sub>(s) + H<sub>2</sub>O(l)</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Identifying Oxidised/Reduced Species</span>
          <p><strong>Problem:</strong> In <span class="note-formula">ZnO + C &rarr; Zn + CO</span>, identify the oxidised substance, reduced substance, oxidising agent, and reducing agent.</p>
          <p><strong>Solution:</strong> Carbon gains oxygen &rarr; <strong>C is oxidised</strong> (acts as <strong>reducing agent</strong>). ZnO loses oxygen &rarr; <strong>ZnO is reduced</strong> (acts as <strong>oxidising agent</strong>).</p>
        </div>
      `,
      questions: [
        {
          text: "In the reaction Fe2O3 + 2Al -> Al2O3 + 2Fe, what type of reaction is occurring?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Combination reaction" },
            { id: "b", text: "Double displacement reaction" },
            { id: "c", text: "Decomposition reaction" },
            { id: "d", text: "Displacement (and Redox) reaction" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "More reactive Al displaces Fe from Fe2O3 (Thermit reaction), which is both a displacement and redox reaction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On heating blue copper(II) nitrate crystals strongly, what coloured gas is evolved?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Colourless oxygen only" },
            { id: "b", text: "Reddish-brown nitrogen dioxide (NO2)" },
            { id: "c", text: "Greenish-yellow chlorine" },
            { id: "d", text: "Violet iodine vapour" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "2Cu(NO3)2 -> 2CuO (black) + 4NO2 (brown gas) + O2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following are exothermic processes?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Respiration" },
            { id: "b", text: "Reaction of quick lime with water" },
            { id: "c", text: "Electrolysis of water" },
            { id: "d", text: "Decomposition of vegetable matter into compost" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Respiration, slaking of quick lime, and composting release heat (exothermic); electrolysis of water requires electrical energy (endothermic).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In MnO2 + 4HCl -> MnCl2 + 2H2O + Cl2, HCl is the oxidising agent.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "HCl loses hydrogen to become Cl2, so HCl is oxidised and acts as the REDUCING agent; MnO2 is the oxidising agent.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When white silver chloride (AgCl) is left in sunlight in a china dish, it turns grey. What type of reaction occurs, and what is the grey substance formed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Combination reaction; silver oxide" },
            { id: "b", text: "Photolytic decomposition; metallic silver (Ag)" },
            { id: "c", text: "Thermal decomposition; silver nitrate" },
            { id: "d", text: "Double displacement; silver sulphide" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sunlight decomposes white AgCl into grey metallic silver and chlorine gas: 2AgCl -> 2Ag + Cl2 (photolytic decomposition used in black-and-white photography).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Potato-chip manufacturers flush bags of chips with nitrogen gas before sealing them.\nReason (R): Nitrogen is an inert, unreactive gas that prevents oxidation (rancidity) of fats and oils in the chips.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Flushing bags with unreactive nitrogen displaces oxygen, preventing fats and oils from oxidising and becoming rancid.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A shiny brown-coloured element 'X' on heating in air becomes black in colour. When hydrogen gas is passed over this heated black compound, the brown element 'X' is regenerated. Identify 'X' and the black compound.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "X = Iron (Fe), Black compound = Fe3O4" },
            { id: "b", text: "X = Copper (Cu), Black compound = Copper(II) oxide (CuO)" },
            { id: "c", text: "X = Zinc (Zn), Black compound = ZnO" },
            { id: "d", text: "X = Silver (Ag), Black compound = Ag2S" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Shiny brown copper oxidises on heating to form black copper(II) oxide (2Cu + O2 -> 2CuO), and passing H2 over heated CuO reduces it back to brown Cu (CuO + H2 -> Cu + H2O).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Balancing a chemical equation is necessary to satisfy the Law of Conservation of Mass.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Mass can neither be created nor destroyed in a chemical reaction, so the number of atoms of each element must remain equal on both reactant and product sides.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When aqueous solutions of sodium sulphate (Na2SO4) and barium chloride (BaCl2) are mixed, which statements apply?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A white insoluble precipitate of barium sulphate (BaSO4) is formed" },
            { id: "b", text: "It is a double displacement (precipitation) reaction" },
            { id: "c", text: "Sodium chloride (NaCl) remains dissolved in the aqueous solution" },
            { id: "d", text: "Pungent greenish-yellow chlorine gas is evolved" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Na2SO4(aq) + BaCl2(aq) -> BaSO4(s)↓ + 2NaCl(aq). Ions exchange partners in a double displacement reaction, forming a white precipitate of BaSO4 and aqueous NaCl without evolving Cl2 gas.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Acids, Bases and Salts",
      description:
        "Indicators, chemical reactions of acids and bases, pH scale in daily life, Chlor-Alkali process, and five key NCERT salts.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Acid-Base Behaviour</h2>
        <p>Acids produce <span class="note-formula">H<sup>+</sup>(aq)</span> / <span class="note-formula">H<sub>3</sub>O<sup>+</sup></span> ions in water (turning blue litmus red), while bases produce <span class="note-formula">OH<sup>-</sup>(aq)</span> ions (turning red litmus blue). Water-soluble bases are called <strong>alkalis</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Reactions of Acids &amp; Bases</span>
          <ul>
            <li><strong>Metal + Acid &rarr; Salt + H<sub>2</sub>&uarr;:</strong> <span class="note-formula">Zn + H<sub>2</sub>SO<sub>4</sub> &rarr; ZnSO<sub>4</sub> + H<sub>2</sub>(g)</span> (burns with a pop sound).</li>
            <li><strong>Base + Amphoteric Metal:</strong> <span class="note-formula">2NaOH + Zn &rarr; Na<sub>2</sub>ZnO<sub>2</sub> + H<sub>2</sub>(g)</span> (Sodium zincate).</li>
            <li><strong>Metal Carbonate/Hydrogencarbonate + Acid &rarr; Salt + H<sub>2</sub>O + CO<sub>2</sub>&uarr;:</strong> <span class="note-formula">CO<sub>2</sub></span> turns lime water milky (<span class="note-formula">CaCO<sub>3</sub></span>); excess <span class="note-formula">CO<sub>2</sub></span> makes it clear again (<span class="note-formula">Ca(HCO<sub>3</sub>)<sub>2</sub></span>).</li>
            <li><strong>Neutralisation:</strong> <span class="note-formula">Acid + Base &rarr; Salt + Water</span>.</li>
            <li><strong>Metal Oxides</strong> are <em>basic</em>; <strong>Non-metal Oxides</strong> are <em>acidic</em>.</li>
          </ul>
        </div>

        <h2>2. The pH Scale &amp; Importance in Everyday Life</h2>
        <ul>
          <li><strong>pH Scale (0 to 14):</strong> <span class="note-formula">pH = 7</span> (neutral), <span class="note-formula">pH &lt; 7</span> (acidic; lower pH = higher <span class="note-formula">H<sup>+</sup></span>), <span class="note-formula">pH &gt; 7</span> (basic).</li>
          <li><strong>Human blood &amp; survival:</strong> Body works within pH <span class="note-formula">7.0&ndash;7.8</span>.</li>
          <li><strong>Acid Rain:</strong> Rainwater with <span class="note-formula">pH &lt; 5.6</span>.</li>
          <li><strong>Tooth Decay:</strong> Starts when mouth <span class="note-formula">pH &lt; 5.5</span> (enamel is calcium hydroxyapatite); prevented by basic toothpastes.</li>
          <li><strong>Antacids &amp; Stings:</strong> Mild base like Milk of Magnesia (<span class="note-formula">Mg(OH)<sub>2</sub></span>) relieves acidity; baking soda neutralises bee/nettle methanoic acid stings.</li>
        </ul>

        <h2>3. Five Must-Know NCERT Salts</h2>
        <table>
          <thead>
            <tr>
              <th>Common Name</th>
              <th>Chemical Name &amp; Formula</th>
              <th>Preparation &amp; Key Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Caustic Soda (Chlor-Alkali)</strong></td>
              <td>Sodium hydroxide (<span class="note-formula">NaOH</span>)</td>
              <td><span class="note-formula">2NaCl(aq) + 2H<sub>2</sub>O(l) &rarr; 2NaOH(aq) + Cl<sub>2</sub>(g)[anode] + H<sub>2</sub>(g)[cathode]</span></td>
            </tr>
            <tr>
              <td><strong>Bleaching Powder</strong></td>
              <td>Calcium oxychloride (<span class="note-formula">CaOCl<sub>2</sub></span>)</td>
              <td><span class="note-formula">Ca(OH)<sub>2</sub> + Cl<sub>2</sub> &rarr; CaOCl<sub>2</sub> + H<sub>2</sub>O</span>; disinfecting water, bleaching</td>
            </tr>
            <tr>
              <td><strong>Baking Soda</strong></td>
              <td>Sodium hydrogencarbonate (<span class="note-formula">NaHCO<sub>3</sub></span>)</td>
              <td><span class="note-formula">NaCl + H<sub>2</sub>O + CO<sub>2</sub> + NH<sub>3</sub> &rarr; NH<sub>4</sub>Cl + NaHCO<sub>3</sub></span>; antacid, soda-acid fire extinguisher, baking powder (+ tartaric acid)</td>
            </tr>
            <tr>
              <td><strong>Washing Soda</strong></td>
              <td>Sodium carbonate decahydrate (<span class="note-formula">Na<sub>2</sub>CO<sub>3</sub>&middot;10H<sub>2</sub>O</span>)</td>
              <td>Recrystallisation of <span class="note-formula">Na<sub>2</sub>CO<sub>3</sub></span>; removing permanent hardness of water, glass/soap</td>
            </tr>
            <tr>
              <td><strong>Plaster of Paris (POP)</strong></td>
              <td>Calcium sulphate hemihydrate (<span class="note-formula">CaSO<sub>4</sub>&middot;&frac12;H<sub>2</sub>O</span>)</td>
              <td>Heating Gypsum (<span class="note-formula">CaSO<sub>4</sub>&middot;2H<sub>2</sub>O</span>) at <span class="note-formula">373 K</span>; setting fractured bones, moulds</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board Examples &amp; Caution</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Dry HCl Gas vs. Litmus</span>
          <p><strong>Problem:</strong> Why does dry HCl gas not change the colour of dry blue litmus paper, whereas aqueous HCl turns it red?</p>
          <p><strong>Solution:</strong> Acids produce <span class="note-formula">H<sup>+</sup>(aq)</span> / <span class="note-formula">H<sub>3</sub>O<sup>+</sup></span> ions only in the presence of water. Dry HCl lacks dissociated hydrogen ions, so it shows no acidic effect on dry litmus.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Why Add Acid to Water (Not Water to Acid)?</span>
          <p><strong>Problem:</strong> Explain the safe procedure for diluting concentrated <span class="note-formula">H<sub>2</sub>SO<sub>4</sub></span>.</p>
          <p><strong>Solution:</strong> Dissolving acid in water is <strong>highly exothermic</strong>. Acid must always be added slowly to water with constant stirring so the large heat is absorbed safely by water; adding water to concentrated acid may cause violent splashing and glass breakage.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Water of Crystallisation</span>
          <p><strong>Problem:</strong> What happens when blue copper sulphate crystals (<span class="note-formula">CuSO<sub>4</sub>&middot;5H<sub>2</sub>O</span>) are heated strongly and then cooled with a few drops of water?</p>
          <p><strong>Solution:</strong> On heating, the 5 molecules of water of crystallisation evaporate leaving <strong>white anhydrous <span class="note-formula">CuSO<sub>4</sub></span></strong>. Adding water restores the blue colour.</p>
        </div>
      `,
      questions: [
        {
          text: "Which gas is liberated at the cathode during the electrolysis of aqueous sodium chloride (brine) in the Chlor-Alkali process?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chlorine (Cl2)" },
            { id: "b", text: "Hydrogen (H2)" },
            { id: "c", text: "Oxygen (O2)" },
            { id: "d", text: "Hydrogen chloride (HCl)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In the Chlor-Alkali process, H2 gas is released at the cathode, Cl2 gas at the anode, and NaOH solution forms near the cathode.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A solution turns red litmus blue. Its pH is most likely to be:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "4" },
            { id: "c", text: "5" },
            { id: "d", text: "10" },
          ],
          correctAnswers: ["d"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Turning red litmus blue indicates a basic solution, which has pH > 7.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are true about Baking Powder and Baking Soda?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Baking soda is chemically NaHCO3." },
            { id: "b", text: "Baking powder is a mixture of baking soda and a mild edible acid like tartaric acid." },
            { id: "c", text: "Tartaric acid neutralises bitter Na2CO3 formed during heating." },
            { id: "d", text: "Heating NaHCO3 produces CO2 gas which makes cakes spongy." },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "All four statements accurately describe the chemistry of baking soda and baking powder in NCERT Class 10.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Plaster of Paris (CaSO4.1/2 H2O) sets into a hard mass called Gypsum on mixing with water.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "CaSO4·1/2 H2O + 1.5 H2O -> CaSO4·2H2O (Gypsum), which is a hard solid mass.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Tooth enamel is made of calcium hydroxyapatite. Below what mouth pH value does tooth decay begin as bacteria produce acids from food particles?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Below pH 7.0" },
            { id: "b", text: "Below pH 5.5" },
            { id: "c", text: "Above pH 8.5" },
            { id: "d", text: "Below pH 2.0" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Tooth decay starts when the pH of the mouth falls below 5.5, causing corrosion of the hard calcium hydroxyapatite enamel.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): While diluting a concentrated acid, acid must always be added slowly to water with constant stirring, never water to acid.\nReason (R): Dissolving concentrated acid in water is highly exothermic; adding water to acid can cause the mixture to splash out and cause severe burns.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Adding acid slowly to a large volume of water allows the water to absorb the large exothermic heat gradually without local boiling or splashing.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A dry pellet of a common base 'B', also produced as a major product of the Chlor-Alkali process, absorbs moisture and turns sticky in air. What is formed when 'B' reacts with acidic oxide CO2?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sodium carbonate (Na2CO3) and water" },
            { id: "b", text: "Sodium chloride (NaCl) and oxygen" },
            { id: "c", text: "Calcium carbonate (CaCO3) and hydrogen" },
            { id: "d", text: "Sodium sulphate and hydrogen" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Base 'B' is deliquescent sodium hydroxide (NaOH) formed in the Chlor-Alkali process. It reacts with non-metallic acidic oxide CO2 to give salt and water: 2NaOH + CO2 -> Na2CO3 + H2O.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Dry HCl gas turns dry blue litmus paper red.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. HCl produces acidic H+(aq) / H3O+ ions only in the presence of water; dry HCl gas does not change the colour of dry blue litmus paper.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which naturally occurring acid and source pairs are correctly matched?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Vinegar — Acetic acid" },
            { id: "b", text: "Tamarind — Tartaric acid" },
            { id: "c", text: "Nettle sting — Methanoic (formic) acid" },
            { id: "d", text: "Sour milk (Curd) — Oxalic acid" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Vinegar contains acetic acid, tamarind contains tartaric acid, and nettle sting injects methanoic acid. Curd contains lactic acid (oxalic acid is found in tomatoes/spinach).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Metals and Non-metals",
      description:
        "Physical/chemical properties, amphoteric oxides, reactivity series, ionic bonding, metallurgy (roasting, calcination, refining), and corrosion prevention.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Reactivity Series</h2>
        <p>Metals lose electrons to form positive ions (electropositive), whereas non-metals gain electrons to form negative ions. Exceptions exist: <strong>Mercury</strong> is liquid metal; <strong>Gallium &amp; Caesium</strong> melt in the palm; <strong>Iodine</strong> is lustrous non-metal; <strong>Graphite</strong> conducts electricity; <strong>Diamond</strong> is the hardest natural substance.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Reactivity Series &amp; Amphoteric Oxides</span>
          <p><span class="note-formula">K &gt; Na &gt; Ca &gt; Mg &gt; Al &gt; Zn &gt; Fe &gt; Pb &gt; [H] &gt; Cu &gt; Hg &gt; Ag &gt; Au</span></p>
          <ul>
            <li><strong>Amphoteric Oxides:</strong> Metal oxides like <span class="note-formula">Al<sub>2</sub>O<sub>3</sub></span> and <span class="note-formula">ZnO</span> react with <em>both</em> acids and bases to form salt and water: e.g., <span class="note-formula">Al<sub>2</sub>O<sub>3</sub> + 2NaOH &rarr; 2NaAlO<sub>2</sub> + H<sub>2</sub>O</span>.</li>
            <li><strong>Aqua Regia:</strong> Fresh 3 : 1 mixture of conc. <span class="note-formula">HCl</span> and conc. <span class="note-formula">HNO<sub>3</sub></span> capable of dissolving gold and platinum.</li>
          </ul>
        </div>

        <h2>2. Ionic Compounds &amp; Metallurgy Summary</h2>
        <table>
          <thead>
            <tr>
              <th>Category / Process</th>
              <th>Mechanism / Key Reaction</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Low Reactivity Metals</strong></td>
              <td>Simple heating of sulphide/oxide ore in air</td>
              <td>Cinnabar (<span class="note-formula">HgS</span>): <span class="note-formula">2HgS + 3O<sub>2</sub> &rarr; 2HgO + 2SO<sub>2</sub></span>; <span class="note-formula">2HgO &rarr; 2Hg + O<sub>2</sub></span></td>
            </tr>
            <tr>
              <td><strong>Roasting (Sulphide Ores)</strong></td>
              <td>Heating strongly in <em>excess air</em></td>
              <td><span class="note-formula">2ZnS + 3O<sub>2</sub> &rarr; 2ZnO + 2SO<sub>2</sub></span></td>
            </tr>
            <tr>
              <td><strong>Calcination (Carbonate Ores)</strong></td>
              <td>Heating strongly in <em>limited air</em></td>
              <td><span class="note-formula">ZnCO<sub>3</sub> &rarr; ZnO + CO<sub>2</sub></span></td>
            </tr>
            <tr>
              <td><strong>Thermit Reaction</strong></td>
              <td>Displacement using Al powder (welding railway tracks)</td>
              <td><span class="note-formula">Fe<sub>2</sub>O<sub>3</sub>(s) + 2Al(s) &rarr; 2Fe(l) + Al<sub>2</sub>O<sub>3</sub>(s) + Heat</span></td>
            </tr>
            <tr>
              <td><strong>High Reactivity Metals</strong></td>
              <td>Electrolytic reduction of molten chlorides</td>
              <td><span class="note-formula">Na<sup>+</sup> + e<sup>-</sup> &rarr; Na</span> (cathode); <span class="note-formula">2Cl<sup>-</sup> &rarr; Cl<sub>2</sub> + 2e<sup>-</sup></span> (anode)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Board Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Properties of Ionic Compounds</span>
          <p><strong>Problem:</strong> Why do ionic compounds like <span class="note-formula">NaCl</span> have high melting points and conduct electricity only in molten or aqueous state, not solid state?</p>
          <p><strong>Solution:</strong> Strong electrostatic forces of attraction between oppositely charged ions require large thermal energy to break (high m.p.). In the solid state, ions are locked in a rigid crystal lattice and cannot move; in molten/aqueous states, ions become mobile and carry electric current.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Electrolytic Refining of Copper</span>
          <p><strong>Problem:</strong> State the anode, cathode, electrolyte, and anode mud in electrolytic refining of impure copper.</p>
          <p><strong>Solution:</strong> <strong>Anode:</strong> Thick block of impure copper. <strong>Cathode:</strong> Thin strip of pure copper. <strong>Electrolyte:</strong> Acidified <span class="note-formula">CuSO<sub>4</sub></span> solution. Pure Cu deposits at the cathode, while insoluble impurities like gold/silver settle below the anode as <strong>anode mud</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Galvanisation &amp; Alloys</span>
          <p><strong>Problem:</strong> Why does galvanised iron remain protected from rusting even when the zinc coating is scratched?</p>
          <p><strong>Solution:</strong> Zinc is <em>more reactive</em> than iron, so zinc preferentially oxidises/corrodes first, sacrificially protecting the exposed iron underneath. Alloys like <strong>Stainless steel</strong> (Fe + Ni + Cr), <strong>Brass</strong> (Cu + Zn), <strong>Bronze</strong> (Cu + Sn), and <strong>Solder</strong> (Pb + Sn) also enhance corrosion resistance and utility.</p>
        </div>
      `,
      questions: [
        {
          text: "Which metal does NOT react with cold or hot water, and reacts only with steam to form its oxide and hydrogen?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sodium" },
            { id: "b", text: "Magnesium" },
            { id: "c", text: "Iron" },
            { id: "d", text: "Copper" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Al, Fe, and Zn react only with steam; Na reacts with cold water, Mg with hot water, and Cu does not react with water at all.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An element reacts with oxygen to give a compound with a high melting point that is soluble in water. The element is likely to be:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Calcium" },
            { id: "b", text: "Carbon" },
            { id: "c", text: "Silicon" },
            { id: "d", text: "Iron" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Calcium forms CaO (high m.p. ionic oxide), which dissolves in water to form Ca(OH)2. SiO2 and Fe2O3 are insoluble; CO2 is a gas.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are correct about roasting and calcination?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Roasting is used for sulphide ores in excess air." },
            { id: "b", text: "Calcination is used for carbonate ores in limited air." },
            { id: "c", text: "Both processes convert the ore into its metal oxide." },
            { id: "d", text: "Calcination releases SO2 gas." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Roasting releases SO2 from sulphides; calcination releases CO2 from carbonates. Both yield metal oxides.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Solder, an alloy of lead and tin, has a low melting point used for welding electrical wires.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Solder (Pb + Sn) has a lower melting point than pure lead or tin, making it ideal for joining electrical wires.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pair consists strictly of amphoteric oxides that react with BOTH acids and bases to produce salt and water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Na2O and K2O" },
            { id: "b", text: "Al2O3 and ZnO" },
            { id: "c", text: "CO2 and SO2" },
            { id: "d", text: "CuO and Fe2O3" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Aluminium oxide (Al2O3) and zinc oxide (ZnO) show both acidic and basic behaviour, reacting with HCl as well as NaOH to form salts and water.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: During the electrolytic refining of copper, impure copper acts as the anode and a thin strip of pure copper acts as the cathode in an acidified CuSO4 bath. Where do less reactive impurities like gold and silver collect?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They plate onto the pure copper cathode" },
            { id: "b", text: "They escape as gases at the cathode" },
            { id: "c", text: "They settle down below the anode as 'anode mud'" },
            { id: "d", text: "They convert completely into copper sulphate" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Soluble impurities pass into the electrolyte while insoluble noble metals such as gold and silver settle beneath the impure anode as anode mud.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Metal 'X' is stored under kerosene because it reacts violently with cold water and catches fire. Metal 'Y' neither reacts with cold/hot water nor dilute HCl and occurs in the free state in nature. Identify 'X' and 'Y'.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "X = Magnesium, Y = Zinc" },
            { id: "b", text: "X = Sodium, Y = Gold" },
            { id: "c", text: "X = Iron, Y = Copper" },
            { id: "d", text: "X = Calcium, Y = Aluminium" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Highly reactive alkali metals like Sodium (or Potassium) are stored in kerosene to prevent vigorous reaction with air and moisture, while noble metals like Gold sit at the bottom of the reactivity series and occur in the native free state.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Solid ionic compounds like NaCl conduct electricity readily at room temperature because their ions are free to move.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. In the solid state, ions are locked in a rigid crystal lattice by strong electrostatic forces; ionic compounds conduct electricity only when molten or dissolved in water.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which general properties are true for ionic (electrovalent) compounds?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "They have high melting and boiling points due to strong inter-ionic attraction" },
            { id: "b", text: "They are generally soluble in water and insoluble in solvents like kerosene or petrol" },
            { id: "c", text: "They conduct electricity in molten and aqueous states" },
            { id: "d", text: "They exist primarily as soft gases at room temperature" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Ionic compounds are hard, brittle crystalline solids (not gases) with high melting points, solubility in polar water, and electrical conductivity in molten or aqueous solutions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Carbon and its Compounds",
      description:
        "Covalent bonding, catenation and tetravalency, homologous series, IUPAC nomenclature, chemical properties (combustion, oxidation, addition, substitution), ethanol, ethanoic acid, and soaps vs. detergents.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Versatile Nature of Carbon</h2>
        <p>Carbon (<span class="note-formula">Z = 6</span>, configuration <span class="note-formula">2, 4</span>) forms <strong>covalent bonds</strong> by sharing electrons because neither losing 4 electrons (<span class="note-formula">C<sup>4+</sup></span>) nor gaining 4 electrons (<span class="note-formula">C<sup>4-</sup></span>) is energetically feasible. Two reasons explain the millions of carbon compounds:</p>
        <ul>
          <li><strong>Catenation:</strong> Unique ability to form strong <span class="note-formula">C&ndash;C</span> chains, branched structures, and rings.</li>
          <li><strong>Tetravalency:</strong> Valency 4 allows strong covalent bonds with H, O, N, S, Cl, etc.</li>
        </ul>

        <h2>2. Hydrocarbons, Functional Groups &amp; Homologous Series</h2>
        <table>
          <thead>
            <tr>
              <th>Series / Group</th>
              <th>General Formula / Group</th>
              <th>IUPAC Suffix / Prefix</th>
              <th>First Two Members</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Alkanes (saturated)</strong></td>
              <td><span class="note-formula">C<sub>n</sub>H<sub>2n+2</sub></span></td>
              <td>-ane</td>
              <td>Methane (<span class="note-formula">CH<sub>4</sub></span>), Ethane (<span class="note-formula">C<sub>2</sub>H<sub>6</sub></span>)</td>
            </tr>
            <tr>
              <td><strong>Alkenes (double bond)</strong></td>
              <td><span class="note-formula">C<sub>n</sub>H<sub>2n</sub></span></td>
              <td>-ene</td>
              <td>Ethene (<span class="note-formula">C<sub>2</sub>H<sub>4</sub></span>), Propene (<span class="note-formula">C<sub>3</sub>H<sub>6</sub></span>)</td>
            </tr>
            <tr>
              <td><strong>Alkynes (triple bond)</strong></td>
              <td><span class="note-formula">C<sub>n</sub>H<sub>2n-2</sub></span></td>
              <td>-yne</td>
              <td>Ethyne (<span class="note-formula">C<sub>2</sub>H<sub>2</sub></span>), Propyne (<span class="note-formula">C<sub>3</sub>H<sub>4</sub></span>)</td>
            </tr>
            <tr>
              <td><strong>Alcohol</strong></td>
              <td><span class="note-formula">-OH</span></td>
              <td>-ol</td>
              <td>Methanol (<span class="note-formula">CH<sub>3</sub>OH</span>), Ethanol (<span class="note-formula">C<sub>2</sub>H<sub>5</sub>OH</span>)</td>
            </tr>
            <tr>
              <td><strong>Aldehyde</strong></td>
              <td><span class="note-formula">-CHO</span></td>
              <td>-al</td>
              <td>Methanal (<span class="note-formula">HCHO</span>), Ethanal (<span class="note-formula">CH<sub>3</sub>CHO</span>)</td>
            </tr>
            <tr>
              <td><strong>Ketone</strong></td>
              <td><span class="note-formula">&gt;C=O</span></td>
              <td>-one</td>
              <td>Propanone (<span class="note-formula">CH<sub>3</sub>COCH<sub>3</sub></span>), Butanone</td>
            </tr>
            <tr>
              <td><strong>Carboxylic Acid</strong></td>
              <td><span class="note-formula">-COOH</span></td>
              <td>-oic acid</td>
              <td>Methanoic acid, Ethanoic acid (<span class="note-formula">CH<sub>3</sub>COOH</span>)</td>
            </tr>
          </tbody>
        </table>
        <p>Successive members of a <strong>homologous series</strong> differ by a <span class="note-formula">-CH<sub>2</sub>-</span> unit and <strong>14 u</strong> molecular mass, sharing similar chemical properties with gradually changing physical properties.</p>

        <h2>3. Key Organic Reactions &amp; Ethanol / Ethanoic Acid</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Named Chemical Properties</span>
          <ul>
            <li><strong>Combustion:</strong> <span class="note-formula">CH<sub>4</sub> + 2O<sub>2</sub> &rarr; CO<sub>2</sub> + 2H<sub>2</sub>O + Heat + Light</span>. Saturated give clean blue flame; unsaturated give yellow sooty flame.</li>
            <li><strong>Oxidation:</strong> <span class="note-formula">CH<sub>3</sub>CH<sub>2</sub>OH &rarr; CH<sub>3</sub>COOH</span> using alkaline <span class="note-formula">KMnO<sub>4</sub></span> or acidified <span class="note-formula">K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub></span>.</li>
            <li><strong>Addition (Hydrogenation):</strong> Unsaturated oil + <span class="note-formula">H<sub>2</sub></span> (Ni/Pd catalyst) &rarr; Saturated vegetable ghee.</li>
            <li><strong>Substitution:</strong> <span class="note-formula">CH<sub>4</sub> + Cl<sub>2</sub> &rarr; CH<sub>3</sub>Cl + HCl</span> (in sunlight).</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Esterification, Saponification &amp; Micelle Cleansing</span>
          <ul>
            <li><strong>Dehydration of Ethanol:</strong> <span class="note-formula">CH<sub>3</sub>CH<sub>2</sub>OH &rarr; CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O</span> (conc. <span class="note-formula">H<sub>2</sub>SO<sub>4</sub></span> at 443 K).</li>
            <li><strong>Esterification:</strong> <span class="note-formula">CH<sub>3</sub>COOH + CH<sub>3</sub>CH<sub>2</sub>OH &harr; CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O</span> (conc. <span class="note-formula">H<sub>2</sub>SO<sub>4</sub></span>; sweet-smelling ester).</li>
            <li><strong>Saponification:</strong> <span class="note-formula">CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + NaOH &rarr; C<sub>2</sub>H<sub>5</sub>OH + CH<sub>3</sub>COONa</span>.</li>
            <li><strong>Micelles:</strong> Soap molecules have a <em>hydrophobic hydrocarbon tail</em> (dissolves oil/dirt) and a <em>hydrophilic ionic head</em> (faces water), forming spherical micelles.</li>
          </ul>
        </div>

        <h2>4. Worked Board Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Structural Isomers of Pentane</span>
          <p><strong>Problem:</strong> How many structural isomers can you draw for pentane (<span class="note-formula">C<sub>5</sub>H<sub>12</sub></span>)?</p>
          <p><strong>Solution:</strong> Three structural isomers: (1) <strong>n-pentane</strong> (straight 5-C chain), (2) <strong>2-methylbutane / isopentane</strong> (4-C chain with 1 methyl branch), and (3) <strong>2,2-dimethylpropane / neopentane</strong> (3-C chain with 2 methyl branches).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Soaps vs. Detergents in Hard Water</span>
          <p><strong>Problem:</strong> Why do soaps fail to form lather in hard water whereas detergents work effectively?</p>
          <p><strong>Solution:</strong> Hard water contains <span class="note-formula">Ca<sup>2+</sup></span> and <span class="note-formula">Mg<sup>2+</sup></span> ions, which react with soap (sodium/potassium salts of long-chain carboxylic acids) to form an insoluble curdy precipitate called <strong>scum</strong>. Detergents (ammonium or sulphonate salts) do not form insoluble precipitates with <span class="note-formula">Ca<sup>2+</sup>/Mg<sup>2+</sup></span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Distinguishing Ethanol and Ethanoic Acid</span>
          <p><strong>Problem:</strong> Give one chemical test to distinguish between ethanol and ethanoic acid.</p>
          <p><strong>Solution:</strong> Add solid <span class="note-formula">NaHCO<sub>3</sub></span> (or <span class="note-formula">Na<sub>2</sub>CO<sub>3</sub></span>) to both: <strong>Ethanoic acid</strong> gives brisk effervescence of <span class="note-formula">CO<sub>2</sub></span> gas (turning lime water milky), while <strong>ethanol</strong> shows no reaction.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Carbon and its Compounds — Reactions & Functional Groups Sheet",
          description: "Quick board revision sheet for homologous series, IUPAC naming, and ethanol/ethanoic acid conversions.",
          htmlContent: `
            <h2>Organic Chemistry Rapid Revision</h2>
            <ul>
              <li><strong>Ethanol + Na:</strong> <span class="note-formula">2C<sub>2</sub>H<sub>5</sub>OH + 2Na &rarr; 2C<sub>2</sub>H<sub>5</sub>ONa + H<sub>2</sub>&uarr;</span></li>
              <li><strong>Ethanoic acid + NaOH:</strong> <span class="note-formula">CH<sub>3</sub>COOH + NaOH &rarr; CH<sub>3</sub>COONa + H<sub>2</sub>O</span></li>
              <li><strong>Cyclohexane formula:</strong> <span class="note-formula">C<sub>6</sub>H<sub>12</sub></span> (saturated ring, 18 covalent bonds); <strong>Benzene:</strong> <span class="note-formula">C<sub>6</sub>H<sub>6</sub></span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "How many covalent bonds are present in a molecule of ethane (C2H6)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6 covalent bonds" },
            { id: "b", text: "7 covalent bonds" },
            { id: "c", text: "8 covalent bonds" },
            { id: "d", text: "9 covalent bonds" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Ethane has one C-C bond and six C-H bonds, making a total of 7 single covalent bonds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which functional group is present in butanone?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Carboxylic acid (-COOH)" },
            { id: "b", text: "Aldehyde (-CHO)" },
            { id: "c", text: "Ketone (>C=O)" },
            { id: "d", text: "Alcohol (-OH)" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "The IUPAC suffix '-one' represents the ketone functional group (>C=O).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are true about a homologous series?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Successive members differ by -CH2-." },
            { id: "b", text: "Successive members differ in molecular mass by 14 u." },
            { id: "c", text: "All members share the same functional group and similar chemical properties." },
            { id: "d", text: "Boiling point decreases as molecular mass increases." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Boiling and melting points INCREASE (not decrease) with increasing molecular mass in a homologous series.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Glacial acetic acid is pure ethanoic acid, named so because it freezes at 290 K during winter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Pure ethanoic acid melts at 290 K (17°C), so it often freezes into ice-like crystals in cold climates.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When ethanol is heated at 443 K with excess concentrated sulphuric acid (H2SO4), what is the main organic product formed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ethane (C2H6)" },
            { id: "b", text: "Ethene (C2H4)" },
            { id: "c", text: "Ethanoic acid (CH3COOH)" },
            { id: "d", text: "Methane (CH4)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Concentrated H2SO4 acts as a dehydrating agent, removing a water molecule from ethanol at 443 K to yield unsaturated ethene: CH3CH2OH -> CH2=CH2 + H2O.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Soaps do not form lather easily in hard water and instead produce a white curdy precipitate called scum.\nReason (R): Calcium (Ca2+) and magnesium (Mg2+) ions in hard water react with the sodium or potassium salts of long-chain fatty acids in soap to form insoluble calcium/magnesium salts.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Hard water contains Ca2+ and Mg2+ ions that precipitate soap molecules as insoluble scum; detergents avoid this because their sulphonate/ammonium salts remain soluble.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An organic compound 'A' (C2H6O) reacts with sodium metal to evolve hydrogen gas. On warming 'A' with ethanoic acid in the presence of a few drops of conc. H2SO4, a sweet-smelling compound 'B' is formed. Identify 'A' and 'B'.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A = Ethanol, B = Ethyl ethanoate (an ester)" },
            { id: "b", text: "A = Ethene, B = Ethanol" },
            { id: "c", text: "A = Ethanoic acid, B = Sodium ethanoate" },
            { id: "d", text: "A = Methanol, B = Methanoic acid" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ethanol (C2H5OH) reacts with Na to release H2 and undergoes esterification with CH3COOH in presence of conc. H2SO4 to form sweet-smelling ethyl ethanoate (CH3COOC2H5).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Saturated hydrocarbons generally burn with a clean blue flame, whereas unsaturated hydrocarbons often burn with a yellow, sooty flame.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Unsaturated hydrocarbons have a higher carbon-to-hydrogen percentage, leading to incomplete combustion in air and a yellow luminous flame with black soot.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe the versatile nature of carbon and its allotropes?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Catenation is carbon's unique ability to form strong covalent bonds with other carbon atoms" },
            { id: "b", text: "Diamond has a rigid 3D network where each carbon atom bonds covalently to four other carbon atoms" },
            { id: "c", text: "Graphite conducts electricity because each carbon bonds to three others, leaving one delocalised electron" },
            { id: "d", text: "Carbon readily forms C4+ cations and C4- anions to complete its octet" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Carbon exhibits catenation and tetravalency via covalent sharing; losing 4 electrons or holding 10 electrons around 6 protons is energetically unfavourable, so it does not form C4+ or C4- ions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Life Processes",
      description:
        "Autotrophic and heterotrophic nutrition, human digestive system, aerobic vs. anaerobic respiration, double circulation, xylem/phloem transport, and nephron excretion.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Nutrition</h2>
        <p>Living organisms sustain life through four core processes: <strong>Nutrition</strong>, <strong>Respiration</strong>, <strong>Transportation</strong>, and <strong>Excretion</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Photosynthesis &amp; Human Digestion</span>
          <p><span class="note-formula">6CO<sub>2</sub> + 12H<sub>2</sub>O &rarr; C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> + 6H<sub>2</sub>O</span> (in presence of chlorophyll and sunlight).</p>
          <p><strong>Three Events:</strong> (1) Absorption of light by chlorophyll, (2) Conversion to chemical energy &amp; splitting of water into <span class="note-formula">H<sub>2</sub></span> and <span class="note-formula">O<sub>2</sub></span>, (3) Reduction of <span class="note-formula">CO<sub>2</sub></span> to carbohydrates (need not happen immediately—desert plants take <span class="note-formula">CO<sub>2</sub></span> at night!).</p>
        </div>

        <h3>Human Digestive Enzymes &amp; Organs</h3>
        <table>
          <thead>
            <tr>
              <th>Organ / Juice</th>
              <th>Enzyme / Substance</th>
              <th>Substrate &rarr; Product</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mouth (Saliva)</td>
              <td>Salivary amylase</td>
              <td>Starch &rarr; Maltose (simple sugar)</td>
            </tr>
            <tr>
              <td>Stomach (Gastric juice)</td>
              <td>HCl, Pepsin, Mucus</td>
              <td>HCl kills germs &amp; activates Pepsin (Proteins &rarr; Peptones); Mucus protects stomach lining</td>
            </tr>
            <tr>
              <td>Liver (Bile stored in gall bladder)</td>
              <td>Bile salts (no enzymes!)</td>
              <td>Makes chyme alkaline &amp; <strong>emulsifies fats</strong> into fine globules</td>
            </tr>
            <tr>
              <td>Pancreas</td>
              <td>Trypsin, Lipase, Amylase</td>
              <td>Trypsin digests proteins; Lipase breaks down emulsified fats</td>
            </tr>
            <tr>
              <td>Small Intestine</td>
              <td>Intestinal juice + Villi</td>
              <td>Completes digestion (Proteins &rarr; Amino acids, Carbs &rarr; Glucose, Fats &rarr; Fatty acids + Glycerol); Villi absorb nutrients</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Respiration Pathways (Breakdown of Glucose)</h2>
        <table>
          <thead>
            <tr>
              <th>Pathway</th>
              <th>Site &amp; Condition</th>
              <th>End Products &amp; Energy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Aerobic</strong></td>
              <td>Mitochondria (Presence of <span class="note-formula">O<sub>2</sub></span>)</td>
              <td><span class="note-formula">CO<sub>2</sub> + H<sub>2</sub>O</span> + 38 ATP (high energy)</td>
            </tr>
            <tr>
              <td><strong>Anaerobic (Yeast fermentation)</strong></td>
              <td>Cytoplasm (Absence of <span class="note-formula">O<sub>2</sub></span>)</td>
              <td><span class="note-formula">Ethanol + CO<sub>2</sub></span> + 2 ATP</td>
            </tr>
            <tr>
              <td><strong>Lack of Oxygen (Muscle cells)</strong></td>
              <td>Cytoplasm during heavy exercise</td>
              <td><strong>Lactic acid</strong> + 2 ATP (causes muscle cramps)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Transportation &amp; Excretion</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Double Circulation, Plant Transport &amp; Nephron</span>
          <ul>
            <li><strong>Human Heart (4 chambers):</strong> Blood passes through the heart <strong>twice</strong> per cycle (<em>pulmonary</em> circulation to lungs + <em>systemic</em> circulation to body), preventing mixing of oxygenated and deoxygenated blood—essential for warm-blooded mammals/birds with high energy needs.</li>
            <li><strong>Arteries vs. Veins:</strong> Arteries carry blood away from heart (thick elastic walls, high pressure, no valves); Veins return blood (thin walls, <strong>valves</strong> prevent backflow).</li>
            <li><strong>Xylem vs. Phloem:</strong> Xylem transports water &amp; minerals unidirectionally (root pressure + <strong>transpiration pull</strong>); Phloem translocates sucrose/amino acids bidirectionally using <strong>ATP</strong>.</li>
            <li><strong>Nephron (Excretory unit):</strong> Ultrafiltration in <strong>Glomerulus / Bowman's capsule</strong> &rarr; Selective reabsorption of glucose, amino acids, salts, and major water along the tubule &rarr; Urine passes via ureters to urinary bladder.</li>
          </ul>
        </div>

        <h2>4. Worked Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Answer 1 — Why Do Herbivores Have Longer Small Intestine?</span>
          <p><strong>Answer:</strong> Cellulose in grass/plants is hard to digest, requiring a longer small intestine for thorough microbial and enzymatic breakdown; meat is easier to digest, so carnivores like tigers have a shorter small intestine.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Answer 2 — Why Do Rings of Cartilage Surround the Trachea?</span>
          <p><strong>Answer:</strong> C-shaped rings of cartilage keep the windpipe (trachea) open and ensure that the air passage does not collapse when air pressure drops during inhalation.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Answer 3 — Alveoli &amp; Haemoglobin Design</span>
          <p><strong>Answer:</strong> Millions of balloon-like <strong>alveoli</strong> create an enormous thin-walled, richly vascularised surface area for rapid diffusion of <span class="note-formula">O<sub>2</sub></span> and <span class="note-formula">CO<sub>2</sub></span>. <strong>Haemoglobin</strong> in RBCs binds <span class="note-formula">O<sub>2</sub></span> efficiently, as simple diffusion alone would take years to carry oxygen from lungs to toes!</p>
        </div>
      `,
      questions: [
        {
          text: "In human respiration, the breakdown of pyruvate to give carbon dioxide, water, and energy takes place in:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cytoplasm" },
            { id: "b", text: "Mitochondria" },
            { id: "c", text: "Chloroplast" },
            { id: "d", text: "Nucleus" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Glycolysis (glucose -> pyruvate) occurs in cytoplasm, while aerobic oxidation of pyruvate into CO2 and H2O occurs in mitochondria.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which blood vessel carries oxygenated blood from the lungs to the left atrium of the human heart?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pulmonary artery" },
            { id: "b", text: "Pulmonary vein" },
            { id: "c", text: "Aorta" },
            { id: "d", text: "Vena cava" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Pulmonary vein is the exception among veins—it brings oxygenated blood from lungs to the left atrium.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which substances are selectively reabsorbed back into the blood along the tubular part of a nephron?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Glucose" },
            { id: "b", text: "Amino acids" },
            { id: "c", text: "Useful salts & major amount of water" },
            { id: "d", text: "Urea in large quantities" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Glucose, amino acids, essential salts, and water are selectively reabsorbed; nitrogenous waste like urea stays in the filtrate to be excreted as urine.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Translocation of food in phloem requires energy in the form of ATP.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Unlike xylem transport (passive physical forces), phloem loading/unloading of sucrose actively consumes ATP.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which enzyme present in human saliva begins the chemical breakdown of complex starch into simple sugars in the mouth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pepsin" },
            { id: "b", text: "Trypsin" },
            { id: "c", text: "Salivary amylase" },
            { id: "d", text: "Lipase" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Salivary amylase breaks down starch into maltose/simple sugars in the buccal cavity; pepsin and trypsin digest proteins, and lipase digests emulsified fats.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Arteries have thicker, more elastic walls than veins.\nReason (R): Blood leaves the heart into arteries under high pressure, whereas veins carry blood back under lower pressure and possess valves to ensure one-way flow.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "High ventricular pumping pressure requires thick elastic arterial walls, while low-pressure venous return relies on one-way valves.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How do desert plants (like cacti) perform photosynthesis without losing excessive water through open stomata during the scorching day?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They take up CO2 at night to form an intermediate and convert it using sunlight the next day" },
            { id: "b", text: "They photosynthesise purely in complete darkness without chlorophyll" },
            { id: "c", text: "They absorb oxygen from soil instead of CO2" },
            { id: "d", text: "They lack stomata completely throughout their life" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Desert plants keep stomata closed during daytime to curb transpiration, open them at night to absorb CO2 into an intermediate acid, and finish carbohydrate synthesis when light energy is available.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Bile juice secreted by the liver contains strong digestive enzymes that chemically break down proteins into amino acids.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Bile juice contains no digestive enzymes; its bile salts emulsify large fat globules into smaller droplets and make acidic food from the stomach alkaline for pancreatic enzymes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which events occur during photosynthesis in green plants?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Absorption of light energy by chlorophyll" },
            { id: "b", text: "Conversion of light energy to chemical energy and splitting of water into hydrogen and oxygen" },
            { id: "c", text: "Reduction of carbon dioxide to carbohydrates" },
            { id: "d", text: "Release of carbon dioxide as the primary gaseous by-product" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Photosynthesis involves light absorption by chlorophyll, photolysis of water releasing O2 (not CO2), and reduction of CO2 into glucose/carbohydrates.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Control and Coordination",
      description:
        "Neuron structure and synapse, reflex arc, human brain parts, plant tropisms and phytohormones, and human endocrine glands.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Nervous System</h2>
        <p>Multicellular organisms respond to stimuli via two coordinated systems: the fast electrochemical <strong>Nervous System</strong> and the slower chemical <strong>Endocrine (Hormonal) System</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Neuron Pathway &amp; Reflex Arc</span>
          <p><strong>Impulse Path:</strong> Dendrite (receives stimulus) &rarr; Cell Body &rarr; Axon &rarr; Nerve Ending &rarr; <strong>Synapse</strong> (chemical neurotransmitters cross the microscopic gap) &rarr; Next Neuron.</p>
          <p><strong>Reflex Arc:</strong> <span class="note-formula">Receptor &rarr; Sensory Neuron &rarr; Spinal Cord (Relay Neuron) &rarr; Motor Neuron &rarr; Effector (Muscle/Gland)</span>. Reflex arcs evolved in the spinal cord for instant protective responses without waiting for slow conscious brain deliberation.</p>
        </div>

        <h2>2. Human Brain Regions &amp; Functions</h2>
        <table>
          <thead>
            <tr>
              <th>Region</th>
              <th>Key Sub-parts</th>
              <th>Primary Functions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Fore-brain</strong></td>
              <td>Cerebrum, Olfactory/Visual/Auditory centres</td>
              <td>Main thinking part: memory, reasoning, voluntary actions, hunger</td>
            </tr>
            <tr>
              <td><strong>Mid-brain</strong></td>
              <td>Reflex centres</td>
              <td>Visual and auditory reflexes (e.g., pupil size change)</td>
            </tr>
            <tr>
              <td><strong>Hind-brain</strong></td>
              <td><strong>Cerebellum</strong>, <strong>Pons</strong>, <strong>Medulla</strong></td>
              <td>Cerebellum: posture, balance &amp; precision (walking in a straight line); Medulla: involuntary actions (BP, salivation, vomiting, heartbeat)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Plant Movements &amp; Phytohormones</h2>
        <ul>
          <li><strong>Nastic Movements (growth-independent):</strong> Folding of <em>Mimosa pudica</em> (touch-me-not) leaves via turgor/water changes.</li>
          <li><strong>Tropic Movements (directional growth):</strong> Phototropism (light), Geotropism (gravity), Hydrotropism (water), Chemotropism (pollen tube toward ovule), Thigmotropism (tendrils).</li>
          <li><strong>Plant Hormones:</strong> <strong>Auxin</strong> (cell elongation at shoot tip; bends stem toward light), <strong>Gibberellins</strong> (stem growth), <strong>Cytokinins</strong> (rapid cell division in fruits/seeds), <strong>Abscisic acid (ABA)</strong> (growth inhibitor, wilting of leaves).</li>
        </ul>

        <h2>4. Human Endocrine Glands &amp; Feedback Mechanism</h2>
        <table>
          <thead>
            <tr>
              <th>Gland</th>
              <th>Hormone</th>
              <th>Function &amp; Disorder</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Pituitary</td>
              <td>Growth Hormone (GH)</td>
              <td>Regulates height/growth; deficiency &rarr; dwarfism, excess &rarr; gigantism</td>
            </tr>
            <tr>
              <td>Thyroid</td>
              <td>Thyroxine (needs Iodine)</td>
              <td>Regulates carb/protein/fat metabolism; iodine deficiency &rarr; <strong>Goitre</strong></td>
            </tr>
            <tr>
              <td>Pancreas</td>
              <td>Insulin</td>
              <td>Lowers blood glucose; deficiency &rarr; <strong>Diabetes</strong> (regulated by negative feedback)</td>
            </tr>
            <tr>
              <td>Adrenal</td>
              <td>Adrenaline</td>
              <td>"Fight or flight" hormone: boosts heart rate, breathing, blood flow to muscles</td>
            </tr>
            <tr>
              <td>Testes / Ovaries</td>
              <td>Testosterone / Oestrogen</td>
              <td>Secondary sexual characters at puberty</td>
            </tr>
          </tbody>
        </table>

        <h2>5. Worked Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Answer 1 — How Does Auxin Cause Phototropism?</span>
          <p><strong>Answer:</strong> When growing plants detect unilateral light, auxin is synthesised at the shoot tip and diffuses toward the <strong>shady side</strong> of the shoot. This higher auxin concentration stimulates cells on the shady side to grow longer, causing the shoot to bend toward light.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Answer 2 — Why Is Iodised Salt Advised?</span>
          <p><strong>Answer:</strong> Iodine is essential for the thyroid gland to synthesise <strong>thyroxine</strong>, which regulates body metabolism. Deficiency of iodine causes swelling of the thyroid gland in the neck, known as <strong>goitre</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Answer 3 — Feedback Mechanism for Insulin</span>
          <p><strong>Answer:</strong> If blood sugar rises after a meal, pancreatic cells detect it and secrete more <strong>insulin</strong> to lower sugar levels. Once blood sugar returns to normal, insulin secretion automatically drops—this self-regulating loop is called a <strong>feedback mechanism</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "The gap between two consecutive neurons where electrical impulses convert into chemical signals is called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dendrite" },
            { id: "b", text: "Synapse" },
            { id: "c", text: "Axon" },
            { id: "d", text: "Impulse" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "A synapse is the microscopic junction between the axon terminal of one neuron and the dendrite of the next.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which part of the brain is responsible for maintaining posture, balance, and precision of voluntary actions like riding a bicycle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Medulla" },
            { id: "b", text: "Cerebellum" },
            { id: "c", text: "Pons" },
            { id: "d", text: "Olfactory lobe" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Cerebellum (part of hind-brain) coordinates posture, balance, and smooth voluntary movements.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following are growth-promoting plant hormones?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Auxin" },
            { id: "b", text: "Gibberellin" },
            { id: "c", text: "Cytokinin" },
            { id: "d", text: "Abscisic acid" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Auxin, Gibberellin, and Cytokinin promote plant growth; Abscisic acid inhibits growth and induces wilting.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Blood pressure, salivation, and vomiting are controlled by the medulla in the hind-brain.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Involuntary actions such as blood pressure, salivation, and vomiting are regulated by the medulla.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which hormone secreted by the pancreas lowers blood glucose levels, and whose deficiency leads to diabetes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thyroxine" },
            { id: "b", text: "Insulin" },
            { id: "c", text: "Growth hormone" },
            { id: "d", text: "Testosterone" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Insulin secreted by the pancreas regulates blood sugar levels; insufficient insulin causes elevated blood glucose (diabetes).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: When a pea plant tendril touches a bamboo support, the side of the tendril away from the support grows faster than the side in contact, causing the tendril to coil around the stick. Which plant hormone mediates this directional growth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Abscisic acid" },
            { id: "b", text: "Auxin" },
            { id: "c", text: "Ethylene" },
            { id: "d", text: "Adrenaline" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Auxin accumulates more on the side away from the touch stimulus (thigmotropism), stimulating faster cell elongation on that side so the tendril coils around the support.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is the use of iodised salt strongly recommended in our daily diet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Iodine is needed by the pituitary gland to produce adrenaline" },
            { id: "b", text: "Iodine is essential for the thyroid gland to make thyroxine, preventing goitre" },
            { id: "c", text: "Iodine directly digests carbohydrates in the small intestine" },
            { id: "d", text: "Iodine stimulates rapid root growth in plants" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The thyroid gland requires iodine to synthesise thyroxine (which regulates carbohydrate, protein, and fat metabolism); iodine deficiency causes enlargement of the thyroid gland (goitre).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Reflex arcs are wired directly in the spinal cord rather than waiting for conscious analysis in the brain, enabling rapid protective reactions.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Sensory and motor neurons connect via relay neurons in the spinal cord for instant reflex action, though signals also reach the brain so we become aware of the event.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which physiological responses are triggered by Adrenaline during a sudden emergency ('fight or flight')?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The heart beats faster to supply more oxygen to skeletal muscles" },
            { id: "b", text: "Breathing rate rises due to faster contractions of diaphragm and rib muscles" },
            { id: "c", text: "Blood flow to the digestive system and skin reduces, diverting blood to muscles" },
            { id: "d", text: "Blood pressure drops sharply to induce immediate deep sleep" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Adrenaline raises heart rate, breathing rate, and skeletal muscle blood supply while constricting vessels to skin and digestive organs—preparing the body for rapid action.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "How do Organisms Reproduce?",
      description:
        "Importance of variation, asexual modes (fission, fragmentation, regeneration, budding, vegetative propagation, spores), sexual reproduction in flowering plants, human reproductive system, and contraception.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Role of DNA Copying</h2>
        <p>Reproduction creates new individuals of a species. During cell division, <strong>DNA copying</strong> creates two copies of the genetic blueprint, accompanied by slight biochemical variations. <strong>Variation</strong> is crucial for the survival of a species over time when environmental niches change.</p>

        <h2>2. Modes of Asexual Reproduction</h2>
        <table>
          <thead>
            <tr>
              <th>Mode</th>
              <th>Mechanism</th>
              <th>Classic NCERT Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Binary / Multiple Fission</strong></td>
              <td>Parent splits into 2 (or many inside cyst)</td>
              <td>Binary: <em>Amoeba</em>, <em>Leishmania</em> (orientated); Multiple: <em>Plasmodium</em> (malaria parasite)</td>
            </tr>
            <tr>
              <td><strong>Fragmentation</strong></td>
              <td>Multicellular filament breaks into pieces that grow</td>
              <td><em>Spirogyra</em></td>
            </tr>
            <tr>
              <td><strong>Regeneration</strong></td>
              <td>Specialised cells regrow full organism from cut parts</td>
              <td><em>Planaria</em>, <em>Hydra</em></td>
            </tr>
            <tr>
              <td><strong>Budding</strong></td>
              <td>Outgrowth (bud) detaches after maturation</td>
              <td><em>Hydra</em>, Yeast</td>
            </tr>
            <tr>
              <td><strong>Vegetative Propagation</strong></td>
              <td>New plants from root, stem, or leaf (seedless/identical)</td>
              <td><em>Bryophyllum</em> (leaf buds), Rose, Sugarcane, Banana</td>
            </tr>
            <tr>
              <td><strong>Spore Formation</strong></td>
              <td>Thick-walled spores inside sporangia survive harsh conditions</td>
              <td><em>Rhizopus</em> (bread mould)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Sexual Reproduction in Flowering Plants &amp; Humans</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Angiosperm Flower &amp; Double Fertilisation Summary</span>
          <ul>
            <li><strong>Stamen (Male):</strong> Anther (produces pollen) + Filament. <strong>Pistil/Carpel (Female):</strong> Stigma + Style + Ovary (contains ovules with egg cell).</li>
            <li>After pollination, the pollen tube grows down the style into the ovule. Fertilised ovule develops into a <strong>seed</strong>; the ovary ripens into a <strong>fruit</strong>.</li>
            <li><strong>Germination:</strong> Embryo has <em>plumule</em> (future shoot) and <em>radicle</em> (future root), nourished by <em>cotyledons</em>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Human Reproductive System &amp; Contraception</span>
          <ul>
            <li><strong>Male:</strong> Testes (in scrotum, ~2&ndash;2.5&deg;C cooler for sperm formation) &rarr; Vas deferens &rarr; Seminal vesicles &amp; Prostate (nourishing fluid) &rarr; Urethra.</li>
            <li><strong>Female:</strong> Ovaries (egg + oestrogen/progesterone) &rarr; <strong>Oviduct / Fallopian tube (site of fertilisation!)</strong> &rarr; <strong>Uterus (site of implantation)</strong>.</li>
            <li><strong>Placenta:</strong> Disc-shaped tissue connecting embryo to uterine wall; supplies glucose and <span class="note-formula">O<sub>2</sub></span> and removes <span class="note-formula">CO<sub>2</sub></span>/wastes.</li>
            <li><strong>If egg is NOT fertilised:</strong> Thick uterine lining breaks down and sheds as <strong>menstruation</strong> (2&ndash;8 days).</li>
            <li><strong>Contraceptive Methods:</strong> Barrier (Condom—also prevents STDs like HIV-AIDS, syphilis, gonorrhoea), Hormonal (Oral pills), IUCD (Copper-T), Surgical (Vasectomy in males, Tubectomy in females).</li>
          </ul>
        </div>

        <h2>4. Worked Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Answer 1 — Why Is Variation Beneficial to Species, Not Necessarily Individuals?</span>
          <p><strong>Answer:</strong> A sudden temperature rise might kill most bacteria in a pond, but a few heat-resistant variants survive and repopulate the pond—ensuring species continuity even if unadapted individuals perish.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Answer 2 — Advantages of Vegetative Propagation</span>
          <p><strong>Answer:</strong> (1) Plants bear flowers and fruits earlier than seed-grown plants; (2) Seedless plants like banana, jasmine, and rose can be propagated; (3) Offspring are genetically identical to the parent.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Board Answer 3 — Role of Seminal Vesicles &amp; Prostate Gland</span>
          <p><strong>Answer:</strong> They secrete fluid that makes sperm transport easier and provides nutrition (fructose) to motile sperms.</p>
        </div>
      `,
      questions: [
        {
          text: "Asexual reproduction takes place through budding in:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Amoeba" },
            { id: "b", text: "Yeast" },
            { id: "c", text: "Plasmodium" },
            { id: "d", text: "Leishmania" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Yeast and Hydra reproduce by budding; Amoeba and Leishmania use binary fission; Plasmodium uses multiple fission.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the human female reproductive system, fertilisation of the egg by a sperm normally occurs in the:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ovary" },
            { id: "b", text: "Uterus" },
            { id: "c", text: "Fallopian tube (Oviduct)" },
            { id: "d", text: "Cervix" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Fertilisation occurs in the Fallopian tube (oviduct), while implantation of the embryo happens in the uterus.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which contraceptive methods prevent BOTH unwanted pregnancy AND sexually transmitted diseases (STDs)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Condoms (mechanical barrier)" },
            { id: "b", text: "Oral contraceptive pills" },
            { id: "c", text: "Copper-T" },
            { id: "d", text: "Barrier sheath methods preventing fluid contact" },
          ],
          correctAnswers: ["a", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Only physical barrier methods (condoms) block direct bodily fluid contact and thus protect against STDs such as HIV-AIDS, syphilis, and gonorrhoea.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: After fertilisation in a flowering plant, the ovule develops into a seed and the ovary grows into a fruit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Post-fertilisation, the ovule forms the seed (with a tough coat) and the ovary ripens into the fruit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which unicellular parasite divides into many daughter cells simultaneously by multiple fission?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Amoeba" },
            { id: "b", text: "Plasmodium (malarial parasite)" },
            { id: "c", text: "Leishmania" },
            { id: "d", text: "Spirogyra" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Plasmodium reproduces by multiple fission, dividing into numerous daughter cells at once inside a protective cyst/red blood cell; Amoeba and Leishmania undergo binary fission.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): Variations generated during reproduction are crucial for the long-term survival of a species in a changing environment.\nReason (R): Slight inaccuracies in DNA copying and genetic recombination during sexual reproduction produce variations that help some individuals survive environmental shifts.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "If an entire population were genetically identical, a sudden temperature or disease shift could wipe it out; useful variations give a species resilience.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a human female, if the released egg is NOT fertilised by a sperm, what happens to the thickened, spongy inner lining of the uterus?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It hardens permanently into a protective shell" },
            { id: "b", text: "It breaks down and is discharged along with blood and mucous as menstruation" },
            { id: "c", text: "It develops into a seed without fertilisation" },
            { id: "d", text: "It stays intact for nine months to nourish the next egg" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Without fertilisation, the thick blood-rich uterine lining is no longer needed, so it slowly breaks down and exits through the vagina as menstrual flow.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Surgical contraception methods like vasectomy and tubectomy protect against both unwanted pregnancy and sexually transmitted diseases such as HIV/AIDS.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Vasectomy (blocking vas deferens) and tubectomy (blocking fallopian tubes) block gamete transport to prevent pregnancy, but they do NOT block fluid-borne sexually transmitted infections.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statements are true about sexual reproduction in flowering plants (angiosperms)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pollen grains are produced in the anther of the stamen and transferred to the stigma" },
            { id: "b", text: "A pollen tube grows down the style to carry the male germ-cell to the ovule in the ovary" },
            { id: "c", text: "Unisexual flowers (such as papaya and watermelon) bear either stamens or pistil" },
            { id: "d", text: "Cross-pollination can only occur within the same single flower" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements (a), (b), and (c) accurately describe angiosperm reproduction; transfer within the same flower is self-pollination, whereas cross-pollination occurs between different flowers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Heredity",
      description:
        "Mendel's laws of inheritance, monohybrid and dihybrid crosses, dominant vs. recessive traits, and human sex determination (XX/XY).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Mendel's Experiments</h2>
        <p><strong>Heredity</strong> is the transmission of traits from parents to offspring via genes located on chromosomes. Gregor Johann Mendel chose garden pea (<em>Pisum sativum</em>) because it had distinct contrasting traits (tall/dwarf, round/wrinkled, yellow/green), short lifecycle, and easy self/cross-pollination.</p>

        <h2>2. Monohybrid &amp; Dihybrid Crosses</h2>
        <table>
          <thead>
            <tr>
              <th>Cross Type</th>
              <th>Parental Cross</th>
              <th>F<sub>1</sub> Generation</th>
              <th>F<sub>2</sub> Ratios (Selfing F<sub>1</sub>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Monohybrid (1 trait)</strong></td>
              <td>Pure Tall (<span class="note-formula">TT</span>) &times; Pure Dwarf (<span class="note-formula">tt</span>)</td>
              <td>All Tall (<span class="note-formula">Tt</span>)</td>
              <td><strong>Phenotypic:</strong> <span class="note-formula">3 : 1</span> (3 Tall : 1 Dwarf)<br><strong>Genotypic:</strong> <span class="note-formula">1 : 2 : 1</span> (TT : Tt : tt)</td>
            </tr>
            <tr>
              <td><strong>Dihybrid (2 traits)</strong></td>
              <td>Round Yellow (<span class="note-formula">RRYY</span>) &times; Wrinkled Green (<span class="note-formula">rryy</span>)</td>
              <td>All Round Yellow (<span class="note-formula">RrYy</span>)</td>
              <td><strong>Phenotypic:</strong> <span class="note-formula">9 : 3 : 3 : 1</span><br>(9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Mendel's Laws &amp; Independent Assortment</span>
          <ul>
            <li><strong>Law of Dominance:</strong> In a heterozygote (<span class="note-formula">Tt</span>), the dominant allele (<span class="note-formula">T</span>) expresses itself while the recessive (<span class="note-formula">t</span>) remains masked.</li>
            <li><strong>Law of Segregation:</strong> Two alleles for a trait separate independently during gamete formation so each gamete receives only one factor.</li>
            <li><strong>Law of Independent Assortment:</strong> Dihybrid cross shows traits are inherited independently—producing new combinations (Round Green and Wrinkled Yellow)!</li>
          </ul>
        </div>

        <h2>3. Sex Determination in Human Beings</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Why the Father Determines the Sex of the Child</span>
          <ul>
            <li>Humans have <strong>23 pairs</strong> (46) of chromosomes: 22 pairs of autosomes + 1 pair of sex chromosomes.</li>
            <li><strong>Mother (Female):</strong> Homogametic <span class="note-formula">XX</span> &rarr; All ova carry only an <strong>X</strong> chromosome.</li>
            <li><strong>Father (Male):</strong> Heterogametic <span class="note-formula">XY</span> &rarr; 50% sperms carry <strong>X</strong>, 50% carry <strong>Y</strong>.</li>
            <li>If an <strong>X</strong>-sperm fertilises the ovum &rarr; <span class="note-formula">XX</span> (Girl). If a <strong>Y</strong>-sperm fertilises the ovum &rarr; <span class="note-formula">XY</span> (Boy). Probability is strictly 50% each!</li>
          </ul>
        </div>

        <h2>4. Worked Board Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Recessive Parent Deduction</span>
          <p><strong>Problem:</strong> A man with blood group A marries a woman with blood group O and their daughter has blood group O. Which trait is dominant, and what are the parent genotypes?</p>
          <p><strong>Solution:</strong> Since the daughter inherits one allele from each parent and has group O (<span class="note-formula">I<sup>O</sup>I<sup>O</sup></span>), the father must carry an <span class="note-formula">I<sup>O</sup></span> allele, making him heterozygous <span class="note-formula">I<sup>A</sup>I<sup>O</sup></span>, while the mother is <span class="note-formula">I<sup>O</sup>I<sup>O</sup></span>. This alone proves <span class="note-formula">I<sup>A</sup></span> is dominant over <span class="note-formula">I<sup>O</sup></span> (since father shows A despite carrying O).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Dihybrid Plant Count</span>
          <p><strong>Problem:</strong> In an F<sub>2</sub> dihybrid cross yielding 1600 pea plants, how many plants are expected to be Round Green?</p>
          <p><strong>Solution:</strong> Ratio of Round Green is <span class="note-formula">3 / 16</span>. Expected plants = <span class="note-formula">(3/16) &times; 1600 = 300 plants</span>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — How Genes Control Traits</span>
          <p><strong>Problem:</strong> Explain how a gene controls height in pea plants.</p>
          <p><strong>Solution:</strong> Cellular DNA is the information source for making proteins (enzymes). An efficient enzyme produces plenty of growth hormone, making the plant tall (<span class="note-formula">T</span>); a mutated gene makes a less efficient enzyme producing less hormone, making the plant dwarf (<span class="note-formula">t</span>).</p>
        </div>
      `,
      questions: [
        {
          text: "A Mendelian experiment consisted of breeding tall pea plants bearing violet flowers (TTWW) with short pea plants bearing white flowers (ttww). The progeny all bore violet flowers, but almost half were short. What was the genetic makeup of the tall parent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "TTWW" },
            { id: "b", text: "TTww" },
            { id: "c", text: "TtWW" },
            { id: "d", text: "TtWw" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "All progeny had violet flowers => parent is homozygous WW. Half progeny were short (tt) => tall parent must carry 't', so TtWW.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "What is the F2 phenotypic ratio of Mendel's dihybrid cross?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 : 1" },
            { id: "b", text: "1 : 2 : 1" },
            { id: "c", text: "9 : 3 : 3 : 1" },
            { id: "d", text: "9 : 7" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Mendel's dihybrid cross produces 9:3:3:1 phenotypic ratio in F2 due to independent assortment.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe human sex determination?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "All children inherit an X chromosome from their mother." },
            { id: "b", text: "A child inheriting a Y chromosome from the father develops into a boy." },
            { id: "c", text: "Females have a perfect pair of sex chromosomes (XX)." },
            { id: "d", text: "Temperature determines the sex of human embryos." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Humans have genetic sex determination (XX female, XY male). Environmental temperature determines sex in certain reptiles like turtles/crocodiles, not humans.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In Mendel's monohybrid F2 generation, 50% of the plants are genetically heterozygous (Tt).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "F2 genotypic ratio is 1 TT : 2 Tt : 1 tt, so 2/4 = 50% are heterozygous Tt.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If a pure tall pea plant (TT) is crossed with a pure short pea plant (tt), what percentage of F2 plants obtained by selfing the F1 generation will be pure short (tt)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "25%" },
            { id: "b", text: "50%" },
            { id: "c", text: "75%" },
            { id: "d", text: "100%" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Selfing F1 (Tt × Tt) produces F2 genotypes TT : Tt : tt in the ratio 1 : 2 : 1, so pure short (tt) accounts for 1/4 = 25%.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Assertion (A): In human beings, the biological sex of a newborn child is determined by the chromosome inherited from the father.\nReason (R): All ova produced by the mother carry an X chromosome, whereas a father's sperm carries either an X or a Y chromosome with equal probability.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An X-bearing sperm produces a girl (XX) and a Y-bearing sperm produces a boy (XY), so sex is determined genetically by the father's gamete.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Mendel's dihybrid cross between round-yellow (RRYY) and wrinkled-green (rryy) pea seeds, if 1600 seeds are collected in the F2 generation, how many seeds are expected to show the new recombinant combinations (round-green and wrinkled-yellow together)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "100" },
            { id: "b", text: "300" },
            { id: "c", text: "600" },
            { id: "d", text: "900" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In the 9 : 3 : 3 : 1 F2 phenotypic ratio, recombinant phenotypes (3 round-green + 3 wrinkled-yellow) make up 6/16 of total progeny. (6/16) × 1600 = 600 seeds.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: In Mendel's experiments, a trait that expresses itself even when paired with a different contrasting allele (such as T in Tt) is called a recessive trait.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. A single copy is enough for a DOMINANT trait to express itself; a recessive trait expresses phenotypically only when both alleles are recessive (tt).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe genes, chromosomes, and Mendelian inheritance?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A section of DNA providing information for synthesising a specific protein is called a gene" },
            { id: "b", text: "In a dihybrid cross, traits such as seed shape and seed colour are inherited independently" },
            { id: "c", text: "Normal human somatic cells contain 23 pairs (46) of chromosomes" },
            { id: "d", text: "Recessive alleles always mask dominant alleles in heterozygous individuals" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Genes are functional DNA segments, traits assort independently in dihybrid crosses, and humans have 23 chromosome pairs; dominant alleles mask recessive ones in heterozygotes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Light — Reflection and Refraction",
      description:
        "Spherical mirrors and lenses, New Cartesian Sign Convention, mirror and lens formulas, magnification, Snell's law, refractive index, and power of a lens.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; New Cartesian Sign Convention</h2>
        <p>Light travels in straight lines and obeys the laws of reflection (<span class="note-formula">&ang;i = &ang;r</span>) and refraction (Snell's Law). Mastering the <strong>New Cartesian Sign Convention</strong> eliminates 90% of board numerical errors:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">New Cartesian Sign Convention Rules</span>
          <ul>
            <li>Object is always placed to the <strong>left</strong> of the mirror/lens &rArr; <span class="note-formula">u</span> is <strong>always negative</strong>!</li>
            <li>Distances measured along the direction of incident light (+x) are <strong>positive</strong>; opposite (-x) are <strong>negative</strong>.</li>
            <li>Heights above principal axis (+y) are <strong>positive</strong>; below (-y) are <strong>negative</strong>.</li>
            <li><strong>Concave Mirror / Concave Lens:</strong> Focal length <span class="note-formula">f</span> is <strong>Negative (-)</strong>.</li>
            <li><strong>Convex Mirror / Convex Lens:</strong> Focal length <span class="note-formula">f</span> is <strong>Positive (+)</strong>.</li>
          </ul>
        </div>

        <h2>2. Mirror vs. Lens Formulas &amp; Refraction Table</h2>
        <table>
          <thead>
            <tr>
              <th>Quantity</th>
              <th>Spherical Mirror</th>
              <th>Spherical Lens</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Formula</strong></td>
              <td><span class="note-formula">1/f = 1/v + 1/u</span> (<span class="note-formula">f = R/2</span>)</td>
              <td><span class="note-formula">1/f = 1/v - 1/u</span></td>
            </tr>
            <tr>
              <td><strong>Magnification (<span class="note-formula">m</span>)</strong></td>
              <td><span class="note-formula">m = h'/h = -v/u</span></td>
              <td><span class="note-formula">m = h'/h = +v/u</span></td>
            </tr>
            <tr>
              <td><strong>Nature from sign of <span class="note-formula">m</span></strong></td>
              <td colspan="2"><span class="note-formula">m &lt; 0</span> &rarr; <strong>Real &amp; Inverted</strong>; &nbsp; <span class="note-formula">m &gt; 0</span> &rarr; <strong>Virtual &amp; Erect</strong></td>
            </tr>
            <tr>
              <td><strong>Snell's Law &amp; Refractive Index</strong></td>
              <td colspan="2"><span class="note-formula">sin i / sin r = n<sub>21</sub> = v<sub>1</sub> / v<sub>2</sub> = n<sub>2</sub> / n<sub>1</sub></span>; &nbsp; Absolute <span class="note-formula">n = c / v</span> (<span class="note-formula">c = 3 &times; 10<sup>8</sup> m/s</span>)</td>
            </tr>
            <tr>
              <td><strong>Power of Lens (<span class="note-formula">P</span>)</strong></td>
              <td>&mdash;</td>
              <td><span class="note-formula">P = 1 / f(in m) = 100 / f(in cm)</span> Dioptre (D); <span class="note-formula">P<sub>net</sub> = P<sub>1</sub> + P<sub>2</sub></span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Convex Rear-View Mirror</span>
          <p><strong>Problem:</strong> A convex mirror used for rear-view on an automobile has radius of curvature <span class="note-formula">3.00 m</span>. If a bus is located at <span class="note-formula">5.00 m</span> from this mirror, find the position, nature, and size of the image.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><span class="note-formula">R = +3.00 m &rArr; f = +1.50 m</span>; <span class="note-formula">u = -5.00 m</span>.</li>
            <li><span class="note-formula">1/v = 1/f - 1/u = 1/1.5 - 1/(-5) = 2/3 + 1/5 = 13/15 &rArr; v = +15/13 &approx; +1.15 m</span> (behind mirror).</li>
            <li><span class="note-formula">m = -v/u = -(1.15)/(-5.00) = +0.23</span>.</li>
            <li>Image is <strong>virtual, erect, and diminished</strong> (factor 0.23).</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Concave Lens Image &amp; Power</span>
          <p><strong>Problem:</strong> A concave lens has focal length <span class="note-formula">15 cm</span>. At what distance should the object be placed so it forms an image at <span class="note-formula">10 cm</span> from the lens? Also find its power.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Concave lens always forms a virtual image on the same side: <span class="note-formula">f = -15 cm</span>, <span class="note-formula">v = -10 cm</span>.</li>
            <li><span class="note-formula">1/u = 1/v - 1/f = -1/10 - (-1/15) = -1/10 + 1/15 = -1/30 &rArr; u = -30 cm</span>.</li>
            <li>Power <span class="note-formula">P = 100 / (-15) = -6.67 D</span>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Refractive Index &amp; Speed of Light</span>
          <p><strong>Problem:</strong> Light enters from air into glass having refractive index <span class="note-formula">1.50</span>. What is the speed of light in the glass? (<span class="note-formula">c = 3 &times; 10<sup>8</sup> m/s</span>)</p>
          <p><strong>Solution:</strong> <span class="note-formula">v = c / n = (3 &times; 10<sup>8</sup>) / 1.50 = 2 &times; 10<sup>8</sup> m/s</span>.</p>
        </div>

        <h2>4. Common Mistakes</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Centimetres vs. Metres in Power Formula!</span>
          <p>1 Dioptre is <span class="note-formula">1 m<sup>-1</sup></span>. Never plug <span class="note-formula">f</span> in centimetres into <span class="note-formula">P = 1/f</span>—convert <span class="note-formula">f</span> to metres first (or use <span class="note-formula">100/f<sub>cm</sub></span>).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Light — Image Formation Position Table (Mirrors & Lenses)",
          description: "Quick revision table of all 6 concave mirror / convex lens object positions and image properties.",
          htmlContent: `
            <h2>Image Formation Quick Matrix (Concave Mirror / Convex Lens)</h2>
            <ul>
              <li><strong>At &infin;:</strong> Real, inverted, point-sized at <span class="note-formula">F</span> (or <span class="note-formula">F<sub>2</sub></span>).</li>
              <li><strong>Beyond C / 2F<sub>1</sub>:</strong> Real, inverted, diminished between F and C.</li>
              <li><strong>At C / 2F<sub>1</sub>:</strong> Real, inverted, <strong>same size</strong> (<span class="note-formula">m = -1</span>) at C / 2F<sub>2</sub>.</li>
              <li><strong>Between C &amp; F:</strong> Real, inverted, enlarged beyond C / 2F<sub>2</sub>.</li>
              <li><strong>At F:</strong> Real, inverted, highly enlarged at &infin;.</li>
              <li><strong>Between P/O and F:</strong> <strong>Virtual, erect, magnified</strong> (used in shaving mirrors &amp; magnifying glasses).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "No matter how far you stand from a mirror, your image appears always erect. The mirror is likely to be:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only plane" },
            { id: "b", text: "Only concave" },
            { id: "c", text: "Only convex" },
            { id: "d", text: "Either plane or convex" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Both plane mirrors (same size) and convex mirrors (diminished) always produce virtual and erect images for all object positions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where should an object be placed in front of a convex lens to get a real image of the same size as the object?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "At the principal focus of the lens" },
            { id: "b", text: "At twice the focal length (2F1)" },
            { id: "c", text: "At infinity" },
            { id: "d", text: "Between optical centre and focus" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "When the object is at 2F1, a convex lens forms a real, inverted image of the exact same size at 2F2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are true for a lens of power -2.5 D?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It is a concave (diverging) lens." },
            { id: "b", text: "Its focal length is -40 cm." },
            { id: "c", text: "Its focal length is -0.4 m." },
            { id: "d", text: "It is used to correct hypermetropia." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Negative power means concave lens with f = 1/(-2.5) = -0.4 m = -40 cm, used to correct myopia (not hypermetropia).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: When light travels obliquely from an optically rarer medium to a denser medium, it bends away from the normal.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Rarer to denser slows light down, so the refracted ray bends TOWARDS the normal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An object is placed at a distance of 30 cm in front of a concave mirror of focal length 15 cm. Where is the image formed, and what is its magnification?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "At -30 cm; m = -1 (real, inverted, same size)" },
            { id: "b", text: "At -15 cm; m = -0.5" },
            { id: "c", text: "At +30 cm; m = +1 (virtual, erect)" },
            { id: "d", text: "At infinity; m = infinite" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Since f = -15 cm, the radius of curvature R = 2f = -30 cm. Placing the object at u = -30 cm (centre of curvature C) yields a real, inverted, same-sized image at v = -30 cm with m = -v/u = -1.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: The absolute refractive index of diamond is 2.42, and the speed of light in vacuum is 3 × 10^8 m/s. Approximately what is the speed of light inside diamond?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7.26 × 10^8 m/s" },
            { id: "b", text: "2.42 × 10^8 m/s" },
            { id: "c", text: "1.24 × 10^8 m/s" },
            { id: "d", text: "0.81 × 10^8 m/s" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Using n = c / v => v = (3 × 10^8) / 2.42 ≈ 1.24 × 10^8 m/s.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student obtains a sharp inverted image of a candle flame on a screen placed 60 cm behind a convex lens when the candle is kept 30 cm in front of the lens. What are the focal length and power of the lens?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "f = +20 cm, P = +5.0 D" },
            { id: "b", text: "f = +60 cm, P = +1.67 D" },
            { id: "c", text: "f = -20 cm, P = -5.0 D" },
            { id: "d", text: "f = +45 cm, P = +2.22 D" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Here u = -30 cm and v = +60 cm. Lens formula: 1/f = 1/60 - 1/(-30) = (1 + 2)/60 = 3/60 = 1/20 => f = +20 cm = +0.2 m. Power P = 1/0.2 = +5.0 D.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: A convex mirror is preferred as a rear-view mirror in vehicles because it always produces an erect, diminished image and provides a wider field of view.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Because its reflecting surface curves outward, a convex mirror covers a much wider field of view than a plane mirror and always shows upright traffic behind the vehicle.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "According to the New Cartesian Sign Convention for spherical mirrors and lenses, which statements are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "All distances parallel to the principal axis are measured from the pole (mirror) or optical centre (lens)" },
            { id: "b", text: "Object distance u is negative when the object is placed to the left of the mirror or lens" },
            { id: "c", text: "Focal length of a convex lens is positive, whereas that of a concave lens is negative" },
            { id: "d", text: "Positive magnification (m > 0) indicates a real and inverted image" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements (a), (b), and (c) match the Cartesian Sign Convention; positive magnification (m > 0) indicates a VIRTUAL and ERECT image (real and inverted images have m < 0).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Human Eye and the Colourful World",
      description:
        "Structure of the human eye, power of accommodation, defects of vision (myopia, hypermetropia, presbyopia), prism refraction & dispersion, atmospheric refraction, and scattering of light.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Structure of the Human Eye</h2>
        <p>The human eye acts like a natural camera. Light enters through the transparent <strong>cornea</strong> (where most refraction occurs), passes through the <strong>pupil</strong> (whose size is controlled by the coloured <strong>iris</strong>), is fine-focused by the flexible <strong>crystalline lens</strong> onto the light-sensitive <strong>retina</strong> (rods for dim light, cones for colour), and signals travel via the <strong>optic nerve</strong>.</p>
        <p><strong>Power of Accommodation:</strong> Ability of the eye lens (via <em>ciliary muscles</em>) to adjust its focal length. For a normal young adult: <strong>Near point = 25 cm</strong>, <strong>Far point = Infinity</strong>.</p>

        <h2>2. Three Common Defects of Vision</h2>
        <table>
          <thead>
            <tr>
              <th>Defect</th>
              <th>What Goes Wrong</th>
              <th>Causes</th>
              <th>Correction</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Myopia (Near-sightedness)</strong></td>
              <td>Sees nearby clearly; distant objects blurry; image forms <strong>in front of</strong> retina</td>
              <td>Excessive curvature of eye lens OR elongation of eyeball</td>
              <td><strong>Concave lens</strong> of suitable negative power</td>
            </tr>
            <tr>
              <td><strong>Hypermetropia (Far-sightedness)</strong></td>
              <td>Sees distant clearly; nearby blurry (near point &gt; 25 cm); image forms <strong>behind</strong> retina</td>
              <td>Focal length of eye lens too long OR eyeball too small</td>
              <td><strong>Convex lens</strong> of suitable positive power</td>
            </tr>
            <tr>
              <td><strong>Presbyopia</strong></td>
              <td>Age-related loss of near accommodation</td>
              <td>Weakening ciliary muscles &amp; stiffening lens</td>
              <td><strong>Bifocal lens</strong> (upper concave, lower convex)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Prism Dispersion, Atmospheric Refraction &amp; Scattering</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Optical Phenomena in Nature</span>
          <ul>
            <li><strong>Dispersion by Glass Prism:</strong> White light splits into <strong>VIBGYOR</strong> because different colours travel at different speeds in glass—<strong>Violet bends the most</strong> (shortest wavelength), <strong>Red bends the least</strong> (longest wavelength). Newton used an inverted second prism to recombine them into white light.</li>
            <li><strong>Rainbow Formation:</strong> Caused by dispersion, refraction, and internal reflection of sunlight inside suspended water droplets (always opposite the Sun).</li>
            <li><strong>Atmospheric Refraction:</strong> Explains <strong>twinkling of stars</strong> (changing air density shifts apparent star position; planets don't twinkle because they are extended sources averaging fluctuations out) and <strong>2 minutes early sunrise + 2 minutes delayed sunset</strong> (4 min extra daylight!).</li>
            <li><strong>Scattering of Light (Tyndall Effect):</strong> Very fine particles scatter shorter blue wavelengths strongly, making the <strong>clear sky appear blue</strong> (astronauts see black sky due to no atmosphere). Danger signals are <strong>red</strong> because red scatters the least through fog/smoke.</li>
          </ul>
        </div>

        <h2>4. Worked Board Numericals &amp; Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Myopia Correction Power</span>
          <p><strong>Problem:</strong> The far point of a myopic person is 80 cm in front of the eye. What is the nature and power of the lens required to correct the defect?</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>The lens must take an object at infinity (<span class="note-formula">u = -&infin;</span>) and form a virtual image at the person's far point (<span class="note-formula">v = -80 cm = -0.8 m</span>).</li>
            <li><span class="note-formula">1/f = 1/(-0.8) - 1/(-&infin;) = -1/0.8 &rArr; f = -0.8 m</span>.</li>
            <li>Power <span class="note-formula">P = 1 / (-0.8) = -1.25 D</span> (<strong>Concave lens</strong>).</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Hypermetropia Correction Power</span>
          <p><strong>Problem:</strong> The near point of a hypermetropic eye is 1 m. What lens power is needed to read a book at 25 cm?</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">u = -25 cm = -0.25 m</span>, <span class="note-formula">v = -1 m</span>.</li>
            <li><span class="note-formula">1/f = 1/(-1) - 1/(-0.25) = -1 + 4 = +3 m<sup>-1</sup></span>.</li>
            <li>Power <span class="note-formula">P = +3.0 D</span> (<strong>Convex lens</strong>).</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Why Stars Twinkle But Planets Do Not</span>
          <p><strong>Solution:</strong> Stars are distant point-sized sources of light; continuous atmospheric refraction fluctuates the starlight entering our eye, causing brightness to flicker. Planets are much closer extended collections of numerous point sources; fluctuations from individual points average out to zero.</p>
        </div>
      `,
      questions: [
        {
          text: "The human eye forms the image of an object at its:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cornea" },
            { id: "b", text: "Iris" },
            { id: "c", text: "Pupil" },
            { id: "d", text: "Retina" },
          ],
          correctAnswers: ["d"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Light is focused onto the retina, which contains light-sensitive rod and cone cells.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A student sitting on the last bench can read the blackboard only with difficulty, though he reads his textbook comfortably. He is suffering from:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Myopia, corrected by concave lens" },
            { id: "b", text: "Myopia, corrected by convex lens" },
            { id: "c", text: "Hypermetropia, corrected by convex lens" },
            { id: "d", text: "Astigmatism, corrected by bifocal lens" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Difficulty seeing distant objects clearly is Myopia (near-sightedness), corrected by a diverging (concave) lens.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which atmospheric phenomena are caused primarily by atmospheric refraction?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Twinkling of stars" },
            { id: "b", text: "Advance sunrise by about 2 minutes" },
            { id: "c", text: "Delayed sunset by about 2 minutes" },
            { id: "d", text: "Blue colour of the clear daytime sky" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Twinkling of stars and 2-minute early sunrise / delayed sunset result from atmospheric refraction; blue sky is caused by scattering of light.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Red light bends the most when white light passes through a glass prism.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Red light has the longest visible wavelength and travels fastest in glass, so it bends the LEAST; violet bends the MOST.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A person needs a lens of power +2.0 D to correct his near vision (hypermetropia). What is the focal length and nature of the corrective lens?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "+50 cm, convex lens" },
            { id: "b", text: "-50 cm, concave lens" },
            { id: "c", text: "+200 cm, convex lens" },
            { id: "d", text: "-20 cm, concave lens" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "f = 1/P = 1/(+2.0 D) = +0.5 m = +50 cm. A positive focal length denotes a converging (convex) lens.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): To an astronaut in outer space, the sky appears dark rather than blue.\nReason (R): There is no atmosphere in outer space to scatter sunlight towards the astronaut's eyes.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Without atmospheric molecules and fine particles, no Rayleigh scattering of blue wavelengths occurs, so the sky appears dark.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is the Sun visible to an observer on Earth about 2 minutes before actual sunrise and about 2 minutes after actual sunset?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Due to total internal reflection inside raindrops" },
            { id: "b", text: "Due to atmospheric refraction bending sunlight towards the normal as air density increases near Earth" },
            { id: "c", text: "Due to dispersion of red light by ozone" },
            { id: "d", text: "Due to presbyopia of the human eye" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "As sunlight enters progressively denser atmospheric layers, atmospheric refraction bends the rays downward, making the Sun's apparent position appear slightly higher above the horizon.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: The ability of the human eye lens to adjust its focal length with the help of ciliary muscles is called the power of accommodation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Ciliary muscles relax to make the lens thin (distant vision) and contract to make it thick (near vision down to about 25 cm).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe the Tyndall effect and scattering of light?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Very fine atmospheric particles scatter shorter-wavelength blue light much more strongly than red light" },
            { id: "b", text: "Danger signals are red because red light has the longest visible wavelength and scatters the least in fog or smoke" },
            { id: "c", text: "Colloidal particles in a smoke-filled room or misty forest canopy scatter light, making the beam path visible" },
            { id: "d", text: "Blue light has a longer wavelength than red light" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Red light has roughly 1.8 times the wavelength of blue light, so blue light scatters far more strongly than red light; statements (a), (b), and (c) are all true.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Electricity",
      description:
        "Electric current and potential difference, Ohm's law, resistance and resistivity, series and parallel resistor combinations, Joule's law of heating, electric power, and commercial energy (kWh).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Fundamental Quantities</h2>
        <p>Electricity powers modern technology. Mastering definitions, SI units, circuit derivations, and multi-resistor numericals guarantees full marks in Physics boards.</p>

        <h2>2. Complete Electrical Formula Table</h2>
        <table>
          <thead>
            <tr>
              <th>Quantity / Law</th>
              <th>Formula</th>
              <th>SI Unit &amp; Key Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Charge (<span class="note-formula">Q</span>) &amp; Current (<span class="note-formula">I</span>)</strong></td>
              <td><span class="note-formula">Q = ne</span>; &nbsp; <span class="note-formula">I = Q/t</span></td>
              <td>Coulomb (C), Ampere (A); <span class="note-formula">e = 1.6 &times; 10<sup>-19</sup> C</span> (<span class="note-formula">6.25 &times; 10<sup>18</sup></span> e<sup>-</sup> in 1 C)</td>
            </tr>
            <tr>
              <td><strong>Potential Difference (<span class="note-formula">V</span>)</strong></td>
              <td><span class="note-formula">V = W / Q</span></td>
              <td>Volt (V) = 1 Joule / 1 Coulomb; measured by parallel Voltmeter</td>
            </tr>
            <tr>
              <td><strong>Ohm's Law</strong></td>
              <td><span class="note-formula">V = I R</span> (at constant temp.)</td>
              <td>Resistance <span class="note-formula">R</span> in Ohm (<span class="note-formula">&Omega;</span>); <span class="note-formula">V-I</span> graph slope = <span class="note-formula">R</span></td>
            </tr>
            <tr>
              <td><strong>Resistivity (<span class="note-formula">&rho;</span>)</strong></td>
              <td><span class="note-formula">R = &rho; (l / A)</span></td>
              <td><span class="note-formula">&rho;</span> in <span class="note-formula">&Omega;&middot;m</span> (depends ONLY on material &amp; temp., NOT length/area!)</td>
            </tr>
            <tr>
              <td><strong>Series Resistors</strong></td>
              <td><span class="note-formula">R<sub>s</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub></span></td>
              <td>Same <span class="note-formula">I</span> in all; <span class="note-formula">V = V<sub>1</sub> + V<sub>2</sub> + V<sub>3</sub></span></td>
            </tr>
            <tr>
              <td><strong>Parallel Resistors</strong></td>
              <td><span class="note-formula">1/R<sub>p</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub></span></td>
              <td>Same <span class="note-formula">V</span> across all; <span class="note-formula">I = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub></span>; <span class="note-formula">R<sub>p</sub> &lt; smallest R</span></td>
            </tr>
            <tr>
              <td><strong>Joule's Heating &amp; Power</strong></td>
              <td><span class="note-formula">H = I<sup>2</sup>Rt = VIt = (V<sup>2</sup>/R)t</span><br><span class="note-formula">P = VI = I<sup>2</sup>R = V<sup>2</sup>/R</span></td>
              <td>Heat in Joules (J); Power in Watt (W);<br><strong>1 kWh = <span class="note-formula">3.6 &times; 10<sup>6</sup> J</span></strong> (1 commercial unit)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Board Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Stretching a Wire (Volume Constant!)</span>
          <p><strong>Problem:</strong> A wire of resistance <span class="note-formula">10 &Omega;</span> is stretched to double its length without changing volume. Find its new resistance.</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>Volume <span class="note-formula">A' l' = A l</span>. Since <span class="note-formula">l' = 2l</span>, the cross-sectional area becomes <span class="note-formula">A' = A/2</span>.</li>
            <li><span class="note-formula">R' = &rho;(2l)/(A/2) = 4 &rho;(l/A) = 4R = 4 &times; 10 = 40 &Omega;</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Heating Element &amp; Bulb Power Rating</span>
          <p><strong>Problem:</strong> An electric bulb is rated <span class="note-formula">220 V, 100 W</span>. When operated on <span class="note-formula">110 V</span>, what power will it consume?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li>First find constant filament resistance: <span class="note-formula">R = V<sup>2</sup> / P = 220<sup>2</sup> / 100 = 484 &Omega;</span>.</li>
            <li>At <span class="note-formula">110 V</span>: <span class="note-formula">P' = V'<sup>2</sup> / R = 110<sup>2</sup> / 484 = 12100 / 484 = 25 W</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Monthly Electricity Bill</span>
          <p><strong>Problem:</strong> An electric refrigerator rated <span class="note-formula">400 W</span> operates 8 hours/day. What is the cost of energy to operate it for 30 days at &#8377;3.00 per kWh?</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Total Energy = <span class="note-formula">400 W &times; 8 h/day &times; 30 days = 96,000 Wh = 96 kWh</span>.</li>
            <li>Cost = <span class="note-formula">96 &times; &#8377;3.00 = &#8377;288.00</span>.</li>
          </ul>
        </div>

        <h2>4. Practical Applications &amp; Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Why Alloys (Nichrome) &amp; Tungsten Are Chosen</span>
          <ul>
            <li><strong>Heating coils (Nichrome):</strong> High resistivity and does not oxidise (burn) easily at high temperatures.</li>
            <li><strong>Bulb filaments (Tungsten):</strong> Very high melting point (<span class="note-formula">3380&deg;C</span>), enclosed in inert <span class="note-formula">N<sub>2</sub>/Ar</span> gas.</li>
            <li><strong>Domestic Circuits:</strong> Always wired in <strong>parallel</strong> (each appliance gets full 220 V, operates independently, and total resistance stays low).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Electricity — Circuit Symbols & Formula Sheet",
          description: "Quick board exam revision sheet for Ohm's law, series/parallel derivations, and kWh conversions.",
          htmlContent: `
            <h2>Electricity Rapid Formula Sheet</h2>
            <ul>
              <li><span class="note-formula">Q = I &times; t = n &times; e</span></li>
              <li><span class="note-formula">V = I &times; R</span>; <span class="note-formula">R = &rho; l / A</span></li>
              <li>For <span class="note-formula">n</span> equal resistors <span class="note-formula">R</span> in parallel: <span class="note-formula">R<sub>p</sub> = R / n</span>; in series: <span class="note-formula">R<sub>s</sub> = nR</span>; ratio <span class="note-formula">R<sub>s</sub>/R<sub>p</sub> = n<sup>2</sup></span>.</li>
              <li><span class="note-formula">1 kWh = 1000 W &times; 3600 s = 3.6 &times; 10<sup>6</sup> J</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A piece of wire of resistance R is cut into five equal parts. These parts are then connected in parallel. If the equivalent resistance is R', what is the ratio R / R'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1/25" },
            { id: "b", text: "1/5" },
            { id: "c", text: "5" },
            { id: "d", text: "25" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Each part has resistance R/5. Five parts of R/5 in parallel give R' = (R/5)/5 = R/25, hence R / R' = 25.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following does NOT represent electrical power in a circuit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "I^2 R" },
            { id: "b", text: "I R^2" },
            { id: "c", text: "V I" },
            { id: "d", text: "V^2 / R" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Power formulas are P = VI = I^2 R = V^2/R. I R^2 is dimensionally incorrect.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are household appliances connected in parallel rather than in series?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Each appliance receives the full rated voltage (220 V)." },
            { id: "b", text: "Each appliance can be switched ON or OFF independently." },
            { id: "c", text: "Failure of one appliance does not break the circuit for others." },
            { id: "d", text: "Total circuit resistance increases in parallel." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "In parallel, voltage is uniform (220 V), appliances work independently, and total resistance DECREASES (not increases).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Electrical resistivity of a copper wire doubles if its length is doubled at constant temperature.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Resistance doubles, but RESISTIVITY (rho) is a characteristic property of the material that depends only on nature and temperature.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An electric heater of resistance 8 Ω draws 15 A from the service mains for 2 hours. At what rate is heat developed in the heater?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "120 W" },
            { id: "b", text: "900 W" },
            { id: "c", text: "1800 W (1800 J/s)" },
            { id: "d", text: "3600 W" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rate of heat developed equals electrical power P = I^2 R = 15^2 × 8 = 225 × 8 = 1800 J/s (1800 W).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: A cylindrical copper wire of resistance R has length L and diameter d. A second wire of the same copper material has length 2L and diameter 2d. How does the new resistance R_new compare with R?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "R_new = R / 2" },
            { id: "b", text: "R_new = R" },
            { id: "c", text: "R_new = 2R" },
            { id: "d", text: "R_new = 4R" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "R = ρL / (π(d/2)^2). Doubling diameter doubles radius, making cross-sectional area A' = 4A, while length becomes 2L. Thus R_new = ρ(2L)/(4A) = (1/2)(ρL/A) = R/2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Three resistors of 2 Ω, 3 Ω, and 6 Ω are given. How should they be connected to obtain an equivalent resistance of exactly 4 Ω?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "All three in series" },
            { id: "b", text: "All three in parallel" },
            { id: "c", text: "3 Ω and 6 Ω in parallel, then in series with 2 Ω" },
            { id: "d", text: "2 Ω and 3 Ω in parallel, then in series with 6 Ω" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "3 Ω and 6 Ω in parallel give R_p = (3 × 6)/(3 + 6) = 18/9 = 2 Ω. Connecting this 2 Ω combination in series with the remaining 2 Ω resistor gives 2 + 2 = 4 Ω.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: An ammeter has very low resistance and is connected in series, whereas a voltmeter has very high resistance and is connected in parallel across the component.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Low series resistance ensures the ammeter does not alter circuit current, and high parallel resistance ensures the voltmeter draws negligible current.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An electric refrigerator rated 400 W operates 8 hours/day for 30 days at an electricity tariff of Rs. 3.00 per kWh. Which statements are correct?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Daily electrical energy consumed is 3.2 kWh (3.2 units)" },
            { id: "b", text: "Total energy consumed in 30 days is 96 kWh" },
            { id: "c", text: "Total cost of electricity for 30 days is Rs. 288" },
            { id: "d", text: "1 kWh equals 3.6 × 10^3 J" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Daily energy = 0.4 kW × 8 h = 3.2 kWh; in 30 days = 3.2 × 30 = 96 kWh; cost = 96 × 3 = Rs. 288. Note that 1 kWh = 3.6 × 10^6 J (not 10^3 J).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Magnetic Effects of Electric Current",
      description:
        "Magnetic field lines, Right-Hand Thumb Rule, solenoid, force on a current-carrying conductor, Fleming's Left-Hand Rule, and domestic electric circuits (live, neutral, earth, fuse, overloading).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Magnetic Field Properties</h2>
        <p>Hans Christian Oersted discovered that a current-carrying wire produces a magnetic field around it. Magnetic field lines emerge from the <strong>North pole</strong> and merge into the <strong>South pole</strong> outside a magnet (inside, they run South to North, forming <strong>closed curves</strong>).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rules &amp; Solenoid Properties</span>
          <ul>
            <li><strong>Never Intersect:</strong> Two magnetic field lines never cross; otherwise the compass needle would point in two directions at once!</li>
            <li><strong>Maxwell's Right-Hand Thumb Rule:</strong> Hold a straight wire in your right hand with thumb along current &rarr; curled fingers give direction of magnetic field.</li>
            <li><strong>Solenoid:</strong> A long coil of many circular turns. Inside a current-carrying solenoid, field lines are <strong>parallel and straight</strong> (uniform magnetic field). Inserting a <strong>soft iron core</strong> creates a strong temporary <strong>electromagnet</strong>.</li>
          </ul>
        </div>

        <h2>2. Force on Current &amp; Fleming's Left-Hand Rule</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Fleming's Left-Hand Rule</span>
          <p>Stretch the <strong>thumb, forefinger, and middle finger</strong> of your <strong>left hand</strong> mutually perpendicular:</p>
          <ul>
            <li><strong>Forefinger:</strong> Magnetic <strong>F</strong>ield (North to South)</li>
            <li><strong>Middle finger:</strong> <strong>C</strong>urrent (or opposite to electron motion!)</li>
            <li><strong>Thumb:</strong> Force / <strong>M</strong>otion of the conductor</li>
          </ul>
          <p>Maximum force occurs when current is perpendicular (<span class="note-formula">90&deg;</span>) to the magnetic field; zero force when parallel (<span class="note-formula">0&deg;</span> or <span class="note-formula">180&deg;</span>).</p>
        </div>

        <h2>3. Domestic Electric Circuits &amp; Safety</h2>
        <table>
          <thead>
            <tr>
              <th>Wire / Device</th>
              <th>Colour &amp; Potential</th>
              <th>Function &amp; Safety Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Live Wire (Phase)</strong></td>
              <td>Red insulation (<span class="note-formula">220 V, 50 Hz AC</span> in India)</td>
              <td>Brings high potential supply; switches &amp; fuses are always placed in the live wire</td>
            </tr>
            <tr>
              <td><strong>Neutral Wire</strong></td>
              <td>Black insulation (<span class="note-formula">0 V</span>)</td>
              <td>Completes the return path</td>
            </tr>
            <tr>
              <td><strong>Earth Wire</strong></td>
              <td>Green insulation</td>
              <td>Connected to metallic appliance body &amp; buried metal plate; gives low-resistance leakage path to prevent electric shock</td>
            </tr>
            <tr>
              <td><strong>Electric Fuse</strong></td>
              <td>Low melting-point alloy wire (in series)</td>
              <td>Melts by Joule heating (<span class="note-formula">I<sup>2</sup>Rt</span>) during <strong>short-circuiting</strong> (live touches neutral) or <strong>overloading</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Electron Entering a Magnetic Field</span>
          <p><strong>Problem:</strong> An electron enters a magnetic field at right angles to it (field into the page, electron moving right). What is the direction of force on the electron?</p>
          <p><strong>Solution:</strong> Conventional current flows <em>opposite</em> to negatively charged electrons—i.e., to the <strong>left</strong>. By Fleming's Left-Hand Rule (Forefinger into page, Middle finger left), the Thumb points <strong>downwards</strong> (towards bottom of page).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Fuse Rating Calculation</span>
          <p><strong>Problem:</strong> An electric oven of <span class="note-formula">2 kW</span> power rating is operated in a domestic circuit (<span class="note-formula">220 V</span>) that has a current rating of <span class="note-formula">5 A</span>. What result do you expect?</p>
          <p><strong>Solution:</strong> Current drawn <span class="note-formula">I = P / V = 2000 / 220 &approx; 9.09 A</span>. Since <span class="note-formula">9.09 A &gt; 5 A</span>, the circuit will <strong>overload</strong> and the 5 A fuse will melt and break the circuit.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — AC vs. DC</span>
          <p><strong>Solution:</strong> Direct Current (DC, from cells/batteries) flows in one direction with constant polarity. Alternating Current (AC, from power stations) reverses direction periodically (100 times per second in India since <span class="note-formula">f = 50 Hz</span>) and can be transmitted over long distances with minimal energy loss.</p>
        </div>
      `,
      questions: [
        {
          text: "The magnetic field inside a long straight solenoid carrying current:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Is zero" },
            { id: "b", text: "Decreases as we move towards its end" },
            { id: "c", text: "Increases as we move towards its end" },
            { id: "d", text: "Is uniform (the same) at all points inside" },
          ],
          correctAnswers: ["d"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "Inside a long current-carrying solenoid, the magnetic field lines are parallel straight lines, indicating a uniform magnetic field.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which device works as a safety measure based on Joule's law of heating to protect circuits during short-circuiting?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Earth wire" },
            { id: "b", text: "Electric fuse" },
            { id: "c", text: "Galvanometer" },
            { id: "d", text: "Solenoid" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "An electric fuse wire has a low melting point and melts when excessive current flows during a short circuit or overload.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which factors increase the strength of the magnetic field inside a current-carrying solenoid?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Increasing the current flowing through the coil" },
            { id: "b", text: "Increasing the number of turns per unit length" },
            { id: "c", text: "Inserting a soft iron core inside the solenoid" },
            { id: "d", text: "Connecting the coil in parallel with an open switch" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Magnetic field strength increases with current, number of turns per unit length, and insertion of a ferromagnetic soft iron core.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In India, domestic AC mains supply has a frequency of 50 Hz, meaning the current changes direction 100 times every second.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 2,
          negativeMarks: 0,
          explanation: "Each AC cycle (50 cycles/s) involves two direction reversals, so 50 × 2 = 100 reversals per second.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Suppose you sit with your back to a wall and an electron beam moving horizontally from the back wall towards the front wall is deflected by a strong magnetic field to your right side. What is the direction of the magnetic field?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Vertically upwards" },
            { id: "b", text: "Vertically downwards" },
            { id: "c", text: "Towards your left" },
            { id: "d", text: "Towards the front wall" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Negatively charged electrons move back-to-front, so conventional current flows front-to-back (towards you). Force is to your right. Applying Fleming's Left-Hand Rule (middle finger towards you, thumb to your right), the forefinger points vertically downwards.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): Two magnetic field lines never intersect each other.\nReason (R): If two magnetic field lines intersected, a magnetic compass placed at the intersection point would have to point in two different directions simultaneously, which is impossible.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "At any point in space, the magnetic field has a single unique direction; hence field lines cannot cross.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An electric oven of 2 kW power rating is operated in a domestic circuit (220 V) that has a current rating of 5 A. What outcome should you expect?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The oven operates safely drawing 4.5 A" },
            { id: "b", text: "The oven draws ~9.09 A, overloading the 5 A circuit and blowing the fuse" },
            { id: "c", text: "The voltage automatically doubles to 440 V" },
            { id: "d", text: "Zero current flows through the live wire" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Current drawn I = P / V = 2000 W / 220 V ≈ 9.09 A, which exceeds the 5 A rating of the domestic line, causing overloading and melting the safety fuse.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Indian domestic wiring, the green-insulated earth wire is connected to a metallic plate buried deep in the earth to prevent severe electric shock if a metallic appliance body leaks current.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Earthing provides a low-resistance conducting path to the ground, keeping the appliance's metallic casing at earth potential and safely tripping the fuse/MCB during a fault.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately compare Direct Current (DC) and Alternating Current (AC)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "AC periodically reverses its direction, whereas DC flows in a single direction" },
            { id: "b", text: "AC can be transmitted over long distances with much less energy loss than DC" },
            { id: "c", text: "A dry cell or car battery supplies DC, whereas power grids supply AC to homes" },
            { id: "d", text: "Indian domestic AC mains supply operates at 110 V and 60 Hz" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements (a), (b), and (c) are true; in India, domestic AC mains supply is 220 V at 50 Hz (not 110 V / 60 Hz).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Our Environment",
      description:
        "Ecosystem components, food chains and webs, Lindeman's 10% energy law, biological magnification, ozone layer depletion, and biodegradable vs. non-biodegradable waste management.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Ecosystem Components</h2>
        <p>An <strong>ecosystem</strong> consists of interacting <strong>biotic</strong> (producers, consumers, decomposers) and <strong>abiotic</strong> (temperature, rain, soil, sunlight) factors. Gardens and crop fields are <em>artificial ecosystems</em>; forests, ponds, and lakes are <em>natural ecosystems</em> (aquariums need regular cleaning because they lack natural decomposers).</p>

        <h2>2. Food Chains, 10% Energy Law &amp; Biomagnification</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Unidirectional Energy Flow &amp; 10% Law</span>
          <ul>
            <li>Green plants (autotrophs) capture only about <strong>1%</strong> of the solar energy falling on their leaves.</li>
            <li><strong>10% Law:</strong> On average, only <strong>10%</strong> of the energy at one trophic level is transferred to the next trophic level (the rest is lost as heat, respiration, digestion, and growth).</li>
            <li>Because so little energy remains after 3&ndash;4 steps, food chains rarely exceed <strong>4 trophic levels</strong>!</li>
            <li>Energy flow is strictly <strong>unidirectional</strong> (never flows backward from carnivores to herbivores or plants to Sun).</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Biological Magnification</span>
          <p>Non-biodegradable toxic chemicals (such as pesticides like DDT) enter water/soil, get absorbed by plants, and accumulate progressively in higher concentrations at each successive trophic level. Consequently, <strong>humans</strong> (top consumers) accumulate the highest concentration of toxic chemicals!</p>
        </div>

        <h2>3. Ozone Layer Depletion &amp; Waste Management</h2>
        <table>
          <thead>
            <tr>
              <th>Environmental Issue</th>
              <th>Mechanism / Chemical Reaction</th>
              <th>Solution / Control</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Ozone (<span class="note-formula">O<sub>3</sub></span>) Formation &amp; Role</strong></td>
              <td>UV splits <span class="note-formula">O<sub>2</sub> &rarr; O + O</span>; then <span class="note-formula">O + O<sub>2</sub> &rarr; O<sub>3</sub></span> in stratosphere. Shields Earth from cancer-causing UV radiation.</td>
              <td><strong>1987 Montreal Protocol (UNEP):</strong> Froze production of <strong>CFCs</strong> (used in old refrigerators &amp; aerosols)</td>
            </tr>
            <tr>
              <td><strong>Biodegradable vs. Non-Biodegradable Waste</strong></td>
              <td>Enzymes are <em>specific</em>: decomposers break down organic waste (peels, paper) into manure, but cannot break down plastics.</td>
              <td>Segregation into green/blue bins, composting, 5 R's (Refuse, Reduce, Reuse, Repurpose, Recycle)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Board Numericals &amp; Q&amp;A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — 10% Law Calculation</span>
          <p><strong>Problem:</strong> In the food chain <span class="note-formula">Grass &rarr; Grasshopper &rarr; Frog &rarr; Snake &rarr; Peacock</span>, if <span class="note-formula">20,000 J</span> of energy is available to Grass, how much energy reaches the Snake?</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Grass (T<sub>1</sub>): <span class="note-formula">20,000 J</span></li>
            <li>Grasshopper (T<sub>2</sub>): <span class="note-formula">10% of 20,000 = 2,000 J</span></li>
            <li>Frog (T<sub>3</sub>): <span class="note-formula">10% of 2,000 = 200 J</span></li>
            <li>Snake (T<sub>4</sub>): <span class="note-formula">10% of 200 = 20 J</span>.</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Role of Decomposers</span>
          <p><strong>Problem:</strong> What would happen if all decomposers (bacteria and fungi) disappeared from an ecosystem?</p>
          <p><strong>Solution:</strong> (1) Dead bodies of plants and animals would pile up and pollute the environment; (2) Natural replenishment of soil nutrients (nitrogen, carbon, minerals) would stop, eventually collapsing plant growth and the entire food web.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Why Is Ozone Deadly at Ground Level Yet Essential Above?</span>
          <p><strong>Solution:</strong> Ozone (<span class="note-formula">O<sub>3</sub></span>) is a deadly poison if inhaled in the troposphere, but high in the stratosphere it absorbs harmful UV-B radiation that causes skin cancer and cataracts.</p>
        </div>
      `,
      questions: [
        {
          text: "In a food chain: Grass -> Deer -> Lion, if 100 J of energy is available at the producer (Grass) level, how much energy will be available to the Lion?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 J" },
            { id: "b", text: "1 J" },
            { id: "c", text: "0.1 J" },
            { id: "d", text: "1000 J" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "By the 10% law: Grass (100 J) -> Deer (10 J) -> Lion (1 J).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which synthetic chemical was primarily responsible for the sharp drop in stratospheric ozone during the 1980s?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Carbon dioxide (CO2)" },
            { id: "b", text: "Chlorofluorocarbons (CFCs)" },
            { id: "c", text: "Methane (CH4)" },
            { id: "d", text: "Nitrogen (N2)" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0.25,
          explanation: "CFCs used in refrigerants and fire extinguishers caused severe ozone depletion, leading to the 1987 UNEP Montreal Protocol.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are true regarding energy flow and biomagnification in an ecosystem?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Energy flow through trophic levels is unidirectional." },
            { id: "b", text: "Top carnivores experience the maximum biological magnification of pesticides." },
            { id: "c", text: "Green plants capture roughly 1% of incident sunlight energy." },
            { id: "d", text: "90% of energy is passed cleanly to the next trophic level." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Only 10% (not 90%) passes to the next trophic level; energy flow is unidirectional, plants capture ~1% of sunlight, and top consumers accumulate highest toxins.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Disposable paper cups are environmentally preferable over single-use plastic cups because paper is biodegradable.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "Paper is broken down naturally by microbial enzymes, whereas plastic persists in soil/water for centuries (though reusable kulhads/steel cups save trees too).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do natural food chains in terrestrial ecosystems rarely exceed three or four trophic levels?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Decomposers eat all tertiary consumers immediately" },
            { id: "b", text: "Only about 10% of energy passes to each next level, leaving negligible usable energy after level 4" },
            { id: "c", text: "Sunlight only reaches primary consumers" },
            { id: "d", text: "Top carnivores cannot digest proteins" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Under Lindeman's 10% law, roughly 90% of captured energy is lost to respiration and heat at every trophic step, so very little energy remains beyond 3 or 4 levels.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Top-level consumers such as eagles and human beings accumulate the highest concentrations of non-biodegradable pesticides like DDT.\nReason (R): Non-biodegradable chemicals cannot be broken down or excreted easily and become progressively concentrated at each higher trophic level via biological magnification.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both (A) and (R) are true, and (R) is the correct explanation of (A)." },
            { id: "b", text: "Both (A) and (R) are true, but (R) is not the correct explanation of (A)." },
            { id: "c", text: "(A) is true, but (R) is false." },
            { id: "d", text: "(A) is false, but (R) is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Pesticides enter soil/water, are absorbed by plants, and accumulate disproportionately in apex consumers at the top of food chains.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How is ozone (O3) formed from molecular oxygen (O2) in the upper stratosphere?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "High-energy UV radiation splits O2 into free oxygen atoms (O), which combine with O2 to form O3" },
            { id: "b", text: "Plant photosynthesis directly releases O3 gas into the stratosphere" },
            { id: "c", text: "Carbon dioxide freezes with water vapour at high altitude" },
            { id: "d", text: "Chlorofluorocarbons react with nitrogen to synthesise ozone" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "UV radiation splits O2 -> O + O, and each reactive oxygen atom combines with another O2 molecule (O + O2 -> O3) to maintain the protective ozone shield.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "True or False: Decomposers such as bacteria and fungi break down dead organic remains and help replenish nutrients back into the soil.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Decomposers act as nature's recyclers, converting complex dead organic matter into simple inorganic nutrients reusable by plants.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following items are biodegradable wastes that can be broken down by biological decomposers?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Vegetable and fruit peels" },
            { id: "b", text: "Cotton cloth and paper" },
            { id: "c", text: "Fallen dry leaves and wood shavings" },
            { id: "d", text: "Polythene bags and broken glass bottles" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Plant-derived organic materials (peels, cotton, paper, leaves, wood) are biodegradable, whereas synthetic plastics and glass resist enzymatic breakdown and persist in the environment.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
