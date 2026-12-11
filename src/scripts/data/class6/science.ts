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
        <p>Why does the sky turn orange at sunset? Why does milk boil over if left unattended, or why do stars twinkle? <strong>Science</strong> begins with one simple spark: <strong>Curiosity</strong>! Chapter 1 introduces how scientists—and everyday problem-solvers like a bicycle mechanic or cook—use the <strong>Scientific Method</strong> to uncover how the universe works.</p>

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

        <h2>3. Solved Examples & Inquiry Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Fair Testing</span>
          <p><strong>Question:</strong> Ritu wants to test whether plants grow faster in sunlight or shade. What must she keep identical between the two potted plants?</p>
          <p><strong>Answer:</strong> Same plant species, same pot size and soil, and equal amounts of water—changing <strong>only sunlight</strong> so the test is fair!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Teamwork in Science</span>
          <p>Scientific discoveries rarely happen alone—researchers share measurements, check each other's tests, and build on earlier discoveries worldwide.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Science Everywhere</span>
          <p>From baking fluffy idlis and fixing a leaky tap to launching Chandrayaan rockets, scientific reasoning works at every scale!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Core Attitude</span>
          <p>A hypothesis is an educated, <strong>testable guess</strong>—if an experiment proves it wrong, scientists celebrate learning the truth and test a new idea!</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Diversity in the Living World",
      description:
        "Grouping plants (herbs, shrubs, trees; roots, venation, seeds) and animals, habitats, and adaptive features.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Take a walk through a park, desert, or mountain forest—you will spot tiny mosses, grass blades, bushy roses, towering banyan trees, hopping frogs, and soaring eagles! Chapter 2 classifies this rich <strong>biodiversity</strong> and links plant/animal features to their <strong>habitats</strong>.</p>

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
              <td>Rose, hibiscus, lemon</td>
            </tr>
            <tr>
              <td><strong>Trees</strong></td>
              <td>Thick, hard brown trunk branching high up; tall</td>
              <td>Mango, neem, banyan, peepal</td>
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
          <p><strong>Solution:</strong> Reticulate venation &rarr; <strong>Taproot system</strong> and <strong>Dicotyledonous (2-part) seed</strong>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Adaptations in Extreme Habitats</span>
          <p><strong>Desert Cactus:</strong> Leaves reduced to spines to cut water loss; thick green stem stores water &amp; photosynthesizes. <strong>Deodar Tree (Mountains):</strong> Conical shape and sloping needle leaves let heavy snow slide off. <strong>Camel:</strong> Padded broad feet for sand, long eyelashes, stores fat in hump.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Sacred Groves & Habitat Loss</span>
          <p>Protecting natural habitats (like forests, wetlands, and traditional sacred groves) prevents species extinction.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Memory Hook: "R-T-D" vs "P-F-M"</span>
          <p><strong>R</strong>eticulate veins &harr; <strong>T</strong>aproot &harr; <strong>D</strong>icot | <strong>P</strong>arallel veins &harr; <strong>F</strong>ibrous root &harr; <strong>M</strong>onocot!</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Mindful Eating: A Path to a Healthy Body",
      description:
        "Components of food, testing starch/fats/proteins, deficiency diseases, millets, balanced diet, and food miles.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Food fuels every heartbeat, thought, and sprint! Chapter 3 connects traditional Indian dietary wisdom with modern nutritional science—teaching how to test foods for nutrients, prevent deficiency diseases, appreciate millets, and cut <strong>food miles</strong>.</p>

        <h2>2. Nutrients, Lab Tests & Deficiency Diseases</h2>
        <table>
          <thead>
            <tr>
              <th>Nutrient</th>
              <th>Simple Food Test</th>
              <th>Deficiency Disease &amp; Symptoms</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Carbohydrate (Starch)</strong></td>
              <td>Add dilute <strong>Iodine solution</strong> &rarr; turns <strong>Blue-Black</strong></td>
              <td>Fatigue / lack of energy</td>
            </tr>
            <tr>
              <td><strong>Protein</strong></td>
              <td>Copper sulphate + caustic soda &rarr; turns <strong>Violet</strong></td>
              <td>Stunted growth, swelling, weak immunity</td>
            </tr>
            <tr>
              <td><strong>Fat</strong></td>
              <td>Press on paper &rarr; leaves an <strong>Oily translucent patch</strong></td>
              <td>Lack of insulation &amp; reserve energy</td>
            </tr>
            <tr>
              <td><strong>Vitamin A</strong></td>
              <td>Carrots, papaya, spinach</td>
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

        <h2>3. Solved Examples & Nutritional Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Diagnosing Nutrient Deficiency</span>
          <p><strong>Problem:</strong> A child experiences bleeding gums and slow wound healing. Which vitamin is lacking, and what foods help?</p>
          <p><strong>Solution:</strong> Bleeding gums indicate <strong>Scurvy</strong>, caused by lack of <strong>Vitamin C</strong>. Eating <em>amla, guava, lemon, and oranges</em> restores Vitamin C!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Why Avoid Over-Washing or Over-Cooking?</span>
          <p><strong>Explanation:</strong> Vitamin C is easily destroyed by high heat during cooking, and water-soluble vitamins wash away if cut vegetables are soaked or rinsed repeatedly after peeling.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Food Miles & Local Eating</span>
          <p><strong>Food miles</strong> measure the distance food travels from farm to plate. Eating fresh, seasonal, locally grown millets and produce cuts fuel pollution and keeps nutrients intact!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Quick Test Colours</span>
          <p><strong>Starch + Iodine = Blue-Black</strong> | <strong>Protein + CuSO<sub>4</sub> + NaOH = Violet</strong> | <strong>Fat + Paper = Translucent Oily Patch</strong>.</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Exploring Magnets",
      description:
        "Magnetic vs non-magnetic materials, poles of a magnet, attraction & repulsion, making a magnet, and magnetic compass.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>From refrigerator doors to electric motors and sailors' compasses, <strong>magnets</strong> exert invisible forces across space! Chapter 4 explores magnetic materials, North and South poles, repulsion as the surest test of magnetism, and caring for magnets.</p>

        <h2>2. Key Laws of Magnetism</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Magnetic Rules</span>
          <ul>
            <li><strong>Magnetic Materials:</strong> Strongly attracted to magnets — mainly <strong>Iron, Nickel, and Cobalt</strong> (and steel).</li>
            <li><strong>Non-Magnetic Materials:</strong> Wood, plastic, rubber, copper, aluminium, gold, glass.</li>
            <li><strong>Two Poles Always:</strong> Every magnet has both a <strong>North (N)</strong> and a <strong>South (S)</strong> pole—even if you break a bar magnet in half, each piece becomes a complete magnet with N and S poles!</li>
            <li><strong>Pole Interaction:</strong> <strong>Like poles repel</strong> (<span class="note-formula">N-N, S-S</span>); <strong>Unlike poles attract</strong> (<span class="note-formula">N-S</span>).</li>
          </ul>
        </div>

        <h2>3. Solved Examples & Lab Investigations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Surest Test of a Magnet</span>
          <p><strong>Question:</strong> You are given two identical-looking shiny metal bars—one is a magnet and one is plain iron. How can you tell which is the magnet without any other magnet?</p>
          <p><strong>Solution:</strong> Hang one bar freely by a thread at its centre—a true magnet always aligns itself in the <strong>North–South direction</strong>! Or test with another known magnet: <strong>Repulsion</strong> proves an object is a magnet (plain iron is only attracted, never repelled!).</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Making a Needle Compass</span>
          <p>Stroke an iron sewing needle 30–40 times in <strong>one single direction</strong> (never back-and-forth!) with one pole of a bar magnet. Float the magnetised needle on a cork in water—it points North–South!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Protecting Magnets</span>
          <p>Magnets lose strength if <strong>heated, hammered, or dropped</strong> repeatedly. Store bar magnets in pairs with unlike poles side-by-side separated by wood and soft-iron <strong>keepers</strong> across ends.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Repulsion = Sure Test!</span>
          <p>Attraction happens between a magnet and unmagnetised iron too—only <strong>repulsion</strong> proves both objects are magnets!</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Measurement of Length and Motion",
      description:
        "Standard SI units (metre, cm, mm, km), avoiding parallax & zero-error, measuring curved lines, and types of motion.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Before standard units existed, measuring with a <em>handspan</em> or <em>cubit</em> varied from person to person! Chapter 5 explains why the world adopted the <strong>SI system (metre)</strong>, how to measure accurately without parallax error, and how to classify <strong>rectilinear, circular, and periodic motion</strong>.</p>

        <h2>2. Units, Accuracy & Types of Motion</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">SI Unit & Conversions</span>
          <p>The SI unit of length is the <strong>metre (m)</strong>.</p>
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
          <span class="note-box-title">Solved Example 1 — Using a Broken Ruler!</span>
          <p><strong>Problem:</strong> The zero mark of a ruler is chipped off. A pencil starts at the <span class="note-formula">2.0 cm</span> mark and ends at the <span class="note-formula">15.7 cm</span> mark. What is its true length?</p>
          <p><strong>Solution:</strong> Subtract start reading from end reading: <span class="note-formula">15.7 cm - 2.0 cm = 13.7 cm</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Avoiding Parallax Error</span>
          <p><strong>Rule:</strong> Place your eye <strong>vertically straight above</strong> the mark you are reading! Viewing from the left or right angle creates a false shift called <strong>parallax error</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Measuring a Curved Line</span>
          <p>Stretch a flexible <strong>thread</strong> carefully along the curved line from start to finish, mark the ends on the thread, and then lay the thread straight along a metre scale!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Combined Motions!</span>
          <p>A rolling bicycle wheel moves forward in <strong>rectilinear motion</strong> while spinning around its axle in <strong>circular/rotational motion</strong> at the same time!</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Materials Around Us",
      description:
        "Sorting objects by material properties: lustre, hardness, transparency, solubility, mass, and volume.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>One object can be made from different materials (a chair of wood, plastic, or steel), and one material can form many objects (glass makes windows, lenses, and tumblers). Chapter 6 systematically explores how materials are classified by observable properties and introduces <strong>Mass</strong> and <strong>Volume</strong>.</p>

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

        <h2>3. Solved Examples & Concept Checks</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Why Do Metals Lose Shine Outdoors?</span>
          <p><strong>Explanation:</strong> Freshly cut iron or copper shines brightly (lustre), but air and moisture form a dull oxide/rust layer on the surface over time—rubbing with sandpaper reveals the metallic lustre underneath!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Mass vs Volume</span>
          <p><strong>Mass</strong> measures how much matter is in an object (<span class="note-formula">grams / kg</span>). <strong>Volume</strong> measures how much space it occupies (<span class="note-formula">mL / L / cm<sup>3</sup></span>). Note: <span class="note-formula">1 L = 1,000 mL</span> and <span class="note-formula">1 mL = 1 cm<sup>3</sup></span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Oxygen Dissolved in Water!</span>
          <p>Gases can also dissolve in water—aquatic fish and water plants survive by breathing <strong>oxygen gas dissolved in water</strong>!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Translucent vs Transparent</span>
          <p><strong>Transparent:</strong> see clearly through (glass, clean water, air). <strong>Translucent:</strong> light passes partially, blurry view (butter paper, frosted glass). <strong>Opaque:</strong> blocks light completely (wood, metal).</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Temperature and its Measurement",
      description:
        "Hot vs cold reliably measured; Celsius, Fahrenheit, and Kelvin scales; clinical vs laboratory thermometers and safe reading rules.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Can we trust touch to tell temperature? If you dip one hand in ice water and the other in warm water, then place both in lukewarm water, one feels warm and the other feels cold! To measure temperature reliably, scientists use <strong>thermometers</strong> on standard scales.</p>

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
              <td><span class="note-formula">35&deg;C to 42&deg;C</span></td>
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
          <p><strong>Problem:</strong> Express boiling water temperature (<span class="note-formula">100&deg;C</span>) and freezing water (<span class="note-formula">0&deg;C</span>) in Kelvin.</p>
          <p><strong>Solution:</strong> <span class="note-formula">0&deg;C = 273.15 K</span>; <span class="note-formula">100&deg;C = 100 + 273.15 = 373.15 K</span>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Why Never Put a Clinical Thermometer in Boiling Water?</span>
          <p><strong>Answer:</strong> Clinical thermometers only measure up to <span class="note-formula">42&deg;C</span>; boiling water (<span class="note-formula">100&deg;C</span>) will over-expand the liquid/sensor and break or ruin it!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Finding Least Count of a Thermometer</span>
          <p><strong>Problem:</strong> Between <span class="note-formula">10&deg;C</span> and <span class="note-formula">20&deg;C</span> there are 10 equal small divisions. What is 1 small division worth?</p>
          <p><strong>Solution:</strong> <span class="note-formula">(20 - 10) / 10 = 1&deg;C</span> per division.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Digital Thermometers</span>
          <p>Modern hospitals prefer <strong>digital clinical thermometers</strong> because mercury is toxic if a glass bulb breaks.</p>
        </div>
      `,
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
      ],
    },
    {
      title: "A Journey through States of Water",
      description:
        "Ice, water, water vapour; phase changes (melting, freezing, evaporation, condensation), cooling effect, and the water cycle.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Why do water droplets appear on the outside of an ice-cold steel glass on a humid day? Why does an earthen pot (<em>matka</em>) keep drinking water cool without electricity? Chapter 8 explains the three interconvertible states of water and how <strong>evaporation and condensation</strong> power both everyday cooling and Earth's weather!</p>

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
              <td>Releases heat (forms dew &amp; clouds!)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Everyday Physics</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Droplets Outside a Cold Bottle</span>
          <p><strong>Question:</strong> Are the water drops on the outside of a cold water bottle leaking through the glass/plastic?</p>
          <p><strong>Answer:</strong> No! Invisible <strong>water vapour in the surrounding air</strong> touches the cold outer wall, cools down, and undergoes <strong>condensation</strong> into liquid droplets.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — How an Earthen Pot (Matka) Cools Water</span>
          <p><strong>Explanation:</strong> Water seeps slowly through tiny microscopic pores in the clay wall and <strong>evaporates</strong> into the air. Because evaporation takes heat away from the pot and remaining water, the water inside becomes refreshingly cool!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Four Factors Speeding Up Evaporation</span>
          <p>Evaporation becomes faster with: (1) <strong>Larger exposed surface area</strong> (spreading wet clothes), (2) <strong>Higher temperature</strong>, (3) <strong>Stronger wind speed</strong>, and (4) <strong>Lower humidity</strong> (dry air).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Evaporation vs Boiling</span>
          <p><strong>Evaporation</strong> happens slowly from the surface at <em>any</em> temperature; <strong>Boiling</strong> happens rapidly throughout the liquid at a fixed boiling point (100&deg;C).</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Methods of Separation in Everyday Life",
      description:
        "Handpicking, threshing, winnowing, sieving, sedimentation & decantation, filtration, evaporation, churning, and magnetic separation.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>From straining tea leaves and removing tiny stones from rice to extracting salt from seawater, we separate mixtures every single day! Chapter 9 teaches how to pick the smartest physical method based on differences in <strong>size, weight, solubility, or magnetic property</strong>.</p>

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
              <td>Muddy water settling before pouring clear top water</td>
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
            <li><strong>Step 1 (Magnetic Separation):</strong> Move a magnet over the mixture to pull out all iron filings.</li>
            <li><strong>Step 2 (Dissolving + Filtration):</strong> Stir remaining sand+salt in water; salt dissolves while sand stays insoluble. Filter through filter paper to collect <strong>sand</strong>!</li>
            <li><strong>Step 3 (Evaporation):</strong> Gently heat/evaporate the salty filtrate to recover pure <strong>salt</strong>!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Why Decantation Cannot Separate Dissolved Salt</span>
          <p>Dissolved salt particles pass right through both pouring and ordinary filter paper—you need <strong>evaporation</strong> (or distillation to keep the water too)!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Winnowing on a Calm vs Windy Day</span>
          <p>Winnowing needs moving air (wind or a fan) to blow lighter husk away while heavier grain falls straight down into a heap.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Threshing vs Winnowing</span>
          <p><strong>Threshing</strong> frees grains from stalks; <strong>Winnowing</strong> separates light husk from freed grains using wind!</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Living Creatures: Exploring their Characteristics",
      description:
        "Characteristics of living beings (movement, growth, nutrition, respiration, excretion, stimuli, reproduction), seed germination, and life cycles.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>A toy robot walks and lights up, and a car moves fast—yet neither is alive! What truly separates <strong>living beings</strong> (like plants, insects, birds, and humans) from non-living things? Chapter 10 explores all essential traits of life, seed germination, and life cycles of plants, frogs, and mosquitoes.</p>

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
              <td>Release excess water vapour, gums, resins</td>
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

        <h2>3. Solved Examples & Life Cycles</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Conditions Needed for Seed Germination</span>
          <p><strong>Experiment:</strong> Bean seeds need <strong>water, air (oxygen), and suitable warmth</strong> to germinate. Sunlight is NOT required underground until green leaves emerge to photosynthesise!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Life Cycle of a Mosquito vs Frog</span>
          <p><strong>Mosquito (4 stages):</strong> Egg &rarr; Larva &rarr; Pupa &rarr; Adult (prevent breeding by draining stagnant water!). <strong>Frog:</strong> Egg (spawn) &rarr; Tadpole (with gills &amp; tail) &rarr; Froglet &rarr; Adult Frog (breathes via lungs &amp; moist skin).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Why Is a Seed Considered Living?</span>
          <p>Even a dry bean seed carries a dormant living embryo that respires very slowly and sprouts into a full plant once given water, air, and warmth!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Plant Pore</span>
          <p>Plants breathe and release excess water vapour through microscopic pores on leaves called <strong>Stomata</strong>.</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Nature’s Treasures",
      description:
        "Natural resources: air, water, solar energy, forests (Van Mahotsav, Chipko), soil, rocks, minerals, and renewable vs non-renewable resources.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Everything we eat, wear, breathe, or build comes directly or indirectly from <strong>Nature's Treasures</strong>—air, sunlight, water, forests, fertile soil, rocks, and fossil fuels! Chapter 11 distinguishes <strong>renewable</strong> from <strong>non-renewable</strong> resources and teaches responsible stewardship.</p>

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
              <td>Coal, petroleum (petrol/diesel), natural gas, metallic minerals</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Conservation Movements</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — How Soil Forms & Why Topsoil Matters</span>
          <p><strong>Explanation:</strong> Soil forms slowly over thousands of years by <strong>weathering</strong>—sun heat, rain, frost, wind, and plant roots breaking down rocks, enriched by decayed leaves (humus). Tree roots anchor topsoil against rain and wind erosion.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Chipko Movement & Van Mahotsav</span>
          <p>In the 1970s (Uttarakhand), villagers—especially women led by Gaura Devi &amp; Sunderlal Bahuguna—hugged trees (<strong>Chipko Movement</strong>) to stop deforestation. <strong>Van Mahotsav</strong> is celebrated annually in July across India to plant saplings.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Rainwater Harvesting</span>
          <p>Collecting roof rainwater in storage tanks or recharge pits restores groundwater levels in cities and villages alike.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Fossil Fuels</span>
          <p>Coal, petroleum, and natural gas took <strong>millions of years</strong> to form from buried ancient organisms—using public transport and solar energy helps conserve them!</p>
        </div>
      `,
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
      ],
    },
    {
      title: "Beyond Earth",
      description:
        "Night sky, stars & constellations (Ursa Major, Orion, Polaris), Solar System (Sun, 8 planets, Moon, asteroids, comets), and Milky Way galaxy.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Step outside away from city lights on a clear moonless night and gaze upward—you see thousands of stars, constellations traced by ancient astronomers, bright planets, and a misty band called the <strong>Milky Way (Akash Ganga)</strong>! Chapter 12 takes us on a cosmic tour <strong>"Beyond Earth"</strong>.</p>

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
              <td>Appears nearly stationary in the <strong>North</strong> sky; located using Ursa Major's two pointer stars!</td>
            </tr>
            <tr>
              <td><strong>8 Planets (in order from Sun)</strong></td>
              <td><strong>Inner rocky:</strong> Mercury, Venus, Earth, Mars &nbsp;|&nbsp; <strong>Outer giants:</strong> Jupiter, Saturn, Uranus, Neptune</td>
            </tr>
            <tr>
              <td><strong>Asteroid Belt</strong></td>
              <td>Rocky space bodies orbiting mainly between <strong>Mars and Jupiter</strong></td>
            </tr>
          </tbody>
        </table>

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
      ],
    },
  ],
};
