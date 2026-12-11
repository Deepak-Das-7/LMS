import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS8_SCIENCE: SeedSubjectSpec = {
  name: "Science",
  description:
    "Curiosity (NCERT Class 8) — Scientific investigation, microorganisms & cells, health & immunity, magnetic & heating effects of electricity, forces & friction, pressure, winds & cyclones, particulate matter, elements/compounds/mixtures, solutions, mirrors & lenses, astronomy & calendars, ecology, and Earth's life-sustaining systems.",
  books: [
    {
      title: "Class 8 Curiosity Science — Complete Concept, Formula & Experiment Handbook",
      author: "EduPulse Science Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering all 13 chapters of NCERT Class 8 Curiosity—experimental design, microbiology, immunity, electromagnetism, forces, fluid pressure & cyclones, chemistry of matter & solutions, geometrical optics, lunar/solar calendars, ecosystems, and planetary habitability.",
      fileName: "class8-curiosity-science-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Term I: Scientific Inquiry, Biology, Electricity, Forces & Weather (Ch. 1 - 6)",
          lines: [
            "1. Exploring the Investigative World of Science: Controlled experiments, independent/dependent/controlled variables, reproducible evidence, and science-society connections.",
            "2. The Invisible Living World: Discovery of cells (Robert Hooke 1665) & microbes (Leeuwenhoek); Bacteria, Fungi, Protozoa, Algae, Viruses; helpful microbes (Lactobacillus, Rhizobium, yeast) & food preservation.",
            "3. Health: The Ultimate Treasure: WHO definition of health; communicable vs non-communicable diseases; vectors, antibiotics (Alexander Fleming - Penicillin) vs vaccines (Edward Jenner).",
            "4. Electricity: Magnetic & Heating Effects: Oersted's discovery, electromagnets, electric bell; Joule heating (nichrome elements, incandescent filament, electric fuse / MCB); Voltaic & dry cells.",
            "5. Exploring Forces: Contact forces (muscular, friction, normal, tension) vs Non-contact forces (gravitational, electrostatic, magnetic); Mass (kg) vs Weight W = mg (N); net force.",
            "6. Pressure, Winds, Storms & Cyclones: P = F/A (Pa = N/m^2); liquid pressure P = h rho g; atmospheric pressure (~101.3 kPa); uneven heating -> winds; thunderstorms, lightning safety & cyclone eye.",
          ],
        },
        {
          heading: "Term II: Matter, Solutions, Optics, Astronomy & Ecology (Ch. 7 - 13)",
          lines: [
            "7. Particulate Nature of Matter: Interparticle spaces and forces across Solids, Liquids, Gases; diffusion; Brownian motion; latent heat during melting & boiling.",
            "8. Elements, Compounds & Mixtures: Pure substances (elements: metals/non-metals/metalloids; compounds: fixed ratio like H2O, CO2) vs Homogeneous/Heterogeneous mixtures & separation.",
            "9. Solutes, Solvents & Solutions: Unsaturated, saturated & supersaturated solutions; solubility vs temperature (solids up, gases down); concentration (% w/w); density d = m/V.",
            "10. Light: Mirrors & Lenses: Laws of reflection (i = r); Concave/Convex mirrors & lenses; real vs virtual images; magnification; ray diagrams & human-eye applications.",
            "11. Keeping Time with the Skies: Lunar phases (29.5 days), Solar vs Lunar vs Lunisolar calendars (Vikram Samvat/Saka, leap years), sundials, stars & constellations.",
            "12. How Nature Works in Harmony: Biotic & abiotic components; food chains/webs; 10% energy rule; biogeochemical cycles (C, N, Water); biodiversity conservation.",
            "13. Our Home: Earth: Goldilocks habitable zone, atmosphere/ozone shield, magnetic field, greenhouse balance vs climate change, and sustainable stewardship.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 8 Science (Curiosity) — Term I Unit Assessment",
      description:
        "Comprehensive Term I exam covering Chapters 1 to 6: Scientific Investigation, Microorganisms & Cells, Health & Disease, Electricity Effects, Forces, and Pressure, Winds & Cyclones.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Exploring the Investigative World of Science",
        "The Invisible Living World: Beyond Our Naked Eye",
        "Health: The Ultimate Treasure",
        "Electricity: Magnetic and Heating Effects",
        "Exploring Forces",
        "Pressure, Winds, Storms, and Cyclones",
      ],
    },
    {
      title: "Class 8 Science (Curiosity) — Term II Unit Assessment",
      description:
        "Comprehensive Term II exam covering Chapters 7 to 13: Particulate Matter, Elements/Compounds/Mixtures, Solutions, Mirrors & Lenses, Sky Calendars, Ecology, and Earth.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Particulate Nature of Matter",
        "Nature of Matter: Elements, Compounds, and Mixtures",
        "The Amazing World of Solutes, Solvents, and Solutions",
        "Light: Mirrors and Lenses",
        "Keeping Time with the Skies",
        "How Nature Works in Harmony",
        "Our Home: Earth, a Unique Life Sustaining Planet",
      ],
    },
  ],
  chapters: [
    {
      title: "Exploring the Investigative World of Science",
      description:
        "How scientists design fair tests—framing testable questions, identifying independent, dependent, and controlled variables, recording data, and drawing evidence-based conclusions.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Scientific Inquiry</h2>
        <p>Science is not just a collection of memorized facts—it is a systematic <strong>way of investigating the world</strong>. Whether testing why a puri puffs up evenly or how a pendulum's time period depends on length, every rigorous investigation follows a <strong>fair-test</strong> structure where only ONE factor is changed at a time.</p>

        <h2>2. Variables in a Controlled Experiment</h2>
        <table>
          <thead>
            <tr>
              <th>Variable Type</th>
              <th>Meaning</th>
              <th>Example (Testing Rate of Dissolving Sugar)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Independent Variable (IV)</strong></td>
              <td>The single factor deliberately changed by the investigator</td>
              <td>Water temperature ($20^\\circ\\text{C}, 40^\\circ\\text{C}, 60^\\circ\\text{C}$)</td>
            </tr>
            <tr>
              <td><strong>Dependent Variable (DV)</strong></td>
              <td>The measurable outcome that responds to the change</td>
              <td>Time taken (in seconds) for sugar to dissolve completely</td>
            </tr>
            <tr>
              <td><strong>Controlled Variables (CV)</strong></td>
              <td>All factors kept strictly constant for a fair test</td>
              <td>Same mass of sugar ($5\\text{ g}$), same water volume ($100\\text{ mL}$), same stirring rate</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Steps of the Investigative Method</span>
          <p><strong>Observe &amp; Question</strong> $\\to$ <strong>Form a Testable Hypothesis</strong> $\\to$ <strong>Design Controlled Experiment</strong> $\\to$ <strong>Collect &amp; Repeat Data</strong> $\\to$ <strong>Analyze &amp; Conclude (or Revise)</strong>.</p>
        </div>

        <h2>3. Worked Investigations &amp; Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Identifying a Flawed Experiment</span>
          <p><strong>Scenario:</strong> Aarav tests plant growth by giving Plant A bright sunlight + daily water, and Plant B shade + weekly water. Why is this test invalid?</p>
          <p><strong>Solution:</strong> He changed <strong>two independent variables simultaneously</strong> (light AND water). He cannot tell which caused the difference! To fix it, keep water identical for both plants while varying only sunlight.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Why Repeat Trials &amp; Average?</span>
          <p><strong>Problem:</strong> Three trials for dissolving time give $24\\text{ s}, 26\\text{ s}, 25\\text{ s}$. Calculate the mean and explain why multiple trials matter.</p>
          <p><strong>Solution:</strong> Mean $= \\frac{24 + 26 + 25}{3} = \\mathbf{25\\text{ s}}$. Repeating trials reduces random human/stopwatch errors and spots outliers.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Framing a Testable Question</span>
          <p><em>Non-testable:</em> "Which metal is prettiest?" | <em>Testable:</em> <span class="note-formula">"How does copper vs iron affect the temperature rise of water over 5 minutes of heating?"</span></p>
        </div>

        <h2>4. Common Misconceptions</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Scientific Attitude</span>
          <ul>
            <li>A hypothesis proved wrong is NOT a failed experiment—disproving an idea produces valuable scientific knowledge!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In an experiment testing how water temperature affects the dissolving time of salt, what is the INDEPENDENT variable?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mass of salt used" },
            { id: "b", text: "Water temperature chosen by the experimenter" },
            { id: "c", text: "Time taken for salt to dissolve" },
            { id: "d", text: "Volume of the beaker" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The independent variable is the single factor intentionally varied by the researcher (temperature); dissolving time is the dependent variable.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is changing two variables at the same time in a single comparison considered poor experimental design?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It makes the notebook messy" },
            { id: "b", text: "You cannot determine which variable actually caused the observed effect" },
            { id: "c", text: "It always breaks glassware" },
            { id: "d", text: "Science forbids repeating measurements" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Changing multiple variables confounds cause and effect; a fair test changes one IV while holding CVs constant.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Repeating measurements multiple times and computing an average helps reduce random experimental errors.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Replicate trials improve reliability and reveal anomalous readings.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL essential qualities of a valid scientific investigation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A clear, testable question and falsifiable hypothesis" },
            { id: "b", text: "Keeping controlled variables constant across test setups" },
            { id: "c", text: "Honest recording of data even if it contradicts the hypothesis" },
            { id: "d", text: "Altering measurements to match expectations" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) define scientific integrity and controlled methodology.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Invisible Living World: Beyond Our Naked Eye",
      description:
        "Discovery of cells and microbes; plant vs animal cell structure; bacteria, fungi, protozoa, algae, and viruses; nitrogen fixation, fermentation, and food preservation.",
      htmlContent: `
        <h2>1. Cells &amp; The Microbial World</h2>
        <p>In <strong>1665</strong>, <strong>Robert Hooke</strong> observed cork slices under a microscope and coined the term <strong>"cell"</strong>. Later, <strong>Antonie van Leeuwenhoek</strong> observed living single-celled organisms ("animalcules") for the first time. The <strong>cell</strong> is the basic structural and functional unit of all living organisms.</p>

        <h2>2. Classification of Microorganisms &amp; Cell Organelles</h2>
        <table>
          <thead>
            <tr>
              <th>Microbe Group</th>
              <th>Key Traits</th>
              <th>Beneficial &amp; Harmful Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bacteria</strong></td>
              <td>Unicellular, prokaryotic (no true nuclear membrane)</td>
              <td><em>Lactobacillus</em> (curd), <em>Rhizobium</em> (N₂ fixation) vs <em>Vibrio cholerae</em></td>
            </tr>
            <tr>
              <td><strong>Fungi</strong></td>
              <td>Eukaryotic, heterotrophic (saprophytic); chitin cell wall</td>
              <td>Yeast (bread/ethanol fermentation), <em>Penicillium</em> vs bread mould, rust</td>
            </tr>
            <tr>
              <td><strong>Protozoa</strong></td>
              <td>Unicellular animal-like eukaryotes</td>
              <td><em>Amoeba</em>, <em>Paramecium</em> vs <em>Plasmodium</em> (malaria)</td>
            </tr>
            <tr>
              <td><strong>Algae</strong></td>
              <td>Photosynthetic (chlorophyll); aquatic</td>
              <td><em>Chlamydomonas</em>, <em>Spirogyra</em>, <em>Spirulina</em> (protein-rich)</td>
            </tr>
            <tr>
              <td><strong>Viruses</strong></td>
              <td>Acellular borderline; reproduce ONLY inside host cells</td>
              <td>Bacteriophages vs Influenza, Polio, COVID-19 (SARS-CoV-2)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Plant Cell vs Animal Cell</span>
          <p>Both have <strong>cell membrane, cytoplasm, and nucleus</strong>. Only <strong>plant cells</strong> have a rigid <strong>cell wall</strong> (cellulose), <strong>chloroplasts</strong> (photosynthesis), and a large central <strong>vacuole</strong>.</p>
        </div>

        <h2>3. Worked Examples &amp; Calculations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Microscope Magnification</span>
          <p><strong>Problem:</strong> A student uses a $10\\times$ eyepiece lens and a $40\\times$ objective lens. What is total magnification, and how large does a $5\\,\\mu\\text{m}$ bacterium appear?</p>
          <p><strong>Solution:</strong> Total magnification $= 10 \\times 40 = \\mathbf{400\\times}$. Apparent image size $= 5\\,\\mu\\text{m} \\times 400 = 2000\\,\\mu\\text{m} = \\mathbf{2\\text{ mm}}$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Pasteurization &amp; Food Preservation</span>
          <p><strong>Problem:</strong> How does Louis Pasteur's method keep milk fresh without boiling off nutrients?</p>
          <p><strong>Solution:</strong> Milk is heated to about <span class="note-formula">70°C for 15–30 seconds</span> (or $63^\\circ\\text{C}$ for $30\\text{ min}$) and suddenly chilled, killing harmful microbes while preserving flavour. Other preservatives: excess salt/sugar (osmosis dehydrates microbes), oil/vinegar, and refrigeration.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Nitrogen Cycle Symbiosis</span>
          <p><strong>Question:</strong> Why do farmers alternate wheat with legumes (peas, gram, soybeans)?</p>
          <p><strong>Answer:</strong> Root nodules of legumes house <strong><em>Rhizobium</em></strong> bacteria that convert atmospheric nitrogen ($N_2$) into soluble nitrates, naturally replenishing soil fertility.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Microbe Distinctions</span>
          <ul>
            <li><strong>Yeast</strong> produces $CO_2$ during anaerobic respiration, making bread dough rise and spongy!</li>
            <li><strong>Viruses</strong> have no cell wall or cytoplasm and do NOT respond to antibiotics.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which bacterium converts milk into curd and also helps fix atmospheric nitrogen in legume root nodules, respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rhizobium (curd) and Lactobacillus (nitrogen)" },
            { id: "b", text: "Lactobacillus (curd) and Rhizobium (nitrogen)" },
            { id: "c", text: "Yeast (curd) and Amoeba (nitrogen)" },
            { id: "d", text: "Plasmodium (curd) and Spirogyra (nitrogen)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Lactobacillus ferments lactose into lactic acid to set curd; Rhizobium fixes N₂ in leguminous root nodules.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a microscope has a 15× eyepiece and a 40× objective lens, what is its total magnification?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "55×" },
            { id: "b", text: "600×" },
            { id: "c", text: "25×" },
            { id: "d", text: "400×" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Total magnification = Eyepiece × Objective = 15 × 40 = 600×.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Plant cells contain a rigid cell wall and chloroplasts, whereas typical animal cells lack both.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Animal cells have only a flexible plasma membrane and lack chloroplasts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about viruses and food preservation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Viruses reproduce only inside living host cells" },
            { id: "b", text: "Yeast releases CO₂ gas that makes bread dough fluffy" },
            { id: "c", text: "Pasteurization heats milk to ~70°C briefly and then rapidly cools it" },
            { id: "d", text: "Antibiotics kill viruses effectively" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are scientifically accurate; antibiotics target bacteria, NOT viruses.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Health: The Ultimate Treasure",
      description:
        "Physical, mental, and social health; communicable vs non-communicable diseases; vectors, immune system, vaccination (Edward Jenner), and antibiotic stewardship.",
      htmlContent: `
        <h2>1. Holistic Meaning of Health</h2>
        <p>According to the <strong>World Health Organization (WHO)</strong>, health is <em>"a state of complete physical, mental, and social well-being, and not merely the absence of disease or infirmity."</em> Clean water, balanced nutrition, regular exercise, sleep, sanitation, and stress management build our foundational defence.</p>

        <h2>2. Communicable vs Non-Communicable Diseases</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Cause &amp; Transmission</th>
              <th>Examples &amp; Prevention</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Communicable (Infectious)</strong></td>
              <td>Pathogens (bacteria, viruses, protozoa, fungi) spread via air, water, food, contact, or vectors</td>
              <td>Tuberculosis (air), Cholera/Typhoid (contaminated water), Malaria &amp; Dengue (mosquito vectors)</td>
            </tr>
            <tr>
              <td><strong>Non-Communicable</strong></td>
              <td>Do NOT spread person-to-person; caused by lifestyle, genetics, or deficiencies</td>
              <td>Diabetes, Hypertension, Asthma, Scurvy (Vit C), Goitre (Iodine), Anaemia (Iron)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Immunity, Vaccines &amp; Antibiotics</span>
          <ul>
            <li><strong>Vaccine (Edward Jenner, 1796 — Smallpox):</strong> Introduces weakened/dead pathogen or antigen so memory white blood cells learn to neutralize real infection rapidly.</li>
            <li><strong>Antibiotic (Alexander Fleming, 1928 — Penicillin):</strong> Chemical medicines that kill or inhibit <strong>bacteria</strong> (useless against viral colds/flu!).</li>
          </ul>
        </div>

        <h2>3. Worked Scenarios &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Breaking the Vector Cycle</span>
          <p><strong>Problem:</strong> Why does spraying kerosene or introducing <em>Gambusia</em> fish in stagnant puddles control both malaria and dengue?</p>
          <p><strong>Solution:</strong> Mosquitoes (female <em>Anopheles</em> for malaria; <em>Aedes</em> for dengue) lay eggs in stagnant water. Oil blocks oxygen to larvae; <em>Gambusia</em> fish eat mosquito larvae, breaking the vector lifecycle.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Why Completing Antibiotic Courses Matters</span>
          <p><strong>Problem:</strong> A patient stops taking prescribed antibiotics after 2 days because fever subsides. What is the danger?</p>
          <p><strong>Solution:</strong> Weak bacteria die first, while stronger variants survive, multiply, and evolve <strong>antibiotic resistance (antimicrobial resistance / AMR)</strong>, making future infections much harder to treat.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — BMI &amp; Preventive Screening</span>
          <p><strong>Calculation:</strong> For height $1.6\\text{ m}$ and weight $51.2\\text{ kg}$, <span class="note-formula">BMI = Weight / Height²</span> $= \\frac{51.2}{1.6^2} = \\frac{51.2}{2.56} = \\mathbf{20\\text{ kg/m}^2}$ (healthy range $18.5$–$24.9$).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Know the Vectors!</span>
          <ul>
            <li><strong>Malaria:</strong> Protozoan <em>Plasmodium</em> via female <em>Anopheles</em> mosquito.</li>
            <li><strong>Dengue:</strong> Virus via <em>Aedes aegypti</em> mosquito (breeds even in clean stagnant water in coolers/pots!).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who discovered Penicillin, the world's first widely used antibiotic, in 1928?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Edward Jenner" },
            { id: "b", text: "Alexander Fleming" },
            { id: "c", text: "Louis Pasteur" },
            { id: "d", text: "Robert Hooke" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Alexander Fleming discovered penicillin from the mould Penicillium notatum in 1928.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Malaria is caused by a protozoan (Plasmodium) and transmitted by which vector?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Housefly" },
            { id: "b", text: "Female Anopheles mosquito" },
            { id: "c", text: "Aedes mosquito" },
            { id: "d", text: "Rat flea" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Female Anopheles transmits Plasmodium (malaria); Aedes transmits dengue/chikungunya.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Taking antibiotics cures viral infections such as the common cold and influenza.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Antibiotics target bacterial cell walls/machinery and do NOT work against viruses.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL non-communicable diseases (they do NOT spread from person to person):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Type-2 Diabetes" },
            { id: "b", text: "Goitre (iodine deficiency)" },
            { id: "c", text: "Hypertension (high blood pressure)" },
            { id: "d", text: "Tuberculosis" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are non-communicable; tuberculosis is a bacterial communicable disease.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Electricity: Magnetic and Heating Effects",
      description:
        "Oersted's electromagnetism, solenoids and electromagnets, electric bell mechanism, Joule heating in nichrome/tungsten/fuses, MCBs, and Voltaic/dry cells.",
      htmlContent: `
        <h2>1. Two Major Effects of Electric Current</h2>
        <p>When electric current flows through a conductor, it produces two transformative effects: the <strong>Heating Effect</strong> (discovered by James Prescott Joule) and the <strong>Magnetic Effect</strong> (discovered by <strong>Hans Christian Oersted</strong> in 1820 when a current-carrying wire deflected a magnetic compass needle).</p>

        <h2>2. Heating vs Magnetic Effect Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Effect</th>
              <th>Core Principle</th>
              <th>Key Devices &amp; Materials</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Heating Effect</strong></td>
              <td>Electrical energy converts into thermal energy due to conductor resistance (<span class="note-formula">H ∝ I²Rt</span>)</td>
              <td><strong>Nichrome</strong> coil (iron, heater, toaster); <strong>Tungsten</strong> filament (high m.p. $3422^\\circ\\text{C}$); <strong>Lead-tin fuse</strong> (low m.p.)</td>
            </tr>
            <tr>
              <td><strong>Magnetic Effect</strong></td>
              <td>Current-carrying coil behaves as a temporary magnet (<strong>electromagnet</strong>)</td>
              <td>Scrapyard crane, <strong>Electric Bell</strong>, speakers, MRI, electric motors, <strong>MCB</strong> (Miniature Circuit Breaker)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">How to Strengthen an Electromagnet</span>
          <p>An electromagnet's strength increases when you: (1) <strong>increase the number of turns</strong> of insulated copper wire, (2) <strong>increase the electric current</strong>, or (3) insert a <strong>soft iron core</strong> (not steel, which stays permanently magnetized!).</p>
        </div>

        <h2>3. Worked Problems &amp; Circuit Reasoning</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Electric Fuse vs Copper Wire</span>
          <p><strong>Problem:</strong> Why is a thin tin-lead alloy wire used in a fuse instead of a thick copper wire?</p>
          <p><strong>Solution:</strong> A fuse protects appliances from <strong>short circuits</strong> and <strong>overloading</strong>. Tin-lead alloy has a <strong>low melting point</strong> and higher resistance, so during excessive current it melts immediately and breaks the circuit—unlike thick copper, which would let dangerous heat burn the house wiring.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Electric Bell Cycle</span>
          <p><strong>Explain:</strong> Switch ON $\\to$ electromagnet pulls soft-iron armature $\\to$ hammer strikes gong $\\to$ contact screw breaks circuit $\\to$ electromagnet loses magnetism $\\to$ spring pulls armature back $\\to$ circuit closes again $\\to$ rapid ringing repeats!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Comparing Heat Generated</span>
          <p><strong>Problem:</strong> If the current through a heating coil is doubled ($I \\to 2I$) for the same time and resistance, by what factor does heat produced ($H = I^2Rt$) change?</p>
          <p><strong>Solution:</strong> $H_{new} = (2I)^2Rt = 4(I^2Rt) = \\mathbf{4\\text{ times}}$ the original heat!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Material Matches</span>
          <ul>
            <li><strong>Heating element:</strong> Nichrome (high resistivity + doesn't oxidize easily when red-hot).</li>
            <li><strong>Electromagnet core:</strong> Soft iron (gains &amp; loses magnetism rapidly).</li>
            <li><strong>Safety markings:</strong> Always look for the <strong>ISI mark</strong> on electrical appliances.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Cells & Electromagnetism Quick Revision Sheet",
          description: "Voltaic cell, dry cell, electromagnet rules, and fuse vs MCB comparison.",
          htmlContent: `
            <h2>Electricity Revision Sheet</h2>
            <ul>
              <li><strong>Voltaic Cell:</strong> Zinc (−) &amp; Copper (+) electrodes in dilute H₂SO₄ electrolyte.</li>
              <li><strong>Dry Cell:</strong> Zinc casing (−), Carbon rod (+), NH₄Cl paste electrolyte; converts chemical energy $\\to$ electrical energy.</li>
              <li><strong>Fuse vs MCB:</strong> Fuse melts once (thermal effect) and needs replacement; MCB trips automatically (magnetic/thermal) and can simply be reset!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which scientist discovered in 1820 that an electric current flowing through a wire deflects a nearby magnetic compass needle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Isaac Newton" },
            { id: "b", text: "Hans Christian Oersted" },
            { id: "c", text: "Archimedes" },
            { id: "d", text: "Evangelista Torricelli" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Hans Christian Oersted discovered electromagnetism in 1820.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is soft iron preferred over steel as the core of an electromagnet in a scrapyard crane?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Soft iron is an electrical insulator" },
            { id: "b", text: "Soft iron magnetizes strongly when current flows and loses magnetism quickly when switched off" },
            { id: "c", text: "Soft iron never attracts iron scrap" },
            { id: "d", text: "Steel cannot be magnetized at all" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Soft iron acts as a temporary magnet so the crane can both pick up and release scrap on command.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An electric fuse wire must have a very high melting point so it never melts during a short circuit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. A fuse wire must have a LOW melting point so it melts promptly and breaks the circuit before wires overheat.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL ways to INCREASE the magnetic strength of an electromagnet:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Increase the number of wire turns around the core" },
            { id: "b", text: "Increase the electric current in the coil" },
            { id: "c", text: "Use a soft iron core inside the solenoid" },
            { id: "d", text: "Replace the iron core with a wooden stick" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) strengthen the magnetic field; wood is non-magnetic.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Exploring Forces",
      description:
        "Push and pull interactions, effects of force, balanced vs unbalanced net force, contact forces (muscular, friction, normal) vs non-contact forces (gravity, electrostatic, magnetic), and mass vs weight.",
      htmlContent: `
        <h2>1. What a Force Does</h2>
        <p>A <strong>force</strong> is a push or pull resulting from an interaction between two objects. Its SI unit is the <strong>newton ($\text{N}$)</strong>. A force can: (1) move a stationary object, (2) stop a moving object, (3) change speed, (4) change direction, or (5) change shape/size.</p>

        <h2>2. Contact vs Non-Contact Forces &amp; Friction</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Force Type</th>
              <th>Mechanism &amp; Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Contact</strong></td>
              <td>Muscular, Normal, Tension</td>
              <td>Requires physical touch: lifting a bag, table supporting a book, rope pulling a bucket</td>
            </tr>
            <tr>
              <td><strong>Contact</strong></td>
              <td><strong>Friction</strong></td>
              <td>Opposes relative motion due to microscopic surface interlocking ($\\text{Static} > \\text{Sliding} > \\text{Rolling}$)</td>
            </tr>
            <tr>
              <td><strong>Non-Contact</strong></td>
              <td><strong>Gravitational</strong></td>
              <td>Always attractive; Earth pulls mass $m$ with weight <span class="note-formula">W = m × g</span> ($g \\approx 9.8\\text{ m/s}^2$)</td>
            </tr>
            <tr>
              <td><strong>Non-Contact</strong></td>
              <td><strong>Electrostatic</strong></td>
              <td>Between charged bodies (charged comb lifting paper bits); attractive or repulsive</td>
            </tr>
            <tr>
              <td><strong>Non-Contact</strong></td>
              <td><strong>Magnetic</strong></td>
              <td>Like poles repel, unlike poles attract across empty space</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Mass vs Weight</span>
          <p><strong>Mass ($m$)</strong> is the amount of matter in kg (constant everywhere, even on the Moon!). <strong>Weight ($W = mg$)</strong> is gravitational force in newtons ($\text{N}$); on the Moon ($g_{moon} \\approx g/6$), weight becomes one-sixth!</p>
        </div>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Resultant (Net) Force</span>
          <p><strong>Problem:</strong> Team A pulls a rope East with $450\\text{ N}$ and Team B pulls West with $380\\text{ N}$. Find the net force and direction.</p>
          <p><strong>Solution:</strong> Opposite forces subtract: $F_{net} = 450 - 380 = \\mathbf{70\\text{ N}}$ toward <strong>East</strong> (unbalanced force accelerates the rope East).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Weight on Earth vs Moon</span>
          <p><strong>Problem:</strong> An astronaut has mass $60\\text{ kg}$. Find her weight on Earth ($g = 10\\text{ m/s}^2$) and on the Moon ($g_{moon} = g/6$).</p>
          <p><strong>Solution:</strong> Mass $= 60\\text{ kg}$ everywhere. Weight on Earth $= 60 \\times 10 = \\mathbf{600\\text{ N}}$. Weight on Moon $= 600 / 6 = \\mathbf{100\\text{ N}}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Why Ball Bearings Reduce Friction</span>
          <p><strong>Explanation:</strong> Sliding surfaces interlock heavily; <strong>rolling friction</strong> is much smaller than sliding friction, so steel ball bearings inside bicycle hubs save energy and prevent wear.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Net Force = 0 Does NOT Mean Zero Speed!</span>
          <ul>
            <li>Balanced forces ($F_{net} = 0$) keep a stationary object at rest AND keep a moving object gliding at <strong>constant velocity</strong>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Two forces of 120 N (right) and 85 N (left) act simultaneously on a wooden crate. What is the net force?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "205 N to the right" },
            { id: "b", text: "35 N to the right" },
            { id: "c", text: "35 N to the left" },
            { id: "d", text: "0 N (balanced)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Forces in opposite directions subtract: 120 N − 85 N = 35 N toward the stronger force (right).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which arrangement correctly orders types of friction from GREATEST to LEAST between the same two surfaces?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rolling > Sliding > Static" },
            { id: "b", text: "Static > Sliding > Rolling" },
            { id: "c", text: "Sliding > Static > Rolling" },
            { id: "d", text: "Static > Rolling > Sliding" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Static friction (starting motion) > Sliding friction (already sliding) > Rolling friction (wheels/ball bearings).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An object's mass changes when taken from Earth to the Moon, whereas its weight stays constant.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Mass (matter content in kg) stays constant everywhere; Weight (W = mg in N) drops to 1/6 on the Moon.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL examples of NON-CONTACT forces:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Gravitational pull keeping planets in orbit" },
            { id: "b", text: "Electrostatic attraction between a rubbed balloon and hair" },
            { id: "c", text: "Magnetic repulsion between two north poles" },
            { id: "d", text: "Friction between bicycle tyres and road" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) act across space without physical contact; friction is a contact force.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Pressure, Winds, Storms, and Cyclones",
      description:
        "Pressure (P = F/A), liquid pressure with depth, atmospheric pressure, wind formation via pressure gradients, thunderstorms, lightning safety, and cyclone structure.",
      htmlContent: `
        <h2>1. Force, Area &amp; Pressure</h2>
        <p><strong>Pressure</strong> is the perpendicular force (thrust) acting per unit area: <span class="note-formula">P = F / A</span>. Its SI unit is <strong>$\text{N/m}^2$ or pascal ($\text{Pa}$)</strong>. Smaller contact area concentrates force into higher pressure (sharp knives, nails), while larger area spreads force into lower pressure (wide school-bag straps, camel feet, railway sleepers).</p>

        <h2>2. Fluid Pressure &amp; Atmospheric Weather Systems</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Formula / Mechanism</th>
              <th>Real-World Consequence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Liquid Pressure</strong></td>
              <td>Increases with depth &amp; density (<span class="note-formula">P = hρg</span>); equal in all directions at same depth</td>
              <td>Dam walls are built much thicker at the bottom than at the top</td>
            </tr>
            <tr>
              <td><strong>Atmospheric Pressure</strong></td>
              <td>Weight of air column (~$101,325\\text{ Pa}$ at sea level)</td>
              <td>Drinking straws, rubber suction cups, siphons</td>
            </tr>
            <tr>
              <td><strong>Wind Formation</strong></td>
              <td>Air ALWAYS moves from <strong>High Pressure to Low Pressure</strong></td>
              <td>Uneven heating of land &amp; sea drives sea breezes and monsoon winds</td>
            </tr>
            <tr>
              <td><strong>Cyclone Structure</strong></td>
              <td>Rotating low-pressure system over warm oceans ($\\ge 26.5^\\circ\\text{C}$)</td>
              <td>Calm <strong>Eye</strong> at centre ($10$–$30\\text{ km}$), fierce eyewall winds &amp; storm surge</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why High-Speed Wind Creates Low Pressure</span>
          <p>When wind blows fast across a tin roof (Bernoulli's principle), air pressure <strong>above</strong> the roof drops while still air <strong>inside</strong> the house remains at higher pressure—pushing weak roofs upward!</p>
        </div>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Pressure Exerted by a Brick</span>
          <p><strong>Problem:</strong> A $30\\text{ N}$ brick rests on a table on its face of dimensions $0.20\\text{ m} \\times 0.10\\text{ m}$. Calculate the pressure exerted.</p>
          <p><strong>Solution:</strong> Area $A = 0.20 \\times 0.10 = 0.02\\text{ m}^2$.<br/>
          $P = \\frac{F}{A} = \\frac{30}{0.02} = \\mathbf{1500\\text{ Pa}}$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Liquid Depth &amp; Jets</span>
          <p><strong>Problem:</strong> A tall bottle has three holes at heights $5\\text{ cm}, 15\\text{ cm}, 25\\text{ cm}$ from the base. Which hole shoots water farthest horizontally?</p>
          <p><strong>Solution:</strong> The <strong>lowest hole ($5\\text{ cm}$)</strong> has the greatest water column depth above it, hence highest pressure ($P = h\\rho g$) and farthest water jet!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Lightning &amp; Cyclone Safety</span>
          <p><strong>Rule:</strong> During lightning outdoors, avoid tall isolated trees and metal poles; crouch low inside a hard-topped car or building. During cyclones, follow IMD alerts, move to cyclone shelters, and never venture out when the calm <em>eye</em> passes (the second wall hits from the opposite direction!).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Unit Trap</span>
          <ul>
            <li>Before calculating $P = F/A$ in Pascals, ALWAYS convert area from $\\text{cm}^2$ to $\\text{m}^2$ ($1\\text{ m}^2 = 10,000\\text{ cm}^2$)!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A force of 200 N acts perpendicularly on an area of 0.5 m². What is the pressure exerted?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "100 Pa" },
            { id: "b", text: "400 Pa" },
            { id: "c", text: "200 Pa" },
            { id: "d", text: "40 Pa" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Pressure P = F / A = 200 N / 0.5 m² = 400 Pa.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are the walls of a hydroelectric dam built much thicker at the base than at the top?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To save concrete near the bottom" },
            { id: "b", text: "Because water pressure increases greatly with depth" },
            { id: "c", text: "Because water density is zero near the surface" },
            { id: "d", text: "To prevent sunlight from entering" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Liquid pressure P = hρg increases linearly with depth h, exerting huge outward force near the base.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Winds blow naturally from regions of LOW atmospheric pressure toward regions of HIGH atmospheric pressure.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Air always flows from HIGH pressure to LOW pressure regions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL scientifically accurate statements about pressure, winds, and cyclones:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wide bag straps reduce pressure on shoulders by increasing contact area" },
            { id: "b", text: "Warm air rises, creating a low-pressure region beneath it" },
            { id: "c", text: "The centre ('eye') of a cyclone is calm and nearly cloud-free, surrounded by the violent eyewall" },
            { id: "d", text: "Standing under a tall isolated tree is the safest shelter during lightning" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; tall isolated trees attract lightning strikes and are unsafe.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Particulate Nature of Matter",
      description:
        "Evidence that matter is made of tiny moving particles with spaces and forces between them; solids, liquids, and gases compared; diffusion, compressibility, and changes of state.",
      htmlContent: `
        <h2>1. The Particle Model of Matter</h2>
        <p>All matter—whether an iron nail, river water, or invisible oxygen—is composed of exceedingly tiny <strong>constituent particles</strong> (atoms/molecules) separated by <strong>interparticle spaces</strong>, held by <strong>interparticle forces of attraction</strong>, and in <strong>continuous random motion</strong> (kinetic energy increases with temperature).</p>

        <h2>2. Solids vs Liquids vs Gases (Particle Comparison)</h2>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Solid</th>
              <th>Liquid</th>
              <th>Gas</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Particle Packing</strong></td>
              <td>Tightly packed, fixed positions</td>
              <td>Close together, free to slide past</td>
              <td>Far apart, completely random</td>
            </tr>
            <tr>
              <td><strong>Interparticle Forces</strong></td>
              <td>Strongest</td>
              <td>Moderate</td>
              <td>Negligible</td>
            </tr>
            <tr>
              <td><strong>Shape &amp; Volume</strong></td>
              <td>Fixed shape &amp; fixed volume</td>
              <td>Takes container shape; fixed volume</td>
              <td>Fills entire container (neither fixed)</td>
            </tr>
            <tr>
              <td><strong>Compressibility</strong></td>
              <td>Virtually incompressible</td>
              <td>Almost incompressible</td>
              <td><strong>Highly compressible</strong> (LPG, CNG)</td>
            </tr>
            <tr>
              <td><strong>Diffusion Rate</strong></td>
              <td>Extremely slow</td>
              <td>Moderate</td>
              <td><strong>Very fast</strong> (perfume across room)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Temperature Stays Constant During Melting/Boiling</span>
          <p>At $0^\\circ\\text{C}$ (melting ice) or $100^\\circ\\text{C}$ (boiling water at $1\\text{ atm}$), supplied heat—called <strong>latent heat</strong>—breaks interparticle bonds rather than raising kinetic energy, so thermometer reading stays flat until the phase change completes!</p>
        </div>

        <h2>3. Worked Examples &amp; Explanations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Dissolving Without Raising Volume</span>
          <p><strong>Problem:</strong> Adding 2 spoons of salt to $200\\text{ mL}$ of water does not noticeably raise the water level. Why?</p>
          <p><strong>Solution:</strong> Salt particles fit into the <strong>interparticle spaces</strong> already present between water molecules—direct evidence that matter is particulate, not continuous!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Temperature Conversion ($^\\circ\\text{C} \\leftrightarrow \\text{K}$)</span>
          <p><strong>Formula:</strong> <span class="note-formula">T(K) = t(°C) + 273.15</span>. Convert $25^\\circ\\text{C}$ and $100^\\circ\\text{C}$ to Kelvin: $25 + 273 = \\mathbf{298\\text{ K}}$ and $100 + 273 = \\mathbf{373\\text{ K}}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Hot vs Cold Food Aroma</span>
          <p><strong>Explain:</strong> Why can you smell hot samosas from metres away, while cold food smells only up close? Higher temperature gives aroma gas particles greater <strong>kinetic energy</strong>, speeding up <strong>diffusion</strong> through air.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Evaporation vs Boiling</span>
          <ul>
            <li><strong>Boiling</strong> happens at a fixed boiling point throughout the bulk liquid; <strong>evaporation</strong> is a surface cooling phenomenon that occurs at ANY temperature below boiling!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Why does adding a spoonful of sugar to a glass of water without spilling NOT significantly increase the water level?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sugar vanishes completely into nothingness" },
            { id: "b", text: "Sugar particles occupy the interparticle spaces between water molecules" },
            { id: "c", text: "Water turns into gas instantly" },
            { id: "d", text: "Sugar has zero mass" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Matter has empty spaces between particles; dissolved sugar particles slip into spaces between water molecules.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is 37°C (normal human body temperature) on the Kelvin scale (using T(K) = t(°C) + 273)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "236 K" },
            { id: "b", text: "300 K" },
            { id: "c", text: "310 K" },
            { id: "d", text: "373 K" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "37 + 273 = 310 K.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "During the melting of pure ice at 0°C, the temperature steadily rises even before all the ice has melted.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Heat absorbed (latent heat of fusion) overcomes interparticle forces at constant 0°C until all ice melts.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about the particulate nature of matter:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Diffusion rate increases when temperature rises" },
            { id: "b", text: "Gases are easily compressed because their particles have huge interparticle spaces" },
            { id: "c", text: "Evaporation causes cooling because high-energy surface particles escape" },
            { id: "d", text: "Particles in solids are completely frozen with zero vibration" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; even in solids, particles continuously vibrate about fixed mean positions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Nature of Matter: Elements, Compounds, and Mixtures",
      description:
        "Pure substances vs mixtures; metals, non-metals, and metalloids; fixed mass ratios in compounds vs variable composition in mixtures; separation techniques.",
      htmlContent: `
        <h2>1. Classifying Matter Chemically</h2>
        <p>Every sample of matter around us is either a <strong>pure substance</strong> (uniform chemical composition: <strong>Elements</strong> or <strong>Compounds</strong>) or a <strong>Mixture</strong> (two or more substances physically combined in any proportion without chemical bonding).</p>

        <h2>2. Elements, Compounds &amp; Mixtures Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Element</th>
              <th>Compound</th>
              <th>Mixture</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Building Units</strong></td>
              <td>Only <strong>one kind of atom</strong> (e.g., $\\text{Fe}, \\text{O}_2, \\text{Au}$)</td>
              <td>2+ elements <strong>chemically bonded</strong> (e.g., $\\text{H}_2\\text{O}, \\text{NaCl}, \\text{CO}_2$)</td>
              <td>2+ substances <strong>physically mixed</strong> (air, brass, saltwater)</td>
            </tr>
            <tr>
              <td><strong>Proportion</strong></td>
              <td>Single element</td>
              <td><strong>Fixed ratio by mass</strong> (water always $1:8$ H:O)</td>
              <td><strong>Variable composition</strong></td>
            </tr>
            <tr>
              <td><strong>Properties</strong></td>
              <td>Characteristic of that element</td>
              <td>Totally NEW properties (Na explodes, Cl₂ toxic $\\to$ NaCl edible!)</td>
              <td>Retains properties of components</td>
            </tr>
            <tr>
              <td><strong>Separation</strong></td>
              <td>Cannot be broken chemically</td>
              <td>Only by chemical/electrolysis reaction</td>
              <td>Physical methods (filtration, distillation, magnet)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Metals, Non-Metals &amp; Metalloids</span>
          <p><strong>Elements</strong> are broadly grouped into <strong>Metals</strong> (iron, copper, aluminium — lustrous, malleable, conductive), <strong>Non-Metals</strong> (carbon, oxygen, sulphur — dull, brittle, insulators except graphite), and <strong>Metalloids</strong> (silicon, boron, arsenic — intermediate semiconductor properties).</p>
        </div>

        <h2>3. Worked Examples &amp; Separation Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Iron + Sulphur Heating Test</span>
          <p><strong>Experiment:</strong> Mix iron filings and yellow sulphur powder: a magnet pulls out iron (<strong>Mixture</strong>). Heat the mixture strongly to form black Iron(II) sulphide ($\text{FeS}$): the magnet no longer attracts it and dilute HCl releases rotten-egg $\text{H}_2\text{S}$ gas instead of $\text{H}_2$ (<strong>Compound</strong>)!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Law of Constant Proportions</span>
          <p><strong>Problem:</strong> Pure water always contains Hydrogen and Oxygen in the mass ratio $1 : 8$. How much Oxygen combines completely with $6\\text{ g}$ of Hydrogen?</p>
          <p><strong>Solution:</strong> $\\frac{1}{8} = \\frac{6}{m_O} \\implies m_O = 6 \\times 8 = \\mathbf{48\\text{ g}}$ Oxygen (yielding $54\\text{ g}$ water).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Choosing Separation Technique</span>
          <ul>
            <li><strong>Salt + Sand + Water:</strong> Filtration separates sand; Evaporation/Distillation recovers salt (and pure water).</li>
            <li><strong>Cream from Milk:</strong> Centrifugation | <strong>Ink pigments:</strong> Chromatography | <strong>Oil + Water:</strong> Separating funnel.</li>
          </ul>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Alloys Are Mixtures!</span>
          <ul>
            <li><strong>Brass</strong> (Copper + Zinc), <strong>Bronze</strong> (Copper + Tin), and <strong>Steel</strong> (Iron + Carbon) are <strong>homogeneous mixtures (solid solutions)</strong>, NOT compounds, because their composition can vary!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which of the following is a COMPOUND rather than an element or a mixture?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Air" },
            { id: "b", text: "Brass" },
            { id: "c", text: "Pure water (H₂O)" },
            { id: "d", text: "Gold (Au)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Water (H₂O) is a compound of hydrogen and oxygen bonded in a fixed 1:8 mass ratio; air and brass are mixtures, gold is an element.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In carbon dioxide (CO₂), Carbon (12 u) and Oxygen (2 × 16 = 32 u) combine in a fixed mass ratio of 3 : 8. What mass of CO₂ forms when 6 g of carbon burns completely in oxygen?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "16 g" },
            { id: "b", text: "22 g" },
            { id: "c", text: "18 g" },
            { id: "d", text: "44 g" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "3 g C requires 8 g O, so 6 g C requires 16 g O. Total CO₂ = 6 + 16 = 22 g.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A mixture always has a sharp, fixed melting point and cannot be separated by physical methods.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Mixtures have variable composition and can be separated by physical processes (filtration, distillation, etc.).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements comparing elements, compounds, and mixtures:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Silicon and Boron are metalloids with properties between metals and non-metals" },
            { id: "b", text: "Compounds have properties completely different from their constituent elements" },
            { id: "c", text: "Air is a homogeneous mixture of nitrogen, oxygen, argon, CO₂, and water vapour" },
            { id: "d", text: "Elements can be decomposed into simpler substances by boiling" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are accurate; elements cannot be broken down into simpler chemical substances.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Amazing World of Solutes, Solvents, and Solutions",
      description:
        "True solutions, suspensions, and colloids; saturated/unsaturated solutions; temperature effects on solubility of solids vs gases; concentration (% mass/volume); density and buoyancy.",
      htmlContent: `
        <h2>1. Solute + Solvent = Solution</h2>
        <p>A <strong>solution</strong> is a homogeneous mixture of two or more substances: the component in larger quantity that does the dissolving is the <strong>solvent</strong> (water = the "universal solvent"), and the component dissolved in it is the <strong>solute</strong>.</p>

        <h2>2. Types of Mixtures &amp; Saturation States</h2>
        <table>
          <thead>
            <tr>
              <th>Term</th>
              <th>Definition &amp; Key Behaviour</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>True Solution</strong></td>
              <td>Particle size $&lt; 1\\text{ nm}$; transparent, passes through filter paper, no Tyndall effect</td>
              <td>Sugar water, ORS, air, soda water</td>
            </tr>
            <tr>
              <td><strong>Colloid</strong></td>
              <td>Intermediate particles ($1$–$1000\\text{ nm}$); looks uniform but scatters light (<strong>Tyndall effect</strong>)</td>
              <td>Milk, fog, blood</td>
            </tr>
            <tr>
              <td><strong>Suspension</strong></td>
              <td>Large visible particles ($&gt; 1000\\text{ nm}$); settles on standing; filtered easily</td>
              <td>Chalk powder in water, muddy river water</td>
            </tr>
            <tr>
              <td><strong>Unsaturated / Saturated</strong></td>
              <td><strong>Unsaturated:</strong> dissolves more solute; <strong>Saturated:</strong> holds maximum solute at that temperature</td>
              <td>$36\\text{ g}$ NaCl in $100\\text{ g}$ water at $20^\\circ\\text{C}$</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">How Temperature Affects Solubility</span>
          <ul>
            <li><strong>Solids in liquids</strong> (sugar, potassium nitrate): Solubility generally <strong>INCREASES</strong> with rising temperature.</li>
            <li><strong>Gases in liquids</strong> ($O_2, CO_2$ in water): Solubility <strong>DECREASES</strong> with rising temperature! That's why warm soda goes flat faster and aquatic fish gasp in overly warm water!</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Worked Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Mass-by-Mass Percentage Concentration</span>
          <p><strong>Problem:</strong> $30\\text{ g}$ of common salt is dissolved in $120\\text{ g}$ of water. Calculate the concentration (% w/w).</p>
          <p><strong>Solution:</strong> Total mass of solution $= 30 + 120 = 150\\text{ g}$ (NOT $120\\text{ g}$!).<br/>
          <span class="note-formula">Concentration (%) = (Mass of Solute / Mass of Solution) × 100</span> $= \\frac{30}{150} \\times 100 = \\mathbf{20\\%}$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Crystallization on Cooling</span>
          <p><strong>Problem:</strong> At $60^\\circ\\text{C}$, $80\\text{ g}$ of $\\text{KNO}_3$ saturates $100\\text{ g}$ water. At $20^\\circ\\text{C}$, solubility drops to $32\\text{ g}/100\\text{ g}$. How many grams crystallize out upon cooling?</p>
          <p><strong>Solution:</strong> Crystals formed $= 80 - 32 = \\mathbf{48\\text{ g}}$.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Density &amp; Floating in Saltwater</span>
          <p><strong>Problem:</strong> A lemon sinks in tap water ($\\rho = 1.00\\text{ g/cm}^3$) but floats in brine ($\\rho = 1.15\\text{ g/cm}^3$). Why?</p>
          <p><strong>Solution:</strong> <span class="note-formula">Density = Mass / Volume</span>. Adding salt increases water's density above the lemon's density ($\\approx 1.05\\text{ g/cm}^3$), so buoyant force lifts the lemon—just like swimmers floating effortlessly in the Dead Sea!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Concentration Denominator Trap!</span>
          <ul>
            <li>Always divide by <strong>Mass of Solution (= Solute + Solvent)</strong>, never by Solvent alone!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "40 g of sugar is dissolved in 160 g of water. What is the mass-by-mass percentage concentration of the solution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "25%" },
            { id: "b", text: "20%" },
            { id: "c", text: "40%" },
            { id: "d", text: "16%" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Mass of solution = 40 + 160 = 200 g. Concentration = (40 / 200) × 100 = 20%.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What happens to the solubility of dissolved oxygen gas in pond water when water temperature rises sharply?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It increases rapidly" },
            { id: "b", text: "It decreases, leaving less oxygen for fish" },
            { id: "c", text: "It remains strictly unchanged" },
            { id: "d", text: "Oxygen turns into solid salt" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Unlike most solids, the solubility of gases in liquids decreases as temperature increases.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A colloid such as milk scatters a beam of light passing through it (the Tyndall effect), whereas a true salt solution does not.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Colloidal particles (1–1000 nm) are large enough to scatter visible light.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about solutions and density:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A saturated solution cannot dissolve any more solute at that fixed temperature" },
            { id: "b", text: "Heating a saturated sugar solution generally allows more sugar to dissolve" },
            { id: "c", text: "Dissolving salt increases water's density, increasing buoyant lift on floating objects" },
            { id: "d", text: "Chalk dust in water forms a permanent true solution" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; chalk in water is an insoluble suspension that settles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Light: Mirrors and Lenses",
      description:
        "Laws of reflection, spherical mirrors (concave & convex), lenses (convex & concave), real vs virtual images, ray rules, optical instruments, and everyday applications.",
      htmlContent: `
        <h2>1. Reflection &amp; Refraction Fundamentals</h2>
        <p>Light travels in straight lines in a uniform medium. At a smooth mirror surface, it obeys the <strong>Laws of Reflection</strong>: (1) Angle of incidence equals angle of reflection (<span class="note-formula">∠i = ∠r</span>), and (2) Incident ray, reflected ray, and normal lie in the same plane. When light passes between air and glass/water, it bends (<strong>refraction</strong>), powering lenses!</p>

        <h2>2. Spherical Mirrors vs Lenses Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Optical Device</th>
              <th>Action on Parallel Rays</th>
              <th>Image Nature</th>
              <th>Everyday Applications</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Concave Mirror</strong></td>
              <td><strong>Converges</strong> at focus $F$</td>
              <td>Real &amp; inverted (except object within $F$ $\\to$ virtual, erect, magnified)</td>
              <td>Dentist mirror, shaving/makeup mirror, car headlights, solar concentrators</td>
            </tr>
            <tr>
              <td><strong>Convex Mirror</strong></td>
              <td><strong>Diverges</strong> (appears from virtual $F$)</td>
              <td>ALWAYS <strong>virtual, erect, diminished</strong></td>
              <td>Vehicle rear-view / side mirrors (wide field of view!), street-corner blind-spot mirrors</td>
            </tr>
            <tr>
              <td><strong>Convex Lens</strong> (converging)</td>
              <td><strong>Converges</strong> rays at $F$</td>
              <td>Real &amp; inverted (magnified virtual when object inside $F$)</td>
              <td>Magnifying glass, camera, microscope, telescope, correcting hypermetropia</td>
            </tr>
            <tr>
              <td><strong>Concave Lens</strong> (diverging)</td>
              <td><strong>Diverges</strong> rays</td>
              <td>ALWAYS <strong>virtual, erect, diminished</strong></td>
              <td>Door peepholes, correcting myopia (nearsightedness)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Real vs Virtual Images</span>
          <p>A <strong>Real image</strong> forms where rays actually intersect (can be caught on a screen, always inverted). A <strong>Virtual image</strong> forms where rays only appear to diverge from behind the mirror/lens (cannot be caught on a screen, always erect).</p>
        </div>

        <h2>3. Step-by-Step Worked Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Angle Between Incident &amp; Reflected Rays</span>
          <p><strong>Problem:</strong> A light ray strikes a plane mirror making an angle of $35^\\circ$ with the <em>mirror surface</em>. Find $\\angle i$, $\\angle r$, and the total angle between incident and reflected rays.</p>
          <p><strong>Solution:</strong> Angles are ALWAYS measured from the <strong>normal</strong> ($90^\\circ$ to mirror)!<br/>
          $\\angle i = 90^\\circ - 35^\\circ = \\mathbf{55^\\circ}$. By reflection law, $\\angle r = \\mathbf{55^\\circ}$.<br/>
          Total angle $= 55^\\circ + 55^\\circ = \\mathbf{110^\\circ}$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Choosing the Right Mirror</span>
          <p><strong>Problem:</strong> Why do car headlights use a <em>concave</em> mirror while side-view mirrors use a <em>convex</em> mirror?</p>
          <p><strong>Solution:</strong> Placing a bulb at the focus of a <strong>concave</strong> reflector sends a strong parallel beam forward. A <strong>convex</strong> mirror curves outward to give a wide field of view with upright, smaller images of trailing traffic.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Dispersion by a Prism</span>
          <p><strong>Concept:</strong> A glass prism splits white sunlight into 7 colours (<strong>VIBGYOR</strong>: Violet bends most, Red bends least) because different wavelengths refract by slightly different amounts in glass.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Mirror vs Lens Symmetry</span>
          <ul>
            <li>Notice the neat pairing: <strong>Concave Mirror $\\leftrightarrow$ Convex Lens</strong> (both converge and produce real images OR magnified virtual upright images!). <strong>Convex Mirror $\\leftrightarrow$ Concave Lens</strong> (both diverge and ALWAYS produce virtual, erect, diminished images!).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Optics Image Formation Summary Card",
          description: "Plane mirror, concave/convex mirrors, and concave/convex lenses at a glance.",
          htmlContent: `
            <h2>Mirrors &amp; Lenses Quick Table</h2>
            <ul>
              <li><strong>Plane Mirror:</strong> Virtual, erect, same size, laterally inverted, object distance = image distance.</li>
              <li><strong>Concave Mirror / Convex Lens:</strong> Converging; virtual &amp; magnified ONLY when object is closer than focal length $f$.</li>
              <li><strong>Convex Mirror / Concave Lens:</strong> Diverging; ALWAYS virtual, erect, and smaller than object.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A ray of light strikes a plane mirror at 30° to the mirror surface. What is the angle of reflection (measured from the normal)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30°" },
            { id: "b", text: "60°" },
            { id: "c", text: "90°" },
            { id: "d", text: "120°" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Angle of incidence ∠i = 90° − 30° = 60° from the normal; thus ∠r = ∠i = 60°.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which optical device ALWAYS forms a virtual, erect, and diminished image regardless of object distance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Concave mirror" },
            { id: "b", text: "Convex mirror (and concave lens)" },
            { id: "c", text: "Convex lens" },
            { id: "d", text: "Plane mirror" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Both convex mirrors and concave lenses are diverging and always form virtual, erect, diminished images.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A real image can be projected onto a screen and is always inverted relative to the object.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Real images result from actual convergence of rays and can be captured on a screen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct applications of mirrors and lenses:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Dentists use concave mirrors to view magnified teeth images" },
            { id: "b", text: "Vehicles use convex rear-view mirrors for a wider field of view" },
            { id: "c", text: "A convex lens acts as a magnifying glass when held close to text" },
            { id: "d", text: "A plane mirror forms real, inverted images on a wall" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are standard applications; a plane mirror only forms virtual, erect images.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Keeping Time with the Skies",
      description:
        "Phases of the Moon (waxing/waning), synodic month (29.5 days), solar vs lunar vs lunisolar calendars (Vikram Samvat, Saka, Gregorian), constellations, and ancient timekeeping (Jantar Mantar).",
      htmlContent: `
        <h2>1. Celestial Rhythms Behind Clocks &amp; Calendars</h2>
        <p>Long before atomic clocks, human civilizations kept time by watching three celestial cycles: Earth's <strong>rotation</strong> (1 solar day $= 24\\text{ h}$), the Moon's <strong>phases</strong> (1 synodic lunar month $\\approx 29.53\\text{ days}$), and Earth's <strong>revolution</strong> around the Sun (1 tropical solar year $\\approx 365.242\\text{ days}$).</p>

        <h2>2. Lunar Phases &amp; Calendar Systems</h2>
        <table>
          <thead>
            <tr>
              <th>Calendar / Cycle</th>
              <th>Basis</th>
              <th>Key Detail &amp; Drift Adjustment</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Lunar Phases</strong></td>
              <td>Moon's orbit + changing Sun-Earth-Moon angle</td>
              <td>New Moon (Amavasya) $\\to$ Waxing Crescent $\\to$ First Quarter $\\to$ Full Moon (Purnima) $\\to$ Waning</td>
            </tr>
            <tr>
              <td><strong>Solar Calendar</strong> (Gregorian)</td>
              <td>Earth's orbit ($365.24\\text{ days}$)</td>
              <td>$365$ days + Leap Day (Feb 29) every 4 years (except century years not divisible by 400)</td>
            </tr>
            <tr>
              <td><strong>Pure Lunar Calendar</strong></td>
              <td>$12 \\times 29.53 = 354.36\\text{ days}$</td>
              <td>Drifts $\\approx 11\\text{ days/year}$ earlier relative to seasons!</td>
            </tr>
            <tr>
              <td><strong>Indian Lunisolar</strong> (Vikram/Saka)</td>
              <td>Moon phases for months + Solar seasons</td>
              <td>Adds an extra leap month (<strong>Adhika Māsa</strong>) roughly every $2.5$–$3$ years to stay synced with seasons!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why We Always See the Same Face of the Moon</span>
          <p>The Moon takes the exact same time ($\approx 27.3\\text{ days}$ sidereal) to rotate once on its axis as to orbit Earth once—known as <strong>tidal locking</strong> (synchronous rotation)!</p>
        </div>

        <h2>3. Worked Calculations &amp; Sky Observations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why Adhika Māsa Exists</span>
          <p><strong>Problem:</strong> Compare 1 solar year ($365.24\\text{ days}$) with 12 lunar months ($354.36\\text{ days}$). How many years does it take for the drift to reach one full lunar month ($29.5\\text{ days}$)?</p>
          <p><strong>Solution:</strong> Annual lag $= 365.24 - 354.36 = 10.88\\text{ days/year}$.<br/>
          Number of years for $29.5\\text{ days}$ lag $= \\frac{29.5}{10.88} \\approx \\mathbf{2.7\\text{ years}}$! Inserting an extra month every $\\sim 32$–$33$ months keeps festivals like Holi and Diwali aligned with spring and autumn!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Leap Year Rule</span>
          <p><strong>Problem:</strong> Is the year $1900$ a leap year? What about $2000$?</p>
          <p><strong>Solution:</strong> Century years must be divisible by $400$: $1900 \\div 400$ has remainder (<strong>NO</strong>), while $2000 \\div 400 = 5$ (<strong>YES</strong>).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Constellations &amp; Samrat Yantra</span>
          <p><strong>Observation:</strong> <em>Ursa Major (Saptarishi)</em> points toward <strong>Polaris (Dhruva Tara)</strong> in the North. Sawai Jai Singh II built giant stone sundials (<strong>Samrat Yantra</strong> at Jantar Mantar, Jaipur) whose gnomon angle matches Jaipur's latitude ($26.9^\\circ\\text{ N}$).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Waxing vs Waning</span>
          <ul>
            <li><strong>Waxing (Shukla Paksha):</strong> Lit area grows from New Moon to Full Moon. <strong>Waning (Krishna Paksha):</strong> Lit area shrinks from Full Moon back to New Moon.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Approximately how long is one complete cycle of lunar phases from New Moon to the next New Moon (one synodic month)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7 days" },
            { id: "b", text: "15 days" },
            { id: "c", text: "29.5 days" },
            { id: "d", text: "365 days" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "One synodic lunar month averages about 29.53 days.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do traditional Indian lunisolar calendars insert an extra month (Adhika Māsa) roughly every 2.7 years?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because Earth stops revolving every three years" },
            { id: "b", text: "To bridge the ~11-day annual gap between 12 lunar months (354 days) and the solar year (365 days)" },
            { id: "c", text: "To lengthen winter artificially" },
            { id: "d", text: "Because the Moon has two full moons every week" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "12 lunar months fall ~10.9 days short of a solar year; adding Adhika Māsa every ~2.7 years keeps lunar months synchronized with seasons.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The year 2100 will be a leap year in the Gregorian calendar because 2100 is divisible by 4.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Century years (ending in 00) are leap years ONLY if divisible by 400; 2100 is not divisible by 400.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about sky timekeeping and astronomy:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "We always see the same side of the Moon due to synchronous rotation" },
            { id: "b", text: "The pointer stars of Saptarishi (Ursa Major) help locate the North Star (Dhruva Tara)" },
            { id: "c", text: "Samrat Yantra at Jantar Mantar is a precision stone sundial" },
            { id: "d", text: "Phases of the Moon are caused by Earth's shadow falling on the Moon every month" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; lunar phases come from viewing angles of the Sun-lit Moon (Earth's shadow causes lunar eclipses, not monthly phases).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "How Nature Works in Harmony",
      description:
        "Ecosystems (biotic and abiotic components), trophic levels, food chains & food webs, 10% energy transfer rule, carbon & nitrogen cycles, and biodiversity conservation.",
      htmlContent: `
        <h2>1. Ecosystems: Interdependence in Action</h2>
        <p>An <strong>ecosystem</strong> is a self-sustaining community where living organisms (<strong>biotic</strong>: producers, consumers, decomposers) interact continuously with their non-living environment (<strong>abiotic</strong>: sunlight, water, air, soil, temperature).</p>

        <h2>2. Trophic Levels &amp; Ecological Roles</h2>
        <table>
          <thead>
            <tr>
              <th>Role / Trophic Level</th>
              <th>Function</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Producers (Autotrophs)</strong></td>
              <td>Capture solar energy via photosynthesis</td>
              <td>Green plants, phytoplankton, algae</td>
            </tr>
            <tr>
              <td><strong>Primary Consumers</strong></td>
              <td>Herbivores feeding directly on producers</td>
              <td>Deer, grasshopper, zooplankton, cow</td>
            </tr>
            <tr>
              <td><strong>Secondary / Tertiary Consumers</strong></td>
              <td>Carnivores &amp; omnivores regulating prey populations</td>
              <td>Frog, snake, tiger, eagle</td>
            </tr>
            <tr>
              <td><strong>Decomposers</strong></td>
              <td>Recycle dead organic matter back into soil minerals</td>
              <td>Bacteria, fungi, earthworms (detritivores)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Lindeman's 10% Energy Rule</span>
          <p>Energy flows <strong>unidirectionally</strong> from Sun $\\to$ Producers $\\to$ Consumers. Only about <span class="note-formula">10% of energy</span> at one trophic level passes to the next (90% is used in respiration/heat), which limits food chains to 3–5 levels!</p>
        </div>

        <h2>3. Worked Ecological Calculations &amp; Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — 10% Energy Pyramid Calculation</span>
          <p><strong>Problem:</strong> Grass traps $20,000\\text{ J}$ of energy from sunlight. In the food chain $\\text{Grass} \\to \\text{Deer} \\to \\text{Tiger}$, how much energy reaches the tiger?</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li>Deer receives $10\\%$ of $20,000 = 2,000\\text{ J}$.</li>
            <li>Tiger receives $10\\%$ of $2,000 = \\mathbf{200\\text{ J}}$.</li>
          </ul>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Trophic Cascade (Why Predators Matter)</span>
          <p><strong>Scenario:</strong> Removing all tigers from a forest initially raises deer numbers—but soon overgrazing destroys saplings, causing soil erosion and starvation! Complex <strong>food webs</strong> provide stability against disruptions.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Biomagnification Warning</span>
          <p><strong>Concept:</strong> Unlike energy (which drops $10\\times$ per step), non-biodegradable pesticides like DDT <em>concentrate upward</em> along the food chain (<strong>biomagnification</strong>), harming top predators such as fish-eating eagles.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Energy Flows, Matter Cycles!</span>
          <ul>
            <li>Remember: <strong>Energy flow is one-way (open)</strong>, whereas <strong>Matter (carbon, nitrogen, water) is endlessly recycled</strong> by decomposers and biogeochemical cycles!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If green plants in a grassland capture 50,000 kJ of energy, approximately how much energy reaches the secondary consumer (3rd trophic level: Plants -> Herbivore -> Carnivore)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5,000 kJ" },
            { id: "b", text: "500 kJ" },
            { id: "c", text: "50 kJ" },
            { id: "d", text: "25,000 kJ" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Herbivores get 10% of 50,000 = 5,000 kJ; Carnivores get 10% of 5,000 = 500 kJ.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which group of organisms converts dead plants and animals back into mineral nutrients usable by plants?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Apex predators" },
            { id: "b", text: "Decomposers (saprophytic bacteria and fungi)" },
            { id: "c", text: "Herbivores" },
            { id: "d", text: "Zooplankton" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Decomposers break down dead organic waste into inorganic nutrients, closing nutrient cycles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Unlike nutrients, energy in an ecosystem flows unidirectionally and cannot be recycled back to the Sun.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Energy enters via sunlight and dissipates as heat; matter/nutrients cycle continuously.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about ecosystem balance:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Interconnected food webs make ecosystems more resilient than single food chains" },
            { id: "b", text: "Abiotic factors include sunlight, water, soil pH, and temperature" },
            { id: "c", text: "Non-biodegradable toxins can increase in concentration at higher trophic levels (biomagnification)" },
            { id: "d", text: "Eliminating all decomposers would keep soils permanently fertile" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are valid ecological principles; without decomposers, dead waste piles up and nutrient recycling halts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Our Home: Earth, a Unique Life Sustaining Planet",
      description:
        "Why Earth supports life—Goldilocks habitable zone, liquid water, protective atmosphere & ozone layer, magnetosphere, natural greenhouse balance vs climate change, and planetary stewardship.",
      htmlContent: `
        <h2>1. Why Earth Is Cosmic Goldilocks</h2>
        <p>Out of billions of worlds, Earth possesses a rare combination of astronomical and planetary shields that keep liquid water stable on its surface and protect delicate DNA from cosmic hazards.</p>

        <h2>2. Earth's Five Life-Support Shields</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>How It Sustains Life</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Goldilocks Zone ($1\\text{ AU}$)</strong></td>
              <td>Right distance from Sun ($\\sim 150\\text{ million km}$) so water exists as liquid (neither boiled away like Venus nor frozen like Mars)</td>
            </tr>
            <tr>
              <td><strong>2. Atmosphere &amp; Ozone ($\\text{O}_3$)</strong></td>
              <td>$78\\%\\text{ N}_2$, $21\\%\\text{ O}_2$ for respiration; stratospheric <strong>ozone layer</strong> blocks harmful UV-B/UV-C radiation; burns up meteors</td>
            </tr>
            <tr>
              <td><strong>3. Natural Greenhouse Effect</strong></td>
              <td>Trace $\\text{CO}_2$, $\\text{H}_2\\text{O}$ vapour, $\\text{CH}_4$ trap infrared heat, raising Earth's average from $-18^\\circ\\text{C}$ to a pleasant <strong>$+15^\\circ\\text{C}$</strong></td>
            </tr>
            <tr>
              <td><strong>4. Magnetosphere</strong></td>
              <td>Molten iron outer core generates magnetic field deflecting deadly solar wind particles</td>
            </tr>
            <tr>
              <td><strong>5. Hydrosphere &amp; Plate Tectonics</strong></td>
              <td>Water cycle regulates climate; tectonics recycle carbon &amp; minerals</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Natural Greenhouse vs Enhanced Global Warming</span>
          <p>The <strong>natural</strong> greenhouse effect makes Earth habitable ($+15^\\circ\\text{C}$). However, burning coal, oil, and deforestation injects excess $\\text{CO}_2$ and $\\text{CH}_4$, creating an <strong>enhanced greenhouse effect</strong> that causes global warming, glacier melt, and extreme weather.</p>
        </div>

        <h2>3. Worked Analyses &amp; Calculations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Freshwater Scarcity Math</span>
          <p><strong>Problem:</strong> $97.5\\%$ of Earth's water is salty ocean water. Of the remaining $2.5\\%$ freshwater, roughly $69\\%$ is locked in glaciers/ice caps and $30\\%$ is deep groundwater. What percentage of ALL Earth water is easily accessible liquid surface freshwater (rivers/lakes)?</p>
          <p><strong>Solution:</strong> Surface liquid fraction of freshwater $\\approx 1\\%$. Thus accessible freshwater $= 1\\% \\times 2.5\\% = \\mathbf{0.025\\%}$ (less than $1\\%$ of $1\\%$!)—proving why every drop counts!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Montreal Protocol Success</span>
          <p><strong>Case Study:</strong> CFCs (chlorofluorocarbons) in old fridges/sprays destroyed stratospheric ozone. Under the <strong>1987 Montreal Protocol</strong>, nations phased out CFCs—allowing the ozone hole to begin healing!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Sustainable Action (Mission LiFE)</span>
          <p>Practical climate stewardship: solar/wind transition, rainwater harvesting, public transit, circular 3Rs (Reduce–Reuse–Recycle), and conserving wetlands &amp; mangroves.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Don't Confuse Ozone Depletion &amp; Global Warming!</span>
          <ul>
            <li><strong>Ozone depletion</strong> is caused mainly by <strong>CFCs</strong> (letting in UV rays); <strong>Global warming</strong> is driven by excess <strong>greenhouse gases</strong> like $\\text{CO}_2$ and $\\text{CH}_4$ (trapping outgoing infrared heat).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Without Earth's natural greenhouse effect, approximately what would Earth's average surface temperature be?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "+45°C" },
            { id: "b", text: "−18°C (frozen)" },
            { id: "c", text: "+15°C" },
            { id: "d", text: "+100°C" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Natural greenhouse gases keep Earth around +15°C instead of a frozen −18°C.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which protective atmospheric layer absorbs harmful ultraviolet (UV) radiation from the Sun before it reaches living cells?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tropospheric fog" },
            { id: "b", text: "Stratospheric ozone (O₃) layer" },
            { id: "c", text: "Nitrogen-argon boundary" },
            { id: "d", text: "Oceanic thermocline" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The stratospheric ozone layer shields DNA and skin/plants from damaging solar UV radiation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Less than 1% of all water on Earth is easily accessible liquid freshwater in rivers and lakes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. 97.5% is saline ocean water, and most of the 2.5% freshwater is locked in ice caps and deep aquifers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL features that make Earth uniquely capable of sustaining complex life:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Location in the Sun's Goldilocks habitable zone allowing liquid water" },
            { id: "b", text: "A magnetic field deflecting harmful solar wind particles" },
            { id: "c", text: "An atmosphere rich in nitrogen and oxygen with an ozone UV shield" },
            { id: "d", text: "Complete absence of any greenhouse gases" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) protect and sustain life; total absence of greenhouse gases would freeze Earth solid.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
