import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS9_SOCIAL_SCIENCE: SeedSubjectSpec = {
  name: "Social Science",
  description:
    "Understanding Society: India & Beyond Parts I & II (NCERT 2026–27, NCF-SE) — Integrated Geography, History, Political Science, Economics, Personal Finance, and Entrepreneurship across 15 chapters.",
  books: [
    {
      title: "Class 9 Understanding Society — Geography, History, Polity & Economics Compendium",
      author: "EduPulse Social Science Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Complete downloadable study companion covering Earth's landforms, climate, oceans, ecosystems, ancient-to-1700 CE Indian history timelines, democracy, elections, governance, market economics, personal finance, and startups across all 15 chapters.",
      fileName: "class9-understanding-society-compendium.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Foundations, Physical Earth & Ancient History (Ch. 1 - 5)",
          lines: [
            "1. Social Science Inquiry: Interdisciplinary lens uniting History, Geography, Political Science, Economics & Sociology.",
            "2. Shaping Earth's Surface: Endogenic (plate tectonics, earthquakes, volcanoes) vs Exogenic (weathering, rivers, wind, glaciers).",
            "3. Atmosphere & Climate: Troposphere to Exosphere; Latitude, Altitude, Ocean Currents, Monsoon mechanism; Koppen/Indian seasons.",
            "4. Early Humans & Civilisation: Palaeolithic -> Mesolithic -> Neolithic Agricultural Revolution -> Harappan/Indus-Sarasvati urban planning.",
            "5. State & Society up to 1000 CE: Mahajanapadas, Mauryan Ashoka's Dhamma, Gupta Golden Age, Cholas & Pallavas, Sangam Age.",
          ],
        },
        {
          heading: "Part I: Democracy, Elections & Microeconomic Foundations (Ch. 6 - 9)",
          lines: [
            "6. Democracy: Rule of law, fundamental rights, accountability, dignity, majority rule with minority safeguards.",
            "7. Elections: Election Commission of India (Art. 324), FPTP vs PR, Universal Adult Franchise (18+), Model Code of Conduct.",
            "8. Problem of Choice: Scarcity, Opportunity Cost, Production Possibility Frontier (PPF), What/How/For Whom to produce.",
            "9. The Price Puzzle: Law of Demand, Law of Supply, Market Equilibrium (Demand = Supply), shortages vs surpluses, price elasticity.",
          ],
        },
        {
          heading: "Part II: Oceans, Biosphere, Medieval India & Public Policy (Ch. 10 - 13)",
          lines: [
            "10. Oceans & Life: Continental shelf/slope/abyssal plain, salinity, waves/tides/currents (warm vs cold), marine biodiversity & blue economy.",
            "11. Life on Earth: Biomes (tropical rainforest, savanna, desert, temperate, tundra), Indian biodiversity hotspots & conservation.",
            "12. Resistance & Resilience (1000-1700 CE): Rajput resistance, Vijayanagara Empire, Bhakti & Sufi movements, Marathas (Shivaji), Ahoms, Sikh Gurus.",
            "13. Governance & Public Policy: Legislature, Executive, Judiciary; policy cycle (agenda -> formulation -> implementation -> audit); RTI & citizen voice.",
          ],
        },
        {
          heading: "Part II: Financial Literacy & Entrepreneurship (Ch. 14 - 15)",
          lines: [
            "14. Personal Finances: Budgeting (Needs vs Wants), Simple vs Compound Interest, Savings vs Investments, UPI/digital safety, Credit & Insurance.",
            "15. From Ideas to Startups: Design thinking, Value Proposition, MVP, Revenue vs Profit, Break-even point, Startup India ecosystem.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 9 Social Science — Part I Assessment (Ch. 1–9)",
      description:
        "Covers Social Science inquiry, Geomorphology, Climate, Early Civilisations, State & Society up to 1000 CE, Democracy, Elections, Scarcity, and Market Prices.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Understanding Social Science",
        "Shaping of the Earth's Surface",
        "Atmosphere and Climate",
        "Early Humans and Beginning of Civilisation",
        "State and Society up to 1000 CE",
        "Democracy",
        "Elections",
        "Building Blocks in Economics: The Problem of Choice",
        "The Price Puzzle: What Drives the Market",
      ],
    },
    {
      title: "Class 9 Social Science — Part II Assessment (Ch. 10–15)",
      description:
        "Covers Oceans & Life, Biomes, Resistance & Resilience (1000–1700 CE), Governance & Public Policy, Personal Finance, and Startups.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Oceans and Life",
        "Life on Earth",
        "Resistance and Resilience (1000–1700 CE)",
        "Governance and Public Policy",
        "Managing Your Personal Finances",
        "From Ideas to Startups",
      ],
    },
  ],
  chapters: [
    {
      title: "Understanding Social Science",
      description:
        "Ch. 1 — Interdisciplinary nature of Social Science, primary vs secondary evidence, historical chronology, spatial thinking, and civic-economic analysis.",
      htmlContent: `
        <h2>1. What Is Social Science? An Integrated Lens</h2>
        <p>Whereas the natural sciences study physical laws and living cells, <strong>Social Science</strong> examines how human beings organise communities, govern states, manage scarce resources, interact with Earth's landscapes, and remember their past. Under NCF-SE, Geography, History, Political Science, and Economics work together as an interconnected toolkit to solve real-world societal challenges.</p>
        <table>
          <thead>
            <tr>
              <th>Discipline</th>
              <th>Core Question Asked</th>
              <th>Key Tools &amp; Sources</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>History</strong></td>
              <td>How and why did societies change over time?</td>
              <td>Archaeological artefacts, inscriptions, coins, chronicles, oral traditions</td>
            </tr>
            <tr>
              <td><strong>Geography</strong></td>
              <td>Where are phenomena located and how do humans &amp; nature interact?</td>
              <td>Maps, GIS, satellite imagery, climate data, landforms</td>
            </tr>
            <tr>
              <td><strong>Political Science</strong></td>
              <td>How is power shared, legitimised, and checked?</td>
              <td>Constitutions, laws, elections, public policy, rights charters</td>
            </tr>
            <tr>
              <td><strong>Economics</strong></td>
              <td>How do societies allocate limited resources to unlimited wants?</td>
              <td>Market prices, budgets, household surveys, GDP &amp; trade data</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Evidence, Chronology & Avoiding Bias</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Primary vs Secondary Sources & Chronology</span>
          <ul>
            <li><strong>Primary Sources:</strong> Direct eyewitness or contemporary records—Ashokan rock edicts, ancient copper-plate grants, census tables, parliamentary debates, pottery shards.</li>
            <li><strong>Secondary Sources:</strong> Later interpretations synthesising primary evidence—textbooks, historical biographies, documentary films.</li>
            <li><strong>Timeline Conventions:</strong> <strong>BCE</strong> (Before Common Era) counts backward toward 1 CE; <strong>CE</strong> (Common Era) counts forward. A gap between 250 BCE and 320 CE equals <span class="note-formula">250 + 320 &minus; 1 = 569 years</span> (no Year 0!).</li>
          </ul>
        </div>

        <h2>3. Worked Interdisciplinary Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Analysing a City Water Crisis Through All Four Lenses</span>
          <p><strong>Scenario:</strong> A growing Indian city faces summer water shortages. How does each Social Science discipline investigate it?</p>
          <ul>
            <li><strong>Geography:</strong> Maps monsoon rainfall decline, watershed boundaries, and groundwater depletion zones.</li>
            <li><strong>History:</strong> Studies traditional stepwells (<em>baoris</em>) and tanks that sustained the city centuries ago before urban concretisation.</li>
            <li><strong>Economics:</strong> Evaluates water pricing, agricultural subsidies for water-intensive crops, and cost of desalination vs rainwater harvesting.</li>
            <li><strong>Political Science:</strong> Examines municipal governance, inter-state river disputes, and citizens' Right to Clean Water.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 2 — Testing Source Reliability</span>
          <p><strong>Question:</strong> A medieval royal court poet praises his patron king as invincible, while contemporary merchant letters describe heavy war taxes and famine. How should a historian use both?</p>
          <p><strong>Solution:</strong> The court poem is a <em>panegyric</em> (praises patron for prestige) and must be cross-checked (corroborated) against independent merchant letters, inscriptions, and archaeological tax records rather than accepted uncritically.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Fact vs Value Judgement</span>
          <p><strong>Analysis:</strong> "India adopted Universal Adult Franchise in 1950" is a verifiable <strong>historical fact</strong>. "Voting should be made mandatory for all citizens" is a normative <strong>opinion/policy debate</strong> requiring reasoned arguments on freedom vs civic duty.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Multiple Perspectives:</strong> Historical events rarely have a single cause; always look for interconnected economic, geographic, and political drivers.</li>
            <li><strong>Century Numbering:</strong> The year 1857 CE falls in the <strong>19th century</strong>; 321 BCE falls in the <strong>4th century BCE</strong>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "An archaeologist excavates an inscribed Ashokan pillar edict and compares it with a modern historian's textbook commentary. How are these two sources classified respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both are secondary sources" },
            { id: "b", text: "Pillar edict is a primary source; textbook is a secondary source" },
            { id: "c", text: "Pillar edict is a secondary source; textbook is a primary source" },
            { id: "d", text: "Both are purely geographical sources" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Contemporary artefacts and inscriptions created during the period under study are primary sources, whereas later scholarly syntheses and textbooks are secondary sources.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which century does the historical year 985 CE belong to?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9th century CE" },
            { id: "b", text: "10th century CE" },
            { id: "c", text: "11th century CE" },
            { id: "d", text: "8th century CE" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Years 901–1000 CE constitute the 10th century CE (divide the hundreds digit 9 + 1 = 10).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the BCE/CE timeline convention, 500 BCE occurred earlier in human history than 200 BCE.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. BCE years count backward from 1 CE, so larger BCE numbers represent older dates.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL statements that describe best practices in Social Science inquiry:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Corroborating royal inscriptions with independent archaeological or literary evidence" },
            { id: "b", text: "Integrating geographic location, economic incentives, and political institutions" },
            { id: "c", text: "Distinguishing empirical facts from normative policy opinions" },
            { id: "d", text: "Treating court poetry as complete objective truth without bias checks" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Good Social Science inquiry corroborates sources, adopts an interdisciplinary perspective, and separates facts from opinions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Within the interdisciplinary NCF-SE Social Science framework, which discipline specifically asks 'Where are phenomena located, and how do humans and nature interact?' using GIS, maps, and climate records?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Economics" },
            { id: "b", text: "Political Science" },
            { id: "c", text: "Geography" },
            { id: "d", text: "Numismatics" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Geography studies spatial distribution and human–environment interactions via maps, GIS, satellite imagery, climate data, and landforms.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under the standard BCE/CE timeline convention (containing no Year 0), how many years elapsed between 250 BCE and 320 CE, and which century did 321 BCE fall into?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "569 years; 4th century BCE" },
            { id: "b", text: "570 years; 3rd century BCE" },
            { id: "c", text: "70 years; 4th century BCE" },
            { id: "d", text: "569 years; 3rd century BCE" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Since there is no Year 0 between 1 BCE and 1 CE, span = 250 + 320 − 1 = 569 years; years 301–400 BCE constitute the 4th century BCE.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Facing summer water shortages in an Indian city, one analyst maps groundwater depletion zones, a second investigates historic stepwells (baoris), a third calculates water-pricing and crop subsidies, and a fourth reviews municipal laws and Right to Clean Water. What does this illustrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "That Geography alone solves every civic problem" },
            { id: "b", text: "That Economics and History contradict each other" },
            { id: "c", text: "That urban shortages require only ancient royal chronicles" },
            { id: "d", text: "Interdisciplinary synthesis uniting Geography, History, Economics, and Political Science to understand and solve societal problems" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Real-world issues like water crises span physical location, historical infrastructure, economic incentives, and political governance simultaneously.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The statement 'Voting ought to be legally compulsory for all adult citizens' is a verifiable empirical historical fact rather than a normative value opinion.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Statements prescribing what ought to happen are normative opinions requiring policy arguments, whereas 'India adopted Universal Adult Franchise in 1950' is an empirical fact.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid statements regarding historical sources, bias evaluation, and century numbering:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Copper-plate grants, census records, and contemporary merchant letters are Primary Sources" },
            { id: "b", text: "Modern textbooks, biographies, and documentary films synthesising older evidence are Secondary Sources" },
            { id: "c", text: "Court poems praising a ruler as invincible must be corroborated against tax records and archaeology" },
            { id: "d", text: "The historical year 1857 CE belongs to the 18th century CE" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are sound inquiry principles; 1857 CE falls in the 19th century CE (years 1801–1900).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Shaping of the Earth's Surface",
      description:
        "Ch. 2 — Earth's interior layers, Wegener's continental drift & plate tectonics, folding/faulting, earthquakes & volcanoes (endogenic forces), weathering, and river/glacial/aeolian landforms (exogenic forces).",
      htmlContent: `
        <h2>1. Endogenic vs Exogenic Forces Shaping Landforms</h2>
        <p>Earth's crust is a dynamic mosaic of shifting lithospheric plates. Landforms continuously evolve under two opposing forces:</p>
        <ul>
          <li><strong>Endogenic (Internal) Forces:</strong> Powered by Earth's internal geothermal heat—cause slow mountain building (<strong>diastrophism</strong>: folding &amp; faulting) and sudden <strong>earthquakes</strong> and <strong>volcanoes</strong>.</li>
          <li><strong>Exogenic (External) Forces:</strong> Powered by solar energy and gravity—wear down highlands via <strong>weathering</strong> (breaking rocks in place) and <strong>erosion/deposition</strong> by rivers, wind, glaciers, and sea waves.</li>
        </ul>

        <h2>2. Plate Tectonics & Major Plate Boundaries</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Lithospheric Plates & The Birth of the Himalayas</span>
          <p>Earth's rigid lithosphere floats over the semi-molten <strong>asthenosphere</strong>, broken into 7 major plates (e.g., Indo-Australian, Eurasian, Pacific). Around 50 million years ago, the northward-drifting <strong>Indian Plate</strong> collided with the <strong>Eurasian Plate</strong>, compressing sediments of the ancient Tethys Sea into the towering <strong>Himalayan fold mountains</strong>!</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Plate Boundary Type</th>
              <th>Relative Plate Motion</th>
              <th>Key Geological Features</th>
              <th>World / Indian Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Convergent</strong> (Destructive)</td>
              <td>Plates move toward each other</td>
              <td>Fold mountains, subduction trenches, explosive volcanoes, deep quakes</td>
              <td>Himalayas (continent–continent), Andes, Mariana Trench</td>
            </tr>
            <tr>
              <td><strong>Divergent</strong> (Constructive)</td>
              <td>Plates pull apart</td>
              <td>Mid-ocean ridges, rift valleys, new basaltic crust</td>
              <td>Mid-Atlantic Ridge, East African Rift Valley</td>
            </tr>
            <tr>
              <td><strong>Transform</strong> (Conservative)</td>
              <td>Plates slide horizontally past each other</td>
              <td>Intense shallow earthquakes; no crust created/destroyed</td>
              <td>San Andreas Fault (USA)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Exogenic Sculptors: Rivers, Glaciers, Wind & Waves</h2>
        <table>
          <thead>
            <tr>
              <th>Gradational Agent</th>
              <th>Erosional Landforms</th>
              <th>Depositional Landforms</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Running Water (Rivers)</strong></td>
              <td>V-shaped valleys, gorges, waterfalls, potholes</td>
              <td>Alluvial fans, meanders, <strong>ox-bow lakes</strong>, floodplains, <strong>deltas</strong> (Sundarbans)</td>
            </tr>
            <tr>
              <td><strong>Glaciers (Ice)</strong></td>
              <td>Cirques, horns, U-shaped valleys</td>
              <td>Moraines, glacial till plains</td>
            </tr>
            <tr>
              <td><strong>Wind (Deserts)</strong></td>
              <td>Mushroom rocks, deflation hollows</td>
              <td>Sand dunes (barchans), loess plains</td>
            </tr>
            <tr>
              <td><strong>Sea Waves (Coasts)</strong></td>
              <td>Sea cliffs, sea caves, sea arches, stacks</td>
              <td>Sandy beaches, spits, lagoons (Chilika)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Geographical Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 1 — Why the Indo-Gangetic Plain Is So Fertile</span>
          <p><strong>Analysis:</strong> After the Himalayas rose (endogenic uplift), snow-fed rivers (Indus, Ganga, Brahmaputra) eroded vast rock debris and deposited thick layers of nutrient-rich <strong>alluvial silt</strong> in the foredeep basin over millennia (exogenic deposition), creating one of the world's most productive agricultural plains.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 2 — Block Mountains vs Fold Mountains</span>
          <p><strong>Analysis:</strong> Compressional forces crumple horizontal rock strata into <strong>Fold Mountains</strong> (Himalayas, Alps, Rockies). Tensional stretching fractures crust along faults, lifting blocks (<strong>Horst</strong>) and dropping troughs (<strong>Graben / Rift Valley</strong>)—seen in India's <strong>Satpura–Vindhya</strong> range and the Narmada–Tapi rift valleys.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 3 — Focus vs Epicentre in Earthquake Preparedness</span>
          <p><strong>Analysis:</strong> The subterranean point where rock fracture releases seismic waves is the <strong>Focus (Hypocentre)</strong>; the point vertically above it on Earth's surface is the <strong>Epicentre</strong>, which suffers maximum shaking. Buildings in Himalayan Seismic Zones IV–V require flexible steel-reinforced frames to absorb shear waves.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Weathering vs Erosion:</strong> Weathering breaks down rock <em>in situ</em> (without movement); Erosion involves <em>transportation</em> of loosened rock by wind, water, or ice!</li>
            <li><strong>Peninsular India vs Himalayas:</strong> The Deccan Plateau is ancient, stable igneous/metamorphic shield rock (part of Gondwanaland), whereas the Himalayas are geologically young fold mountains still rising today.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which exogenic process forms an ox-bow lake along the mature course of a river?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Glacial abrasion in high mountains" },
            { id: "b", text: "Cut-off of an exaggerated river meander loop by erosion and silt deposition" },
            { id: "c", text: "Volcanic crater collapse" },
            { id: "d", text: "Wind deflation in hot deserts" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "On gentle floodplains, rivers form wide loops (meanders); erosion on the outer bank and deposition on the inner bank eventually pinch off a loop, leaving an isolated crescent ox-bow lake.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What type of plate boundary formed the Himalayan mountain range when the Indian Plate collided with the Eurasian Plate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Divergent boundary" },
            { id: "b", text: "Transform fault boundary" },
            { id: "c", text: "Convergent boundary" },
            { id: "d", text: "Hotspot boundary" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Himalayas are fold mountains created along a continent–continent convergent boundary where the Indian Plate pushed against the Eurasian Plate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Weathering differs from erosion because weathering involves breaking rocks down in place without transporting the debris.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Weathering is static in-situ disintegration/decomposition, while erosion includes transport by moving agents.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct pairings of geological agents and landforms:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wind deposition → Barchan sand dunes and loess" },
            { id: "b", text: "Glacial erosion → U-shaped valleys and cirques" },
            { id: "c", text: "River mouth deposition → Deltas like the Sundarbans" },
            { id: "d", text: "Divergent oceanic plates → Deep subduction trenches only" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are accurate. Divergent oceanic plates form mid-ocean ridges (constructive), whereas trenches form at convergent subduction zones.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In earthquake geology, what is the difference between the Focus (Hypocentre) and the Epicentre?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Focus is on the ocean surface, while Epicentre is at the Earth's inner core" },
            { id: "b", text: "Focus is the subterranean rock fracture point releasing seismic waves, while Epicentre is the point vertically above it on Earth's surface" },
            { id: "c", text: "Both terms refer strictly to volcanic craters" },
            { id: "d", text: "Epicentre experiences the weakest shaking during a tremor" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Seismic rupture begins underground at the Focus (Hypocentre) and sends shockwaves upward to the Epicentre directly above, where surface damage is typically greatest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How were India's Satpura–Vindhya ranges and Narmada–Tapi valleys formed differently from the Himalayan fold mountains?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By wind erosion in the Thar Desert" },
            { id: "b", text: "By coral polyp deposition over shallow continental shelves" },
            { id: "c", text: "By tensional crustal faulting creating uplifted horsts (block mountains) and sunken grabens (rift valleys), rather than compressional folding" },
            { id: "d", text: "By glacial moraines retreating from the Deccan Plateau" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Compressional plate collision folded Tethys sediments into the Himalayas, whereas tensional faulting formed block mountains (Satpura–Vindhya) and Narmada–Tapi rift valleys.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): The Indo-Gangetic Plain is among the world's most fertile farming regions despite lying immediately south of the rocky Himalayas. Reason (R): Following endogenic Himalayan uplift, snow-fed rivers eroded massive mineral debris and deposited thick alluvial silt across the foredeep basin via exogenic deposition.",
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
            "Endogenic mountain building supplied rock elevation, and exogenic river transport by the Indus, Ganga, and Brahmaputra built fertile alluvial plains.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Sea cliffs, sea caves, sea arches, and coastal stacks are sculpted primarily by arid desert wind abrasion rather than marine wave erosion.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Sea cliffs, caves, arches, and stacks are classic coastal erosional landforms sculpted by ocean waves; deserts feature mushroom rocks and barchan dunes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements regarding plate tectonics, landforms, and Indian geology:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Transform boundaries (e.g., San Andreas Fault) generate shallow earthquakes as plates slide horizontally without creating crust" },
            { id: "b", text: "Glaciers carve cirques, horns, and U-shaped valleys, leaving moraines upon deposition" },
            { id: "c", text: "The Peninsular Deccan Plateau consists of ancient stable shield rock from Gondwanaland" },
            { id: "d", text: "Divergent oceanic plates collide head-on to crumple continental sediments into fold mountains" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are geologically accurate; divergent boundaries pull crust apart (forming mid-ocean ridges/rifts), whereas convergent boundaries fold crust.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Atmosphere and Climate",
      description:
        "Ch. 3 — Composition and layered structure of the atmosphere, weather vs climate, six controls of climate, pressure belts, Indian monsoon mechanism, El Niño, and climate change.",
      htmlContent: `
        <h2>1. Composition & Vertical Layers of the Atmosphere</h2>
        <p>Earth's atmosphere consists of 78% Nitrogen, 21% Oxygen, 0.93% Argon, 0.04% CO<sub>2</sub>, plus variable water vapour and dust particles. Vertically it is stratified by temperature trends:</p>
        <table>
          <thead>
            <tr>
              <th>Layer</th>
              <th>Approx. Altitude</th>
              <th>Temperature Trend &amp; Key Phenomena</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Troposphere</strong></td>
              <td>0 – 13 km (8 km poles, 18 km equator)</td>
              <td>Temp drops <span class="note-formula">6.5&deg;C per km</span> (normal lapse rate); all clouds, rain, cyclones &amp; weather occur here.</td>
            </tr>
            <tr>
              <td><strong>Stratosphere</strong></td>
              <td>13 – 50 km</td>
              <td>Temp rises with height due to <strong>Ozone (O<sub>3</sub>)</strong> absorbing UV; ideal calm zone for jet aircraft.</td>
            </tr>
            <tr>
              <td><strong>Mesosphere</strong></td>
              <td>50 – 80 km</td>
              <td>Coldest layer (&minus;90&deg;C); meteors burn up upon entry.</td>
            </tr>
            <tr>
              <td><strong>Thermosphere / Ionosphere</strong></td>
              <td>80 – 400 km</td>
              <td>Temp rises sharply; electrically charged ions reflect radio waves and create Auroras.</td>
            </tr>
            <tr>
              <td><strong>Exosphere</strong></td>
              <td>&gt; 400 km</td>
              <td>Extremely thin outer fringe merging into space (He, H<sub>2</sub>).</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Weather vs Climate & The Six Climate Controls</h2>
        <p><strong>Weather</strong> is the short-term atmospheric state at a given place and hour; <strong>Climate</strong> is the statistical average of weather patterns over <strong>30+ years</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Six Major Controls of Climate (LAMCOW)</span>
          <ol>
            <li><strong>Latitude:</strong> Equator receives direct overhead rays; insolation decreases poleward.</li>
            <li><strong>Altitude:</strong> Higher elevations are cooler (Shimla vs Ludhiana at same latitude).</li>
            <li><strong>Distance from Sea (Continentality):</strong> Seas moderate coastal temperatures (Mumbai has equable climate vs extreme Delhi).</li>
            <li><strong>Pressure &amp; Wind Systems:</strong> Air flows from High Pressure to Low Pressure, deflected right in the Northern Hemisphere and left in the Southern Hemisphere by the <strong>Coriolis force</strong>.</li>
            <li><strong>Ocean Currents:</strong> Warm currents warm adjacent coasts; cold currents cool &amp; dry them.</li>
            <li><strong>Relief (Topography):</strong> Mountain barriers trigger heavy <strong>orographic rain</strong> on windward slopes and dry <strong>rain-shadow</strong> conditions on leeward slopes!</li>
          </ol>
        </div>

        <h2>3. The Indian Monsoon Mechanism</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">How the Southwest & Northeast Monsoons Work</span>
          <ul>
            <li><strong>Summer (SW Monsoon, June–Sept):</strong> Intense heating over NW India/Thar creates deep low pressure; the ITCZ shifts north; SE Trade Winds cross the Equator, deflect right (Coriolis / Ferrel's Law), pick up Arabian Sea &amp; Bay of Bengal moisture, and strike India as moisture-laden <strong>SW Monsoon winds</strong>.</li>
            <li><strong>Winter (NE Retreating Monsoon, Oct–Dec):</strong> Land cools rapidly, forming high pressure over northern India; dry winds blow land-to-sea (NE Trade Winds), picking up moisture over the Bay of Bengal to bring vital winter rain to <strong>Tamil Nadu (Coromandel Coast)</strong>.</li>
            <li><strong>El Ni&ntilde;o &amp; Jet Streams:</strong> Periodic warming of eastern Pacific waters (El Ni&ntilde;o) often weakens Indian monsoon rainfall, while subtropical westerly jet streams bring winter <em>Western Disturbances</em> (wheat-saving rain) to NW India.</li>
          </ul>
        </div>

        <h2>4. Worked Climate Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 1 — Why Mumbai Receives Over 200 cm Rain While Pune Gets ~70 cm</span>
          <p><strong>Explanation:</strong> Both cities sit near 18–19&deg;N latitude, yet the <strong>Western Ghats</strong> stand between them. Mumbai lies on the <strong>windward side</strong>, forcing moist Arabian Sea winds upward to cool and condense into heavy orographic rain. Pune lies just east on the <strong>leeward rain-shadow side</strong>, where descending air warms and dries out.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 2 — Calculating Temperature Change with Altitude</span>
          <p><strong>Problem:</strong> If sea-level temperature in Chandigarh (altitude ~300 m) is <span class="note-formula">30&deg;C</span>, estimate the temperature in Shimla (altitude ~2300 m) using the normal lapse rate (<span class="note-formula">6.5&deg;C/km</span>).</p>
          <p><strong>Solution:</strong> Elevation difference = <span class="note-formula">2300 &minus; 300 = 2000 m = 2 km</span>. Cooling = <span class="note-formula">2 &times; 6.5 = 13&deg;C</span> &rArr; Shimla temperature &approx; <span class="note-formula">30 &minus; 13 = 17&deg;C</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 3 — Mawsynram vs Thar Desert</span>
          <p><strong>Explanation:</strong> Mawsynram (Meghalaya) funnels moisture-rich Bay of Bengal monsoon winds into steep Khasi hills (&gt;1100 cm/yr rain). By contrast, the Aravalli Range runs <em>parallel</em> to the Arabian Sea monsoon branch, failing to trap moisture over Rajasthan's Thar Desert.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Coriolis Deflection:</strong> Winds deflect to the <strong>right</strong> in the Northern Hemisphere and to the <strong>left</strong> in the Southern Hemisphere—which is why SE trades crossing the Equator become SW monsoons!</li>
            <li><strong>Western Disturbances:</strong> They originate over the Mediterranean Sea (not the Bay of Bengal) and sustain winter Rabi crops like wheat in Punjab and Haryana.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which atmospheric layer contains the ozone shield that absorbs harmful ultraviolet radiation and offers ideal flying conditions for commercial jets?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Troposphere" },
            { id: "b", text: "Stratosphere" },
            { id: "c", text: "Mesosphere" },
            { id: "d", text: "Thermosphere" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The stratosphere (13–50 km) houses the ozone layer and lies above turbulent weather clouds, making it calm for jet aircraft.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why does the Coromandel Coast (Tamil Nadu) receive most of its annual rainfall during October–December rather than June–September?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It lies in the rain-shadow of the Eastern Ghats during SW monsoon, and receives moisture from retreating NE winds crossing the Bay of Bengal" },
            { id: "b", text: "Western Disturbances blow directly from the Arabian Sea in December" },
            { id: "c", text: "The Equator passes directly through Chennai in November" },
            { id: "d", text: "Himalayan glaciers melt mainly in November" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Tamil Nadu lies parallel to the Bay of Bengal branch and in the Western Ghats' rain shadow during summer, but captures moisture picked up by retreating Northeast Monsoon winds over the Bay of Bengal.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Due to the Coriolis effect, moving winds deflect to their left in the Northern Hemisphere.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Under Ferrel's Law, the Coriolis force deflects winds to the right in the Northern Hemisphere and to the left in the Southern Hemisphere.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL factors that explain why coastal Mumbai has a much smaller annual temperature range than inland Delhi:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Water heats up and cools down far more slowly than land (moderating marine influence)" },
            { id: "b", text: "Daily sea and land breezes regulate coastal extremes" },
            { id: "c", text: "Delhi experiences continentality far away from moderating ocean waters" },
            { id: "d", text: "Mumbai is situated at an altitude above 3000 metres" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "High specific heat of ocean water and sea breezes give Mumbai an equable maritime climate, whereas inland Delhi faces continental extremes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which vertical layer of Earth's atmosphere reaches the coldest temperatures (around -90 °C) and causes incoming meteors to burn up upon entry?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Troposphere" },
            { id: "b", text: "Stratosphere" },
            { id: "c", text: "Mesosphere" },
            { id: "d", text: "Exosphere" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Extending from ~50 to 80 km above the stratosphere, the Mesosphere drops to -90 °C and destroys most incoming meteoroids through atmospheric friction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If Chandigarh (altitude ~300 m) records an afternoon temperature of 30 °C, estimate the simultaneous temperature in Shimla (altitude ~2300 m) using the standard tropospheric lapse rate (6.5 °C/km):",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "17 °C" },
            { id: "b", text: "23.5 °C" },
            { id: "c", text: "13 °C" },
            { id: "d", text: "43 °C" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Elevation gain = 2300 - 300 = 2000 m = 2 km. Temperature drop = 2 × 6.5 = 13 °C, giving 30 - 13 = 17 °C.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Mawsynram (Meghalaya, >1100 cm/yr) and Mumbai (>200 cm/yr) receive heavy monsoon rain, whereas western Rajasthan's Thar Desert and Pune (~70 cm/yr) stay far drier. Which topographic control explains both patterns?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "High latitude freezing over Rajasthan" },
            { id: "b", text: "Cold ocean currents off Pune's coastline" },
            { id: "c", text: "Complete absence of wind across northern India" },
            { id: "d", text: "Orographic uplift vs orientation/rain-shadow: Khasi hills and windward Western Ghats force ascent, while Pune lies in the leeward rain-shadow and the Aravallis run parallel to Arabian Sea winds" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Relief barriers intercept moisture on windward slopes (Mawsynram, Mumbai), leaving leeward Pune in a rain-shadow and parallel-aligned Aravallis unable to trap rain over Thar.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Winter Western Disturbances that sustain Rabi wheat crops across Punjab and Haryana originate over the Mediterranean Sea rather than the Bay of Bengal.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Carried eastward by subtropical westerly jet streams from the Mediterranean region, Western Disturbances bring vital winter rainfall to northwest India.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements regarding atmospheric layers, climate controls, and the Indian monsoon:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Weather describes short-term atmospheric state, whereas Climate refers to 30+ year statistical averages" },
            { id: "b", text: "The Thermosphere/Ionosphere contains charged ions that reflect radio waves and produce Auroras" },
            { id: "c", text: "El Niño warming in the eastern Pacific frequently weakens Indian summer monsoon rainfall" },
            { id: "d", text: "Inside the Troposphere, air temperature rises steadily by 6.5 °C per km as altitude increases" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; tropospheric temperature decreases by 6.5 °C/km with altitude (normal lapse rate), not rises.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Early Humans and Beginning of Civilisation",
      description:
        "Ch. 4 — Human evolution and Stone Age transitions (Palaeolithic, Mesolithic, Neolithic), agricultural revolution, Chalcolithic metallurgy, and Bronze Age civilisations (Indus-Sarasvati / Harappan, Mesopotamia, Egypt).",
      htmlContent: `
        <h2>1. From Foragers to Farmers: The Stone Age Transitions</h2>
        <p>For over 99% of human history, bands of hunter-gatherers relied on stone tools, fire, and seasonal migration. Around 10,000 BCE, post-Ice Age warming triggered the <strong>Neolithic Agricultural Revolution</strong>—humanity's shift from food gathering to food production and settled villages.</p>
        <table>
          <thead>
            <tr>
              <th>Phase</th>
              <th>Approx. Time Span</th>
              <th>Tools &amp; Lifestyle</th>
              <th>Indian Archaeological Sites</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Palaeolithic</strong> (Old Stone)</td>
              <td>~2 million – 10,000 BCE</td>
              <td>Rough core/flake handaxes; nomadic hunting-gathering; fire &amp; cave art</td>
              <td>Bhimbetka (MP), Hunsgi, Kurnool caves</td>
            </tr>
            <tr>
              <td><strong>Mesolithic</strong> (Middle Stone)</td>
              <td>10,000 – 7000 BCE</td>
              <td>Tiny sharp <strong>microliths</strong>; semi-settled camps; dog domestication</td>
              <td>Bagor (Rajasthan), Adamgarh (MP)</td>
            </tr>
            <tr>
              <td><strong>Neolithic</strong> (New Stone)</td>
              <td>7000 – 2500 BCE</td>
              <td>Polished stone axes, wheat/barley/rice farming, pottery, weaving, mud-brick huts</td>
              <td>Mehrgarh, Burzahom (pit-houses, Kashmir), Chirand, Daojali Hading</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Why Did Early Civilisations Emerge Along River Valleys?</h2>
        <p>Annual river floods deposited fertile silt for grain surpluses; surplus grain freed artisans, traders, scribes, and administrators to build cities along the <strong>Indus–Sarasvati</strong> (India/Pakistan), <strong>Tigris–Euphrates</strong> (Mesopotamia), <strong>Nile</strong> (Egypt), and <strong>Huang He</strong> (China).</p>

        <h2>3. The Harappan (Indus–Sarasvati) Civilisation (c. 2600–1900 BCE)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Hallmarks of Harappan Urban Planning & Society</span>
          <ul>
            <li><strong>Twin-Zone Layout:</strong> Elevated fortified <strong>Citadel</strong> (Great Bath at Mohenjo-daro, Granaries) and Lower Town laid out on a strict <strong>orthogonal grid</strong> with standardised baked bricks (<span class="note-formula">1 : 2 : 4</span> ratio).</li>
            <li><strong>World-Class Sanitation:</strong> Private brick-paved bathrooms connected via terracotta pipes to covered street drains with inspection manholes.</li>
            <li><strong>Craft, Trade &amp; Maritime Links:</strong> Bronze lost-wax casting ("Dancing Girl"), carnelian beads (Lothal dockyard, Dholavira water reservoirs), steatite seals with undeciphered script, uniform cubical chert weights, and trade with Mesopotamia (<em>Meluhha</em>).</li>
          </ul>
        </div>

        <h2>4. Worked Historical Comparisons & Analyses</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 1 — Dholavira's Water Engineering in Arid Kutch</span>
          <p><strong>Analysis:</strong> Located on Khadir Bet island in Gujarat's Rann of Kutch, Dholavira received scanty rain. Harappan engineers built rock-cut stone reservoirs and check dams across seasonal streams (Manhar and Mansar) to harvest every drop of monsoon runoff—demonstrating sophisticated civic hydrology.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 2 — Harappan Cities vs Mesopotamia</span>
          <p><strong>Comparison:</strong> Mesopotamia featured towering ziggurats and deciphered cuneiform tablets praising warrior kings; Harappan cities lacked monumental royal tombs or war epics, focusing instead on civic equality in drainage, standardised weights, and peaceful trade.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 3 — Why Did Mature Harappan Cities Decline Around 1900 BCE?</span>
          <p><strong>Analysis:</strong> Historians reject a single "invasion" myth; instead, multi-disciplinary evidence points to drying of the Ghaggar–Hakra (Sarasvati) river system, shifts in Indus tributaries, prolonged mega-droughts weakening trade, and gradual ruralisation toward the Ganga valley and Gujarat.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>No Iron in Harappa:</strong> The Harappan Civilisation was a <strong>Bronze Age</strong> (copper + tin) civilisation; iron metallurgy spread widely in India only around 1000 BCE!</li>
            <li><strong>Harappan Script:</strong> Remains <strong>undeciphered</strong>, so all knowledge comes from archaeology and contemporary Mesopotamian records.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which Harappan site in Gujarat is renowned for its tidal brick dockyard facilitating maritime trade with Mesopotamia?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kalibangan" },
            { id: "b", text: "Lothal" },
            { id: "c", text: "Banawali" },
            { id: "d", text: "Rakhigarhi" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Lothal (near the Gulf of Khambhat in Gujarat) featured a massive baked-brick tidal dockyard and bead-making workshops for overseas trade.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What major transition defines the Neolithic Revolution around 7000 BCE in sites like Mehrgarh?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Invention of iron ploughshares and coinage" },
            { id: "b", text: "Shift from nomadic hunting-gathering to agriculture, animal domestication, and permanent villages" },
            { id: "c", text: "Construction of stone pyramids" },
            { id: "d", text: "Use of gunpowder in warfare" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Neolithic Revolution marks the dawn of farming (wheat, barley, rice), domesticated livestock, pottery, and sedentary village life.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Iron tools and weapons were widely used by the citizens of Mohenjo-daro and Harappa during the Mature Harappan phase.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The Harappan Civilisation belonged to the Bronze Age (copper, bronze, stone); iron was unknown to them.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL distinctive features of Mature Harappan urban planning:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Covered street drains connected to household bathrooms" },
            { id: "b", text: "Standardised baked bricks with a 1 : 2 : 4 thickness-width-length ratio" },
            { id: "c", text: "Grid-pattern streets intersecting at right angles" },
            { id: "d", text: "Deciphered alphabetical manuscripts written on paper" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Harappan cities excelled in covered drainage, standardised bricks, and orthogonal grid streets. Their short pictographic script remains undeciphered.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Stone Age transition is characterised by tiny, sharp microlith tools, semi-settled camps (e.g., Bagor and Adamgarh), and early dog domestication?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Palaeolithic (Old Stone Age)" },
            { id: "b", text: "Mesolithic (Middle Stone Age)" },
            { id: "c", text: "Neolithic (New Stone Age)" },
            { id: "d", text: "Iron Age" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Spanning roughly 10,000–7000 BCE, the Mesolithic bridged Palaeolithic handaxes and Neolithic farming villages with fine microlith blades and animal taming.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did Harappan engineers at arid Dholavira (Khadir Bet, Gujarat) secure year-round water, and by what name did Mesopotamian texts refer to the Harappan trade region?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Desalination plants; Sumer" },
            { id: "b", text: "Deep iron boreholes; Babylon" },
            { id: "c", text: "Rock-cut stone reservoirs and check dams across seasonal Manhar and Mansar streams; Meluhha" },
            { id: "d", text: "Aqueducts piped from the Ganga river; Magadha" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Dholavira showcased brilliant arid hydrology via stepped stone reservoirs capturing monsoon runoff, and Mesopotamian cuneiform records traded with 'Meluhha'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Contemporary historians reject attributing the decline of Mature Harappan cities (~1900 BCE) solely to a single sudden military invasion. Reason (R): Archaeological and climatic records indicate gradual drying of the Ghaggar–Hakra (Sarasvati) river, shifting Indus tributaries, prolonged droughts weakening trade, and rural migration eastward and southward.",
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
            "Evidence across hydrology, palaeoclimate, and settlement shifts confirms environmental and economic stress drove gradual de-urbanisation rather than one invasion.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The Harappan pictographic script preserved on steatite seals has been completely deciphered and translated into modern Sanskrit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The short Harappan script remains undeciphered today, so reconstruction relies on material archaeology and Mesopotamian records.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL verified archaeological findings across prehistoric India and the Harappan Civilisation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bhimbetka (MP) preserves Palaeolithic cave art, while Burzahom (Kashmir) features Neolithic pit-houses" },
            { id: "b", text: "Bronze lost-wax casting produced the iconic 'Dancing Girl' statuette at Mohenjo-daro" },
            { id: "c", text: "Harappan commerce used uniform cubical chert weights and carnelian bead workshops" },
            { id: "d", text: "Harappan cities built massive pyramid tombs glorifying conquering pharaohs" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are authentic findings; monumental royal tombs and warrior epics characterised Egypt/Mesopotamia rather than Harappan civic planning.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "State and Society up to 1000 CE",
      description:
        "Ch. 5 — From Janapadas and Mahajanapadas to the Mauryan Empire (Ashoka's Dhamma), Post-Mauryan trade & Silk Route, Gupta Golden Age, Pallavas, Chalukyas, Cholas, and cultural synthesis.",
      htmlContent: `
        <h2>1. Rise of Mahajanapadas & The Mauryan Empire (600–185 BCE)</h2>
        <p>Clearance of Gangetic forests with <strong>iron tools</strong> and wet-paddy agriculture generated large agrarian surpluses, transforming tribal <em>janapadas</em> into sixteen territorial <strong>Mahajanapadas</strong> (both monarchies like Magadha and republics/<em>gana-sanghas</em> like Vajji). Simultaneously, Jainism (Mahavira) and Buddhism (Gautama Buddha) questioned ritual hierarchy and championed ethical conduct (<em>ahimsa</em>).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Mauryan Statecraft & Ashoka's Dhamma</span>
          <ul>
            <li><strong>Chandragupta Maurya &amp; Kautilya (321 BCE):</strong> Unified most of the subcontinent from Pataliputra; Kautilya's <em>Arthashastra</em> detailed taxation, espionage, and welfare governance.</li>
            <li><strong>Ashoka (268–232 BCE):</strong> Shocked by the bloodshed of the Kalinga War, Ashoka embraced <strong>Dhamma</strong>—non-violence, religious tolerance, respect for elders, and welfare clinics for humans and animals—inscribed across pillars in Prakrit (Brahmi script).</li>
          </ul>
        </div>

        <h2>2. Major Indian Polities & Cultural Milestones (300 BCE – 1000 CE)</h2>
        <table>
          <thead>
            <tr>
              <th>Dynasty / Era</th>
              <th>Key Rulers &amp; Regions</th>
              <th>Governance, Economy &amp; Cultural Legacy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Satavahanas &amp; Sangam Kingdoms</strong></td>
              <td>Gautamiputra Satakarni; Cheras, Cholas, Pandyas</td>
              <td>Indo-Roman maritime spice trade (Muziris, Arikamedu); classical Tamil Sangam literature; Rock-cut Karle &amp; Amaravati stupas.</td>
            </tr>
            <tr>
              <td><strong>Kushanas</strong></td>
              <td>Kanishka (1st–2nd c. CE)</td>
              <td>Controlled Silk Route nodes; issued pure gold coins; patronised Mahayana Buddhism &amp; Gandhara/Mathura art.</td>
            </tr>
            <tr>
              <td><strong>Gupta Empire</strong> ("Classical Age")</td>
              <td>Samudragupta, Chandragupta II (320–550 CE)</td>
              <td>Aryabhata (zero, decimal place value, Earth's rotation), Kalidasa (<em>Abhijnanashakuntalam</em>), Iron Pillar at Mehrauli, Ajanta murals, Nalanda University.</td>
            </tr>
            <tr>
              <td><strong>Vardhanas, Chalukyas &amp; Pallavas</strong></td>
              <td>Harshavardhana (Kannauj), Pulakeshin II (Badami), Narasimhavarman I</td>
              <td>Xuanzang's travelogue; structural shore temples at Mahabalipuram and cave shrines at Badami/Ellora.</td>
            </tr>
            <tr>
              <td><strong>Rashtrakutas, Palas &amp; Imperial Cholas</strong></td>
              <td>Tripartite struggle for Kannauj; Rajaraja I Chola (985–1014 CE)</td>
              <td>Kailasa monolithic temple (Ellora); Chola village self-government (<em>Ur, Sabha</em> at Uttaramerur), Brihadisvara Temple (Thanjavur), SE Asian naval trade.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Social Structure, Guilds (Shrenis) & Knowledge Networks</h2>
        <p>Artisans and merchants organised into powerful guilds called <strong>Shrenis</strong> that functioned as banks, regulated quality, and endowed monasteries and temples. Meanwhile, <strong>Nalanda</strong> and <strong>Takshashila</strong> drew scholars from China, Korea, and Central Asia to study medicine (Charaka, Sushruta), astronomy, and philosophy.</p>

        <h2>4. Worked Historical Analyses</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 1 — Uttaramerur Inscriptions & Local Democracy</span>
          <p><strong>Analysis:</strong> 10th-century Chola inscriptions at Uttaramerur (Tamil Nadu) record how village <em>Sabha</em> committees for irrigation, gardens, and justice were chosen by drawing palm-leaf tickets (<em>Kudavolai</em>) from eligible, literate, non-corrupt residents—showing deep roots of local self-governance in India.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 2 — Why Did Ashoka Communicate in Prakrit Rather Than Sanskrit?</span>
          <p><strong>Analysis:</strong> Ashoka wanted ordinary farmers, traders, and soldiers across his vast empire to read and practise Dhamma directly. Therefore, his edicts used local spoken <strong>Prakrit</strong> in Brahmi (plus Kharoshthi, Greek, and Aramaic in the northwest).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 3 — Metallurgy & Science in the Gupta Era</span>
          <p><strong>Analysis:</strong> The 4th-century rust-resistant <strong>Iron Pillar of Mehrauli</strong> (high phosphorus content forming a protective passive film) and Aryabhata's calculation of &pi; (&approx; 3.1416) and solar/lunar eclipse explanations demonstrate world-leading scientific maturity.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Ashoka's Dhamma was NOT a sectarian religion:</strong> It did not impose Buddhist monastic vows; it was a universal civic ethic encouraging harmony among Brahmanas, Shramanas, and all communities.</li>
            <li><strong>Gana-Sanghas vs Monarchies:</strong> Not all ancient Indian states were hereditary kingdoms—Vajji and Malla were early oligarchic republics ruled by assemblies!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which historical event transformed Emperor Ashoka into a champion of Dhamma and non-violent governance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Battle of Hydaspes" },
            { id: "b", text: "The Kalinga War" },
            { id: "c", text: "Tripartite Struggle for Kannauj" },
            { id: "d", text: "Gupta conquest of Bengal" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Witnessing the immense death and suffering after the Kalinga War (~261 BCE) deeply moved Ashoka to renounce military conquest (Bherighosha) for ethical governance (Dhammaghosha).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The famous Uttaramerur inscriptions detailing democratic village Sabha committees belong to which South Indian dynasty?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Satavahanas" },
            { id: "b", text: "Cholas" },
            { id: "c", text: "Kushanas" },
            { id: "d", text: "Guptas" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The 10th-century Uttaramerur inscriptions under Parantaka I Chola detail the Kudavolai lot system for selecting village committee members.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "All sixteen Mahajanapadas of 6th-century BCE India were hereditary monarchies with no republican assemblies.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Several Mahajanapadas—most notably Vajji (Vaishali) and Malla—were Gana-Sanghas (republican assemblies) where leaders governed collectively.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL major achievements associated with the Gupta period (c. 320–550 CE):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Aryabhata's advances in decimal place value, astronomy, and eclipse theory" },
            { id: "b", text: "Rust-resistant Mehrauli Iron Pillar" },
            { id: "c", text: "Kalidasa's Sanskrit plays and poetry" },
            { id: "d", text: "Construction of the Great Bath of Mohenjo-daro" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Aryabhata, Kalidasa, and the Mehrauli Iron Pillar belong to the Gupta classical age; the Great Bath belongs to the much earlier Harappan Civilisation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What vital economic and civic functions did artisan and merchant guilds known as Shrenis perform in Indian cities up to 1000 CE?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only fighting border wars as mercenaries" },
            { id: "b", text: "Outlawing all foreign maritime trade" },
            { id: "c", text: "Operating as craft banks, regulating product standards, and endowing monasteries and temples" },
            { id: "d", text: "Selecting Mauryan emperors by lottery" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Shrenis organised weavers, potters, and merchants, accepted deposits, maintained quality norms, and funded public religious endowments.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Emperor Ashoka compose his Dhamma inscriptions primarily in local spoken Prakrit (in Brahmi script, plus Kharoshthi, Greek, and Aramaic in the northwest) rather than courtly Sanskrit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "So ordinary farmers, artisans, and soldiers across his vast empire could directly understand and practise ethical Dhamma" },
            { id: "b", text: "Because Sanskrit grammar did not exist before 500 CE" },
            { id: "c", text: "Because stone carvers could not carve Devanagari vowels" },
            { id: "d", text: "Because Greek merchants ruled Pataliputra" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ashoka wanted direct communication with ordinary subjects rather than limiting his civic message to scholars.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: 10th-century Chola inscriptions at Uttaramerur describe village Sabha committees selected via Kudavolai (palm-leaf ticket drawing) with strict literacy and anti-corruption rules, while 6th-century BCE north India hosted republican gana-sanghas like Vajji. What do both examples demonstrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "That ancient India knew only absolute hereditary autocracy" },
            { id: "b", text: "That Chola villages banned written records" },
            { id: "c", text: "That Vajji was a maritime colony in Southeast Asia" },
            { id: "d", text: "Deep indigenous traditions of assembly deliberation, accountability, and rule-bound local self-governance across India" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Both northern oligarchic republics (gana-sanghas) and southern Chola Sabhas show structured participatory governance centuries before modern democracies.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Emperor Ashoka's Dhamma imposed compulsory Buddhist monastic vows on every citizen and prohibited other philosophical sects.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Ashoka's Dhamma was a non-sectarian civic ethic promoting non-violence, mutual respect among Brahmanas and Shramanas, and welfare.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL historically accurate milestones between 300 BCE and 1000 CE:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kushana ruler Kanishka controlled Silk Route trade nodes, issued gold coins, and patronised Gandhara/Mathura art" },
            { id: "b", text: "Chola king Rajaraja I built the Brihadisvara Temple at Thanjavur and expanded naval trade" },
            { id: "c", text: "Rashtrakuta patronage produced the monolithic rock-cut Kailasa temple at Ellora" },
            { id: "d", text: "Chinese pilgrim Xuanzang visited the court of Chandragupta Maurya in 321 BCE" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; Xuanzang visited India in the 7th century CE during Harshavardhana's reign (not 321 BCE).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Democracy",
      description:
        "Ch. 6 — Meaning and core principles of democracy, direct vs representative democracy, rule of law, fundamental rights, constitutionalism, and arguments for & challenges to democracy.",
      htmlContent: `
        <h2>1. What Makes a Government Truly Democratic?</h2>
        <p>From the Greek <em>demos</em> (people) + <em>kratos</em> (power), <strong>democracy</strong> is a system of government in which rulers are freely elected by citizens and remain accountable to them. Mere elections do not make a country democratic—authoritarian regimes sometimes hold rigged polls! A genuine democracy requires four pillars:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Pillars of Substantive Democracy</span>
          <ol>
            <li><strong>Sovereign Elected Rulers:</strong> Major policy decisions are taken by representatives elected by the people, not unelected generals or monarchs.</li>
            <li><strong>Free &amp; Fair Competition:</strong> Voters enjoy genuine multi-party choices and real chances to peacefully vote incumbents out of power.</li>
            <li><strong>Political Equality (One Person, One Vote, One Value):</strong> Universal adult franchise regardless of caste, gender, wealth, or religion.</li>
            <li><strong>Rule of Law &amp; Constitutional Rights:</strong> Even an elected majority cannot violate Fundamental Rights, silence independent media/courts, or persecute minorities.</li>
          </ol>
        </div>

        <h2>2. Comparing Forms of Government</h2>
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Source of Authority</th>
              <th>Citizen Rights &amp; Accountability</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Representative Democracy</strong></td>
              <td>Citizens via periodic elections</td>
              <td>Constitutional rights, free press, independent judiciary</td>
              <td>India, USA, France, Japan</td>
            </tr>
            <tr>
              <td><strong>Direct Democracy</strong></td>
              <td>Citizens vote directly on laws</td>
              <td>Referendums, initiatives, Gram Sabhas in villages</td>
              <td>Switzerland cantons; India's Gram Sabha</td>
            </tr>
            <tr>
              <td><strong>Absolute Monarchy / Dictatorship</strong></td>
              <td>Hereditary king / Military or single-party ruler</td>
              <td>No binding elections; dissent restricted; no independent check on power</td>
              <td>Historical autocracies / military juntas</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Why Democracy? Strengths vs Real-World Challenges</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Strengths & Challenges</span>
          <ul>
            <li><strong>Why Democracy Excels:</strong> More accountable during famines/crises; improves quality of decision-making through parliamentary debate; resolves social diversity peacefully; enhances human <strong>dignity</strong>; allows peaceful self-correction of mistakes.</li>
            <li><strong>Ongoing Challenges:</strong> Delay in consensus, money/muscle power in politics, social-economic inequality, populism, and citizen apathy (low voter turnout).</li>
          </ul>
        </div>

        <h2>4. Worked Constitutional Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 1 — Why Amartya Sen Linked Democracy to Famine Prevention</span>
          <p><strong>Analysis:</strong> Nobel laureate Amartya Sen observed that independent democratic India—despite severe poverty—never suffered a catastrophic famine like China's 1958–61 Great Leap Forward famine (30+ million deaths). Why? Opposition parties, a free press, and upcoming elections force democratic governments to rush food relief immediately!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 2 — Majority Rule vs Majoritarianism</span>
          <p><strong>Analysis:</strong> If 60% of a legislature passes a law stripping a 10% linguistic minority of their schools and voting rights, is that democratic? <strong>No!</strong> Constitutional democracy requires <em>majority decision-making within constitutional limits</em> that protect minority rights and equality before the law.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 3 — Gram Sabha as Direct Democracy in India</span>
          <p><strong>Analysis:</strong> While India's Parliament and State Assemblies practise <em>representative</em> democracy due to population scale, every adult voter in a village is directly a member of the <strong>Gram Sabha</strong> (73rd Amendment), approving budgets and social audits face-to-face.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Elections alone &ne; Democracy:</strong> Holding sham single-party or military-controlled elections without press freedom and opposition safety is <em>electoral authoritarianism</em>, not democracy.</li>
            <li><strong>Rule of Law:</strong> Means no individual—not even a Prime Minister or President—stands above the Constitution.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which scenario violates the core democratic principle of 'Rule of Law and Constitutional Limits' even though elections are held?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "An independent Supreme Court strikes down an unconstitutional parliamentary law" },
            { id: "b", text: "An elected majority shuts down all opposition newspapers and arrests judges who rule against the government" },
            { id: "c", text: "Citizens criticise a government tax policy in peaceful street marches" },
            { id: "d", text: "An incumbent prime minister peacefully transfers power after losing an election" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Silencing opposition media and punishing independent judges destroys the rule of law, free competition, and constitutional checks—even if the ruler originally won an election.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In India, which institution operates closest to 'direct democracy' where every registered adult citizen participates personally rather than through an elected intermediary?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lok Sabha" },
            { id: "b", text: "Rajya Sabha" },
            { id: "c", text: "Gram Sabha" },
            { id: "d", text: "Election Commission" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Gram Sabha comprises all registered adult voters of a Panchayat area, enabling direct citizen voting on local development plans and audits.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If a country holds regular elections, it automatically qualifies as a genuine democracy regardless of whether opposition parties are allowed to campaign freely.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Genuine democracy requires free and fair multi-party competition, press freedom, and equal voting value—not merely a voting ritual.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL strong arguments explaining why democracy is considered superior to non-democratic regimes:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It enhances the political equality and dignity of every citizen" },
            { id: "b", text: "Public debate and free media force governments to respond faster to crises" },
            { id: "c", text: "Citizens can peacefully correct poor policies by voting leaders out" },
            { id: "d", text: "It guarantees instant economic growth with zero disagreements" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Democracy ensures dignity, accountability, and peaceful self-correction, though debate can make decisions slower and does not guarantee instant wealth.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does constitutional 'majority rule' differ fundamentally from oppressive 'majoritarianism'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Majority rule allows winning parties to cancel all future elections" },
            { id: "b", text: "Majoritarianism protects minority languages better than constitutions" },
            { id: "c", text: "Majority rule operates within constitutional limits protecting Fundamental Rights and minorities, whereas majoritarianism ignores minority rights" },
            { id: "d", text: "Both terms have identical meaning in Political Science" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A 60% legislative majority cannot legitimately strip a 10% minority of schools, speech, or voting equality; constitutional limits protect every citizen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Nobel laureate Amartya Sen point out that democratic India avoided catastrophic famines like China's 1958–61 Great Leap Forward famine despite comparable poverty?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because India never experienced droughts after 1947" },
            { id: "b", text: "Because free media, active opposition parties, and upcoming elections pressure democratic rulers to deliver rapid food relief" },
            { id: "c", text: "Because India practised absolute hereditary monarchy" },
            { id: "d", text: "Because citizens were banned from reporting crop failures" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Political accountability through independent journalism and electoral competition prevents rulers from ignoring severe distress.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): In India, even an elected Prime Minister or Parliament cannot lawfully violate Fundamental Rights or ignore Supreme Court rulings striking down unconstitutional acts. Reason (R): Substantive democracy requires the Rule of Law and Constitutionalism, placing the Constitution supreme above every ruler.",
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
            "Rule of Law ensures no leader stands above constitutional checks, preventing elected autocracy.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Because democracies allow noisy parliamentary debate and peaceful leadership transitions, they always guarantee faster immediate economic growth than every authoritarian regime.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Democracy excels in dignity, accountability, and crisis responsiveness, though consensus-building takes time and does not automatically yield faster short-term GDP growth.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements concerning democratic pillars, direct participation, and real-world challenges:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Universal Adult Franchise enforces 'One Person, One Vote, One Value' across all social groups" },
            { id: "b", text: "Money power, muscle power, populism, and low voter turnout remain ongoing democratic challenges" },
            { id: "c", text: "Swiss cantons and India's village Gram Sabhas incorporate direct citizen voting on local decisions" },
            { id: "d", text: "Single-party military polls where opposition candidates are jailed constitute substantive democracy" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; sham single-party or military polls represent electoral authoritarianism, not genuine democracy.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Elections",
      description:
        "Ch. 7 — Why elections are essential, India's electoral system (constituencies, reserved seats, FPTP vs Proportional Representation), Universal Adult Franchise, Election Commission of India (Art. 324), Model Code of Conduct, and electoral reforms.",
      htmlContent: `
        <h2>1. Why Do We Need Elections? Electoral Democracy in India</h2>
        <p>In a country of 1.4+ billion citizens, direct assembly of all voters is impossible; elections let citizens choose lawmakers, evaluate government performance, and peacefully replace leaders. India's Lok Sabha has <strong>543 territorial constituencies</strong>, each electing one Member of Parliament (MP) using the <strong>First-Past-The-Post (FPTP)</strong> system—the candidate securing the highest number of valid votes wins.</p>

        <h2>2. FPTP vs Proportional Representation & Reserved Constituencies</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>First-Past-The-Post (FPTP)</th>
              <th>Proportional Representation (PR)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>How Winners Are Chosen</td>
              <td>Country divided into single-member constituencies; highest vote-getter wins (even &lt; 50%)</td>
              <td>Seats allocated to parties strictly in proportion to national/regional vote share</td>
            </tr>
            <tr>
              <td>Voter Choice</td>
              <td>Voters know their specific local MP/MLA personally</td>
              <td>Voters usually choose a party list rather than a single local representative</td>
            </tr>
            <tr>
              <td>Use in India</td>
              <td>Lok Sabha &amp; State Vidhan Sabhas</td>
              <td>Rajya Sabha &amp; Presidential elections (Single Transferable Vote variant)</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Reserved Constituencies:</strong> To guarantee fair voice to historically marginalised groups without creating divisive separate electorates, the Constitution reserves <strong>84 Lok Sabha seats for Scheduled Castes (SC)</strong> and <strong>47 seats for Scheduled Tribes (ST)</strong>—only SC/ST candidates may contest, while <em>all</em> voters in that constituency vote! (And the <em>Nari Shakti Vandan Adhiniyam</em> 2023 provides 33% reservation for women in Lok Sabha &amp; State Assemblies upon implementation.)</p>

        <h2>3. The Election Commission of India (ECI) & Electoral Process</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Article 324 — Independent Guardian of Free & Fair Polls</span>
          <ul>
            <li><strong>Universal Adult Franchise:</strong> Under Article 326 (61st Amendment, 1988), every citizen aged <strong>18+</strong> has one vote of equal value.</li>
            <li><strong>Step-by-Step Election Cycle:</strong> Electoral Roll update &amp; EPIC/Voter ID &rarr; Announcement of Schedule &amp; immediate enforcement of <strong>Model Code of Conduct (MCC)</strong> &rarr; Nominations &amp; Scrutiny &rarr; Campaigning (stops 48 hours before polling) &rarr; Polling via <strong>EVM + VVPAT</strong> (paper trail audit) &rarr; Counting &amp; Declaration.</li>
            <li><strong>ECI Powers:</strong> Completely independent of the ruling government; transfers biased officials, bans hate speech/bribery, orders repolls if booth capturing occurs, and regulates party symbols.</li>
          </ul>
        </div>

        <h2>4. Worked Electoral Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 1 — Calculating an FPTP Winner vs Absolute Majority</span>
          <p><strong>Scenario:</strong> In Constituency X, 1,00,000 valid votes are cast among 4 candidates: A gets 38,000; B gets 32,000; C gets 20,000; D gets 10,000. Who wins under FPTP?</p>
          <p><strong>Analysis:</strong> Candidate A wins with <strong>38%</strong> (plurality, not &gt;50% majority) because A secured more votes than any single rival. Critics note 62% voted for other candidates, while supporters praise FPTP for simplicity and stable governments.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 2 — Model Code of Conduct (MCC) Violation Check</span>
          <p><strong>Scenario:</strong> Two weeks before polling, a state minister announces a brand-new free laptop scheme at an official government office and uses state helicopters for party rallies. Is this allowed?</p>
          <p><strong>Analysis:</strong> <strong>No!</strong> Once the ECI announces election dates, the Model Code of Conduct prohibits ruling ministers from announcing new financial grants/schemes or using official machinery/vehicles for partisan campaigning.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 3 — Why VVPAT Was Added to EVMs</span>
          <p><strong>Analysis:</strong> When a voter presses a button on an Electronic Voting Machine (EVM), the <strong>Voter Verifiable Paper Audit Trail (VVPAT)</strong> printer displays a paper slip for 7 seconds behind glass showing the candidate's name and symbol before dropping into a sealed box—combining electronic speed with auditable physical verification.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Reserved Constituencies &ne; Separate Electorates:</strong> In reserved constituencies, <em>all</em> registered residents of every community vote together; only the candidate's eligibility is reserved.</li>
            <li><strong>Voting Age vs Contesting Age:</strong> Voting age in India is <strong>18 years</strong>, whereas minimum age to contest Lok Sabha/Assembly elections is <strong>25 years</strong> (30 for Rajya Sabha).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Under which Constitutional Article is the independent Election Commission of India vested with the superintendence, direction, and control of elections?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Article 324" },
            { id: "b", text: "Article 370" },
            { id: "c", text: "Article 21" },
            { id: "d", text: "Article 356" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Article 324 of the Indian Constitution establishes the Election Commission of India as an autonomous body to ensure free and fair elections.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the minimum age required for an Indian citizen to vote in Lok Sabha elections vs to contest as a Lok Sabha candidate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "21 years to vote; 25 years to contest" },
            { id: "b", text: "18 years to vote; 25 years to contest" },
            { id: "c", text: "18 years to vote; 21 years to contest" },
            { id: "d", text: "25 years to vote; 30 years to contest" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Following the 61st Constitutional Amendment, voting age is 18 years, while minimum age to stand for Lok Sabha/Vidhan Sabha is 25 years.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In an SC/ST reserved Lok Sabha constituency, only voters belonging to that Scheduled Caste or Scheduled Tribe are permitted to cast their ballots.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. India abolished separate electorates; all adult voters residing in a reserved constituency cast votes jointly, though candidates must belong to the reserved category.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL features that safeguard fairness in Indian elections:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Model Code of Conduct barring ruling parties from misusing government funds during campaigns" },
            { id: "b", text: "VVPAT paper trail slips verifying EVM vote recording" },
            { id: "c", text: "Mandatory disclosure of candidates' assets, liabilities, and criminal records" },
            { id: "d", text: "Allowing open campaigning inside polling booths on election morning" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "MCC, VVPAT audits, and candidate affidavits protect electoral integrity. Campaigning stops 48 hours before polling closes and is strictly banned near polling booths.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does Proportional Representation (PR) differ from First-Past-The-Post (FPTP) in allocating legislative seats?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "In PR, voters elect only military governors" },
            { id: "b", text: "FPTP allocates seats strictly according to a party's national percentage" },
            { id: "c", text: "Both systems require every winner to earn over 75% of votes" },
            { id: "d", text: "In PR, seats reflect parties' proportional vote shares, whereas FPTP awards each single-member seat to its highest vote-getter" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "India uses FPTP for Lok Sabha and Vidhan Sabhas (clear local MP/MLA link) and PR/Single Transferable Vote variants for Rajya Sabha and Presidential polls.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Constituency X under India's Lok Sabha FPTP system, 1,00,000 valid votes are split among 4 candidates: A gets 38,000, B gets 32,000, C gets 20,000, and D gets 10,000. Who wins, and how is this margin described?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Run-off between A and B is mandatory" },
            { id: "b", text: "Candidate A wins with 38%—a plurality (highest vote count) rather than an absolute >50% majority" },
            { id: "c", text: "No candidate wins because nobody crossed 50,000 votes" },
            { id: "d", text: "Candidate A wins an absolute 62% majority" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Under FPTP, winning requires only more votes than any single opponent (plurality), even if 62% of voters picked other candidates.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Two weeks before polling after election dates are announced, a state minister announces a brand-new free laptop scheme at a government office and flies to partisan rallies in a state helicopter. Which rule is violated, and who can intervene?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Violates the Model Code of Conduct (MCC); the independent Election Commission under Article 324 can restrain the scheme and act against misuse of official machinery" },
            { id: "b", text: "Violates no rule because ruling ministers are exempt from MCC" },
            { id: "c", text: "Violates only Municipal tax bylaws enforced by private banks" },
            { id: "d", text: "Violates the VVPAT 7-second display timer" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Once elections are announced, the MCC prohibits announcing new financial inducements or abusing state vehicles/offices for party campaigning.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In Indian elections, public campaigning continues inside polling stations until voting concludes, and EVMs operate without any physical paper audit slip.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Public campaigning halts 48 hours before polling ends, and VVPAT prints a verifiable paper slip displaying the candidate name and symbol for 7 seconds before sealing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate constitutional and numerical facts about Indian elections:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Lok Sabha has 543 territorial constituencies, with 84 seats reserved for SCs and 47 for STs" },
            { id: "b", text: "The 61st Amendment (1988) lowered India's Universal Adult Franchise voting age to 18 years" },
            { id: "c", text: "Minimum contesting age is 25 years for Lok Sabha and 30 years for Rajya Sabha" },
            { id: "d", text: "Rajya Sabha MPs and the President of India are elected via direct FPTP plurality" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are exact; Rajya Sabha and Presidential elections use Proportional Representation (Single Transferable Vote).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Building Blocks in Economics: The Problem of Choice",
      description:
        "Ch. 8 — Unlimited wants vs scarce resources, opportunity cost, Production Possibility Frontier (PPF), central economic problems (What, How, For Whom), and economic systems (Market, Planned, Mixed).",
      htmlContent: `
        <h2>1. The Fundamental Economic Problem: Scarcity & Choice</h2>
        <p>Economics begins with a universal truth: human <strong>wants are unlimited</strong>, whereas productive <strong>resources</strong> (land, labour, capital, entrepreneurship) are <strong>scarce</strong> and have alternative uses. Because we cannot have everything simultaneously, every individual, business, and nation must make <strong>choices</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Opportunity Cost — The True Cost of Any Choice</span>
          <p><strong>Opportunity Cost</strong> is the value of the <strong>next best alternative foregone</strong> when making a choice. Studying two hours for Science costs you the 2 hours of cricket or coding you gave up; building a highway on fertile land costs the wheat harvest that land could have grown.</p>
        </div>

        <h2>2. Production Possibility Frontier (PPF) & Central Problems</h2>
        <p>A <strong>Production Possibility Frontier (PPF)</strong> maps the maximum combinations of two goods an economy can produce using all available resources and technology efficiently:</p>
        <ul>
          <li><strong>Points ON the PPF curve:</strong> Productive efficiency—increasing Good A requires sacrificing some Good B (opportunity cost).</li>
          <li><strong>Points INSIDE the PPF:</strong> Unemployment or inefficient resource use.</li>
          <li><strong>Points OUTSIDE the PPF:</strong> Unattainable with current resources; requires economic growth (better technology, skilled workforce, new capital) to shift the PPF outward.</li>
        </ul>

        <h3>Three Central Problems & Economic Systems</h3>
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Who Decides What, How &amp; For Whom?</th>
              <th>Strengths &amp; Risks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Market (Capitalist)</strong></td>
              <td>Private firms &amp; consumers via price signals &amp; profit</td>
              <td>High innovation &amp; efficiency; risks inequality and under-provision of public goods (parks, streetlights)</td>
            </tr>
            <tr>
              <td><strong>Command (Planned)</strong></td>
              <td>Central government planning board</td>
              <td>Focuses on basic equality &amp; public targets; risks shortages, low incentives, and bureaucracy</td>
            </tr>
            <tr>
              <td><strong>Mixed Economy</strong> (India)</td>
              <td>Coexistence of private markets + government public sector &amp; regulation</td>
              <td>Balances private enterprise efficiency with social welfare, healthcare, infrastructure &amp; anti-monopoly rules</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Economic Decision Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 1 — Calculating Opportunity Cost</span>
          <p><strong>Scenario:</strong> A farmer owns 5 acres that can yield either <span class="note-formula">100 quintals of wheat</span> (profit ₹2,00,000), <span class="note-formula">80 quintals of mustard</span> (profit ₹2,40,000), or <span class="note-formula">120 quintals of maize</span> (profit ₹1,60,000). She chooses mustard. What is her opportunity cost?</p>
          <p><strong>Solution:</strong> Her opportunity cost is NOT the sum of both rejected crops—it is ONLY the <strong>next best alternative foregone</strong>, i.e., <strong>100 quintals of wheat (₹2,00,000)</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 2 — PPF Trade-off & Marginal Opportunity Cost</span>
          <p><strong>Scenario:</strong> An island produces Laptops (L) and Bicycles (B): Option A (0L, 100B), Option B (10L, 90B), Option C (20L, 70B), Option D (30L, 40B), Option E (40L, 0B).</p>
          <p><strong>Analysis:</strong> Moving from A &rarr; B gives 10 laptops at a cost of 10 bicycles (1 bicycle/laptop). Moving from C &rarr; D gives 10 more laptops at a cost of 30 bicycles (3 bicycles/laptop). Notice <strong>increasing opportunity cost</strong> because resources specialised for bicycles are less suited for laptops, giving the PPF its concave outward-bowed shape!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Problem 3 — What, How, and For Whom in Action</span>
          <p><strong>Analysis:</strong> An Indian textile firm chooses organic cotton shirts over polyester (<strong>What</strong>), picks semi-automated looms balancing jobs and cost (<strong>How</strong>), and sells budget uniforms to schools while exporting luxury linen abroad (<strong>For Whom</strong>).</p>
        </div>

        <h2>4. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Scarcity &ne; Poverty:</strong> Even the richest billionaire faces scarcity of time (24 hours/day) and must incur opportunity costs!</li>
            <li><strong>Opportunity Cost includes only the single best foregone choice</strong>, never all possible alternatives added together.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Riya has 3 hours free on Sunday. She values coding practice at ₹500, reading a novel at ₹350, and watching TV at ₹150. If she chooses coding practice, what is her opportunity cost?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Reading the novel (₹350)" },
            { id: "b", text: "Reading the novel + Watching TV (₹500)" },
            { id: "c", text: "Watching TV (₹150)" },
            { id: "d", text: "Zero, because coding was her top choice" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Opportunity cost equals the single next-best foregone alternative—reading the novel valued at ₹350.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a Production Possibility Frontier (PPF), a point lying strictly INSIDE the curve indicates:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Unattainable output beyond current technology" },
            { id: "b", text: "Full employment and maximum efficiency" },
            { id: "c", text: "Underutilisation or unemployment of available resources" },
            { id: "d", text: "Zero opportunity cost for both goods" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Any point inside the PPF means the economy is failing to use all resources efficiently—more of both goods could be produced without sacrifice.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Scarcity exists only in developing economies and disappears completely in high-income nations.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Scarcity is universal because human wants grow endlessly while time, land, capital, and natural resources remain finite in every society.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct statements about economic choice and India's mixed economy:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Every society must answer What to produce, How to produce, and For whom to produce" },
            { id: "b", text: "Improved technology and education shift the PPF outward" },
            { id: "c", text: "India combines private market enterprise with public infrastructure and welfare regulation" },
            { id: "d", text: "Opportunity cost is always measured exclusively in money, never in time or goods" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are fundamental microeconomic truths. Opportunity cost can be measured in hours, crops, grades, or goods—not only money.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which three central economic questions must every society solve because productive resources are scarce and have alternative uses?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Where to hide gold, When to close banks, Who owns oceans" },
            { id: "b", text: "How to eliminate taxes, Why prices rise, When to print notes" },
            { id: "c", text: "What to produce, How to produce, and For Whom to produce" },
            { id: "d", text: "Why to avoid trade, How to ban technology, What to hoard" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Scarcity forces every Market, Command, or Mixed economy to decide output mix (What), production techniques (How), and distribution (For Whom).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An island's Production Possibility Frontier (PPF) for Laptops (L) and Bicycles (B) includes options A(0L, 100B), B(10L, 90B), C(20L, 70B), D(30L, 40B), and E(40L, 0B). What is the opportunity cost of moving from C to D, and why does it rise compared to A -> B?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 bicycles; constant opportunity cost" },
            { id: "b", text: "30 bicycles (3 per laptop); resources specialised for bicycles are poorly suited to laptops, bowing the PPF outward" },
            { id: "c", text: "70 bicycles; zero scarcity" },
            { id: "d", text: "40 bicycles; linear straight-line PPF" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "A -> B sacrifices 10 bicycles for 10 laptops (1:1), whereas C -> D sacrifices 70 - 40 = 30 bicycles for 10 laptops (3:1), explaining the concave bowed shape.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A farmer owns 5 acres capable of yielding either 100 quintals of wheat (profit ₹2,00,000), 80 quintals of mustard (profit ₹2,40,000), or 120 quintals of maize (profit ₹1,60,000). She grows mustard. What is her exact opportunity cost?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹3,60,000 (sum of wheat and maize profits)" },
            { id: "b", text: "₹1,60,000 (maize profit)" },
            { id: "c", text: "₹0 because mustard gave the maximum profit" },
            { id: "d", text: "₹2,00,000 (wheat profit—the single next-best foregone alternative)" },
          ],
          correctAnswers: ["d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Opportunity cost equals ONLY the single next-best alternative sacrificed (wheat worth ₹2,00,000), never the sum of all unchosen crops.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A point located strictly OUTSIDE a country's current Production Possibility Frontier (PPF) signifies widespread unemployment and wasted factory capacity.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Underutilisation/unemployment appears INSIDE the PPF; points OUTSIDE are unattainable until technology or resource growth shifts the PPF outward.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true features comparing Market, Command, and Mixed economic systems:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Market economies encourage innovation via prices/profits but can under-supply public goods like streetlights" },
            { id: "b", text: "Command economies target basic equality centrally but risk shortages and low individual incentives" },
            { id: "c", text: "Increasing marginal opportunity cost gives a standard PPF its concave outward-bowed shape" },
            { id: "d", text: "Wealthy billionaires experience zero scarcity and zero opportunity cost when allocating their 24 hours daily" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; scarcity of time (24 hours/day) forces even billionaires to incur opportunity costs.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Price Puzzle: What Drives the Market",
      description:
        "Ch. 9 — Demand and Law of Demand, Supply and Law of Supply, demand/supply shifters, market equilibrium price, surpluses vs shortages, and price controls (MSP & price ceilings).",
      htmlContent: `
        <h2>1. Demand & Supply: Two Blades of the Market Scissors</h2>
        <p>Why do mango prices drop in peak June harvest yet skyrocket in December, or why do concert tickets resell above face value? Prices act as information signals balancing buyers and sellers!</p>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>Core Law (Ceteris Paribus)</th>
              <th>Curve Slope</th>
              <th>Non-Price Shifters (Shift Entire Curve)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Demand</strong> (Willingness + Ability to pay)</td>
              <td>As Price <span class="note-formula">&uarr;</span>, Quantity Demanded <span class="note-formula">&darr;</span> (inverse)</td>
              <td>Downward sloping</td>
              <td>Income, tastes, population, price of <strong>substitutes</strong> (tea/coffee) &amp; <strong>complements</strong> (cars/petrol), future expectations</td>
            </tr>
            <tr>
              <td><strong>Supply</strong> (Willingness + Ability to sell)</td>
              <td>As Price <span class="note-formula">&uarr;</span>, Quantity Supplied <span class="note-formula">&uarr;</span> (direct)</td>
              <td>Upward sloping</td>
              <td>Input costs (wages, raw materials), technology, taxes/subsidies, weather shocks, number of sellers</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Market Equilibrium, Surpluses & Shortages</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Equilibrium Price Clears the Market</span>
          <ul>
            <li><strong>Equilibrium (<span class="note-formula">Q_d = Q_s</span>):</strong> The intersection of demand and supply curves determines the <strong>Equilibrium Price (<span class="note-formula">P*</span>)</strong> and <strong>Equilibrium Quantity (<span class="note-formula">Q*</span>)</strong> with zero unsold waste or unsatisfied buyers.</li>
            <li><strong>Surplus (Excess Supply, <span class="note-formula">P &gt; P*</span>):</strong> Sellers supply more than buyers want &rarr; unsold stock pushes prices <em>downward</em> toward <span class="note-formula">P*</span>.</li>
            <li><strong>Shortage (Excess Demand, <span class="note-formula">P &lt; P*</span>):</strong> Buyers demand more than available stock &rarr; competition among buyers bids prices <em>upward</em> toward <span class="note-formula">P*</span>.</li>
          </ul>
        </div>

        <h2>3. Government Price Interventions: Floors & Ceilings</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">MSP (Price Floor) vs Rationing Caps (Price Ceiling)</span>
          <ul>
            <li><strong>Price Floor (Minimum Support Price, MSP):</strong> Legal minimum price set <em>above</em> equilibrium to protect farmers' incomes; can generate grain surpluses requiring public procurement/buffer stocks.</li>
            <li><strong>Price Ceiling (Maximum Retail Cap):</strong> Legal maximum price set <em>below</em> equilibrium for essentials (life-saving medicines, ration sugar); improves affordability but risks shortages or black markets if supply falls.</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Market Numericals & Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Finding Equilibrium From a Market Schedule</span>
          <p><strong>Data:</strong> At ₹20/kg tomatoes: <span class="note-formula">Q_d = 500 kg, Q_s = 200 kg</span>. At ₹30/kg: <span class="note-formula">Q_d = 400 kg, Q_s = 300 kg</span>. At ₹40/kg: <span class="note-formula">Q_d = 350 kg, Q_s = 350 kg</span>. At ₹50/kg: <span class="note-formula">Q_d = 250 kg, Q_s = 450 kg</span>.</p>
          <p><strong>Solution:</strong> Equilibrium occurs at <strong>₹40/kg</strong> where <span class="note-formula">Q_d = Q_s = 350 kg</span>. At ₹20/kg, there is a <strong>shortage of 300 kg</strong> (<span class="note-formula">500 &minus; 200</span>). At ₹50/kg, there is a <strong>surplus of 200 kg</strong> (<span class="note-formula">450 &minus; 250</span>).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Impact of Unseasonal Hailstorm on Onion Prices</span>
          <p><strong>Analysis:</strong> A hailstorm destroys 30% of standing onion crops. Demand remains unchanged initially, while the <strong>supply curve shifts sharply left</strong>. At the old price, a severe shortage occurs, driving the new equilibrium price <strong>higher</strong> and equilibrium quantity <strong>lower</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Substitutes vs Complements</span>
          <p><strong>Analysis:</strong> If coffee prices double, demand for tea (a <strong>substitute</strong>) shifts <em>right</em> (rises). Conversely, if printer ink cartridges triple in price, demand for inkjet printers (a <strong>complement</strong>) shifts <em>left</em> (falls).</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Movement Along vs Shift of Curve:</strong> A change in the good's <em>own price</em> causes a movement along the existing curve (change in quantity demanded). Changes in income, tastes, or substitute prices <em>shift the entire curve</em> (change in demand)!</li>
            <li><strong>Effective Ceiling vs Floor:</strong> A price ceiling only binds if set <em>below</em> equilibrium; a price floor only binds if set <em>above</em> equilibrium.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If a severe drought damages half of India's onion harvest while consumer demand stays unchanged, what happens to the onion market?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Supply shifts right; equilibrium price falls and quantity rises" },
            { id: "b", text: "Supply shifts left; equilibrium price rises and quantity falls" },
            { id: "c", text: "Demand shifts right; both price and quantity double" },
            { id: "d", text: "Nothing changes because demand did not shift" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Crop destruction lowers supply at every price, shifting the supply curve left and producing a higher equilibrium price with lower quantity traded.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When the prevailing market price is set ABOVE the equilibrium price, what situation arises?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A shortage (excess demand) pushes prices upward" },
            { id: "b", text: "A surplus (excess supply) puts downward pressure on prices" },
            { id: "c", text: "Quantity demanded equals quantity supplied" },
            { id: "d", text: "Sellers immediately stop producing forever" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Above equilibrium price, sellers supply more than consumers want to buy, creating an unsold surplus that pulls prices down toward equilibrium.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A rise in the price of tea will normally cause the demand curve for coffee (a substitute) to shift to the left.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Because tea and coffee are substitutes, costlier tea encourages consumers to switch to coffee, shifting coffee's demand curve to the RIGHT.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct statements regarding market demand, supply, and price policies:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A change in consumer income shifts the demand curve rather than causing movement along it" },
            { id: "b", text: "Minimum Support Price (MSP) is a price floor designed to protect farmers from steep price crashes" },
            { id: "c", text: "Lower raw-material costs shift the supply curve to the right" },
            { id: "d", text: "A binding price ceiling is always set above the market equilibrium price" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are true. A binding price ceiling (maximum cap) must be set BELOW equilibrium price to keep prices lower than the free market.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In microeconomics, what distinguishes a movement along a demand curve from a shift of the entire demand curve?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Income changes cause movement along the curve, whereas own-price changes shift it" },
            { id: "b", text: "A change in the good's own price moves along the existing curve, whereas changes in income, tastes, or related-good prices shift the entire curve" },
            { id: "c", text: "Weather shocks move buyers along the demand curve" },
            { id: "d", text: "Demand curves are always perfectly vertical" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Own-price changes alter quantity demanded (movement along curve); non-price determinants (income, tastes, substitutes, complements) shift demand itself.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A tomato market schedule shows: ₹20/kg (Qd=500, Qs=200); ₹30/kg (Qd=400, Qs=300); ₹40/kg (Qd=350, Qs=350); ₹50/kg (Qd=250, Qs=450). Identify equilibrium price/quantity and the exact imbalance at ₹20/kg:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Equilibrium at ₹40/kg and 350 kg; Shortage of 300 kg at ₹20/kg" },
            { id: "b", text: "Equilibrium at ₹30/kg and 350 kg; Surplus of 300 kg at ₹20/kg" },
            { id: "c", text: "Equilibrium at ₹50/kg and 450 kg; Shortage of 200 kg at ₹20/kg" },
            { id: "d", text: "Equilibrium at ₹40/kg and 350 kg; Surplus of 200 kg at ₹20/kg" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Market clears where Qd = Qs (at ₹40/kg, 350 kg). At ₹20/kg, buyers want 500 kg while sellers offer 200 kg, leaving a 300 kg shortage.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Suppose inkjet ink cartridge prices triple overnight, while separately a new mechanical harvester halves grain processing costs. Predict the shifts for (1) inkjet printers (complements) and (2) the grain market:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(1) Demand for printers shifts right; (2) Supply of grain shifts left" },
            { id: "b", text: "(1) Supply of printers doubles; (2) Demand for grain drops to zero" },
            { id: "c", text: "(1) Demand for printers shifts left (price and quantity fall); (2) Supply of grain shifts right (equilibrium price falls and quantity rises)" },
            { id: "d", text: "Neither market responds to complementary prices or technology" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Higher prices for a complement (ink) reduce demand for printers (leftward shift), while cost-saving technology expands grain supply (rightward shift).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A binding Price Floor such as a Minimum Support Price (MSP) set above equilibrium protects farmers from price crashes but can create grain surpluses requiring buffer procurement.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. At a minimum floor above equilibrium P*, Qs exceeds Qd, creating surpluses often bought by public agencies.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements regarding Demand, Supply, Equilibrium, and Price Ceilings:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Law of Demand describes an inverse relationship between own price and quantity demanded, ceteris paribus" },
            { id: "b", text: "When prevailing price is below equilibrium (P < P*), shortages induce buyers to bid prices up toward P*" },
            { id: "c", text: "A price ceiling below equilibrium for essential medicines improves affordability for served buyers while risking shortages or black markets" },
            { id: "d", text: "Rising input wages and raw-material costs shift the supply curve rightward" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; higher production costs reduce profitability and shift supply leftward, not rightward.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Oceans and Life",
      description:
        "Ch. 10 — Ocean relief (continental shelf, slope, abyssal plain, trenches), salinity & temperature, waves, tides (spring & neap), warm/cold ocean currents, marine ecosystems (coral reefs, mangroves), and blue economy threats.",
      htmlContent: `
        <h2>1. The Blue Planet & Ocean Floor Relief</h2>
        <p>Oceans cover <strong>71%</strong> of Earth's surface, hold 97% of global water, generate over <strong>50% of Earth's oxygen</strong> via marine phytoplankton, and absorb ~90% of excess planetary heat. Beneath the waves lies dramatic topography:</p>
        <ul>
          <li><strong>Continental Shelf:</strong> Shallow gently sloping submerged margin (&lt;200 m deep); sunlight penetrates, supporting rich fisheries (Mumbai High oil, Grand Banks).</li>
          <li><strong>Continental Slope &amp; Abyssal Plain:</strong> Steep drop-off leading to vast flat deep-ocean floors (3,000–6,000 m) dotted with volcanic seamounts and <strong>mid-ocean ridges</strong>.</li>
          <li><strong>Ocean Trenches:</strong> Deepest V-shaped subduction chasms (e.g., <strong>Mariana Trench</strong>, ~11,034 m).</li>
        </ul>

        <h2>2. Ocean Movements: Waves, Tides & Currents</h2>
        <table>
          <thead>
            <tr>
              <th>Movement</th>
              <th>Primary Driver</th>
              <th>Coastal &amp; Climatic Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Waves</strong></td>
              <td>Surface wind friction (<em>tsunamis</em> caused by undersea quakes)</td>
              <td>Erode sea cliffs, transport beach sand; tsunamis travel up to 800 km/h in deep sea</td>
            </tr>
            <tr>
              <td><strong>Tides</strong> (Twice daily)</td>
              <td>Gravitational pull of <strong>Moon</strong> (primary) &amp; Sun + centrifugal force</td>
              <td><strong>Spring Tides</strong> (full/new moon, aligned Sun-Earth-Moon = highest range); <strong>Neap Tides</strong> (quarter moons at 90&deg; = smallest range). Aid port navigation &amp; tidal power (Gulf of Khambhat).</td>
            </tr>
            <tr>
              <td><strong>Ocean Currents</strong></td>
              <td>Planetary winds, Coriolis force, temperature &amp; salinity differences</td>
              <td><strong>Warm currents</strong> (Gulf Stream, Kuroshio) raise coastal warmth/rain; <strong>Cold currents</strong> (Labrador, Humboldt/Peru) create coastal fog &amp; arid deserts (Atacama). Mixing zones create rich fishing grounds!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Marine Life, Coral Reefs & Sustainable Blue Economy</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Coral Reefs, Mangroves & Ocean Stewardship</span>
          <ul>
            <li><strong>Coral Reefs ("Rainforests of the Sea"):</strong> Built by calcium-carbonate-secreting polyps hosting symbiotic algae (<em>zooxanthellae</em>) in warm, clear tropical waters (Andaman &amp; Nicobar, Lakshadweep, Gulf of Mannar). Ocean warming triggers <strong>coral bleaching</strong>.</li>
            <li><strong>Mangroves:</strong> Salt-tolerant coastal forests (Sundarbans) acting as fish nurseries and natural cyclone shields.</li>
            <li><strong>Threats:</strong> Plastic micro-pollution, oil spills, overfishing, agricultural runoff causing coastal dead zones, and ocean acidification (CO<sub>2</sub> forming carbonic acid).</li>
          </ul>
        </div>

        <h2>4. Worked Marine Geography Analyses</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 1 — Why Warm & Cold Current Mixing Zones Are Fishing Hotspots</span>
          <p><strong>Analysis:</strong> Where the warm Gulf Stream meets the cold Labrador Current off Newfoundland (or Kuroshio meets Oyashio off Japan), dense fog forms and vertical upwelling lifts deep-sea nitrates/phosphates to sunlit surface waters—triggering massive plankton blooms that sustain huge fish schools.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 2 — Indian Ocean Monsoon Reversal of Currents</span>
          <p><strong>Analysis:</strong> Unlike the Atlantic and Pacific, the northern Indian Ocean is landlocked to the north by Asia. Consequently, its surface currents reverse direction twice a year—flowing clockwise during the Summer SW Monsoon and anti-clockwise during the Winter NE Monsoon!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 3 — Why Kolkata Port Needs Tides</span>
          <p><strong>Analysis:</strong> Located inland on the silted Hooghly river, Kolkata/Haldia relies on high tides (<em>tidal bores</em>) to temporarily raise river depth so deep-draft cargo ships can enter and exit safely.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Spring Tide has NOTHING to do with the spring season!</strong> It happens twice every month at Full Moon and New Moon ("springing forth").</li>
            <li><strong>Waves move energy, not water horizontally:</strong> In an open ocean wave, water particles move in small vertical circles while wave energy races forward.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "When do 'Spring Tides' (the highest high tides and lowest low tides) occur?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only once a year during March–April" },
            { id: "b", text: "During Full Moon and New Moon when the Sun, Earth, and Moon align" },
            { id: "c", text: "During first and third quarter moons when Sun and Moon sit at 90°" },
            { id: "d", text: "Only during undersea earthquakes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Spring tides occur twice a lunar month at New Moon and Full Moon because solar and lunar gravitational pulls reinforce along the same line.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which ocean floor feature is shallow (< 200 m), sunlight-penetrated, and supports the world's richest commercial fisheries and offshore oil?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Abyssal plain" },
            { id: "b", text: "Oceanic trench" },
            { id: "c", text: "Continental shelf" },
            { id: "d", text: "Mid-oceanic ridge" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The shallow continental shelf receives ample sunlight and river-borne nutrients, sustaining dense plankton, fisheries, and fossil fuel basins like Mumbai High.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Sun's gravitational pull on Earth's oceans is stronger than the Moon's because the Sun has a much larger mass.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Although the Sun is far more massive, it is ~390 times farther away; tidal force drops as distance cubed, so the nearby Moon exerts roughly twice the tide-generating force of the Sun.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about oceans and marine ecosystems:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Meeting zones of warm and cold currents encourage plankton growth and major fisheries" },
            { id: "b", text: "Mangrove forests protect tropical coasts against storm surges and cyclone erosion" },
            { id: "c", text: "Rising ocean temperatures stress corals into expelling symbiotic algae (coral bleaching)" },
            { id: "d", text: "Surface currents in the northern Indian Ocean never change direction across seasons" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are true. Northern Indian Ocean currents famously reverse direction between Summer SW and Winter NE monsoons.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What are Neap Tides, and when do they occur during the lunar month?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Extreme high tides occurring at Full Moon" },
            { id: "b", text: "Submarine tsunami waves triggered by trenches" },
            { id: "c", text: "Tides with the smallest tidal range, occurring at first and third quarter moons when the Sun and Moon act at 90° to Earth" },
            { id: "d", text: "Seasonal currents only seen in winter near Antarctica" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "At quarter moons, solar and lunar gravitational pulls act at right angles (90°), partially offsetting each other to produce moderate Neap Tides.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do deep-draft cargo ships entering Kolkata/Haldia Port rely on tidal bores, and why do ocean current mixing zones (such as Gulf Stream + Labrador Current) support booming fisheries?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "High tides raise Hooghly river depth so vessels clear silt bars, while mixing currents cause vertical nutrient upwelling feeding rich plankton blooms" },
            { id: "b", text: "Tides freeze the river bed solid, while warm currents kill all marine plankton" },
            { id: "c", text: "Tidal bores eliminate salinity, while cold currents push fish onto beaches" },
            { id: "d", text: "Kolkata port sits above 3000 m altitude, while mixing zones lack oxygen" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Inland river ports like Kolkata depend on tidal surge depth, and warm-cold current convergence lifts deep-sea nitrates/phosphates to sunlit plankton layers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Cold ocean currents such as the Humboldt (Peru) Current foster coastal fog and hyper-arid deserts like the Atacama along adjacent coasts. Reason (R): Air flowing over frigid water cools into low coastal fog, holds scant moisture, and warms upon crossing land—suppressing upward convective rainfall.",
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
            "Cold currents stabilise coastal air, explaining why major subtropical deserts border cold eastern-boundary currents.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In an open-ocean wave, individual water molecules travel horizontally across entire ocean basins alongside the wave crest.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Open-ocean waves transmit energy forward while local water particles oscillate in small vertical circular orbits.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about marine ecosystems, ocean chemistry, and seafloor relief:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Marine phytoplankton produce over 50% of Earth's oxygen and oceans absorb ~90% of excess planetary heat" },
            { id: "b", text: "Rising atmospheric CO2 forms carbonic acid in seawater (ocean acidification), harming shells and corals" },
            { id: "c", text: "Coral polyps build reefs in warm, clear waters aided by symbiotic zooxanthellae algae" },
            { id: "d", text: "The 11,034 m Mariana Trench forms part of the shallow sunlight-penetrated continental shelf" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are scientifically accurate; the Mariana Trench is a deep subduction chasm, far deeper than the <200 m continental shelf.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Life on Earth",
      description:
        "Ch. 11 — Biosphere and biomes (tropical rainforest, savanna, desert, temperate forest/grassland, taiga, tundra), India's natural vegetation belts, biodiversity hotspots, IUCN categories, and conservation laws.",
      htmlContent: `
        <h2>1. Biomes: How Climate Shapes Life on Land</h2>
        <p>A <strong>biome</strong> is a large regional ecological community defined by distinct climate (temperature + precipitation), soil, dominant vegetation, and adapted animal life. Across latitudes and altitudes, Earth's land divides into major biomes:</p>
        <table>
          <thead>
            <tr>
              <th>Biome</th>
              <th>Climate Profile</th>
              <th>Dominant Flora &amp; Fauna</th>
              <th>Indian / Global Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Tropical Rainforest</strong></td>
              <td>Hot &amp; wet year-round (&gt;200 cm rain)</td>
              <td>Multi-layered evergreen canopy (mahogany, rosewood), lianas, hornbills, monkeys</td>
              <td>Western Ghats windward slopes, NE India, Andaman, Amazon</td>
            </tr>
            <tr>
              <td><strong>Tropical Deciduous (Monsoon)</strong></td>
              <td>Distinct wet &amp; dry seasons (70–200 cm)</td>
              <td>Trees shed leaves in dry summer (teak, sal, sandalwood); tiger, elephant, deer</td>
              <td>Most widespread forest biome across India (MP, Odisha, Jharkhand)</td>
            </tr>
            <tr>
              <td><strong>Thorn &amp; Desert</strong></td>
              <td>Arid (&lt;50 cm rain), extreme diurnal heat/cold</td>
              <td>Deep roots, waxy stems, spines (cactus, acacia, khejri); camel, desert fox</td>
              <td>Thar Desert (Rajasthan), Sahara, Atacama</td>
            </tr>
            <tr>
              <td><strong>Grasslands &amp; Savanna</strong></td>
              <td>Moderate seasonal rain; fire-adapted grasses</td>
              <td>Savanna (tropical tall grass + scattered acacias) vs Temperate Steppe/Prairie; lions, zebras, bustards</td>
              <td>East African Serengeti, Banni grasslands (Kutch), Prairies</td>
            </tr>
            <tr>
              <td><strong>Taiga &amp; Tundra</strong></td>
              <td>Sub-arctic conifers / Frozen permafrost</td>
              <td>Conical needle-leaf pines/deodar (Taiga); mosses &amp; lichens (Alpine/Arctic Tundra); snow leopard</td>
              <td>High Himalayas (montane), Siberia, Northern Canada</td>
            </tr>
          </tbody>
        </table>

        <h2>2. India's Biodiversity Hotspots & Conservation Architecture</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">India as a Mega-Diverse Nation (4 Global Hotspots)</span>
          <p>Covering just 2.4% of global land, India hosts ~8% of known world species and parts of four global <strong>Biodiversity Hotspots</strong>: <strong>The Himalayas</strong>, <strong>Indo-Burma</strong>, <strong>Western Ghats–Sri Lanka</strong>, and <strong>Sundaland</strong> (Nicobar Islands).</p>
          <ul>
            <li><strong>In-situ Conservation (In natural habitat):</strong> 106+ National Parks (Jim Corbett, Kaziranga, Gir), 570+ Wildlife Sanctuaries, 18 Biosphere Reserves (Nilgiri, Nanda Devi, Sundarbans), Sacred Groves (<em>Orans, Devrais</em>).</li>
            <li><strong>Ex-situ Conservation (Outside natural habitat):</strong> Botanical gardens, zoological parks, seed/gene banks.</li>
            <li><strong>Key Milestones:</strong> Wildlife Protection Act (1972), Project Tiger (1973), Project Elephant (1992).</li>
          </ul>
        </div>

        <h2>3. Worked Ecological Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 1 — Plant Adaptations Across Extremes</span>
          <p><strong>Analysis:</strong> Why do desert plants like <em>Opuntia</em> modify leaves into spines and conduct photosynthesis in fleshy green stems? Reducing leaf surface area slashes water loss through transpiration while spines deter thirsty herbivores. Conversely, Himalayan conifers have needle leaves and sloping conical crowns so heavy snow slides off without snapping branches!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 2 — Sacred Groves & Community Conservation</span>
          <p><strong>Analysis:</strong> In Rajasthan (Bishnoi community protecting <em>khejri</em> trees and blackbuck), Meghalaya (Mawphlang sacred forests), and Maharashtra (<em>Devrais</em>), indigenous traditions barred logging inside sacred forest patches for centuries—preserving rare endemic medicinal plants better than fenced zones alone.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 3 — Endemic vs Invasive Alien Species</span>
          <p><strong>Analysis:</strong> The <strong>Lion-tailed Macaque</strong> (Western Ghats) and <strong>Sangai Brow-antlered Deer</strong> (Keibul Lamjao, Manipur) are <em>endemic</em> (found nowhere else on Earth). Meanwhile, invasive weeds like <em>Lantana camara</em> and water hyacinth choke native wetlands—showing why ecological balance depends on native species diversity.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Most Common Indian Forest:</strong> India's largest forest type is <strong>Tropical Deciduous (Monsoon)</strong> forest—NOT Tropical Rainforest!</li>
            <li><strong>Biosphere Reserve vs National Park:</strong> Biosphere Reserves permit sustainable human livelihood in outer buffer/transition zones around a strict core, whereas National Parks prohibit grazing and private harvesting completely.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which natural vegetation type covers the largest geographical forest area in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tropical Evergreen Rainforest" },
            { id: "b", text: "Tropical Deciduous (Monsoon) Forest" },
            { id: "c", text: "Alpine Tundra" },
            { id: "d", text: "Mangrove Tidal Forest" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Tropical Deciduous Forests (teak, sal, bamboo) thrive in regions with 70–200 cm monsoon rainfall and form India's most widespread forest cover.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Protecting endangered species inside their natural forest habitat (such as Kaziranga National Park for the one-horned rhinoceros) is an example of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ex-situ conservation" },
            { id: "b", text: "In-situ conservation" },
            { id: "c", text: "Cryopreservation" },
            { id: "d", text: "Monoculture plantation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In-situ ('on-site') conservation safeguards ecosystems and wildlife right inside their native habitats (National Parks, Biosphere Reserves, Sacred Groves).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Coniferous trees in cold montane regions develop broad, flat, thin leaves to maximise snow collection on their branches.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Montane conifers have waxy needle-like leaves and conical shapes to reduce water loss and let heavy snow slide off without breaking branches.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL regions recognised among India's global Biodiversity Hotspots:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Himalayas" },
            { id: "b", text: "Western Ghats" },
            { id: "c", text: "Indo-Burma (North-East India)" },
            { id: "d", text: "Central Thar Sand Dunes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "India hosts parts of four global biodiversity hotspots: Himalayas, Western Ghats, Indo-Burma, and Sundaland (Nicobar Islands).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does a Biosphere Reserve (such as Nilgiri or Sundarbans) differ from a National Park in India's conservation strategy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "National Parks allow commercial mining and logging in their centres" },
            { id: "b", text: "Biosphere Reserves exist solely inside urban zoos" },
            { id: "c", text: "Both zones share identical bans with zero community involvement" },
            { id: "d", text: "Biosphere Reserves permit sustainable human livelihood in outer buffer/transition zones around a strict core, whereas National Parks prohibit grazing and private harvesting" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Biosphere Reserves integrate conservation with sustainable community living through core, buffer, and transition zones, unlike strictly protected National Parks.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do desert plants such as Opuntia cactus transform leaves into sharp spines and conduct photosynthesis in thick fleshy stems?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To absorb heavy snowfall off their branches" },
            { id: "b", text: "Reducing leaf area drastically cuts transpiration water loss, green fleshy stems store water and photosynthesise, and spines deter thirsty herbivores" },
            { id: "c", text: "To float atop freshwater lakes like water hyacinth" },
            { id: "d", text: "To drop all green tissue during peak rainy seasons" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Arid adaptations minimise evaporative surface area and safeguard precious internal moisture against desert grazers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Sangai brow-antlered deer exist only in Manipur's floating Keibul Lamjao park; invasive Lantana camara and water hyacinth choke wetlands; and Rajasthan's Bishnoi community protects khejri trees and blackbuck in sacred Orans. Classify Sangai, Lantana, and Orans respectively:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ex-situ zoo specimen; Native pollinator; Industrial timber plantation" },
            { id: "b", text: "Invasive predator; Endemic fern; Desert aquifer" },
            { id: "c", text: "Endemic species; Invasive alien species; Indigenous in-situ community conservation (Sacred Groves)" },
            { id: "d", text: "Extinct species; Alpine lichen; Botanical glasshouse" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sangai is endemic (unique to one habitat), Lantana is an invasive weed disrupting native flora, and sacred groves (Orans/Devrais) embody community-led in-situ conservation.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Botanical gardens, zoological parks, and seed/gene banks are examples of In-situ conservation inside wild natural forest ecosystems.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Botanical gardens, zoos, and seed banks preserve species outside their natural wild habitats and are examples of Ex-situ conservation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate biome, vegetation, and biodiversity facts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tropical Deciduous forests (70–200 cm seasonal rain) shed leaves in dry summer and include teak and sal" },
            { id: "b", text: "Tropical Rainforests (>200 cm rain) thrive in the windward Western Ghats, NE India, and Andaman Islands" },
            { id: "c", text: "High-altitude Alpine Tundra features mosses, lichens, and snow leopards, while Taiga features conifers like deodar" },
            { id: "d", text: "India occupies 25% of global land area while holding almost no biodiversity" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; India covers ~2.4% of global land yet hosts ~8% of known world species across four biodiversity hotspots.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Resistance and Resilience (1000–1700 CE)",
      description:
        "Ch. 12 — Political fragmentation and invasions (1000–1700 CE), regional resistance (Rajputs, Vijayanagara Empire, Ahoms of Assam, Marathas under Chhatrapati Shivaji Maharaj), Bhakti & Sufi cultural resilience, and Sikh Gurus.",
      htmlContent: `
        <h2>1. Seven Centuries of Turmoil, Synthesis & Resistance</h2>
        <p>Between 1000 and 1700 CE, the Indian subcontinent saw successive Turko-Afghan invasions, the establishment of the Delhi Sultanate (1206) and Mughal Empire (1526), alongside fierce indigenous <strong>political resistance</strong> and profound <strong>cultural resilience</strong> across every region of India.</p>

        <h2>2. Major Regional Powers & Resistance Movements</h2>
        <table>
          <thead>
            <tr>
              <th>Power / Region</th>
              <th>Key Figures &amp; Milestones</th>
              <th>Strategy, Governance &amp; Legacy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rajput Confederacies</strong></td>
              <td>Prithviraj Chauhan, Rana Kumbha, Maharana Pratap (Battle of Haldighati, 1576)</td>
              <td>Hill fort architecture (Chittorgarh, Kumbhalgarh), guerrilla resistance in Aravalli hills, defence of regional autonomy.</td>
            </tr>
            <tr>
              <td><strong>Vijayanagara Empire</strong> (1336–1646)</td>
              <td>Harihara &amp; Bukka, Krishnadevaraya (<em>Amuktamalyada</em>)</td>
              <td>Hampi capital, massive irrigation tanks, flourishing Telugu/Kannada/Sanskrit/Tamil letters, international horse &amp; spice trade.</td>
            </tr>
            <tr>
              <td><strong>Ahom Kingdom</strong> (Assam, 1228–1826)</td>
              <td>Lachit Borphukan (Battle of Saraighat, 1671)</td>
              <td>Used riverine geography, earthen ramparts, and naval warfare on the Brahmaputra to defeat repeated Mughal invasions.</td>
            </tr>
            <tr>
              <td><strong>Maratha Swarajya</strong></td>
              <td>Chhatrapati Shivaji Maharaj (coronation 1674), Ashta Pradhan council</td>
              <td><em>Ganimi Kava</em> (guerrilla speed), strategic forts (Raigad, Pratapgad), India's pioneering coastal navy, secular welfare administration.</td>
            </tr>
            <tr>
              <td><strong>Sikh Tradition</strong></td>
              <td>Guru Nanak Dev Ji to Guru Gobind Singh Ji (Khalsa Panth, 1699)</td>
              <td><em>Langar</em> equality, <em>Guru Granth Sahib</em>, martyrdom for freedom of conscience (Guru Arjan Dev, Guru Tegh Bahadur), <em>Sant-Sipahi</em> ideal.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Cultural & Spiritual Resilience: Bhakti & Sufi Movements</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Devotion Beyond Caste, Ritual & Prejudice</span>
          <ul>
            <li><strong>Bhakti Saints:</strong> Composed in vernacular languages so every artisan and farmer could sing—Alvars &amp; Nayanars (Tamil), Basavanna (<em>Vachanas</em>, Karnataka), Mirabai, Kabir, Ravidas, Tukaram, and Srimanta Sankardev (Assam). They rejected caste discrimination and preached direct love of God and service to humanity.</li>
            <li><strong>Sufi Mystics:</strong> Chishti and Suhrawardi orders (Khwaja Moinuddin Chishti, Nizamuddin Auliya, Baba Farid) emphasised inner purity, music (<em>qawwali</em>), hospitality (<em>khanqah</em>), and bridges across communities.</li>
          </ul>
        </div>

        <h2>4. Worked Historical Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 1 — Chhatrapati Shivaji Maharaj's Ashta Pradhan & Navy</span>
          <p><strong>Analysis:</strong> Shivaji Maharaj replaced hereditary feudal <em>jagirs</em> with salaried ministers (the eight-member <strong>Ashta Pradhan</strong>) accountable to the state, protected peasant crops from army trampling, and built sea forts like Sindhudurg—recognising early that control of India's coastline was vital against European trading companies.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 2 — Lachit Borphukan at the Battle of Saraighat (1671)</span>
          <p><strong>Analysis:</strong> Outnumbered on open plains, Ahom general Lachit Borphukan lured the Mughal army into the narrow bottleneck of the Brahmaputra at Saraighat near Guwahati, combining agile war boats and disciplined archers to secure Assam's independence.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 3 — Why Did Vernacular Literature Surge in This Era?</span>
          <p><strong>Analysis:</strong> Because Bhakti poets like Kabir (Awadhi/Sadukkadi), Tukaram (Marathi), and Sankardev (Assamese) bypassed elite court languages to express deep philosophy in everyday speech, regional languages flourished into rich literary traditions.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Vijayanagara &amp; Maratha Tolerance:</strong> Both Vijayanagara and Shivaji Maharaj's Swarajya recruited diverse communities into their armies and protected places of worship of all faiths.</li>
            <li><strong>Ahoms were never permanently conquered by the Mughals:</strong> Following the 1671 victory at Saraighat and 1682 Battle of Itakhuli, the Ahoms maintained sovereignty until British annexation in 1826.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who commanded the Ahom naval and land forces to a decisive victory over the Mughal fleet at the Battle of Saraighat in 1671?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Krishnadevaraya" },
            { id: "b", text: "Lachit Borphukan" },
            { id: "c", text: "Maharana Pratap" },
            { id: "d", text: "Baji Rao I" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ahom commander Lachit Borphukan ingeniously used Brahmaputra river terrain and agile war-boats to defeat the Mughal expedition at Saraighat (1671).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was the 'Ashta Pradhan' established by Chhatrapati Shivaji Maharaj?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Eight hill forts along the Konkan coast" },
            { id: "b", text: "A council of eight salaried ministers overseeing Maratha administration" },
            { id: "c", text: "Eight naval battle formations" },
            { id: "d", text: "A collection of eight Sanskrit epics" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Shivaji Maharaj instituted the Ashta Pradhan—eight dedicated ministers including the Peshwa, Amatya, Senapati, and Nyayadhish—to run a disciplined state.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Bhakti saints composed their verses exclusively in classical Sanskrit so only royal priests could recite them.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Bhakti saints deliberately wrote in local spoken languages (Tamil, Marathi, Hindi, Kannada, Bengali, Assamese) to reach ordinary people across caste lines.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements about India between 1000 and 1700 CE:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Krishnadevaraya of Vijayanagara patronised literature and built major irrigation reservoirs around Hampi" },
            { id: "b", text: "Guru Gobind Singh Ji founded the Khalsa Panth in 1699 to uphold justice and equality" },
            { id: "c", text: "Bhakti and Sufi movements challenged rigid caste barriers and ritualism" },
            { id: "d", text: "Chhatrapati Shivaji Maharaj ignored maritime power and abolished coastal forts" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c are accurate. Far from ignoring the sea, Shivaji Maharaj built coastal forts like Sindhudurg and is hailed as the Father of the Indian Navy.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which combined spiritual and defensive ideal was championed by the Khalsa Panth founded by Guru Gobind Singh Ji in 1699 alongside Langar community kitchens?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Feudal jagir taxation" },
            { id: "b", text: "Withdrawal from all civic duty" },
            { id: "c", text: "The Sant-Sipahi (saint-soldier) ideal uniting equality, service, and fearless defence of conscience and justice" },
            { id: "d", text: "Hereditary caste exclusion in dining" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Building on the Sikh Gurus' egalitarian Langar and martyrdom for conscience, Guru Gobind Singh Ji established the Khalsa around the Sant-Sipahi ideal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did Ahom general Lachit Borphukan outmanoeuvre a larger Mughal force at Saraighat (1671), and what core military strategy anchored Chhatrapati Shivaji Maharaj's Maratha Swarajya?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lachit lured Mughal forces into the narrow Brahmaputra bottleneck using agile war boats and archers; Shivaji Maharaj used Ganimi Kava (swift guerrilla tactics) and strategic hill/sea forts" },
            { id: "b", text: "Lachit surrendered Guwahati immediately; Shivaji relied solely on heavy slow siege cannons" },
            { id: "c", text: "Both relied exclusively on imported European steamships" },
            { id: "d", text: "Lachit fought only in the Thar Desert; Shivaji banned mountain fortifications" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Both leaders turned regional geography—Brahmaputra river bottlenecks and Sahyadri hill/Konkan coastal forts—into decisive strategic advantages.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Between 1000 and 1700 CE, Basavanna wrote Kannada Vachanas, Kabir sang in Awadhi/Sadukkadi, Tukaram composed in Marathi, and Srimanta Sankardev enriched Assamese, while Chishti Sufis ran open khanqahs. Why did vernacular poetry flourish so strongly during this era?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because royal decrees banned every regional language" },
            { id: "b", text: "Because printed newspapers existed in every village" },
            { id: "c", text: "Because Bhakti saints restricted songs strictly to royal courts" },
            { id: "d", text: "Because Bhakti and Sufi poets bypassed elite court speech to share devotion, dignity, and human brotherhood in everyday regional languages" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Composing in vernacular tongues allowed farmers, weavers, and artisans across every region to sing philosophy directly and enriched modern Indian languages.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Following their victories at Saraighat (1671) and Itakhuli (1682), the Ahom kings ceded Assam permanently to Mughal rule by 1690.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The Ahoms repelled repeated Mughal invasions and maintained their sovereignty in Assam until British annexation in 1826.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate historical facts across Rajput, Vijayanagara, Maratha, and Sufi traditions (1000–1700 CE):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Maharana Pratap waged prolonged Rajput resistance in the Aravallis including the Battle of Haldighati (1576)" },
            { id: "b", text: "Vijayanagara rulers Harihara, Bukka, and Krishnadevaraya (Amuktamalyada) built massive irrigation tanks and promoted trade" },
            { id: "c", text: "Chhatrapati Shivaji Maharaj replaced hereditary jagirs with salaried accountable ministers and shielded farmers' crops" },
            { id: "d", text: "Both Vijayanagara and Shivaji Maharaj prohibited minority communities from serving in armies or worshipping peacefully" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; both Vijayanagara and Swarajya employed diverse communities and protected places of worship of all faiths.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Governance and Public Policy",
      description:
        "Ch. 13 — Separation of powers (Legislature, Executive, Judiciary), three tiers of Indian federalism (Union, State, Local), public policy lifecycle, taxation & public goods, RTI & citizen participation.",
      htmlContent: `
        <h2>1. Government, Governance & Separation of Powers</h2>
        <p><strong>Government</strong> refers to the formal institutions holding authority; <strong>Governance</strong> refers to <em>how</em> decisions are made, delivered, and monitored—whether transparently, fairly, and responsively. India's Constitution separates power across three independent organs to prevent tyranny:</p>
        <table>
          <thead>
            <tr>
              <th>Organ</th>
              <th>Primary Function</th>
              <th>Indian Institutions</th>
              <th>Checks &amp; Balances</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Legislature</strong></td>
              <td>Makes laws, approves budgets, questions ministers</td>
              <td>Parliament (Lok Sabha + Rajya Sabha); State Vidhan Sabhas</td>
              <td>Passes No-Confidence motion; approves taxes</td>
            </tr>
            <tr>
              <td><strong>Executive</strong></td>
              <td>Implements laws and runs daily administration</td>
              <td>Political (PM/CM &amp; Cabinet) + Permanent (IAS/IPS/Civil Services)</td>
              <td>Answerable to Parliament &amp; audited by CAG</td>
            </tr>
            <tr>
              <td><strong>Judiciary</strong></td>
              <td>Interprets Constitution, resolves disputes, protects rights</td>
              <td>Supreme Court, High Courts, District Courts</td>
              <td><strong>Judicial Review</strong> strikes down unconstitutional laws/orders</td>
            </tr>
          </tbody>
        </table>

        <h2>2. Three Tiers of Federal Governance & The Public Policy Cycle</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">From Union to Gram Panchayat & Policy Lifecycle</span>
          <ul>
            <li><strong>Three Lists (7th Schedule):</strong> <em>Union List</em> (Defence, Railways, Currency), <em>State List</em> (Police, Public Health, Agriculture), <em>Concurrent List</em> (Education, Forests — Union law prevails in conflict). Plus 73rd/74th Amendments empowering Panchayats &amp; Municipalities!</li>
            <li><strong>Public Policy Lifecycle:</strong> (1) Agenda Setting (identifying problem like rural schooling or air pollution) &rarr; (2) Policy Design &amp; Budgeting &rarr; (3) Implementation (e.g., Mid-Day Meal / PM POSHAN) &rarr; (4) Monitoring, Social Audit &amp; Impact Evaluation.</li>
          </ul>
        </div>

        <h2>3. Transparency Tools: RTI, Citizen Charters & Digital Public Infrastructure</h2>
        <p>Citizens are not passive subjects—under the <strong>Right to Information (RTI) Act, 2005</strong>, any citizen can demand official records (road contracts, school grants, ration stock) within 30 days. Combined with Aadhaar-linked Direct Benefit Transfer (DBT) and e-governance portals, transparency cuts corruption leakages.</p>

        <h2>4. Worked Governance & Policy Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 1 — Evaluating a Public Health Policy (PM POSHAN)</span>
          <p><strong>Analysis:</strong> India's cooked Mid-Day Meal scheme targets three public goals simultaneously: curbing classroom hunger, raising school attendance/enrolment (especially among girls), and breaking caste barriers as children dine together. Social audits by parents and Panchayats verify grain quality and hygiene.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 2 — Public Goods vs Private Goods</span>
          <p><strong>Analysis:</strong> Why do governments build streetlights, public vaccines, and national highways using tax revenues instead of leaving everything to private firms? Because streetlights are <strong>non-excludable</strong> and <strong>non-rivalrous</strong>—private companies cannot easily charge each pedestrian individually, so markets under-provide them without public policy.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Case Study 3 — Using RTI to Fix Local Infrastructure</span>
          <p><strong>Scenario:</strong> A newly paved village road washes away in two weeks. Residents file an RTI with the Public Works Department asking for the sanctioned budget, material grade, and contractor inspection report—compelling an inquiry and repair without needing expensive court litigation.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Political vs Permanent Executive:</strong> Ministers change after elections (political executive), whereas career civil servants (permanent executive) provide continuity and technical expertise under ministerial policy direction.</li>
            <li><strong>Judicial Independence:</strong> Judges in India are NOT subordinate to Parliament or the Prime Minister; security of tenure protects them from political pressure.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which constitutional power enables the Supreme Court and High Courts of India to strike down a law passed by Parliament if it violates Fundamental Rights?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ordinance power" },
            { id: "b", text: "Judicial Review" },
            { id: "c", text: "Pocket Veto" },
            { id: "d", text: "Whip control" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Judicial Review empowers independent courts to examine legislative acts and executive orders for constitutionality and invalidate those violating the Constitution.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Education and Forests appear in which legislative list of the Seventh Schedule of the Indian Constitution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Union List" },
            { id: "b", text: "State List" },
            { id: "c", text: "Concurrent List" },
            { id: "d", text: "Residuary List" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Both Parliament and State Legislatures can legislate on subjects in the Concurrent List (Education, Forests, Marriage); if a conflict arises, Union law prevails.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The Permanent Executive (civil servants like IAS officers) is replaced whenever a new political party wins a general election.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The Political Executive (PM and Ministers) changes with electoral mandates, while the Permanent Executive remains in office to ensure administrative continuity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements about governance and citizen accountability in India:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Right to Information (RTI) Act empowers citizens to inspect official public records" },
            { id: "b", text: "The 73rd and 74th Constitutional Amendments strengthened rural Panchayats and urban Municipalities" },
            { id: "c", text: "Public goods like street lighting and disease eradication require public funding because private markets under-supply them" },
            { id: "d", text: "Under separation of powers, the Cabinet directly appoints and fires High Court judges at will" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "RTI, local self-government amendments, and public goods provision are hallmarks of democratic governance. Judges enjoy constitutional security of tenure and cannot be dismissed at ministerial whim.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the four-stage Public Policy Lifecycle, what constitutes the final stage after a programme like PM POSHAN (Mid-Day Meal) is implemented on the ground?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Concealing all expenditure records from citizens" },
            { id: "b", text: "Monitoring, social audit, and impact evaluation to measure service quality and outcomes" },
            { id: "c", text: "Cancelling legislative debates completely" },
            { id: "d", text: "Outsourcing constitutional rights to private shops" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "After (1) Agenda Setting, (2) Policy Design & Budgeting, and (3) Implementation, Stage 4 evaluates delivery via monitoring and community social audits.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which constitutional authority independently audits Union and State government expenditures to keep the Executive financially accountable alongside Parliament?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "District Magistrate" },
            { id: "b", text: "Election Commission Returning Officer" },
            { id: "c", text: "Comptroller and Auditor General of India (CAG)" },
            { id: "d", text: "Private commercial chambers" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The independent CAG audits public accounts and presents reports scrutinised by Parliamentary committees to prevent waste and corruption.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Two weeks after contractors finish paving a village road, monsoon showers wash the asphalt away. Residents invoke the RTI Act, 2005 with the Public Works Department. What records can they obtain within 30 days, and why do governments fund streetlights and public roads using taxes rather than leaving them solely to private firms?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sanctioned budget, material grade, and inspection reports within 30 days; public goods like streetlights are non-excludable and non-rivalrous so private markets under-provide them" },
            { id: "b", text: "Only private citizens' bank balances within 1 year; private companies prefer building free non-excludable highways" },
            { id: "c", text: "No contractor reports can be shared under RTI; streetlights are strictly private luxury goods" },
            { id: "d", text: "RTI requires Supreme Court permission before filing; public vaccines are purely rivalrous" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "RTI empowers citizens to audit public contracts in 30 days without expensive litigation, while non-excludable public goods require tax-funded provision.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "If a valid Parliamentary law and a State Assembly law conflict over a Concurrent List subject such as Education or Forests, the State law automatically overrides the Union law.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Both Union and State legislatures can legislate on Concurrent List subjects, and in a direct conflict the Union (Parliamentary) law prevails.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements regarding Indian governance, checks and balances, and public delivery:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'Government' denotes formal state institutions, whereas 'Governance' measures how fairly, transparently, and responsively policies work" },
            { id: "b", text: "Direct Benefit Transfer (DBT) and e-governance portals reduce middleman leakages in welfare delivery" },
            { id: "c", text: "Parliament checks the Executive through Question Hour, tax/budget approvals, and No-Confidence motions" },
            { id: "d", text: "Public health vaccination drives and streetlights produce zero social benefit beyond individual buyers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c accurately reflect Indian civic governance; vaccines and streetlights generate massive shared public benefits.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Managing Your Personal Finances",
      description:
        "Ch. 14 — Income, needs vs wants, 50-30-20 budgeting rule, emergency funds, banking & digital payments (UPI safety), simple vs compound interest, inflation, credit/debt traps, and insurance.",
      htmlContent: `
        <h2>1. Needs vs Wants & Building a Personal Budget</h2>
        <p>Financial literacy empowers young citizens to achieve life goals without falling into debt traps. A <strong>budget</strong> is a forward-looking plan tracking expected <strong>income</strong> and planned <strong>expenses + savings</strong> before money is spent!</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The 50–30–20 Budgeting Framework & "Pay Yourself First"</span>
          <ul>
            <li><strong>50% Needs:</strong> Essential food, shelter, school fees, basic utilities, healthcare.</li>
            <li><strong>30% Wants:</strong> Entertainment, dining out, upgrades, hobbies.</li>
            <li><strong>20% Savings &amp; Investments:</strong> Set aside <em>first</em> upon receiving income—starting with a liquid <strong>Emergency Fund</strong> (3–6 months of essentials) before long-term investing.</li>
          </ul>
        </div>

        <h2>2. Saving vs Investing, Simple vs Compound Interest & Inflation</h2>
        <p>Keeping cash under a mattress loses purchasing power every year because of <strong>Inflation</strong> (a general rise in prices). To beat inflation, savings must grow at a return higher than inflation—harnessing the power of <strong>Compounding</strong> ("interest earning interest")!</p>
        <table>
          <thead>
            <tr>
              <th>Financial Instrument</th>
              <th>Risk &amp; Liquidity</th>
              <th>Key Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Savings Account / Fixed Deposit (FD)</strong></td>
              <td>Very low risk; high safety (DICGC insured up to ₹5 lakh)</td>
              <td>Emergency cash &amp; short-term capital safety</td>
            </tr>
            <tr>
              <td><strong>Recurring Deposit (RD) / PPF</strong></td>
              <td>Low risk; disciplined monthly saving</td>
              <td>Medium-to-long-term tax-efficient goal building</td>
            </tr>
            <tr>
              <td><strong>Mutual Funds / Equities</strong></td>
              <td>Market-linked (higher short-term volatility)</td>
              <td>Long-term wealth creation beating inflation over 5–15+ years</td>
            </tr>
            <tr>
              <td><strong>Health &amp; Term Life Insurance</strong></td>
              <td>Risk-transfer protection (not an investment)</td>
              <td>Shields family savings from catastrophic medical bills or loss of earner</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Key Formulas:</strong> Simple Interest <span class="note-formula">SI = (P &times; R &times; T)/100</span> | Compound Amount <span class="note-formula">A = P(1 + R/100)<sup>T</sup></span>.</p>

        <h2>3. Smart Credit & Digital Payment Cyber-Hygiene</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Good Debt vs Bad Debt & UPI Safety Rules</span>
          <ul>
            <li><strong>Productive vs Unproductive Debt:</strong> An education loan or small business tool loan increases future earning capacity; high-interest credit card debt (36–42% p.a.) for impulse shopping creates a dangerous <strong>debt trap</strong>.</li>
            <li><strong>Golden Digital Rule:</strong> You NEVER enter your <strong>UPI PIN</strong> or share an <strong>OTP / CVV</strong> to <em>receive</em> money! Only enter a PIN when sending/paying money out.</li>
          </ul>
        </div>

        <h2>4. Step-by-Step Financial Calculations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — The Magic of Starting Early (Compounding)</span>
          <p><strong>Problem:</strong> Compare ₹10,000 invested at <span class="note-formula">10% p.a.</span> for 2 years under Simple Interest vs Compound Interest (compounded annually).</p>
          <ol>
            <li><strong>Simple Interest:</strong> <span class="note-formula">SI = (10000 &times; 10 &times; 2)/100 = ₹2,000</span> &rArr; Final Amount = <strong>₹12,000</strong>.</li>
            <li><strong>Compound Interest:</strong> <span class="note-formula">A = 10000(1 + 0.10)<sup>2</sup> = 10000 &times; 1.21 = ₹12,100</span>. Over 20 years, simple interest gives ₹30,000, whereas compounding explodes to <strong>₹67,275</strong>!</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Real Return vs Inflation</span>
          <p><strong>Problem:</strong> A savings account pays <span class="note-formula">3.5%</span> interest per year while inflation is <span class="note-formula">6%</span> per year. Are you gaining or losing purchasing power?</p>
          <p><strong>Solution:</strong> Real return &approx; <span class="note-formula">3.5% &minus; 6% = -2.5%</span>. Your cash balance grows numerically, yet buys <strong>2.5% less goods</strong> after a year—illustrating why long-term goals need inflation-beating instruments.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Spotting a UPI Phishing Scam</span>
          <p><strong>Scenario:</strong> A stranger buying your old bicycle online sends a QR code saying "Scan and enter your UPI PIN to receive ₹3,000 advance." Should you scan?</p>
          <p><strong>Solution:</strong> <strong>No!</strong> Scanning a payment request QR and entering a UPI PIN <em>debits</em> money from your account, never credits it.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Insurance is protection, not a lottery:</strong> Buy pure health/term insurance to transfer catastrophic financial risk rather than mixing costly investment policies.</li>
            <li><strong>Minimum Credit Card Due Trap:</strong> Paying only the "minimum due" keeps compounding interest up to 3%+ per month on the remaining balance.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Personal Finance — Budgeting, Interest & Cyber Safety Sheet",
          description: "Quick student handbook for 50-30-20 budgeting, compounding, and UPI safety.",
          htmlContent: `
            <h2>Personal Finance Quick Sheet</h2>
            <ul>
              <li><strong>50-30-20 Rule:</strong> 50% Needs, 30% Wants, 20% Savings/Investments.</li>
              <li><strong>Compounding:</strong> <span class="note-formula">A = P(1 + R/100)<sup>T</sup></span> — time is the biggest multiplier!</li>
              <li><strong>Rule of 72:</strong> Years to double money &approx; <span class="note-formula">72 / Interest Rate (%)</span>.</li>
              <li><strong>Cyber Rule:</strong> Never share OTP/CVV; PIN is ONLY for outgoing payments.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "If you keep ₹50,000 in an account earning 4% annual interest while annual inflation is 6%, what happens to your purchasing power over one year?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It rises by 10%" },
            { id: "b", text: "It rises by 2%" },
            { id: "c", text: "It declines by approximately 2% because prices grew faster than interest" },
            { id: "d", text: "It stays completely unchanged" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Real purchasing power return ≈ nominal interest (4%) - inflation (6%) = -2%, meaning your savings can buy fewer goods than a year earlier.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A buyer claiming to send money via UPI asks you to scan a QR code and enter your UPI PIN to 'accept the payment'. What will happen if you enter your PIN?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Money will be credited to your bank account" },
            { id: "b", text: "Money will be debited (stolen) from your bank account" },
            { id: "c", text: "Your bank will double your interest rate" },
            { id: "d", text: "Nothing happens because UPI PIN is only decorative" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Entering a UPI PIN exclusively authorises outgoing debit transfers; receiving funds never requires scanning a collect QR or entering your PIN.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under the 'Pay Yourself First' budgeting habit, you should save a planned portion immediately upon receiving income rather than saving whatever happens to remain at month-end.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Transferring your savings share first ensures consistent emergency-fund and goal growth instead of letting discretionary wants consume all income.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sound personal finance practices for students and young earners:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Distinguishing essential needs from discretionary wants in a monthly budget" },
            { id: "b", text: "Building a liquid emergency fund before taking high-risk investments" },
            { id: "c", text: "Using compound interest early over long horizons to multiply savings" },
            { id: "d", text: "Paying only the minimum due on credit cards indefinitely without checking interest rates" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Budgeting, building an emergency buffer, and harnessing compounding early are pillars of financial health; revolving minimum credit card dues leads to costly debt traps.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "According to the 50–30–20 personal budgeting rule, how should monthly take-home income be allocated across Needs, Wants, and Savings/Investments?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "50% Entertainment Wants, 30% Credit Debt, 20% Essential Food" },
            { id: "b", text: "50% Savings, 30% Needs, 20% Taxes" },
            { id: "c", text: "50% Essential Needs, 30% Discretionary Wants, 20% Savings & Investments" },
            { id: "d", text: "80% Wants, 20% Needs, 0% Emergency Fund" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The 50-30-20 guideline dedicates 50% to essentials (food, shelter, school fees), 30% to discretionary lifestyle wants, and 20% first to emergency savings and long-term investments.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Compare ₹10,000 invested at 10% p.a. for 2 years under Simple Interest vs Compound Interest (compounded annually), and estimate how many years it takes money to double at 8% p.a. using the Rule of 72:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "SI ₹12,000 vs CI ₹12,100; ~9 years" },
            { id: "b", text: "SI ₹11,000 vs CI ₹12,000; ~7.2 years" },
            { id: "c", text: "SI ₹12,000 vs CI ₹12,000; ~12 years" },
            { id: "d", text: "SI ₹12,100 vs CI ₹12,200; ~6 years" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "SI = 10000 + (10000×10×2)/100 = ₹12,000; CI = 10000×(1.10)^2 = ₹12,100. By Rule of 72, doubling time ≈ 72 / 8 = 9 years.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Kabir buys a luxury gaming console on a 36% p.a. credit card and pays only the 'minimum due' monthly, whereas Meera buys pure Term Life and Health Insurance for her family and takes an affordable education loan for a technical diploma. Contrast their choices:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kabir builds healthy long-term wealth while Meera loses money on insurance" },
            { id: "b", text: "Both are trapped in identical unproductive debt" },
            { id: "c", text: "Paying minimum credit card due cancels all 36% annual interest charges" },
            { id: "d", text: "Kabir falls into a compounding high-interest debt trap on a depreciating want, whereas Meera transfers catastrophic risk via insurance and uses productive education debt" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Revolving credit card debt compounds rapidly at ~36–42% p.a., whereas insurance shields emergency savings and education loans expand future earning capacity.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Pure Health Insurance and Term Life Insurance are primarily short-term speculative lotteries meant to double your deposit every 12 months rather than risk-transfer protection.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Insurance is risk protection transferring catastrophic medical or income-loss shocks away from family savings—it is not an investment lottery.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements about banking safety, compounding, and inflation-beating instruments:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bank savings and Fixed Deposits (FDs) in scheduled Indian banks carry DICGC deposit insurance up to ₹5 lakh" },
            { id: "b", text: "Equity mutual funds involve short-term volatility yet help beat inflation over 5–15+ year goals" },
            { id: "c", text: "Over 20 years at 10% p.a., ₹10,000 grows to ₹67,275 under annual compounding vs ₹30,000 under Simple Interest" },
            { id: "d", text: "You must type your secret UPI PIN whenever someone transfers money into your account" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are financially sound and exact; UPI PINs are ONLY required for sending money out, never for receiving funds.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "From Ideas to Startups",
      description:
        "Ch. 15 — Entrepreneurial mindset, identifying pain points via Design Thinking, Value Proposition, Minimum Viable Product (MVP), revenue, fixed vs variable costs, profit, break-even analysis, ethical/social enterprises, and India's startup ecosystem.",
      htmlContent: `
        <h2>1. Entrepreneurship & Solving Real Pain Points</h2>
        <p>A <strong>startup</strong> is a newly launched venture built to solve a real customer or societal problem through an innovative, scalable product or service. Great entrepreneurs do not start by falling in love with a random invention—they start by deeply observing a <strong>user pain point</strong>!</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Five Steps of Design Thinking</span>
          <ol>
            <li><strong>Empathise:</strong> Interview and observe users closely to uncover genuine frustrations (not assumed ones).</li>
            <li><strong>Define:</strong> Frame a sharp problem statement ("Rural clinics lose vaccine potency due to 6-hour power cuts").</li>
            <li><strong>Ideate:</strong> Brainstorm wide creative solutions without premature judgement.</li>
            <li><strong>Prototype (MVP):</strong> Build a low-cost <strong>Minimum Viable Product</strong>—the simplest testable version—to gather real feedback early before spending lakhs.</li>
            <li><strong>Test &amp; Iterate:</strong> Measure user reaction, pivot or refine quickly.</li>
          </ol>
        </div>

        <h2>2. Business Model Essentials: Revenue, Costs & Break-Even</h2>
        <table>
          <thead>
            <tr>
              <th>Term</th>
              <th>Definition &amp; Formula</th>
              <th>Example (Student Eco-Notebooks Startup)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Fixed Costs (FC)</strong></td>
              <td>Costs unchanged regardless of units sold</td>
              <td>Binding machine rent + website domain = ₹6,000/month</td>
            </tr>
            <tr>
              <td><strong>Variable Cost (VC)</strong></td>
              <td>Cost per extra unit produced</td>
              <td>Recycled paper + ink per notebook = ₹30/unit</td>
            </tr>
            <tr>
              <td><strong>Selling Price (SP) &amp; Revenue</strong></td>
              <td><span class="note-formula">Revenue = Price &times; Quantity Sold</span></td>
              <td>Sold at ₹60/notebook</td>
            </tr>
            <tr>
              <td><strong>Contribution Margin &amp; Break-Even</strong></td>
              <td><span class="note-formula">Break-Even Units = FC / (SP &minus; VC)</span></td>
              <td>Contribution = <span class="note-formula">60 &minus; 30 = ₹30</span>; Break-Even = <span class="note-formula">6000 / 30 = 200 notebooks</span></td>
            </tr>
            <tr>
              <td><strong>Profit (Net Surplus)</strong></td>
              <td><span class="note-formula">Profit = Total Revenue &minus; Total Cost</span></td>
              <td>Selling 300 notebooks gives <span class="note-formula">18,000 &minus; (6,000 + 9,000) = ₹3,000 profit</span></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Funding Pathways, Social Entrepreneurship & Startup India</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Bootstrapping vs External Capital & Social Impact</span>
          <ul>
            <li><strong>Bootstrapping:</strong> Funding initial growth using personal savings and customer revenues—keeps 100% ownership.</li>
            <li><strong>Grants, Angel Investors &amp; Venture Capital:</strong> Incubators (like Atal Incubation Centres / Startup India Seed Fund) offer mentorship and equity capital for high-growth scaling.</li>
            <li><strong>Social Enterprises:</strong> Ventures prioritising measurable social/environmental impact alongside financial sustainability (e.g., affordable solar lanterns, millet value-chains empowering farmers).</li>
          </ul>
        </div>

        <h2>4. Worked Startup Numericals & Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Break-Even & Profit Analysis</span>
          <p><strong>Problem:</strong> A school robotics kit startup incurs ₹24,000/month in fixed studio rent. Each kit costs ₹400 in parts and sells for ₹700. How many kits must be sold monthly to break even, and what is the profit on 120 kits?</p>
          <ol>
            <li>Contribution per kit = <span class="note-formula">SP &minus; VC = 700 &minus; 400 = ₹300</span>.</li>
            <li>Break-even point = <span class="note-formula">24,000 / 300 = 80 kits/month</span> (at 80 kits, Profit = 0).</li>
            <li>Profit at 120 kits = <span class="note-formula">(120 &minus; 80) &times; 300 = 40 &times; 300 = ₹12,000</span>!</li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why Launch an MVP Instead of a Full App?</span>
          <p><strong>Case:</strong> Two Class 9 students want to build a local tiffin-delivery app. Rather than spending ₹2 lakh coding iOS/Android apps first, they test an MVP using a WhatsApp order group + Google Form across 15 families for two weeks—discovering customers care most about punctual lunch timing and custom spice levels! Testing cheap saved money and sharpened the product.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Revenue Is NOT Profit!</span>
          <p><strong>Case:</strong> A pop-up food stall sells ₹50,000 worth of snacks in a festival (Revenue) while spending ₹38,000 on ingredients, ₹10,000 on stall rent, and ₹5,000 on helpers (Total Cost = ₹53,000). Despite high sales, it suffered a <strong>loss of ₹3,000</strong>!</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Revenue vs Profit:</strong> Revenue is total sales receipts; Profit is what remains only <em>after</em> subtracting both Fixed and Variable costs.</li>
            <li><strong>MVP means "Viable", not broken:</strong> An MVP must still genuinely solve the customer's core problem reliably—just without unnecessary extra features.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "A student startup making cloth tote bags has fixed monthly costs of ₹12,000. Each bag costs ₹90 in material/stitching and sells for ₹150. What is the break-even sales quantity per month?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "80 bags" },
            { id: "b", text: "134 bags" },
            { id: "c", text: "200 bags" },
            { id: "d", text: "100 bags" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Contribution per bag = SP - VC = 150 - 90 = ₹60. Break-even quantity = Fixed Cost / Contribution = 12,000 / 60 = 200 bags.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the primary purpose of building a Minimum Viable Product (MVP) in a startup?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To spend the entire annual budget before talking to any customer" },
            { id: "b", text: "To test the core solution with real users quickly and cheaply, gathering feedback before scaling" },
            { id: "c", text: "To avoid calculating fixed and variable costs" },
            { id: "d", text: "To guarantee monopoly status without marketing" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An MVP delivers the simplest working version of a product so founders can validate customer demand and refine features with minimal wasted capital.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a startup's total sales revenue increases from ₹1 lakh to ₹5 lakh, it is guaranteed to earn a positive profit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Profit equals Total Revenue minus Total Costs; if total fixed + variable expenses exceed ₹5 lakh, the startup still incurs a loss.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL core principles of Design Thinking and sustainable entrepreneurship:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Empathising with real users to identify genuine pain points before building solutions" },
            { id: "b", text: "Bootstrapping early operations through customer revenue and lean savings" },
            { id: "c", text: "Creating social enterprises that balance measurable community impact with financial viability" },
            { id: "d", text: "Treating customer feedback as irrelevant once a logo is designed" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "User empathy, lean bootstrapping, and sustainable social-impact models drive resilient startups; ignoring user feedback is a leading cause of startup failure.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the correct sequence of the five stages in Design Thinking used by entrepreneurs to build customer-centred solutions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Test -> Prototype -> Spend Capital -> Ideate -> Empathise" },
            { id: "b", text: "Empathise -> Define -> Ideate -> Prototype (MVP) -> Test & Iterate" },
            { id: "c", text: "Ideate -> Skip Testing -> Borrow Debt -> Launch Final App" },
            { id: "d", text: "Define -> Patent Logo -> Ignore Interviews -> Scale" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Design Thinking starts by empathising with users to uncover real pain points, framing a crisp problem, brainstorming, building a low-cost MVP, and iterating on feedback.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A school robotics kit startup incurs ₹24,000/month in fixed studio rent. Each kit costs ₹400 in parts and sells for ₹700. Find the monthly break-even quantity and the net profit if 120 kits are sold in a month:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "80 kits; ₹12,000 profit" },
            { id: "b", text: "60 kits; ₹24,000 profit" },
            { id: "c", text: "80 kits; ₹36,000 profit" },
            { id: "d", text: "100 kits; ₹6,000 profit" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Contribution per kit = 700 − 400 = ₹300. Break-even = 24,000 / 300 = 80 kits. At 120 kits, profit = (120 − 80) × 300 = ₹12,000.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: A festival food stall earns ₹50,000 in total sales while spending ₹38,000 on ingredients, ₹10,000 on rent, and ₹5,000 on helpers. Separately, two students pilot a tiffin service using a WhatsApp group + Google Form for 15 families before paying ₹2 lakh for an app. What two principles do these cases illustrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sales revenue equals net profit; apps must always be built before talking to users" },
            { id: "b", text: "Stall rent is a variable cost; WhatsApp pilots violate Startup India rules" },
            { id: "c", text: "High sales revenue can still yield a net loss (₹3,000 loss when costs hit ₹53,000), and launching a cheap MVP tests real customer priorities early" },
            { id: "d", text: "Profit equals Revenue + Fixed Cost; MVPs prohibit customer feedback" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Profit = Revenue − Total Cost (50,000 − 53,000 = −₹3,000 loss), and a lean MVP quickly revealed customer priorities (punctuality, spice levels) without wasting ₹2 lakh.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Bootstrapping a startup means immediately selling majority company equity to outside venture capital funds before interviewing any customer.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Bootstrapping funds early operations through personal savings and customer sales revenue, retaining 100% ownership.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate startup finance concepts and ecosystem terms:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Contribution Margin = Selling Price − Variable Cost, and Break-Even Units = Fixed Costs / Contribution Margin" },
            { id: "b", text: "Fixed Costs (e.g., studio rent and domain fee) stay constant regardless of units produced in the month" },
            { id: "c", text: "Atal Incubation Centres (AIC) and the Startup India Seed Fund provide mentorship and early support" },
            { id: "d", text: "An MVP means shipping a completely broken product that ignores the user's core problem" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; 'Viable' in MVP means the prototype must still reliably solve the customer's core pain point.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
