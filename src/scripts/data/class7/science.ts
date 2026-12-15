import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS7_SCIENCE: SeedSubjectSpec = {
  name: "Science",
  description:
    "Curiosity (NCERT Class 7) — Inquiry-driven science covering scientific curiosity, acids & bases, electric circuits, metals & non-metals, physical & chemical changes, adolescence, heat transfer, time & motion, animal & plant life processes, light reflection, and Earth-Moon-Sun astronomy.",
  books: [
    {
      title: "Class 7 Curiosity Science — Complete Concepts, Experiments & Formula Guide",
      author: "EduPulse Science Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Downloadable PDF guide covering indicator colour charts, circuit symbols, metal/non-metal comparisons, heat & motion formulas, biological systems, and optical/astronomical principles across Chapters 1 to 12.",
      fileName: "class7-curiosity-science-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Chemistry & Matter (Ch. 1, 2, 4, 5)",
          lines: [
            "1. Ever-Evolving Science: Scientific inquiry (observe, question, hypothesize, test, conclude); science links physics, chemistry, biology, and Earth systems.",
            "2. Acids, Bases & Neutral Substances: Litmus (Acid: blue -> red; Base: red -> blue), Turmeric (Base -> red-brown), China Rose (Acid -> dark pink/magenta; Base -> green), Phenolphthalein (Base -> pink). Neutralization: Acid + Base -> Salt + Water + Heat.",
            "4. Metals & Non-metals: Metals are lustrous, malleable, ductile, sonorous, good conductors (except Hg liquid, Na/K soft); Non-metals are dull, brittle, poor conductors (except graphite). Metal oxides are basic; non-metal oxides are acidic.",
            "5. Physical vs Chemical Changes: Physical changes alter form/state without new substance (melting ice, tearing paper); Chemical changes form new substances (rusting Fe2O3.xH2O, vinegar + baking soda -> CO2).",
          ],
        },
        {
          heading: "Physics & Astronomy (Ch. 3, 7, 8, 11, 12)",
          lines: [
            "3. Electricity & Circuits: Cell (+ longer thin line, - shorter thick line), battery, closed/open switch, bulb, LED (polarity matters), conductors vs insulators.",
            "7. Heat Transfer: Conduction (solids, particle vibration), Convection (liquids/gases, sea/land breeze), Radiation (no medium needed, Sun to Earth). Wool traps air (insulator).",
            "8. Time & Motion: Simple pendulum Time Period T = total time / oscillations; Speed = Distance / Time; SI unit m/s; 1 m/s = 3.6 km/h; Uniform vs Non-uniform motion.",
            "11. Light & Reflections: Light travels in straight lines; Plane mirror forms virtual, erect, laterally inverted image of equal size at equal distance; Spherical mirrors (concave converges, convex diverges).",
            "12. Earth, Moon & Sun: Rotation (24 h, day/night), Revolution (365.25 days + 23.5 deg tilt -> seasons); Solar eclipse (New Moon: S-M-E); Lunar eclipse (Full Moon: S-E-M).",
          ],
        },
        {
          heading: "Biology & Human Life (Ch. 6, 9, 10)",
          lines: [
            "6. Adolescence: Puberty (10-19 yrs), hormones (testosterone, estrogen), voice box (Adam's apple), personal hygiene, balanced nutrition, avoiding harmful substances.",
            "9. Life Processes in Animals: Holozoic nutrition (ingestion -> digestion -> absorption -> assimilation -> egestion), ruminant cud-chewing, aerobic respiration (glucose + O2 -> CO2 + H2O + energy).",
            "10. Life Processes in Plants: Photosynthesis (6CO2 + 6H2O -> C6H12O6 + 6O2 in chlorophyll/sunlight), stomata gas exchange, xylem (water/minerals up) & phloem (food transport).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 7 Science (Curiosity) — Term I Unit Assessment",
      description:
        "Assessment covering Chapters 1 to 6: Scientific Inquiry, Acids & Bases, Electric Circuits, Metals & Non-metals, Physical & Chemical Changes, and Adolescence.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "The Ever-Evolving World of Science",
        "Exploring Substances: Acidic, Basic, and Neutral",
        "Electricity: Circuits and their Components",
        "The World of Metals and Non-metals",
        "Changes Around Us: Physical and Chemical",
        "Adolescence: A Stage of Growth and Change",
      ],
    },
    {
      title: "Class 7 Science (Curiosity) — Term II Unit Assessment",
      description:
        "Assessment covering Chapters 7 to 12: Heat Transfer, Time & Motion, Animal & Plant Life Processes, Light & Reflections, and Earth, Moon & Sun.",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Heat Transfer in Nature",
        "Measurement of Time and Motion",
        "Life Processes in Animals",
        "Life Processes in Plants",
        "Light: Shadows and Reflections",
        "Earth, Moon, and the Sun",
      ],
    },
  ],
  chapters: [
    {
      title: "The Ever-Evolving World of Science",
      description:
        "Ch. 1 — Nature of science as an ever-evolving quest, scientific method, interconnected branches of physics, chemistry, biology, and responsible innovation.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Science is not a static textbook of memorized facts—it is a living detective adventure! Chapter 1 introduces how careful observation, curiosity, and controlled experimentation constantly refine what humanity knows about materials, electricity, living organisms, and the cosmos.</p>

        <h2>2. Steps of Scientific Inquiry</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Scientific Method Cycle</span>
          <ol>
            <li><strong>Observe & Question:</strong> Notice a pattern or puzzle (e.g., <em>Why does a metal spoon get hot in soup while a wooden spoon stays cool?</em>).</li>
            <li><strong>Form a Hypothesis:</strong> Propose a testable explanation.</li>
            <li><strong>Experiment & Measure:</strong> Test one variable at a time (fair test) while keeping control variables constant.</li>
            <li><strong>Analyze & Conclude:</strong> Record data objectively—even unexpected results advance knowledge!</li>
          </ol>
        </div>

        <table>
          <thead>
            <tr>
              <th>Theme in Class 7 Curiosity</th>
              <th>Core Question Explored</th>
              <th>Real-Life Connection</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Materials & Reactions</td>
              <td>Why do citrus juices taste sour and soaps feel slippery?</td>
              <td>Acids, bases, rusting, and alloys</td>
            </tr>
            <tr>
              <td>Energy & Motion</td>
              <td>How do electricity, heat, light, and time shape our world?</td>
              <td>LED circuits, sea breeze, speedometers, mirrors</td>
            </tr>
            <tr>
              <td>Life & Environment</td>
              <td>How do plants, animals, and humans grow and breathe?</td>
              <td>Photosynthesis, digestion, adolescence</td>
            </tr>
            <tr>
              <td>Earth & Space</td>
              <td>Why do Moon phases and eclipses happen?</td>
              <td>Shadows in space, seasons, calendars</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Inquiry Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 1 — Designing a Fair Experiment</span>
          <p><strong>Problem:</strong> A student wants to check whether sugar dissolves faster in hot water than in cold water. What must stay constant?</p>
          <p><strong>Solution:</strong> Keep the <strong>volume of water</strong>, <strong>mass and crystal size of sugar</strong>, and <strong>stirring speed</strong> identical; change <em>only</em> the water temperature (independent variable).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Example 2 — Revising Earlier Ideas</span>
          <p><strong>Problem:</strong> Why do scientists say science is "ever-evolving"?</p>
          <p><strong>Solution:</strong> New instruments (like electron microscopes and space telescopes) reveal deeper evidence, allowing scientists to refine or replace older models with more accurate explanations.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Example 3 — Interconnected Disciplines</span>
          <p><strong>Problem:</strong> How does photosynthesis combine Biology, Chemistry, and Physics?</p>
          <p><strong>Solution:</strong> Living leaves (<strong>Biology</strong>) capture light energy (<strong>Physics</strong>) to convert carbon dioxide and water into glucose and oxygen (<strong>Chemistry</strong>).</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>A failed hypothesis is NOT a failed experiment—it proves what does <em>not</em> happen and narrows the truth.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In a fair scientific experiment testing how temperature affects sugar dissolving speed, what is the ONLY factor that should be deliberately changed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both water temperature and cup size" },
            { id: "b", text: "Water temperature only" },
            { id: "c", text: "Type of sugar and stirring speed" },
            { id: "d", text: "Amount of water in each beaker" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In a controlled (fair) test, only one independent variable (temperature) is varied while all other conditions stay identical.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sequence best represents the scientific method?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Conclude → Guess → Ignore data" },
            { id: "b", text: "Observe → Question → Hypothesize → Experiment → Conclude" },
            { id: "c", text: "Memorize → Repeat without testing" },
            { id: "d", text: "Experiment → Never record results" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Scientific inquiry begins with observation and questioning, followed by testable hypotheses, experimentation, and evidence-based conclusions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Scientific knowledge is completely final and never changes even when new evidence is discovered.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Science is ever-evolving—theories are updated and refined whenever stronger evidence or better instruments emerge.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL habits that characterize a good scientific mindset:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Asking 'how' and 'why' about everyday phenomena" },
            { id: "b", text: "Recording observations honestly, even if they surprise you" },
            { id: "c", text: "Connecting ideas across physics, chemistry, and biology" },
            { id: "d", text: "Accepting claims without any evidence or testing" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Curiosity (a), honest data recording (b), and interdisciplinary thinking (c) define scientific inquiry; blind acceptance (d) does not.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does the study of photosynthesis in plants unite Biology, Chemistry, and Physics into one interconnected phenomenon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Plants only use physical magnets to lift soil minerals" },
            { id: "b", text: "Living leaves (Biology) capture sunlight energy (Physics) to convert CO₂ and water into glucose and oxygen (Chemistry)" },
            { id: "c", text: "Roots turn soil stones into electric motors" },
            { id: "d", text: "Leaves generate plastic polymers using moonlight" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Natural phenomena rarely stay inside one textbook subject: chlorophyll-filled leaf cells (Biology) harvest solar radiation (Physics) to drive a chemical synthesis reaction (Chemistry).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student tests whether seedlings grow taller under blue light than red light. She places Seedling A under blue light in rich compost with 50 mL of water daily, and Seedling B under red light in dry sand with 10 mL of water daily. Why is this experiment NOT a fair test?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Seedlings cannot grow indoors under coloured lamps" },
            { id: "b", text: "She should have watered Seedling B with salt water" },
            { id: "c", text: "She varied multiple factors simultaneously (light colour, soil type, and water volume), so the cause of any growth difference cannot be isolated" },
            { id: "d", text: "Scientific experiments should never measure plant height" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In a controlled experiment, ONLY the independent variable being tested (light colour) may vary; soil type, watering amount, temperature, and seed variety must stay strictly identical.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): An experiment whose measured results contradict a scientist's initial hypothesis is still scientifically valuable. Reason (R): Disproving an incorrect hypothesis rules out false explanations and guides investigators toward stronger, evidence-based models.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Science advances by honest testing rather than forcing results to match guesses. Unexpected data reveals where earlier assumptions fall short.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Modern instruments such as electron microscopes and space telescopes allow scientists to gather deeper evidence and refine earlier scientific theories.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Improved tools expand what humans can observe and measure, driving the ever-evolving refinement of scientific knowledge.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL practices needed to conduct a fair experiment comparing how quickly ice melts in steel, glass, and wooden bowls:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Using ice cubes of identical mass, shape, and starting temperature in all three bowls" },
            { id: "b", text: "Placing all three bowls in the same room at the same air temperature" },
            { id: "c", text: "Timing each bowl with the same stopwatch criterion until zero solid ice remains" },
            { id: "d", text: "Putting the wooden bowl inside a freezer and the steel bowl in bright sunlight" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Keeping ice mass (a), room conditions (b), and timing rules (c) constant ensures ONLY the bowl material varies; changing surroundings (d) invalidates the comparison.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Exploring Substances: Acidic, Basic, and Neutral",
      description:
        "Ch. 2 — Acids, bases, neutral substances, natural & synthetic indicators (litmus, turmeric, china rose, red cabbage), and neutralization in daily life.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Lemon juice tastes sour, baking soda tastes bitter and feels soapy, and pure water is neither! Chapter 2 classifies substances into <strong>acids, bases, and neutral substances</strong> safely using chemical <strong>indicators</strong> rather than tasting unknown chemicals.</p>

        <h2>2. Natural & Lab Indicators Colour Chart</h2>
        <table>
          <thead>
            <tr>
              <th>Indicator</th>
              <th>Original Colour</th>
              <th>In Acidic Solution</th>
              <th>In Basic Solution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Blue Litmus</strong></td>
              <td>Blue</td>
              <td>Turns <strong>Red</strong></td>
              <td>No change (stays Blue)</td>
            </tr>
            <tr>
              <td><strong>Red Litmus</strong></td>
              <td>Red</td>
              <td>No change (stays Red)</td>
              <td>Turns <strong>Blue</strong></td>
            </tr>
            <tr>
              <td><strong>Turmeric (Haldi)</strong></td>
              <td>Yellow</td>
              <td>Stays Yellow</td>
              <td>Turns <strong>Reddish-Brown</strong></td>
            </tr>
            <tr>
              <td><strong>China Rose (Gudhal)</strong></td>
              <td>Light Pink</td>
              <td>Turns <strong>Dark Pink / Magenta</strong></td>
              <td>Turns <strong>Green</strong></td>
            </tr>
            <tr>
              <td><strong>Phenolphthalein</strong></td>
              <td>Colourless</td>
              <td>Remains Colourless</td>
              <td>Turns <strong>Pink</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Neutralization Reaction</span>
          <p><span class="note-formula">Acid + Base &rarr; Salt + Water + Heat (Exothermic)</span></p>
          <p>Example: <span class="note-formula">HCl + NaOH &rarr; NaCl + H<sub>2</sub>O + Heat</span>. Notice the test tube warms up during neutralization!</p>
        </div>

        <h2>3. Common Acids & Bases Around Us</h2>
        <ul>
          <li><strong>Acids:</strong> Citric acid (lemon/orange), Acetic acid (vinegar), Lactic acid (curd), Tartaric acid (tamarind), Formic acid (ant sting).</li>
          <li><strong>Bases:</strong> Calcium hydroxide (lime water), Sodium hydroxide (soap), Magnesium hydroxide (milk of magnesia), Ammonium hydroxide (window cleaner).</li>
        </ul>

        <h2>4. Solved Examples & Applications</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Curry Stain Puzzle</span>
          <p><strong>Problem:</strong> Why does a yellow turmeric curry stain on a white shirt turn reddish-brown when washed with soap, then turn yellow again when rubbed with lemon juice?</p>
          <p><strong>Solution:</strong> Turmeric is a natural indicator. Soap is <strong>basic</strong>, turning turmeric reddish-brown. Lemon juice contains citric <strong>acid</strong>, which neutralizes the soap and restores turmeric's original yellow colour.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Neutralization in Daily Life</span>
          <p><strong>Problem:</strong> Explain three practical uses of neutralization: (a) indigestion, (b) ant sting, (c) acidic soil.</p>
          <p><strong>Solution:</strong> (a) Excess stomach HCl is neutralized by basic <strong>milk of magnesia</strong> (<span class="note-formula">Mg(OH)<sub>2</sub></span>). (b) Painful formic acid from an ant bite is neutralized by moist <strong>baking soda</strong> or calamine (<span class="note-formula">ZnCO<sub>3</sub></span>). (c) Overly acidic farm soil is treated with <strong>quicklime (CaO)</strong> or slaked lime.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Identifying Three Unlabelled Bottles</span>
          <p><strong>Problem:</strong> Using ONLY red litmus paper, how can you distinguish Acid, Base, and Distilled Water?</p>
          <p><strong>Solution:</strong> Dip red litmus into each: the one turning it <strong>blue</strong> is the <strong>Base</strong>. Now dip that newly blue strip into the remaining two: the one turning it back to <strong>red</strong> is the <strong>Acid</strong>; the unchanged one is <strong>Neutral water</strong>.</p>
        </div>

        <h2>5. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Mnemonic: <strong>ABR</strong> (<strong>A</strong>cid turns <strong>B</strong>lue litmus <strong>R</strong>ed) and <strong>BRB</strong> (<strong>B</strong>ase turns <strong>R</strong>ed litmus <strong>B</strong>lue).</li>
            <li>Never taste laboratory chemicals to test acidity!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Acids, Bases & Indicators — Rapid Lab Reference",
          description: "Quick colour table for Litmus, Turmeric, China Rose, and Phenolphthalein plus daily neutralizers.",
          htmlContent: `
            <h2>Indicator Colour Quick Sheet</h2>
            <ul>
              <li><strong>Litmus:</strong> Acid &rarr; Red; Base &rarr; Blue; Neutral &rarr; No change.</li>
              <li><strong>China Rose:</strong> Acid &rarr; Dark Pink; Base &rarr; Green.</li>
              <li><strong>Turmeric:</strong> Base &rarr; Reddish-brown.</li>
              <li><strong>Neutralization:</strong> Always releases heat (exothermic).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What colour change does China rose (gudhal) indicator show when added to a basic soap solution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dark pink (magenta)" },
            { id: "b", text: "Green" },
            { id: "c", text: "Colourless" },
            { id: "d", text: "Bright blue" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "China rose indicator turns dark pink/magenta in acidic solutions and green in basic solutions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which substance is commonly applied to neutralize the formic acid injected by an ant sting?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Vinegar" },
            { id: "b", text: "Moist baking soda or calamine solution" },
            { id: "c", text: "Lemon juice" },
            { id: "d", text: "Hydrochloric acid" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ant stings inject formic acid; mild bases like baking soda (sodium hydrogencarbonate) or calamine neutralize the acid.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "During a neutralization reaction between an acid and a base, heat is absorbed and the container becomes icy cold.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Neutralization is an exothermic reaction that evolves heat, making the reaction mixture warmer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct acid–source pairs:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Citric acid — Lemons and oranges" },
            { id: "b", text: "Lactic acid — Curd" },
            { id: "c", text: "Acetic acid — Vinegar" },
            { id: "d", text: "Sodium hydroxide — Tamarind" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Citric (a), lactic (b), and acetic (c) acids match correctly. Tamarind contains tartaric acid; sodium hydroxide is a strong synthetic base (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which organic acid occurs naturally in tamarind (imli), and what colour does phenolphthalein indicator turn in a basic solution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Formic acid; phenolphthalein turns bright green" },
            { id: "b", text: "Lactic acid; phenolphthalein stays colourless" },
            { id: "c", text: "Tartaric acid; phenolphthalein turns pink" },
            { id: "d", text: "Acetic acid; phenolphthalein turns blue" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Tamarind contains tartaric acid (vinegar has acetic acid, curd has lactic acid, ant sting has formic acid). Synthetic indicator phenolphthalein is colourless in acid/neutral and turns pink in bases.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "You have three unlabelled test tubes containing Hydrochloric acid, Sodium hydroxide, and Distilled water, and ONLY one strip of red litmus paper. Dipping the red strip in Tube X turns it blue. Dipping that now-blue strip into Tube Y leaves it blue, and dipping it into Tube Z turns it back to red. Identify X, Y, and Z.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "X = Hydrochloric acid, Y = Sodium hydroxide, Z = Distilled water" },
            { id: "b", text: "X = Sodium hydroxide, Y = Distilled water, Z = Hydrochloric acid" },
            { id: "c", text: "X = Distilled water, Y = Hydrochloric acid, Z = Sodium hydroxide" },
            { id: "d", text: "X = Sodium hydroxide, Y = Hydrochloric acid, Z = Distilled water" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Step 1: Only a base turns red litmus blue, so X = Sodium hydroxide. Step 2: Dipping the blue strip into neutral distilled water keeps it blue (Y = Distilled water). Step 3: Dipping it into an acid turns blue litmus red (Z = Hydrochloric acid).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): A yellow turmeric curry stain on a white shirt turns reddish-brown when washed with soap, and turns yellow again when rubbed with lemon juice. Reason (R): Soap is basic (turning turmeric reddish-brown), whereas citric acid in lemon juice neutralizes the soap and restores turmeric's original yellow colour.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Turmeric (haldi) is a natural indicator that stays yellow in acidic or neutral media and turns reddish-brown in basic soap solutions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Farmers treat overly acidic agricultural soil with quicklime (calcium oxide) or slaked lime (calcium hydroxide) to neutralize excess acidity.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Quicklime and slaked lime are basic compounds that neutralize excess soil acids so crops grow properly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements about indicators and neutralization in chemistry and daily life:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Neutralization produces a salt and water while releasing heat (Acid + Base → Salt + Water + Heat)" },
            { id: "b", text: "Milk of magnesia (magnesium hydroxide) acts as an antacid to neutralize excess stomach hydrochloric acid" },
            { id: "c", text: "China rose (gudhal) indicator turns dark pink/magenta in acidic lemon juice" },
            { id: "d", text: "Unknown laboratory chemicals should always be tasted with the tongue before using litmus paper" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Neutralization is exothermic (a), milk of magnesia neutralizes stomach HCl (b), and china rose turns magenta in acids (c). Never taste unknown chemicals (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Electricity: Circuits and their Components",
      description:
        "Ch. 3 — Electric cell, battery, LED vs incandescent bulb, switch, circuit diagrams using standard symbols, conductors, insulators, and electrical safety.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>From pocket torches to household lighting, electricity flows only along a complete, unbroken loop called a <strong>closed electric circuit</strong>. Chapter 3 introduces standard circuit symbols, how cells combine into batteries, why LEDs care about polarity, and how to test conductors safely.</p>

        <h2>2. Standard Circuit Component Symbols</h2>
        <table>
          <thead>
            <tr>
              <th>Component</th>
              <th>Diagram Symbol Description</th>
              <th>Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Electric Cell</strong></td>
              <td>Long thin line (+ terminal) parallel to short thick line (- terminal)</td>
              <td>Chemical energy source (~1.5 V)</td>
            </tr>
            <tr>
              <td><strong>Battery</strong></td>
              <td>Two or more cells joined <span class="note-formula">(+ of one to - of next)</span> in series</td>
              <td>Higher voltage supply (e.g., 2 &times; 1.5 V = 3 V)</td>
            </tr>
            <tr>
              <td><strong>Open / Closed Switch</strong></td>
              <td>Gap in lever (Open = OFF) vs bridged gap (Closed = ON)</td>
              <td>Safely breaks or completes the loop</td>
            </tr>
            <tr>
              <td><strong>Incandescent Bulb</strong></td>
              <td>Circle with filament loop inside; glows either polarity</td>
              <td>Thin tungsten filament heats up to emit light</td>
            </tr>
            <tr>
              <td><strong>LED (Light Emitting Diode)</strong></td>
              <td>Triangle pointing to bar with two outward arrows</td>
              <td>Energy-efficient; longer leg (+) MUST connect to cell (+)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Direction Matters for an LED</span>
          <p>Unlike a filament bulb, an <strong>LED</strong> lets current flow in <strong>only one direction</strong>. Connect its longer lead (anode) to the positive (+) terminal of the battery and its shorter lead (cathode) to the negative (-) terminal—otherwise it will not glow!</p>
        </div>

        <h2>3. Conductors vs Insulators</h2>
        <ul>
          <li><strong>Conductors:</strong> Copper, aluminium, silver, iron, graphite (pencil lead), tap/salt water—allow current to pass easily.</li>
          <li><strong>Insulators:</strong> Plastic, rubber, dry wood, glass, air—block electric current; used to coat wires and tool handles for safety.</li>
        </ul>

        <h2>4. Solved Circuit Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Torch Battery Polarity Check</span>
          <p><strong>Problem:</strong> A two-cell torch fails to light even with fresh cells. When opened, both positive (+) brass caps face each other. Why doesn't the bulb glow?</p>
          <p><strong>Solution:</strong> Cells in series must connect <strong>(+) to (-)</strong>. Connecting (+) to (+) opposes the voltages (<span class="note-formula">1.5 V - 1.5 V = 0 V</span>), giving zero net current.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Testing Fused Bulb vs Loose Wire</span>
          <p><strong>Problem:</strong> In a closed circuit with a fresh cell, a bulb doesn't glow. List two distinct causes.</p>
          <p><strong>Solution:</strong> (1) The bulb's tungsten filament is broken (<strong>fused bulb</strong>), breaking the internal path. (2) A wire insulation layer wasn't stripped at the terminal, acting as an insulator.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Comparing LED & Filament Bulb Efficiency</span>
          <p><strong>Problem:</strong> Why are LEDs preferred over traditional filament bulbs in modern homes and torches?</p>
          <p><strong>Solution:</strong> Filament bulbs waste most electrical energy as <strong>heat</strong>, whereas LEDs emit bright light using a fraction of the power and last far longer.</p>
        </div>

        <h2>5. Common Mistakes & Safety Alert</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Critical Safety Rule</span>
          <ul>
            <li><strong>NEVER</strong> experiment with wall mains sockets (230 V AC)! Always use dry cells/batteries (1.5 V–6 V) for classroom circuits.</li>
            <li>Remember: <strong>Open</strong> switch = circuit broken (OFF); <strong>Closed</strong> switch = path complete (ON).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In a standard electric cell symbol, what do the long thin line and short thick line represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Long thin = negative (-); short thick = positive (+)" },
            { id: "b", text: "Long thin = positive (+); short thick = negative (-)" },
            { id: "c", text: "Both represent switches" },
            { id: "d", text: "Long thin = insulator; short thick = conductor" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "By international convention, the longer thinner line marks the positive (+) terminal and the shorter thicker line marks the negative (-) terminal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why does an LED fail to glow even in a closed circuit with a working cell if its legs are reversed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "LEDs only conduct current in one direction (longer leg to + terminal)" },
            { id: "b", text: "LEDs require mains AC electricity" },
            { id: "c", text: "LEDs have tungsten filaments that melt" },
            { id: "d", text: "LEDs act as insulators permanently" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An LED is a diode that permits current only when its longer positive lead connects to (+) and shorter negative lead connects to (-).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A 'closed switch' means the electric circuit is broken and no current can flow.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. A closed switch bridges the gap, completing the loop so current flows (ON state); an open switch breaks the loop (OFF).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL materials that act as good electrical conductors:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Copper wire" },
            { id: "b", text: "Aluminium foil" },
            { id: "c", text: "Graphite (pencil lead)" },
            { id: "d", text: "Dry rubber glove" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Metals like copper (a), aluminium (b), and non-metal carbon in graphite form (c) conduct electricity; rubber (d) is an insulator.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a circuit diagram, how should two 1.5 V electric cells be connected in series to construct a working 3 V battery?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Short thick (-) terminal of cell 1 connected to long thin (+) terminal of cell 2" },
            { id: "b", text: "Long thin (+) terminal of cell 1 pressed directly against long thin (+) terminal of cell 2" },
            { id: "c", text: "Short thick (-) terminal of cell 1 joined directly to short thick (-) terminal of cell 2" },
            { id: "d", text: "Wrapped completely inside thick rubber tape without touching metal terminals" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Series battery connections join the positive (+) terminal of one cell to the negative (-) terminal of the next so their voltages add up (1.5 V + 1.5 V = 3 V).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A student loads two fresh 1.5 V dry cells into a pocket torch, accidentally placing both brass positive (+) caps facing against each other (+ touching +). What net voltage reaches the torch bulb?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3.0 V — the bulb shines extra brightly" },
            { id: "b", text: "1.5 V — the bulb glows dimly" },
            { id: "c", text: "4.5 V — the bulb filament fuses immediately" },
            { id: "d", text: "0 V — the opposing voltages cancel out and the bulb stays dark" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Facing (+) against (+) puts the two 1.5 V cells in opposition: 1.5 V - 1.5 V = 0 V net voltage, so no current flows around the circuit.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A student completes a simple loop with a fresh 3 V battery, wires, a closed switch, and a traditional incandescent bulb, yet the bulb does not glow. Which pair of checks accurately diagnoses why?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Check if the battery colour is blue and whether the room lights are switched off" },
            { id: "b", text: "Check if the bulb's tungsten filament is broken (fused) or if plastic insulation was left unstripped at a wire connection" },
            { id: "c", text: "Reverse the two wires on the incandescent bulb because filament bulbs are polarized" },
            { id: "d", text: "Replace copper wires with glass rods to boost electron flow" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A broken (fused) filament interrupts the internal metal path inside the bulb, and unstripped plastic insulation blocks electrical contact at terminals. Filament bulbs glow with either polarity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "LED bulbs are more energy-efficient than traditional incandescent bulbs because filament bulbs waste a large share of electrical energy as heat, whereas LEDs convert much more energy directly into light.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Incandescent bulbs heat a thin tungsten filament white-hot (wasting energy as heat), whereas LEDs emit bright light at far lower wattage and last significantly longer.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid electrical safety practices and circuit facts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Always use 1.5 V–6 V dry cells for classroom experiments—never 230 V wall mains sockets" },
            { id: "b", text: "Plastic and rubber sleeves around copper wires act as protective insulators" },
            { id: "c", text: "Tap water and salt water conduct electricity, making wet-hand switch handling dangerous" },
            { id: "d", text: "Dry glass and air are strong electrical conductors used inside household cables" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Using low-voltage dry cells (a), insulating wire coatings (b), and avoiding wet hands near switches (c) are vital safety rules. Glass and dry air are insulators (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The World of Metals and Non-metals",
      description:
        "Ch. 4 — Physical properties (lustre, malleability, ductility, sonority, conductivity), chemical reactions with oxygen/water, oxides, and rusting prevention.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Why are temple bells made of bronze, electrical wires drawn from copper, and pencil leads made of brittle graphite? Chapter 4 contrasts the physical and chemical personalities of <strong>metals</strong> and <strong>non-metals</strong>, along with notable exceptions.</p>

        <h2>2. Metals vs Non-Metals Comparison Table</h2>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Metals (e.g., Iron, Copper, Gold)</th>
              <th>Non-Metals (e.g., Sulphur, Carbon, Oxygen)</th>
              <th>Famous Exceptions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Appearance (Lustre)</strong></td>
              <td>Shiny metallic lustre</td>
              <td>Dull appearance</td>
              <td><strong>Iodine</strong> is a lustrous non-metal</td>
            </tr>
            <tr>
              <td><strong>State at Room Temp</strong></td>
              <td>Hard solids</td>
              <td>Solids, liquids (Br), or gases</td>
              <td><strong>Mercury</strong> is liquid metal; <strong>Na/K</strong> are soft</td>
            </tr>
            <tr>
              <td><strong>Malleability</strong></td>
              <td>Beaten into thin sheets (Al foil)</td>
              <td>Brittle—shatter when hammered</td>
              <td>—</td>
            </tr>
            <tr>
              <td><strong>Ductility</strong></td>
              <td>Drawn into thin wires (Cu)</td>
              <td>Non-ductile</td>
              <td>—</td>
            </tr>
            <tr>
              <td><strong>Sonority</strong></td>
              <td>Ring loudly when struck</td>
              <td>Non-sonorous (dull thud)</td>
              <td>—</td>
            </tr>
            <tr>
              <td><strong>Conductivity</strong></td>
              <td>Good heat &amp; electricity conductors</td>
              <td>Poor conductors (insulators)</td>
              <td><strong>Graphite</strong> (carbon) conducts electricity</td>
            </tr>
            <tr>
              <td><strong>Nature of Oxides</strong></td>
              <td><strong>Basic</strong> (turns red litmus blue)</td>
              <td><strong>Acidic</strong> (turns blue litmus red)</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Rusting of Iron (Corrosion)</span>
          <p>Iron rusts ONLY when BOTH <strong>oxygen (air)</strong> and <strong>water (moisture)</strong> are present:<br/><span class="note-formula">Iron (Fe) + Oxygen (O<sub>2</sub>) + Water (H<sub>2</sub>O) &rarr; Rust (Hydrated Iron Oxide, Fe<sub>2</sub>O<sub>3</sub>&middot;xH<sub>2</sub>O)</span></p>
        </div>

        <h2>3. Solved Examples & Applications</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Burning Magnesium Ribbon</span>
          <p><strong>Problem:</strong> Magnesium ribbon burns with a dazzling white flame forming white ash. Dissolving this ash in water turns red litmus blue. Explain.</p>
          <p><strong>Solution:</strong> <span class="note-formula">2Mg + O<sub>2</sub> &rarr; 2MgO</span>. Dissolving MgO in water forms magnesium hydroxide <span class="note-formula">Mg(OH)<sub>2</sub></span>, which is a <strong>base</strong>—proving metal oxides are basic.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Why Sodium Is Stored in Kerosene</span>
          <p><strong>Problem:</strong> Why is sodium metal stored immersed in kerosene instead of water or open air?</p>
          <p><strong>Solution:</strong> Sodium is extremely reactive—it reacts vigorously with oxygen and water, generating enough heat to catch fire. Kerosene blocks contact with both air and moisture.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Preventing Iron Corrosion</span>
          <p><strong>Problem:</strong> Explain why galvanization protects iron buckets even better than ordinary paint.</p>
          <p><strong>Solution:</strong> <strong>Galvanization</strong> coats iron with a layer of <strong>zinc</strong>. Even if scratched slightly, zinc acts sacrificially and shields iron from air and moisture.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Know the difference between <strong>Malleability</strong> (hammered into <em>sheets</em>) and <strong>Ductility</strong> (stretched into <em>wires</em>).</li>
            <li>Keep the exceptions handy: <strong>Mercury</strong> (liquid metal), <strong>Bromine</strong> (liquid non-metal), <strong>Graphite</strong> (conducting non-metal), <strong>Diamond</strong> (hardest natural substance, non-metal).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which property allows aluminium to be hammered into thin foils for wrapping food?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sonority" },
            { id: "b", text: "Malleability" },
            { id: "c", text: "Ductility" },
            { id: "d", text: "Brittleness" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Malleability is the property of metals by which they can be beaten into thin sheets without breaking.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When sulphur dioxide (a non-metal oxide) dissolves in water, it forms sulphurous acid. Which litmus test confirms this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Red litmus turns blue" },
            { id: "b", text: "Blue litmus turns red" },
            { id: "c", text: "Both litmus strips turn green" },
            { id: "d", text: "Litmus paper dissolves" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Non-metal oxides are acidic in nature and turn blue litmus paper red.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Mercury is the only metal that exists in liquid state at room temperature.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Mercury (used in traditional thermometers) is a liquid metal at room temperature.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid exceptions to general rules of metals and non-metals:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Graphite (non-metal) conducts electricity well" },
            { id: "b", text: "Sodium and potassium are soft enough to be cut with a knife" },
            { id: "c", text: "Iodine (non-metal) has a shiny lustrous surface" },
            { id: "d", text: "Coal is highly ductile and drawn into electrical cables" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are genuine textbook exceptions. Coal is brittle, not ductile (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which physical property explains why temple bells and wind chimes are cast from bronze rather than made from blocks of sulphur or coal?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Brittleness" },
            { id: "b", text: "Malleability" },
            { id: "c", text: "Sonority (producing a ringing sound when struck)" },
            { id: "d", text: "Low density" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Metals are sonorous—they vibrate cleanly to produce a sustained ringing sound when struck, whereas non-metals like coal or sulphur give a dull thud and shatter.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A student burns a clean magnesium ribbon in air to obtain white ash (2Mg + O₂ → 2MgO), dissolves the ash in warm water, and tests it with red and blue litmus paper. What happens and why?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Blue litmus turns red because magnesium oxide forms a strong acid" },
            { id: "b", text: "Red litmus turns blue because magnesium oxide dissolves to form basic magnesium hydroxide Mg(OH)₂" },
            { id: "c", text: "Neither litmus strip changes colour because metal oxides are always neutral" },
            { id: "d", text: "Both litmus strips catch fire instantly" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Metal oxides are basic in nature. Dissolving MgO in water forms magnesium hydroxide Mg(OH)₂, a base that turns red litmus paper blue.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Why is sodium metal kept submerged in a bottle of kerosene oil in chemistry laboratories instead of open air or water?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sodium reacts vigorously with both atmospheric oxygen and water—generating enough heat to catch fire—and kerosene blocks contact with air and moisture" },
            { id: "b", text: "Sodium evaporates into a gas unless refrigerated in kerosene" },
            { id: "c", text: "Kerosene turns soft sodium into shiny diamond crystals" },
            { id: "d", text: "Sodium is completely unreactive and would rust slowly in kerosene" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sodium is an extremely reactive soft metal that ignites upon reacting with water or moist air; inert kerosene forms a protective barrier around it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Pure iron objects rust rapidly when placed in a sealed jar containing dry oxygen gas with zero moisture or water vapour.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Rusting of iron (Fe₂O₃·xH₂O) requires BOTH oxygen (from air) AND water/moisture simultaneously.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate facts about metals, non-metals, and corrosion protection:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ductility allows copper to be stretched into long thin electrical wires" },
            { id: "b", text: "Galvanization coats iron with zinc, protecting iron from rusting even near small scratches" },
            { id: "c", text: "Diamond (a form of carbon) is a non-metal yet the hardest natural substance known" },
            { id: "d", text: "Non-metal oxides typically dissolve in water to form basic solutions turning red litmus blue" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Ductility (a), zinc galvanization (b), and diamond's extreme hardness (c) are accurate. Non-metal oxides are acidic (turning blue litmus red), not basic (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Changes Around Us: Physical and Chemical",
      description:
        "Ch. 5 — Reversible vs irreversible changes, physical vs chemical changes, signs of chemical reaction, combustion, rusting, and crystallization.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Ice melts into water, wood burns into ash, milk turns to curd, and copper sulphate forms blue crystals. How do scientists tell whether a change merely rearranges appearance or creates an entirely brand-new substance? Chapter 5 distinguishes <strong>physical changes</strong> from <strong>chemical changes</strong>.</p>

        <h2>2. Physical vs Chemical Changes Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Physical Change</th>
              <th>Chemical Change</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>New Substance Formed?</strong></td>
              <td><strong>No</strong> — chemical identity stays identical</td>
              <td><strong>Yes</strong> — one or more new substances with new properties form</td>
            </tr>
            <tr>
              <td><strong>Reversibility</strong></td>
              <td>Usually reversible (e.g., melting/freezing)</td>
              <td>Usually irreversible (e.g., burning paper, curdling milk)</td>
            </tr>
            <tr>
              <td><strong>Typical Clues</strong></td>
              <td>Change in shape, size, or state of matter</td>
              <td>Heat/light emitted, gas bubbles, colour change, precipitate, smell</td>
            </tr>
            <tr>
              <td><strong>Examples</strong></td>
              <td>Dissolving salt, tearing paper, crystallization, stretching rubber</td>
              <td>Rusting, baking soda + vinegar, photosynthesis, digestion, burning</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Classic Vinegar + Baking Soda Reaction</span>
          <p><span class="note-formula">Vinegar (Acetic Acid) + Baking Soda (NaHCO<sub>3</sub>) &rarr; Sodium Acetate + Water + CO<sub>2</sub>&uarr;</span></p>
          <p>Passing the evolved <span class="note-formula">CO<sub>2</sub></span> gas through <strong>lime water</strong> (<span class="note-formula">Ca(OH)<sub>2</sub></span>) turns it <strong>milky</strong> due to insoluble calcium carbonate (<span class="note-formula">CaCO<sub>3</sub></span>)—a textbook chemical test!</p>
        </div>

        <h2>3. Solved Examples & Applications</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Burning a Candle (Both Changes!)</span>
          <p><strong>Problem:</strong> Explain why lighting a wax candle involves BOTH a physical and a chemical change.</p>
          <p><strong>Solution:</strong> Solid wax melting into liquid wax and later solidifying near the rim is a <strong>physical change</strong>. Meanwhile, wax vapour burning in the wick flame to form <span class="note-formula">CO<sub>2</sub></span>, water vapour, heat, and light is a <strong>chemical change</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Iron Nail in Copper Sulphate Solution</span>
          <p><strong>Problem:</strong> What happens when an iron nail sits in blue <span class="note-formula">CuSO<sub>4</sub></span> solution?</p>
          <p><strong>Solution:</strong> A chemical displacement reaction occurs: the blue solution turns <strong>pale green</strong> (iron sulphate <span class="note-formula">FeSO<sub>4</sub></span>), and a brownish deposit of <strong>copper</strong> coats the iron nail.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Crystallization vs Evaporation</span>
          <p><strong>Problem:</strong> Is obtaining pure copper sulphate crystals from a hot saturated solution a physical or chemical change?</p>
          <p><strong>Solution:</strong> It is a <strong>physical change</strong>—the substance remains copper sulphate throughout, simply organizing from dissolved ions into large pure solid crystals.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li><strong>Irreversible &ne; Chemical!</strong> Cutting a wooden log or breaking a glass cup is <em>irreversible</em>, yet still a <strong>physical change</strong> because no new chemical substance is formed!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which gas turns lime water milky when evolved from mixing baking soda with vinegar?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Oxygen" },
            { id: "b", text: "Hydrogen" },
            { id: "c", text: "Carbon dioxide" },
            { id: "d", text: "Nitrogen" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Vinegar + baking soda releases carbon dioxide (CO₂), which reacts with lime water Ca(OH)₂ to form milky white CaCO₃.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Dropping an iron nail into blue copper sulphate solution turns the solution green and coats the nail brown. What type of change is this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Physical change because only colour shifted" },
            { id: "b", text: "Chemical change forming iron sulphate and copper" },
            { id: "c", text: "Melting process" },
            { id: "d", text: "Sublimation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "New substances—iron sulphate (green solution) and copper (brown coating)—are produced, making it a chemical change.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Chopping vegetables into small pieces is a chemical change because the pieces cannot be glued back into a whole vegetable.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Cutting changes only shape and size without forming any new chemical substance, so it is a physical change.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL examples of chemical changes:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rusting of an iron gate in humid air" },
            { id: "b", text: "Digestion of food inside the human body" },
            { id: "c", text: "Burning magnesium ribbon in air" },
            { id: "d", text: "Dissolving sugar crystals in warm water" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Rusting (a), digestion (b), and burning (c) create new substances. Dissolving sugar (d) is physical because sugar can be recovered unchanged.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is preparing pure blue copper sulphate crystals by cooling a hot saturated solution classified as a physical change?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It emits loud explosions and smoke" },
            { id: "b", text: "No new chemical substance forms; dissolved copper sulphate simply organizes into pure solid crystals of the same compound" },
            { id: "c", text: "Copper turns permanently into metallic iron" },
            { id: "d", text: "Crystallization always produces carbon dioxide bubbles" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In crystallization, only the physical arrangement and purity change—the chemical formula CuSO₄·5H₂O remains identical before dissolving and after crystal formation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When vinegar (acetic acid) reacts with baking soda (NaHCO₃), the evolved CO₂ gas is bubbled through clear lime water Ca(OH)₂, turning it milky. Which insoluble white precipitate causes this milkiness?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sodium chloride (NaCl)" },
            { id: "b", text: "Copper sulphate (CuSO₄)" },
            { id: "c", text: "Calcium carbonate (CaCO₃)" },
            { id: "d", text: "Magnesium hydroxide Mg(OH)₂" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Carbon dioxide reacts with calcium hydroxide (lime water) via CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O, producing insoluble white calcium carbonate particles that make the liquid look milky.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): Burning a wax candle displays both a physical change and a chemical change simultaneously. Reason (R): Solid wax melting into liquid near the rim is a physical change of state, while wax vapour burning at the wick forms new substances (CO₂, water vapour, heat, and light) in a chemical change.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Melting wax re-solidifies unchanged as wax (physical), whereas combustion inside the wick flame converts hydrocarbon vapour into new gases and energy (chemical).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Every irreversible change—such as shattering a glass tumbler or sawing a log of wood—is automatically a chemical change.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Reversibility is only a helpful clue, not the defining test. Shattered glass and cut wood remain chemically identical (glass and wood), so they are irreversible physical changes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL observable clues that commonly indicate a chemical change has taken place:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Evolution of gas bubbles (effervescence)" },
            { id: "b", text: "A lasting colour change or formation of a solid precipitate" },
            { id: "c", text: "Absorption or release of heat, light, sound, or a new smell" },
            { id: "d", text: "Stretching an elastic rubber band slightly and letting it relax" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Gas bubbles (a), new colour/precipitate (b), and heat/light/odour shifts (c) are hallmarks of chemical reactions; stretching rubber (d) is a reversible physical change.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Adolescence: A Stage of Growth and Change",
      description:
        "Ch. 6 — Puberty and adolescent changes (10–19 years), endocrine hormones, secondary sexual characteristics, nutrition, menstrual hygiene, and emotional well-being.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p><strong>Adolescence</strong> (roughly ages 10 to 19) is the natural bridge between childhood and adulthood when rapid physical, hormonal, and emotional maturation—called <strong>puberty</strong>—prepares the human body for adulthood.</p>

        <h2>2. Key Physical & Hormonal Changes</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect of Growth</th>
              <th>Changes Observed</th>
              <th>Biological Reason</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Height & Frame</strong></td>
              <td>Sudden growth spurt in long bones; broader shoulders (boys) / wider pelvic region (girls)</td>
              <td>Growth hormone + sex hormones</td>
            </tr>
            <tr>
              <td><strong>Voice Change</strong></td>
              <td>Voice box (<strong>larynx</strong>) enlarges; visible <strong>Adam's apple</strong> and deeper voice in boys</td>
              <td>Testosterone enlarges vocal cords</td>
            </tr>
            <tr>
              <td><strong>Skin & Sweat Glands</strong></td>
              <td>Increased oil/sweat secretion causing occasional acne/pimples</td>
              <td>Active sebaceous and sweat glands</td>
            </tr>
            <tr>
              <td><strong>Hormonal Control</strong></td>
              <td>Testes release <strong>testosterone</strong>; ovaries release <strong>estrogen</strong>; pituitary coordinates endocrine system</td>
              <td>Endocrine glands secrete hormones directly into blood</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Healthy Adolescent Lifestyle</span>
          <ul>
            <li><strong>Balanced Diet:</strong> Iron-rich foods (spinach, jaggery, pulses) for blood formation, protein for muscle/bone growth, calcium &amp; vitamin D for strong bones, avoiding ultra-processed junk food.</li>
            <li><strong>Personal &amp; Menstrual Hygiene:</strong> Daily bathing, clean cotton clothes, sanitary hygiene during menstruation (a natural ~28-day biological cycle).</li>
            <li><strong>Say NO to Harmful Substances:</strong> Avoid tobacco, alcohol, and addictive drugs; build healthy hobbies, sports, and open communication with parents/teachers.</li>
          </ul>
        </div>

        <h2>3. Solved Conceptual Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Growth Spurt & Nutrition</span>
          <p><strong>Question:</strong> Why do adolescents need more iron and protein in their diet than younger children?</p>
          <p><strong>Answer:</strong> Rapid increases in height, muscle mass, and blood volume demand extra <strong>protein</strong> for tissue building and <strong>iron</strong> (especially in girls during menstruation) to form haemoglobin and prevent anaemia.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Voice Cracking in Boys</span>
          <p><strong>Question:</strong> Why does an adolescent boy's voice sometimes squeak or crack temporarily before settling deeper?</p>
          <p><strong>Answer:</strong> As the larynx (voice box) grows rapidly, the vocal cords thicken and lengthen; briefly, the muscles adjust to controlling the larger box, after which the voice stabilizes.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Role of Pituitary Gland</span>
          <p><strong>Question:</strong> Why is the pituitary gland called the "master endocrine gland" during adolescence?</p>
          <p><strong>Answer:</strong> Located at the base of the brain, it secretes chemical signals that instruct the testes and ovaries to begin releasing testosterone and estrogen, initiating puberty.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip & Myth Buster</span>
          <ul>
            <li>Menstruation is a normal, healthy physiological cycle—never a taboo or illness.</li>
            <li>Endocrine glands are <strong>ductless glands</strong>—they pour hormones directly into the bloodstream!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which protruding cartilage structure at the front of the throat enlarges in boys during puberty, deepening their voice?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thyroid gland" },
            { id: "b", text: "Larynx (Adam's apple)" },
            { id: "c", text: "Oesophagus" },
            { id: "d", text: "Trachea ring" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "At puberty, the voice box (larynx) grows larger in boys and becomes visible as the Adam's apple.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which gland acts as the 'master gland' by secreting hormones that stimulate testes and ovaries during puberty?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sweat gland" },
            { id: "b", text: "Pituitary gland" },
            { id: "c", text: "Salivary gland" },
            { id: "d", text: "Sebaceous gland" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The pituitary gland signals testes and ovaries to produce sex hormones (testosterone and estrogen).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Endocrine glands release their hormones directly into the bloodstream without needing ducts.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Endocrine glands are ductless and transport hormones via blood to target organs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL healthy practices essential during adolescence:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Eating iron-, calcium-, and protein-rich balanced meals" },
            { id: "b", text: "Maintaining daily personal hygiene due to active sweat glands" },
            { id: "c", text: "Engaging in regular physical exercise and outdoor play" },
            { id: "d", text: "Skipping meals and relying only on packaged chips and sodas" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Balanced nutrition (a), cleanliness (b), and physical exercise (c) support adolescent growth; junk-only diets (d) cause deficiencies.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which primary sex hormones are secreted by the testes in boys and the ovaries in girls during puberty?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Insulin by testes; adrenaline by ovaries" },
            { id: "b", text: "Testosterone by testes; estrogen by ovaries" },
            { id: "c", text: "Amylase by testes; pepsin by ovaries" },
            { id: "d", text: "Thyroxine by testes; bile by ovaries" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Stimulated by the pituitary gland, testes release testosterone (driving male secondary traits like deeper voice and facial hair) while ovaries release estrogen (driving female adolescent development).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why does an adolescent boy's voice sometimes crack or squeak temporarily before settling into a noticeably deeper adult tone?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Drinking cold water freezes the Adam's apple permanently" },
            { id: "b", text: "The oesophagus narrows temporarily during winter" },
            { id: "c", text: "The rapidly enlarging larynx (voice box) lengthens and thickens the vocal cords, and neck muscles take time to adjust control" },
            { id: "d", text: "Sweat glands inside the nose block sound waves" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Testosterone causes the cartilage of the voice box (larynx) to grow quickly. As muscles adapt to the larger vocal cords, brief voice cracking fades naturally into a steadier deep voice.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A 13-year-old adolescent experiences persistent tiredness, dizziness, and pale nail beds during a rapid growth spurt and monthly menstrual cycle. Which deficiency is most likely, and what dietary step helps?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Iron deficiency (anaemia) reducing blood haemoglobin; countered by eating iron-rich foods like spinach, jaggery, and pulses" },
            { id: "b", text: "Excess protein from eating too many lentils" },
            { id: "c", text: "Vitamin D overdose caused by morning sunlight" },
            { id: "d", text: "Lack of carbonated sodas and deep-fried chips" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Adolescent blood volume growth and menstrual blood loss raise iron requirements substantially to synthesize haemoglobin and prevent nutritional anaemia.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Increased activity of sweat and sebaceous (oil) glands during puberty often leads to pimples and acne, making daily skin hygiene essential.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Hormonal changes stimulate sebaceous and sweat glands; gentle daily washing and clean clothes help keep pores clear.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL scientifically accurate statements about adolescence (ages 10–19):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Menstruation is a healthy, natural ~28-day reproductive cycle rather than a disease or taboo" },
            { id: "b", text: "Calcium, vitamin D, and protein are vital during growth spurts to strengthen bones and muscles" },
            { id: "c", text: "Refusing tobacco, alcohol, and addictive drugs protects developing brains and long-term health" },
            { id: "d", text: "All physical height growth ends permanently at age 9 before puberty starts" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Healthy menstrual awareness (a), bone/muscle nutrients (b), and avoiding addictive substances (c) are core NCERT concepts; puberty triggers major height growth spurts between ages 10 and 18 (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Heat Transfer in Nature",
      description:
        "Ch. 7 — Conduction, convection, and radiation; conductors vs insulators; sea breeze and land breeze; thermos flask insulation and climate clothing.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Heat always flows naturally from a <strong>hotter object to a colder object</strong> until thermal equilibrium is reached. Chapter 7 explores the three distinct mechanisms by which thermal energy travels across solids, fluids, and empty space.</p>

        <h2>2. Three Modes of Heat Transfer</h2>
        <table>
          <thead>
            <tr>
              <th>Mode</th>
              <th>Primary Medium</th>
              <th>How Energy Moves</th>
              <th>Everyday Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Conduction</strong></td>
              <td>Solids (metals best)</td>
              <td>Particle-to-particle collision without bulk movement</td>
              <td>Metal frying pan heating up; spoon warming in hot tea</td>
            </tr>
            <tr>
              <td><strong>Convection</strong></td>
              <td>Liquids &amp; Gases</td>
              <td>Warm fluid expands, rises; cool denser fluid sinks creating circulation</td>
              <td>Boiling water currents; <strong>Sea breeze &amp; Land breeze</strong></td>
            </tr>
            <tr>
              <td><strong>Radiation</strong></td>
              <td>No medium needed (vacuum OK)</td>
              <td>Electromagnetic infrared waves</td>
              <td>Sun's warmth reaching Earth; warmth felt beside a campfire</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Coastal Convection: Sea Breeze vs Land Breeze</span>
          <ul>
            <li><strong>Sea Breeze (Daytime):</strong> Land heats faster than sea &rarr; warm air over land rises &rarr; cool air rushes <strong>from sea to land</strong>.</li>
            <li><strong>Land Breeze (Nighttime):</strong> Land cools faster than sea &rarr; sea air stays warmer and rises &rarr; cool air blows <strong>from land to sea</strong>.</li>
          </ul>
        </div>

        <h2>3. Solved Examples & Practical Reasoning</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why Two Thin Blankets Beat One Thick Blanket</span>
          <p><strong>Problem:</strong> Why do two thin woollen blankets keep you warmer in winter than one blanket of double thickness?</p>
          <p><strong>Solution:</strong> Air is an excellent <strong>thermal insulator</strong>. Two thin blankets trap an extra layer of still air between them, sharply reducing heat loss by conduction and convection from your body.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Summer White vs Winter Dark Clothes</span>
          <p><strong>Problem:</strong> Why do people prefer white cotton clothes in hot summers and dark woollens in winters?</p>
          <p><strong>Solution:</strong> Light/white surfaces <strong>reflect</strong> most incoming solar radiation, keeping us cool. Dark/black surfaces <strong>absorb</strong> more radiant heat, helping retain warmth in winter.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — How a Thermos Flask Stops All Three Modes</span>
          <p><strong>Problem:</strong> Explain how a vacuum thermos flask keeps tea hot for hours.</p>
          <p><strong>Solution:</strong> (1) The <strong>vacuum</strong> between double glass walls stops conduction and convection. (2) <strong>Silvered inner walls</strong> reflect radiation back inside. (3) A tight plastic/cork stopper prevents convection loss at the mouth.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Heat from the Sun crosses 150 million km of empty space by <strong>Radiation</strong>—never say conduction or convection!</li>
            <li>Remember: <strong>Day = Sea &rarr; Land</strong> (Sea breeze); <strong>Night = Land &rarr; Sea</strong> (Land breeze).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "By which mode of heat transfer does thermal energy from the Sun travel through the vacuum of space to reach Earth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Conduction" },
            { id: "b", text: "Convection" },
            { id: "c", text: "Radiation" },
            { id: "d", text: "Evaporation" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Radiation requires no material medium and is the only heat transfer mode capable of crossing the vacuum of space.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why does a cool sea breeze blow from the sea toward the land during a sunny afternoon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sea water warms up faster than land" },
            { id: "b", text: "Land heats faster than the sea, causing warm land air to rise and cooler sea air to flow inland" },
            { id: "c", text: "Ocean waves push air sideways" },
            { id: "d", text: "Radiation only heats water" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Land has a lower specific heat capacity than water, so it warms faster by day; rising warm air over land creates a convection loop pulling cool air from the sea.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Dark-coloured surfaces absorb more radiant heat than light-coloured or shiny surfaces.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Dark matte surfaces are strong absorbers (and emitters) of radiation, while white/shiny surfaces reflect most radiation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about heat transfer:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Heat flows spontaneously from a hotter body to a colder body" },
            { id: "b", text: "Woollen clothes trap air pockets, which act as thermal insulators" },
            { id: "c", text: "Convection occurs primarily in liquids and gases" },
            { id: "d", text: "Conduction requires particles to travel from one end of a metal rod to the other" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true. In conduction, solid particles vibrate in place and pass energy to neighbours without migrating across the rod (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Along a seashore at night, the land cools much faster than the sea. Which breeze results, and in which direction does the cool air move?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sea breeze, blowing from sea toward land" },
            { id: "b", text: "Land breeze, blowing from cooler land toward the warmer sea as warm air over the sea rises" },
            { id: "c", text: "Mountain breeze, blowing vertically downward into the ocean floor" },
            { id: "d", text: "Zero air movement occurs after sunset" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "At night, seawater retains heat longer than soil. Warm air above the sea rises and cooler denser air from the land rushes seaward to replace it, creating a land breeze.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Inside a double-walled vacuum thermos flask, what specific mode of heat transfer is blocked by the shiny silvered mirror coating on the glass walls?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Conduction through the cork stopper" },
            { id: "b", text: "Convection currents inside the liquid" },
            { id: "c", text: "Thermal radiation (infrared rays reflected back into the liquid)" },
            { id: "d", text: "Evaporation through solid glass" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The vacuum gap already stops conduction and convection. The mirror-like silvered lining reflects infrared heat radiation back inside hot beverages (or outward away from chilled water).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): Using two thin woollen blankets together keeps you warmer in winter than one single woollen blanket of twice the thickness. Reason (R): The extra layer of still air trapped between the two thin blankets acts as an effective thermal insulator, reducing conductive and convective heat loss.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Trapped still air is a poor conductor of heat; layering creates an additional insulating air cushion that slows body heat escape.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Thermal energy naturally flows from a colder body to a hotter body until the hotter body freezes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Heat always flows spontaneously from a hotter object to a colder object until both reach thermal equilibrium at the same temperature.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL practical applications correctly based on heat transfer principles:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wearing white or light-coloured cotton clothes in summer to reflect incoming solar radiation" },
            { id: "b", text: "Fitting cooking pans with wooden or Bakelite handles because they are poor thermal conductors" },
            { id: "c", text: "Placing room heaters near the floor so heated air rises and sets up warm convection currents" },
            { id: "d", text: "Painting solar water-heater collector pipes bright white to maximize radiant heat absorption" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Reflective summer clothing (a), insulating handles (b), and floor-level convection heaters (c) apply physics accurately; solar collectors are painted matte black to absorb maximum radiation (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Measurement of Time and Motion",
      description:
        "Ch. 8 — Simple pendulum & time period, sundials & quartz/atomic clocks, SI units, speed = distance/time, km/h ↔ m/s conversion, and distance–time graphs.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Ancient sundials and hourglasses gave way to pendulum clocks, quartz wristwatches, and atomic clocks. Chapter 8 connects periodic events to measuring <strong>time</strong>, computing <strong>speed</strong>, and reading <strong>distance–time graphs</strong>.</p>

        <h2>2. Key Formulas & Conversions</h2>
        <table>
          <thead>
            <tr>
              <th>Quantity / Formula</th>
              <th>Equation</th>
              <th>SI Unit & Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Pendulum Time Period (T)</strong></td>
              <td><span class="note-formula">T = Total Time / Number of Oscillations</span></td>
              <td>Second (s); depends on <strong>length</strong>, NOT bob mass!</td>
            </tr>
            <tr>
              <td><strong>Speed (v)</strong></td>
              <td><span class="note-formula">Speed = Distance / Time</span></td>
              <td>SI unit: <span class="note-formula">m/s</span> (also <span class="note-formula">km/h</span>)</td>
            </tr>
            <tr>
              <td><strong>Distance & Time Rearrangements</strong></td>
              <td><span class="note-formula">Distance = Speed &times; Time</span>; <span class="note-formula">Time = Distance / Speed</span></td>
              <td>Speedometer measures speed; Odometer measures distance</td>
            </tr>
            <tr>
              <td><strong>Unit Conversion</strong></td>
              <td><span class="note-formula">km/h &times; (5/18) = m/s</span>; <span class="note-formula">m/s &times; (18/5) = km/h</span></td>
              <td>e.g., <span class="note-formula">72 km/h = 72 &times; 5/18 = 20 m/s</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Reading Distance–Time Graphs</span>
          <ul>
            <li><strong>Straight slanted line</strong> passing through origin &rarr; <strong>Uniform (constant) speed</strong> (steeper slope = higher speed).</li>
            <li><strong>Horizontal line</strong> (parallel to time axis) &rarr; Object is <strong>at rest</strong> (speed = 0).</li>
            <li><strong>Curved line</strong> &rarr; <strong>Non-uniform motion</strong> (changing speed).</li>
          </ul>
        </div>

        <h2>3. Step-by-Step Solved Numericals</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 1 — Simple Pendulum Time Period</span>
          <p><strong>Problem:</strong> A simple pendulum takes <span class="note-formula">36 seconds</span> to complete <span class="note-formula">20 oscillations</span>. Find its time period.</p>
          <p><strong>Solution:</strong> <span class="note-formula">T = 36 s / 20 = 1.8 s</span> per oscillation.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Numerical 2 — Speed Conversion & Travel Time</span>
          <p><strong>Problem:</strong> A train travels at <span class="note-formula">90 km/h</span>. Express its speed in <span class="note-formula">m/s</span>, and find how far it travels in <span class="note-formula">40 minutes</span>.</p>
          <p><strong>Solution:</strong></p>
          <ul>
            <li><span class="note-formula">Speed = 90 &times; (5/18) = 25 m/s</span>.</li>
            <li>Time = <span class="note-formula">40 min = 40/60 h = 2/3 h</span> &rarr; Distance = <span class="note-formula">90 &times; (2/3) = 60 km</span>.</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Numerical 3 — Odometer & Average Speed</span>
          <p><strong>Problem:</strong> A bus odometer reads <span class="note-formula">12,450 km</span> at 9:00 a.m. and <span class="note-formula">12,630 km</span> at 12:00 noon. Calculate its average speed.</p>
          <p><strong>Solution:</strong> Distance = <span class="note-formula">12,630 - 12,450 = 180 km</span>. Time = <span class="note-formula">3 hours</span>. Average speed = <span class="note-formula">180 / 3 = 60 km/h</span>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>Never write plural "kms" or "secs"—SI symbols have NO plural 's': write <span class="note-formula">km</span>, <span class="note-formula">s</span>, <span class="note-formula">m/s</span>!</li>
            <li>Match units before dividing: convert minutes to hours for <span class="note-formula">km/h</span>, or seconds for <span class="note-formula">m/s</span>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Time & Motion — Numerical Formula Sheet",
          description: "Quick reference for pendulum period, speed equations, 5/18 conversion, and graph slopes.",
          htmlContent: `
            <h2>Motion Formula Sheet</h2>
            <ul>
              <li><span class="note-formula">Speed = Distance / Time</span></li>
              <li><span class="note-formula">km/h &times; 5/18 = m/s</span> | <span class="note-formula">m/s &times; 18/5 = km/h</span></li>
              <li><strong>Odometer:</strong> Distance covered | <strong>Speedometer:</strong> Instantaneous speed.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A pendulum takes 48 seconds to complete 30 oscillations. What is its time period?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.625 s" },
            { id: "b", text: "1.6 s" },
            { id: "c", text: "1.8 s" },
            { id: "d", text: "18 s" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Time period T = Total time / Number of oscillations = 48 / 30 = 1.6 s.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Convert a speed of 54 km/h into m/s:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 m/s" },
            { id: "b", text: "15 m/s" },
            { id: "c", text: "20 m/s" },
            { id: "d", text: "25 m/s" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "54 × (5/18) = 3 × 5 = 15 m/s.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On a distance–time graph, a horizontal line parallel to the time axis indicates that the object is moving at high uniform speed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. A horizontal distance–time line means distance stays constant as time passes, so the object is stationary (at rest).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about measurement of time and motion:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The basic SI unit of speed is metre per second (m/s)" },
            { id: "b", text: "An odometer records total distance travelled by a vehicle" },
            { id: "c", text: "For small amplitudes, a pendulum's time period depends on string length, not bob mass" },
            { id: "d", text: "36 km/h equals 20 m/s" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are accurate. 36 km/h = 36 × 5/18 = 10 m/s, not 20 m/s (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which two vehicle dashboard instruments respectively show instantaneous speed at a given moment and cumulative total distance travelled?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thermometer and barometer" },
            { id: "b", text: "Speedometer and odometer" },
            { id: "c", text: "Sundial and quartz watch" },
            { id: "d", text: "Odometer and ammeter" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A speedometer indicates the vehicle's current speed (in km/h), while an odometer tracks the total distance covered (in km).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A school bus odometer reads 14,210 km at 8:30 a.m. and 14,345 km at 11:00 a.m. What is its average speed expressed in km/h and in m/s?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "45 km/h and 12.5 m/s" },
            { id: "b", text: "54 km/h and 15 m/s" },
            { id: "c", text: "54 km/h and 19.4 m/s" },
            { id: "d", text: "60 km/h and 16.7 m/s" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Step 1: Distance = 14,345 - 14,210 = 135 km. Step 2: Time = 11:00 - 8:30 = 2.5 hours. Step 3: Speed = 135 / 2.5 = 54 km/h. Step 4: Convert to m/s: 54 × (5/18) = 15 m/s.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A cyclist's distance–time graph shows a straight slanted line from 0 to 10 min, a flat horizontal line from 10 to 15 min, and a steeper straight slanted line from 15 to 25 min. Which interpretation is correct?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The cyclist moved backward from 10 to 15 min and slowed down after 15 min" },
            { id: "b", text: "The cyclist sped up continuously during the horizontal segment" },
            { id: "c", text: "The cyclist rested (speed = 0) from 10 to 15 min, then cycled faster from 15 to 25 min than in the first 10 min" },
            { id: "d", text: "Distance–time graphs cannot show rest intervals" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A horizontal line means distance does not change as time passes (object is at rest). A steeper upward slope from 15 to 25 min means greater distance per minute, hence higher uniform speed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Doubling the mass of a simple pendulum's brass bob while keeping the string length unchanged doubles its time period.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. For small swings, a simple pendulum's time period depends on its length and gravity—not on the bob's mass.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate unit rules, conversions, and motion graph facts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "SI unit symbols never use a plural 's'—write 25 km and 12 s, not 25 kms or 12 secs" },
            { id: "b", text: "A curved distance–time graph shows non-uniform motion with changing speed" },
            { id: "c", text: "A speed of 20 m/s is equivalent to 72 km/h (20 × 18/5)" },
            { id: "d", text: "A car moving steadily at 90 km/h covers 45 km in 20 minutes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Singular SI symbols (a), curved non-uniform graphs (b), and 20 × 18/5 = 72 km/h (c) are correct. In 20 min (1/3 h) at 90 km/h, distance is 90 × 1/3 = 30 km, not 45 km (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Life Processes in Animals",
      description:
        "Ch. 9 — Human & animal nutrition (digestive tract organs & enzymes), ruminant cud-chewing, amoeba pseudopodia, and cellular/external respiration across organisms.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Every animal needs nutrients and oxygen to release energy and repair tissues. Chapter 9 traces how food travels along the human alimentary canal from mouth to egestion, how grass-eating <strong>ruminants</strong> digest cellulose, and how different animals breathe.</p>

        <h2>2. Human Digestive System & Enzyme Actions</h2>
        <table>
          <thead>
            <tr>
              <th>Organ</th>
              <th>Secretion / Structure</th>
              <th>Role in Digestion</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Mouth (Buccal Cavity)</strong></td>
              <td>Teeth + Salivary amylase</td>
              <td>Mechanical chewing; converts <strong>starch &rarr; simple sugars</strong></td>
            </tr>
            <tr>
              <td><strong>Oesophagus</strong></td>
              <td>Peristalsis wave</td>
              <td>Pushes food gently down into stomach</td>
            </tr>
            <tr>
              <td><strong>Stomach</strong></td>
              <td>HCl + Mucus + Pepsin</td>
              <td>HCl kills bacteria; enzymes begin <strong>protein</strong> digestion; mucus protects lining</td>
            </tr>
            <tr>
              <td><strong>Small Intestine</strong></td>
              <td>Bile (liver), pancreatic juice, <strong>villi</strong></td>
              <td>Bile emulsifies fats; complete digestion &amp; absorption via finger-like <strong>villi</strong></td>
            </tr>
            <tr>
              <td><strong>Large Intestine</strong></td>
              <td>Water/salt absorption</td>
              <td>Forms solid waste egested via rectum/anus</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Respiration: Cellular Energy Release</span>
          <p><strong>Aerobic:</strong> <span class="note-formula">Glucose + O<sub>2</sub> &rarr; CO<sub>2</sub> + H<sub>2</sub>O + Energy</span> (normal breathing).<br/><strong>Anaerobic (muscle cramps):</strong> <span class="note-formula">Glucose &rarr; Lactic Acid + Less Energy</span> during heavy sprints.<br/><strong>Breathing Organs:</strong> Fish (Gills), Earthworm (Moist skin), Insects (Spiracles &amp; tracheae), Frogs (Lungs + moist skin).</p>
        </div>

        <h2>3. Solved Biological Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why Cows Chew Cud (Rumination)</span>
          <p><strong>Question:</strong> How can cows and deer digest tough grass cellulose while humans cannot?</p>
          <p><strong>Answer:</strong> Grass-eating ruminants quickly swallow grass into a special stomach chamber (<strong>rumen</strong>) where microbes partially ferment cellulose into <strong>cud</strong>. Later, the cud returns to the mouth to be chewed thoroughly, and caecum bacteria complete cellulose breakdown.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Why Small Intestine Has Villi</span>
          <p><strong>Question:</strong> What would happen if the inner wall of the small intestine were completely smooth instead of folded into villi?</p>
          <p><strong>Answer:</strong> Thousands of finger-like <strong>villi</strong> dramatically increase surface area and contain dense blood capillaries; without them, digested nutrients would pass through too quickly without proper absorption.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Breathing Mechanics</span>
          <p><strong>Question:</strong> Describe what happens to our ribs and diaphragm when we inhale.</p>
          <p><strong>Answer:</strong> Ribs move <strong>upward and outward</strong> while the muscular <strong>diaphragm flattens/moves down</strong>, expanding chest cavity volume so air rushes into the lungs.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Bile is <strong>produced by the liver</strong> and <em>stored</em> in the gall bladder—it contains no enzymes, yet breaks large fat globules into tiny droplets!</li>
            <li>Distinguish <strong>Breathing</strong> (physical inhalation/exhalation) from <strong>Cellular Respiration</strong> (chemical energy release inside cells).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Where does the final digestion of food and primary absorption of nutrients through villi occur in humans?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Stomach" },
            { id: "b", text: "Small intestine" },
            { id: "c", text: "Large intestine" },
            { id: "d", text: "Oesophagus" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The small intestine completes carbohydrate, protein, and fat digestion and absorbs nutrients via finger-like villi.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which respiratory structures do insects like cockroaches and grasshoppers use for gas exchange?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gills" },
            { id: "b", text: "Spiracles and tracheal tubes" },
            { id: "c", text: "Alveolar lungs" },
            { id: "d", text: "Dry scales" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Insects take in air through tiny body openings called spiracles connected to an internal network of tracheal tubes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "During inhalation, the diaphragm moves downward and the ribcage moves upward and outward.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. This increases the chest cavity volume, lowering pressure inside so fresh air enters the lungs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about animal digestion and respiration:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Saliva begins breaking down starch into sugar inside the mouth" },
            { id: "b", text: "Amoeba captures food particles using false feet called pseudopodia" },
            { id: "c", text: "Muscle cramps after intense running occur due to lactic acid buildup" },
            { id: "d", text: "Bile juice is produced inside the stomach" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true. Bile is produced by the liver (not the stomach) and stored in the gall bladder (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which digestive secretion contains no enzymes of its own, yet emulsifies large fat globules into tiny droplets in the small intestine?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Salivary amylase" },
            { id: "b", text: "Hydrochloric acid" },
            { id: "c", text: "Bile juice (produced by the liver and stored in the gall bladder)" },
            { id: "d", text: "Gastric mucus" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Bile juice from the liver breaks bulky fat droplets into microscopic droplets (emulsification), increasing surface area so pancreatic enzymes can digest fats efficiently.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How are grass-eating ruminants like cows and deer able to digest tough plant cellulose, whereas humans cannot?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ruminants chew their food only once and dissolve cellulose in pure water" },
            { id: "b", text: "Ruminants swallow grass quickly into the rumen where microbes ferment cellulose into cud, return cud for re-chewing, and use caecum bacteria to complete digestion" },
            { id: "c", text: "Ruminants absorb cellulose directly through their skin" },
            { id: "d", text: "Cows digest cellulose inside their windpipe using oxygen" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ruminants possess specialized rumen and caecum chambers hosting cellulose-digesting bacteria, combined with cud-chewing (rumination) to mechanically break tough plant walls.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): The inner wall of the human small intestine has thousands of finger-like outgrowths called villi. Reason (R): Villi vastly increase surface area and contain dense blood capillary networks to absorb digested nutrients rapidly into the bloodstream.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Without villi, a smooth intestinal wall would provide far too little surface area, causing valuable sugars and amino acids to pass unabsorbed.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the human stomach, hydrochloric acid helps kill harmful bacteria entering with food while mucus protects the stomach's inner lining from acid damage.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Gastric glands secrete HCl (sterilizing food and creating an acidic environment for pepsin), digestive enzymes, and protective mucus.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate respiratory organs or cellular respiration facts in animals:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Earthworms exchange oxygen and carbon dioxide directly through their moist skin" },
            { id: "b", text: "Fish extract dissolved oxygen from water using gills richly supplied with blood vessels" },
            { id: "c", text: "Frogs can breathe through lungs on land as well as moist skin in water" },
            { id: "d", text: "Normal aerobic cellular respiration inside cells converts glucose into lactic acid without any oxygen" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Earthworm moist skin (a), fish gills (b), and frog lungs/skin (c) are accurate. Aerobic respiration requires oxygen to produce CO₂, H₂O, and full energy; lactic acid forms during anaerobic sprinting (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Life Processes in Plants",
      description:
        "Ch. 10 — Autotrophic nutrition & photosynthesis equation, stomata & guard cells, xylem & phloem transport, transpiration, and plant respiration.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Unlike animals that hunt or gather food, green plants are Earth's solar-powered food factories! Chapter 10 explores how leaves capture sunlight via <strong>chlorophyll</strong>, exchange gases through <strong>stomata</strong>, and circulate water and sugar through <strong>xylem</strong> and <strong>phloem</strong>.</p>

        <h2>2. Photosynthesis & Transport Equations</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Photosynthesis Word & Balanced Equation</span>
          <p><span class="note-formula">6CO<sub>2</sub> + 6H<sub>2</sub>O &mdash;(Sunlight, Chlorophyll)&rarr; C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (Glucose) + 6O<sub>2</sub>&uarr;</span></p>
          <p>Glucose is rapidly converted into <strong>starch</strong> for storage—tested in labs with <strong>iodine solution</strong> (turns <strong>blue-black</strong>).</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Plant Structure / Tissue</th>
              <th>Function</th>
              <th>Direction / Mechanism</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Chloroplasts (Chlorophyll)</strong></td>
              <td>Traps solar energy inside leaf cells</td>
              <td>Converts light energy into chemical food</td>
            </tr>
            <tr>
              <td><strong>Stomata + Guard Cells</strong></td>
              <td>Microscopic leaf pores</td>
              <td>Let <span class="note-formula">CO<sub>2</sub></span> in, <span class="note-formula">O<sub>2</sub></span> and water vapour out</td>
            </tr>
            <tr>
              <td><strong>Xylem</strong></td>
              <td>Water &amp; dissolved minerals transport</td>
              <td><strong>Unidirectional (Upward)</strong> from roots to leaves, aided by transpiration pull</td>
            </tr>
            <tr>
              <td><strong>Phloem</strong></td>
              <td>Translocation of prepared food (sucrose)</td>
              <td><strong>Bidirectional</strong> from leaves to roots, fruits, and growing buds</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Experiments & Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Starch Test Proof</span>
          <p><strong>Question:</strong> Before testing whether sunlight is essential for photosynthesis, why is a potted plant kept in the dark for 48 hours first?</p>
          <p><strong>Solution:</strong> Keeping it in darkness <strong>destarches</strong> the leaves (existing starch is used up). Then, when one part of a leaf is covered with black paper and placed in sunlight, only the exposed part turns blue-black with iodine—proving sunlight is needed!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Why Transpiration Helps Tall Trees</span>
          <p><strong>Question:</strong> Isn't losing water vapour through stomata wasteful? Why is transpiration vital for plants?</p>
          <p><strong>Solution:</strong> Transpiration creates a suction pull (like drinking through a straw) that lifts water and minerals high up tall trees, and also cools leaves under intense sun.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Do Plants Breathe at Night?</span>
          <p><strong>Question:</strong> Does a plant respire only at night, or all the time?</p>
          <p><strong>Answer:</strong> Plant cells respire <strong>24 hours a day</strong> (taking in <span class="note-formula">O<sub>2</sub></span>, releasing <span class="note-formula">CO<sub>2</sub></span>). During the day, photosynthesis outpaces respiration so net <span class="note-formula">O<sub>2</sub></span> is released.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Mnemonic: <strong>X</strong>ylem = <strong>W</strong>ater (upward only); <strong>Ph</strong>loem = <strong>F</strong>ood (all directions).</li>
            <li>Never say plants absorb nitrogen directly from air through stomata—soil bacteria like <em>Rhizobium</em> fix atmospheric nitrogen into soluble nitrates!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which tissue transports water and dissolved minerals upward from roots to leaves in plants?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Phloem" },
            { id: "b", text: "Xylem" },
            { id: "c", text: "Guard cells" },
            { id: "d", text: "Chloroplast" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Xylem vessels conduct water and minerals upward from roots to shoots, while phloem transports synthesized food.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which reagent is used in the laboratory to confirm the presence of starch in a boiled, decolourized green leaf?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Turmeric paste" },
            { id: "b", text: "Iodine solution (turns blue-black)" },
            { id: "c", text: "Phenolphthalein" },
            { id: "d", text: "Copper sulphate" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Starch reacts with dilute iodine solution to produce a characteristic blue-black colour.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Plants perform cellular respiration only during the night when sunlight is absent.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Living plant cells respire continuously day and night; photosynthesis occurs only in light.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL essential inputs required by green leaves for photosynthesis:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Carbon dioxide (through stomata)" },
            { id: "b", text: "Water (absorbed by roots)" },
            { id: "c", text: "Sunlight and chlorophyll" },
            { id: "d", text: "Nitrogen gas breathed directly into starch" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Photosynthesis uses CO₂ (a), H₂O (b), and light energy trapped by chlorophyll (c) to synthesize glucose and release O₂.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which vascular tissue transports prepared sugars (food) bidirectionally from green leaves to roots, fruits, and growing buds?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Phloem" },
            { id: "b", text: "Xylem" },
            { id: "c", text: "Guard cells" },
            { id: "d", text: "Root hairs" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Phloem carries dissolved sugars (translocation) both upward and downward to every growing or storage organ, whereas xylem conducts water and minerals unidirectionally upward.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Before testing whether sunlight is required for photosynthesis, why is a potted green plant kept in a completely dark room for 48 hours prior to covering part of a leaf with black paper?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To freeze the chlorophyll so it turns blue permanently" },
            { id: "b", text: "To kill all root hairs before watering" },
            { id: "c", text: "To destarch the leaves so any starch detected later with iodine proves fresh photosynthesis occurred only in sunlit areas" },
            { id: "d", text: "To convert xylem tubes into phloem tubes" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "During 48 hours of darkness, the plant consumes pre-existing leaf starch. When returned to sunlight with a black-paper strip, ONLY the uncovered sunlit region forms new starch and turns blue-black with iodine.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): Although transpiration releases large amounts of water vapour from leaves, it is vital for tall trees. Reason (R): Water evaporating through stomata generates a continuous suction pull that lifts water and minerals through xylem to high branches while cooling leaves.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Transpiration pull works like drinking through a straw: evaporation from leaf surfaces pulls a continuous column of water upward from the roots.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Bean-shaped guard cells surround each stoma on a leaf surface and regulate its opening and closing to control carbon dioxide entry and water vapour loss.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Guard cells swell to open stomatal pores for gas exchange during photosynthesis and shrink to close them when conserving water.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about photosynthesis, respiration, and plant nutrition:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The balanced photosynthesis equation is 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ in sunlight and chlorophyll" },
            { id: "b", text: "During daylight, leaves release net oxygen because photosynthesis proceeds faster than continuous respiration" },
            { id: "c", text: "Symbiotic soil bacteria like Rhizobium convert atmospheric nitrogen into soluble nitrates absorbed by roots" },
            { id: "d", text: "Plants absorb nitrogen gas directly through stomata to manufacture glucose" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "The balanced equation (a), net daytime O₂ release (b), and bacterial nitrogen fixation (c) are accurate. Plants cannot convert gaseous N₂ entering stomata into carbohydrates (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Light: Shadows and Reflections",
      description:
        "Ch. 11 — Rectilinear propagation of light, pinhole camera, plane mirror image properties, lateral inversion, and spherical (concave & convex) mirror uses.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Why do sharp shadows form behind opaque trees, why does an ambulance carry mirror-reversed lettering, and why do dentist mirrors magnify while car side-view mirrors show wide traffic? Chapter 11 investigates straight-line travel of light and <strong>reflection</strong> in plane and curved mirrors.</p>

        <h2>2. Plane vs Concave vs Convex Mirrors</h2>
        <table>
          <thead>
            <tr>
              <th>Mirror Type</th>
              <th>Reflecting Surface</th>
              <th>Image Characteristics</th>
              <th>Common Uses</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Plane Mirror</strong></td>
              <td>Flat polished surface</td>
              <td>Virtual, erect, <strong>same size</strong>, equal distance behind mirror, <strong>laterally inverted</strong></td>
              <td>Dressing mirror, periscope, kaleidoscope</td>
            </tr>
            <tr>
              <td><strong>Concave Mirror</strong></td>
              <td>Curved inward (like inside of spoon)</td>
              <td>Real &amp; inverted (far) OR virtual, erect &amp; <strong>magnified</strong> (very close)</td>
              <td>Dentist mirror, shaving mirror, torch/headlight reflector, solar cooker</td>
            </tr>
            <tr>
              <td><strong>Convex Mirror</strong></td>
              <td>Curved outward (like back of spoon)</td>
              <td>Always virtual, erect, and <strong>diminished</strong> (smaller), wide field of view</td>
              <td>Vehicle rear-view mirrors, road-bend safety mirrors</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Real vs Virtual Images</span>
          <p><strong>Real Image:</strong> Can be captured on a screen (e.g. pinhole camera image, projector screen); always inverted.<br/><strong>Virtual Image:</strong> Cannot be caught on a screen; appears behind a plane/convex mirror and is upright (erect).</p>
        </div>

        <h2>3. Solved Optical Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Plane Mirror Distance Calculation</span>
          <p><strong>Problem:</strong> Riya stands <span class="note-formula">3 m</span> in front of a plane mirror. She walks <span class="note-formula">1 m</span> closer to the mirror. What is the new distance between Riya and her image?</p>
          <p><strong>Solution:</strong> New object distance = <span class="note-formula">3 - 1 = 2 m</span>. Image distance behind mirror = <span class="note-formula">2 m</span>. Total distance between Riya and her image = <span class="note-formula">2 + 2 = 4 m</span>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Why 'AMBULANCE' Is Reversed</span>
          <p><strong>Problem:</strong> Why is the word AMBULANCE painted laterally inverted on the front of emergency vans?</p>
          <p><strong>Solution:</strong> Plane mirrors exhibit <strong>lateral inversion</strong> (left &harr; right swap). When the driver ahead looks in the rear-view mirror, the mirror flips it back into readable normal orientation!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Identifying Unknown Mirrors Without Touching</span>
          <p><strong>Problem:</strong> Holding a mirror close to your face, your image appears upright and enlarged. What mirror is it?</p>
          <p><strong>Solution:</strong> Only a <strong>concave mirror</strong> forms a magnified, erect virtual image when an object is placed close to its pole.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes to Avoid</span>
          <ul>
            <li>Never confuse <strong>virtual</strong> with "fake"—a virtual image is clearly visible, it just cannot be projected onto a screen!</li>
            <li>For vehicle rear-view mirrors, always state <strong>Convex mirror</strong> because it gives an erect image over a <em>wider field of view</em>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "An object is placed 4 m in front of a flat plane mirror. What is the total distance between the object and its image?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 m" },
            { id: "b", text: "4 m" },
            { id: "c", text: "8 m" },
            { id: "d", text: "16 m" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In a plane mirror, image distance behind the mirror equals object distance in front (4 m). Total distance = 4 m + 4 m = 8 m.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which type of mirror do dentists use to see an enlarged, upright view of a patient's tooth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Convex mirror" },
            { id: "b", text: "Concave mirror" },
            { id: "c", text: "Plane mirror" },
            { id: "d", text: "Frosted glass" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A concave mirror forms a virtual, erect, and magnified image when held close to the tooth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A virtual image formed by a plane mirror can be projected directly onto a paper screen placed behind the mirror.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Only real images can be obtained on a screen; virtual images cannot be captured on a screen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true properties of an image formed by a plane mirror:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It is erect (upright)" },
            { id: "b", text: "It has the exact same size as the object" },
            { id: "c", text: "It is laterally inverted (left and right swapped)" },
            { id: "d", text: "It is always smaller than the object" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Plane mirror images are virtual, erect (a), same size (b), and laterally inverted (c). Convex—not plane—mirrors form smaller images (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are convex mirrors fitted as side-view / rear-view mirrors on cars and motorcycles instead of plane or concave mirrors?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Convex mirrors turn vehicles upside down" },
            { id: "b", text: "Convex mirrors create real images on the dashboard" },
            { id: "c", text: "Convex mirrors always form erect, diminished images with a much wider field of view of traffic behind" },
            { id: "d", text: "Convex mirrors block all headlights from reaching the driver" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Outward-curved convex mirrors diverge reflected rays, letting drivers monitor multiple lanes of upright traffic across a wide rear field of view.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Meera stands 3.5 m in front of a vertical plane mirror. She walks 1.5 m closer toward the mirror. What is the NEW distance between Meera and her reflection?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2.0 m" },
            { id: "b", text: "4.0 m" },
            { id: "c", text: "5.0 m" },
            { id: "d", text: "7.0 m" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Step 1: Meera's new distance in front of the mirror = 3.5 - 1.5 = 2.0 m. Step 2: Her image forms at an equal distance 2.0 m behind the mirror. Step 3: Total distance between Meera and her image = 2.0 + 2.0 = 4.0 m.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Why is the word AMBULANCE painted mirror-reversed across the front bonnet of emergency vehicles?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Plane rear-view mirrors cause lateral inversion (left–right swap), flipping the reversed paint back into upright readable text for drivers ahead" },
            { id: "b", text: "To allow helicopters to read it upside down from the sky" },
            { id: "c", text: "Because red paint fades slower when written backward" },
            { id: "d", text: "Convex windshields invert vertical letters top-to-bottom" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because plane mirrors swap left and right (lateral inversion), writing AMBULANCE laterally reversed ensures it reads left-to-right correctly inside a car driver's mirror.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A simple pinhole camera produces an upright virtual image on its tracing-paper screen because light bends freely around the pinhole.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Because light travels in straight lines (rectilinear propagation), rays from the top and bottom of an object cross at the pinhole to form an INVERTED REAL image on the screen.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements comparing real images, virtual images, and curved mirrors:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A real image can be projected onto a physical screen and is typically inverted" },
            { id: "b", text: "A concave mirror forms a magnified, erect virtual image when an object is held very close to it" },
            { id: "c", text: "Concave parabolic reflectors inside car headlights focus light into a strong forward beam" },
            { id: "d", text: "A plane mirror shrinks an image to half size when you step 3 metres back" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Real images focus onto screens (a), close objects appear enlarged in concave mirrors (b), and headlight reflectors use concave curves (c). Plane mirror images always remain the exact same size as the object (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Earth, Moon, and the Sun",
      description:
        "Ch. 12 — Earth's rotation (day/night) and 23.5° tilted revolution (seasons), phases of the Moon, solar and lunar eclipses, and traditional calendars.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Why does sunrise happen in Arunachal Pradesh earlier than in Gujarat? Why do summer and winter reverse between India and Australia? And why do eclipses occur only on New Moon or Full Moon days? Chapter 12 unifies Earth's motions with lunar cycles and eclipses.</p>

        <h2>2. Motions, Phases & Eclipses Reference</h2>
        <table>
          <thead>
            <tr>
              <th>Phenomenon</th>
              <th>Astronomical Cause</th>
              <th>Key Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Day &amp; Night</strong></td>
              <td>Earth's <strong>rotation</strong> on its axis (West &rarr; East, ~24 hours)</td>
              <td>Sun appears to move East &rarr; West across sky</td>
            </tr>
            <tr>
              <td><strong>Seasons</strong></td>
              <td>Earth's <strong>revolution</strong> around Sun (365.25 days) + <strong>23.5&deg; axial tilt</strong></td>
              <td>June: Northern Hemisphere tilted toward Sun (Summer in India); Dec: tilted away (Winter)</td>
            </tr>
            <tr>
              <td><strong>Phases of the Moon</strong></td>
              <td>Moon orbits Earth (~29.5 days synodic month), changing sunlit portion visible from Earth</td>
              <td>New Moon (Amavasya) &rarr; Waxing &rarr; Full Moon (Purnima) &rarr; Waning</td>
            </tr>
            <tr>
              <td><strong>Solar Eclipse</strong></td>
              <td>Moon passes between Sun and Earth (<strong>S – M – E</strong>)</td>
              <td>Occurs ONLY on <strong>New Moon</strong>; never look directly without certified filters!</td>
            </tr>
            <tr>
              <td><strong>Lunar Eclipse</strong></td>
              <td>Earth passes between Sun and Moon (<strong>S – E – M</strong>)</td>
              <td>Occurs ONLY on <strong>Full Moon</strong>; safe to watch with naked eyes</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Eclipses Don't Happen Every Month</span>
          <p>The Moon's orbit around Earth is tilted by about <strong>5&deg;</strong> relative to Earth's orbit around the Sun. Usually, the Moon passes slightly above or below the exact Sun–Earth line, so shadows align only twice or a few times per year!</p>
        </div>

        <h2>3. Solved Astronomical Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Correcting the Seasons Myth</span>
          <p><strong>Question:</strong> Is Earth hotter in June in India because Earth is closer to the Sun?</p>
          <p><strong>Answer:</strong> <strong>No!</strong> In fact, Earth is slightly <em>farther</em> from the Sun in early July. India experiences summer in June because Earth's <strong>23.5&deg; tilted North Pole leans toward the Sun</strong>, delivering direct overhead sunlight and longer days—while the Southern Hemisphere simultaneously experiences winter!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Why the Moon Shines</span>
          <p><strong>Question:</strong> Why can we see the Moon clearly at night if it produces no light of its own?</p>
          <p><strong>Answer:</strong> The Moon's rocky surface <strong>reflects sunlight</strong> toward Earth. As it revolves around Earth, we see changing fractions of its sunlit half—creating lunar phases.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Comparing Eclipse Safety</span>
          <p><strong>Question:</strong> Why is watching a lunar eclipse safe with bare eyes, whereas watching a partial solar eclipse without eclipse glasses is dangerous?</p>
          <p><strong>Answer:</strong> During a lunar eclipse, you look at dim sunlight reflected off the shadowed Moon. During a solar eclipse, intense invisible ultraviolet and infrared solar rays can permanently burn the retina if viewed directly.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Alignment mnemonic: <strong>S-M-E = Solar Eclipse</strong> (Moon in middle, New Moon); <strong>S-E-M = Lunar Eclipse</strong> (Earth in middle, Full Moon).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Earth, Moon & Sun — Seasons & Eclipses Quick Sheet",
          description: "Summary of rotation, tilted revolution, lunar cycle, and S-M-E vs S-E-M eclipse alignments.",
          htmlContent: `
            <h2>Astronomy Quick Sheet</h2>
            <ul>
              <li><strong>Rotation:</strong> 24 h (West to East) &rarr; Day/Night.</li>
              <li><strong>Tilted Revolution (23.5&deg;):</strong> 365.25 days &rarr; Seasons &amp; Leap Year every 4 years.</li>
              <li><strong>Solar Eclipse:</strong> Sun – Moon – Earth (New Moon).</li>
              <li><strong>Lunar Eclipse:</strong> Sun – Earth – Moon (Full Moon).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the primary cause of seasonal changes (summer, winter) on Earth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Earth rotating on its axis once every 24 hours" },
            { id: "b", text: "Earth's 23.5° axial tilt combined with its revolution around the Sun" },
            { id: "c", text: "The Moon blocking sunlight every month" },
            { id: "d", text: "Ocean tides pulling clouds" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Earth's 23.5° tilt keeps its axis pointed in the same direction as it revolves around the Sun, causing alternating hemispheres to receive direct sunlight.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On which lunar phase does a Solar Eclipse occur?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Full Moon (Purnima)" },
            { id: "b", text: "New Moon (Amavasya)" },
            { id: "c", text: "First Quarter" },
            { id: "d", text: "Waning Gibbous" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "During a solar eclipse, the Moon sits directly between the Sun and Earth (S–M–E), which happens only on a New Moon day.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A lunar eclipse occurs when the Moon passes directly between the Sun and Earth, casting its shadow onto Earth.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. That describes a Solar Eclipse. In a Lunar Eclipse, Earth sits between the Sun and Moon (S–E–M) and casts Earth's shadow onto the Moon.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about the Earth, Moon, and Sun system:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Earth rotates from West to East, making the Sun appear to rise in the East" },
            { id: "b", text: "The Moon shines by reflecting sunlight rather than producing its own light" },
            { id: "c", text: "When it is summer in India (June), it is winter in Australia" },
            { id: "d", text: "A solar eclipse occurs every single New Moon without exception" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true. Because the Moon's orbit is tilted ~5°, eclipses do not occur every month (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does the Sun appear to rise in the East and set in the West each day, and why does sunrise occur earlier in Arunachal Pradesh than in Gujarat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Sun orbits Earth from East to West every 12 hours" },
            { id: "b", text: "Earth rotates on its axis from West to East every ~24 hours, turning eastern regions toward sunlight before western regions" },
            { id: "c", text: "The Moon pushes sunlight toward the Himalayas first" },
            { id: "d", text: "Gujarat is at higher latitude than Arunachal Pradesh" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Earth spins West-to-East once per day (~24 hours). Consequently, eastern Indian states like Arunachal Pradesh rotate into morning sunlight roughly two hours before western Gujarat.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why do solar and lunar eclipses NOT happen during every single New Moon and Full Moon month?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Clouds block the Moon's shadow for eleven months each year" },
            { id: "b", text: "The Sun switches off half of its light during summer" },
            { id: "c", text: "The Moon's orbit around Earth is tilted by about 5° relative to Earth's orbit around the Sun, so their shadows miss alignment most months" },
            { id: "d", text: "Earth stops revolving around the Sun every leap year" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because of the ~5° orbital tilt, on most New Moons the Moon passes slightly above or below the Sun in the sky, and on most Full Moons it passes slightly above or below Earth's shadow.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): India experiences summer in June even though Earth is slightly farther from the Sun in early July than in January. Reason (R): Earth's 23.5° tilted North Pole leans toward the Sun in June, delivering more direct overhead sunlight and longer days to the Northern Hemisphere.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Seasons depend on axial tilt (23.5°) during Earth's revolution—NOT distance from the Sun! Direct sunlight angle and longer daylight warm India in June while Australia tilts away into winter.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Watching a lunar eclipse with bare eyes is safe because you view dim sunlight reflected off the Moon, whereas viewing a solar eclipse directly without certified filters can permanently injure the eye's retina.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. During a solar eclipse, intense infrared and ultraviolet solar rays can burn retinal cells painlessly; certified eclipse glasses or indirect pinhole projection must be used.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about lunar phases, alignments, and Earth's annual revolution:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "One complete lunar phase cycle from New Moon (Amavasya) to the next takes about 29.5 days" },
            { id: "b", text: "The alignment during a Solar Eclipse is Sun – Moon – Earth (S–M–E)" },
            { id: "c", text: "Earth's ~365.25-day revolution explains why an extra day is added every fourth year (Leap Year)" },
            { id: "d", text: "During a Lunar Eclipse, the Moon sits directly between the Sun and Earth at noon" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "The ~29.5-day synodic month (a), S–M–E solar eclipse alignment (b), and 365.25-day leap year cycle (c) are accurate. A lunar eclipse occurs at night on Full Moon with alignment S–E–M (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
