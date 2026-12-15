import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS9_SCIENCE: SeedSubjectSpec = {
  name: "Science",
  description:
    "Exploration (NCERT 2026–27, NCF-SE) — Integrated secondary science spanning scientific inquiry, cell biology, tissues, kinematics, mixtures, Newtonian mechanics, work & energy, atomic structure, chemical bonding, sound waves, reproduction, biodiversity, and Earth systems.",
  books: [
    {
      title: "Class 9 Exploration — Complete Science Concepts, Laws & Formulas Handbook",
      author: "EduPulse Science Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Complete downloadable study companion covering cell & tissue comparisons, equations of motion, Newton's laws, work-energy derivations, atomic models, valency tables, sound wave numericals, reproduction, classification, and Earth biogeochemical cycles across all 13 chapters.",
      fileName: "class9-exploration-science-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Unit I: Scientific Inquiry, Cell Biology & Tissues (Ch. 1 - 3)",
          lines: [
            "1. Scientific Method: Observation -> Question -> Hypothesis -> Controlled Experiment -> Data Analysis -> Conclusion.",
            "   Variables: Independent (changed), Dependent (measured), Controlled (kept constant). SI Base Units: m, kg, s, A, K, mol, cd.",
            "2. Cell Theory (Schleiden, Schwann, Virchow): All living organisms are made of cells; new cells arise from pre-existing cells.",
            "   Prokaryotes lack membrane-bound nucleus (nucleoid, 70S ribosomes); Eukaryotes have true nucleus (80S ribosomes, organelles).",
            "   Plant vs Animal Cell: Cell wall (cellulose), plastids, large central vacuole in plants; centrioles/centrosomes in animals.",
            "3. Plant Tissues: Meristematic (apical, lateral, intercalary) vs Permanent (Simple: parenchyma, collenchyma, sclerenchyma; Complex: xylem, phloem).",
            "   Animal Tissues: Epithelial, Connective (blood, bone, cartilage, tendon, ligament), Muscular (striated, smooth, cardiac), Nervous (neuron).",
          ],
        },
        {
          heading: "Unit II: Motion, Mixtures, Forces & Work-Energy (Ch. 4 - 7)",
          lines: [
            "4. Kinematics (uniform acceleration a): v = u + at; s = ut + (1/2)at^2; v^2 - u^2 = 2as. Uniform circular speed v = 2*pi*r/T.",
            "5. Mixtures & Separation: Homogeneous (true solution, < 1 nm) vs Heterogeneous (colloid 1-1000 nm showing Tyndall effect; suspension > 1000 nm).",
            "   Separation: Filtration, evaporation, centrifugation, separating funnel, sublimation, simple/fractional distillation, chromatography.",
            "6. Newton's Laws: 1st (Inertia); 2nd (F = ma, p = mv, F = dp/dt, 1 N = 1 kg*m/s^2); 3rd (Action = -Reaction on different bodies).",
            "   Conservation of Momentum: m1*u1 + m2*u2 = m1*v1 + m2*v2 (when F_ext = 0).",
            "7. Work & Energy: W = F*s*cos(theta) (1 J = 1 N*m); KE = (1/2)mv^2; PE = mgh; Power P = W/t (1 W = 1 J/s; 1 kWh = 3.6 x 10^6 J).",
            "   Simple Machines: MA = Load/Effort, VR = d_E / d_L, Efficiency eta = (MA / VR) x 100%.",
          ],
        },
        {
          heading: "Unit III: Atomic Structure, Chemical Foundations & Sound (Ch. 8 - 10)",
          lines: [
            "8. Atom Structure: Proton (+1, 1 u), Neutron (0, 1 u), Electron (-1, ~1/1836 u). Atomic number Z = p; Mass number A = p + n.",
            "   Bohr Shells: Max electrons in shell n = 2n^2 (K=2, L=8, M=18, N=32); outermost shell holds max 8 (octet rule).",
            "   Isotopes: same Z, different A (e.g., C-12, C-14; Cl-35, Cl-37). Isobars: same A, different Z (Ar-40, Ca-40).",
            "9. Laws of Chemical Combination: Mass conservation & Constant proportions. Mole: 1 mol = 6.022 x 10^23 particles (N_A).",
            "   Formula writing via criss-cross valency; balanced equations conserve atoms of every element.",
            "10. Sound Waves: Longitudinal mechanical wave; v = f * lambda; Echo min distance in air (v=344 m/s, t=0.1 s) = 17.2 m; Audible range 20 Hz - 20 kHz.",
          ],
        },
        {
          heading: "Unit IV: Reproduction, Biodiversity & Earth Systems (Ch. 11 - 13)",
          lines: [
            "11. Reproduction: Asexual (binary/multiple fission, budding, fragmentation, spore formation, vegetative propagation) vs Sexual (gametes, meiosis, syngamy).",
            "12. Classification (Whittaker 5 Kingdoms): Monera, Protista, Fungi, Plantae (Thallophyta, Bryophyta, Pteridophyta, Gymnosperms, Angiosperms), Animalia.",
            "13. Earth as a System: Lithosphere, Hydrosphere, Atmosphere, Biosphere; 10% energy transfer law across trophic levels; Carbon, Nitrogen & Water cycles.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 9 Science — Unit Test I (Inquiry, Biology & Matter)",
      description:
        "Covers Scientific Method, Cell Structure, Tissues, Mixtures & Separation, Atomic Models, and Chemical Foundations.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Exploration: Entering the World of Secondary Science",
        "Cell: The Building Block of Life",
        "Tissues in Action",
        "Exploring Mixtures and their Separation",
        "Journey Inside the Atom",
        "Atomic Foundations of Matter",
      ],
    },
    {
      title: "Class 9 Science — Unit Test II (Physics, Waves, Life & Earth)",
      description:
        "Covers Kinematics, Forces & Laws of Motion, Work & Simple Machines, Sound Waves, Reproduction, Biodiversity, and Earth Systems.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Describing Motion Around Us",
        "How Forces Affect Motion",
        "Work, Energy, and Simple Machines",
        "Sound Waves: Characteristics and Applications",
        "Reproduction: How Life Continues",
        "Patterns in Life: Diversity and Classification",
        "Earth as a System: Energy, Matter, and Life",
      ],
    },
  ],
  chapters: [
    {
      title: "Exploration: Entering the World of Secondary Science",
      description:
        "Ch. 1 — Scientific inquiry, testable hypotheses, experimental variables, SI measurement standards, error analysis, and lab safety.",
      htmlContent: `
        <h2>1. Learning Objectives & Nature of Secondary Science</h2>
        <p>Welcome to <em>Exploration</em>! At the secondary stage, science moves beyond memorising isolated facts to asking <strong>testable questions</strong>, designing controlled investigations, and building mathematical models of nature. Whether observing a falling stone or testing enzyme action, every scientific claim must rest on reproducible evidence.</p>
        <ul>
          <li>Formulate a falsifiable <strong>hypothesis</strong> and design a fair controlled experiment.</li>
          <li>Distinguish between <strong>independent</strong>, <strong>dependent</strong>, and <strong>controlled variables</strong>.</li>
          <li>Apply the seven <strong>SI base units</strong>, metric prefixes, and precision rules (least count and parallax correction).</li>
          <li>Follow laboratory ethics, hazard symbol protocols, and systematic error reduction.</li>
        </ul>

        <h2>2. The Scientific Inquiry Cycle & Experimental Variables</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Framework — From Observation to Law</span>
          <ol>
            <li><strong>Observation & Question:</strong> Noticing a pattern (e.g., "Does the length of a pendulum affect its time period?").</li>
            <li><strong>Hypothesis:</strong> A testable, tentative prediction ("If string length increases, the time period increases").</li>
            <li><strong>Controlled Experiment:</strong> Change only <em>one</em> factor at a time while holding all others constant.</li>
            <li><strong>Data Analysis & Graphing:</strong> Plot independent variable on the x-axis and dependent variable on the y-axis.</li>
            <li><strong>Conclusion & Peer Review:</strong> Accept, refine, or reject the hypothesis; repeat for reproducibility.</li>
          </ol>
        </div>

        <h3>Variable Classification & SI Measurement Standards</h3>
        <table>
          <thead>
            <tr>
              <th>Concept / Quantity</th>
              <th>Definition / SI Unit</th>
              <th>Symbol / Example</th>
              <th>Key Practical Rule</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Independent Variable</td>
              <td>Factor deliberately changed by investigator</td>
              <td>Pendulum length <span class="note-formula">L</span></td>
              <td>Plotted on horizontal (x) axis</td>
            </tr>
            <tr>
              <td>Dependent Variable</td>
              <td>Outcome measured in response</td>
              <td>Time period <span class="note-formula">T</span></td>
              <td>Plotted on vertical (y) axis</td>
            </tr>
            <tr>
              <td>Controlled Variables</td>
              <td>Factors kept strictly constant</td>
              <td>Bob mass, release angle (&lt; 10&deg;)</td>
              <td>Prevents confounding results</td>
            </tr>
            <tr>
              <td>Length / Mass / Time</td>
              <td>metre / kilogram / second</td>
              <td><span class="note-formula">m, kg, s</span></td>
              <td>Base mechanical SI units</td>
            </tr>
            <tr>
              <td>Temperature / Current / Amount</td>
              <td>kelvin / ampere / mole</td>
              <td><span class="note-formula">K, A, mol</span></td>
              <td><span class="note-formula">T(K) = t(&deg;C) + 273.15</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Accuracy, Precision, Least Count & Errors</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Precision vs Accuracy & Least Count</span>
          <p><strong>Accuracy</strong> measures closeness to the true value; <strong>Precision</strong> measures consistency among repeated measurements. The smallest division measurable by an instrument is its <strong>Least Count (LC)</strong>. For example, a standard centimetre ruler divided into 10 parts per cm has <span class="note-formula">LC = 1 mm = 0.1 cm</span>. Timing 20 oscillations of a pendulum instead of 1 reduces human reaction-time error by a factor of 20!</p>
        </div>

        <h2>4. Step-by-Step Solved Investigations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Designing a Fair Plant-Growth Experiment</span>
          <p><strong>Question:</strong> A student wants to test whether nitrogen fertiliser accelerates tomato seedling height. Identify all three variable types and a control group.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><strong>Independent Variable:</strong> Concentration of nitrogen fertiliser applied (e.g., 0 g, 2 g, 4 g per pot).</li>
            <li><strong>Dependent Variable:</strong> Increase in stem height (in cm) measured every 5 days for 3 weeks.</li>
            <li><strong>Controlled Variables:</strong> Soil type, daily water volume, sunlight exposure, pot size, and seedling species.</li>
            <li><strong>Control Group:</strong> Pots receiving 0 g fertiliser (plain water only) serve as the baseline for comparison.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Reducing Timing Error & Unit Conversion</span>
          <p><strong>Question:</strong> A stopwatch (LC = 0.1 s) records 20 complete oscillations of a pendulum in <span class="note-formula">36.4 s</span>, <span class="note-formula">36.6 s</span>, and <span class="note-formula">36.2 s</span>. Find the mean time period <span class="note-formula">T</span> and convert a lab room temperature of <span class="note-formula">27 &deg;C</span> to kelvin.</p>
          <ol>
            <li>Mean time for 20 oscillations: <span class="note-formula">t_mean = (36.4 + 36.6 + 36.2) / 3 = 109.2 / 3 = 36.4 s</span>.</li>
            <li>Time period of 1 oscillation: <span class="note-formula">T = 36.4 / 20 = 1.82 s</span>.</li>
            <li>Temperature conversion: <span class="note-formula">T(K) = 27 + 273.15 = 300.15 K</span> (often rounded to <span class="note-formula">300 K</span>).</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Parallax & Zero Error Correction</span>
          <p><strong>Question:</strong> A student measures the length of a wooden block using a broken scale starting at the <span class="note-formula">1.5 cm</span> mark. The far end reads <span class="note-formula">9.8 cm</span> when viewed vertically. What is the true length?</p>
          <p><strong>Solution:</strong> True length = Final reading &minus; Initial reading = <span class="note-formula">9.8 cm &minus; 1.5 cm = 8.3 cm</span>. Viewing vertically from directly above eliminates <strong>parallax error</strong>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam & Lab Caution</span>
          <ul>
            <li><strong>Hypothesis vs Guess:</strong> A hypothesis is not a blind guess—it must be grounded in prior observation and capable of being proved false by experiment.</li>
            <li><strong>SI Temperature & Mass:</strong> The SI unit of temperature is <strong>kelvin (K)</strong> (no degree sign), not Celsius; the SI unit of mass is <strong>kilogram (kg)</strong>, not gram.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Exploration: Scientific Inquiry & SI Units — Quick Sheet",
          description: "Metric prefixes, SI base units, and lab variable rules at a glance.",
          htmlContent: `
            <h2>Scientific Method & SI Reference</h2>
            <ul>
              <li><strong>Metric Prefixes:</strong> kilo (<span class="note-formula">10^3</span>), centi (<span class="note-formula">10^-2</span>), milli (<span class="note-formula">10^-3</span>), micro (<span class="note-formula">10^-6</span>), nano (<span class="note-formula">10^-9</span>).</li>
              <li><strong>7 SI Base Units:</strong> m (length), kg (mass), s (time), A (current), K (temperature), mol (amount), cd (luminous intensity).</li>
              <li><strong>Fair Test Rule:</strong> Change only 1 independent variable; keep all controlled variables identical.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A student tests how water temperature affects the rate at which sugar dissolves, using identical beakers, equal sugar masses, and constant stirring speed. Which is the dependent variable?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Water temperature" },
            { id: "b", text: "Time taken for sugar to dissolve completely" },
            { id: "c", text: "Mass of sugar added" },
            { id: "d", text: "Stirring speed" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Water temperature is deliberately varied (independent variable), sugar mass and stirring speed are controlled variables, and dissolving time is the measured response (dependent variable).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "To calculate the time period of a simple pendulum accurately, why do we measure the time for 20 oscillations and divide by 20?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To increase the gravitational pull on the bob" },
            { id: "b", text: "To reduce the fractional impact of human reaction-time error" },
            { id: "c", text: "Because a pendulum stops after 1 oscillation" },
            { id: "d", text: "To convert seconds into kelvin" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Start/stop reaction error (~0.2 s) gets divided across 20 oscillations, shrinking the error per single period to ~0.01 s.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the SI system, the standard unit of thermodynamic temperature is degree Celsius (°C).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The SI base unit of temperature is the kelvin (K), where T(K) = t(°C) + 273.15.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL practices that improve reliability and validity in a laboratory investigation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keeping all variables constant except the one being tested" },
            { id: "b", text: "Reading liquid meniscus or scale markings at eye level to avoid parallax" },
            { id: "c", text: "Repeating measurements and calculating the arithmetic mean" },
            { id: "d", text: "Altering recorded readings to match the initial hypothesis" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Controlling variables, eliminating parallax, and taking multiple trials improve scientific reliability. Modifying raw data violates scientific integrity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How do Accuracy and Precision differ when evaluating experimental measurements in a science laboratory?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Accuracy means repeating a wrong value consistently, while Precision means closeness to true value" },
            { id: "b", text: "Both terms mean using an uncalibrated scale without zero-error correction" },
            { id: "c", text: "Accuracy measures closeness to the true accepted value, whereas Precision measures consistency among repeated measurements" },
            { id: "d", text: "Precision applies only to temperature while Accuracy applies only to length" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A measurement is accurate when close to the true value and precise when repeated trials cluster tightly together; good science strives for both.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A student measures a wooden block on a broken ruler starting at the 1.8 cm mark and reads 11.4 cm vertically at the far edge. Separately, a stopwatch records 36.4 s, 36.6 s, and 36.2 s for 20 pendulum oscillations. Find the true block length and mean time period T:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9.6 cm; 1.82 s" },
            { id: "b", text: "11.4 cm; 36.4 s" },
            { id: "c", text: "13.2 cm; 1.82 s" },
            { id: "d", text: "9.6 cm; 3.64 s" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "True length = 11.4 − 1.8 = 9.6 cm. Mean time for 20 oscillations = (36.4 + 36.6 + 36.2)/3 = 36.4 s, so time period T = 36.4 / 20 = 1.82 s.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: To test whether nitrogen fertiliser accelerates tomato seedling growth, a student gives 0 g, 2 g, and 4 g of fertiliser to identical pots receiving identical soil, daily water, and sunlight, plotting fertiliser mass on the x-axis. What role does the 0 g pot play, and why must soil and water stay identical?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The 0 g pot is the dependent variable; soil must vary randomly" },
            { id: "b", text: "The 0 g pot measures parallax error; water acts as the independent variable" },
            { id: "c", text: "Soil and water must vary with fertiliser so all pots grow at identical speed" },
            { id: "d", text: "The 0 g pot serves as the baseline Control Group, and fixing soil/water removes confounding factors so height change isolates fertiliser's effect" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A fair controlled investigation varies only one independent variable (fertiliser) while comparing outcomes against an untreated control group (0 g).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A scientific hypothesis is simply an unguided blind guess that need not be testable or capable of being disproved by experiment.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. A scientific hypothesis must be grounded in prior observation and phrased as a falsifiable prediction testable via controlled experiments.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate SI unit rules, conversion relations, and metric prefixes:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Converting Celsius to Kelvin uses T(K) = t(°C) + 273.15 (so 27 °C = 300.15 K)" },
            { id: "b", text: "The standard SI base unit of mass is kilogram (kg) and electric current is ampere (A)" },
            { id: "c", text: "A cm ruler divided into 10 equal subdivisions per cm has Least Count = 0.1 cm (1 mm)" },
            { id: "d", text: "The prefix micro- represents 10^-3 whereas milli- represents 10^-6" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are exact. In metric prefixes, milli- = 10^-3 and micro- = 10^-6 (nano- = 10^-9).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Cell: The Building Block of Life",
      description:
        "Ch. 2 — Discovery of cells, Cell Theory, prokaryotic vs eukaryotic cells, plasma membrane & osmosis, and structure-function of cell organelles.",
      htmlContent: `
        <h2>1. Discovery of the Cell & Modern Cell Theory</h2>
        <p>In 1665, <strong>Robert Hooke</strong> observed honeycomb-like compartments in cork slices using a primitive microscope and coined the term <strong>cell</strong>. Later, <strong>Antonie van Leeuwenhoek</strong> (1674) observed living cells in pond water, and <strong>Robert Brown</strong> (1831) discovered the <strong>nucleus</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Cell Theory (Schleiden, Schwann & Virchow)</span>
          <ul>
            <li>All living organisms are composed of one or more cells (structural unit of life).</li>
            <li>The cell is the basic functional unit where metabolic reactions occur.</li>
            <li><em>Omnis cellula-e-cellula</em> (Rudolf Virchow, 1855): All new cells arise from <strong>pre-existing cells</strong> by division.</li>
          </ul>
        </div>

        <h2>2. Plasma Membrane, Diffusion & Osmosis</h2>
        <p>The <strong>plasma membrane</strong> is a flexible, <strong>selectively permeable</strong> lipid-protein bilayer that regulates movement of substances:</p>
        <ul>
          <li><strong>Diffusion:</strong> Spontaneous movement of gases (CO<sub>2</sub>, O<sub>2</sub>) from higher to lower concentration.</li>
          <li><strong>Osmosis:</strong> Net movement of <em>water</em> molecules across a selectively permeable membrane from a region of higher water concentration (dilute) to lower water concentration (concentrated).</li>
          <li><strong>Endocytosis:</strong> Flexibility of plasma membrane allows organisms like <em>Amoeba</em> to engulf food.</li>
        </ul>

        <h3>Effect of External Solutions on a Cell</h3>
        <table>
          <thead>
            <tr>
              <th>Solution Type</th>
              <th>Water Concentration Outside</th>
              <th>Net Water Movement</th>
              <th>Outcome in Animal vs Plant Cell</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Hypotonic</strong></td>
              <td>Higher than inside cell</td>
              <td>Water enters cell (endosmosis)</td>
              <td>Animal cell swells &amp; may burst (lysis); Plant cell becomes <strong>turgid</strong> (cell wall prevents bursting).</td>
            </tr>
            <tr>
              <td><strong>Isotonic</strong></td>
              <td>Equal to inside cell</td>
              <td>Zero net movement</td>
              <td>Cell retains normal size and shape (flaccid in plants).</td>
            </tr>
            <tr>
              <td><strong>Hypertonic</strong></td>
              <td>Lower than inside cell</td>
              <td>Water leaves cell (exosmosis)</td>
              <td>Animal cell shrinks (crenation); Plant cell undergoes <strong>plasmolysis</strong> (protoplast pulls away from cell wall).</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Prokaryotic vs Eukaryotic & Plant vs Animal Cells</h2>
        <table>
          <thead>
            <tr>
              <th>Feature / Organelle</th>
              <th>Prokaryotic Cell (Bacteria)</th>
              <th>Eukaryotic Plant Cell</th>
              <th>Eukaryotic Animal Cell</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nucleus</td>
              <td>Absent (naked <strong>nucleoid</strong> without nuclear membrane)</td>
              <td>Well-defined with double nuclear envelope</td>
              <td>Well-defined with double nuclear envelope</td>
            </tr>
            <tr>
              <td>Cell Wall</td>
              <td>Present (peptidoglycan)</td>
              <td>Present (rigid <strong>cellulose</strong>)</td>
              <td>Absent</td>
            </tr>
            <tr>
              <td>Plastids</td>
              <td>Absent</td>
              <td>Present (chloroplasts, chromoplasts, leucoplasts)</td>
              <td>Absent</td>
            </tr>
            <tr>
              <td>Vacuoles</td>
              <td>Absent (gas vacuoles in some)</td>
              <td>Single large central vacuole (50–90% volume)</td>
              <td>Small, temporary, or absent</td>
            </tr>
            <tr>
              <td>Membrane-bound Organelles</td>
              <td>Absent; 70S ribosomes only</td>
              <td>Present (ER, Golgi, Mitochondria); 80S ribosomes</td>
              <td>Present (+ <strong>Centrioles</strong> &amp; prominent Lysosomes)</td>
            </tr>
          </tbody>
        </table>

        <h3>Key Cell Organelles & Their Roles</h3>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Organelle Specialisations</span>
          <ul>
            <li><strong>Mitochondria:</strong> Double-membraned "powerhouse of the cell"; inner folded <em>cristae</em> increase surface area to synthesise <strong>ATP</strong>. Possess own circular DNA and 70S ribosomes!</li>
            <li><strong>Chloroplasts:</strong> Double-membraned plastids containing chlorophyll in <em>thylakoids/grana</em> for photosynthesis; also contain their own DNA and ribosomes.</li>
            <li><strong>Endoplasmic Reticulum (ER):</strong> <strong>RER</strong> (studded with ribosomes) synthesises proteins; <strong>SER</strong> synthesises lipids and detoxifies poisons in liver cells.</li>
            <li><strong>Golgi Apparatus:</strong> Stacks of flattened cisternae; modifies, packages, and dispatches ER products and forms lysosomes.</li>
            <li><strong>Lysosomes:</strong> Single-membraned sacs of hydrolytic digestive enzymes; digest worn-out organelles or burst to autolyse damaged cells ("suicide bags").</li>
          </ul>
        </div>

        <h2>4. Worked Applications & Exam Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Raisin & RBC Osmosis Experiment</span>
          <p><strong>Question:</strong> Dried raisins are placed in pure water for 2 hours and then transferred to concentrated sugar syrup. Explain what happens to the raisins vs what would happen to red blood cells (RBCs) in pure water.</p>
          <p><strong>Solution:</strong> In pure water (hypotonic), raisins gain water by endosmosis and swell up without bursting because their plant cells have rigid cellulose cell walls. In concentrated sugar syrup (hypertonic), water exits by exosmosis and raisins shrink. In contrast, RBCs lack a cell wall—when placed in pure water, rapid endosmosis causes them to swell and burst (haemolysis).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Semi-Autonomous Organelles</span>
          <p><strong>Question:</strong> Why are mitochondria and chloroplasts called semi-autonomous organelles?</p>
          <p><strong>Solution:</strong> Both mitochondria and plastids possess their own circular DNA molecules and 70S ribosomes, enabling them to replicate independently and synthesise some of their own structural proteins without relying entirely on nuclear DNA.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Cell Division: Mitosis vs Meiosis</span>
          <p><strong>Question:</strong> How do mitosis and meiosis differ in chromosome number and biological purpose?</p>
          <p><strong>Solution:</strong> <strong>Mitosis</strong> (equational division) produces 2 genetically identical diploid (<span class="note-formula">2n</span>) daughter cells for body growth and tissue repair. <strong>Meiosis</strong> (reductional division) involves two successive divisions producing 4 haploid (<span class="note-formula">n</span>) gametes with half the chromosome number for sexual reproduction.</p>
        </div>

        <h2>5. Common Misconceptions & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Cell Wall vs Cell Membrane:</strong> The cell wall is <em>freely permeable</em> and non-living (cellulose in plants), whereas the plasma membrane is living and <em>selectively permeable</em>.</li>
            <li><strong>Viruses:</strong> Viruses lack cellular membranes and metabolic machinery outside a host; hence they are exceptions to Cell Theory.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which organelle has its own circular DNA and ribosomes, enabling it to make some of its own proteins and ATP?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Golgi apparatus" },
            { id: "b", text: "Lysosome" },
            { id: "c", text: "Mitochondrion" },
            { id: "d", text: "Smooth endoplasmic reticulum" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Mitochondria (and chloroplasts) are semi-autonomous organelles containing their own circular DNA and ribosomes; mitochondria generate ATP via cellular respiration.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When a living plant cell is placed in a concentrated salt solution (hypertonic), its cytoplasm shrinks away from the cell wall. What is this phenomenon called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Endosmosis" },
            { id: "b", text: "Plasmolysis" },
            { id: "c", text: "Turgidity" },
            { id: "d", text: "Phagocytosis" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In a hypertonic medium, water exits the plant cell by exosmosis, causing the protoplast (plasma membrane and cytoplasm) to pull away from the rigid cell wall—called plasmolysis.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Prokaryotic cells lack a membrane-bound nucleus and possess only 70S ribosomes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Bacteria and cyanobacteria are prokaryotes whose genetic material lies in an unbound nucleoid region with 70S ribosomes and no membrane-bound organelles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Identify ALL features characteristic of a typical eukaryotic plant cell (and normally absent in animal cells):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cellulose cell wall outside the plasma membrane" },
            { id: "b", text: "Plastids such as chloroplasts" },
            { id: "c", text: "A large central vacuole occupying up to 90% of cell volume" },
            { id: "d", text: "Centrioles forming spindle poles during cell division" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Plant cells possess cellulose cell walls, plastids, and a large central vacuole. Centrioles are characteristic of animal cells (and lower plants).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which scientist expanded Cell Theory in 1855 with the principle 'Omnis cellula-e-cellula', establishing that all new cells arise from pre-existing cells?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Robert Hooke" },
            { id: "b", text: "Rudolf Virchow" },
            { id: "c", text: "Robert Brown" },
            { id: "d", text: "Antonie van Leeuwenhoek" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rudolf Virchow (1855) added that cells arise only from pre-existing cells, completing the Cell Theory formulated earlier by Schleiden and Schwann.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pair correctly identifies the organelle that synthesises lipids and detoxifies poisons in vertebrate liver cells, and the organelle that packages ER products and forms lysosomes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rough ER; Central Vacuole" },
            { id: "b", text: "Nucleolus; Centrosome" },
            { id: "c", text: "Smooth Endoplasmic Reticulum (SER); Golgi Apparatus" },
            { id: "d", text: "Chromoplast; Cell Wall" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "SER lacks ribosomes and synthesises lipids while detoxifying drugs/poisons; the Golgi apparatus modifies, packages, and dispatches ER molecules and produces lysosomes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Placed in pure distilled water (hypotonic), dried raisins swell and stay intact, whereas human Red Blood Cells (RBCs) swell and burst (haemolysis). Reason (R): Plant cells in raisins possess a rigid cellulose cell wall that exerts counteracting wall pressure, whereas animal RBCs lack a cell wall around their plasma membrane.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Endosmosis drives water into both cells, but the cellulose cell wall prevents lysis in raisins by building turgor balance, whereas naked animal RBCs rupture.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Mitosis is a reductional cell division producing four haploid (n) gametes for sexual reproduction.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Mitosis is equational division forming 2 identical diploid (2n) daughter cells for growth/repair; Meiosis produces 4 haploid (n) gametes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements regarding osmosis, cell organelles, and Cell Theory:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Osmosis is net water diffusion across a selectively permeable membrane from dilute to concentrated solution" },
            { id: "b", text: "Mitochondria and chloroplasts both hold circular DNA and 70S ribosomes as semi-autonomous organelles" },
            { id: "c", text: "Viruses lack cellular membranes and independent metabolism outside a host, forming exceptions to Cell Theory" },
            { id: "d", text: "Lysosomes contain stacked green chlorophyll grana to execute photosynthesis" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are accurate; lysosomes hold hydrolytic digestive enzymes ('suicide bags'), whereas chloroplasts house chlorophyll.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Tissues in Action",
      description:
        "Ch. 3 — Division of labour in multicellular organisms; plant meristematic and permanent tissues; animal epithelial, connective, muscular, and nervous tissues.",
      htmlContent: `
        <h2>1. Why Do Multicellular Organisms Need Tissues?</h2>
        <p>Unlike unicellular organisms where one cell performs feeding, gas exchange, and excretion, complex multicellular organisms exhibit <strong>division of labour</strong>. A <strong>tissue</strong> is a group of cells similar in origin and structure organised together to perform a specialised function efficiently.</p>

        <h2>2. Plant Tissues: Meristematic vs Permanent</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Meristematic Tissue (Actively Dividing Growth Cells)</span>
          <p>Meristematic cells have thin cellulose walls, dense cytoplasm, prominent nuclei, and <strong>no vacuoles</strong> (because they constantly divide rather than store waste/sap).</p>
          <ul>
            <li><strong>Apical Meristem:</strong> At root and shoot tips &rarr; increases <em>length</em> (primary growth).</li>
            <li><strong>Lateral Meristem (Cambium):</strong> Along sides of stem/root &rarr; increases <em>girth/thickness</em> (secondary growth).</li>
            <li><strong>Intercalary Meristem:</strong> At base of leaves or internodes (e.g., grasses) &rarr; allows rapid regrowth after grazing.</li>
          </ul>
        </div>

        <h3>Simple & Complex Permanent Tissues in Plants</h3>
        <table>
          <thead>
            <tr>
              <th>Tissue Name</th>
              <th>Living / Dead</th>
              <th>Cell Wall &amp; Feature</th>
              <th>Primary Function &amp; Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Parenchyma</strong></td>
              <td>Living</td>
              <td>Thin walls, large intercellular spaces</td>
              <td>Food storage; <em>chlorenchyma</em> (photosynthesis), <em>aerenchyma</em> (buoyancy in aquatic plants).</td>
            </tr>
            <tr>
              <td><strong>Collenchyma</strong></td>
              <td>Living</td>
              <td>Irregularly thickened corners (pectin/cellulose)</td>
              <td>Mechanical support + flexibility (allows bending of tendrils/stems without breaking).</td>
            </tr>
            <tr>
              <td><strong>Sclerenchyma</strong></td>
              <td>Dead at maturity</td>
              <td>Thick lignified walls, narrow lumen, no protoplasm</td>
              <td>Rigidity and strength (coconut husk fibres, seed coats, walnut shells).</td>
            </tr>
            <tr>
              <td><strong>Xylem</strong></td>
              <td>Mostly dead (except xylem parenchyma)</td>
              <td>Tracheids, vessels, xylem fibres, xylem parenchyma</td>
              <td>Unidirectional upward transport of water &amp; minerals from roots to leaves.</td>
            </tr>
            <tr>
              <td><strong>Phloem</strong></td>
              <td>Mostly living (except phloem fibres)</td>
              <td>Sieve tubes, companion cells, phloem parenchyma, fibres</td>
              <td>Bidirectional translocation of soluble sugars (food) from leaves to storage/growing regions.</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Epidermis & Cork:</strong> Aerial epidermal cells secrete a waxy water-resistant <strong>cuticle</strong> and bear <strong>stomata</strong> (guarded by kidney-shaped guard cells for gas exchange and transpiration). Older woody stems replace epidermis with suberin-rich, dead <strong>cork (phellem)</strong> impervious to water and gases.</p>

        <h2>3. Animal Tissues: Four Major Families</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Subtypes &amp; Structure</th>
              <th>Location &amp; Key Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Epithelial</strong></td>
              <td>Squamous (flat tiles), Cuboidal, Columnar, Ciliated, Stratified, Glandular</td>
              <td>Protective lining &amp; absorption: alveoli/blood vessels (simple squamous), skin (stratified), trachea (ciliated).</td>
            </tr>
            <tr>
              <td><strong>Connective</strong></td>
              <td>Cells embedded in an extracellular matrix (fluid, jelly, or solid)</td>
              <td><strong>Blood</strong> (plasma fluid), <strong>Bone</strong> (hard Ca/P matrix), <strong>Cartilage</strong> (flexible chondrin), <strong>Tendon</strong> (muscle-to-bone), <strong>Ligament</strong> (bone-to-bone), Areolar, Adipose.</td>
            </tr>
            <tr>
              <td><strong>Muscular</strong></td>
              <td>Contractile actin/myosin proteins</td>
              <td><strong>Striated/Skeletal</strong> (voluntary, multinucleated), <strong>Smooth</strong> (involuntary, spindle-shaped), <strong>Cardiac</strong> (involuntary, branched, uninucleate, rhythmic heart).</td>
            </tr>
            <tr>
              <td><strong>Nervous</strong></td>
              <td>Neurons (cell body/cyton, dendrites, long axon)</td>
              <td>Brain, spinal cord, nerves; rapid electrical impulse conduction.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Solved Analyses</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Tendons vs Ligaments in Sports Injuries</span>
          <p><strong>Question:</strong> Distinguish between a tendon and a ligament in terms of connection and elasticity, and explain why a sprained ankle heals slowly.</p>
          <p><strong>Solution:</strong> A <strong>tendon</strong> is a tough, fibrous, relatively inelastic tissue joining <strong>muscle to bone</strong>. A <strong>ligament</strong> is very elastic and strong, joining <strong>bone to bone</strong> across joints with minimal matrix. A sprain involves overstretching/tearing a ligament; because ligaments have sparse blood supply compared to muscle, recovery requires rest and takes longer.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why Don't Plants Move Like Animals?</span>
          <p><strong>Question:</strong> Explain two structural differences between plant and animal tissues linked to their differing lifestyles.</p>
          <p><strong>Solution:</strong> (1) Plants are stationary and need mechanical strength, so a large proportion of plant tissue is <strong>dead supportive tissue</strong> (sclerenchyma, xylem vessels, cork) requiring no maintenance energy. (2) Plant growth is localised to meristems throughout life, whereas animal growth is uniform across organs, requiring living, high-energy tissues like muscles and nerves for locomotion.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Identifying Muscle Types Under a Microscope</span>
          <p><strong>Question:</strong> Slide A shows cylindrical, unbranched cells with light-dark bands and multiple peripheral nuclei. Slide B shows branched, striated, uninucleate cells with intercalated discs. Identify both.</p>
          <p><strong>Solution:</strong> Slide A is <strong>skeletal (striated) muscle</strong> (attached to limbs, voluntary). Slide B is <strong>cardiac muscle</strong> (found exclusively in the heart walls, contracts tirelessly without fatigue).</p>
        </div>

        <h2>5. Common Mistakes & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Sieve Tubes & RBCs:</strong> Mature mammalian RBCs and plant sieve tube elements lack nuclei at maturity, yet both remain <em>living</em> (sieve tubes are supported by nucleated companion cells).</li>
            <li><strong>Xylem vs Phloem Direction:</strong> Xylem sap moves strictly <em>upward</em> (roots &rarr; shoots), whereas phloem sap moves <em>both upward and downward</em> depending on seasonal source-sink demand.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which plant tissue makes the husk of a coconut hard and stiff due to thick lignified cell walls and dead cells?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Parenchyma" },
            { id: "b", text: "Collenchyma" },
            { id: "c", text: "Sclerenchyma" },
            { id: "d", text: "Intercalary meristem" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sclerenchyma consists of dead cells with walls thickened by lignin, providing rigidity and mechanical strength to coconut husks, seed coats, and vascular bundles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A patient injures the elastic connective tissue that binds two bones together at the knee joint. Which tissue was affected?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tendon" },
            { id: "b", text: "Ligament" },
            { id: "c", text: "Areolar tissue" },
            { id: "d", text: "Adipose tissue" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ligaments connect bone to bone and possess considerable elasticity; tendons connect muscle to bone with limited flexibility.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Meristematic plant cells possess large central vacuoles to store food while dividing rapidly.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Meristematic cells lack vacuoles because they are actively dividing and require dense cytoplasm and prominent nuclei without bulky sap storage.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct statements regarding animal muscular tissues:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Cardiac muscles are involuntary, branched, and uninucleate" },
            { id: "b", text: "Smooth muscles line the iris of the eye, ureters, and bronchi" },
            { id: "c", text: "Skeletal (striated) muscles show alternate light and dark bands" },
            { id: "d", text: "Smooth muscles are under conscious voluntary control" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Cardiac and smooth muscles are both involuntary. Skeletal muscles are voluntary and striated; cardiac muscles are striated, branched, and uninucleate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which type of meristematic tissue along the sides of stems and roots (cambium) increases the girth/thickness of a plant?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Apical meristem" },
            { id: "b", text: "Intercalary meristem" },
            { id: "c", text: "Xylem parenchyma" },
            { id: "d", text: "Lateral meristem" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Apical meristem lengthens tips, intercalary meristem regrows leaf bases/internodes, and lateral meristem (cambium) expands stem/root girth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On prepared animal tissue slides, Slide X displays extremely thin, flat tile-like cells lining lung alveoli for gas exchange, while Slide Y shows tall cells bearing hair-like projections sweeping mucus along the trachea. Identify Slide X and Slide Y:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Simple squamous epithelium; Ciliated columnar epithelium" },
            { id: "b", text: "Adipose tissue; Tendon" },
            { id: "c", text: "Cartilage; Stratified squamous epithelium" },
            { id: "d", text: "Cardiac muscle; Areolar connective tissue" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Thin simple squamous epithelium enables rapid diffusion in alveoli and blood vessels, whereas ciliated columnar epithelium clears respiratory mucus.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Mature phloem sieve-tube elements lack a nucleus yet remain alive, and phloem transport can occur both upward and downward unlike strictly upward xylem flow. How do sieve tubes survive without a nucleus, and why is phloem transport bidirectional?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They turn into dead lignified sclerenchyma and rely on root pressure alone" },
            { id: "b", text: "Nucleated companion cells support sieve tubes metabolically, and soluble sugars move from source leaves either down to roots or up to growing buds" },
            { id: "c", text: "Sieve tubes rely on atmospheric oxygen entering directly through cork" },
            { id: "d", text: "Companion cells pump water upward only during winter months" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sieve tubes and companion cells form a functional living unit; sugar translocation direction shifts dynamically between source leaves and seasonal sinks.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In mature woody stems, the protective outer cork (phellem) is made of living green photosynthetic cells that freely absorb rainwater.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Cork cells are dead at maturity, tightly packed without intercellular spaces, and coated with suberin making them impervious to water and gases.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements regarding plant and animal tissues:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Collenchyma has living cells with irregularly thickened corners granting stems flexibility without snapping" },
            { id: "b", text: "Aerenchyma is specialised parenchyma with large air cavities giving aquatic plants buoyancy" },
            { id: "c", text: "Tendons attach muscle to bone via tough fibrous collagen, whereas cartilage uses flexible chondrin matrix" },
            { id: "d", text: "Plants contain abundant dead mechanical tissue because plants actively walk and hunt for food" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are correct. Plants rely heavily on dead supportive tissues precisely because they are stationary and conserve maintenance energy.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Describing Motion Around Us",
      description:
        "Ch. 4 — Reference frames, distance vs displacement, speed vs velocity, acceleration, distance-time & velocity-time graphs, derivation of equations of motion, and uniform circular motion.",
      htmlContent: `
        <h2>1. Reference Frame, Distance & Displacement</h2>
        <p>Motion is always relative to a chosen <strong>reference point (origin)</strong>. A passenger sitting inside a moving train is at rest relative to fellow passengers, yet in motion relative to trees outside.</p>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Distance</th>
              <th>Displacement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Definition</td>
              <td>Actual total path length covered</td>
              <td>Shortest straight-line distance from initial to final position</td>
            </tr>
            <tr>
              <td>Quantity Type</td>
              <td><strong>Scalar</strong> (magnitude only)</td>
              <td><strong>Vector</strong> (magnitude + direction)</td>
            </tr>
            <tr>
              <td>Sign &amp; Zero Condition</td>
              <td>Always positive for a moving object</td>
              <td>Can be positive, negative, or <strong>zero</strong> (if object returns to start)</td>
            </tr>
            <tr>
              <td>Comparison</td>
              <td colspan="2"><span class="note-formula">Distance &ge; |Displacement|</span> (equal only for straight-line motion without reversal)</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Speed, Velocity & Acceleration</h2>
        <ul>
          <li><strong>Average Speed:</strong> <span class="note-formula">v_avg = Total Distance / Total Time</span> (SI unit: <span class="note-formula">m/s</span>). Convert <span class="note-formula">km/h</span> to <span class="note-formula">m/s</span> by multiplying by <span class="note-formula">5/18</span>.</li>
          <li><strong>Average Velocity:</strong> <span class="note-formula">v_avg = Net Displacement / Total Time</span>; for uniform acceleration, <span class="note-formula">v_avg = (u + v)/2</span>.</li>
          <li><strong>Acceleration:</strong> Rate of change of velocity, <span class="note-formula">a = (v - u)/t</span> (SI unit: <span class="note-formula">m/s<sup>2</sup></span>). Negative acceleration opposing motion is called <strong>retardation (deceleration)</strong>.</li>
        </ul>

        <h2>3. Graphical Analysis & Derivations of Equations of Motion</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Reading Motion Graphs</span>
          <ul>
            <li><strong>Distance–Time (s–t) Graph:</strong> Slope = <strong>Speed</strong>. Horizontal line = rest; straight inclined line = uniform speed; curve = non-uniform speed.</li>
            <li><strong>Velocity–Time (v–t) Graph:</strong> Slope = <strong>Acceleration</strong>; <strong>Area under the v–t curve = Displacement</strong>.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Graphical Derivation of the Three Equations of Uniformly Accelerated Motion</span>
          <p>Consider a body starting with initial velocity <span class="note-formula">u</span> (at t = 0) reaching final velocity <span class="note-formula">v</span> in time <span class="note-formula">t</span> under uniform acceleration <span class="note-formula">a</span>. Its v–t graph is a straight line from A(0, u) to B(t, v):</p>
          <ol>
            <li><strong>1st Equation (Velocity–Time):</strong> Slope of AB = <span class="note-formula">a = (v - u)/t</span> &rArr; <span class="note-formula">v = u + at</span>.</li>
            <li><strong>2nd Equation (Position–Time):</strong> Displacement <span class="note-formula">s</span> = Area of rectangle (u &times; t) + Area of triangle (&frac12; &times; t &times; (v &minus; u)). Substituting <span class="note-formula">v &minus; u = at</span> gives <span class="note-formula">s = ut + &frac12;at<sup>2</sup></span>.</li>
            <li><strong>3rd Equation (Position–Velocity):</strong> Area of trapezium = <span class="note-formula">s = &frac12;(u + v)t</span>. Substitute <span class="note-formula">t = (v &minus; u)/a</span> &rArr; <span class="note-formula">s = (v<sup>2</sup> &minus; u<sup>2</sup>)/(2a)</span> &rArr; <span class="note-formula">v<sup>2</sup> &minus; u<sup>2</sup> = 2as</span>.</li>
          </ol>
        </div>

        <p><strong>Uniform Circular Motion:</strong> When an object moves in a circle of radius <span class="note-formula">r</span> at constant speed <span class="note-formula">v = 2&pi;r / T</span>, its direction changes continuously at every point (tangentially), so its velocity changes and the motion is <strong>accelerated</strong>!</p>

        <h2>4. Step-by-Step Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Circular Track Distance vs Displacement</span>
          <p><strong>Problem:</strong> An athlete completes one round of a circular track of diameter <span class="note-formula">200 m</span> in <span class="note-formula">40 s</span>. Find the distance covered and displacement after <span class="note-formula">2 min 20 s</span>.</p>
          <ol>
            <li>Radius <span class="note-formula">r = 100 m</span>; Total time <span class="note-formula">t = 140 s</span>.</li>
            <li>Number of rounds = <span class="note-formula">140 / 40 = 3.5 rounds</span>.</li>
            <li>Distance = <span class="note-formula">3.5 &times; 2&pi;r = 3.5 &times; 2 &times; (22/7) &times; 100 = 2200 m</span>.</li>
            <li>After 3.5 rounds, the athlete is diametrically opposite the starting point &rArr; Displacement = diameter = <strong>200 m</strong>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Braking Distance of a Train</span>
          <p><strong>Problem:</strong> A train travelling at <span class="note-formula">72 km/h</span> applies brakes producing uniform retardation of <span class="note-formula">0.5 m/s<sup>2</sup></span>. How far does it travel before stopping, and how long does it take?</p>
          <ol>
            <li>Convert initial velocity: <span class="note-formula">u = 72 &times; (5/18) = 20 m/s</span>; final velocity <span class="note-formula">v = 0</span>; <span class="note-formula">a = -0.5 m/s<sup>2</sup></span>.</li>
            <li>Using <span class="note-formula">v = u + at</span>: <span class="note-formula">0 = 20 - 0.5t</span> &rArr; <span class="note-formula">t = 40 s</span>.</li>
            <li>Using <span class="note-formula">v<sup>2</sup> - u<sup>2</sup> = 2as</span>: <span class="note-formula">0 - 400 = 2(-0.5)s</span> &rArr; <span class="note-formula">s = 400 m</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Average Speed Trap</span>
          <p><strong>Problem:</strong> A car travels from A to B at <span class="note-formula">40 km/h</span> and returns from B to A at <span class="note-formula">60 km/h</span>. Find average speed and average velocity.</p>
          <ol>
            <li>Let distance AB = <span class="note-formula">d</span>. Total distance = <span class="note-formula">2d</span>.</li>
            <li>Total time = <span class="note-formula">d/40 + d/60 = 5d/120 = d/24</span>.</li>
            <li>Average speed = <span class="note-formula">2d / (d/24) = 48 km/h</span> (NOT 50 km/h!).</li>
            <li>Since net displacement = 0, average velocity = <strong>0 km/h</strong>.</li>
          </ol>
        </div>

        <h2>5. Common Mistakes & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li>Never take the simple arithmetic mean <span class="note-formula">(v1 + v2)/2</span> for average speed over equal distances—always use Total Distance / Total Time!</li>
            <li>Forgetting to convert <span class="note-formula">km/h</span> to <span class="note-formula">m/s</span> (multiply by <span class="note-formula">5/18</span>) is the #1 error in kinematics numericals.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A car increases its speed uniformly from 18 km/h to 54 km/h in 5 seconds. What is its acceleration?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1.0 m/s^2" },
            { id: "b", text: "2.0 m/s^2" },
            { id: "c", text: "3.6 m/s^2" },
            { id: "d", text: "7.2 m/s^2" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "u = 18 * 5/18 = 5 m/s; v = 54 * 5/18 = 15 m/s. Acceleration a = (v - u)/t = (15 - 5)/5 = 2.0 m/s^2.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What physical quantity does the area enclosed under a velocity–time graph represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Acceleration" },
            { id: "b", text: "Force" },
            { id: "c", text: "Displacement" },
            { id: "d", text: "Instantaneous speed" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "On a velocity–time graph, the slope represents acceleration while the area under the graph equals displacement.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An object moving along a circular path at constant speed has zero acceleration.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Because direction changes continuously in circular motion, velocity changes at every instant, making uniform circular motion an accelerated motion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements for an object moving along a straight line without reversing direction:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Magnitude of displacement equals distance covered" },
            { id: "b", text: "Average speed equals magnitude of average velocity" },
            { id: "c", text: "If velocity is constant, the s–t graph is a straight inclined line" },
            { id: "d", text: "Displacement can exceed distance covered" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Along a single straight direction, distance = |displacement| and average speed = |average velocity|. Displacement can never exceed total distance.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An athlete completes exactly 3.5 laps around a circular track of diameter 200 m. What is the magnitude of the athlete's net displacement from the starting point?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0 m" },
            { id: "b", text: "2200 m" },
            { id: "c", text: "200 m" },
            { id: "d", text: "100 m" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Distance covered is 2200 m, but after 3.5 laps the athlete ends up diametrically opposite the start—so shortest straight-line displacement equals the diameter = 200 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A train moving at 72 km/h applies brakes producing a uniform retardation of 0.5 m/s^2. How far does it travel before stopping, and how long does it take?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "400 m in 40 s" },
            { id: "b", text: "200 m in 20 s" },
            { id: "c", text: "800 m in 40 s" },
            { id: "d", text: "144 m in 20 s" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "u = 72 × (5/18) = 20 m/s, v = 0, a = -0.5 m/s^2. From v = u + at: t = 20 / 0.5 = 40 s. From v^2 - u^2 = 2as: 0 - 400 = -1.0 * s => s = 400 m.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A car drives from town A to town B at 40 km/h and returns from B to A along the same straight highway at 60 km/h. What are its average speed and average velocity for the complete round trip?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "50 km/h; 50 km/h" },
            { id: "b", text: "48 km/h; 48 km/h" },
            { id: "c", text: "50 km/h; 0 km/h" },
            { id: "d", text: "48 km/h; 0 km/h" },
          ],
          correctAnswers: ["d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Total distance = 2d; total time = d/40 + d/60 = d/24 -> Average speed = 2d / (d/24) = 48 km/h (NOT 50). Net displacement = 0 -> Average velocity = 0 km/h.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "On a distance–time (s–t) graph, a straight horizontal line parallel to the time axis indicates that the body is moving with constant non-zero speed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. A horizontal s–t line has zero slope, meaning distance does not change over time—the object is completely at rest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "For a body starting with velocity u under uniform acceleration a for time t to reach velocity v, select ALL valid kinematic statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Slope of the velocity–time (v–t) graph equals acceleration a = (v - u)/t" },
            { id: "b", text: "Area of the trapezium under the v–t graph yields s = 1/2(u + v)t = ut + 1/2 a t^2" },
            { id: "c", text: "Eliminating t produces the third kinematic equation v^2 - u^2 = 2as" },
            { id: "d", text: "Converting speed from km/h to m/s requires multiplying by 18/5" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are exact graph-based derivations; converting km/h to m/s multiplies by 5/18 (1000 m / 3600 s), not 18/5.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Exploring Mixtures and their Separation",
      description:
        "Ch. 5 — Pure substances vs mixtures, true solutions, colloids (Tyndall effect) and suspensions, concentration calculations, physical vs chemical changes, and laboratory separation techniques.",
      htmlContent: `
        <h2>1. Classification of Matter: Pure Substances vs Mixtures</h2>
        <p>Chemically, a <strong>pure substance</strong> contains only one kind of particle with fixed composition and sharp melting/boiling points (either an <strong>element</strong> or a <strong>compound</strong>). A <strong>mixture</strong> combines two or more substances physically in any variable proportion, retaining individual properties.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Compound vs Mixture (Iron + Sulphur Classic Test)</span>
          <ul>
            <li><strong>Mixture (Fe + S):</strong> Iron filings still cling to a magnet; sulphur dissolves in carbon disulphide (CS<sub>2</sub>); no heat evolved on mixing.</li>
            <li><strong>Compound (FeS on heating):</strong> Black non-magnetic iron(II) sulphide forms (<span class="note-formula">Fe + S &rarr; FeS</span>); reacts with dilute HCl to release rotten-egg smelling H<sub>2</sub>S gas instead of H<sub>2</sub>.</li>
          </ul>
        </div>

        <h2>2. Solutions, Colloids & Suspensions</h2>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>True Solution</th>
              <th>Colloid</th>
              <th>Suspension</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nature</td>
              <td>Homogeneous</td>
              <td>Heterogeneous (appears homogeneous)</td>
              <td>Heterogeneous</td>
            </tr>
            <tr>
              <td>Particle Size</td>
              <td><span class="note-formula">&lt; 1 nm</span></td>
              <td><span class="note-formula">1 nm – 1000 nm</span></td>
              <td><span class="note-formula">&gt; 1000 nm</span></td>
            </tr>
            <tr>
              <td>Tyndall Effect (Scattering of light)</td>
              <td>Does <strong>not</strong> scatter light</td>
              <td><strong>Shows Tyndall effect</strong></td>
              <td>Shows until particles settle</td>
            </tr>
            <tr>
              <td>Stability &amp; Filtration</td>
              <td>Stable; passes through filter paper</td>
              <td>Stable; passes filter paper (needs centrifugation)</td>
              <td>Unstable (settles); retained by filter paper</td>
            </tr>
            <tr>
              <td>Examples</td>
              <td>Salt water, brass (alloy), air</td>
              <td>Milk, fog, blood, jelly, smoke</td>
              <td>Chalk in water, muddy water</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Concentration Formulas:</strong> <span class="note-formula">Mass % = (Mass of solute / Mass of solution) &times; 100</span> and <span class="note-formula">Mass-by-Volume % = (Mass of solute / Volume of solution) &times; 100</span>, where <span class="note-formula">Mass of solution = Mass of solute + Mass of solvent</span>.</p>

        <h2>3. Choosing the Right Separation Technique</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Separation Matrix by Physical Property</span>
          <ul>
            <li><strong>Evaporation / Crystallisation:</strong> Salt from water (crystallisation is superior because it avoids charring sugar/salts and removes soluble impurities).</li>
            <li><strong>Centrifugation:</strong> Cream from milk or blood plasma separation (denser particles move outward under rapid spinning).</li>
            <li><strong>Separating Funnel:</strong> Immiscible liquids differing in density (kerosene/oil + water).</li>
            <li><strong>Sublimation:</strong> Volatile sublimable solid + non-volatile solid (camphor / ammonium chloride / naphthalene + common salt).</li>
            <li><strong>Chromatography:</strong> Different solubilities of dyes/pigments in the same solvent (separating black ink colours or blood drugs).</li>
            <li><strong>Simple vs Fractional Distillation:</strong> Simple distillation when boiling points differ by <span class="note-formula">&ge; 25 K</span> (acetone + water); <strong>fractional distillation</strong> (with fractionating column) when difference is <span class="note-formula">&lt; 25 K</span> (ethanol + water, liquid air gases O<sub>2</sub>/N<sub>2</sub>/Ar, petroleum refining).</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Solved Numericals & Lab Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Mass Percentage Concentration</span>
          <p><strong>Problem:</strong> A solution contains <span class="note-formula">40 g</span> of common salt dissolved in <span class="note-formula">360 g</span> of water. Calculate the concentration in terms of mass-by-mass percentage.</p>
          <ol>
            <li>Mass of solute (salt) = <span class="note-formula">40 g</span>; Mass of solvent (water) = <span class="note-formula">360 g</span>.</li>
            <li>Mass of solution = <span class="note-formula">40 + 360 = 400 g</span> (critical step!).</li>
            <li>Mass % = <span class="note-formula">(40 / 400) &times; 100 = 10%</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Multi-Step Mixture Separation</span>
          <p><strong>Problem:</strong> How will you separate a dry mixture of <strong>ammonium chloride</strong>, <strong>common salt (NaCl)</strong>, and <strong>sand</strong>?</p>
          <ol>
            <li><strong>Step 1 (Sublimation):</strong> Heat the mixture gently under an inverted funnel. Ammonium chloride sublimes and deposits on the cool funnel walls.</li>
            <li><strong>Step 2 (Dissolution &amp; Filtration):</strong> Add water to the remaining salt + sand; NaCl dissolves while sand stays insoluble. Filter to collect sand on the filter paper.</li>
            <li><strong>Step 3 (Evaporation/Crystallisation):</strong> Heat the filtrate gently to recover pure NaCl crystals.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Physical vs Chemical Change Analysis</span>
          <p><strong>Problem:</strong> Classify cutting paper, rusting of iron, melting butter, and burning a candle.</p>
          <p><strong>Solution:</strong> Cutting paper and melting butter are <strong>physical changes</strong> (no new chemical substance formed). Rusting of iron is a <strong>chemical change</strong> (hydrated iron(III) oxide forms). Burning a candle involves <strong>both</strong>: melting wax is physical, while combustion of wax vapour into CO<sub>2</sub> and H<sub>2</sub>O is chemical.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li>Always add solute + solvent in the denominator of Mass %: <span class="note-formula">40 g in 360 g water</span> gives <span class="note-formula">10%</span>, NOT <span class="note-formula">40/360 = 11.1%</span>!</li>
            <li>Alloys like brass (Cu + Zn) are <strong>homogeneous mixtures</strong> (solid solutions), not compounds, because their composition can vary and components retain properties.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A student dissolves 30 g of glucose in 270 g of water. What is the mass-by-mass percentage concentration of the solution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11.1%" },
            { id: "b", text: "10.0%" },
            { id: "c", text: "9.0%" },
            { id: "d", text: "30.0%" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Total mass of solution = 30 g + 270 g = 300 g. Mass % = (30 / 300) * 100 = 10.0%.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which separation technique relies on differences in boiling points of two miscible liquids whose boiling points differ by only 12 K?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Separating funnel" },
            { id: "b", text: "Centrifugation" },
            { id: "c", text: "Fractional distillation" },
            { id: "d", text: "Sublimation" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Fractional distillation uses a fractionating column to separate miscible liquids whose boiling point difference is less than 25 K.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Milk is a true homogeneous solution and therefore does not scatter a beam of light.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Milk is a heterogeneous colloid (emulsion of fat droplets in water) and clearly exhibits the Tyndall effect by scattering light.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct statements about mixtures and separation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Crystallisation recovers pure solids without thermal decomposition" },
            { id: "b", text: "Chromatography separates solutes that dissolve in the same solvent to different extents" },
            { id: "c", text: "Brass is an alloy classified as a homogeneous mixture" },
            { id: "d", text: "Sublimation can separate common salt from sugar" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Crystallisation avoids charring, chromatography separates based on differential solubility/adsorption, and brass is a solid solution. Neither salt nor sugar sublimes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When iron filings and sulphur powder are strongly heated together to form black iron(II) sulphide (FeS), how does the product behave with a magnet and dilute HCl?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Iron clings to the magnet and releases odourless H2 gas" },
            { id: "b", text: "A compound forms that is non-magnetic and reacts with dilute HCl to evolve rotten-egg smelling H2S gas" },
            { id: "c", text: "Sulphur dissolves freely in water leaving magnetic iron" },
            { id: "d", text: "No chemical bond forms and components stay visibly separated" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Heating creates the compound FeS whose properties differ entirely from its elements: it is non-magnetic and yields H2S gas with dilute HCl.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A student dissolves 40 g of common salt completely in 360 g of water. Calculate the mass-by-mass percentage concentration of the resulting solution:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "11.1%" },
            { id: "b", text: "9.0%" },
            { id: "c", text: "10.0%" },
            { id: "d", text: "12.5%" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Total mass of solution = Mass of solute + Mass of solvent = 40 + 360 = 400 g. Mass % = (40 / 400) × 100 = 10.0%.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: You are handed a dry mixture of ammonium chloride (NH4Cl), common salt (NaCl), and fine sand. Which three-step laboratory sequence cleanly separates all three substances?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(1) Sublimation under an inverted funnel for NH4Cl -> (2) Dissolve residue in water and filter insoluble sand -> (3) Crystallise/evaporate filtrate to recover NaCl" },
            { id: "b", text: "(1) Separating funnel -> (2) Fractional distillation -> (3) Centrifugation" },
            { id: "c", text: "(1) Paper chromatography -> (2) Sublimation of sand -> (3) Magnet separation" },
            { id: "d", text: "(1) Simple filtration of dry solids -> (2) Centrifugation -> (3) Evaporation of sand" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "NH4Cl sublimes directly on gentle heating; adding water dissolves NaCl so filtration isolates sand, and crystallisation recovers NaCl.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Burning a wax candle represents purely a physical change because molten wax simply cools back into solid wax with no new products formed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Burning a candle involves BOTH changes: melting of wax is physical, while combustion of wax vapour into CO2 and H2O is chemical.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Compare True Solutions, Colloids, and Suspensions. Select ALL accurate properties:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Colloidal particles (1 nm–1000 nm) scatter light (Tyndall effect) and pass through regular filter paper" },
            { id: "b", text: "Suspensions have particles larger than 1000 nm that settle on standing and can be filtered" },
            { id: "c", text: "Immiscible liquids of different densities (such as kerosene and water) are separated with a separating funnel" },
            { id: "d", text: "Clear salt water (a true solution) exhibits a strong Tyndall scattering beam" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; true solution particles (< 1 nm) are too small to scatter visible light.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "How Forces Affect Motion",
      description:
        "Ch. 6 — Balanced vs unbalanced forces, Galileo's inertia, Newton's three laws of motion, linear momentum, impulse, and conservation of momentum.",
      htmlContent: `
        <h2>1. Balanced vs Unbalanced Forces & Newton's First Law</h2>
        <p>A <strong>force</strong> is a push or pull that can change the state of rest, state of uniform motion, direction, or shape of an object. If net external force <span class="note-formula">F_net = 0</span>, forces are <strong>balanced</strong> (no change in velocity); if <span class="note-formula">F_net &ne; 0</span>, <strong>unbalanced</strong> forces produce acceleration.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Newton's First Law (Law of Inertia)</span>
          <p>An object continues in its state of rest or uniform straight-line motion unless compelled by an external unbalanced force. <strong>Inertia</strong> is the natural tendency to resist velocity change, measured directly by <strong>mass</strong>.</p>
          <ul>
            <li><em>Inertia of rest:</em> Coin falls into tumbler when card beneath is flicked.</li>
            <li><em>Inertia of motion:</em> Passenger leans forward when a moving bus brakes suddenly.</li>
            <li><em>Inertia of direction:</em> Mud flies tangentially off a spinning wheel.</li>
          </ul>
        </div>

        <h2>2. Momentum & Newton's Second Law</h2>
        <p><strong>Linear Momentum (<span class="note-formula">p</span>):</strong> Product of mass and velocity, <span class="note-formula">p = mv</span> (SI unit: <span class="note-formula">kg&middot;m/s</span>, vector).</p>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Derivation of F = ma from Second Law</span>
          <p>Newton's Second Law states that the rate of change of momentum is directly proportional to the applied unbalanced force and occurs in its direction:</p>
          <p><span class="note-formula">F &prop; (mv &minus; mu) / t = m(v &minus; u)/t = ma</span></p>
          <p>Setting proportionality constant <span class="note-formula">k = 1</span> defines 1 newton: <span class="note-formula">F = ma</span>, where <span class="note-formula">1 N = 1 kg &times; 1 m/s<sup>2</sup></span>. Rearranging gives <strong>Impulse</strong>: <span class="note-formula">F &times; t = mv &minus; mu</span>. Increasing impact time <span class="note-formula">t</span> (e.g., pulling hands back while catching a cricket ball, airbags, high-jump cushions) reduces peak force <span class="note-formula">F</span>!</p>
        </div>

        <h2>3. Newton's Third Law & Conservation of Momentum</h2>
        <table>
          <thead>
            <tr>
              <th>Law / Principle</th>
              <th>Mathematical Form</th>
              <th>Real-World Applications</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Newton's 1st Law</td>
              <td><span class="note-formula">F_net = 0 &hArr; a = 0</span></td>
              <td>Seatbelts, dusting carpets by beating, coin-card trick</td>
            </tr>
            <tr>
              <td>Newton's 2nd Law</td>
              <td><span class="note-formula">F = ma = &Delta;p / &Delta;t</span></td>
              <td>Catching fast cricket ball, padded dashboards, karate chop</td>
            </tr>
            <tr>
              <td>Newton's 3rd Law</td>
              <td><span class="note-formula">F_AB = &minus;F_BA</span></td>
              <td>Walking, boat moving back when jumping ashore, rocket propulsion</td>
            </tr>
            <tr>
              <td>Conservation of Momentum</td>
              <td><span class="note-formula">m1u1 + m2u2 = m1v1 + m2v2</span></td>
              <td>Gun recoil, jet exhaust, billiard ball collisions (when <span class="note-formula">F_ext = 0</span>)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Step-by-Step Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Force & Impulse on a Hammer</span>
          <p><strong>Problem:</strong> A <span class="note-formula">500 g</span> hammer moving at <span class="note-formula">50 m/s</span> strikes a nail and stops in <span class="note-formula">0.01 s</span>. Find the retarding force exerted by the nail on the hammer.</p>
          <ol>
            <li>Mass <span class="note-formula">m = 500 g = 0.5 kg</span>; <span class="note-formula">u = 50 m/s</span>; <span class="note-formula">v = 0</span>; <span class="note-formula">t = 0.01 s</span>.</li>
            <li><span class="note-formula">F = m(v &minus; u)/t = 0.5(0 &minus; 50) / 0.01 = -25 / 0.01 = -2500 N</span>.</li>
            <li>Magnitude of opposing force = <strong>2500 N</strong>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Recoil Velocity of a Rifle</span>
          <p><strong>Problem:</strong> A bullet of mass <span class="note-formula">20 g</span> is fired horizontally with velocity <span class="note-formula">150 m/s</span> from a pistol of mass <span class="note-formula">2 kg</span>. Calculate the recoil velocity of the pistol.</p>
          <ol>
            <li>Bullet mass <span class="note-formula">m1 = 0.02 kg</span>, <span class="note-formula">v1 = +150 m/s</span>; Pistol mass <span class="note-formula">m2 = 2 kg</span>.</li>
            <li>Initial total momentum = <span class="note-formula">0</span> (both at rest before firing).</li>
            <li>By conservation of momentum: <span class="note-formula">m1v1 + m2v2 = 0</span> &rArr; <span class="note-formula">(0.02)(150) + 2(v2) = 0</span> &rArr; <span class="note-formula">3 + 2v2 = 0</span> &rArr; <span class="note-formula">v2 = -1.5 m/s</span> (opposite to bullet).</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Inelastic Collision of Two Trolleys</span>
          <p><strong>Problem:</strong> A <span class="note-formula">4 kg</span> cart moving at <span class="note-formula">5 m/s</span> collides and sticks to a stationary <span class="note-formula">6 kg</span> cart. Find their common velocity after collision.</p>
          <p><strong>Solution:</strong> <span class="note-formula">m1u1 + m2u2 = (m1 + m2)v</span> &rArr; <span class="note-formula">(4 &times; 5) + (6 &times; 0) = (4 + 6)v</span> &rArr; <span class="note-formula">20 = 10v</span> &rArr; <span class="note-formula">v = 2 m/s</span>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Why Action & Reaction Don't Cancel:</strong> Action and reaction are equal and opposite, yet they do NOT cancel because they act on <strong>two different bodies</strong>!</li>
            <li><strong>Inertia depends only on mass:</strong> A stationary truck has far greater inertia than a speeding bicycle because mass determines inertia.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A 10 g bullet is fired at 200 m/s from a 2 kg gun. What is the magnitude of the recoil velocity of the gun?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.5 m/s" },
            { id: "b", text: "1.0 m/s" },
            { id: "c", text: "2.0 m/s" },
            { id: "d", text: "4.0 m/s" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "m1 = 0.01 kg, v1 = 200 m/s, m2 = 2 kg. By conservation of momentum: 0.01 * 200 + 2 * v2 = 0 => v2 = -2 / 2 = -1.0 m/s (magnitude 1.0 m/s).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A goalkeeper pulls his hands backwards while catching a fast-moving football primarily to:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Increase the change in momentum of the ball" },
            { id: "b", text: "Increase the time of impact and thereby reduce the force exerted on his hands" },
            { id: "c", text: "Reduce the mass of the ball" },
            { id: "d", text: "Cancel Newton's third law reaction" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "From F = Δp / Δt, increasing the stopping time Δt decreases the average impact force F for the same change in momentum.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Action and reaction forces in Newton's third law always act on the same object and therefore cancel each other out.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Action and reaction always act on two different interacting bodies, so they never cancel one another.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following correctly illustrate inertia or Newton's laws of motion?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A heavy boulder has greater inertia than a cricket ball of the same size" },
            { id: "b", text: "Leaves detach when a tree branch is shaken due to inertia of rest" },
            { id: "c", text: "Linear momentum has SI unit kg·m/s" },
            { id: "d", text: "Unbalanced force is required to maintain uniform velocity in deep space" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Inertia depends on mass, shaken leaves resist motion due to inertia of rest, and momentum unit is kg·m/s. By Newton's 1st law, zero net force is needed to maintain uniform velocity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When a hanging carpet is beaten with a stick, dust particles fall out, and when a moving bus brakes abruptly, standing passengers lean forward. Which two types of inertia do these events illustrate respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inertia of motion; Inertia of direction" },
            { id: "b", text: "Inertia of direction; Inertia of rest" },
            { id: "c", text: "Both show only unbalanced friction" },
            { id: "d", text: "Inertia of rest (dust stays at rest); Inertia of motion (upper body continues moving forward)" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Beating moves the carpet backward while dust stays at rest due to inertia of rest; braking stops the feet while the upper body stays moving forward due to inertia of motion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A 500 g hammer moving at 50 m/s strikes a nail and comes to rest in 0.01 s. What is the magnitude of the retarding force exerted by the nail on the hammer?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "250 N" },
            { id: "b", text: "500 N" },
            { id: "c", text: "2500 N" },
            { id: "d", text: "25000 N" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "m = 0.5 kg, u = 50 m/s, v = 0, t = 0.01 s. F = m(v - u)/t = 0.5(0 - 50)/0.01 = -25 / 0.01 = -2500 N, giving magnitude 2500 N.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A 4 kg laboratory trolley moving at 5 m/s collides and sticks together with a stationary 6 kg trolley on a frictionless track. What is their common velocity right after the collision?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2.0 m/s" },
            { id: "b", text: "3.3 m/s" },
            { id: "c", text: "2.5 m/s" },
            { id: "d", text: "5.0 m/s" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "By conservation of momentum (F_ext = 0): m1*u1 + m2*u2 = (m1 + m2)*v => (4 × 5) + (6 × 0) = (4 + 6)v => 20 = 10v => v = 2.0 m/s.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A heavy stationary freight truck possesses far greater inertia than a fast-moving light bicycle because inertia is determined by mass rather than speed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Mass is the sole quantitative measure of translational inertia.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements and applications of Newton's Laws of Motion:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Newton's Second Law yields F = ma = Δp/Δt, where 1 N = 1 kg × 1 m/s^2" },
            { id: "b", text: "Car airbags and high-jump cushions lengthen impact duration Δt to reduce peak force on the body" },
            { id: "c", text: "Stepping forward onto a shore pushes an unmoored rowing boat backward via Newton's Third Law" },
            { id: "d", text: "Mud flies off a spinning tyre directly toward the wheel's centre" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are accurate; mud flies off tangentially (not radially inward) due to inertia of direction.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Work, Energy, and Simple Machines",
      description:
        "Ch. 7 — Scientific definition of work, positive/negative/zero work, kinetic and potential energy derivations, conservation of mechanical energy, power, commercial energy unit (kWh), and simple machines (MA, VR, efficiency).",
      htmlContent: `
        <h2>1. Scientific Meaning of Work</h2>
        <p>In physics, work is done only when a <strong>force produces displacement</strong> along a non-perpendicular line:</p>
        <p><span class="note-formula">W = F &middot; s &middot; cos(&theta;)</span> (SI unit: <strong>Joule (J)</strong>, where <span class="note-formula">1 J = 1 N &times; 1 m</span>).</p>
        <table>
          <thead>
            <tr>
              <th>Type of Work</th>
              <th>Angle &theta; between F &amp; s</th>
              <th>Sign &amp; Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Positive Work</td>
              <td><span class="note-formula">0&deg; &le; &theta; &lt; 90&deg;</span></td>
              <td><span class="note-formula">+Fs</span> (gravity doing work on a falling apple)</td>
            </tr>
            <tr>
              <td>Zero Work</td>
              <td><span class="note-formula">&theta; = 90&deg;</span> or <span class="note-formula">s = 0</span></td>
              <td>Porter carrying suitcase horizontally; centripetal force in circular orbit; pushing a rigid wall</td>
            </tr>
            <tr>
              <td>Negative Work</td>
              <td><span class="note-formula">90&deg; &lt; &theta; &le; 180&deg;</span></td>
              <td><span class="note-formula">-Fs</span> (friction opposing sliding box; gravity on ball thrown upward)</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Kinetic Energy, Potential Energy & Conservation Law</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Derivation of Kinetic Energy & Potential Energy</span>
          <ul>
            <li><strong>Kinetic Energy (KE):</strong> Work done accelerating mass <span class="note-formula">m</span> from rest (<span class="note-formula">u = 0</span>) to speed <span class="note-formula">v</span> over distance <span class="note-formula">s</span>: Since <span class="note-formula">v<sup>2</sup> = 0 + 2as</span> &rArr; <span class="note-formula">as = v<sup>2</sup>/2</span>, <span class="note-formula">W = Fs = m(as) = &frac12;mv<sup>2</sup></span>.</li>
            <li><strong>Gravitational Potential Energy (PE):</strong> Work done lifting mass <span class="note-formula">m</span> steadily to height <span class="note-formula">h</span> against gravity: <span class="note-formula">PE = mgh</span>.</li>
            <li><strong>Law of Conservation of Energy:</strong> Energy can neither be created nor destroyed; for a freely falling body without air drag, <span class="note-formula">KE + PE = &frac12;mv<sup>2</sup> + mgh = constant</span> at every point!</li>
          </ul>
        </div>

        <h2>3. Power, Commercial Unit & Simple Machines</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Power & Simple Machine Parameters</span>
          <ul>
            <li><strong>Power:</strong> Rate of doing work, <span class="note-formula">P = W / t = F &middot; v</span> (SI unit: <strong>watt (W)</strong> = <span class="note-formula">1 J/s</span>; <span class="note-formula">1 kW = 1000 W</span>).</li>
            <li><strong>Commercial Unit (1 unit = 1 kWh):</strong> <span class="note-formula">1 kWh = 1000 W &times; 3600 s = 3.6 &times; 10<sup>6</sup> J</span>.</li>
            <li><strong>Simple Machines</strong> (levers, pulleys, inclined planes, wheel &amp; axle):
              <ul>
                <li>Mechanical Advantage: <span class="note-formula">MA = Load (L) / Effort (E)</span></li>
                <li>Velocity Ratio: <span class="note-formula">VR = Displacement of Effort (d_E) / Displacement of Load (d_L)</span></li>
                <li>Efficiency: <span class="note-formula">&eta; = (Work Output / Work Input) &times; 100% = (MA / VR) &times; 100%</span> (always &lt; 100% in real machines due to friction).</li>
              </ul>
            </li>
          </ul>
        </div>

        <h2>4. Step-by-Step Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Work-Energy Theorem on a Car</span>
          <p><strong>Problem:</strong> Calculate the work required to increase the velocity of a <span class="note-formula">1500 kg</span> car from <span class="note-formula">36 km/h</span> to <span class="note-formula">72 km/h</span>.</p>
          <ol>
            <li><span class="note-formula">u = 36 &times; 5/18 = 10 m/s</span>; <span class="note-formula">v = 72 &times; 5/18 = 20 m/s</span>.</li>
            <li><span class="note-formula">W = &Delta;KE = &frac12;m(v<sup>2</sup> &minus; u<sup>2</sup>) = &frac12;(1500)(400 &minus; 100) = 750 &times; 300 = 225,000 J = 225 kJ</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Household Electricity Bill</span>
          <p><strong>Problem:</strong> An electric heater rated <span class="note-formula">1500 W</span> is operated for <span class="note-formula">4 hours</span> daily in April (30 days). Find the energy consumed in kWh and the cost at ₹6 per unit.</p>
          <ol>
            <li>Power <span class="note-formula">P = 1500 W = 1.5 kW</span>; Total time = <span class="note-formula">4 &times; 30 = 120 h</span>.</li>
            <li>Energy = <span class="note-formula">1.5 kW &times; 120 h = 180 kWh = 180 units</span>.</li>
            <li>Cost = <span class="note-formula">180 &times; ₹6 = ₹1080</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Inclined Plane & Pulley Efficiency</span>
          <p><strong>Problem:</strong> A machine with Velocity Ratio <span class="note-formula">5</span> lifts a load of <span class="note-formula">400 N</span> using an effort of <span class="note-formula">100 N</span>. Find its Mechanical Advantage and Efficiency.</p>
          <ol>
            <li><span class="note-formula">MA = Load / Effort = 400 / 100 = 4</span>.</li>
            <li><span class="note-box-formula">Efficiency <span class="note-formula">&eta; = (MA / VR) &times; 100% = (4 / 5) &times; 100% = 80%</span></span> (20% lost to friction).</li>
          </ol>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Watt vs kWh:</strong> Watt (W) or kW measures <strong>Power</strong> (rate), whereas kilowatt-hour (kWh) measures <strong>Energy</strong>!</li>
            <li><strong>Simple Machines never multiply work:</strong> They can multiply force (MA &gt; 1) only by increasing effort distance, never creating extra energy.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Work, Energy & Simple Machines — Formula Sheet",
          description: "Quick exam sheet for Work, KE, PE, Power, kWh, and MA/VR/Efficiency.",
          htmlContent: `
            <h2>Work, Energy & Simple Machines Quick Reference</h2>
            <ul>
              <li><span class="note-formula">W = Fs cos(&theta;)</span> (1 J = 1 N&middot;m)</li>
              <li><span class="note-formula">KE = &frac12;mv<sup>2</sup></span> | <span class="note-formula">PE = mgh</span> | <span class="note-formula">W_net = &Delta;KE</span></li>
              <li><span class="note-formula">P = W/t</span> (1 W = 1 J/s) | <span class="note-formula">1 kWh = 3.6 &times; 10<sup>6</sup> J</span></li>
              <li><span class="note-formula">MA = L/E</span> | <span class="note-formula">VR = d_E/d_L</span> | <span class="note-formula">&eta; = (MA/VR) &times; 100%</span></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A boy carries a 15 kg school bag horizontally along a flat road for 200 m at constant speed. How much work is done by gravity on the bag?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3000 J" },
            { id: "b", text: "29400 J" },
            { id: "c", text: "0 J" },
            { id: "d", text: "150 J" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Gravity acts vertically downward while displacement is horizontal (θ = 90°). Since cos 90° = 0, W = F·s·cos 90° = 0 J.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A machine has a velocity ratio of 4 and lifts a 600 N crate when an effort of 200 N is applied. What is its efficiency?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "50%" },
            { id: "b", text: "66.7%" },
            { id: "c", text: "75%" },
            { id: "d", text: "80%" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "MA = Load / Effort = 600 / 200 = 3. Efficiency η = (MA / VR) × 100% = (3 / 4) × 100% = 75%.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "One kilowatt-hour (1 kWh) is a unit of electrical power equal to 1000 watts.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Kilowatt-hour (kWh) is a commercial unit of energy (1 kWh = 3.6 × 10^6 J), whereas kilowatt (kW) is a unit of power.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements for a stone of mass m dropped freely from rest from height h (neglecting air resistance):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "At the top, total mechanical energy equals mgh" },
            { id: "b", text: "Halfway down (at height h/2), kinetic energy equals potential energy" },
            { id: "c", text: "Just before hitting the ground, all potential energy has converted to kinetic energy" },
            { id: "d", text: "Total mechanical energy decreases as the stone accelerates downward" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "By conservation of mechanical energy, KE + PE = mgh stays constant throughout free fall. At h/2, PE = mgh/2 so KE = mgh/2 as well.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When a wooden crate slides 5 m forward across a rough floor, what sign does the work done by kinetic friction carry, and why?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Positive, because friction moves the crate forward" },
            { id: "b", text: "Negative (-Fs), because friction acts opposite to displacement at angle 180 deg" },
            { id: "c", text: "Zero, because friction acts perpendicular to the floor" },
            { id: "d", text: "Infinite, because rough floors stop motion" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In W = F * s * cos(theta), friction opposes displacement so theta = 180 deg and cos(180 deg) = -1, giving negative work (-Fs).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Calculate the net work required to increase the velocity of a 1500 kg car from 36 km/h to 72 km/h on a horizontal road:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "75 kJ" },
            { id: "b", text: "150 kJ" },
            { id: "c", text: "225 kJ" },
            { id: "d", text: "300 kJ" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "u = 36*(5/18) = 10 m/s and v = 72*(5/18) = 20 m/s. Work = ΔKE = 1/2 * m * (v^2 - u^2) = 1/2 * 1500 * (400 - 100) = 225,000 J = 225 kJ.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An electric room heater rated 1500 W operates for 4 hours daily during the 30 days of April. How many commercial units (kWh) are consumed, and what is the cost at ₹6 per unit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "180 units; ₹1,080" },
            { id: "b", text: "18 units; ₹108" },
            { id: "c", text: "1800 units; ₹10,800" },
            { id: "d", text: "150 units; ₹900" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "P = 1.5 kW, total time = 4 × 30 = 120 h. Energy = 1.5 × 120 = 180 kWh = 180 units. Total bill = 180 × ₹6 = ₹1,080.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A real-world simple machine experiencing friction can achieve over 100% mechanical efficiency by multiplying total work output.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Machines can multiply force (MA > 1) by increasing effort distance, never work; friction ensures real efficiency is always < 100%.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL mathematically valid relations and unit equivalences for Work, Energy, Power, and Machines:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1 kilowatt-hour (1 kWh) equals 3.6 × 10^6 Joules" },
            { id: "b", text: "Mechanical Advantage MA = Load / Effort, and Efficiency η = (MA / VR) × 100%" },
            { id: "c", text: "Power P = W / t = F · v with SI unit Watt (1 J/s)" },
            { id: "d", text: "Raising a stationary block to height h stores Kinetic Energy equal to mgh" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are exact. Height h against gravity stores Gravitational Potential Energy (PE = mgh), not Kinetic Energy.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Journey Inside the Atom",
      description:
        "Ch. 8 — Discovery of subatomic particles, Thomson, Rutherford's alpha-scattering experiment and Bohr's quantized shells, electronic configuration (2n^2 rule), valency, isotopes, and isobars.",
      htmlContent: `
        <h2>1. Discovery of Subatomic Particles</h2>
        <p>Dalton's indivisible atom gave way to subatomic structure through discharge-tube and radioactivity experiments:</p>
        <table>
          <thead>
            <tr>
              <th>Particle</th>
              <th>Discoverer</th>
              <th>Relative Charge</th>
              <th>Relative Mass</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Electron (e<sup>-</sup>)</strong></td>
              <td>J. J. Thomson (1897)</td>
              <td><span class="note-formula">-1</span></td>
              <td><span class="note-formula">~1/1836 u</span> (negligible)</td>
              <td>Orbits outside nucleus</td>
            </tr>
            <tr>
              <td><strong>Proton (p<sup>+</sup>)</strong></td>
              <td>E. Goldstein / Rutherford</td>
              <td><span class="note-formula">+1</span></td>
              <td><span class="note-formula">1 u</span></td>
              <td>Inside nucleus</td>
            </tr>
            <tr>
              <td><strong>Neutron (n<sup>0</sup>)</strong></td>
              <td>James Chadwick (1932)</td>
              <td><span class="note-formula">0</span> (neutral)</td>
              <td><span class="note-formula">1 u</span></td>
              <td>Inside nucleus (absent in <sup>1</sup>H)</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Evolution of Atomic Models</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">From Plum Pudding to Bohr's Discrete Orbits</span>
          <ul>
            <li><strong>Thomson's Model:</strong> Atom as a positively charged sphere with embedded electrons ("plum pudding"). Explained neutrality, failed scattering tests.</li>
            <li><strong>Rutherford's Gold-Foil (&alpha;-scattering) Experiment:</strong>
              <ul>
                <li>Most &alpha;-particles passed straight &rarr; Most of atom is <strong>empty space</strong>.</li>
                <li>Few deflected by small angles &rarr; Positive charge occupies tiny space.</li>
                <li>1 in ~12,000 rebounded 180&deg; &rarr; Entire positive charge &amp; mass concentrated in a dense central <strong>nucleus</strong> (~10<sup>-5</sup> times atom radius).</li>
                <li><em>Drawback:</em> Classical physics predicted accelerating orbiting electrons should radiate energy and spiral into the nucleus.</li>
              </ul>
            </li>
            <li><strong>Niels Bohr's Model (1913):</strong> Electrons revolve only in fixed discrete <strong>energy shells (K, L, M, N / n = 1, 2, 3, 4)</strong> without radiating energy.</li>
          </ul>
        </div>

        <h2>3. Electronic Configuration, Valency, Isotopes & Isobars</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Bohr–Bury Filling Rules & Nuclear Numbers</span>
          <ul>
            <li>Maximum electrons in shell <span class="note-formula">n</span> = <span class="note-formula">2n<sup>2</sup></span> (K=2, L=8, M=18, N=32).</li>
            <li>The outermost (valence) shell cannot hold more than <strong>8 electrons</strong> (octet rule, 2 for K-shell).</li>
            <li><strong>Atomic Number (Z):</strong> Number of protons = electrons in neutral atom.</li>
            <li><strong>Mass Number (A):</strong> Total nucleons = <span class="note-formula">Z + N</span> (protons + neutrons).</li>
            <li><strong>Valency:</strong> Combining capacity. If valence electrons &le; 4, Valency = valence electrons; if &gt; 4, Valency = <span class="note-formula">8 &minus; valence electrons</span>.</li>
            <li><strong>Isotopes:</strong> Same <span class="note-formula">Z</span>, different <span class="note-formula">A</span> (same chemical properties, different physical mass) — e.g., <span class="note-formula"><sup>35</sup>Cl, <sup>37</sup>Cl</span>; U-235 (nuclear fuel); Co-60 (cancer therapy); I-131 (goitre).</li>
            <li><strong>Isobars:</strong> Different <span class="note-formula">Z</span>, same <span class="note-formula">A</span> — e.g., Argon-40 (Z=18) and Calcium-40 (Z=20).</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Configuration, Nucleons & Valency</span>
          <p><strong>Problem:</strong> An element X is represented as <span class="note-formula"><sup>27</sup><sub>13</sub>X</span>. Find protons, neutrons, electrons, shell configuration, and valency.</p>
          <ol>
            <li>Protons (<span class="note-formula">Z</span>) = <strong>13</strong>; Electrons (neutral atom) = <strong>13</strong>.</li>
            <li>Neutrons = <span class="note-formula">A &minus; Z = 27 &minus; 13 = 14</span>.</li>
            <li>Configuration: <strong>K=2, L=8, M=3</strong>.</li>
            <li>Since valence electrons = 3 (&le; 4), Valency = <strong>3</strong> (Aluminium, Al<sup>3+</sup>).</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Average Atomic Mass of Chlorine Isotopes</span>
          <p><strong>Problem:</strong> Chlorine occurs naturally as <span class="note-formula"><sup>35</sup>Cl</span> (75%) and <span class="note-formula"><sup>37</sup>Cl</span> (25%). Calculate its average atomic mass.</p>
          <p><strong>Solution:</strong> <span class="note-formula">Average mass = 35(75/100) + 37(25/100) = 26.25 + 9.25 = 35.5 u</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Valency of Oxide & Noble Gas</span>
          <p><strong>Problem:</strong> Compare the valencies of Oxygen (Z = 8) and Neon (Z = 10).</p>
          <p><strong>Solution:</strong> Oxygen has configuration (2, 6) &rarr; needs 2 electrons to complete octet &rArr; Valency = <span class="note-formula">8 &minus; 6 = 2</span>. Neon has (2, 8) &rarr; complete octet &rArr; Valency = <strong>0</strong> (chemically inert).</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li>Never put 9 electrons into the M-shell of Potassium (Z=19) or Calcium (Z=20) directly: because the outermost shell holds at most 8, Potassium is <span class="note-formula">(2, 8, 8, 1)</span> and Calcium is <span class="note-formula">(2, 8, 8, 2)</span>!</li>
            <li>The Hydrogen-1 protium atom (<span class="note-formula"><sup>1</sup><sub>1</sub>H</span>) has <strong>zero neutrons</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the correct Bohr electronic configuration and valency of Sulphur (Atomic number Z = 16)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2, 8, 6 and valency 6" },
            { id: "b", text: "2, 8, 6 and valency 2" },
            { id: "c", text: "2, 6, 8 and valency 2" },
            { id: "d", text: "2, 8, 8 and valency 0" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "With 16 electrons, K=2, L=8, M=6. Because the valence shell has 6 electrons (> 4), valency = 8 - 6 = 2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Naturally occurring bromine consists of 50% Br-79 and 50% Br-81 isotopes (approx.). What is its average atomic mass?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "79.5 u" },
            { id: "b", text: "80.0 u" },
            { id: "c", text: "80.5 u" },
            { id: "d", text: "160.0 u" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Average mass = 79(0.5) + 81(0.5) = 39.5 + 40.5 = 80.0 u.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Argon-40 (Z = 18) and Calcium-40 (Z = 20) are examples of isotopes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. They have different atomic numbers (18 vs 20) and the same mass number (40), making them isobars—not isotopes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which conclusions came directly from Rutherford's gold-foil alpha-scattering experiment?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Most of the space inside an atom is empty" },
            { id: "b", text: "The positive charge and mass are concentrated in a tiny dense nucleus" },
            { id: "c", text: "The nucleus is much smaller than the overall atomic radius" },
            { id: "d", text: "Electrons revolve in quantized energy shells without radiating energy" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are Rutherford's conclusions. Discrete quantized non-radiating orbits were introduced later by Niels Bohr.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which neutral subatomic particle was discovered by James Chadwick in 1932 and is completely absent in a Hydrogen-1 (protium) atom?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Electron" },
            { id: "b", text: "Proton" },
            { id: "c", text: "Neutron" },
            { id: "d", text: "Alpha particle" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "James Chadwick discovered the uncharged neutron (mass ~1 u) in 1932; ordinary protium (1_1 H) has 1 proton and 0 neutrons.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Chlorine occurs naturally as 75% Cl-35 and 25% Cl-37. Separately, an atom X has atomic number Z = 13 and mass number A = 27. Find Chlorine's average atomic mass and the neutron count and valency of X respectively:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "36.0 u; 13 neutrons, valency 5" },
            { id: "b", text: "35.5 u; 14 neutrons, valency 3" },
            { id: "c", text: "35.5 u; 27 neutrons, valency 3" },
            { id: "d", text: "36.5 u; 14 neutrons, valency 1" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Cl average mass = 35(0.75) + 37(0.25) = 26.25 + 9.25 = 35.5 u. For X (Aluminium), neutrons = 27 − 13 = 14, configuration is (2, 8, 3), giving valency 3.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Potassium (Z = 19) has electronic configuration (2, 8, 8, 1) instead of (2, 8, 9), even though the M-shell (n = 3) has maximum formula capacity 2(3)^2 = 18. Reason (R): By Bohr–Bury rules, the outermost shell cannot hold more than 8 electrons, so the 19th electron opens the N-shell before the M-shell expands beyond 8.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Both statements are accurate: the outermost valence limit of 8 electrons forces Potassium into (2, 8, 8, 1) and Calcium into (2, 8, 8, 2).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In Rutherford's gold-foil experiment, about 1 in every 12,000 alpha particles rebounded by 180 deg, revealing that positive charge and mass occupy a tiny, dense central nucleus.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Most alpha particles passed straight through empty space, while rare direct rebounds pinpointed a dense positive nucleus.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements about atomic structure, valency, and isotope applications:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Isotopes share the same atomic number Z and chemical properties, differing in neutron count and mass number A" },
            { id: "b", text: "Cobalt-60 is used in cancer radiation therapy, and Iodine-131 is used in treating goitre" },
            { id: "c", text: "Neon (Z = 10, configuration 2, 8) has a full octet and valency 0" },
            { id: "d", text: "A proton carries relative charge -1 and orbits outside the atomic nucleus" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are correct. Protons carry +1 charge and reside inside the nucleus, while electrons (-1) orbit outside.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Atomic Foundations of Matter",
      description:
        "Ch. 9 — Laws of chemical combination, Dalton's atomic theory, atoms, molecules, polyatomic ions, criss-cross chemical formulas, molecular/formula unit mass, mole concept, and balancing chemical equations.",
      htmlContent: `
        <h2>1. Laws of Chemical Combination</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Pillars of Quantitative Chemistry</span>
          <ul>
            <li><strong>Law of Conservation of Mass (Lavoisier):</strong> Mass is neither created nor destroyed in a chemical reaction (<span class="note-formula">Total mass of reactants = Total mass of products</span>).</li>
            <li><strong>Law of Constant Proportions (Proust):</strong> A pure chemical compound always contains the same elements combined in a fixed proportion by mass (e.g., in H<sub>2</sub>O, H : O mass ratio is always <span class="note-formula">2 : 16 = 1 : 8</span>).</li>
          </ul>
        </div>

        <h2>2. Molecules, Ions, Valencies & Criss-Cross Formulas</h2>
        <p><strong>Atomicity</strong> is the number of atoms in one molecule: Monoatomic (He, Ar), Diatomic (H<sub>2</sub>, O<sub>2</sub>, N<sub>2</sub>, Cl<sub>2</sub>), Tetra-atomic (P<sub>4</sub>), Polyatomic (S<sub>8</sub>).</p>
        <table>
          <thead>
            <tr>
              <th>Cation (Positive Ion)</th>
              <th>Charge</th>
              <th>Anion / Polyatomic Ion</th>
              <th>Charge</th>
              <th>Resulting Compound Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sodium (<span class="note-formula">Na<sup>+</sup></span>)</td>
              <td>+1</td>
              <td>Carbonate (<span class="note-formula">CO<sub>3</sub><sup>2-</sup></span>)</td>
              <td>-2</td>
              <td><span class="note-formula">Na<sub>2</sub>CO<sub>3</sub></span></td>
            </tr>
            <tr>
              <td>Calcium (<span class="note-formula">Ca<sup>2+</sup></span>)</td>
              <td>+2</td>
              <td>Hydroxide (<span class="note-formula">OH<sup>-</sup></span>)</td>
              <td>-1</td>
              <td><span class="note-formula">Ca(OH)<sub>2</sub></span></td>
            </tr>
            <tr>
              <td>Aluminium (<span class="note-formula">Al<sup>3+</sup></span>)</td>
              <td>+3</td>
              <td>Sulphate (<span class="note-formula">SO<sub>4</sub><sup>2-</sup></span>)</td>
              <td>-2</td>
              <td><span class="note-formula">Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub></span></td>
            </tr>
            <tr>
              <td>Ammonium (<span class="note-formula">NH<sub>4</sub><sup>+</sup></span>)</td>
              <td>+1</td>
              <td>Nitrate (<span class="note-formula">NO<sub>3</sub><sup>-</sup></span>)</td>
              <td>-1</td>
              <td><span class="note-formula">NH<sub>4</sub>NO<sub>3</sub></span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Molecular Mass, The Mole & Balanced Equations</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">The Mole Highway</span>
          <p><span class="note-formula">1 mole = 6.022 &times; 10<sup>23</sup> particles (N_A, Avogadro constant) = Molar Mass in grams (M)</span></p>
          <ul>
            <li>Number of moles: <span class="note-formula">n = Given mass (m) / Molar mass (M) = Given particles (N) / N_A</span></li>
            <li><strong>Balanced Chemical Equations:</strong> Must obey Conservation of Mass by adjusting stoichiometric coefficients (never subscripts!) so atoms of every element are equal on both sides:
              <br/><span class="note-formula">2H<sub>2</sub> + O<sub>2</sub> &rarr; 2H<sub>2</sub>O</span> &nbsp;|&nbsp; <span class="note-formula">2Mg + O<sub>2</sub> &rarr; 2MgO</span> &nbsp;|&nbsp; <span class="note-formula">3Fe + 4H<sub>2</sub>O &rarr; Fe<sub>3</sub>O<sub>4</sub> + 4H<sub>2</sub></span>
            </li>
          </ul>
        </div>

        <h2>4. Step-by-Step Worked Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Conservation of Mass & Constant Proportions</span>
          <p><strong>Problem:</strong> When <span class="note-formula">3.0 g</span> of carbon burns in <span class="note-formula">8.0 g</span> of oxygen, <span class="note-formula">11.0 g</span> of CO<sub>2</sub> forms. How much CO<sub>2</sub> forms when <span class="note-formula">3.0 g</span> of carbon burns in <span class="note-formula">50.0 g</span> of oxygen?</p>
          <p><strong>Solution:</strong> By Constant Proportions, 3 g of carbon reacts strictly with 8 g of oxygen to yield <strong>11.0 g of CO<sub>2</sub></strong>. The remaining <span class="note-formula">50 &minus; 8 = 42.0 g</span> of oxygen stays unreacted!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Molar Mass & Mole Calculations</span>
          <p><strong>Problem:</strong> Find the formula unit mass of <span class="note-formula">CaCl<sub>2</sub></span> and the number of moles and molecules in <span class="note-formula">88 g</span> of <span class="note-formula">CO<sub>2</sub></span>. (Atomic masses: Ca=40, Cl=35.5, C=12, O=16 u)</p>
          <ol>
            <li>Formula mass of <span class="note-formula">CaCl<sub>2</sub> = 40 + 2(35.5) = 111 u</span>.</li>
            <li>Molar mass of <span class="note-formula">CO<sub>2</sub> = 12 + 2(16) = 44 g/mol</span>.</li>
            <li>Moles in 88 g: <span class="note-formula">n = 88 / 44 = 2 moles</span>.</li>
            <li>Number of molecules = <span class="note-formula">2 &times; 6.022 &times; 10<sup>23</sup> = 1.2044 &times; 10<sup>24</sup> molecules</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Balancing Chemical Equations</span>
          <p><strong>Problem:</strong> Balance: <span class="note-formula">Al + H<sub>2</sub>SO<sub>4</sub> &rarr; Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + H<sub>2</sub></span></p>
          <ol>
            <li>Notice 2 Al and 3 SO<sub>4</sub> groups on the product side.</li>
            <li>Place coefficient 2 before Al and 3 before H<sub>2</sub>SO<sub>4</sub>.</li>
            <li>Now 6 H atoms on left require 3 H<sub>2</sub> on right: <span class="note-formula">2Al + 3H<sub>2</sub>SO<sub>4</sub> &rarr; Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 3H<sub>2</sub></span>.</li>
          </ol>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Parentheses in Polyatomic Ions:</strong> Write <span class="note-formula">Ca(OH)<sub>2</sub></span>, NEVER <span class="note-formula">CaOH<sub>2</sub></span>! Without brackets, the subscript 2 multiplies only H, not O.</li>
            <li><strong>Never alter subscripts when balancing:</strong> Changing <span class="note-formula">H<sub>2</sub>O</span> to <span class="note-formula">H<sub>2</sub>O<sub>2</sub></span> turns water into toxic hydrogen peroxide!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the correct chemical formula of Aluminium Sulphate formed from Al³⁺ and SO₄²⁻ ions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "AlSO₄" },
            { id: "b", text: "Al₂SO₄" },
            { id: "c", text: "Al₂(SO₄)₃" },
            { id: "d", text: "Al₃(SO₄)₂" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Criss-crossing the charges +3 (Al) and -2 (SO₄) gives 2 aluminium ions and 3 sulphate ions: Al₂(SO₄)₃.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How many moles are present in 54 g of water (H₂O)? (H = 1 u, O = 16 u)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 moles" },
            { id: "b", text: "3 moles" },
            { id: "c", text: "4 moles" },
            { id: "d", text: "1.5 moles" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Molar mass of H₂O = 2(1) + 16 = 18 g/mol. Moles n = 54 / 18 = 3 moles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When balancing a chemical equation, you are allowed to change the subscripts inside a chemical formula to match atom counts.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Changing subscripts alters the chemical identity of the substance; only stoichiometric coefficients in front of formulas may be adjusted.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct statements regarding moles and chemical proportions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1 mole of any substance contains 6.022 × 10²³ elementary entities" },
            { id: "b", text: "In pure ammonia (NH₃), Nitrogen and Hydrogen combine in a fixed mass ratio of 14 : 3" },
            { id: "c", text: "The balanced equation for magnesium burning in oxygen is 2Mg + O₂ → 2MgO" },
            { id: "d", text: "A molecule of ozone (O₃) is diatomic" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Avogadro's constant is 6.022 × 10²³, NH₃ mass ratio is 14 : 3(1) = 14:3, and 2Mg + O₂ → 2MgO is balanced. Ozone (O₃) is triatomic, not diatomic.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the atomicity (number of atoms per molecule) of elemental Phosphorus (P₄) and Sulphur (S₈) respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Monoatomic (1) and Diatomic (2)" },
            { id: "b", text: "Diatomic (2) and Tetra-atomic (4)" },
            { id: "c", text: "Triatomic (3) and Hexa-atomic (6)" },
            { id: "d", text: "Tetra-atomic (4) and Polyatomic (8)" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A single phosphorus molecule consists of 4 atoms (tetra-atomic, P₄), while elemental sulphur forms 8-atom ring molecules (polyatomic, S₈).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Calculate the formula unit mass of CaCl₂ and the number of CO₂ molecules present in 88 g of CO₂ (Atomic masses: Ca = 40, Cl = 35.5, C = 12, O = 16 u; N_A = 6.022 × 10²³):",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "75.5 u; 6.022 × 10²³ molecules" },
            { id: "b", text: "111 u; 1.2044 × 10²⁴ molecules" },
            { id: "c", text: "111 u; 3.011 × 10²³ molecules" },
            { id: "d", text: "115.5 u; 2.4088 × 10²⁴ molecules" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Formula unit mass of CaCl₂ = 40 + 2(35.5) = 111 u. Molar mass of CO₂ = 44 g/mol, so 88 g = 2 moles = 2 × 6.022 × 10²³ = 1.2044 × 10²⁴ molecules.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When 3.0 g of carbon burns in 8.0 g of oxygen, 11.0 g of CO₂ forms completely. How much CO₂ will form when 3.0 g of carbon is burnt in 50.0 g of oxygen, and which chemical law governs this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "53.0 g CO₂; Law of Conservation of Volume" },
            { id: "b", text: "22.0 g CO₂; Avogadro's Law" },
            { id: "c", text: "11.0 g CO₂ (42.0 g O₂ stays unreacted); Law of Constant Proportions" },
            { id: "d", text: "8.0 g CO₂; Law of Multiple Proportions" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "By Proust's Law of Constant Proportions, C and O combine strictly in a 3 : 8 mass ratio in CO₂, so 3 g C reacts only with 8 g O₂ to yield 11 g CO₂, leaving 42 g O₂ unreacted.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Writing Calcium Hydroxide as CaOH₂ without parentheses is chemically equivalent to Ca(OH)₂.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Without parentheses around the polyatomic hydroxide group (OH⁻), the subscript 2 multiplies only hydrogen, not oxygen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurately written chemical formulas and balanced equations:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ammonium nitrate formed from NH₄⁺ and NO₃⁻ has formula NH₄NO₃" },
            { id: "b", text: "Sodium carbonate formed from Na⁺ and CO₃²⁻ has formula Na₂CO₃" },
            { id: "c", text: "2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂ is completely balanced" },
            { id: "d", text: "3Fe + 2H₂O → Fe₃O₄ + 4H₂ is completely balanced" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are exact; option d is unbalanced because Fe₃O₄ contains 4 oxygen atoms and 4H₂ requires 4H₂O (3Fe + 4H₂O → Fe₃O₄ + 4H₂).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Sound Waves: Characteristics and Applications",
      description:
        "Ch. 10 — Production and propagation of longitudinal sound waves, wavelength/frequency/amplitude/speed, speed in different media, reflection (echo & reverberation), ultrasound applications, and human ear structure.",
      htmlContent: `
        <h2>1. Production & Propagation of Sound</h2>
        <p>Sound is produced by <strong>vibrating objects</strong> and travels as a <strong>longitudinal mechanical wave</strong>—meaning it requires a material medium (solid, liquid, or gas) and cannot travel through a vacuum. Particles oscillate parallel to wave propagation, creating alternating regions of high pressure/density (<strong>Compressions, C</strong>) and low pressure/density (<strong>Rarefactions, R</strong>).</p>

        <h2>2. Wave Characteristics & Speed Relation</h2>
        <table>
          <thead>
            <tr>
              <th>Characteristic</th>
              <th>Symbol &amp; SI Unit</th>
              <th>Physical Meaning &amp; Perception</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Wavelength</td>
              <td><span class="note-formula">&lambda;</span> (metre, m)</td>
              <td>Distance between two consecutive compressions (or rarefactions)</td>
            </tr>
            <tr>
              <td>Frequency</td>
              <td><span class="note-formula">f</span> or <span class="note-formula">&nu;</span> (Hertz, Hz)</td>
              <td>Oscillations per second (<span class="note-formula">f = 1/T</span>); determines <strong>Pitch</strong></td>
            </tr>
            <tr>
              <td>Amplitude</td>
              <td><span class="note-formula">A</span> (metre, m)</td>
              <td>Maximum disturbance from mean position; determines <strong>Loudness</strong> (<span class="note-formula">&prop; A<sup>2</sup></span>)</td>
            </tr>
            <tr>
              <td>Wave Speed</td>
              <td><span class="note-formula">v</span> (<span class="note-formula">m/s</span>)</td>
              <td><span class="note-formula">v = f &middot; &lambda;</span>; fastest in solids &gt; liquids &gt; gases; rises with temperature</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Reflection of Sound, Echo, Ultrasound & Human Ear</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Echo Condition & Reverberation Control</span>
          <ul>
            <li><strong>Persistence of Hearing:</strong> Human brain retains a sound impression for <span class="note-formula">0.1 s</span>.</li>
            <li><strong>Minimum Echo Distance:</strong> At speed <span class="note-formula">v = 344 m/s</span> (22&deg;C air), total round trip <span class="note-formula">2d = v &times; t = 344 &times; 0.1 = 34.4 m</span> &rArr; <span class="note-formula">d_min = 17.2 m</span>.</li>
            <li><strong>Reverberation:</strong> Excessive overlapping reflections in large halls; reduced using porous acoustic boards, heavy curtains, and cushioned seats.</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Audible Range, Ultrasound & Human Ear</span>
          <ul>
            <li><strong>Audible Range:</strong> <span class="note-formula">20 Hz to 20,000 Hz (20 kHz)</span>. Below 20 Hz = <strong>Infrasound</strong> (elephants, whales, earthquakes); above 20 kHz = <strong>Ultrasound</strong> (bats, dolphins).</li>
            <li><strong>Ultrasound Uses:</strong> Industrial flaw detection in metal blocks, echocardiography (ECG/ultrasound imaging), breaking kidney stones, cleaning spiral tubes, and <strong>SONAR</strong> (<span class="note-formula">2d = v &times; t</span>).</li>
            <li><strong>Human Ear:</strong> Outer ear (pinna collects waves &rarr; eardrum vibrates) &rarr; Middle ear (three tiny ossicles: hammer, anvil, stirrup amplify vibrations) &rarr; Inner ear (<strong>cochlea</strong> converts pressure variations to electrical signals sent via auditory nerve).</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Wavelength & Time Period</span>
          <p><strong>Problem:</strong> A sound wave has frequency <span class="note-formula">2 kHz</span> and wavelength <span class="note-formula">35 cm</span>. How long will it take to travel <span class="note-formula">1.4 km</span>?</p>
          <ol>
            <li><span class="note-formula">f = 2000 Hz</span>; <span class="note-formula">&lambda; = 0.35 m</span>; <span class="note-formula">d = 1400 m</span>.</li>
            <li>Speed <span class="note-formula">v = f&lambda; = 2000 &times; 0.35 = 700 m/s</span>.</li>
            <li>Time <span class="note-formula">t = d / v = 1400 / 700 = 2.0 s</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — SONAR Ocean Depth Calculation</span>
          <p><strong>Problem:</strong> A ship's SONAR emits an ultrasonic pulse that returns from the seabed after <span class="note-formula">3.42 s</span>. If sound travels at <span class="note-formula">1531 m/s</span> in seawater, find the sea depth.</p>
          <ol>
            <li>Total distance travelled by pulse = <span class="note-formula">2d = v &times; t = 1531 &times; 3.42 = 5236.02 m</span>.</li>
            <li>Seabed depth <span class="note-formula">d = 5236.02 / 2 = 2618.01 m &approx; 2.62 km</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Echo Between Two Cliffs</span>
          <p><strong>Problem:</strong> A person claps near a cliff and hears the echo after <span class="note-formula">2 s</span>. If speed of sound is <span class="note-formula">346 m/s</span>, how far is the cliff?</p>
          <p><strong>Solution:</strong> <span class="note-formula">d = (v &times; t)/2 = (346 &times; 2)/2 = 346 m</span>.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Forgetting the factor of 2 in Echo/SONAR:</strong> Sound travels to the reflector and back, so always use <span class="note-formula">2d = v &times; t</span>!</li>
            <li><strong>Pitch vs Loudness:</strong> Pitch depends on <em>frequency</em>; Loudness depends on <em>amplitude</em>. Increasing volume does NOT change the musical note's frequency.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A submarine sends a SONAR pulse downward and receives the reflected echo 4.0 s later. If the speed of sound in seawater is 1500 m/s, what is the depth of the sea?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1500 m" },
            { id: "b", text: "3000 m" },
            { id: "c", text: "6000 m" },
            { id: "d", text: "750 m" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Round-trip distance 2d = v * t = 1500 * 4.0 = 6000 m. Therefore depth d = 6000 / 2 = 3000 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a sound wave has a frequency of 500 Hz and travels at 340 m/s in air, what is its wavelength?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.68 m" },
            { id: "b", text: "1.47 m" },
            { id: "c", text: "170 m" },
            { id: "d", text: "0.34 m" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Using v = fλ, λ = v / f = 340 / 500 = 0.68 m.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Sound waves travel faster in air than in solid steel because air molecules are freer to move.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Sound travels fastest in solids (e.g., ~5960 m/s in steel) > liquids > gases (~344 m/s in air) because closely packed particles transmit mechanical vibrations much faster.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct statements about sound waves and hearing:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Human audible frequency range is approximately 20 Hz to 20,000 Hz" },
            { id: "b", text: "Pitch is determined by frequency, whereas loudness depends on amplitude" },
            { id: "c", text: "The cochlea in the inner ear converts vibrations into nerve impulses" },
            { id: "d", text: "Astronauts on the Moon can hear each other directly without radios" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Audible range is 20 Hz–20 kHz, pitch correlates with frequency, loudness with amplitude, and cochlea converts sound to electrical signals. Because the Moon lacks air, sound cannot propagate there.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How do a Compression (C) and a Rarefaction (R) differ as a longitudinal sound wave propagates through air?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Compression has lower pressure while Rarefaction has higher pressure" },
            { id: "b", text: "Compression is a region of high pressure and particle density, whereas Rarefaction is a region of low pressure and density" },
            { id: "c", text: "Compressions travel perpendicularly to the wave while Rarefactions travel in vacuum" },
            { id: "d", text: "Both regions carry zero pressure variation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Vibrating objects alternately crowd air molecules together (high-pressure compression) and pull them apart (low-pressure rarefaction).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A sound wave has a frequency of 2 kHz and a wavelength of 35 cm. How long will it take to travel a distance of 1.4 km?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2.0 s" },
            { id: "b", text: "0.5 s" },
            { id: "c", text: "4.0 s" },
            { id: "d", text: "20.0 s" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "f = 2000 Hz and lambda = 0.35 m give speed v = f * lambda = 2000 × 0.35 = 700 m/s. Time t = 1400 m / 700 m/s = 2.0 s.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: To hear a clear echo in 22 °C air (v = 344 m/s), a reflecting wall must stand at least 17.2 m away, while concert halls install porous acoustic boards and heavy curtains. What physical principle sets 17.2 m, and what defect do the acoustic panels control?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Persistence of vision (1 s); diffraction" },
            { id: "b", text: "Ultrasound threshold (20 kHz); resonance" },
            { id: "c", text: "Doppler shift; pitch lowering" },
            { id: "d", text: "Persistence of hearing (0.1 s -> 2d = 34.4 m => d = 17.2 m); excessive reverberation" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because our brain retains a sound for 0.1 s, distinct echoes need at least 34.4 m round-trip (17.2 m one way). Sound-absorbing curtains/boards damp excessive overlapping reverberations.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Waves with frequencies below 20 Hz (used by whales and elephants) are termed Ultrasound, whereas waves above 20,000 Hz are termed Infrasound.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Below 20 Hz is Infrasound (elephants, whales, earthquakes), whereas above 20,000 Hz is Ultrasound (bats, dolphins, SONAR).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements regarding ultrasound uses and human hearing mechanics:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ultrasound is used to detect cracks in metal blocks, perform echocardiography, and break kidney stones" },
            { id: "b", text: "Three tiny middle-ear bones—hammer, anvil, and stirrup—amplify eardrum vibrations" },
            { id: "c", text: "Increasing wave amplitude increases loudness (∝ A^2) without altering the sound's frequency/pitch" },
            { id: "d", text: "Sound travels faster through cold air than through warm air" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are accurate; speed of sound in a medium increases with rising temperature, not cooling.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Reproduction: How Life Continues",
      description:
        "Ch. 11 — Why reproduction ensures species continuity, DNA copying and variation, modes of asexual reproduction, sexual reproduction in flowering plants, and human reproductive system & adolescent health.",
      htmlContent: `
        <h2>1. Why Do Organisms Reproduce? DNA Copying & Variation</h2>
        <p>Unlike nutrition or respiration, reproduction is not essential for an individual's immediate survival, yet it is vital for <strong>species continuity</strong> across generations. Before a cell divides, it duplicates its <strong>DNA</strong> (blueprint of body design). Minor biochemical copying inaccuracies create <strong>variations</strong>—the raw material that lets some individuals survive sudden environmental shifts (such as rising temperatures or antibiotics).</p>

        <h2>2. Modes of Asexual vs Sexual Reproduction</h2>
        <table>
          <thead>
            <tr>
              <th>Mode</th>
              <th>Mechanism &amp; Key Feature</th>
              <th>Representative Organisms</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Binary / Multiple Fission</td>
              <td>Parent splits into 2 (binary) or many (multiple) daughter cells</td>
              <td><em>Amoeba</em>, <em>Leishmania</em> (binary); <em>Plasmodium</em> (multiple)</td>
            </tr>
            <tr>
              <td>Budding</td>
              <td>Outgrowth (bud) develops via repeated cell division and detaches</td>
              <td><em>Hydra</em>, <em>Yeast</em></td>
            </tr>
            <tr>
              <td>Fragmentation &amp; Regeneration</td>
              <td>Body breaks into pieces (fragmentation) or specialised cells regrow lost parts</td>
              <td><em>Spirogyra</em> (fragmentation); <em>Planaria</em> (regeneration)</td>
            </tr>
            <tr>
              <td>Spore Formation</td>
              <td>Thick-walled microscopic spores inside sporangia survive harsh conditions</td>
              <td><em>Rhizopus</em> (bread mould), ferns</td>
            </tr>
            <tr>
              <td>Vegetative Propagation</td>
              <td>New plants grow from root, stem, or leaf; preserves exact desirable traits</td>
              <td>Potato (eye buds), <em>Bryophyllum</em> (leaf buds), rose (stem cutting)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Sexual Reproduction in Flowering Plants</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Flower Anatomy, Pollination & Fertilisation</span>
          <ul>
            <li><strong>Stamen (Male):</strong> Anther (produces pollen grains) + Filament.</li>
            <li><strong>Pistil / Carpel (Female):</strong> Stigma (sticky pollen landing pad) + Style + Ovary (contains ovules with egg cell).</li>
            <li><strong>Pollination:</strong> Transfer of pollen from anther to stigma — <em>Self-pollination</em> (same flower/plant) vs <em>Cross-pollination</em> (wind, water, insects, birds between different plants of same species).</li>
            <li><strong>Fertilisation & Fruit Formation:</strong> Pollen tube grows down the style to the ovule; male gamete fuses with egg forming a diploid <strong>zygote</strong> &rarr; embryo. Post-fertilisation, the <strong>ovule becomes the seed</strong> and the <strong>ovary ripens into the fruit</strong>!</li>
          </ul>
        </div>

        <h2>4. Human Reproduction & Reproductive Health</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Human Reproductive System & Adolescence</span>
          <ul>
            <li><strong>Puberty Changes:</strong> Driven by testosterone (from testes, initiating sperm production) and oestrogen/progesterone (from ovaries, initiating ovulation and menstruation).</li>
            <li><strong>Male System:</strong> Paired <strong>testes</strong> (in cooler scrotum outside abdomen for sperm viability), vas deferens, seminal vesicles &amp; prostate gland (nourishing fluid), urethra.</li>
            <li><strong>Female System:</strong> Paired <strong>ovaries</strong> (produce ova), <strong>oviducts / Fallopian tubes</strong> (site of fertilisation), muscular <strong>uterus</strong> (implantation &amp; foetal development via nutrient-exchanging <strong>placenta</strong>). If unfertilised, uterine lining sheds monthly as <strong>menstruation</strong>.</li>
            <li><strong>Reproductive Health:</strong> Barrier methods (condoms) prevent both unwanted pregnancy and STIs (HIV-AIDS, syphilis, gonorrhoea); IUCDs (Copper-T) and oral pills prevent fertilisation/implantation.</li>
          </ul>
        </div>

        <h2>5. Worked Biological Analyses</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why Is Sexual Reproduction Better for Long-Term Survival?</span>
          <p><strong>Explanation:</strong> Asexual reproduction yields near-identical clones quickly, ideal in stable habitats. Sexual reproduction combines DNA from two distinct parents through meiosis and fertilisation, dramatically increasing <strong>genetic variation</strong> so populations adapt to new diseases or climate changes.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Role of Placenta in Human Pregnancy</span>
          <p><strong>Explanation:</strong> The disc-like <strong>placenta</strong> embeds in the uterine wall with finger-like villi on the embryo side surrounded by maternal blood spaces. It provides a large surface area for glucose and oxygen to diffuse from mother to foetus and removes CO<sub>2</sub> and nitrogenous wastes into maternal blood.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Tissue Culture & Grafting Advantage</span>
          <p><strong>Explanation:</strong> Seedless crops like banana, jasmine, and seedless grapes cannot reproduce via seeds. Vegetative propagation (grafting/cuttings) or micropropagation (tissue culture) allows rapid multiplication of disease-free, genetically uniform high-yield plants.</p>
        </div>

        <h2>6. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Pollination vs Fertilisation:</strong> Pollination is only pollen transfer onto the stigma; fertilisation is the actual nuclear fusion of male and female gametes inside the ovule!</li>
            <li><strong>Site of Human Fertilisation:</strong> Fertilisation occurs in the <strong>oviduct (Fallopian tube)</strong>, NOT in the uterus (the uterus is the site of implantation).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "After fertilisation in a flowering plant, which floral parts develop into the seed and the fruit respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ovary becomes seed; ovule becomes fruit" },
            { id: "b", text: "Ovule becomes seed; ovary becomes fruit" },
            { id: "c", text: "Anther becomes seed; stigma becomes fruit" },
            { id: "d", text: "Sepal becomes seed; petal becomes fruit" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Inside the flower, each fertilised ovule matures into a seed containing the embryo, while the surrounding ovary swells and ripens into the fruit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where does fertilisation of the human egg by a sperm normally take place?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ovary" },
            { id: "b", text: "Uterus" },
            { id: "c", text: "Oviduct (Fallopian tube)" },
            { id: "d", text: "Cervix" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Fertilisation normally happens in the upper oviduct (Fallopian tube); the dividing embryo then travels to implant in the uterus.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Leaves of Bryophyllum can produce new plantlets from notches along their leaf margins.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Bryophyllum reproduces vegetatively through adventitious buds borne in notches along the leaf margin.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct statements about asexual and sexual reproduction:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Plasmodium (malaria parasite) reproduces via multiple fission" },
            { id: "b", text: "DNA copying variations help populations adapt to changing environments" },
            { id: "c", text: "Human testes lie in the scrotum because sperm formation needs a temperature lower than body temperature" },
            { id: "d", text: "Copper-T protects against sexually transmitted infections like HIV" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are true. Intrauterine devices (Copper-T) prevent pregnancy but do NOT protect against STIs—only barrier methods like condoms reduce STI transmission.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How do Fragmentation (in Spirogyra) and Spore Formation (in Rhizopus bread mould) operate as modes of asexual reproduction?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "In fragmentation, filaments break into pieces that each grow into new individuals; in spore formation, thick-walled spores inside sporangia survive harsh conditions" },
            { id: "b", text: "Both modes require fusion of haploid pollen and ovules" },
            { id: "c", text: "Rhizopus divides by binary fission inside human blood" },
            { id: "d", text: "Spirogyra reproduces exclusively through flower petals" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Multicellular simple filaments like Spirogyra break into growing fragments, while Rhizopus releases protected microscopic spores from sporangia.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which combination accurately pairs the male stamen components, the female pistil components, and the specialised disc-like organ exchanging nutrients and wastes between mother and human foetus?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Stigma + Style; Anther + Ovary; Oviduct" },
            { id: "b", text: "Sepal + Petal; Filament + Style; Scrotum" },
            { id: "c", text: "Anther + Filament; Stigma + Style + Ovary; Placenta" },
            { id: "d", text: "Ovule + Seed; Anther + Pollen; Prostate gland" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The stamen consists of anther and filament; the pistil/carpel consists of stigma, style, and ovary; the placenta mediates maternal–foetal diffusion.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Seedless fruit crops like banana, jasmine, and seedless grapes are routinely propagated through cuttings, grafting, or tissue culture rather than seed sowing. Reason (R): Vegetative propagation and micropropagation bypass seeds and generate genetically uniform, disease-free plants preserving desirable parent traits rapidly.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Since seedless varieties lack viable seeds, vegetative methods preserve exact high-yield traits consistently across clones.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Pollination and fertilisation denote the exact same biological step—namely the nuclear fusion of sperm and egg inside the anther.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Pollination is only pollen transfer from anther to stigma; fertilisation occurs later inside the ovule when male and female gametes fuse.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL biologically accurate statements regarding plant and human reproduction:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Testosterone triggers sperm production at puberty, while oestrogen and progesterone govern ovulation and menstruation" },
            { id: "b", text: "If an egg remains unfertilised, the thickened uterine lining sheds monthly as menstruation" },
            { id: "c", text: "Sexual reproduction combines DNA from two parents via meiosis and fertilisation, boosting genetic variation" },
            { id: "d", text: "Cross-pollination can occur only inside one isolated flower without wind, water, or animals" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are accurate; cross-pollination moves pollen between flowers on different plants of the same species using wind, water, or pollinators.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Patterns in Life: Diversity and Classification",
      description:
        "Ch. 12 — Basis of biological classification, binomial nomenclature, Whittaker's Five Kingdoms, Plantae divisions (Thallophyta to Angiosperms), and Animalia phyla (Porifera to Chordata).",
      htmlContent: `
        <h2>1. Why Classify Living Organisms? Binomial Nomenclature</h2>
        <p>With millions of species on Earth, studying each individually is impossible. <strong>Taxonomy</strong> groups organisms based on shared evolutionary characteristics—from fundamental cellular organisation down to body symmetry and reproductive structures.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Carolus Linnaeus & Binomial Nomenclature Rules</span>
          <p>Every recognised species gets a universal two-part Latin scientific name: <strong>Genus</strong> (capitalised) + <strong>species</strong> (lowercase), italicised in print or underlined separately when handwritten—e.g., <em>Homo sapiens</em> (humans), <em>Mangifera indica</em> (mango), <em>Panthera tigris</em> (tiger).</p>
          <p><strong>Taxonomic Hierarchy (Broadest &rarr; Specific):</strong> Kingdom &rarr; Phylum (Division in plants) &rarr; Class &rarr; Order &rarr; Family &rarr; Genus &rarr; Species.</p>
        </div>

        <h2>2. Whittaker's Five-Kingdom Classification</h2>
        <table>
          <thead>
            <tr>
              <th>Kingdom</th>
              <th>Cell Type &amp; Body</th>
              <th>Nutrition &amp; Cell Wall</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Monera</strong></td>
              <td>Prokaryotic, unicellular</td>
              <td>Autotrophic or heterotrophic; cell wall (not cellulose)</td>
              <td>Bacteria, <em>Anabaena</em> (blue-green algae), Mycoplasma</td>
            </tr>
            <tr>
              <td><strong>Protista</strong></td>
              <td>Eukaryotic, unicellular</td>
              <td>Autotrophic or heterotrophic; cilia/flagella/pseudopodia</td>
              <td><em>Amoeba</em>, <em>Paramecium</em>, <em>Euglena</em>, Diatoms</td>
            </tr>
            <tr>
              <td><strong>Fungi</strong></td>
              <td>Eukaryotic, mostly multicellular</td>
              <td>Saprotrophic (absorbs decaying organic matter); <strong>chitin</strong> cell wall</td>
              <td>Yeast, Mushroom (<em>Agaricus</em>), <em>Penicillium</em>, Lichens (symbiotic with algae)</td>
            </tr>
            <tr>
              <td><strong>Plantae</strong></td>
              <td>Eukaryotic, multicellular</td>
              <td>Autotrophic (photosynthesis); <strong>cellulose</strong> cell wall</td>
              <td>Algae, Mosses, Ferns, Pines, Flowering plants</td>
            </tr>
            <tr>
              <td><strong>Animalia</strong></td>
              <td>Eukaryotic, multicellular</td>
              <td>Heterotrophic (holozoic); <strong>no cell wall</strong></td>
              <td>Sponges, Corals, Worms, Insects, Fish, Mammals</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Plantae Divisions & Animalia Phyla Highlights</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Plant Kingdom Progression</span>
          <ul>
            <li><strong>Thallophyta (Algae):</strong> Undifferentiated thallus body, mostly aquatic (<em>Spirogyra, Ulothrix</em>).</li>
            <li><strong>Bryophyta ("Amphibians of Plant Kingdom"):</strong> Leaf/stem-like structures, rhizoids, no vascular tissues; require water for fertilisation (<em>Funaria</em> moss, <em>Marchantia</em>).</li>
            <li><strong>Pteridophyta:</strong> First vascular plants (xylem &amp; phloem) with true roots/stems/leaves; reproduce via spores (<em>Marsilea</em>, ferns). Together Thallophyta, Bryophyta, and Pteridophyta are seedless <strong>Cryptogams</strong>.</li>
            <li><strong>Gymnosperms (Naked Seeds):</strong> Woody perennials bearing cones without fruits (<em>Pinus, Cycas</em>).</li>
            <li><strong>Angiosperms (Covered Seeds):</strong> Flowering plants with seeds enclosed inside fruits; divided into <strong>Monocots</strong> (1 cotyledon, parallel venation, fibrous roots — wheat, maize) and <strong>Dicots</strong> (2 cotyledons, reticulate venation, taproot — pea, mango).</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Animal Phylum</th>
              <th>Signature Trait</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Porifera</td>
              <td>Pores (ostia), canal system, non-motile</td>
              <td><em>Sycon, Spongilla</em></td>
            </tr>
            <tr>
              <td>Coelenterata (Cnidaria)</td>
              <td>Radial symmetry, stinging cnidoblasts, two germ layers</td>
              <td><em>Hydra</em>, Jellyfish, Corals</td>
            </tr>
            <tr>
              <td>Platyhelminthes / Nematoda</td>
              <td>Flatworms (dorsoventrally flat) / Roundworms (pseudocoelom)</td>
              <td><em>Planaria</em>, Tapeworm / <em>Ascaris</em></td>
            </tr>
            <tr>
              <td>Annelida</td>
              <td>True body segmentation (metameres), true coelom</td>
              <td>Earthworm, Leech</td>
            </tr>
            <tr>
              <td>Arthropoda (Largest phylum)</td>
              <td>Jointed legs, chitinous exoskeleton, open circulation</td>
              <td>Prawn, Butterfly, Spider, Crab</td>
            </tr>
            <tr>
              <td>Mollusca / Echinodermata</td>
              <td>Soft unsegmented body + muscular foot / Spiny skin + water vascular system</td>
              <td>Snail, Octopus / Starfish, Sea urchin</td>
            </tr>
            <tr>
              <td>Chordata (Vertebrates)</td>
              <td>Notochord, dorsal nerve cord, gill slits: Pisces, Amphibia, Reptilia, Aves, Mammalia</td>
              <td>Rohu, Frog, Cobra, Crow, Whale, Bat</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Classification Analyses</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Classifying Bat, Whale, and Penguin</span>
          <p><strong>Question:</strong> Why are bats not placed in Class Aves (birds) and whales not placed in Class Pisces (fishes)?</p>
          <p><strong>Solution:</strong> Classification uses fundamental evolutionary anatomy rather than habitat or flight! Both bats and whales are warm-blooded (four-chambered heart), breathe air with lungs, give birth to live young (viviparous), and nourish them with <strong>mammary glands</strong>—placing them firmly in <strong>Class Mammalia</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Distinguishing a Monocot from a Dicot</span>
          <p><strong>Question:</strong> A farmer pulls up a weed with a branching taproot and broad leaves showing netted (reticulate) veins. Predict its seed and flower traits.</p>
          <p><strong>Solution:</strong> Taproot + reticulate venation identify a <strong>Dicot</strong>. Therefore, its seeds will have <strong>two cotyledons</strong> and flowers will typically have petals in multiples of 4 or 5.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Why Are Bryophytes Called Amphibians of the Plant Kingdom?</span>
          <p><strong>Solution:</strong> Although mosses and liverworts grow on damp soil/rocks (terrestrial), their flagellated male gametes must swim through an external film of <strong>water</strong> to reach the female egg—just as frogs live on land yet return to water to breed.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Starfish & Jellyfish are NOT true fishes:</strong> Jellyfish belongs to Coelenterata and Starfish to Echinodermata; only cartilaginous/bony fishes belong to Pisces!</li>
            <li><strong>Fungi cell walls are Chitin, NOT Cellulose:</strong> Never group mushrooms under Kingdom Plantae—they lack chlorophyll and are heterotrophic saprotrophs.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which Kingdom comprises multicellular eukaryotic heterotrophs whose cell walls are made of chitin?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Monera" },
            { id: "b", text: "Protista" },
            { id: "c", text: "Fungi" },
            { id: "d", text: "Plantae" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Fungi (such as Agaricus and Rhizopus) are eukaryotic saprotrophs with cell walls composed of tough complex sugar called chitin.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which is the first group of plants to possess specialised vascular tissues (xylem and phloem) while still reproducing via spores rather than seeds?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thallophyta" },
            { id: "b", text: "Bryophyta" },
            { id: "c", text: "Pteridophyta" },
            { id: "d", text: "Gymnosperms" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Pteridophytes (ferns, Marsilea) are the earliest vascular cryptogams, having xylem and phloem yet producing spores instead of seeds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Whales and dolphins belong to Class Pisces because they live exclusively in oceans and have streamlined bodies.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Whales and dolphins are warm-blooded, breathe via lungs, have a four-chambered heart, and feed young via mammary glands—they are Mammals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct statements regarding animal phyla and binomial nomenclature:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Arthropoda is the largest animal phylum, characterised by jointed legs" },
            { id: "b", text: "In binomial nomenclature, the genus name starts with a capital letter and the species name with a lowercase letter" },
            { id: "c", text: "Monocots typically display parallel leaf venation and fibrous root systems" },
            { id: "d", text: "Reptiles possess a four-chambered heart with no exceptions" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are accurate. Most reptiles have a three-chambered heart (crocodiles are the notable exception with four chambers).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why are Bryophytes (such as Funaria moss and Marchantia) called the 'Amphibians of the Plant Kingdom'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because they produce seeds inside woody cones" },
            { id: "b", text: "Because they grow on damp land yet require an external film of water for flagellated male gametes to reach the egg" },
            { id: "c", text: "Because they have well-developed xylem vessels and frogs live inside them" },
            { id: "d", text: "Because their cell walls are made of animal chitin" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Just as amphibians live on land but need water for breeding, terrestrial mosses lack vascular tissue and depend on water for fertilisation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A botanist inspects a flowering plant having a branching taproot and netted (reticulate) leaf veins, while a marine biologist inspects an aquatic animal featuring radial symmetry and stinging cnidoblasts. Identify the plant group and animal phylum respectively:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Monocotyledon; Phylum Porifera" },
            { id: "b", text: "Gymnosperm; Phylum Mollusca" },
            { id: "c", text: "Pteridophyte; Phylum Echinodermata" },
            { id: "d", text: "Dicotyledon (Angiosperm); Phylum Coelenterata (Cnidaria)" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Taproots and reticulate venation diagnose Dicots (2 cotyledons); radial symmetry with stinging cnidoblasts diagnoses Coelenterata (Cnidaria).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Jellyfish and Starfish share 'fish' in their everyday names and inhabit oceans, yet neither is placed in Class Pisces; meanwhile bats fly with wings yet are grouped with whales in Class Mammalia. Which classification principle explains this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Alphabetical convenience in Latin dictionaries" },
            { id: "b", text: "Body size alone determines vertebrate class" },
            { id: "c", text: "Taxonomy relies on shared evolutionary anatomy (e.g., mammary glands, lungs, four-chambered warm-blooded heart) rather than superficial habitat or locomotion" },
            { id: "d", text: "All ocean animals belong to Phylum Annelida" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Both bats and whales share mammalian traits (viviparity, mammary glands, lung respiration, 4-chambered warm-blooded heart); jellyfish are Cnidarians and starfish are Echinoderms.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In Whittaker's Five-Kingdom Classification, mushrooms (Agaricus) are placed inside Kingdom Plantae because they grow anchored in soil.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Mushrooms lack chlorophyll, feed saprotrophically, and have chitin cell walls—placing them in Kingdom Fungi.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true taxonomic statements across Whittaker's Five Kingdoms and Animalia:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kingdom Monera (e.g., bacteria, Anabaena) consists of unicellular prokaryotes lacking a nuclear membrane" },
            { id: "b", text: "Annelids such as earthworms exhibit true body segmentation (metameres) and a true coelom" },
            { id: "c", text: "Gymnosperms (Pinus, Cycas) produce naked seeds on cones without enclosing fruits" },
            { id: "d", text: "In binomial nomenclature, both Genus and species names must start with capital letters" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; binomial nomenclature capitalises only the Genus (e.g., Mangifera indica) while keeping species lowercase.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Earth as a System: Energy, Matter, and Life",
      description:
        "Ch. 13 — Earth's four interconnected spheres, solar energy flow and the 10% trophic law, biogeochemical cycles (Water, Carbon, Nitrogen, Oxygen), ozone layer, greenhouse effect, and sustainable stewardship.",
      htmlContent: `
        <h2>1. Earth's Four Interacting Spheres</h2>
        <p>Earth functions as an integrated self-regulating system where energy flows openly from the Sun while matter recycles endlessly across four interconnected spheres:</p>
        <ul>
          <li><strong>Lithosphere:</strong> Solid rocky crust and upper mantle providing minerals and soil.</li>
          <li><strong>Hydrosphere:</strong> Oceans, rivers, glaciers, and groundwater covering ~71% of Earth's surface.</li>
          <li><strong>Atmosphere:</strong> Protective blanket of gases (78% N<sub>2</sub>, 21% O<sub>2</sub>, 0.9% Ar, 0.04% CO<sub>2</sub>) moderating day–night temperature extremes.</li>
          <li><strong>Biosphere:</strong> The narrow life-supporting zone where lithosphere, hydrosphere, and atmosphere intersect.</li>
        </ul>

        <h2>2. Energy Flow in Ecosystems: Unidirectional & The 10% Law</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Lindeman's 10% Law & Trophic Pyramids</span>
          <p>Producers (green plants/phytoplankton) capture ~1% of incident sunlight via photosynthesis. When energy passes from one trophic level to the next (Producer &rarr; Primary Consumer &rarr; Secondary Consumer &rarr; Tertiary Consumer), only about <strong>10%</strong> is stored as new biomass—the remaining ~90% is lost as metabolic heat, movement, and digestion!</p>
          <p>Because energy diminishes tenfold per step, food chains rarely exceed <strong>4 or 5 trophic levels</strong>, and energy flow is strictly <strong>unidirectional</strong> (never recycled back to the Sun), whereas nutrients are <strong>cyclic</strong>.</p>
        </div>

        <h2>3. Major Biogeochemical Cycles</h2>
        <table>
          <thead>
            <tr>
              <th>Cycle</th>
              <th>Key Reservoir</th>
              <th>Core Processes &amp; Organisms</th>
              <th>Human Disruption</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Water Cycle</strong></td>
              <td>Oceans (97%)</td>
              <td>Evaporation, transpiration, condensation, precipitation, percolation</td>
              <td>Deforestation reduces transpiration; concrete pavements block groundwater recharge</td>
            </tr>
            <tr>
              <td><strong>Carbon Cycle</strong></td>
              <td>Atmosphere CO<sub>2</sub>, oceans, fossil fuels, carbonates</td>
              <td>Photosynthesis fixes CO<sub>2</sub>; respiration, decay &amp; combustion release CO<sub>2</sub></td>
              <td>Burning coal/oil raises CO<sub>2</sub> &rarr; enhanced <strong>Greenhouse Effect</strong> &amp; global warming</td>
            </tr>
            <tr>
              <td><strong>Nitrogen Cycle</strong></td>
              <td>Atmosphere (78% N<sub>2</sub>)</td>
              <td><strong>Nitrogen Fixation</strong> (<em>Rhizobium</em> in legume root nodules, lightning) &rarr; Nitrification &rarr; Assimilation &rarr; Ammonification &rarr; <strong>Denitrification</strong> (<em>Pseudomonas</em>)</td>
              <td>Excess synthetic NPK fertilisers cause algal blooms &amp; <strong>eutrophication</strong> in lakes</td>
            </tr>
            <tr>
              <td><strong>Oxygen &amp; Ozone</strong></td>
              <td>Atmosphere O<sub>2</sub> &amp; Stratosphere O<sub>3</sub></td>
              <td>Photosynthesis releases O<sub>2</sub>; stratospheric O<sub>3</sub> absorbs harmful UV-B radiation</td>
              <td>CFCs (chlorofluorocarbons) deplete stratospheric ozone</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Greenhouse Effect, Biomagnification & System Balance</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Natural Greenhouse vs Global Warming & Biomagnification</span>
          <ul>
            <li><strong>Greenhouse Effect:</strong> Gases like CO<sub>2</sub>, CH<sub>4</sub> (methane), N<sub>2</sub>O, and water vapour allow incoming short-wave sunlight in while trapping outgoing long-wave infrared heat—keeping Earth's mean temperature at a habitable +15&deg;C instead of &minus;18&deg;C. Excess emissions cause global warming.</li>
            <li><strong>Biological Magnification:</strong> Non-biodegradable toxins (like DDT or mercury) cannot be broken down or excreted, so their concentration <em>increases</em> at every successive trophic level—reaching maximum toxic levels in apex predators and humans!</li>
          </ul>
        </div>

        <h2>5. Worked Environmental & Quantitative Analyses</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — 10% Energy Transfer Calculation</span>
          <p><strong>Problem:</strong> In the food chain <em>Grass &rarr; Grasshopper &rarr; Frog &rarr; Snake &rarr; Hawk</em>, if <span class="note-formula">20,000 J</span> of solar energy falls on the grass (of which grass converts 1% into chemical energy), how much energy reaches the Snake?</p>
          <ol>
            <li>Energy trapped by Grass (Producers) = <span class="note-formula">1% of 20,000 J = 200 J</span>.</li>
            <li>Grasshopper (Primary Consumer) = <span class="note-formula">10% of 200 J = 20 J</span>.</li>
            <li>Frog (Secondary Consumer) = <span class="note-formula">10% of 20 J = 2 J</span>.</li>
            <li>Snake (Tertiary Consumer) = <span class="note-formula">10% of 2 J = 0.2 J</span>.</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why Are Legumes Rotated With Cereal Crops?</span>
          <p><strong>Explanation:</strong> Cereal crops like wheat deplete soil nitrates. Planting legumes (peas, gram, soybean) introduces symbiotic <em>Rhizobium</em> bacteria housed in root nodules, which convert inert atmospheric N<sub>2</sub> gas into soluble ammonia/nitrates naturally—restoring soil fertility without synthetic fertiliser runoff.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Differentiating Stratospheric Ozone vs Ground-Level Pollutants</span>
          <p><strong>Explanation:</strong> High in the stratosphere (15–50 km), ozone (<span class="note-formula">O<sub>3</sub></span>) shields life from skin-cancer-causing UV radiation. At ground level (troposphere), however, ozone formed from vehicle exhausts is a toxic photochemical pollutant damaging lungs and crop leaves.</p>
        </div>

        <h2>6. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Ozone Depletion vs Global Warming:</strong> Do NOT confuse them! Ozone depletion lets in <strong>UV radiation</strong> (caused mainly by CFCs), whereas global warming traps <strong>infrared heat</strong> (caused mainly by CO<sub>2</sub> and CH<sub>4</sub>).</li>
            <li><strong>Matter vs Energy:</strong> Carbon, Nitrogen, and Water <em>cycle</em> continuously; Energy <em>flows</em> one way and dissipates as heat.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In a food chain: Plants → Deer → Lion. If the plants store 10,000 J of energy, approximately how much energy is available to the Lion under the 10% law?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1000 J" },
            { id: "b", text: "100 J" },
            { id: "c", text: "10 J" },
            { id: "d", text: "1 J" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Deer receives 10% of 10,000 J = 1,000 J. Lion receives 10% of 1,000 J = 100 J.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which bacteria live symbiotically inside root nodules of leguminous plants to fix atmospheric nitrogen into usable compounds?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pseudomonas" },
            { id: "b", text: "Rhizobium" },
            { id: "c", text: "Lactobacillus" },
            { id: "d", text: "Plasmodium" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rhizobium forms symbiotic root nodules in legumes (gram, pea, beans) and converts atmospheric N₂ into soluble nitrogen compounds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Just like carbon and nitrogen, energy cycles continuously in a closed loop from apex predators back to the Sun.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Matter (C, N, H₂O) cycles continuously, whereas energy flow in ecosystems is strictly unidirectional and dissipates as heat.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Earth systems and environmental chemistry:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Stratospheric ozone absorbs harmful ultraviolet (UV) radiation from the Sun" },
            { id: "b", text: "Biological magnification causes non-biodegradable pesticides to concentrate highest in top carnivores" },
            { id: "c", text: "Carbon dioxide and methane are greenhouse gases that trap outgoing infrared heat" },
            { id: "d", text: "Chlorofluorocarbons (CFCs) are primarily responsible for increasing atmospheric nitrogen levels" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are accurate. CFCs deplete the stratospheric ozone layer—they do not increase atmospheric nitrogen.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What happens during Biological Magnification when non-biodegradable toxins such as DDT or mercury enter an aquatic food chain?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Toxin levels vanish completely at the primary consumer level" },
            { id: "b", text: "Plants convert all heavy metals into harmless oxygen" },
            { id: "c", text: "Because the toxins cannot be broken down or excreted, their concentration increases at each successive trophic level up to apex predators" },
            { id: "d", text: "Only producers hold the highest concentration while top carnivores contain none" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Persistent pesticides and heavy metals accumulate in fatty tissues and magnify up the food chain, harming top predators and humans most severely.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the food chain Grass → Grasshopper → Frog → Snake → Hawk, 20,000 J of sunlight falls on the grass. If the grass captures 1% of incident sunlight and 10% passes to each next trophic level, how much energy reaches the Snake?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "20 J" },
            { id: "b", text: "2.0 J" },
            { id: "c", text: "0.2 J" },
            { id: "d", text: "0.02 J" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Grass traps 1% of 20,000 J = 200 J. Grasshopper gets 20 J (10%), Frog gets 2 J (10%), and Snake receives 10% of 2 J = 0.2 J.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: High-altitude stratospheric ozone (15–50 km) shields Earth from UV-B radiation, whereas ground-level tropospheric ozone from vehicle exhaust damages lungs and crops. Meanwhile, farmers rotate cereal crops with peas and soybeans. Which pair of environmental practices matches these facts?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Increasing CFC sprays to thicken tropospheric ozone; burning crop residue" },
            { id: "b", text: "Phasing out CFCs to protect stratospheric ozone while cutting vehicle exhausts, and rotating legumes with Rhizobium to naturally restore soil nitrates without eutrophication" },
            { id: "c", text: "Dumping extra synthetic NPK fertilisers into lakes to boost nitrogen fixation" },
            { id: "d", text: "Eliminating all legumes so soil stays purely mineral-free" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Eliminating CFCs preserves protective stratospheric O3, cleaner exhaust curbs toxic ground ozone, and legume rotation replenishes nitrates naturally without synthetic runoff.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Without the natural Greenhouse Effect maintained by trace atmospheric gases like CO2, methane, and water vapour, Earth's average surface temperature would plunge from about +15 °C to roughly -18 °C.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Natural greenhouse gases trap outgoing infrared radiation to keep Earth habitable (+15 °C); it is excessive human emissions that drive dangerous global warming.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements concerning Earth's interacting spheres and energy/matter flow:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Biosphere is the life-supporting zone where Lithosphere, Hydrosphere, and Atmosphere overlap" },
            { id: "b", text: "Concrete urban paving blocks rainwater percolation, while deforestation reduces transpiration" },
            { id: "c", text: "Food chains rarely exceed 4–5 trophic levels because ~90% of energy dissipates as metabolic heat at each step" },
            { id: "d", text: "Ozone depletion and global warming describe the exact same mechanism of oxygen turning into nitrogen" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; ozone depletion admits UV radiation (driven by CFCs), whereas global warming traps infrared heat (driven by CO2/CH4).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
