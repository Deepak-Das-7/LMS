import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS6_COMPUTER_VOCATIONAL: SeedSubjectSpec = {
  name: "Computer Science & Vocational Skills",
  description:
    "NCF-SE Kaushal Bodh & Middle Stage Computer Science (Class 6) — Hands-on Vocational Projects (Kitchen Gardening, Electrical Safety), Binary Number Systems, Algorithms & Flowcharts, Spreadsheets, Scratch Block Coding, HTML Basics, and Digital Citizenship.",
  books: [
    {
      title: "Class 6 Kaushal Bodh & Computer Science — Complete Study & Lab Handbook",
      author: "EduPulse STEM & Vocational Faculty",
      publisher: "EduPulse NCF-SE Study Series",
      language: "English",
      description:
        "Downloadable PDF companion covering Class 6 Kaushal Bodh vocational projects (kitchen gardening & safe home electrical circuits) alongside binary numbers, flowcharts, spreadsheet formulas, Scratch programming, HTML tags, and cyber citizenship.",
      fileName: "class6-computer-vocational-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Kaushal Bodh Projects & Computational Foundations (Ch. 1 - 4)",
          lines: [
            "1. Kitchen Gardening & Soil Science: Soil texture (sand, silt, clay, loam), NPK nutrients, vermicomposting, organic pest control (neem oil) & crop spacing.",
            "2. Basics of Electrical Circuits & Home Safety: Conductors vs insulators, series/parallel lamps, MCB vs fuse, earthing wire, and never touching wet switches.",
            "3. Number Systems (Binary & Decimal): Base-10 positional weights (10^2, 10^1, 10^0) vs Base-2 bits (128, 64, 32, 16, 8, 4, 2, 1); decimal-to-binary division-by-2.",
            "4. Algorithmic Thinking & Flowcharts: Decomposition, finite unambiguous steps, standard ISO flowchart symbols (Oval, Parallelogram, Rectangle, Diamond, Arrows).",
          ],
        },
        {
          heading: "Part II: Productivity Tools, Coding & Digital Safety (Ch. 5 - 8)",
          lines: [
            "5. Spreadsheet Mastery: Cell addresses (A1, B4), ranges (B2:B10), formulas (=SUM, =AVERAGE, =MIN, =MAX, =COUNT), and choosing Bar/Line/Pie charts.",
            "6. Block Coding in Scratch: Stage coordinates (x: -240..240, y: -180..180), sprites, costumes, events, forever/repeat loops, and if-then collision sensing.",
            "7. Introduction to HTML: Boilerplate (<!DOCTYPE html>, <html>, <head>, <body>), headings (<h1>-<h6>), paragraphs (<p>), formatting (<strong>, <em>), <br>, <hr>.",
            "8. Digital Citizenship & Fact-Checking: Positive digital footprint, STOP-BLOCK-TELL against cyberbullying, CRAAP / lateral reading verification of viral forwards.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 6 CS & Kaushal Bodh — Term I (Vocational Projects, Binary & Logic) Exam",
      description:
        "Comprehensive Term I assessment covering Kitchen Gardening, Electrical Home Safety, Binary/Decimal Systems, and Algorithms & Flowcharts (Ch. 1–4).",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Kitchen Gardening & Soil Science (Vocational Project — Kaushal Bodh)",
        "Basics of Electrical Circuits & Home Safety (Vocational Project — Kaushal Bodh)",
        "Number Systems: Binary & Decimal Representation",
        "Algorithmic Thinking & Flowcharts",
      ],
    },
    {
      title: "Class 6 CS & Kaushal Bodh — Term II (Spreadsheets, Scratch, HTML & Cyber Safety) Exam",
      description:
        "Comprehensive Term II assessment covering Spreadsheet Formulas & Charts, Scratch Coding, HTML Structure, and Digital Citizenship (Ch. 5–8).",
      durationMinutes: 35,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Spreadsheet Mastery: Formulas, Charts & Data Tables",
        "Block Coding in Scratch: Games & Interactive Stories",
        "Introduction to HTML: Structuring Simple Webpages",
        "Digital Citizenship, Cyberbullying Prevention & Fact-Checking",
      ],
    },
  ],
  chapters: [
    {
      title: "Kitchen Gardening & Soil Science (Vocational Project — Kaushal Bodh)",
      description:
        "NCF-SE Kaushal Bodh Project — Planning a school or home kitchen garden: soil testing, composting organic waste, sowing seasonal herbs/vegetables, drip watering, and eco-friendly pest management.",
      htmlContent: `
        <h2>1. Learning Objectives & Why Kitchen Gardening Matters</h2>
        <p>Under NCERT's <strong>Kaushal Bodh</strong> vocational curriculum, hands-on work with living plants builds scientific observation, patience, nutrition awareness, and sustainable living skills. A <strong>kitchen garden</strong> (poshan vatika) uses backyard patches, grow-bags, or recycled balcony containers to produce fresh, pesticide-free vegetables like spinach, tomatoes, chillies, coriander, and fenugreek (methi) right beside the home or school kitchen.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Science: Understanding Soil Types &amp; Soil Health</span>
          <p>Healthy plants begin with healthy <strong>loamy soil</strong>—a balanced mixture of sand (drainage), silt (mineral richness), clay (water retention), and decayed organic matter called <strong>humus</strong>. Gardeners check three primary macro-nutrients known as <strong>N-P-K</strong>:</p>
          <ul>
            <li><strong>Nitrogen (N):</strong> Fuels lush green leaf growth (vital for spinach, coriander, mint).</li>
            <li><strong>Phosphorus (P):</strong> Strengthens roots, flowers, and seed formation.</li>
            <li><strong>Potassium (K):</strong> Boosts immunity, fruit quality, and drought resistance (crucial for tomatoes and brinjal).</li>
          </ul>
        </div>

        <h2>2. Step-by-Step Vocational Project Workflow</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Key Action</th>
              <th>Tools &amp; Materials Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Site Selection</strong></td>
              <td>Choose a spot receiving <strong>5–6 hours of direct sunlight</strong> daily with easy water access.</td>
              <td>Measuring tape, sunlight observation log</td>
            </tr>
            <tr>
              <td><strong>2. Soil Preparation &amp; Composting</strong></td>
              <td>Loosen top 20–25 cm soil; mix garden soil, cocopeat/sand, and aged <strong>vermicompost</strong> in a <span class="note-formula">2 : 1 : 1</span> ratio.</td>
              <td>Hand trowel (khurpi), watering can, compost bin</td>
            </tr>
            <tr>
              <td><strong>3. Sowing &amp; Transplanting</strong></td>
              <td>Sow tiny seeds (methi, radish) directly at depth <span class="note-formula">2 &times; seed diameter</span>; transplant tomato/chilli seedlings in evening hours.</td>
              <td>Seeds, seedling trays, plant labels</td>
            </tr>
            <tr>
              <td><strong>4. Irrigation &amp; Mulching</strong></td>
              <td>Water at the root zone early morning; spread dry leaves (<strong>mulch</strong>) on soil to cut evaporation by 40%.</td>
              <td>Rose-head watering can or recycled-bottle dripper</td>
            </tr>
            <tr>
              <td><strong>5. Organic Pest Care</strong></td>
              <td>Inspect leaf undersides weekly; spray diluted <strong>neem oil solution</strong> instead of harsh synthetic chemicals.</td>
              <td>Spray bottle, neem oil, mild soap emulsifier</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Turning Kitchen Waste into "Black Gold" (Composting)</h2>
        <p>Nearly 40–50% of household waste consists of vegetable peels, fruit scraps, tea leaves, and dry garden leaves. Instead of sending this to landfills where it produces methane gas, we layer <strong>"Greens"</strong> (wet nitrogen-rich peels) and <strong>"Browns"</strong> (dry carbon-rich leaves/cardboard) in an aerated bin. Within 6–8 weeks, earthworms (<em>Eisenia fetida</em>) and beneficial microbes transform scraps into crumbly, sweet-smelling <strong>vermicompost</strong>.</p>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Composting Caution — What NOT to Add</span>
          <p>Never put cooked oily curries, meat, dairy, plastic wrappers, or pet waste into a school compost pit—they attract pests, create foul odours, and slow decomposition.</p>
        </div>

        <h2>4. Worked Project Examples &amp; Calculations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Soil Mix Ratio Calculation</span>
          <p><strong>Task:</strong> Your group needs <strong>24 kg</strong> of potting mix for 4 grow-bags using the ratio <span class="note-formula">Garden Soil : Sand : Vermicompost = 2 : 1 : 1</span>. Find the mass of each ingredient.</p>
          <p><strong>Solution:</strong> Total parts = <span class="note-formula">2 + 1 + 1 = 4 parts</span>. Each part = <span class="note-formula">24 / 4 = 6 kg</span>. Therefore, mix <strong>12 kg Garden Soil</strong>, <strong>6 kg Sand</strong>, and <strong>6 kg Vermicompost</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Testing Soil Texture by the "Jar Settling Test"</span>
          <p><strong>Activity:</strong> Half-fill a clear glass jar with garden soil, top with water, shake vigorously for 1 minute, and let stand for 24 hours. Heavy <strong>sand</strong> settles within 1 minute at the bottom, <strong>silt</strong> forms the middle layer after 2 hours, and fine <strong>clay</strong> stays suspended longest at the top—revealing your exact soil balance!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Diagnosing Yellow Lower Leaves</span>
          <p><strong>Observation:</strong> Tomato seedlings show pale yellow older leaves despite regular sunlight and moisture. What is missing?</p>
          <p><strong>Diagnosis:</strong> Likely <strong>Nitrogen (N) deficiency</strong> or waterlogged roots washing nutrients away. Top-dress with 2 handfuls of mature vermicompost and check pot drainage holes.</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid These Gardening Mistakes</span>
          <ul>
            <li><strong>Overwatering:</strong> Standing water suffocates roots and triggers fungal root rot—always poke drainage holes in pots!</li>
            <li><strong>Burying Tiny Seeds Too Deep:</strong> Seeds like coriander or lettuce run out of stored food before reaching sunlight if buried deeper than 1 cm.</li>
            <li><strong>Quick Summary:</strong> Loamy soil + 5–6 hrs sunlight + balanced N-P-K compost + mulching + neem-oil pest care = thriving kitchen garden.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Kitchen Garden Crop Calendar & Care Worksheet",
          description: "Quick reference chart for seasonal vegetable sowing, spacing, germination days, and natural pest remedies.",
          htmlContent: `
            <h2>Poshan Vatika Quick Reference</h2>
            <ul>
              <li><strong>Fast Crops (25–35 days):</strong> Palak (Spinach), Methi (Fenugreek), Radish, Coriander.</li>
              <li><strong>Fruiting Crops (60–80 days):</strong> Tomato, Green Chilli, Okra (Bhindi), Brinjal—require full sun &amp; staking.</li>
              <li><strong>Natural Remedies:</strong> Neem oil spray (aphids/whiteflies); crushed marigold border plants (repel soil nematodes); crushed eggshells (calcium boost).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which soil mixture is considered ideal for a kitchen garden because it balances drainage, aeration, moisture retention, and nutrients?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pure heavy clay with no drainage" },
            { id: "b", text: "Loamy soil enriched with organic compost (humus)" },
            { id: "c", text: "Dry beach sand alone" },
            { id: "d", text: "Crushed concrete gravel" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Loamy soil combines sand, silt, clay, and humus so roots receive oxygen, steady moisture, and essential minerals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the N-P-K fertilizer trio, which nutrient primarily promotes healthy green leafy growth in spinach and mint?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nitrogen (N)" },
            { id: "b", text: "Neon (Ne)" },
            { id: "c", text: "Sodium Chloride (NaCl)" },
            { id: "d", text: "Lead (Pb)" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Nitrogen (N) is a key building block of chlorophyll and plant proteins, driving vigorous leafy growth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Spreading dry leaves as mulch around garden plants helps conserve soil moisture and suppress weeds.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Organic mulching shades the soil surface, cuts evaporation, regulates temperature, and blocks weed seeds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Oily cooked food leftovers and plastic wrappers should be added to a school vermicompost pit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Plastic never biodegrades, and oily/cooked scraps attract rodents and harm earthworms.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sustainable practices recommended in a Kaushal Bodh kitchen garden:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ensuring pots have bottom drainage holes to prevent root rot" },
            { id: "b", text: "Layering kitchen vegetable peels and dry leaves to make compost" },
            { id: "c", text: "Using diluted neem oil spray for eco-friendly pest management" },
            { id: "d", text: "Flooding seedlings at hot noon every hour" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Drainage holes (a), composting (b), and neem oil (c) support plant health; midday flooding (d) wastes water and rots roots.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Your class needs 32 kg of potting mix in the ratio Garden Soil : Sand : Vermicompost = 2 : 1 : 1. How many kilograms of Garden Soil are required?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "8 kg" },
            { id: "b", text: "12 kg" },
            { id: "c", text: "16 kg" },
            { id: "d", text: "24 kg" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Total parts = 2 + 1 + 1 = 4 parts. One part = 32 / 4 = 8 kg. Garden Soil takes 2 parts = 2 × 8 = 16 kg (with 8 kg Sand and 8 kg Vermicompost).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "During the 'Jar Settling Test' for soil texture, which soil component settles at the very bottom within 1 minute?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fine clay particles" },
            { id: "b", text: "Heavy sand particles" },
            { id: "c", text: "Floating dry leaves" },
            { id: "d", text: "Dissolved nitrogen gas" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Heavy sand particles sink fastest to the bottom within 1 minute, silt forms the middle layer after ~2 hours, and tiny clay particles stay suspended longest near the top.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why should tiny seeds like coriander or methi be sown shallowly (about 2 × seed diameter) and tomato seedlings transplanted in the evening?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Deeply buried tiny seeds exhaust stored food before reaching sunlight, and evening transplanting reduces heat shock" },
            { id: "b", text: "Tiny seeds only germinate in complete darkness 15 cm underground" },
            { id: "c", text: "Transplanting at hot noon dries leaves faster so plants grow taller" },
            { id: "d", text: "Evening air turns clay soil into pure sand overnight" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Tiny seeds have minimal stored food and cannot push through thick soil layers; transplanting delicate seedlings in cool evening hours lets roots settle before midday sun.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In a kitchen garden, burying tiny fenugreek (methi) seeds 8 cm deep helps them sprout faster and stronger.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Small seeds should be sown at a depth of about 2 × seed diameter (less than 1 cm); burying them too deep prevents sprouts from reaching light.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate facts about plant nutrients and kitchen garden care:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Phosphorus (P) strengthens roots, flowers, and seed formation" },
            { id: "b", text: "Potassium (K) improves fruit quality and drought resistance" },
            { id: "c", text: "Pale yellow older lower leaves can signal Nitrogen deficiency or waterlogged roots" },
            { id: "d", text: "A kitchen garden thrives best in zero sunlight inside a closed cupboard" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Phosphorus (a), Potassium (b), and yellow-leaf Nitrogen diagnostics (c) are key gardening concepts; vegetables need 5–6 hours of direct daily sunlight.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Basics of Electrical Circuits & Home Safety (Vocational Project — Kaushal Bodh)",
      description:
        "NCF-SE Kaushal Bodh Project — Building safe low-voltage DC torch/LED circuits, distinguishing conductors vs insulators, series vs parallel wiring, MCB/fuse protection, and electrical safety rules.",
      htmlContent: `
        <h2>1. Learning Objectives & Safety First Mindset</h2>
        <p>Electricity powers lights, fans, pumps, and computers in every modern household—yet careless handling of mains electricity (<strong>230 V AC</strong> in India) can cause severe shocks or fires. In this Kaushal Bodh project, we learn how electrical circuits work safely using low-voltage <strong>1.5 V–9 V dry cells</strong>, while mastering vital real-world home electrical safety skills.</p>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Golden Safety Rule for Students</span>
          <p><strong>NEVER</strong> experiment with wall sockets, bare mains wires, or damaged chargers! All school circuit activities must use only low-voltage batteries (1.5 V AA/D cells or 9 V batteries).</p>
        </div>

        <h2>2. Essential Components of a Simple Circuit</h2>
        <p>A working electric circuit requires a <strong>closed conductive loop</strong> connecting four core parts:</p>
        <ul>
          <li><strong>Power Source:</strong> Dry cell or battery providing electrical energy (positive <code>+</code> and negative <code>-</code> terminals).</li>
          <li><strong>Conducting Path:</strong> Insulated copper wires carrying electric current when connected cleanly.</li>
          <li><strong>Load:</strong> Device that converts electrical energy into light, sound, or motion (LED, mini bulb, buzzer).</li>
          <li><strong>Switch:</strong> Control gate that cleanly opens (breaks) or closes (completes) the circuit path.</li>
        </ul>

        <h3>Conductors vs. Insulators</h3>
        <table>
          <thead>
            <tr>
              <th>Property</th>
              <th>Conductors</th>
              <th>Insulators</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Definition</strong></td>
              <td>Allow electric current to flow easily through them</td>
              <td>Block or strongly resist the flow of electric current</td>
            </tr>
            <tr>
              <td><strong>Examples</strong></td>
              <td>Copper, aluminium, silver, iron, tap/salt water, human body</td>
              <td>Dry PVC plastic, rubber, dry wood, glass, ceramic</td>
            </tr>
            <tr>
              <td><strong>Role in Home Wiring</strong></td>
              <td>Inner copper core of wires &amp; brass plug pins</td>
              <td>Outer coloured PVC sheath, screwdriver handles, rubber slippers</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Series vs. Parallel Circuits & Home Protection Devices</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Are Home Appliances Wired in Parallel?</span>
          <p>In a <strong>series circuit</strong>, current flows along a single path—if one bulb fuses, <em>all</em> bulbs go off, and voltage gets divided. In a <strong>parallel circuit</strong>, each bulb has its own independent branch across the power supply: every appliance receives full voltage, can be switched ON/OFF independently, and one faulty lamp does not turn off the whole house!</p>
        </div>

        <ul>
          <li><strong>Fuse vs. MCB (Miniature Circuit Breaker):</strong> A <em>fuse</em> contains a thin low-melting-point wire that melts and breaks the circuit during overload or short-circuit. A modern <strong>MCB</strong> automatically trips a magnetic/thermal switch off when excess current flows—and can simply be flipped back ON after fixing the fault!</li>
          <li><strong>Earthing (Green/Yellow Wire):</strong> The 3rd (thickest, longest) top pin on a 3-pin Indian plug connects metal appliance bodies (iron, fridge, geyser) safely to the ground so any leaked current drains to earth instead of shocking the user.</li>
        </ul>

        <h2>4. Worked Hands-On Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Building a Continuity Tester (Project Activity)</span>
          <p><strong>Task:</strong> Connect a 3 V battery holder, an LED (with a 220 &Omega; resistor), and two open test probes. Touch the probes to a steel spoon and a plastic ruler.</p>
          <p><strong>Observation &amp; Result:</strong> The LED glows brightly on the <strong>steel spoon</strong> (conductor, closing the loop) and stays OFF on the <strong>plastic ruler</strong> (insulator, leaving the circuit open). Remember: an LED is polarized—its longer leg (<strong>anode +</strong>) must face the battery's positive terminal!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Inspecting a 3-Pin Plug Safely (Teacher Demo)</span>
          <p><strong>Question:</strong> Why are the three wires inside an Indian household appliance cable coloured differently, and why is the top Earth pin longer?</p>
          <p><strong>Answer:</strong> Standard colour coding prevents lethal wiring errors: <strong>Red/Brown = Live (Phase)</strong>, <strong>Black/Blue = Neutral</strong>, and <strong>Green/Yellow = Earth</strong>. The Earth pin is longer so it connects to ground <em>first</em> when plugged in and disconnects <em>last</em> when pulled out.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Emergency Response When Someone Gets an Electric Shock</span>
          <p><strong>Question:</strong> A family member accidentally touches a faulty wet motor and cannot let go. What should you do FIRST?</p>
          <p><strong>Answer:</strong> <strong>NEVER grab them with bare hands!</strong> Immediately switch OFF the main power / trip the MCB, or stand on dry wood/rubber and push the wire away using a dry wooden broomstick before calling for medical help.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Checklist</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Home Safety Checklist</span>
          <ul>
            <li>Never touch switches or plug chargers with wet hands or while standing barefoot on a wet bathroom floor.</li>
            <li>Do not overload a single extension strip with high-power heaters, irons, and kettles (fire hazard!).</li>
            <li>Always replace frayed cables immediately and look for the <strong>ISI mark</strong> on electrical accessories.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Home Electrical Safety & Circuit Symbols Sheet",
          description: "Quick guide to standard circuit symbols, Indian wire colour codes, and emergency safety steps.",
          htmlContent: `
            <h2>Circuit Symbols &amp; Safety Quick Sheet</h2>
            <ul>
              <li><strong>Circuit Formula (Ohm's Concept):</strong> Closed loop = current flows; Open switch = zero current.</li>
              <li><strong>Wire Colour Code (India):</strong> Brown/Red = Live; Blue/Black = Neutral; Green/Yellow = Earth.</li>
              <li><strong>Safety Devices:</strong> MCB (resettable overload trip), ELCB/RCCB (detects earth leakage shock within milliseconds), Earthing wire (3rd top pin).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Why are lights and fans in a house connected in parallel rather than in series?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "So every appliance receives full voltage and works independently even if another fails" },
            { id: "b", text: "So turning off one bedroom light shuts down the entire house" },
            { id: "c", text: "Because parallel wires do not need any copper" },
            { id: "d", text: "To make batteries run out faster" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Parallel wiring supplies full rated voltage to every branch and lets each switch control its own appliance independently.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the purpose of the thicker, longer third (top) pin on an Indian 3-pin power plug?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It is only for decoration" },
            { id: "b", text: "It provides the Earth connection to safely carry leaked current from metal bodies to the ground" },
            { id: "c", text: "It doubles the electricity bill" },
            { id: "d", text: "It acts as a decorative antenna" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The top Earth pin connects first and protects users from shocks if a loose live wire touches the metal casing of an appliance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An MCB (Miniature Circuit Breaker) automatically switches off during an overload or short circuit and can be reset once the fault is fixed.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Unlike a traditional wire fuse that must be replaced after melting, an MCB trips open and can be safely switched back ON after resolving the fault.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Tap water and human skin are pure electrical insulators, so operating switches with wet hands is completely safe.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Tap water contains dissolved salts that conduct electricity well, dramatically increasing the risk of fatal electric shock.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL safe practices when working around home or school electricity:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Using only low-voltage dry cells (1.5 V–9 V) for student circuit projects" },
            { id: "b", text: "Switching off the main MCB before anyone touches a damaged appliance" },
            { id: "c", text: "Keeping hands completely dry before touching switches or plugs" },
            { id: "d", text: "Poking metal scissors into a wall socket to test current" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Low-voltage cells (a), cutting main power first (b), and dry hands (c) prevent shocks; inserting metal into wall sockets (d) is life-threatening.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which four essential parts must form a closed conductive loop in a working simple torch or LED circuit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Power source, conducting path, load, and switch" },
            { id: "b", text: "Wall socket, plastic spoon, wooden stick, and magnet" },
            { id: "c", text: "Rubber glove, fuse box, wooden table, and tape" },
            { id: "d", text: "Copper wire, glass bottle, sand, and dry leaf" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A complete simple circuit connects a power source (battery), conducting wires, a load (LED/bulb), and a switch to open or close the loop.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Indian household appliance cables, what are the standard wire colours for Live (Phase), Neutral, and Earth respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Green/Yellow = Live; White = Neutral; Red = Earth" },
            { id: "b", text: "Red/Brown = Live; Black/Blue = Neutral; Green/Yellow = Earth" },
            { id: "c", text: "Blue = Live; Green = Neutral; Black = Earth" },
            { id: "d", text: "All three wires must be plain white" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Standard Indian colour coding uses Red/Brown for Live (Phase), Black/Blue for Neutral, and Green/Yellow for Earth to prevent dangerous wiring mistakes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student connects a 3 V battery, an LED, and two test probes to build a continuity tester, then touches the probes across a steel spoon—yet the LED does not glow. What is the most likely mistake?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Steel is a pure insulator that blocks all current" },
            { id: "b", text: "The LED is polarized and its longer leg (anode +) was connected to the battery's negative (-) terminal" },
            { id: "c", text: "A 3 V battery is too weak to power any LED" },
            { id: "d", text: "Copper wires only conduct electricity when wet" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Steel is a conductor, so if the LED stays off, the most common reason is reversed LED polarity: the longer anode (+) leg must connect toward the battery's positive terminal.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In a series circuit of three bulbs, if one bulb fuses and breaks the path, the remaining two bulbs continue glowing at full brightness.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. In a series circuit, current follows a single path; when one bulb breaks the loop, the entire circuit opens and all bulbs turn off.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL correct emergency steps if someone gets an electric shock from a faulty appliance and cannot let go:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Immediately switch off the main power supply or trip the MCB" },
            { id: "b", text: "Stand on dry wood or rubber and push the wire away with a dry wooden stick" },
            { id: "c", text: "Never grab the person directly with bare hands while current is still live" },
            { id: "d", text: "Pour tap water over the appliance to cool the electricity down" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Cutting main power (a), using dry non-conducting tools (b), and avoiding bare-hand contact (c) save lives; pouring tap water (d) conducts electricity and worsens the shock.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Number Systems: Binary & Decimal Representation",
      description:
        "Understanding why computers use binary (0 and 1), bits and bytes, place values in Base-10 vs Base-2, and step-by-step conversion between Decimal and Binary numbers.",
      htmlContent: `
        <h2>1. Learning Objectives & Why Computers Speak Binary</h2>
        <p>Humans naturally count in the <strong>Decimal system (Base 10)</strong> using ten digits (<span class="note-formula">0, 1, 2, 3, 4, 5, 6, 7, 8, 9</span>), likely because we have ten fingers! Electronic computers, however, contain billions of microscopic switches called <strong>transistors</strong> that only have two reliable physical states: <strong>OFF (0)</strong> and <strong>ON (1)</strong>. Therefore, all text, images, audio, and numbers inside a computer are encoded in the <strong>Binary system (Base 2)</strong>.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Bits, Nibbles &amp; Bytes</span>
          <ul>
            <li><strong>Bit (Binary Digit):</strong> The smallest unit of data—either <code>0</code> or <code>1</code>.</li>
            <li><strong>Nibble:</strong> A group of <span class="note-formula">4 bits</span> (e.g., <code>1011</code>).</li>
            <li><strong>Byte:</strong> A group of <span class="note-formula">8 bits</span>—enough to represent 256 values (0 to 255) or one standard ASCII keyboard character like <code>'A'</code>!</li>
            <li><strong>Storage Ladder:</strong> <span class="note-formula">1 KB = 1024 Bytes</span>, <span class="note-formula">1 MB = 1024 KB</span>, <span class="note-formula">1 GB = 1024 MB</span>.</li>
          </ul>
        </div>

        <h2>2. Positional Place Values: Base 10 vs. Base 2</h2>
        <p>In Decimal (Base 10), each column moving left multiplies by <strong>10</strong> (<span class="note-formula">1, 10, 100, 1000...</span>). In Binary (Base 2), each column moving left multiplies by <strong>2</strong> (<span class="note-formula">1, 2, 4, 8, 16, 32, 64, 128...</span>).</p>
        <table>
          <thead>
            <tr>
              <th>Power of 2</th>
              <th><span class="note-formula">2^7</span></th>
              <th><span class="note-formula">2^6</span></th>
              <th><span class="note-formula">2^5</span></th>
              <th><span class="note-formula">2^4</span></th>
              <th><span class="note-formula">2^3</span></th>
              <th><span class="note-formula">2^2</span></th>
              <th><span class="note-formula">2^1</span></th>
              <th><span class="note-formula">2^0</span></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Place Weight</strong></td>
              <td>128</td>
              <td>64</td>
              <td>32</td>
              <td>16</td>
              <td>8</td>
              <td>4</td>
              <td>2</td>
              <td>1</td>
            </tr>
            <tr>
              <td><strong>Example (13)</strong></td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>1</td>
              <td>1</td>
              <td>0</td>
              <td>1</td>
            </tr>
          </tbody>
        </table>
        <p>Notice how easy checking <code>1101</code> is: <span class="note-formula">(1 &times; 8) + (1 &times; 4) + (0 &times; 2) + (1 &times; 1) = 8 + 4 + 0 + 1 = 13</span>!</p>

        <h2>3. Step-by-Step Worked Conversions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Convert Binary (10110)₂ to Decimal</span>
          <p><strong>Method:</strong> Multiply each binary digit by its power of 2 from right to left (<span class="note-formula">1, 2, 4, 8, 16</span>) and add:</p>
          <p><span class="note-formula">(1 &times; 16) + (0 &times; 8) + (1 &times; 4) + (1 &times; 2) + (0 &times; 1) = 16 + 0 + 4 + 2 + 0 = 22</span>.</p>
          <p><strong>Answer:</strong> <span class="note-formula">(10110)₂ = (22)₁₀</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Convert Decimal (25)₁₀ to Binary (Repeated Division by 2)</span>
          <p><strong>Method:</strong> Divide repeatedly by 2, record remainders, and read remainders from <strong>bottom to top</strong>:</p>
          <ul>
            <li><span class="note-formula">25 &divide; 2 = 12</span>, Remainder = <strong>1</strong> (LSB)</li>
            <li><span class="note-formula">12 &divide; 2 = 6</span>, Remainder = <strong>0</strong></li>
            <li><span class="note-formula">6 &divide; 2 = 3</span>, Remainder = <strong>0</strong></li>
            <li><span class="note-formula">3 &divide; 2 = 1</span>, Remainder = <strong>1</strong></li>
            <li><span class="note-formula">1 &divide; 2 = 0</span>, Remainder = <strong>1</strong> (MSB)</li>
          </ul>
          <p><strong>Answer:</strong> Reading bottom-to-top gives <span class="note-formula">(25)₁₀ = (11001)₂</span>. Check: <span class="note-formula">16 + 8 + 1 = 25</span>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — How Binary Represents Letters (ASCII Preview)</span>
          <p>In the ASCII table, uppercase <code>'A'</code> has decimal code <strong>65</strong>. Since <span class="note-formula">65 = 64 + 1</span>, its 8-bit binary representation is <span class="note-formula">01000001</span>. Every text message you send travels as lightning-fast streams of 0s and 1s!</p>
        </div>

        <h2>4. Common Mistakes &amp; Quick Tricks</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for These Common Errors!</span>
          <ul>
            <li><strong>Reading Remainders Upside Down:</strong> When converting Decimal &rarr; Binary, students often read remainders top-to-bottom instead of <strong>bottom-to-top</strong>! Always double-check by adding the powers of 2 back up.</li>
            <li><strong>Even vs. Odd Instant Check:</strong> Any binary number ending in <code>0</code> is <strong>even</strong>; any binary number ending in <code>1</code> is <strong>odd</strong>!</li>
            <li><strong>Subscripts Matter:</strong> Always write <span class="note-formula">(101)₂</span> vs <span class="note-formula">(101)₁₀</span> so nobody confuses binary five with decimal one hundred one.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Binary Reference Card (0–15) & Conversion Steps",
          description: "Quick 4-bit binary table for decimal 0 to 15 plus conversion checklist.",
          htmlContent: `
            <h2>4-Bit Binary Quick Table (0–15)</h2>
            <p>0=0000, 1=0001, 2=0010, 3=0011, 4=0100, 5=0101, 6=0110, 7=0111, 8=1000, 9=1001, 10=1010, 11=1011, 12=1100, 13=1101, 14=1110, 15=1111.</p>
            <ul>
              <li><strong>Decimal &rarr; Binary:</strong> Divide by 2 repeatedly, read remainders bottom-to-top.</li>
              <li><strong>Binary &rarr; Decimal:</strong> Multiply each bit by <span class="note-formula">..., 16, 8, 4, 2, 1</span> and add.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the decimal value of the binary number (1011)₂?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "9" },
            { id: "b", text: "11" },
            { id: "c", text: "13" },
            { id: "d", text: "15" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(1011)₂ = (1 × 8) + (0 × 4) + (1 × 2) + (1 × 1) = 8 + 0 + 2 + 1 = 11.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How is the decimal number 19 written in binary (Base 2)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10011" },
            { id: "b", text: "10101" },
            { id: "c", text: "11001" },
            { id: "d", text: "10010" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "19 = 16 + 2 + 1 = (1 × 16) + (0 × 8) + (0 × 4) + (1 × 2) + (1 × 1) = 10011.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "One Byte is equal to 8 bits.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. A standard Byte consists of 8 binary digits (bits), while 4 bits form a nibble.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Every binary number whose rightmost bit is 0 represents an odd decimal number.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The rightmost bit has weight 1; if it is 0, only even powers of 2 (2, 4, 8...) are added, so the number is always EVEN.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Binary and Digital Storage:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Computers use binary (0 and 1) because transistor switches have two stable states (OFF/ON)" },
            { id: "b", text: "The binary place values from right to left are 1, 2, 4, 8, 16, 32..." },
            { id: "c", text: "(1000)₂ equals decimal 8" },
            { id: "d", text: "Binary numbers may freely use digits 2 and 9" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) are accurate; binary only ever uses digits 0 and 1 (never 2 or 9).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the decimal value of the binary number (11010)₂?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "22" },
            { id: "b", text: "24" },
            { id: "c", text: "26" },
            { id: "d", text: "28" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "(11010)₂ = (1 × 16) + (1 × 8) + (0 × 4) + (1 × 2) + (0 × 1) = 16 + 8 + 0 + 2 + 0 = 26.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How is the decimal number 45 represented in binary (Base 2)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "101101" },
            { id: "b", text: "101110" },
            { id: "c", text: "110101" },
            { id: "d", text: "100111" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Repeated division by 2: 45÷2=22 R1, 22÷2=11 R0, 11÷2=5 R1, 5÷2=2 R1, 2÷2=1 R0, 1÷2=0 R1. Reading remainders bottom-to-top gives 101101 (32 + 8 + 4 + 1 = 45).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "How many bits form one Nibble, and how many distinct values (0 to 255) can one 8-bit Byte represent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 bits; 64 values" },
            { id: "b", text: "4 bits; 256 values" },
            { id: "c", text: "8 bits; 512 values" },
            { id: "d", text: "16 bits; 1024 values" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A nibble is a group of 4 bits (like 1011), while an 8-bit byte can represent 2^8 = 256 distinct values from 0 to 255.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When converting a decimal number to binary by repeated division by 2, you must read the remainders from top to bottom.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The first remainder is the Least Significant Bit (rightmost), so remainders must be read from bottom to top.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL binary numbers below that equal an EVEN decimal number greater than 10:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "(1100)₂" },
            { id: "b", text: "(10110)₂" },
            { id: "c", text: "(1001)₂" },
            { id: "d", text: "(1110)₂" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "(1100)₂ = 12, (10110)₂ = 22, and (1110)₂ = 14—all are even and greater than 10; (1001)₂ = 9, which is odd and less than 10.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Algorithmic Thinking & Flowcharts",
      description:
        "Computational thinking essentials — decomposition, writing clear unambiguous algorithms, standard flowchart shapes (Start/Stop, Input/Output, Process, Decision), and tracing loop/branch flowcharts.",
      htmlContent: `
        <h2>1. Learning Objectives & Computational Thinking</h2>
        <p>Before writing a single line of Python or Scratch code, skilled problem solvers design a clear plan. <strong>Computational thinking</strong> breaks messy real-world problems into small, logical steps that either a human or a computer can follow without guesswork.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Pillars of Computational Thinking</span>
          <ul>
            <li><strong>Decomposition:</strong> Splitting a big task (e.g., organizing a school science fair) into smaller sub-tasks.</li>
            <li><strong>Pattern Recognition:</strong> Spotting repeated rules (e.g., all odd numbers leave remainder 1 when divided by 2).</li>
            <li><strong>Abstraction:</strong> Focusing on essential details while hiding unnecessary clutter (like a metro map).</li>
            <li><strong>Algorithm Design:</strong> Writing a finite, step-by-step recipe to solve the problem accurately.</li>
          </ul>
        </div>

        <h2>2. What Makes a Good Algorithm?</h2>
        <p>An <strong>algorithm</strong> is a finite, ordered sequence of unambiguous instructions that takes valid <strong>input</strong>, performs clear operations, and terminates with the correct <strong>output</strong>. Saying <em>"Add a pinch of salt"</em> is vague, whereas <em>"Add 2 grams of salt and stir for 30 seconds"</em> is unambiguous!</p>

        <h2>3. Standard Flowchart Symbols</h2>
        <p>A <strong>flowchart</strong> is a visual diagram of an algorithm using standardized shapes connected by directional arrows (flowlines):</p>
        <table>
          <thead>
            <tr>
              <th>Symbol Shape</th>
              <th>Name</th>
              <th>Purpose &amp; Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Oval / Pill</strong></td>
              <td>Terminator</td>
              <td>Marks the single <code>START</code> and <code>STOP</code> points of the flowchart.</td>
            </tr>
            <tr>
              <td><strong>Parallelogram</strong></td>
              <td>Input / Output (I/O)</td>
              <td>Receives user data (<code>Input A, B</code>) or shows results (<code>Print Sum</code>).</td>
            </tr>
            <tr>
              <td><strong>Rectangle</strong></td>
              <td>Process</td>
              <td>Performs calculations or variable updates (<code>Sum = A + B</code>).</td>
            </tr>
            <tr>
              <td><strong>Diamond</strong></td>
              <td>Decision</td>
              <td>Asks a Yes/No condition (<code>Is Age &gt;= 18?</code>) with two labelled outgoing branches (<code>Yes</code> / <code>No</code>).</td>
            </tr>
            <tr>
              <td><strong>Arrows (&rarr;)</strong></td>
              <td>Flowlines</td>
              <td>Show the exact direction of execution from one step to the next.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Algorithm &amp; Flowchart Walkthroughs</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Algorithm to Find the Larger of Two Numbers</span>
          <ol>
            <li><strong>START</strong></li>
            <li><strong>INPUT</strong> two numbers <code>A</code> and <code>B</code>.</li>
            <li><strong>DECISION:</strong> Is <code>A &gt; B</code>?
              <ul>
                <li>If <strong>Yes</strong>, <strong>PRINT</strong> <code>A is larger</code>.</li>
                <li>If <strong>No</strong>, check if <code>B &gt; A</code> (else print <code>Both are equal</code>).</li>
              </ul>
            </li>
            <li><strong>STOP</strong></li>
          </ol>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Tracing a Loop Flowchart (Sum of 1 to 4)</span>
          <p>Suppose we initialize <code>N = 1</code>, <code>Sum = 0</code>. Inside a loop: <em>Is N &le; 4?</em> If <strong>Yes</strong>: <code>Sum = Sum + N</code>, <code>N = N + 1</code>, and loop back to the Decision diamond! Trace table:</p>
          <ul>
            <li>Start: <code>N=1, Sum=0</code> &rarr; Pass 1: <code>Sum=1, N=2</code> &rarr; Pass 2: <code>Sum=3, N=3</code> &rarr; Pass 3: <code>Sum=6, N=4</code> &rarr; Pass 4: <code>Sum=10, N=5</code>.</li>
            <li>At <code>N=5</code>, condition <code>5 &le; 4</code> is <strong>No</strong> &rarr; exit loop, <strong>PRINT</strong> <code>10</code>, <strong>STOP</strong>!</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Real-Life Even or Odd Check</span>
          <p><strong>Condition:</strong> Inside the Decision diamond, write <span class="note-formula">Is (Num mod 2 == 0)?</span> where <code>mod</code> gives the remainder after dividing by 2. If Yes &rarr; Output <code>"Even"</code>; If No &rarr; Output <code>"Odd"</code>.</p>
        </div>

        <h2>5. Common Mistakes &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Flowchart Rules to Remember</span>
          <ul>
            <li>A Decision diamond MUST have <strong>1 incoming arrow</strong> and <strong>2 clearly labelled outgoing arrows</strong> (Yes/No or True/False).</li>
            <li>Never put calculations inside a Parallelogram—calculations belong strictly inside a <strong>Rectangle</strong>!</li>
            <li>Always check that loop counters increment so your flowchart never gets stuck in an <strong>infinite loop</strong>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Flowchart Symbols & Trace Table Practice Sheet",
          description: "Cheat sheet of ISO flowchart shapes and dry-run trace table steps.",
          htmlContent: `
            <h2>Flowchart Quick Guide</h2>
            <ul>
              <li><strong>Oval:</strong> Start / Stop</li>
              <li><strong>Parallelogram:</strong> Input / Print</li>
              <li><strong>Rectangle:</strong> Calculate / Assign (<span class="note-formula">Area = L &times; B</span>)</li>
              <li><strong>Diamond:</strong> Condition (<span class="note-formula">Marks &ge; 40?</span>) with Yes/No branches</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which flowchart symbol is used to ask a Yes/No condition such as 'Is Marks >= 40?'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rectangle" },
            { id: "b", text: "Parallelogram" },
            { id: "c", text: "Diamond" },
            { id: "d", text: "Oval" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "A Diamond represents a decision/branch point with two labelled outgoing paths (Yes/No or True/False).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which flowchart shape correctly represents Input (reading a number) and Output (displaying the answer)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Parallelogram" },
            { id: "b", text: "Diamond" },
            { id: "c", text: "Circle" },
            { id: "d", text: "Hexagon" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Parallelograms denote Input/Output steps, while Rectangles denote internal processing or arithmetic calculations.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An algorithm must eventually terminate after a finite number of clear steps rather than running forever.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Finiteness and unambiguity are defining properties of a valid algorithm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Breaking a complex project like 'Organizing Sports Day' into smaller tasks (schedule, scoring, refreshments) is called Decomposition.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Decomposition divides a large problem into manageable sub-problems.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct rules for drawing clean flowcharts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Start and Stop are placed inside Oval terminators" },
            { id: "b", text: "Arrows show the direction of control flow" },
            { id: "c", text: "A Decision diamond has labelled outgoing branches such as Yes and No" },
            { id: "d", text: "Flowlines may cross randomly without arrowheads so readers guess the order" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Terminators (a), directional arrows (b), and labelled decision branches (c) ensure clarity; unlabelled random lines (d) violate flowchart standards.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Focusing only on station names and route connections on a metro map while hiding street clutter is an example of which computational thinking pillar?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Abstraction" },
            { id: "b", text: "Infinite looping" },
            { id: "c", text: "Binary division" },
            { id: "d", text: "Hardware assembly" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Abstraction keeps essential information while hiding unnecessary details so a problem becomes easier to understand and solve.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Trace this loop flowchart: start with N = 1 and Sum = 0. While N <= 5, compute Sum = Sum + N and N = N + 1. What final value of Sum is printed when the loop exits?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10" },
            { id: "b", text: "12" },
            { id: "c", text: "15" },
            { id: "d", text: "21" },
          ],
          correctAnswers: ["c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Tracing N from 1 to 5 adds 1 + 2 + 3 + 4 + 5 = 15. When N becomes 6, N <= 5 is No, so the loop exits and prints 15.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Inside which flowchart symbol should the step 'Area = Length * Breadth' be placed, and what happens if a loop counter is never updated?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rectangle; forgetting to update the counter creates an infinite loop" },
            { id: "b", text: "Parallelogram; the flowchart automatically guesses the answer" },
            { id: "c", text: "Oval; the calculation skips to STOP" },
            { id: "d", text: "Diamond; it draws a pie chart" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Arithmetic assignments and processing steps belong in a Rectangle, and failing to increment/update a loop counter causes the exit condition to stay false forever (an infinite loop).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A Decision diamond in a standard flowchart should have one incoming arrow and two clearly labelled outgoing branches such as Yes and No.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Every decision symbol evaluates a binary condition and branches cleanly into Yes/No (or True/False) paths.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL characteristics of a well-written, valid algorithm:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Contains a finite, ordered sequence of steps that eventually stops" },
            { id: "b", text: "Uses clear, unambiguous instructions such as 'Add 2 grams of salt and stir for 30 seconds'" },
            { id: "c", text: "Takes valid inputs and produces the expected output" },
            { id: "d", text: "Uses vague phrases like 'add a little bit if you feel like it'" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Algorithms must be finite (a), unambiguous (b), and map inputs to outputs (c); vague guesswork (d) breaks algorithmic precision.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Spreadsheet Mastery: Formulas, Charts & Data Tables",
      description:
        "Working with spreadsheets (LibreOffice Calc / Excel / Google Sheets) — rows, columns, cell addresses, ranges, formulas (=SUM, =AVERAGE, =MIN, =MAX, =COUNT), sorting, and creating Bar/Line/Pie charts.",
      htmlContent: `
        <h2>1. Learning Objectives & Why Spreadsheets Are Superpowers</h2>
        <p>Whether tracking monthly household expenses, recording school science experiment measurements, or calculating class marks, a <strong>spreadsheet</strong> (such as LibreOffice Calc, Microsoft Excel, or Google Sheets) organizes numbers into a smart electronic grid that recalculates totals automatically whenever any number changes!</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Anatomy of a Worksheet</span>
          <ul>
            <li><strong>Columns:</strong> Vertical lines labelled by letters (<code>A, B, C, ... Z, AA</code>).</li>
            <li><strong>Rows:</strong> Horizontal lines labelled by numbers (<code>1, 2, 3, ...</code>).</li>
            <li><strong>Cell &amp; Cell Address:</strong> The intersection of a column and row—for example, Column <code>C</code> and Row <code>5</code> form cell <strong><code>C5</code></strong>.</li>
            <li><strong>Cell Range:</strong> A rectangular block written with a colon—e.g., <strong><code>B2:B8</code></strong> means all cells from B2 down through B8.</li>
          </ul>
        </div>

        <h2>2. Essential Formulas &amp; Built-in Functions</h2>
        <p>Every spreadsheet formula MUST begin with an <strong>equals sign (<code>=</code>)</strong>! Without <code>=</code>, the software treats your entry as ordinary text instead of calculating it.</p>
        <table>
          <thead>
            <tr>
              <th>Function / Formula</th>
              <th>What It Does</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>=A2 + B2</code></td>
              <td>Basic arithmetic (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>)</td>
              <td><code>=B2*C2</code> multiplies price &times; quantity</td>
            </tr>
            <tr>
              <td><code>=SUM(range)</code></td>
              <td>Adds all numbers in the specified range</td>
              <td><code>=SUM(B2:B6)</code></td>
            </tr>
            <tr>
              <td><code>=AVERAGE(range)</code></td>
              <td>Finds the arithmetic mean of numeric cells</td>
              <td><code>=AVERAGE(C2:C6)</code></td>
            </tr>
            <tr>
              <td><code>=MAX(range)</code> / <code>=MIN(range)</code></td>
              <td>Finds the highest or lowest value in a range</td>
              <td><code>=MAX(D2:D30)</code> finds top score</td>
            </tr>
            <tr>
              <td><code>=COUNT(range)</code></td>
              <td>Counts how many cells in the range contain numbers</td>
              <td><code>=COUNT(B2:B20)</code></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Choosing the Right Chart Type</h2>
        <p>Numbers inside a table become much easier to interpret when turned into a visual <strong>chart</strong>:</p>
        <ul>
          <li><strong>Column / Bar Chart:</strong> Best for comparing categories side-by-side (e.g., marks across 5 subjects or rainfall across 4 cities).</li>
          <li><strong>Line Chart:</strong> Best for showing trends over continuous time (e.g., daily morning temperatures across a month).</li>
          <li><strong>Pie Chart:</strong> Best for showing percentage shares of a single whole (100% — e.g., monthly budget breakdown).</li>
        </ul>

        <h2>4. Worked Spreadsheet Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Class Marks Table</span>
          <p>Suppose Rohan's marks in 5 subjects sit in cells <code>B2</code> to <code>F2</code>: <code>84, 90, 76, 88, 92</code>.</p>
          <ul>
            <li>Total Marks in <code>G2</code>: <span class="note-formula">=SUM(B2:F2)</span> &rarr; <strong>430</strong>.</li>
            <li>Average Marks in <code>H2</code>: <span class="note-formula">=AVERAGE(B2:F2)</span> &rarr; <strong>86</strong>.</li>
            <li>Highest Subject Score: <span class="note-formula">=MAX(B2:F2)</span> &rarr; <strong>92</strong>.</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Fill Handle &amp; Relative Referencing</span>
          <p>In an invoice sheet, Column B has <em>Quantity</em> and Column C has <em>Unit Price</em>. In cell <code>D2</code>, you type <span class="note-formula">=B2*C2</span>. When you drag the bottom-right <strong>Fill Handle (+)</strong> down to <code>D3</code> and <code>D4</code>, the spreadsheet automatically adjusts the formula to <span class="note-formula">=B3*C3</span> and <span class="note-formula">=B4*C4</span>—saving massive typing time!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Why Cell References Beat Hardcoded Numbers</span>
          <p>Never type <code>=84+90+76</code> when building a marksheet! If a teacher corrects 76 to 81 in cell <code>D2</code>, hardcoded formulas stay stuck at the old total, whereas <span class="note-formula">=SUM(B2:F2)</span> updates instantaneously.</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid These Spreadsheet Pitfalls</span>
          <ul>
            <li>Forgetting the leading <strong><code>=</code></strong> sign causes <code>SUM(B2:B5)</code> to display as plain text!</li>
            <li>Use <strong><code>*</code></strong> (asterisk) for multiplication and <strong><code>/</code></strong> (forward slash) for division—never <code>x</code> or <code>&divide;</code>.</li>
            <li>When sorting a multi-column table (e.g., Name + Marks), select the <strong>entire table</strong> so student names stay matched to their own scores!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Spreadsheet Formulas & Shortcuts Reference Sheet",
          description: "Quick reference for essential Calc/Excel functions, arithmetic operators, and chart selection.",
          htmlContent: `
            <h2>Spreadsheet Quick Card</h2>
            <ul>
              <li><strong>Formula Start:</strong> Always begin with <code>=</code></li>
              <li><strong>Operators:</strong> <code>+</code> (add), <code>-</code> (subtract), <code>*</code> (multiply), <code>/</code> (divide), <code>^</code> (power)</li>
              <li><strong>Core Functions:</strong> <code>=SUM(A1:A10)</code>, <code>=AVERAGE(A1:A10)</code>, <code>=MIN(A1:A10)</code>, <code>=MAX(A1:A10)</code>, <code>=COUNT(A1:A10)</code></li>
              <li><strong>Charts:</strong> Column = Compare categories; Line = Time trends; Pie = Parts of 100%.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which symbol must every spreadsheet formula begin with so that it evaluates a calculation instead of displaying plain text?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "#" },
            { id: "b", text: "=" },
            { id: "c", text: "@" },
            { id: "d", text: "$" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "All spreadsheet formulas and functions begin with an equals sign (=), such as =SUM(B2:B8).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which chart type is most suitable for showing how daily rainfall changed over 30 consecutive days?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Line Chart" },
            { id: "b", text: "Pie Chart" },
            { id: "c", text: "Single Value Card" },
            { id: "d", text: "Radar Logo" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Line charts clearly visualize continuous trends and changes over time.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The cell address 'D7' refers to the intersection of Column D and Row 7.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Cell addresses always list the column letter first followed by the row number.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Using '=SUM(A1:A5)' with cell references automatically updates the total if the value inside A3 changes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Dynamic cell references recalculate immediately whenever source cells are edited.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid spreadsheet functions and formulas:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "=AVERAGE(B2:B10)" },
            { id: "b", text: "=MAX(C1:C15)" },
            { id: "c", text: "=B2*C2" },
            { id: "d", text: "SUM(B2-B10) without an equals sign" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) use valid leading = signs, colons for ranges, and * for multiplication.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Cells B2, C2, D2, and E2 contain the scores 80, 90, 70, and 100. What values do =AVERAGE(B2:E2) and =MIN(B2:E2) return respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "85 and 70" },
            { id: "b", text: "80 and 100" },
            { id: "c", text: "340 and 70" },
            { id: "d", text: "85 and 80" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "AVERAGE adds 80 + 90 + 70 + 100 = 340 and divides by 4 to get 85; MIN returns the smallest number in the range, which is 70.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which spreadsheet function counts how many cells in the range B2:B20 contain numeric values?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "=SUM(B2:B20)" },
            { id: "b", text: "=COUNT(B2:B20)" },
            { id: "c", text: "=MAX(B2:B20)" },
            { id: "d", text: "=TOTAL(B2:B20)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "=COUNT(range) counts only cells containing numbers, whereas =SUM adds their values and =MAX finds the largest value.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In an invoice table, cell D2 contains =B2*C2. If you drag the Fill Handle (+) down to D3, what happens, and why should you select all columns before sorting a marksheet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "D3 automatically adjusts to =B3*C3 via relative referencing, and selecting all columns keeps each student's name matched to their own marks" },
            { id: "b", text: "D3 stays frozen at =B2*C2, and sorting one column automatically moves adjacent columns" },
            { id: "c", text: "Dragging the Fill Handle deletes Column B" },
            { id: "d", text: "Sorting a single column converts formulas into pie charts" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "The Fill Handle uses relative cell referencing so row 2 shifts to row 3 (=B3*C3); selecting the entire multi-column table prevents scrambling names against the wrong scores.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A Pie Chart is the most appropriate chart type for showing percentage shares of a single total monthly budget (100%).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Pie charts visually divide a whole (100%) into proportional slices, whereas Column charts compare separate categories and Line charts track time trends.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about spreadsheet operators and cell referencing:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Use / for division and * for multiplication inside formulas" },
            { id: "b", text: "Using =SUM(B2:F2) is better than =84+90+76+88+92 because totals update automatically if marks change" },
            { id: "c", text: "A colon (:) writes a rectangular cell range such as B2:B8" },
            { id: "d", text: "Typing SUM(B2:B8) without = still computes the sum automatically" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) are core spreadsheet rules; omitting = (d) causes the cell to display plain text instead of calculating.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Block Coding in Scratch: Games & Interactive Stories",
      description:
        "Visual programming in Scratch — sprites, stage XY coordinates (-240 to 240, -180 to 180), event triggers, motion & looks blocks, loops, conditional sensing, and score variables.",
      htmlContent: `
        <h2>1. Learning Objectives & Why Block Coding?</h2>
        <p><strong>Scratch</strong> (developed at MIT) lets beginners build animations, quizzes, and interactive games by snapping colourful interlocking blocks together—just like digital LEGO bricks! Because blocks only snap where grammar fits, Scratch eliminates syntax typos so you can concentrate completely on logic, creativity, and storytelling.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Understanding the Scratch Stage Coordinate System</span>
          <p>The Scratch Stage is a <strong>2D Cartesian grid</strong> measuring <strong>480 pixels wide &times; 360 pixels tall</strong>:</p>
          <ul>
            <li><strong>Centre of Stage:</strong> <span class="note-formula">(x = 0, y = 0)</span>.</li>
            <li><strong>Horizontal X-axis:</strong> Left edge is <span class="note-formula">x = -240</span>; Right edge is <span class="note-formula">x = +240</span>.</li>
            <li><strong>Vertical Y-axis:</strong> Bottom edge is <span class="note-formula">y = -180</span>; Top edge is <span class="note-formula">y = +180</span>.</li>
          </ul>
        </div>

        <h2>2. Main Scratch Block Categories</h2>
        <table>
          <thead>
            <tr>
              <th>Category (Colour)</th>
              <th>What It Controls</th>
              <th>Common Example Blocks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Events (Yellow)</strong></td>
              <td>Triggers that start scripts</td>
              <td><code>when green flag clicked</code>, <code>when space key pressed</code>, <code>broadcast [nextScene]</code></td>
            </tr>
            <tr>
              <td><strong>Motion (Blue)</strong></td>
              <td>Sprite position &amp; rotation</td>
              <td><code>move 10 steps</code>, <code>go to x: 0 y: 0</code>, <code>change y by 10</code>, <code>if on edge, bounce</code></td>
            </tr>
            <tr>
              <td><strong>Looks (Purple)</strong></td>
              <td>Costumes, speech &amp; size</td>
              <td><code>say "Hello!" for 2 seconds</code>, <code>next costume</code>, <code>switch backdrop to [Forest]</code></td>
            </tr>
            <tr>
              <td><strong>Control (Orange)</strong></td>
              <td>Loops, waits &amp; decisions</td>
              <td><code>repeat 10</code>, <code>forever</code>, <code>if &lt;...&gt; then</code>, <code>wait 1 seconds</code></td>
            </tr>
            <tr>
              <td><strong>Sensing &amp; Variables (Cyan/Orange)</strong></td>
              <td>Collisions, keyboard input &amp; scores</td>
              <td><code>touching [Apple]?</code>, <code>ask "Your name?" and wait</code>, <code>change [Score] by 1</code></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Game &amp; Story Scripts</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Arrow-Key Movement (4-Direction Control)</span>
          <p>To move a sprite smoothly with keyboard arrows:</p>
          <ul>
            <li><code>when [right arrow] key pressed</code> &rarr; <code>change x by 10</code></li>
            <li><code>when [left arrow] key pressed</code> &rarr; <code>change x by -10</code></li>
            <li><code>when [up arrow] key pressed</code> &rarr; <code>change y by 10</code></li>
            <li><code>when [down arrow] key pressed</code> &rarr; <code>change y by -10</code></li>
          </ul>
          <p>Remember: changing <code>x</code> moves left/right; changing <code>y</code> moves up/down!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Catch-the-Apple Scoring Loop</span>
          <p>Create a variable named <code>Score</code>. Under <code>when green flag clicked</code>:</p>
          <ol>
            <li><code>set [Score] to 0</code> (Always reset score at the start of a new game!).</li>
            <li><code>forever</code>:
              <ul>
                <li><code>if &lt;touching [Bowl]?&gt; then</code> &rarr; <code>change [Score] by 1</code>, <code>play sound [Pop]</code>, <code>go to [random position]</code>, <code>set y to 180</code>.</li>
              </ul>
            </li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Coordinating Two Sprites in a Story (Broadcast)</span>
          <p>Instead of guessing fragile <code>wait 4 seconds</code> timers between characters, Sprite 1 ends its dialogue with <code>broadcast [reply]</code>, and Sprite 2 begins with <code>when I receive [reply]</code>. This keeps conversations perfectly synchronized!</p>
        </div>

        <h2>4. Common Mistakes &amp; Debugging Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Scratch Debugging Checklist</span>
          <ul>
            <li><strong>Sprite Walks Upside Down?</strong> Set rotation style to <code>left-right</code> so turning -90&deg; flips horizontally instead of upside down!</li>
            <li><strong>Forgot <code>forever</code> Around <code>if touching</code>?</strong> Without a loop, Scratch checks the collision only once in the first millisecond after clicking the green flag!</li>
            <li><strong>Always Reset Initial State:</strong> Reset <code>Score = 0</code>, backdrop, and starting position <code>(x, y)</code> right under <code>when green flag clicked</code>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Scratch Stage Coordinates & Block Logic Cheat Sheet",
          description: "Quick reference for XY bounds, loop vs event blocks, and game reset checklist.",
          htmlContent: `
            <h2>Scratch Quick Reference</h2>
            <ul>
              <li><strong>Stage Limits:</strong> X from <code>-240</code> to <code>+240</code>; Y from <code>-180</code> to <code>+180</code>; Center = <code>(0, 0)</code>.</li>
              <li><strong>Moving Left/Right:</strong> <code>change x by -10 / +10</code>. <strong>Up/Down:</strong> <code>change y by +10 / -10</code>.</li>
              <li><strong>Story Timing:</strong> Prefer <code>broadcast [msg]</code> + <code>when I receive [msg]</code> over guessing wait times.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "On the Scratch Stage, what are the coordinates of the exact centre?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(x = 100, y = 100)" },
            { id: "b", text: "(x = 0, y = 0)" },
            { id: "c", text: "(x = -240, y = 180)" },
            { id: "d", text: "(x = 240, y = 180)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The Scratch Stage is centred at (0, 0), spanning x from -240 to +240 and y from -180 to +180.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why should an 'if touching [Coin]?' check usually be placed inside a 'forever' loop?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because without a loop, Scratch checks the condition only once right when the green flag is clicked" },
            { id: "b", text: "Because 'if' blocks cannot snap to 'when green flag clicked'" },
            { id: "c", text: "To delete all sprites automatically" },
            { id: "d", text: "To turn the stage black and white" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Without a loop, a conditional check executes only once at startup and misses collisions that occur later during gameplay.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Changing a sprite's 'y' coordinate by +15 moves the sprite upward on the Scratch Stage.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Positive y moves upward toward +180, while negative y moves downward toward -180.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Scratch, 'broadcast' messages allow one sprite to trigger another sprite's script without guessing wait timers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. 'broadcast' and 'when I receive' synchronize multi-sprite stories and level transitions cleanly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL good habits when building a Scratch game:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Resetting Score to 0 when the green flag is clicked" },
            { id: "b", text: "Setting the sprite's starting (x, y) position at the beginning of the game" },
            { id: "c", text: "Using left-right rotation style so characters do not flip upside down" },
            { id: "d", text: "Deleting the 'when green flag clicked' block from all scripts" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Initializing Score (a), starting position (b), and left-right rotation (c) prevent bugs when replaying a game.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the total width and height of the Scratch Stage in pixels, and what is the horizontal X-axis span?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "480 pixels wide × 360 pixels tall; X spans from -240 to +240" },
            { id: "b", text: "100 pixels wide × 100 pixels tall; X spans from 0 to 100" },
            { id: "c", text: "360 pixels wide × 480 pixels tall; X spans from -180 to +180" },
            { id: "d", text: "1000 pixels wide × 500 pixels tall; X spans from -500 to +500" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The Scratch Stage is a 480 × 360 Cartesian grid centred at (0, 0), with X from -240 to +240 and Y from -180 to +180.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Motion block moves a Scratch sprite 12 pixels directly to the LEFT on the Stage?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "change x by 12" },
            { id: "b", text: "change x by -12" },
            { id: "c", text: "change y by -12" },
            { id: "d", text: "change y by 12" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The X-axis controls horizontal position: negative X moves left toward -240, while positive X moves right toward +240.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a Catch-the-Apple game, a student builds the forever collision loop with 'change [Score] by 1' but forgets 'set [Score] to 0' under 'when green flag clicked'. What bug occurs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The score from the previous game carries over instead of resetting to 0 on replay" },
            { id: "b", text: "The apple sprite vanishes permanently from Scratch" },
            { id: "c", text: "The Stage coordinates double to 960 × 720" },
            { id: "d", text: "Keyboard arrow keys stop working forever" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Variables remember their previous value between runs unless explicitly initialized with 'set [Score] to 0' when the green flag starts a new game.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In Scratch, purple Looks blocks control speech bubbles, costumes, and backdrops, whereas yellow Events blocks trigger scripts like 'when green flag clicked'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Scratch colour-codes block categories so learners quickly distinguish Events (yellow), Motion (blue), Looks (purple), Control (orange), and Sensing (cyan).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Scratch coordinates and blocks:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The bottom edge of the Scratch Stage lies at y = -180" },
            { id: "b", text: "'change y by -10' moves a sprite downward" },
            { id: "c", text: "'ask \"Your name?\" and wait' belongs to the Sensing category" },
            { id: "d", text: "The point (x = 300, y = 250) lies inside the visible Scratch Stage" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) are true; (300, 250) lies outside the Stage bounds (-240..240 and -180..180).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Introduction to HTML: Structuring Simple Webpages",
      description:
        "How the World Wide Web displays pages — HTML tags vs attributes, essential HTML5 document skeleton (<!DOCTYPE html>, <html>, <head>, <title>, <body>), headings, paragraphs, text formatting, and self-closing tags.",
      htmlContent: `
        <h2>1. Learning Objectives & What Is HTML?</h2>
        <p>Every webpage you visit in Chrome, Firefox, or Safari—from Wikipedia articles to online school portals—is built upon <strong>HTML (HyperText Markup Language)</strong>, invented by <strong>Tim Berners-Lee</strong> in 1991. HTML is not a programming language for calculations; it is a <strong>markup language</strong> that uses angle-bracket <strong>tags</strong> (like <code>&lt;h1&gt;</code> and <code>&lt;p&gt;</code>) to tell web browsers the <em>structure and meaning</em> of content.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Container Tags vs. Empty (Void) Tags</span>
          <ul>
            <li><strong>Container Tags:</strong> Come in opening &amp; closing pairs wrapping content—for example: <code>&lt;p&gt;Hello World&lt;/p&gt;</code> or <code>&lt;h1&gt;Title&lt;/h1&gt;</code>.</li>
            <li><strong>Empty / Void Tags:</strong> Stand alone with no closing tag—for example: <code>&lt;br&gt;</code> (line break) and <code>&lt;hr&gt;</code> (horizontal divider line).</li>
          </ul>
        </div>

        <h2>2. The Essential HTML5 Document Skeleton</h2>
        <p>Every clean HTML file saved as <code>index.html</code> follows this standard skeleton:</p>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Standard HTML5 Page Template</span>
          <p><code>&lt;!DOCTYPE html&gt;</code> — Declares modern HTML5 to the browser.<br>
          <code>&lt;html&gt;</code> — Root element wrapping the entire webpage.<br>
          &nbsp;&nbsp;<code>&lt;head&gt;</code> — Metadata zone (invisible on the page canvas); holds <code>&lt;title&gt;My School Page&lt;/title&gt;</code> which appears on the browser tab.<br>
          &nbsp;&nbsp;<code>&lt;body&gt;</code> — Everything visible to the visitor (headings, paragraphs, images, links)!<br>
          <code>&lt;/body&gt;&lt;/html&gt;</code></p>
        </div>

        <h2>3. Essential Beginner HTML Tags</h2>
        <table>
          <thead>
            <tr>
              <th>Tag</th>
              <th>Full Meaning / Purpose</th>
              <th>Sample Usage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>&lt;h1&gt;</code> ... <code>&lt;h6&gt;</code></td>
              <td>Six heading levels (<code>&lt;h1&gt;</code> largest main title; <code>&lt;h6&gt;</code> smallest)</td>
              <td><code>&lt;h1&gt;Welcome to Eco Club&lt;/h1&gt;</code></td>
            </tr>
            <tr>
              <td><code>&lt;p&gt;...&lt;/p&gt;</code></td>
              <td>Paragraph of text (adds clean spacing automatically)</td>
              <td><code>&lt;p&gt;We plant trees every Friday.&lt;/p&gt;</code></td>
            </tr>
            <tr>
              <td><code>&lt;strong&gt;</code> / <code>&lt;b&gt;</code></td>
              <td>Important bold text</td>
              <td><code>&lt;strong&gt;Save Water!&lt;/strong&gt;</code></td>
            </tr>
            <tr>
              <td><code>&lt;em&gt;</code> / <code>&lt;i&gt;</code></td>
              <td>Emphasized italic text</td>
              <td><code>&lt;em&gt;Kaushal Bodh&lt;/em&gt;</code></td>
            </tr>
            <tr>
              <td><code>&lt;br&gt;</code> &amp; <code>&lt;hr&gt;</code></td>
              <td>Single line break (<code>&lt;br&gt;</code>) &amp; horizontal rule line (<code>&lt;hr&gt;</code>)</td>
              <td><code>Line 1&lt;br&gt;Line 2</code></td>
            </tr>
            <tr>
              <td><code>&lt;!-- ... --&gt;</code></td>
              <td>HTML Comment (notes for coders; hidden in browser)</td>
              <td><code>&lt;!-- Header section --&gt;</code></td>
            </tr>
          </tbody>
        </table>

        <h2>4. Worked Webpage Walkthroughs</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Building a Class 6 Hobby Profile Page</span>
          <p><strong>Code:</strong><br>
          <code>&lt;!DOCTYPE html&gt;&lt;html&gt;&lt;head&gt;&lt;title&gt;Aarav's Page&lt;/title&gt;&lt;/head&gt;&lt;body&gt;</code><br>
          <code>&lt;h1&gt;Hello, I am Aarav!&lt;/h1&gt;</code><br>
          <code>&lt;p&gt;I love &lt;strong&gt;astronomy&lt;/strong&gt; and &lt;em&gt;kitchen gardening&lt;/em&gt;.&lt;/p&gt;</code><br>
          <code>&lt;hr&gt;&lt;p&gt;School: Apex Academy&lt;br&gt;Class: 6&lt;/p&gt;</code><br>
          <code>&lt;/body&gt;&lt;/html&gt;</code></p>
          <p><strong>Browser Output:</strong> Tab reads <em>Aarav's Page</em>; big bold heading at top; a line divider; two-line address below without needing a new paragraph!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Why Does HTML Ignore Extra Spaces &amp; Enter Keys?</span>
          <p>If you press Enter five times in Notepad inside <code>&lt;p&gt;</code>, the browser collapses all extra spaces and newlines into a <strong>single space</strong>! To force a line break intentionally, you must write <code>&lt;br&gt;</code> or start a new <code>&lt;p&gt;</code> element.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Proper Tag Nesting</span>
          <p>Tags must close in reverse order of opening ("Last Opened, First Closed"):<br>
          Correct: <code>&lt;p&gt;&lt;strong&gt;Important&lt;/strong&gt;&lt;/p&gt;</code><br>
          Incorrect: <code>&lt;p&gt;&lt;strong&gt;Important&lt;/p&gt;&lt;/strong&gt;</code></p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Beginner HTML Pitfalls</span>
          <ul>
            <li>Saving the file as <code>page.html.txt</code> instead of <code>page.html</code>—Notepad adds <code>.txt</code> unless you choose <em>"All Files"</em>!</li>
            <li>Forgetting the forward slash <code>/</code> in closing tags (writing <code>&lt;p&gt;</code> instead of <code>&lt;/p&gt;</code>).</li>
            <li>Putting visible page headings inside <code>&lt;head&gt;</code> instead of <code>&lt;body&gt;</code>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "HTML5 Starter Tags & Boilerplate Reference",
          description: "Quick cheat sheet of HTML skeleton tags, heading levels, and container vs empty tags.",
          htmlContent: `
            <h2>HTML5 Beginner Cheat Sheet</h2>
            <ul>
              <li><strong>Skeleton:</strong> <code>&lt;!DOCTYPE html&gt;</code> &rarr; <code>&lt;html&gt;</code> &rarr; <code>&lt;head&gt;&lt;title&gt;...&lt;/title&gt;&lt;/head&gt;</code> + <code>&lt;body&gt;...&lt;/body&gt;</code></li>
              <li><strong>Headings:</strong> <code>&lt;h1&gt;</code> (largest) down to <code>&lt;h6&gt;</code> (smallest).</li>
              <li><strong>Empty Tags:</strong> <code>&lt;br&gt;</code> (line break), <code>&lt;hr&gt;</code> (horizontal line).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What does HTML stand for?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "HyperText Markup Language" },
            { id: "b", text: "High Tech Machine Learning" },
            { id: "c", text: "Hyperlink Text Memory Logic" },
            { id: "d", text: "Home Tool Making Language" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "HTML stands for HyperText Markup Language, the foundational markup language used to structure webpages.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Inside which HTML element should all visible webpage content—such as headings and paragraphs—be placed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "<title>" },
            { id: "b", text: "<head>" },
            { id: "c", text: "<body>" },
            { id: "d", text: "<!-- comment -->" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Everything rendered on the main browser page sits inside <body>...</body>, whereas <head> holds metadata and the browser tab <title>.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The <h1> tag displays the largest, highest-priority heading compared to <h6>.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Heading tags run from <h1> (main title) down to <h6> (smallest subheading).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The <br> tag is a container tag that always requires a matching </br> closing tag.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. <br> (line break) and <hr> (horizontal rule) are empty/void tags with no closing tag.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about writing clean HTML:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "<!DOCTYPE html> goes at the very top of an HTML5 file" },
            { id: "b", text: "HTML files should be saved with the .html extension" },
            { id: "c", text: "<!-- Notes --> creates a hidden comment for developers" },
            { id: "d", text: "Browser tabs show the text placed inside <body> instead of <title>" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "(a), (b), and (c) are accurate HTML5 rules; browser tabs display the content inside <title> (located within <head>).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who invented HTML in 1991, and how do container tags differ from empty (void) tags?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tim Berners-Lee; container tags wrap content with opening/closing pairs (<p>...</p>), while void tags (<br>, <hr>) have no closing tag" },
            { id: "b", text: "Charles Babbage; void tags always contain two closing slashes" },
            { id: "c", text: "Ada Lovelace; container tags can only be used inside <head>" },
            { id: "d", text: "Alan Turing; empty tags erase all text on the webpage" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Tim Berners-Lee created HTML in 1991. Container tags come in pairs (<p>...</p>), whereas empty/void tags such as <br> and <hr> stand alone.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which HTML snippet follows the proper 'Last Opened, First Closed' tag nesting rule?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "<p><strong>Save Water!</strong></p>" },
            { id: "b", text: "<p><strong>Save Water!</p></strong>" },
            { id: "c", text: "<strong><p>Save Water!</strong></p>" },
            { id: "d", text: "<p>Save Water!<strong></p>" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Since <strong> was opened inside <p>, </strong> must be closed first before closing </p>.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If you press the Enter key five times between two words inside a <p>...</p> element without adding <br>, how does a web browser render that text?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It leaves five blank lines between the two words" },
            { id: "b", text: "It collapses the extra spaces and line breaks into a single space" },
            { id: "c", text: "It refuses to open the HTML file" },
            { id: "d", text: "It converts the paragraph into an <h1> heading" },
          ],
          correctAnswers: ["b"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "HTML collapses multiple consecutive spaces and newlines into one single space; you must use <br> or separate <p> tags to force visible line breaks.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In an HTML5 file, the <title> element sits inside <head> and displays its text on the browser tab rather than inside the main page canvas.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. <head> stores page metadata including <title>, which browsers show in the tab title bar.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid HTML tags used for structuring or formatting webpage text:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "<em> for emphasized italic text" },
            { id: "b", text: "<hr> for a horizontal divider line" },
            { id: "c", text: "<strong> for important bold text" },
            { id: "d", text: "<h8> for the smallest standard HTML heading" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "<em>, <hr>, and <strong> are standard HTML tags; HTML headings only run from <h1> to <h6> (there is no <h8>).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Digital Citizenship, Cyberbullying Prevention & Fact-Checking",
      description:
        "Responsible online behaviour — managing your digital footprint, recognizing and stopping cyberbullying (STOP-BLOCK-TELL), verifying fake news/deepfakes via lateral reading, and respecting copyright.",
      htmlContent: `
        <h2>1. Learning Objectives & Being a Smart Digital Citizen</h2>
        <p>Just as good citizens follow traffic laws, keep parks clean, and treat neighbours respectfully offline, <strong>Digital Citizenship</strong> means using phones, computers, and the internet safely, ethically, and critically. Every comment, photo, search, or video you post leaves behind a lasting <strong>Digital Footprint</strong> that can stay online for years—even after you hit delete!</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Before You Post: The T-H-I-N-K Filter</span>
          <ul>
            <li><strong>T</strong> — Is it <strong>True</strong>? (Did you verify it?)</li>
            <li><strong>H</strong> — Is it <strong>Helpful</strong>?</li>
            <li><strong>I</strong> — Is it <strong>Inspiring</strong> or respectful?</li>
            <li><strong>N</strong> — Is it <strong>Necessary</strong> to share publicly?</li>
            <li><strong>K</strong> — Is it <strong>Kind</strong>?</li>
          </ul>
        </div>

        <h2>2. Preventing &amp; Responding to Cyberbullying</h2>
        <p><strong>Cyberbullying</strong> is repeated, intentional harm, humiliation, exclusion, or threats carried out via messaging apps, games, or social media (such as spreading doctored photos, mocking someone in a class group, or impersonating another student).</p>
        <table>
          <thead>
            <tr>
              <th>Step</th>
              <th>What to Do If Targeted or Witnessing Bullying</th>
              <th>Why It Works</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Do NOT Retaliate</strong></td>
              <td>Pause and resist replying angrily.</td>
              <td>Escalating replies fuel bullies; staying calm protects you.</td>
            </tr>
            <tr>
              <td><strong>2. Save Evidence</strong></td>
              <td>Take clear <strong>screenshots</strong> showing usernames, dates, and messages.</td>
              <td>Provides proof for parents, teachers, or platform moderators.</td>
            </tr>
            <tr>
              <td><strong>3. Block &amp; Report</strong></td>
              <td>Use the app's Block and Report Abuse buttons immediately.</td>
              <td>Cuts off direct contact and alerts safety teams.</td>
            </tr>
            <tr>
              <td><strong>4. Tell a Trusted Adult</strong></td>
              <td>Share with parents, school counsellors, or teachers right away.</td>
              <td>You are NEVER to blame for someone else's bullying—adults can intervene!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Spotting Misinformation &amp; Fact-Checking Viral Forwards</h2>
        <p>Messaging groups frequently circulate alarming "forwarded many times" messages about miracle cures, free school laptops, or fake emergencies. Use <strong>Lateral Reading</strong> and the <strong>3-Question Check</strong> before believing or forwarding anything:</p>
        <ul>
          <li><strong>Check the Source:</strong> Who published it? Is there a real, accountable news or government website (like <code>.gov.in</code>, ISRO, NCERT, PIB Fact Check)?</li>
          <li><strong>Read Laterally:</strong> Open a new browser tab and search the claim alongside keywords like <em>"fact check"</em> or <em>"PIB"</em>.</li>
          <li><strong>Watch Emotional Manipulation:</strong> Fake news uses ALL-CAPS panic ("SHARE IMMEDIATELY BEFORE DELETED!") to make you forward before thinking!</li>
        </ul>

        <h2>4. Worked Scenarios &amp; Ethical Dilemmas</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Scenario 1 — "Free Diamond Skin" Link in a Game Chat</span>
          <p><strong>Situation:</strong> A stranger in an online game offers 10,000 free coins if you click a shortened link and type your school email password. What should you do?</p>
          <p><strong>Solution:</strong> Close and report! It is a <strong>phishing trap</strong> designed to steal your account. Legitimate games never ask for passwords on external websites.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Scenario 2 — Respecting Copyright &amp; Creative Commons</span>
          <p><strong>Situation:</strong> You are making a science presentation and find an awesome volcano photo online.</p>
          <p><strong>Ethical Practice:</strong> Avoid copying someone's paid artwork without permission (<strong>plagiarism / copyright infringement</strong>). Filter images licensed under <strong>Creative Commons (CC)</strong> or public domain (e.g., Wikimedia Commons) and always add an image credit line underneath!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Scenario 3 — Being an Upstander, Not a Bystander</span>
          <p><strong>Situation:</strong> Classmates post an embarrassing edited photo of a quiet student in a chat group.</p>
          <p><strong>Action:</strong> Never laugh at or forward the meme (forwarding makes you part of the bullying). Speak up kindly, message the target privately to support them, save a screenshot, and inform a teacher.</p>
        </div>

        <h2>5. Quick Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Digital Safety Golden Rules</span>
          <ul>
            <li>Guard personal privacy—never post home address, school timetable, phone number, or passwords publicly.</li>
            <li>Against cyberbullying: <strong>Don't Reply &rarr; Screenshot &rarr; Block/Report &rarr; Tell a Trusted Adult</strong>.</li>
            <li>Against fake news: <strong>Pause &rarr; Check Official Sources &rarr; Read Laterally &rarr; Don't Forward Unverified Claims</strong>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Digital Citizenship & Fact-Check Action Card",
          description: "Quick checklist for T-H-I-N-K posting, STOP-BLOCK-TELL against cyberbullying, and verifying viral news.",
          htmlContent: `
            <h2>Digital Citizenship Quick Card</h2>
            <ul>
              <li><strong>Anti-Bullying Steps:</strong> Do not retaliate &rarr; Screenshot evidence &rarr; Block &amp; Report &rarr; Tell parents/teachers.</li>
              <li><strong>Fact-Checking:</strong> Check domain (<code>.gov.in</code> / trusted outlets), search in a new tab (lateral reading), beware urgent "Share Now!" forwards.</li>
              <li><strong>Copyright Ethics:</strong> Give credit to creators and prefer Creative Commons / public-domain resources.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the best first sequence of actions if someone sends threatening or humiliating messages to you online?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Send angry insults back and delete your own phone" },
            { id: "b", text: "Do not retaliate, take screenshots as evidence, block/report the user, and tell a trusted adult" },
            { id: "c", text: "Forward the insults to 50 friends" },
            { id: "d", text: "Share your password so they stop" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Saving screenshots, blocking/reporting, and informing parents or teachers stops cyberbullying safely without escalating conflict.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is 'Lateral Reading' when checking whether a viral social media post is true?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tilting your tablet sideways while reading" },
            { id: "b", text: "Opening new browser tabs to verify the claim across independent, trustworthy sources" },
            { id: "c", text: "Forwarding the message immediately to ask friends" },
            { id: "d", text: "Believing any post that uses ALL-CAPS headlines" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Lateral reading means leaving the suspicious post to check independent fact-checkers and official sources in separate tabs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Photos and comments shared publicly online can leave a permanent Digital Footprint even after you attempt to delete them.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Screenshots, caches, and shares mean public posts can persist long after deletion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Copying someone else's entire article or artwork into your school project without credit is ethical if you found it on Google Images.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Copying work without permission or attribution violates copyright and academic honesty (plagiarism).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL warning signs of a fake or misleading viral forward:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Urgent emotional pressure like 'FORWARD TO 20 PEOPLE IMMEDIATELY!'" },
            { id: "b", text: "No named author, date, or verifiable official source" },
            { id: "c", text: "Contradicted by official .gov.in or fact-checking portals" },
            { id: "d", text: "Published with clear citations on an official scientific agency website" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Panic urgency (a), missing sources (b), and contradiction by verified portals (c) are classic hallmarks of misinformation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the T-H-I-N-K filter used before posting anything online, what do the five letters stand for?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "True, Helpful, Inspiring, Necessary, Kind" },
            { id: "b", text: "Trendy, Hasty, Instant, Noisy, Keen" },
            { id: "c", text: "Technical, Hidden, Informal, Neutral, Known" },
            { id: "d", text: "Timed, Heavy, Immediate, New, Kept" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "T-H-I-N-K reminds students to check whether a post is True, Helpful, Inspiring (respectful), Necessary, and Kind before sharing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A stranger in an online game chat sends a shortened link promising 10,000 free coins if you enter your school email password. What is this threat called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lateral reading" },
            { id: "b", text: "A phishing trap designed to steal your account" },
            { id: "c", text: "Creative Commons licensing" },
            { id: "d", text: "Decomposition" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Phishing tricks users with fake rewards or urgent warnings into handing over passwords or personal data on fraudulent websites.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When adding an online volcano photograph to your school science slides, which practice respects copyright and academic honesty?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Filter for Creative Commons (CC) or public-domain images and add a credit line underneath" },
            { id: "b", text: "Crop out the artist's watermark and claim you photographed it yourself" },
            { id: "c", text: "Copy paid artwork without permission because it appeared in search results" },
            { id: "d", text: "Share your friend's private password to unlock paid stock photos" },
          ],
          correctAnswers: ["a"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Using Creative Commons or public-domain media (like Wikimedia Commons) with proper attribution avoids plagiarism and copyright infringement.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Forwarding an embarrassing edited meme of a classmate to another chat group without adding a caption makes you part of the cyberbullying rather than a harmless bystander.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Sharing humiliating content spreads the harm further; an upstander refuses to forward, supports the target, saves proof, and alerts a trusted adult.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL responsible Digital Citizenship practices:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Keeping home address, school timetable, phone number, and passwords private" },
            { id: "b", text: "Verifying viral scientific or government claims on .gov.in, ISRO, or PIB Fact Check portals" },
            { id: "c", text: "Being an upstander by supporting targets of bullying and reporting to a trusted adult" },
            { id: "d", text: "Replying angrily with insults whenever someone trolls you online" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Protecting privacy (a), verifying via official sources (b), and acting as an upstander (c) build safe digital spaces; angry retaliation (d) escalates bullying.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
