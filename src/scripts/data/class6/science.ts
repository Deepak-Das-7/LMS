import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS6_SCIENCE: SeedSubjectSpec = {
  name: "Science",
  description:
    "Curiosity (NCERT Class 6) — Scientific method, biodiversity, nutrition, magnets, measurement, materials, temperature, water states, separation, living characteristics, natural treasures, and space across 12 chapters.",
  books: [
    {
      title: "Class 6 Curiosity — Complete Science Concepts, Experiments & Revision Guide",
      author: "EduPulse Science Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Downloadable PDF guide summarizing experiments, definitions, nutrition deficiency charts, SI units, separation methods, and space facts across all 12 chapters of Class 6 Curiosity.",
      fileName: "class6-curiosity-science-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Scientific Thinking, Living World, Nutrition, Magnets & Motion (Ch. 1 - 6)",
          lines: [
            "1. The Wonderful World of Science: Observation, questioning, hypothesis, experimentation, and conclusion.",
            "2. Diversity in the Living World: Herbs/shrubs/trees; taproot vs fibrous root; parallel vs reticulate venation; monocot vs dicot; habitats & adaptations.",
            "3. Mindful Eating: Carbohydrates, fats, proteins, vitamins (A, B1, C, D), minerals (Iron, Calcium, Iodine), deficiency diseases & food miles.",
            "4. Exploring Magnets: Magnetic vs non-magnetic materials; North/South poles; attraction/repulsion; magnetic compass.",
            "5. Measurement of Length and Motion: SI unit metre (m); parallax error; rectilinear, circular, and periodic motion.",
            "6. Materials Around Us: Lustre, hardness, solubility, transparency, density/mass/volume.",
          ],
        },
        {
          heading: "Part II: Heat, Water, Separation, Life, Resources & Space (Ch. 7 - 12)",
          lines: [
            "7. Temperature and its Measurement: Clinical vs laboratory thermometers; Celsius (deg C), Kelvin (K); normal body temp 37.0 deg C (98.6 deg F).",
            "8. A Journey through States of Water: Ice-water-vapour; evaporation, condensation, melting, freezing; cooling by evaporation; water cycle.",
            "9. Methods of Separation: Handpicking, threshing, winnowing, sieving, sedimentation, decantation, filtration, evaporation, magnetic separation.",
            "10. Living Creatures: Growth, movement, nutrition, respiration, excretion, response to stimuli, reproduction, seed germination.",
            "11. Nature's Treasures: Air, water, sunlight, forests, soil/rocks/minerals, fossil fuels vs renewables.",
            "12. Beyond Earth: Constellations (Ursa Major, Orion), Polaris, Sun, 8 Planets, Moon, Asteroid Belt, Milky Way galaxy.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 6 Science — Curiosity Term I Assessment (Ch. 1 to 6)",
      description:
        "Comprehensive Science assessment covering Scientific Method, Biodiversity, Nutrition, Magnets, Measurement & Motion, and Materials.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "The Wonderful World of Science",
        "Diversity in the Living World",
        "Mindful Eating: A Path to a Healthy Body",
        "Exploring Magnets",
        "Measurement of Length and Motion",
        "Materials Around Us",
      ],
    },
    {
      title: "Class 6 Science — Curiosity Term II Assessment (Ch. 7 to 12)",
      description:
        "Comprehensive Science assessment covering Temperature, States of Water, Separation Methods, Living Characteristics, Natural Treasures, and Beyond Earth.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Temperature and its Measurement",
        "A Journey through States of Water",
        "Methods of Separation in Everyday Life",
        "Living Creatures: Exploring their Characteristics",
        "Nature’s Treasures",
        "Beyond Earth",
      ],
    },
  ],
  chapters: [
    {
      title: "The Wonderful World of Science",
      description:
        "Introduction to science, curiosity, and the step-by-step scientific method.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Why does the sky turn orange at sunset? Why does milk boil over if left unattended, or why do stars twinkle? <strong>Science</strong> begins with one simple spark: <strong>Curiosity</strong>! Chapter 1 introduces how scientists—and everyday problem-solvers like a bicycle mechanic, a farmer, or a cook—use the <strong>Scientific Method</strong> to observe carefully, test ideas fairly, and uncover how the universe works.</p>
        <ul>
          <li>Understand science as an active process of <strong>observing, questioning, hypothesising, experimenting, and concluding</strong>.</li>
          <li>Design a <strong>fair test</strong> by changing only one variable at a time while keeping other conditions constant.</li>
          <li>Apply scientific curiosity to everyday mysteries—from kitchen chemistry to Earth, water, and outer space.</li>
        </ul>

        <h2>2. Steps of the Scientific Method</h2>
        <table>
          <thead>
            <tr>
              <th>Step</th>
              <th>What You Do</th>
              <th>Everyday Example (Pen Won't Write)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Observe</td>
              <td>Notice something carefully using senses</td>
              <td>The pen stops leaving ink on paper</td>
            </tr>
            <tr>
              <td>2. Question</td>
              <td>Ask <em>Why?</em> or <em>How?</em></td>
              <td>Why has the ink stopped flowing?</td>
            </tr>
            <tr>
              <td>3. Hypothesise</td>
              <td>Make a testable guess</td>
              <td>Maybe the ink refill is empty, or ink dried at the tip</td>
            </tr>
            <tr>
              <td>4. Test / Experiment</td>
              <td>Check or run a fair test</td>
              <td>Open the pen to inspect the refill</td>
            </tr>
            <tr>
              <td>5. Analyse &amp; Conclude</td>
              <td>Decide if the guess was right or try another</td>
              <td>Refill is full &rarr; warm/wipe the nib and test again!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Science Connects Every Scale of Life</span>
          <p>In Class 6 <em>Curiosity</em>, scientific thinking guides us across four realms: <strong>Living Diversity &amp; Food</strong>, <strong>Matter &amp; Separation</strong>, <strong>Motion, Magnets &amp; Temperature</strong>, and <strong>Nature's Treasures &amp; Space</strong>!</p>
        </div>

        <h2>3. Solved Examples & Inquiry Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Fair Testing</span>
          <p><strong>Question:</strong> Ritu wants to test whether plants grow faster in sunlight or shade. What must she keep identical between the two potted plants?</p>
          <p><strong>Answer:</strong> Same plant species, same pot size and soil type, equal volume of water, and same temperature—changing <strong>only sunlight</strong> (one variable) so the test is fair!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Teamwork &amp; Peer Checking in Science</span>
          <p><strong>Insight:</strong> Scientific discoveries rarely happen alone—researchers around the world share measurements, repeat each other's tests to verify accuracy, and build on earlier discoveries (just like how telescope improvements led from Galileo to modern space telescopes!).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Science in Everyday Troubleshooting</span>
          <p><strong>Scenario:</strong> A bicycle tyre goes flat. You pump air and hear a hiss, dip the tube in a tub of water to spot rising bubbles (observation &amp; testing), locate the pinhole, and patch it—that is pure scientific problem-solving!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Core Attitude: Wrong Guesses Are Useful!</span>
          <p>A hypothesis is an educated, <strong>testable guess</strong>—if an experiment proves it wrong, scientists celebrate ruling out a false lead, learn from the evidence, and test a better idea!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "The Wonderful World of Science — Scientific Method Sheet",
          description: "5-step scientific method sequence and fair-testing checklist.",
          htmlContent: `
            <h2>Scientific Method Quick Sheet</h2>
            <ol>
              <li><strong>Observe</strong> carefully &rarr; <strong>Question</strong> (Why/How?) &rarr; <strong>Hypothesise</strong> (testable guess) &rarr; <strong>Experiment</strong> (fair test, 1 variable changed) &rarr; <strong>Analyse &amp; Conclude</strong>.</li>
              <li><strong>Fair Test Rule:</strong> Change only 1 factor; keep all other conditions identical!</li>
            </ol>
          `,
        },
      ],
      questions: [
        {
          text: "What is the correct order of steps in the Scientific Method?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Conclude -> Guess -> Ignore observation" },
            { id: "b", text: "Observe -> Question -> Hypothesise -> Test/Experiment -> Conclude" },
            { id: "c", text: "Experiment -> Never analyse -> Memorise" },
            { id: "d", text: "Guess -> Publish without testing" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Scientific inquiry starts with careful observation and questioning, followed by forming a hypothesis, testing it fairly, and drawing evidence-based conclusions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a fair scientific experiment, we should change only one factor (variable) at a time while keeping other conditions the same.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Changing only one variable lets us be sure which factor actually caused the observed effect.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is a 'hypothesis' in science?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A testable possible answer or explanation based on observation" },
            { id: "b", text: "A rule that can never be tested" },
            { id: "c", text: "A glass measuring flask" },
            { id: "d", text: "A final unchangeable law" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A hypothesis is an educated, testable guess used to design an experiment.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL habits that make someone a good young scientist:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Observing carefully and asking 'Why?'" },
            { id: "b", text: "Testing ideas honestly and recording results" },
            { id: "c", text: "Collaborating and learning from mistakes" },
            { id: "d", text: "Ignoring results that disagree with your guess" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Curiosity, honest evidence recording, and collaboration drive science forward.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Ritu's fair test to see whether tomato plants grow faster in sunlight or shade, which factor MUST she vary between the two potted plants?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only the exposure to sunlight" },
            { id: "b", text: "Both soil type and watering amount" },
            { id: "c", text: "Plant species and pot size" },
            { id: "d", text: "Every condition at once" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "In a fair test, only the single variable under investigation (sunlight) should differ while species, pot size, soil, and water remain identical.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When you pump air into a flat bicycle tyre tube and dip it in a tub of water to spot rising bubbles, which step of the scientific method are you carrying out?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ignoring evidence" },
            { id: "b", text: "Testing/experimenting and observing to locate the pinhole" },
            { id: "c", text: "Memorising textbook laws without checking" },
            { id: "d", text: "Publishing a conclusion before checking the tube" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Dipping the inflated tube in water is a practical test that produces observable air bubbles to confirm where the leak is located.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is a hypothesis that turns out to be wrong during an experiment still valuable to scientists?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It rules out a false explanation using evidence and guides them to test a better hypothesis" },
            { id: "b", text: "It proves science does not require experiments" },
            { id: "c", text: "It allows scientists to hide unfavourable measurements" },
            { id: "d", text: "It turns the hypothesis into an unchangeable law immediately" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Disproving a testable guess provides concrete evidence that narrows down the true cause and improves the next experiment.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Repeating experiments and sharing measurements with other scientists helps verify accuracy and reliability.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Peer verification and repeatability ensure scientific findings are trustworthy and not accidental.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL conditions that must be kept CONSTANT in a fair test comparing plant growth in sunlight versus shade:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Same plant species" },
            { id: "b", text: "Equal volume of water given to each pot" },
            { id: "c", text: "Same pot size and soil type" },
            { id: "d", text: "Putting rich compost in one pot and pure gravel in the other" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Keeping species (a), water volume (b), and soil/pot size (c) identical ensures any growth difference comes solely from sunlight.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Diversity in the Living World",
      description:
        "Grouping plants (herbs, shrubs, trees; roots, venation, seeds) and animals, habitats, and adaptive features.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Take a walk through a park, desert, or mountain forest—you will spot tiny mosses, grass blades, bushy roses, towering banyan trees, hopping frogs, and soaring eagles! Chapter 2 classifies this rich <strong>biodiversity</strong> by stem type, leaf venation, root system, and seed structure, and links plant and animal <strong>adaptations</strong> directly to their habitats.</p>
        <ul>
          <li>Group plants into <strong>herbs, shrubs, trees, climbers, and creepers</strong>.</li>
          <li>Connect <strong>leaf venation (reticulate vs parallel)</strong> to <strong>root systems (taproot vs fibrous)</strong> and <strong>seed cotyledons (dicot vs monocot)</strong>.</li>
          <li>Explain how desert, mountain, and aquatic organisms adapt to survive extreme habitats.</li>
        </ul>

        <h2>2. Plant Classification & Leaf-Root-Seed Connection</h2>
        <table>
          <thead>
            <tr>
              <th>Plant Group</th>
              <th>Stem &amp; Height</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Herbs</strong></td>
              <td>Soft, green, tender stems; short</td>
              <td>Tomato, coriander, mint, tulsi</td>
            </tr>
            <tr>
              <td><strong>Shrubs</strong></td>
              <td>Hard woody stems branching near the ground; medium height</td>
              <td>Rose, hibiscus, lemon, bougainvillea</td>
            </tr>
            <tr>
              <td><strong>Trees</strong></td>
              <td>Thick, hard brown trunk branching high up; tall</td>
              <td>Mango, neem, banyan, peepal</td>
            </tr>
            <tr>
              <td><strong>Climbers &amp; Creepers</strong></td>
              <td>Weak stems; climbers coil upward with tendrils/support, creepers spread on ground</td>
              <td>Climbers: Money plant, pea | Creepers: Pumpkin, watermelon</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Pattern: Dicots vs Monocots</span>
          <ul>
            <li><strong>Dicots (2 cotyledons / seed halves, e.g., pea, gram, mango):</strong> Have <strong>Reticulate (net-like) leaf venation</strong> and a <strong>Taproot</strong> (one thick main root with side roots).</li>
            <li><strong>Monocots (1 cotyledon, e.g., wheat, maize, grass, banana):</strong> Have <strong>Parallel leaf venation</strong> and <strong>Fibrous roots</strong> (a bunch of thin roots from stem base).</li>
          </ul>
        </div>

        <h2>3. Solved Examples & Adaptations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Predicting Roots from a Leaf</span>
          <p><strong>Problem:</strong> A student finds a fallen peepal leaf with a net-like web of veins (reticulate venation). What kind of root and seed does the tree have?</p>
          <p><strong>Solution:</strong> Reticulate venation &rarr; <strong>Taproot system</strong> and <strong>Dicotyledonous (2-part) seed</strong>! (Conversely, a grass blade with parallel veins indicates fibrous roots and a monocot seed.)</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Adaptations in Extreme Habitats</span>
          <ul>
            <li><strong>Desert Cactus &amp; Camel:</strong> Cactus leaves shrink to spines to cut water loss while thick green stems store water &amp; photosynthesise. Hot-desert camels have long legs, padded broad feet, and fat-storing humps; cold-desert camels (Ladakh) have shorter legs and thick double winter coats!</li>
            <li><strong>Mountain Deodar Tree &amp; Mountain Goat:</strong> Conical tree shape and sloping needle leaves let heavy snow slide off; mountain goats have strong hooves for rocky cliffs.</li>
            <li><strong>Aquatic Fish &amp; Lotus:</strong> Streamlined fish bodies, fins, and gills; lotus leaves have waxy waterproof coating so water rolls off!</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Sacred Groves &amp; Protecting Biodiversity</span>
          <p>India's traditional <strong>sacred groves</strong> (protected community forest patches) shelter rare medicinal herbs, birds, and insects—showing how habitat conservation prevents species extinction.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Memory Hook: "R-T-D" vs "P-F-M"</span>
          <p><strong>R</strong>eticulate veins &harr; <strong>T</strong>aproot &harr; <strong>D</strong>icot | <strong>P</strong>arallel veins &harr; <strong>F</strong>ibrous root &harr; <strong>M</strong>onocot! Also remember: organisms live in terrestrial (land) OR aquatic (water) habitats, while amphibians like frogs adapt to both!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Diversity in the Living World — Plant & Adaptation Sheet",
          description: "Quick chart for R-T-D vs P-F-M plant matching and desert/mountain/aquatic adaptations.",
          htmlContent: `
            <h2>Biodiversity Quick Sheet</h2>
            <ul>
              <li><strong>Dicot Pattern (R-T-D):</strong> Reticulate venation + Taproot + Two cotyledons (gram, mango, hibiscus).</li>
              <li><strong>Monocot Pattern (P-F-M):</strong> Parallel venation + Fibrous root + One cotyledon (wheat, grass, maize).</li>
              <li><strong>Adaptations:</strong> Cactus (spines), Deodar (conical snow-shedding shape), Fish (gills &amp; streamlined body).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A plant has parallel venation in its leaves (like grass or maize). Which type of root system does it most likely have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Taproot" },
            { id: "b", text: "Fibrous root" },
            { id: "c", text: "Aerial pillar root only" },
            { id: "d", text: "No roots at all" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Monocot plants with parallel leaf venation (wheat, grass, maize) generally possess fibrous roots.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Shrubs have soft, green, tender stems and grow much taller than banyan trees.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Herbs have soft green stems; shrubs have hard woody stems branching near the base and are medium-sized.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do desert cacti have leaves modified into sharp spines?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To reduce water loss in hot dry deserts and deter grazing animals" },
            { id: "b", text: "To trap snow" },
            { id: "c", text: "To swim in ponds" },
            { id: "d", text: "To attract mosquitoes" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Spines minimize surface area for transpiration (water loss), while the thick green stem performs photosynthesis and stores water.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL features commonly found in dicot plants (like pea, gram, and mango):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Two cotyledons inside the seed" },
            { id: "b", text: "Reticulate (net-like) leaf venation" },
            { id: "c", text: "Taproot system" },
            { id: "d", text: "Parallel leaf veins" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Dicots feature two seed leaves (cotyledons), net-like reticulate venation, and a taproot.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Plants with weak stems that coil upward using tendrils or support (like pea and money plant) are called _____, whereas those spreading along the ground (like pumpkin) are called _____.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shrubs; herbs" },
            { id: "b", text: "Climbers; creepers" },
            { id: "c", text: "Trees; shrubs" },
            { id: "d", text: "Monocots; dicots" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Climbers grow upward by clinging to a support, while creepers spread horizontally across the ground.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A student examines a fallen peepal leaf and sees a net-like web of veins (reticulate venation). Which root system and seed type does the peepal tree have?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fibrous root and monocot seed" },
            { id: "b", text: "Taproot system and dicotyledonous (two-part) seed" },
            { id: "c", text: "No roots and spore-only reproduction" },
            { id: "d", text: "Fibrous root and no cotyledons" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Remember R-T-D: Reticulate venation corresponds to a Taproot system and Dicot seeds (two cotyledons).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does a cold-desert camel in Ladakh differ in adaptation from a hot-desert camel in Rajasthan?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ladakh camels have shorter legs and thick double winter coats, while hot-desert camels have long legs to keep bodies away from hot sand" },
            { id: "b", text: "Ladakh camels have gills for underwater swimming" },
            { id: "c", text: "Hot-desert camels shed snow using conical needles" },
            { id: "d", text: "Both camels have identical short hair and zero body fat" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Hot-desert camels have long legs and broad padded feet for hot sand, whereas Ladakh's cold-desert Bactrian camels have shorter legs, two humps, and thick double coats for freezing winters.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Mountain deodar trees have a conical shape and sloping needle-like leaves so heavy snow slides off easily without breaking branches.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Conical crowns and sloping needle leaves prevent heavy snow accumulation in cold mountain habitats.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate habitat adaptations in plants and animals:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Streamlined bodies, fins, and gills help fish swim and breathe in water" },
            { id: "b", text: "Lotus leaves have a waxy waterproof coating so water rolls off" },
            { id: "c", text: "Mountain goats have strong hooves for climbing rocky slopes" },
            { id: "d", text: "Broad floating lotus leaves are adapted for waterless Sahara sand dunes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Fish (a), lotus (b), and mountain goats (c) show true habitat adaptations; lotus is an aquatic plant, not a desert plant.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Mindful Eating: A Path to a Healthy Body",
      description:
        "Components of food, testing starch/fats/proteins, deficiency diseases, millets, balanced diet, and food miles.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Food fuels every heartbeat, thought, and sprint! Chapter 3 connects traditional Indian dietary wisdom (including climate-resilient <strong>millets / Shri Anna</strong> like ragi, jowar, and bajra) with modern nutritional science—teaching how to test foods for nutrients, build a balanced diet with dietary fibre and water, prevent deficiency diseases, and cut <strong>food miles</strong>.</p>
        <ul>
          <li>Classify nutrients into <strong>energy-giving (carbohydrates, fats), body-building (proteins), and protective (vitamins, minerals)</strong>, plus roughage &amp; water.</li>
          <li>Perform qualitative lab tests for <strong>starch, protein, and fats</strong>.</li>
          <li>Identify symptoms and prevention of major vitamin &amp; mineral deficiency diseases.</li>
        </ul>

        <h2>2. Nutrients, Lab Tests & Deficiency Diseases</h2>
        <table>
          <thead>
            <tr>
              <th>Nutrient</th>
              <th>Simple Food Test / Rich Sources</th>
              <th>Deficiency Disease &amp; Symptoms</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Carbohydrate (Starch)</strong></td>
              <td>Add dilute <strong>Iodine solution</strong> &rarr; turns <strong>Blue-Black</strong> (rice, potato, wheat)</td>
              <td>Fatigue / lack of energy</td>
            </tr>
            <tr>
              <td><strong>Protein</strong></td>
              <td>Copper sulphate + caustic soda &rarr; turns <strong>Violet</strong> (pulses, milk, eggs, soya)</td>
              <td>Stunted growth, swelling, weak immunity</td>
            </tr>
            <tr>
              <td><strong>Fat</strong></td>
              <td>Press on paper &rarr; leaves an <strong>Oily translucent patch</strong> (ghee, nuts, oils)</td>
              <td>Lack of insulation &amp; reserve energy</td>
            </tr>
            <tr>
              <td><strong>Vitamin A</strong></td>
              <td>Carrots, papaya, spinach, milk</td>
              <td><strong>Night blindness</strong> (poor vision in dim light)</td>
            </tr>
            <tr>
              <td><strong>Vitamin B<sub>1</sub> / C / D</strong></td>
              <td>Whole grains (B1); Amla/citrus (C); Sunlight/milk (D)</td>
              <td>B1: <strong>Beriberi</strong> | C: <strong>Scurvy</strong> (bleeding gums) | D: <strong>Rickets</strong> (soft bent bones)</td>
            </tr>
            <tr>
              <td><strong>Minerals (Iodine / Iron / Calcium)</strong></td>
              <td>Iodised salt; Spinach/jaggery; Milk/ragi</td>
              <td>Iodine: <strong>Goitre</strong> | Iron: <strong>Anaemia</strong> | Calcium: Weak bones/teeth</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Don't Forget Roughage (Dietary Fibre) &amp; Millets!</span>
          <p><strong>Dietary fibre</strong> (from whole grains, fruits, salads, vegetables) provides no energy directly yet helps food move smoothly through our gut and prevents constipation! <strong>Millets</strong> (<em>jowar, bajra, ragi</em>) are nutrient-rich Indian supergrains packed with iron, calcium, and fibre.</p>
        </div>

        <h2>3. Solved Examples & Nutritional Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Diagnosing Nutrient Deficiency</span>
          <p><strong>Problem:</strong> A child experiences bleeding gums, loose teeth, and slow wound healing. Another child feels tired easily and looks pale. Diagnose both!</p>
          <p><strong>Solution:</strong> Bleeding gums indicate <strong>Scurvy</strong> (<strong>Vitamin C</strong> deficiency—eat <em>amla, guava, lemon, oranges</em>). Fatigue and paleness indicate <strong>Anaemia</strong> (<strong>Iron</strong> deficiency—eat <em>spinach, jaggery, ragi, dates</em>)!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Why Avoid Over-Washing or Over-Cooking?</span>
          <p><strong>Explanation:</strong> <strong>Vitamin C</strong> is heat-sensitive and easily destroyed during prolonged boiling or frying, and water-soluble vitamins wash away if cut vegetables are soaked or rinsed repeatedly after peeling. Wash whole vegetables <em>before</em> peeling/cutting!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Food Miles &amp; Local Seasonal Eating</span>
          <p><strong>Food miles</strong> measure the distance food travels from farm to plate. Eating fresh, seasonal, locally grown millets and produce cuts transport fuel pollution, supports local farmers, and preserves nutrients!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Quick Test Colours &amp; Balanced Diet</span>
          <p><strong>Starch + Iodine = Blue-Black</strong> | <strong>Protein + CuSO<sub>4</sub> + NaOH = Violet</strong> | <strong>Fat + Paper = Translucent Oily Patch</strong>. Eating only junk food (high fat/sugar, low vitamins/fibre) causes obesity and hidden nutrient deficiencies!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Mindful Eating — Food Tests & Deficiency Diseases Chart",
          description: "Quick reference for nutrient tests, vitamin/mineral deficiencies, and food miles.",
          htmlContent: `
            <h2>Nutrition &amp; Food Tests Quick Sheet</h2>
            <ul>
              <li><strong>Tests:</strong> Starch (Iodine &rarr; Blue-Black) | Protein (CuSO<sub>4</sub>+NaOH &rarr; Violet) | Fat (Oily patch).</li>
              <li><strong>Deficiencies:</strong> Vit A &rarr; Night blindness | Vit B1 &rarr; Beriberi | Vit C &rarr; Scurvy | Vit D &rarr; Rickets | Iodine &rarr; Goitre | Iron &rarr; Anaemia.</li>
              <li><strong>Food Miles:</strong> Shorter farm-to-plate distance = fresher food + lower carbon footprint!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Adding dilute iodine solution to a boiled potato slice turns it blue-black. Which nutrient does this confirm?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Protein" },
            { id: "b", text: "Starch (Carbohydrate)" },
            { id: "c", text: "Vitamin D" },
            { id: "d", text: "Iron" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Iodine reacts with starch to produce a characteristic blue-black colour.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Deficiency of Iodine in the diet causes a swelling of the neck gland called Goitre.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Iodine deficiency leads to thyroid gland enlargement (Goitre), prevented easily by using iodised salt.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which deficiency disease causes soft, bent bones in children due to lack of Vitamin D?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Scurvy" },
            { id: "b", text: "Rickets" },
            { id: "c", text: "Beriberi" },
            { id: "d", text: "Night blindness" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Vitamin D helps the body absorb calcium for strong bones; its deficiency causes Rickets.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct nutrient-to-deficiency pairs:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Vitamin A -> Night blindness" },
            { id: "b", text: "Vitamin C -> Scurvy (bleeding gums)" },
            { id: "c", text: "Iron -> Anaemia" },
            { id: "d", text: "Vitamin B1 -> Goitre" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Vitamin A (night blindness), Vitamin C (scurvy), and Iron (anaemia) are correct. Vitamin B1 deficiency causes Beriberi; Iodine deficiency causes Goitre.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When a crushed pulse paste is mixed with copper sulphate and caustic soda solutions and turns violet, which nutrient is present?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Starch" },
            { id: "b", text: "Fat" },
            { id: "c", text: "Protein" },
            { id: "d", text: "Dietary fibre" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A violet colour with copper sulphate (CuSO4) and caustic soda (NaOH) confirms the presence of proteins.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What do 'food miles' measure, and why are locally grown seasonal millets (like ragi, jowar, and bajra) encouraged?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The distance food travels from farm to plate; local millets cut transport pollution and supply iron, calcium, and fibre" },
            { id: "b", text: "The number of calories burned while jogging one mile" },
            { id: "c", text: "The height of grain stalks on a farm" },
            { id: "d", text: "Only the price of imported packaged snacks" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Shorter farm-to-plate food miles lower fuel pollution and preserve freshness, while Indian millets (Shri Anna) provide rich minerals and fibre.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why should whole vegetables be washed BEFORE peeling and cutting, and why should prolonged boiling of citrus/Vitamin-C foods be avoided?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Washing after cutting washes away water-soluble vitamins, and Vitamin C is destroyed by prolonged heat" },
            { id: "b", text: "Washing whole vegetables turns starch into fat" },
            { id: "c", text: "Boiling vegetables creates extra Vitamin C automatically" },
            { id: "d", text: "Peeling removes all carbohydrates from potatoes" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Water-soluble vitamins leach out when cut pieces are rinsed or soaked, and Vitamin C easily breaks down under prolonged high heat.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Dietary fibre (roughage) supplies large amounts of direct energy to our muscles, just like carbohydrates and fats.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Roughage provides no direct energy or nutrients, yet adds bulk that helps food move smoothly through the gut and prevents constipation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL nutrient-rich foods that help prevent Scurvy (Vitamin C deficiency) or Anaemia (Iron deficiency):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Amla and citrus fruits (lemon, orange) for Vitamin C" },
            { id: "b", text: "Spinach, jaggery, and ragi for Iron" },
            { id: "c", text: "Guava for Vitamin C" },
            { id: "d", text: "Refined white sugar candies for both Vitamin C and Iron" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Amla, citrus fruits, and guava supply Vitamin C (preventing Scurvy), while spinach, jaggery, and ragi supply Iron (preventing Anaemia).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Exploring Magnets",
      description:
        "Magnetic vs non-magnetic materials, poles of a magnet, attraction & repulsion, making a magnet, and magnetic compass.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>From refrigerator doors to electric motors and sailors' compasses, <strong>magnets</strong> exert invisible forces across space—even through paper, wood, or water! Chapter 4 explores magnetic vs non-magnetic materials, North and South poles, repulsion as the surest test of magnetism, making a needle compass, and caring for magnets.</p>
        <ul>
          <li>Classify materials into <strong>magnetic (iron, nickel, cobalt)</strong> and <strong>non-magnetic</strong>.</li>
          <li>Explain why magnetic poles always exist in <strong>North–South pairs</strong> and apply attraction/repulsion rules.</li>
          <li>Build and calibrate a simple floating <strong>magnetic compass</strong> and store magnets properly.</li>
        </ul>

        <h2>2. Magnetic Materials, Poles & Interactions</h2>
        <table>
          <thead>
            <tr>
              <th>Property / Concept</th>
              <th>Rule / Observation</th>
              <th>Examples / Application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Magnetic Materials</strong></td>
              <td>Strongly attracted by a magnet</td>
              <td>Iron, Nickel, Cobalt, Steel</td>
            </tr>
            <tr>
              <td><strong>Non-Magnetic Materials</strong></td>
              <td>Not attracted by a magnet</td>
              <td>Copper, Aluminium, Gold, Wood, Plastic, Glass</td>
            </tr>
            <tr>
              <td><strong>Pole Strength</strong></td>
              <td>Strongest near the two ends (North &amp; South poles), weakest at the middle</td>
              <td>Iron filings cluster thickly at the ends of a bar magnet</td>
            </tr>
            <tr>
              <td><strong>Like vs Unlike Poles</strong></td>
              <td>Like poles <strong>repel</strong> (<span class="note-formula">N-N, S-S</span>); Unlike poles <strong>attract</strong> (<span class="note-formula">N-S</span>)</td>
              <td>Repulsion proves an unknown bar is truly a magnet!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Inseparable Magnetic Poles</span>
          <p>Every magnet ALWAYS has both a <strong>North (N)</strong> and a <strong>South (S)</strong> pole—even if you cut or break a bar magnet into 10 pieces, every single tiny piece becomes a complete dipole magnet with both N and S poles! Monopoles do not exist in ordinary magnets.</p>
        </div>

        <h2>3. Solved Examples & Lab Investigations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Surest Test of a Magnet</span>
          <p><strong>Question:</strong> You are given two identical-looking shiny metal bars—one is a magnet and one is plain iron. How can you tell which is the magnet without any other magnet, or using one known magnet?</p>
          <p><strong>Solution:</strong> Without another magnet: hang one bar freely by a thread at its centre—a true magnet always settles along the geographic <strong>North–South direction</strong>! With a known magnet: test both ends for <strong>repulsion</strong> (plain iron is only attracted by both poles, whereas a true magnet repels the matching like pole!).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Making a Needle Compass</span>
          <p>Stroke an iron sewing needle 30–40 times in <strong>one single direction</strong> (lift and return through the air—never rub back-and-forth!) with one pole of a bar magnet. Push the magnetised needle through a tiny cork floating in water away from iron tables—it aligns North–South!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Magnetic Force Passes Through Non-Magnetic Barriers</span>
          <p>Place a paperclip inside a plastic cup or on top of a wooden desk and slide a magnet underneath—the paperclip moves! Magnetic effects pass cleanly through non-magnetic barriers like paper, glass, plastic, wood, and water.</p>
        </div>

        <h2>4. Common Misconceptions & Protecting Magnets</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Care &amp; Common Mistakes</span>
          <ul>
            <li><strong>Not All Metals Are Magnetic:</strong> Copper, aluminium, silver, and gold are metals yet <em>non-magnetic</em>! Only iron, nickel, cobalt (and their alloys like steel) are attracted by everyday magnets.</li>
            <li><strong>Storing Magnets Safely:</strong> Magnets lose strength if <strong>heated, hammered, or dropped</strong>. Store bar magnets in pairs with unlike poles side-by-side separated by wood and soft-iron <strong>keepers</strong> across the ends.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Exploring Magnets — Poles, Compass & Care Sheet",
          description: "Quick rules on magnetic metals, repulsion test, needle magnetisation, and keepers.",
          htmlContent: `
            <h2>Magnets Quick Sheet</h2>
            <ul>
              <li><strong>Magnetic Trio:</strong> Iron, Nickel, Cobalt (Copper/Aluminium/Plastic are NON-magnetic).</li>
              <li><strong>Surest Test:</strong> <strong>Repulsion</strong> (like poles N-N or S-S push apart).</li>
              <li><strong>Direction Rule:</strong> A freely suspended magnet/compass aligns <strong>North–South</strong>.</li>
              <li><strong>Care:</strong> Avoid heat, hammering, dropping; store with soft-iron keepers.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which set lists ONLY magnetic materials?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Iron, Nickel, Cobalt" },
            { id: "b", text: "Copper, Aluminium, Plastic" },
            { id: "c", text: "Iron, Wood, Glass" },
            { id: "d", text: "Gold, Silver, Cobalt" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Iron, nickel, and cobalt are the three common magnetic metals attracted by a magnet.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If you break a bar magnet into two halves, one half will have only a North pole and the other only a South pole.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Magnetic poles always exist in North–South pairs; breaking a magnet creates two smaller complete magnets, each with both N and S poles.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the surest test to identify whether a metallic bar is itself a magnet (and not just plain iron)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Attraction" },
            { id: "b", text: "Repulsion with another magnet" },
            { id: "c", text: "Weight" },
            { id: "d", text: "Shiny colour" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Plain iron is attracted by both poles of a magnet, whereas only a true magnet can repel another magnet when like poles face.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL actions that can weaken or damage a permanent magnet:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Heating it strongly over a flame" },
            { id: "b", text: "Hammering it repeatedly" },
            { id: "c", text: "Dropping it frequently from a height" },
            { id: "d", text: "Storing it safely with soft-iron keepers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Heat, hammering, and heavy impacts disturb magnetic alignment inside a magnet; soft-iron keepers preserve it.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When a bar magnet is suspended freely by a thread away from other magnets or iron, along which geographic direction does it align?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "East–West" },
            { id: "b", text: "North–South" },
            { id: "c", text: "Northeast–Southwest" },
            { id: "d", text: "Straight vertically upward" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A freely suspended magnet always settles along Earth's geographic North–South direction, which is the working principle of a magnetic compass.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "To magnetise an iron sewing needle for a homemade floating compass, how should you stroke it with a bar magnet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rub back and forth rapidly using both poles" },
            { id: "b", text: "Stroke 30–40 times in one single direction with one pole, lifting the magnet in the air between strokes" },
            { id: "c", text: "Boil the needle in salted water" },
            { id: "d", text: "Hammer the needle on a wooden table" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Stroking repeatedly in one direction with the same pole aligns magnetic domains inside the iron needle; rubbing back-and-forth cancels the alignment.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student places a steel paperclip inside a plastic cup on a wooden desk and slides a magnet underneath the desk—the paperclip moves! What does this prove?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Magnetic force passes through non-magnetic barriers like plastic and wood" },
            { id: "b", text: "Plastic and wood are strongly magnetic metals" },
            { id: "c", text: "Magnets only work underwater" },
            { id: "d", text: "Steel is a non-magnetic insulator" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Magnetic fields pass cleanly through non-magnetic materials such as paper, glass, plastic, wood, and water.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Every metal—including copper, aluminium, silver, and gold—is strongly attracted by a bar magnet.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Copper, aluminium, silver, and gold are metals yet are non-magnetic; only iron, nickel, cobalt, and their magnetic alloys like steel are strongly attracted.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about magnetic poles and safe storage:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Iron filings cluster most thickly near the two ends (poles) of a bar magnet" },
            { id: "b", text: "Like poles (N–N or S–S) repel each other, while unlike poles (N–S) attract" },
            { id: "c", text: "Bar magnets should be stored in pairs with unlike poles side by side and soft-iron keepers across the ends" },
            { id: "d", text: "The middle of a bar magnet has stronger attraction than its poles" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; a bar magnet's attractive force is strongest near its two ends and weakest in the middle.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Measurement of Length and Motion",
      description:
        "Standard SI units (metre, cm, mm, km), avoiding parallax & zero-error, measuring curved lines, and types of motion.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Before standard units existed, measuring with a <em>handspan</em> or <em>cubit</em> varied from person to person! Chapter 5 explains why the world adopted the <strong>SI system (metre)</strong>, how to measure straight and curved objects accurately without parallax or zero-errors, and how to classify <strong>rectilinear, circular, and periodic motion</strong> (plus reference points!).</p>
        <ul>
          <li>Convert fluently among <span class="note-formula">km, m, cm, mm</span> using the standard SI unit <strong>metre (m)</strong>.</li>
          <li>Eliminate <strong>parallax error</strong> and handle broken/chipped scales correctly.</li>
          <li>Distinguish <strong>rectilinear, circular, oscillatory/periodic, and combined motions</strong> using a reference point.</li>
        </ul>

        <h2>2. Units, Accuracy & Types of Motion</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">SI Unit & Conversions (Remember Reference Points!)</span>
          <p>The SI unit of length is the <strong>metre (m)</strong>. An object is in <strong>motion</strong> if its position changes with time relative to a fixed <strong>reference point</strong> (e.g., a tree or school gate).</p>
          <p><span class="note-formula">1 km = 1,000 m</span> &nbsp;|&nbsp; <span class="note-formula">1 m = 100 cm</span> &nbsp;|&nbsp; <span class="note-formula">1 cm = 10 mm</span></p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Type of Motion</th>
              <th>Definition</th>
              <th>Everyday Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rectilinear (Linear)</strong></td>
              <td>Motion along a straight line</td>
              <td>Soldiers marching straight; stone falling vertically</td>
            </tr>
            <tr>
              <td><strong>Circular</strong></td>
              <td>Motion along a circular path at fixed distance from centre</td>
              <td>Tip of a clock hand; blades of a rotating fan; Ferris wheel</td>
            </tr>
            <tr>
              <td><strong>Periodic / Oscillatory</strong></td>
              <td>Motion that repeats itself after fixed time intervals</td>
              <td>Swinging pendulum; vibrating guitar string; child on a swing</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Step-by-Step Solved Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Using a Broken Ruler &amp; Unit Conversion</span>
          <p><strong>Problem:</strong> The zero mark of a ruler is chipped off. A pencil starts at the <span class="note-formula">2.0 cm</span> mark and ends at the <span class="note-formula">15.7 cm</span> mark. Find its true length in cm and mm.</p>
          <p><strong>Solution:</strong> Subtract start reading from end reading: <span class="note-formula">15.7 cm - 2.0 cm = 13.7 cm</span>. In millimetres: <span class="note-formula">13.7 &times; 10 = 137 mm</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Avoiding Parallax Error</span>
          <p><strong>Rule:</strong> Place the ruler straight along the object (never tilted!) and keep your eye <strong>vertically straight above</strong> the mark you are reading! Viewing from the left or right angle creates a false shift called <strong>parallax error</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Measuring a Curved Line</span>
          <p>Stretch a non-stretchy <strong>cotton thread</strong> carefully along the curved line from start to finish, mark the endpoints on the thread, and then lay the thread straight along a metre scale!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Combined Motions &amp; Symbol Rules!</span>
          <ul>
            <li>A rolling bicycle wheel moves forward in <strong>rectilinear motion</strong> while spinning around its axle in <strong>circular/rotational motion</strong> at the same time!</li>
            <li>Never write plurals or full stops in SI symbols: write <span class="note-formula">5 cm</span> or <span class="note-formula">10 m</span> (NOT "5 cms" or "10 m.").</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Measurement & Motion — SI Units & Motion Types Sheet",
          description: "SI length conversions, broken-scale formula, parallax rule, and motion examples.",
          htmlContent: `
            <h2>Length &amp; Motion Quick Sheet</h2>
            <ul>
              <li><strong>SI Conversions:</strong> <span class="note-formula">1 km = 1000 m</span> | <span class="note-formula">1 m = 100 cm</span> | <span class="note-formula">1 cm = 10 mm</span>.</li>
              <li><strong>Broken Ruler Formula:</strong> <span class="note-formula">Length = Final Mark - Initial Mark</span>.</li>
              <li><strong>Motion Types:</strong> Rectilinear (straight line), Circular (fixed radius), Periodic (repeats in fixed time).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the standard SI unit of length?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Centimetre" },
            { id: "b", text: "Kilometre" },
            { id: "c", text: "Metre" },
            { id: "d", text: "Handspan" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The International System of Units (SI) uses the metre (m) as the base unit of length.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "While reading a scale, keeping your eye slanted sideways instead of straight above the mark causes parallax error.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Your eye must be vertically above the scale mark to prevent parallax reading errors.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "One end of a twig is placed at the 1.5 cm mark of a ruler and the other end reaches 9.8 cm. What is the length of the twig?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8.3 cm" },
            { id: "b", text: "9.8 cm" },
            { id: "c", text: "11.3 cm" },
            { id: "d", text: "7.3 cm" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True length = 9.8 cm - 1.5 cm = 8.3 cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL examples of periodic (repeating) motion:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Swinging pendulum of a wall clock" },
            { id: "b", text: "Child swinging back and forth on a park swing" },
            { id: "c", text: "Vibrating string of a sitar" },
            { id: "d", text: "An apple falling once straight to the ground" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "A pendulum, park swing, and vibrating sitar string repeat their motion after fixed intervals (periodic); a falling apple shows rectilinear motion.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The zero mark of a ruler is broken. A pencil starts at 2.0 cm and ends at 15.7 cm. What is its true length in millimetres (mm)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "13.7 mm" },
            { id: "b", text: "137 mm" },
            { id: "c", text: "157 mm" },
            { id: "d", text: "177 mm" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Length in cm = 15.7 - 2.0 = 13.7 cm. Since 1 cm = 10 mm, 13.7 × 10 = 137 mm.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which notation follows the scientifically correct SI convention for writing a length?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "5cms." },
            { id: "b", text: "5 cm" },
            { id: "c", text: "5 cm." },
            { id: "d", text: "5Cms" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "SI symbols never take a plural 's' or a trailing full stop, and leave a space after the number: 5 cm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When a bicycle moves straight forward along a road, what two types of motion do its wheels perform simultaneously?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rectilinear motion forward and circular/rotational motion around their axles" },
            { id: "b", text: "Only periodic motion without moving forward" },
            { id: "c", text: "Random zig-zag motion only" },
            { id: "d", text: "Zero motion because the road is stationary" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "A rolling wheel advances in a straight line (rectilinear motion) while simultaneously rotating around its central axle (circular motion).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "To measure the length of a curved line accurately, you can lay a non-stretchy cotton thread along the curve and then measure the straightened thread against a metre scale.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Because rigid scales cannot bend along curves, a non-elastic thread transfers the curved path length accurately onto a straight scale.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about length units and types of motion:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "1 km = 1,000 m and 1 m = 100 cm" },
            { id: "b", text: "An object is in motion when its position changes with time relative to a fixed reference point" },
            { id: "c", text: "The tip of a clock hand shows circular motion" },
            { id: "d", text: "Soldiers marching straight ahead show oscillatory motion" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are accurate; soldiers marching in a straight line exhibit rectilinear motion.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Materials Around Us",
      description:
        "Sorting objects by material properties: lustre, hardness, transparency, solubility, mass, and volume.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>One object can be made from different materials (a chair of wood, plastic, or steel), and one material can form many objects (glass makes windows, lenses, and tumblers). Chapter 6 systematically classifies <strong>matter</strong> by observable properties—lustre, hardness, transparency, and solubility—and introduces <strong>Mass</strong> and <strong>Volume</strong>.</p>
        <ul>
          <li>Group everyday objects logically by material properties: <strong>lustre, hardness, transparency, solubility</strong>.</li>
          <li>Distinguish <strong>transparent, translucent, and opaque</strong> materials with examples.</li>
          <li>Measure and compare <strong>mass (g, kg)</strong> and <strong>volume (mL, L, cm<sup>3</sup>)</strong> accurately.</li>
        </ul>

        <h2>2. Material Properties Reference Table</h2>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Categories</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Appearance (Lustre)</strong></td>
              <td>Lustrous (shiny) vs Non-lustrous (dull)</td>
              <td>Freshly cut copper/gold (lustrous) vs wood/chalk (dull)</td>
            </tr>
            <tr>
              <td><strong>Hardness</strong></td>
              <td>Hard (resists scratching/compression) vs Soft</td>
              <td>Iron/stone (hard) vs sponge/rubber/wax (soft)</td>
            </tr>
            <tr>
              <td><strong>Transparency</strong></td>
              <td>Transparent / Translucent / Opaque</td>
              <td>Clear glass / Frosted glass or oiled paper / Wooden door</td>
            </tr>
            <tr>
              <td><strong>Solubility</strong></td>
              <td>Soluble vs Insoluble (or Miscible/Immiscible liquids)</td>
              <td>Salt/vinegar (mix) vs sand/coconut oil (separate)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">What Is Matter? Mass vs Volume</span>
          <p>Anything that occupies space (<strong>Volume</strong>) and has <strong>Mass</strong> is called <strong>Matter</strong>! Two objects of the exact same size (volume)—say a wooden block and an iron block—can have completely different masses depending on how tightly packed their matter is.</p>
        </div>

        <h2>3. Solved Examples & Concept Checks</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Why Do Metals Lose Shine Outdoors?</span>
          <p><strong>Explanation:</strong> Freshly cut iron or copper shines brightly (lustre), but air and moisture form a dull oxide/rust layer on the surface over time—rubbing with sandpaper reveals the metallic lustre underneath!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Mass &amp; Volume Units</span>
          <p><strong>Mass</strong> measures how much matter is in an object (<span class="note-formula">1 kg = 1,000 g</span>). <strong>Volume</strong> measures how much space it occupies (<span class="note-formula">1 L = 1,000 mL</span> and <span class="note-formula">1 mL = 1 cm<sup>3</sup></span>). Always write a space between number and unit (e.g., <span class="note-formula">250 mL</span>)!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Oxygen Dissolved in Water!</span>
          <p>Gases can also dissolve in water—aquatic fish and water plants survive by breathing <strong>oxygen gas dissolved in water</strong>, while aerated soft drinks contain dissolved carbon dioxide gas!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Translucent vs Transparent &amp; "Empty" Containers</span>
          <ul>
            <li><strong>Transparent:</strong> see clearly through (glass, clean water, air). <strong>Translucent:</strong> light passes partially, blurry view (butter paper, frosted glass). <strong>Opaque:</strong> blocks light completely (wood, metal).</li>
            <li>An "empty" tumbler is NOT truly empty—it is filled with <strong>air</strong>, which is also matter!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Materials Around Us — Properties & SI Units Sheet",
          description: "Quick comparison of optical clarity, solubility, lustre, and mass/volume units.",
          htmlContent: `
            <h2>Materials Quick Reference</h2>
            <ul>
              <li><strong>Optical Clarity:</strong> Transparent (glass) | Translucent (oiled paper) | Opaque (wood).</li>
              <li><strong>Solubility:</strong> Soluble (sugar, salt, O<sub>2</sub>) | Insoluble (sand, chalk, oil).</li>
              <li><strong>Units:</strong> Mass in <span class="note-formula">kg / g</span>; Volume in <span class="note-formula">L / mL / cm<sup>3</sup></span> (<span class="note-formula">1 L = 1000 mL</span>).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which material is TRANSLUCENT (lets some light pass through, giving a blurred view)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Clear window glass" },
            { id: "b", text: "Oiled paper / Butter paper" },
            { id: "c", text: "Thick wooden plank" },
            { id: "d", text: "Stainless steel plate" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Oiled paper and frosted glass allow light to pass partly so objects look blurry—this is translucency.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Aquatic animals like fish survive underwater because oxygen gas dissolves in water.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Oxygen dissolves in river and ocean water, enabling fish and aquatic organisms to respire through gills.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What property describes the shine seen on freshly cut metals like copper and aluminium?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Solubility" },
            { id: "b", text: "Lustre" },
            { id: "c", text: "Opacity" },
            { id: "d", text: "Volume" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Metallic shine is known as lustre.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements true about mass and volume:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Mass is measured in grams (g) and kilograms (kg)." },
            { id: "b", text: "Volume is the amount of space occupied by matter." },
            { id: "c", text: "1 litre equals 1,000 millilitres." },
            { id: "d", text: "Two objects of the same volume always have the exact same mass." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "A brick and a sponge of the exact same volume have very different masses because iron/brick is much denser than sponge.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Convert a volume of 2.5 litres (L) into millilitres (mL) and cubic centimetres (cm³):",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "250 mL and 250 cm³" },
            { id: "b", text: "2,500 mL and 2,500 cm³" },
            { id: "c", text: "25 mL and 250 cm³" },
            { id: "d", text: "25,000 mL and 2,500 cm³" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Since 1 L = 1,000 mL and 1 mL = 1 cm³, 2.5 L = 2.5 × 1,000 = 2,500 mL = 2,500 cm³.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why do freshly cut metals like copper or iron lose their lustre (shine) after exposure to outdoor air and moisture?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Air and moisture react with the surface to form a dull oxide or rust layer" },
            { id: "b", text: "Sunlight turns copper into transparent glass" },
            { id: "c", text: "Metals absorb chalk powder from rain" },
            { id: "d", text: "Their mass drops to zero" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Reaction with oxygen and moisture coats exposed metal surfaces with a dull oxide/rust film; rubbing with sandpaper reveals the shiny metal beneath.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If you push an 'empty' dry glass tumbler straight upside down into a bucket of water, water barely enters inside. What does this demonstrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The tumbler is actually filled with air, which occupies space (volume) and is matter" },
            { id: "b", text: "Glass repels water magnetically" },
            { id: "c", text: "Water has zero volume" },
            { id: "d", text: "Air is completely weightless and occupies no space" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Anything that occupies space and has mass is matter—trapped air inside the tumbler prevents water from rushing in.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Coconut oil and river sand dissolve completely in water when stirred vigorously.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Sand is insoluble in water and settles at the bottom, while coconut oil is immiscible and forms a separate floating layer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about material properties:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sugar, salt, and oxygen gas can dissolve in water" },
            { id: "b", text: "Sponge and wax are soft materials, whereas iron and stone are hard" },
            { id: "c", text: "Aerated soft drinks contain dissolved carbon dioxide gas" },
            { id: "d", text: "Opaque materials allow blurred outlines of objects to be seen through them" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; blurred vision happens through translucent materials, whereas opaque materials block light completely.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Temperature and its Measurement",
      description:
        "Hot vs cold reliably measured; Celsius, Fahrenheit, and Kelvin scales; clinical vs laboratory thermometers and safe reading rules.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Can we trust touch to tell temperature? If you dip one hand in ice water and the other in warm water, then place both in lukewarm water, one feels warm and the other feels cold! To measure temperature reliably, scientists use <strong>thermometers</strong> on standard scales.</p>
        <ul>
          <li>Compare <strong>Celsius (&deg;C), Fahrenheit (&deg;F), and Kelvin (K)</strong> temperature scales.</li>
          <li>Contrast the range, design, and safe reading procedures of <strong>clinical vs laboratory thermometers</strong>.</li>
          <li>Calculate thermometer <strong>least count</strong> and convert between Celsius and Kelvin.</li>
        </ul>

        <h2>2. Temperature Scales & Thermometer Types</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Clinical Thermometer</th>
              <th>Laboratory Thermometer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Purpose</td>
              <td>Human body temperature only</td>
              <td>Liquids, ice, boiling water in science labs</td>
            </tr>
            <tr>
              <td>Typical Range</td>
              <td><span class="note-formula">35&deg;C to 42&deg;C</span> (<span class="note-formula">94&deg;F to 108&deg;F</span>)</td>
              <td><span class="note-formula">-10&deg;C to 110&deg;C</span></td>
            </tr>
            <tr>
              <td>How to Read</td>
              <td>Digital or mercury (kink stops column falling; read after removing)</td>
              <td>Read <strong>while bulb stays immersed</strong> upright, without touching beaker walls/bottom!</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Benchmark Temperatures & SI Unit</span>
          <ul>
            <li>Normal human body temperature: <span class="note-formula">37.0&deg;C</span> (<span class="note-formula">98.6&deg;F</span>).</li>
            <li>Ice melting point: <span class="note-formula">0&deg;C</span> | Water boiling point: <span class="note-formula">100&deg;C</span>.</li>
            <li>SI Unit of Temperature: <strong>Kelvin (K)</strong>, where <span class="note-formula">T(K) = t(&deg;C) + 273.15</span>.</li>
          </ul>
        </div>

        <h2>3. Solved Examples & Lab Rules</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Converting Celsius to Kelvin</span>
          <p><strong>Problem:</strong> Express boiling water temperature (<span class="note-formula">100&deg;C</span>), freezing water (<span class="note-formula">0&deg;C</span>), and human body temperature (<span class="note-formula">37&deg;C</span>) in Kelvin.</p>
          <p><strong>Solution:</strong> <span class="note-formula">0&deg;C = 273.15 K</span>; <span class="note-formula">37&deg;C = 310.15 K</span>; <span class="note-formula">100&deg;C = 373.15 K</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Why Never Put a Clinical Thermometer in Boiling Water?</span>
          <p><strong>Answer:</strong> Clinical thermometers only measure up to <span class="note-formula">42&deg;C</span>; boiling water (<span class="note-formula">100&deg;C</span>) will over-expand the liquid/sensor and break or ruin it! Always use a laboratory thermometer for hot liquids.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Finding Least Count of a Thermometer</span>
          <p><strong>Problem:</strong> Between <span class="note-formula">10&deg;C</span> and <span class="note-formula">20&deg;C</span> there are 10 equal small divisions (or 5 divisions in another scale). What is 1 small division worth?</p>
          <p><strong>Solution:</strong> With 10 divisions: <span class="note-formula">(20 - 10) / 10 = 1&deg;C</span> per division. With 5 divisions: <span class="note-formula">(20 - 10) / 5 = 2&deg;C</span> per division!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Digital Thermometers &amp; Writing Kelvin Correctly</span>
          <ul>
            <li>Modern clinics prefer <strong>digital clinical thermometers</strong> or non-contact infrared thermometers because mercury is toxic if glass breaks.</li>
            <li>Notice we write <span class="note-formula">300 K</span> (NO degree symbol on Kelvin!), whereas Celsius and Fahrenheit use the degree symbol (<span class="note-formula">37&deg;C, 98.6&deg;F</span>).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Temperature & Measurement — Scales & Thermometers Sheet",
          description: "Quick comparison of clinical vs lab thermometers, Celsius/Fahrenheit/Kelvin benchmarks.",
          htmlContent: `
            <h2>Temperature Quick Reference</h2>
            <ul>
              <li><strong>Benchmarks:</strong> Ice = <span class="note-formula">0&deg;C</span> | Normal Body = <span class="note-formula">37.0&deg;C (98.6&deg;F)</span> | Boiling Water = <span class="note-formula">100&deg;C</span>.</li>
              <li><strong>Kelvin Formula:</strong> <span class="note-formula">K = &deg;C + 273.15</span> (SI Unit, no degree sign).</li>
              <li><strong>Ranges:</strong> Clinical (<span class="note-formula">35&deg;C–42&deg;C</span>) vs Lab (<span class="note-formula">-10&deg;C–110&deg;C</span>).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the normal temperature of a healthy human body on the Celsius scale?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "32.0°C" },
            { id: "b", text: "37.0°C" },
            { id: "c", text: "42.0°C" },
            { id: "d", text: "98.6°C" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Normal human body temperature is 37.0°C (which equals 98.6°F on the Fahrenheit scale).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A laboratory thermometer should be read while its bulb is still dipped in the liquid, held vertically without touching the container bottom or sides.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Lab thermometers lack a kink, so removing them from the liquid immediately changes the reading.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the official SI unit of temperature?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Degree Celsius" },
            { id: "b", text: "Degree Fahrenheit" },
            { id: "c", text: "Kelvin" },
            { id: "d", text: "Calorie" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The SI unit of temperature is the Kelvin (K).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about thermometers:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Clinical thermometers typically range from 35°C to 42°C." },
            { id: "b", text: "Laboratory thermometers typically range from -10°C to 110°C." },
            { id: "c", text: "Digital thermometers avoid the hazard of toxic mercury." },
            { id: "d", text: "A clinical thermometer should be sterilised in boiling water." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Boiling water (100°C) far exceeds the 42°C limit of a clinical thermometer and can break it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using the relation T(K) = t(°C) + 273.15, what is normal human body temperature (37°C) on the Kelvin scale?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "236.15 K" },
            { id: "b", text: "273.15 K" },
            { id: "c", text: "310.15 K" },
            { id: "d", text: "373.15 K" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "37 + 273.15 = 310.15 K.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a laboratory thermometer, there are 5 equal small divisions between the 10°C mark and the 20°C mark. What temperature change does 1 small division represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.5°C" },
            { id: "b", text: "1°C" },
            { id: "c", text: "2°C" },
            { id: "d", text: "5°C" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Least count = (20°C - 10°C) / 5 divisions = 10°C / 5 = 2°C per division.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If you dip your left hand in ice water and your right hand in warm water, then place both into lukewarm water, the lukewarm water feels warm to your left hand and cool to your right hand. Why?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Human touch senses relative temperature change rather than absolute temperature, proving we need thermometers" },
            { id: "b", text: "The left half of the bowl is always hotter than the right half" },
            { id: "c", text: "Lukewarm water changes temperature every millisecond" },
            { id: "d", text: "Human skin measures temperature in Kelvin only" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Our sense of touch adapts to prior temperatures and gives unreliable relative judgments, so calibrated thermometers are essential.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In scientific writing, Kelvin temperatures are correctly written with a degree symbol, such as 300°K.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Unlike °C and °F, the SI unit Kelvin never uses a degree symbol; it is written simply as 300 K.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about temperature benchmarks and thermometer use:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pure ice melts at 0°C and water boils at 100°C at standard pressure" },
            { id: "b", text: "Normal human body temperature 37.0°C equals 98.6°F" },
            { id: "c", text: "A clinical thermometer has a kink or digital hold so it can be read after removing from the mouth" },
            { id: "d", text: "A laboratory thermometer bulb should be pressed firmly against the hot bottom of the beaker" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; a lab thermometer must stay upright without touching the beaker walls or bottom.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "A Journey through States of Water",
      description:
        "Ice, water, water vapour; phase changes (melting, freezing, evaporation, condensation), cooling effect, and the water cycle.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Why do water droplets appear on the outside of an ice-cold steel glass on a humid day? Why does an earthen pot (<em>matka</em>) keep drinking water cool without electricity? Chapter 8 explains the three interconvertible states of water (solid ice, liquid water, gaseous vapour) and how <strong>evaporation and condensation</strong> power everyday cooling and Earth's continuous <strong>water cycle</strong>!</p>
        <ul>
          <li>Compare properties of solid, liquid, and gaseous states of water.</li>
          <li>Explain how <strong>surface area, temperature, wind speed, and humidity</strong> affect evaporation rate.</li>
          <li>Trace how evaporation, condensation, clouds, and precipitation drive the natural water cycle.</li>
        </ul>

        <h2>2. Interconversion of States of Water</h2>
        <table>
          <thead>
            <tr>
              <th>Process</th>
              <th>Change of State</th>
              <th>Heat Absorbed or Released?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Melting</strong></td>
              <td>Solid (Ice) &rarr; Liquid (Water)</td>
              <td>Absorbs heat (at 0&deg;C)</td>
            </tr>
            <tr>
              <td><strong>Freezing</strong></td>
              <td>Liquid (Water) &rarr; Solid (Ice)</td>
              <td>Releases heat (cooling to 0&deg;C)</td>
            </tr>
            <tr>
              <td><strong>Evaporation</strong></td>
              <td>Liquid &rarr; Gas (Vapour) at <em>any</em> temperature</td>
              <td>Absorbs heat &rarr; causes <strong>cooling</strong>!</td>
            </tr>
            <tr>
              <td><strong>Condensation</strong></td>
              <td>Gas (Vapour) &rarr; Liquid droplets on cool surface</td>
              <td>Releases heat (forms dew, fog &amp; clouds!)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">How Clouds &amp; Rain Form in Nature</span>
          <p>Sunlight warms oceans, rivers, and soil, turning water into invisible vapour (plus <strong>transpiration</strong> from plant leaves). Rising warm moist air cools high in the sky, where vapour <strong>condenses</strong> around tiny floating dust particles into millions of microscopic droplets—forming clouds that merge and fall as rain, hail, or snow!</p>
        </div>

        <h2>3. Solved Examples & Everyday Physics</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Droplets Outside a Cold Bottle</span>
          <p><strong>Question:</strong> Are the water drops on the outside of a cold water bottle leaking through the glass/plastic?</p>
          <p><strong>Answer:</strong> No! Invisible <strong>water vapour in the surrounding air</strong> touches the cold outer wall, cools down, and undergoes <strong>condensation</strong> into liquid droplets—the exact same reason morning dew forms on cool grass!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — How an Earthen Pot (Matka) &amp; Sweating Cool Us</span>
          <p><strong>Explanation:</strong> Water seeps slowly through tiny microscopic pores in the clay wall and <strong>evaporates</strong> into the air. Because evaporation absorbs heat from the pot and remaining water, the water inside becomes refreshingly cool! Similarly, sweat evaporating from our skin cools our body on hot days.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Four Factors Speeding Up Evaporation</span>
          <p>Evaporation becomes faster with: (1) <strong>Larger exposed surface area</strong> (spreading wet clothes), (2) <strong>Higher temperature</strong>, (3) <strong>Stronger wind speed</strong>, and (4) <strong>Lower humidity</strong> (dry air).</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Evaporation vs Boiling &amp; Invisible Water Vapour</span>
          <ul>
            <li><strong>Evaporation</strong> happens slowly from the surface at <em>any</em> temperature; <strong>Boiling</strong> happens rapidly throughout the liquid at a fixed boiling point (100&deg;C at sea level).</li>
            <li>True water vapour (gas) is completely <strong>invisible</strong>! The white "steam" cloud you see above a kettle is actually tiny condensed liquid water droplets!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "States of Water — Evaporation, Condensation & Water Cycle Sheet",
          description: "Quick comparison of phase changes, 4 evaporation factors, and matka cooling principle.",
          htmlContent: `
            <h2>States of Water Quick Sheet</h2>
            <ul>
              <li><strong>Melting:</strong> Ice &rarr; Water | <strong>Freezing:</strong> Water &rarr; Ice | <strong>Evaporation:</strong> Water &rarr; Vapour (cools surroundings) | <strong>Condensation:</strong> Vapour &rarr; Droplets.</li>
              <li><strong>Faster Evaporation:</strong> Larger surface area + Higher temperature + Faster wind + Lower humidity.</li>
              <li><strong>Matka &amp; Dew:</strong> Matka cools via <em>evaporation</em>; cold glass &amp; grass dew form via <em>condensation</em>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Water droplets forming on the outer surface of a glass filled with ice-cold water are caused by:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Evaporation" },
            { id: "b", text: "Condensation of water vapour from the air" },
            { id: "c", text: "Water seeping through solid glass" },
            { id: "d", text: "Sublimation" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Water vapour in warm air cools on contact with the cold glass and condenses into liquid droplets.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Evaporation causes a cooling effect because liquid water absorbs heat from its surroundings to become vapour.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "This cooling effect explains why sweating cools our skin and why earthen matkas keep water cool.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which condition will SLOW DOWN the rate of evaporation of wet clothes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Spreading the clothes wide on a line" },
            { id: "b", text: "High humidity (rainy muggy air)" },
            { id: "c", text: "Warm sunny breeze" },
            { id: "d", text: "Running a ceiling fan" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "When air already holds lots of moisture (high humidity), evaporation slows down.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL factors that INCREASE the rate of evaporation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Increase in surface area" },
            { id: "b", text: "Increase in temperature" },
            { id: "c", text: "Increase in wind speed" },
            { id: "d", text: "Increase in humidity" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Larger surface area, warmer temperatures, and faster winds accelerate evaporation; higher humidity slows it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does a clay earthen pot (matka) keep drinking water refreshingly cool without electricity?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Water seeps through tiny clay pores and evaporates, absorbing heat from the pot and water inside" },
            { id: "b", text: "Clay freezes water into ice at 30°C" },
            { id: "c", text: "Condensation pushes warm air inside the pot" },
            { id: "d", text: "Clay blocks evaporation completely" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Continuous slow evaporation through the matka's microscopic pores draws latent heat out of the water, cooling it naturally.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How do clouds form high in the atmosphere during the natural water cycle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rising warm moist air cools, and water vapour condenses around tiny dust particles into microscopic droplets" },
            { id: "b", text: "Solid ice blocks float straight up from oceans" },
            { id: "c", text: "Plant roots pump clouds directly into space" },
            { id: "d", text: "Seawater boils at 100°C across the whole ocean" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Warm air carrying water vapour rises and cools at high altitudes; vapour condenses on dust nuclei to form tiny floating droplets (clouds).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the white misty cloud visible just above the spout of a boiling kettle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Invisible pure water vapour gas" },
            { id: "b", text: "Tiny condensed liquid water droplets formed as hot vapour meets cooler air" },
            { id: "c", text: "Smoke from burning water" },
            { id: "d", text: "Frozen dry ice" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "True gaseous water vapour is completely invisible; the visible white mist is formed when hot vapour cools and condenses into tiny liquid droplets.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Unlike boiling—which occurs rapidly throughout a liquid at 100°C—evaporation takes place slowly from the surface at any temperature.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Wet clothes dry and puddles vanish even at 25°C because evaporation is a surface phenomenon occurring at all temperatures.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL phase-change processes in which water ABSORBS heat from its surroundings:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Melting of solid ice into liquid water" },
            { id: "b", text: "Evaporation of sweat from human skin" },
            { id: "c", text: "Evaporation of lake water under sunlight" },
            { id: "d", text: "Condensation of water vapour into morning dew" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Melting and evaporation absorb heat from surroundings; condensation releases heat as gas cools into liquid.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Methods of Separation in Everyday Life",
      description:
        "Handpicking, threshing, winnowing, sieving, sedimentation & decantation, filtration, evaporation, churning, and magnetic separation.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>From straining tea leaves and removing tiny stones from rice to extracting salt from seawater, we separate mixtures every single day! Chapter 9 teaches how to choose the smartest physical separation method based on differences in <strong>size, weight, solubility, density, or magnetic property</strong>.</p>
        <ul>
          <li>Match solid–solid, solid–liquid, and liquid–liquid mixtures to the right separation method.</li>
          <li>Combine multiple separation steps in the correct sequence for 3-component mixtures.</li>
          <li>Explain why dissolved solids require <strong>evaporation</strong> rather than simple filtration or decantation.</li>
        </ul>

        <h2>2. Separation Methods Guide</h2>
        <table>
          <thead>
            <tr>
              <th>Method</th>
              <th>Property Difference Used</th>
              <th>Real-World Application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Handpicking</strong></td>
              <td>Visible size/colour difference (small quantity)</td>
              <td>Picking stones out of rice or dal</td>
            </tr>
            <tr>
              <td><strong>Threshing</strong></td>
              <td>Loosening grains from dried stalks by beating</td>
              <td>Separating wheat/paddy grains from harvested stalks</td>
            </tr>
            <tr>
              <td><strong>Winnowing</strong></td>
              <td>Weight difference using wind/air</td>
              <td>Separating lighter husk/chaff from heavier grain</td>
            </tr>
            <tr>
              <td><strong>Sieving</strong></td>
              <td>Particle size difference through mesh pores</td>
              <td>Separating bran from flour or pebbles from construction sand</td>
            </tr>
            <tr>
              <td><strong>Sedimentation &amp; Decantation</strong></td>
              <td>Heavy insoluble solids sink; liquid poured off gently</td>
              <td>Muddy water settling before pouring clear top water; separating oil &amp; water</td>
            </tr>
            <tr>
              <td><strong>Filtration</strong></td>
              <td>Insoluble solid trapped by fine filter pores</td>
              <td>Straining tea leaves; purifying water through filter paper</td>
            </tr>
            <tr>
              <td><strong>Evaporation</strong></td>
              <td>Liquid turns to vapour leaving dissolved solid behind</td>
              <td>Obtaining common salt from seawater in coastal salt pans</td>
            </tr>
            <tr>
              <td><strong>Churning &amp; Magnetic</strong></td>
              <td>Density (butter rises) / Magnetism</td>
              <td>Butter from curd (<em>lassi</em>); iron nails from sawdust</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Multi-Step Separation Cases</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Separating Salt, Sand, and Iron Filings!</span>
          <p><strong>Problem:</strong> How do you separate a mixture of <strong>iron filings, sand, and common salt</strong>?</p>
          <p><strong>Solution:</strong></p>
          <ol>
            <li><strong>Step 1 (Magnetic Separation):</strong> Move a magnet wrapped in paper over the mixture to pull out all <strong>iron filings</strong>.</li>
            <li><strong>Step 2 (Dissolving + Filtration):</strong> Stir remaining sand+salt in water; salt dissolves while sand stays insoluble. Pour through filter paper to collect <strong>sand</strong> as residue!</li>
            <li><strong>Step 3 (Evaporation):</strong> Gently heat/evaporate the salty filtrate to recover pure <strong>salt</strong>!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Why Decantation Cannot Separate Dissolved Salt</span>
          <p>Dissolved salt particles pass right through both pouring (decantation) and ordinary filter paper—you need <strong>evaporation</strong> (or condensation + evaporation together if you want to recover the pure liquid water too!).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Winnowing &amp; Filtration Pore Size</span>
          <p>Winnowing needs moving air (wind or a fan) to blow lighter husk away while heavier grain falls straight down. Meanwhile, a tea strainer's mesh is too wide for fine muddy silt, so lab <strong>filter paper</strong> (or multi-layer cotton cloth) is needed for tiny suspended particles!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Threshing vs Winnowing &amp; Residue vs Filtrate</span>
          <ul>
            <li><strong>Threshing</strong> frees grains from stalks; <strong>Winnowing</strong> separates light husk from freed grains using wind!</li>
            <li>In filtration, the trapped solid left on the paper is the <strong>residue</strong>, and the clear liquid passing through is the <strong>filtrate</strong>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Methods of Separation — Method Selection Cheat Sheet",
          description: "Quick match between mixture type, property difference, and separation method.",
          htmlContent: `
            <h2>Separation Methods Quick Sheet</h2>
            <ul>
              <li><strong>Light husk + Heavy grain:</strong> Winnowing (wind).</li>
              <li><strong>Different solid sizes:</strong> Sieving (flour/bran, pebbles/sand).</li>
              <li><strong>Insoluble solid + Liquid:</strong> Sedimentation/Decantation or Filtration (tea leaves, mud).</li>
              <li><strong>Dissolved solid + Liquid:</strong> Evaporation (salt from seawater).</li>
              <li><strong>Magnetic + Non-magnetic:</strong> Magnetic separation (iron pins + sawdust).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which method is used by farmers to separate lighter husk from heavier food grains using wind?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Winnowing" },
            { id: "b", text: "Filtration" },
            { id: "c", text: "Evaporation" },
            { id: "d", text: "Magnetic separation" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Winnowing uses wind to carry light chaff/husk farther away while heavier grains fall vertically.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Common salt dissolved completely in water can be separated simply by pouring the water through ordinary filter paper.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Dissolved salt ions pass straight through filter paper pores; evaporation is required to recover the salt.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sequence correctly separates a mixture of sand and common salt?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Magnetic separation followed by winnowing" },
            { id: "b", text: "Dissolving in water -> Filtration -> Evaporation" },
            { id: "c", text: "Handpicking grain by grain" },
            { id: "d", text: "Sieving through a tea strainer" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Water dissolves salt (leaving sand insoluble); filtration removes sand; evaporation leaves solid salt behind.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct separation method matches:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Butter from curd -> Churning" },
            { id: "b", text: "Pebbles from construction sand -> Sieving" },
            { id: "c", text: "Salt from seawater -> Evaporation" },
            { id: "d", text: "Iron pins from sawdust -> Threshing" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Churning separates butter, sieving removes pebbles from sand, and evaporation recovers sea salt. Iron pins are separated using a magnet.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which process do farmers use to loosen wheat or paddy grains from dried harvested stalks by beating them before winnowing?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Threshing" },
            { id: "b", text: "Filtration" },
            { id: "c", text: "Decantation" },
            { id: "d", text: "Churning" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Threshing beats dried stalks to detach the grains; winnowing then uses wind to blow away the lighter husk.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "During laboratory filtration, what are the trapped solid left on the filter paper and the clear liquid passing through called respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Filtrate and Residue" },
            { id: "b", text: "Residue and Filtrate" },
            { id: "c", text: "Chaff and Sediment" },
            { id: "d", text: "Vapour and Solute" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "The insoluble solid remaining on the filter paper is the residue, while the clear liquid collected below is the filtrate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which 3-step sequence cleanly separates a dry mixture of iron filings, sand, and common salt?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Magnetic separation -> Dissolving in water & Filtration -> Evaporation" },
            { id: "b", text: "Evaporation -> Winnowing -> Handpicking" },
            { id: "c", text: "Churning -> Threshing -> Sieving" },
            { id: "d", text: "Decantation -> Magnetic separation -> Sieving" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "First pull out iron filings with a magnet; next stir sand+salt in water and filter out the insoluble sand; finally evaporate the salty filtrate to recover pure salt.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A coarse kitchen tea strainer can trap and separate microscopic muddy silt particles from muddy pond water just as well as lab filter paper.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. A tea strainer's mesh pores are much wider than fine suspended silt particles, so fine filter paper (or folded cloth) is needed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about physical separation principles:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sedimentation and decantation rely on heavy insoluble solids settling at the bottom" },
            { id: "b", text: "Sieving separates components based on differences in particle size" },
            { id: "c", text: "Handpicking works well when unwanted impurities differ visibly in size/colour and are in small quantity" },
            { id: "d", text: "Winnowing works best in a completely airless room with zero breeze" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; winnowing requires moving air (wind or a fan) to carry away the lighter husk.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Living Creatures: Exploring their Characteristics",
      description:
        "Characteristics of living beings (movement, growth, nutrition, respiration, excretion, stimuli, reproduction), seed germination, and life cycles.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>A toy robot walks and lights up, and a car moves fast—yet neither is alive! What truly separates <strong>living beings</strong> (plants, insects, birds, fungi, and humans) from non-living things? Chapter 10 explores all seven essential traits of life, the exact conditions needed for <strong>seed germination</strong>, phototropism/geotropism in plants, and complete life cycles of plants, frogs, and mosquitoes.</p>
        <ul>
          <li>Identify the <strong>7 core characteristics</strong> shared by all living organisms (both plants and animals).</li>
          <li>Explain why a dry seed is living and list the conditions required for germination.</li>
          <li>Trace the developmental stages in the <strong>life cycles of a flowering plant, mosquito, and frog</strong>.</li>
        </ul>

        <h2>2. Seven Core Characteristics of Living Things</h2>
        <table>
          <thead>
            <tr>
              <th>Characteristic</th>
              <th>In Animals</th>
              <th>In Plants</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Movement</strong></td>
              <td>Walk, fly, swim</td>
              <td>Roots grow downward; shoots bend toward light; <em>touch-me-not</em> folds leaves!</td>
            </tr>
            <tr>
              <td><strong>2. Growth</strong></td>
              <td>Grow up to adult size</td>
              <td>Grow throughout life via new buds/branches</td>
            </tr>
            <tr>
              <td><strong>3. Nutrition</strong></td>
              <td>Eat plants/animals</td>
              <td>Make own food via photosynthesis</td>
            </tr>
            <tr>
              <td><strong>4. Respiration</strong></td>
              <td>Breathe via lungs, gills, skin</td>
              <td>Exchange gases through tiny leaf pores (<strong>stomata</strong>)</td>
            </tr>
            <tr>
              <td><strong>5. Excretion</strong></td>
              <td>Remove wastes (sweat, urine, CO<sub>2</sub>)</td>
              <td>Release excess water vapour, gums, resins, fallen leaves</td>
            </tr>
            <tr>
              <td><strong>6. Response to Stimuli</strong></td>
              <td>Pull hand back from hot pan</td>
              <td><em>Mimosa pudica</em> (Chhui-mui) folds when touched; sunflower tracks light</td>
            </tr>
            <tr>
              <td><strong>7. Reproduction</strong></td>
              <td>Lay eggs or give birth</td>
              <td>Produce seeds, spores, or cuttings</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">How Plants Sense Gravity &amp; Sunlight!</span>
          <p>Turn a potted seedling sideways: within days, the <strong>root (radicle)</strong> curves downward toward gravity, while the <strong>shoot (plumule)</strong> bends upward toward sunlight—proving plants actively respond to environmental stimuli!</p>
        </div>

        <h2>3. Solved Examples & Life Cycles</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Conditions Needed for Seed Germination</span>
          <p><strong>Experiment:</strong> Bean seeds need <strong>water, air (oxygen), and suitable warmth</strong> to germinate. Sunlight is NOT required underground until green leaves emerge to photosynthesise! (Overwatering a seed drowns it by blocking air/oxygen.)</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Life Cycle of a Mosquito vs Frog</span>
          <ul>
            <li><strong>Mosquito (4 stages):</strong> Egg &rarr; Larva (wriggler) &rarr; Pupa &rarr; Adult (prevent dengue/malaria breeding by draining stagnant water or adding a thin drop of oil to suffocate larvae!).</li>
            <li><strong>Frog:</strong> Egg (spawn in jelly) &rarr; Tadpole (breathes via gills, has tail) &rarr; Froglet &rarr; Adult Frog (breathes via lungs &amp; moist skin).</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Why Is a Dry Seed Considered Living?</span>
          <p>Even a dry bean seed carries a dormant living embryo that respires very slowly and sprouts into a full plant once given water, air, and warmth—unlike a pebble, which can never grow or reproduce!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Plants Respire 24&times;7 Too!</span>
          <p>Many students think plants only do photosynthesis and don't respire—false! Plants <strong>respire continuously day and night</strong> through <strong>stomata</strong> (microscopic leaf pores), just like animals!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Living Creatures — 7 Traits, Germination & Life Cycles Sheet",
          description: "Quick reference for MRS NERG traits, germination factors, and frog/mosquito stages.",
          htmlContent: `
            <h2>Living Creatures Quick Reference</h2>
            <ul>
              <li><strong>7 Traits:</strong> Movement, Growth, Nutrition, Respiration, Excretion, Response to Stimuli, Reproduction.</li>
              <li><strong>Seed Germination Needs:</strong> Water + Air (O<sub>2</sub>) + Suitable Warmth (soil/sunlight come after sprouting).</li>
              <li><strong>Mosquito Stages:</strong> Egg &rarr; Larva &rarr; Pupa &rarr; Adult | <strong>Frog:</strong> Egg &rarr; Tadpole &rarr; Froglet &rarr; Adult.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Through which tiny pores on their leaves do plants exchange gases during respiration and photosynthesis?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gills" },
            { id: "b", text: "Stomata" },
            { id: "c", text: "Spiracles" },
            { id: "d", text: "Tendrils" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Stomata are microscopic openings on leaf surfaces that allow gas exchange and transpiration.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A touch-me-not (Mimosa pudica) plant folding its leaves when touched is an example of response to a stimulus.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Touch is the external stimulus and folding its leaves is the plant's living response.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the correct sequence of stages in a mosquito's life cycle?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Egg -> Pupa -> Larva -> Adult" },
            { id: "b", text: "Egg -> Larva -> Pupa -> Adult" },
            { id: "c", text: "Larva -> Egg -> Adult -> Pupa" },
            { id: "d", text: "Egg -> Tadpole -> Adult" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Mosquitoes undergo complete metamorphosis: Egg -> Larva -> Pupa -> Adult.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL essential requirements for most seeds to germinate underground:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Water (moisture)" },
            { id: "b", text: "Air (oxygen)" },
            { id: "c", text: "Suitable warmth" },
            { id: "d", text: "Bright direct sunlight inside soil" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Seeds sprout with water, air, and warmth; sunlight becomes essential only after green shoots emerge above soil.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When a potted seedling is laid sideways for a few days, its root (radicle) curves downward toward gravity while its shoot (plumule) bends upward toward light. Which living traits does this prove?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Growth movement and response to external stimuli" },
            { id: "b", text: "Magnetic attraction" },
            { id: "c", text: "Only non-living evaporation" },
            { id: "d", text: "Excretion of solid rocks" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Roots responding to gravity and shoots bending toward light show that plants actively sense stimuli and exhibit growth movements.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does a tadpole breathe underwater compared to an adult frog?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A tadpole breathes through gills, whereas an adult frog breathes through lungs and moist skin" },
            { id: "b", text: "Both breathe only through leaf stomata" },
            { id: "c", text: "A tadpole has dry lungs and no tail" },
            { id: "d", text: "Adult frogs breathe only through gills underwater" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "During metamorphosis, an aquatic gill-breathing tadpole transforms into an amphibious adult frog with lungs and moist skin.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does completely submerging a bean seed underwater stop it from germinating, and why is a dry bean seed still classified as living?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Submerging blocks oxygen needed for respiration; dry seeds contain a dormant living embryo that respires slowly and sprouts when conditions turn favourable" },
            { id: "b", text: "Seeds hate moisture and need zero water to sprout" },
            { id: "c", text: "Dry seeds are non-living pebbles until sunlight paints them green" },
            { id: "d", text: "Water dissolves the entire embryo immediately" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Germinating seeds need air (oxygen) alongside moisture and warmth; overwatering drowns them. Dry seeds hold a living dormant embryo.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Plants perform photosynthesis during the daytime and only begin respiring at night.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Living plant cells require energy continuously, so plants respire 24 hours a day (day and night) through stomata.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about living characteristics and life cycles:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Plants excrete wastes such as excess water vapour, gums, resins, and fallen leaves" },
            { id: "b", text: "Draining stagnant water or adding a thin drop of oil suffocates mosquito larvae and pupae" },
            { id: "c", text: "All living organisms grow, reproduce, and need nutrition" },
            { id: "d", text: "A battery-powered toy robot is living because it moves and beeps" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; a toy robot cannot grow, respire, excrete, or reproduce, so it is non-living.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Nature’s Treasures",
      description:
        "Natural resources: air, water, solar energy, forests (Van Mahotsav, Chipko), soil, rocks, minerals, and renewable vs non-renewable resources.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Everything we eat, wear, breathe, or build comes directly or indirectly from <strong>Nature's Treasures</strong>—air, sunlight, freshwater, forests, fertile soil, rocks, minerals, and fossil fuels! Chapter 11 distinguishes <strong>renewable</strong> from <strong>non-renewable</strong> resources, examines India's air composition and water scarcity, and celebrates citizen-led conservation.</p>
        <ul>
          <li>Classify natural resources into <strong>renewable</strong> and <strong>non-renewable</strong> with real-world examples.</li>
          <li>Describe air composition (<span class="note-formula">78% N<sub>2</sub>, 21% O<sub>2</sub>, 1% others</span>) and how soil &amp; fossil fuels form slowly over ages.</li>
          <li>Explain conservation practices: <strong>rainwater harvesting, solar panels, Chipko Movement, and Van Mahotsav</strong>.</li>
        </ul>

        <h2>2. Renewable vs Non-Renewable Resources</h2>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Definition</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Renewable Resources</strong></td>
              <td>Replenished naturally in a short time if used wisely</td>
              <td>Sunlight, wind, flowing water, forests/timber (if replanted)</td>
            </tr>
            <tr>
              <td><strong>Non-Renewable Resources</strong></td>
              <td>Formed over millions of years; finite stock that runs out</td>
              <td>Coal, petroleum (petrol/diesel/LPG), natural gas (CNG), metallic minerals</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Air &amp; Freshwater Facts You Must Know</span>
          <ul>
            <li><strong>Air Composition:</strong> ~<strong>78% Nitrogen</strong>, ~<strong>21% Oxygen</strong>, and ~<strong>1%</strong> Argon, Carbon dioxide, water vapour, and dust.</li>
            <li><strong>Freshwater Scarcity:</strong> Although 71% of Earth is water, over 97% is salty ocean water—only a tiny fraction (&lt;1% easily accessible) is freshwater in rivers, lakes, and groundwater!</li>
          </ul>
        </div>

        <h2>3. Solved Examples & Conservation Movements</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — How Soil Forms &amp; Why Topsoil Matters</span>
          <p><strong>Explanation:</strong> Soil forms slowly over thousands of years by <strong>weathering</strong>—sun heat, rain, frost, wind, and plant roots breaking down rocks, enriched by decayed leaves (humus). Tree roots anchor topsoil against rain and wind erosion.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Chipko Movement, Stepwells &amp; Van Mahotsav</span>
          <p>In the 1970s (Uttarakhand), villagers—especially women led by Gaura Devi &amp; Sunderlal Bahuguna—hugged trees (<strong>Chipko Movement</strong>) to stop deforestation. <strong>Van Mahotsav</strong> is celebrated annually in July across India to plant saplings, while traditional <em>Bawadis / Vavs</em> (stepwells) conserve water in arid regions.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Rainwater Harvesting &amp; Solar Energy</span>
          <p>Collecting roof rainwater in storage tanks or recharge pits restores groundwater levels in cities and villages alike, while solar cookers and rooftop solar panels turn limitless sunlight into clean electricity!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Fossil Fuels Take Millions of Years!</span>
          <p>Coal, petroleum, and natural gas took <strong>millions of years</strong> to form from buried ancient plants and marine organisms—we cannot "grow" them back in a human lifetime. Carpooling, public transport, and switching off idle lights help conserve them!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Nature's Treasures — Air, Water, Fossil Fuels & Conservation Sheet",
          description: "Quick chart of renewable vs non-renewable resources, air gases, and Indian conservation milestones.",
          htmlContent: `
            <h2>Nature's Treasures Quick Sheet</h2>
            <ul>
              <li><strong>Air:</strong> <span class="note-formula">78% N<sub>2</sub> + 21% O<sub>2</sub> + 1% CO<sub>2</sub>/Ar/H<sub>2</sub>O</span>.</li>
              <li><strong>Renewable:</strong> Sunlight, wind, water, forests | <strong>Non-Renewable:</strong> Coal, petroleum, natural gas, minerals.</li>
              <li><strong>Movements:</strong> Chipko (tree-hugging, 1970s), Van Mahotsav (July sapling week), Rainwater harvesting &amp; Stepwells (<em>Bawadi/Vav</em>).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which of the following is a NON-RENEWABLE natural resource?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sunlight" },
            { id: "b", text: "Wind energy" },
            { id: "c", text: "Petroleum (crude oil)" },
            { id: "d", text: "Flowing river water" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Petroleum and coal are fossil fuels formed over millions of years and cannot be quickly replaced once depleted.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Soil forms rapidly in just a few weeks whenever rain falls on rocks.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Weathering rocks and building fertile topsoil takes hundreds to thousands of years.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What famous environmental movement in India involved villagers hugging trees to save forests from being cut down?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chipko Movement" },
            { id: "b", text: "Salt Satyagraha" },
            { id: "c", text: "Green Revolution" },
            { id: "d", text: "White Revolution" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "In the Chipko Movement, villagers hugged trees ('chipko') to protect Himalayan forests.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL benefits provided by forests:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Holding fertile soil and preventing erosion" },
            { id: "b", text: "Releasing oxygen and sheltering wildlife" },
            { id: "c", text: "Helping recharge groundwater during rains" },
            { id: "d", text: "Increasing coal pollution" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Forests anchor soil, release oxygen, shelter biodiversity, and promote rainwater infiltration.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the approximate composition of Nitrogen, Oxygen, and other gases in clean dry air?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "21% Nitrogen, 78% Oxygen, 1% others" },
            { id: "b", text: "78% Nitrogen, 21% Oxygen, 1% Argon/CO2/water vapour" },
            { id: "c", text: "50% Nitrogen, 50% Oxygen" },
            { id: "d", text: "78% Carbon dioxide, 21% Oxygen, 1% Nitrogen" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Earth's atmosphere consists of about 78% Nitrogen, 21% Oxygen, and 1% Argon, Carbon dioxide, water vapour, and trace dust.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are traditional Bawadis (or Vavs), and during which month is Van Mahotsav celebrated across India to plant saplings?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Traditional water-conserving stepwells; celebrated in July" },
            { id: "b", text: "Coal mining pits; celebrated in December" },
            { id: "c", text: "Solar wind turbines; celebrated in March" },
            { id: "d", text: "Plastic factories; celebrated in January" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Bawadis/Vavs are traditional stepwells built to store water in arid regions, and Van Mahotsav is India's annual July tree-planting festival.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Even though about 71% of Earth's surface is covered with water, why do communities still experience freshwater scarcity?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Over 97% of Earth's water is salty ocean water, leaving less than 1% easily accessible freshwater" },
            { id: "b", text: "All river water is hotter than 100°C" },
            { id: "c", text: "Rainwater harvesting removes freshwater from Earth" },
            { id: "d", text: "Oceans contain only solid ice and zero liquid" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Most of Earth's water is saline seawater or locked in glaciers/ice caps, making accessible freshwater extremely precious.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Fossil fuels like coal, petroleum, and natural gas can be naturally replaced within a few decades if forests are watered regularly.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Coal, petroleum, and natural gas took millions of years to form from buried ancient organisms and are non-renewable.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about natural resources and conservation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Soil forms slowly by weathering of rocks through sun, rain, wind, frost, and plant roots" },
            { id: "b", text: "Solar panels and solar cookers harness renewable sunlight without fossil-fuel smoke" },
            { id: "c", text: "Gaura Devi and Sunderlal Bahuguna helped lead the 1970s Chipko Movement" },
            { id: "d", text: "Metallic minerals and CNG are endlessly renewable within a week" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; metallic minerals and CNG (natural gas) are non-renewable finite resources.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Beyond Earth",
      description:
        "Night sky, stars & constellations (Ursa Major, Orion, Polaris), Solar System (Sun, 8 planets, Moon, asteroids, comets), and Milky Way galaxy.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Step outside away from city lights on a clear moonless night and gaze upward—you see thousands of stars, constellations traced by ancient astronomers, bright planets, and a misty band called the <strong>Milky Way (Akash Ganga)</strong>! Chapter 12 takes us on a cosmic tour <strong>"Beyond Earth"</strong>—from Polaris and constellations to our Solar System and ISRO's latest missions.</p>
        <ul>
          <li>Locate <strong>Ursa Major (Saptarishi), Orion, Canis Major (Sirius), and Polaris (Dhruva Tara)</strong> in the night sky.</li>
          <li>Compare the 8 planets, inner rocky vs outer giant planets, Moon, asteroids, and comets.</li>
          <li>Explain why Venus is hotter than Mercury and why stars twinkle while planets shine steadily.</li>
        </ul>

        <h2>2. Night Sky & Solar System Reference</h2>
        <table>
          <thead>
            <tr>
              <th>Celestial Object</th>
              <th>Key Characteristics</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Constellations</strong></td>
              <td>Recognisable star patterns: <strong>Orion</strong> (Hunter), <strong>Ursa Major</strong> (Big Dipper / <em>Saptarishi</em>), <strong>Canis Major</strong> (contains Sirius, brightest night star)</td>
            </tr>
            <tr>
              <td><strong>Pole Star (Polaris / Dhruva Tara)</strong></td>
              <td>Appears nearly stationary in the <strong>North</strong> sky; located by extending a line through Ursa Major's two front pointer stars!</td>
            </tr>
            <tr>
              <td><strong>8 Planets (in order from Sun)</strong></td>
              <td><strong>Inner rocky:</strong> Mercury, Venus, Earth, Mars &nbsp;|&nbsp; <strong>Outer giants:</strong> Jupiter, Saturn, Uranus, Neptune</td>
            </tr>
            <tr>
              <td><strong>Moon, Asteroids &amp; Comets</strong></td>
              <td>Earth's natural satellite (Moon, ~27 days orbit); rocky <strong>Asteroid Belt</strong> between <strong>Mars &amp; Jupiter</strong>; icy <strong>Comets</strong> with glowing tails near the Sun</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Star vs Planet vs Natural Satellite</span>
          <p>A <strong>Star</strong> (like the Sun) generates its own light and heat; a <strong>Planet</strong> orbits a star and shines by reflecting starlight; a <strong>Natural Satellite (Moon)</strong> orbits a planet and reflects sunlight too!</p>
        </div>

        <h2>3. Solved Examples & Space Trivia</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — How to Spot Planets vs Stars in the Sky</span>
          <p><strong>Observation:</strong> Stars appear to <strong>twinkle</strong> strongly because they are distant pinpoints of light bending through Earth's turbulent air. Planets (like Venus, Jupiter, Mars) shine with a <strong>steady, non-twinkling glow</strong> because they are much closer and appear as tiny discs!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Why Is Venus Hotter Than Mercury?</span>
          <p>Even though Mercury is closest to the Sun, <strong>Venus</strong> (the brightest planet, "Morning/Evening Star") has a super-thick <strong>carbon dioxide atmosphere</strong> that traps heat like a giant greenhouse—making Venus the hottest planet!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — India's Space Milestones (ISRO)</span>
          <p>India's <strong>Chandrayaan-3</strong> (2023) made a historic soft landing near the Moon's South Pole, and <strong>Aditya-L1</strong> studies the Sun!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Planet Mnemonic</span>
          <p><strong>M</strong>y <strong>V</strong>ery <strong>E</strong>ducated <strong>M</strong>other <strong>J</strong>ust <strong>S</strong>erved <strong>U</strong>s <strong>N</strong>oodles &rarr; Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Curiosity Class 6 — Space & Units Rapid Revision Sheet",
          description: "Solar system order, constellations, SI units, and nutrition quick recap.",
          htmlContent: `
            <h2>Space & SI Units Quick Sheet</h2>
            <ul>
              <li><strong>8 Planets:</strong> Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.</li>
              <li><strong>Hottest Planet:</strong> Venus | <strong>Red Planet:</strong> Mars | <strong>Largest Planet:</strong> Jupiter.</li>
              <li><strong>Asteroid Belt:</strong> Between Mars and Jupiter.</li>
              <li><strong>Our Galaxy:</strong> Milky Way (Akash Ganga).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Between which two planets is the main Asteroid Belt located in our Solar System?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Earth and Mars" },
            { id: "b", text: "Mars and Jupiter" },
            { id: "c", text: "Jupiter and Saturn" },
            { id: "d", text: "Venus and Earth" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Thousands of rocky asteroids orbit the Sun in the Asteroid Belt between Mars and Jupiter.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Pole Star (Polaris / Dhruva Tara) appears directly above the South Pole and is used to find the South direction.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Polaris aligns almost directly above Earth's North Pole, helping travellers locate true North in the Northern Hemisphere.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which is the hottest planet in our Solar System due to its thick heat-trapping carbon dioxide atmosphere?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mercury" },
            { id: "b", text: "Venus" },
            { id: "c", text: "Mars" },
            { id: "d", text: "Neptune" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Venus's dense CO2 atmosphere creates a runaway greenhouse effect, making it even hotter than Mercury.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true facts about our Solar System and night sky:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Our Solar System belongs to the Milky Way (Akash Ganga) galaxy." },
            { id: "b", text: "Ursa Major is also traditionally known as Saptarishi in India." },
            { id: "c", text: "Jupiter is the largest planet in the Solar System." },
            { id: "d", text: "The Moon generates its own light like the Sun." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "We live in the Milky Way galaxy, Saptarishi corresponds to the Big Dipper/Ursa Major, and Jupiter is the largest planet. The Moon shines by reflecting sunlight.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which star—the brightest star visible in Earth's night sky—belongs to the constellation Canis Major near Orion?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Polaris" },
            { id: "b", text: "Sirius" },
            { id: "c", text: "Venus" },
            { id: "d", text: "Jupiter" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Sirius (in Canis Major) is the brightest star in the night sky; Venus and Jupiter are planets, not stars.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which grouping correctly lists the 4 Inner Rocky planets and 4 Outer Giant planets in order from the Sun?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inner: Mercury, Venus, Earth, Mars | Outer: Jupiter, Saturn, Uranus, Neptune" },
            { id: "b", text: "Inner: Venus, Mercury, Mars, Earth | Outer: Saturn, Jupiter, Neptune, Uranus" },
            { id: "c", text: "Inner: Earth, Mars, Jupiter, Saturn | Outer: Mercury, Venus, Uranus, Neptune" },
            { id: "d", text: "Inner: Mercury, Mars, Earth, Pluto | Outer: Jupiter, Saturn, Uranus, Moon" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "From the Sun outward: Mercury, Venus, Earth, Mars (inner rocky planets), followed by Jupiter, Saturn, Uranus, Neptune (outer gas/ice giants).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do distant stars appear to twinkle strongly in the night sky while planets like Venus and Jupiter shine with a steady glow?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Stars are distant pinpoints whose light bends through Earth's turbulent air, while closer planets appear as tiny discs whose light averages out" },
            { id: "b", text: "Stars switch their nuclear fusion off and on every second" },
            { id: "c", text: "Planets are closer than clouds inside Earth's troposphere" },
            { id: "d", text: "Stars reflect moonlight while planets emit their own fusion light" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Atmospheric turbulence bends pinpoint starlight noticeably (twinkling), whereas planets are much closer so their wider apparent discs steady the light.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Comets are rocky bodies orbiting exclusively in the Asteroid Belt between Mars and Jupiter and never form glowing tails.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Rocky asteroids occupy the belt between Mars and Jupiter, whereas comets are icy visitors that develop long glowing tails when approaching the Sun.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about night-sky navigation and Indian space missions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Extending a line through the two front pointer stars of Ursa Major helps locate Polaris (Dhruva Tara)" },
            { id: "b", text: "ISRO's Chandrayaan-3 achieved a historic soft landing near the Moon's South Pole in 2023" },
            { id: "c", text: "ISRO's Aditya-L1 mission was launched to study the Sun" },
            { id: "d", text: "The Moon takes about 270 days to complete one orbit around Earth" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; the Moon takes approximately 27 days (not 270 days) to orbit Earth.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
