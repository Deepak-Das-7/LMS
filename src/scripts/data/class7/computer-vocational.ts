import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS7_COMPUTER_VOCATIONAL: SeedSubjectSpec = {
  name: "Computer Science & Vocational Skills",
  description:
    "NCF-SE Kaushal Bodh & Middle Stage Computer Science (Class 7) — Carpentry & Bamboo Craft, Water Harvesting & Eco-Conservation, HTML5 Lists/Images/Links, CSS Styling & Box Model, Python Variables & Conditionals, Databases, and Artificial Intelligence Basics.",
  books: [
    {
      title: "Class 7 Kaushal Bodh & Computer Science — Web, Python, AI & Craft Guide",
      author: "EduPulse STEM & Vocational Faculty",
      publisher: "EduPulse NCF-SE Study Series",
      language: "English",
      description:
        "Downloadable PDF handbook covering Class 7 Kaushal Bodh craft & eco-conservation projects along with HTML5, CSS Box Model, Python programming, Databases, and AI fundamentals.",
      fileName: "class7-computer-vocational-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Kaushal Bodh Projects & Web Design (Ch. 1 - 4)",
          lines: [
            "1. Carpentry, Bamboo Craft & Sustainable Design: Bamboo as rapid-renewing 'green steel', safe hand tools (try-square, tenon saw, sandpaper), mortise/dowel joints, eco-friendly finishing.",
            "2. Water Harvesting & Eco-Conservation: Rooftop rainwater harvesting (catchment, gutters, first-flush, sand-gravel filter, recharge pit), check dams & water audit math.",
            "3. HTML5 Formatting, Lists, Images & Hyperlinks: <ul>/<ol>/<li>, <img src alt width>, relative vs absolute <a href> links, semantic tags (<header>, <main>, <footer>).",
            "4. CSS Styling Basics: Inline vs Internal vs External stylesheets, selectors, hex/RGB colours, font properties & the Box Model (Content, Padding, Border, Margin).",
          ],
        },
        {
          heading: "Part II: Python Programming, Databases & AI Basics (Ch. 5 - 8)",
          lines: [
            "5. Introduction to Python: Variables, dynamic types (int, float, str, bool), input(), print(), type casting (int(), float()), arithmetic (+, -, *, /, //, %, **).",
            "6. Python Conditional Logic: Relational operators (==, !=, <, >, <=, >=), logical operators (and, or, not), indentation & if-elif-else ladders.",
            "7. Databases & Information Management: Flat files vs relational tables (rows/records, columns/fields, Primary Key), SQL SELECT/WHERE concepts & data integrity.",
            "8. Introduction to Artificial Intelligence: Sense-Reason-Act cycle, sensors (camera, ultrasonic, thermistor), training data vs rule-based programs, everyday AI examples.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 7 CS & Kaushal Bodh — Term I (Craft, Water Conservation, HTML5 & CSS) Exam",
      description:
        "Term I assessment covering Carpentry & Bamboo Craft, Water Harvesting, HTML5 Elements, and CSS Box Model Styling (Ch. 1–4).",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Carpentry, Bamboo Craft & Sustainable Design (Kaushal Bodh)",
        "Water Harvesting & Eco-Conservation Projects (Kaushal Bodh)",
        "HTML5 Formatting, Lists, Images & Hyperlinks",
        "CSS Styling Basics: Colours, Fonts & Box Model",
      ],
    },
    {
      title: "Class 7 CS & Kaushal Bodh — Term II (Python, Databases & AI Basics) Exam",
      description:
        "Term II assessment covering Python Variables & Arithmetic, Conditional Logic (if/elif/else), Databases, and Introduction to AI (Ch. 5–8).",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Introduction to Python: Variables, Input/Output & Arithmetic",
        "Python Conditional Logic (if, elif, else) & Relational Operators",
        "Databases & Information Management Basics",
        "Introduction to Artificial Intelligence: Sensors, Data & Decisions",
      ],
    },
  ],
  chapters: [
    {
      title: "Carpentry, Bamboo Craft & Sustainable Design (Kaushal Bodh)",
      description:
        "NCF-SE Kaushal Bodh Project — Sustainable crafting with bamboo and reclaimed wood: measuring accurately, safe tool handling, joinery basics, sanding, and designing functional eco-friendly utility items.",
      htmlContent: `
        <h2>1. Learning Objectives & Sustainable Craftsmanship</h2>
        <p>Long before plastic containers flooded markets, Indian artisans crafted durable baskets, furniture, bridges, and musical instruments from <strong>bamboo</strong> and seasoned timber. Under <strong>Kaushal Bodh</strong>, designing a desk organizer, birdhouse, or bamboo planter teaches precision measurement, material respect, workplace safety, and sustainable product design.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Is Bamboo Called "Green Steel"?</span>
          <ul>
            <li><strong>Ultra-Fast Growth:</strong> While hardwood trees like teak take 30–50 years to mature, bamboo (botanically a giant grass!) reaches harvestable height in <strong>3–5 years</strong> and regrows from its root rhizomes without replanting.</li>
            <li><strong>High Strength-to-Weight Ratio:</strong> Hollow segmented culms reinforced by solid <strong>nodes</strong> give bamboo remarkable tensile and compressive strength while absorbing up to 35% more CO₂ than equivalent tree stands.</li>
          </ul>
        </div>

        <h2>2. Essential Workshop Tools &amp; Safety Gear</h2>
        <table>
          <thead>
            <tr>
              <th>Tool</th>
              <th>Primary Function</th>
              <th>Safety &amp; Accuracy Tip</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Steel Rule &amp; Try-Square</strong></td>
              <td>Measuring exact millimetres and checking strict <span class="note-formula">90&deg;</span> right angles</td>
              <td>Measure twice before cutting once; align try-square stock flush against the reference edge</td>
            </tr>
            <tr>
              <td><strong>Coping / Tenon Saw</strong></td>
              <td>Clean straight cuts (tenon) or curved cuts (coping) in wood/bamboo</td>
              <td>Clamp workpiece firmly in a bench vice—NEVER hold small pieces with your free hand near the blade!</td>
            </tr>
            <tr>
              <td><strong>Hand Drill &amp; Wood Chisel</strong></td>
              <td>Boring dowel holes and shaping clean recesses</td>
              <td>Always push chisels <strong>away</strong> from your body; keep both hands behind the cutting edge</td>
            </tr>
            <tr>
              <td><strong>Sandpaper (80 &rarr; 180 Grit)</strong></td>
              <td>Smoothing splinters and preparing surfaces for finishing</td>
              <td>Sand <em>along the grain</em>, starting coarse (80 grit) and finishing fine (180–220 grit)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Joinery, Prototyping &amp; Eco-Friendly Finishing</h2>
        <p>Good craft avoids wasteful glue blobs or splitting nails:</p>
        <ul>
          <li><strong>Pilot Holes:</strong> Always drill a small pilot hole before driving screws into bamboo—otherwise bamboo fibres split lengthwise along the grain!</li>
          <li><strong>Wooden Dowel &amp; Lap Joints:</strong> Interlocking notches or wooden dowels create strong, plastic-free joints.</li>
          <li><strong>Natural Finishes:</strong> Coat finished surfaces with <strong>beeswax, linseed oil, or natural shellac</strong> rather than toxic synthetic varnishes to keep indoor air safe.</li>
        </ul>

        <h2>4. Worked Design &amp; Measurement Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Accounting for "Kerf" (Saw Blade Width)</span>
          <p><strong>Problem:</strong> You have a <span class="note-formula">60 cm</span> pine strip and need three identical <span class="note-formula">20 cm</span> shelf dividers. Each saw cut removes <span class="note-formula">2 mm (0.2 cm)</span> of sawdust (the <strong>kerf</strong>). Can you get three exact 20 cm pieces?</p>
          <p><strong>Solution:</strong> Two cuts remove <span class="note-formula">2 &times; 0.2 = 0.4 cm</span>, leaving only <span class="note-formula">59.6 cm</span> usable wood—so the third piece would be 19.6 cm! Skilled carpenters mark one piece at a time, cutting just outside the pencil line and sanding down to exact size.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Designing a Multi-Compartment Bamboo Pen Stand</span>
          <p><strong>Design Step:</strong> Select a dry bamboo culm (~8 cm diameter) containing a natural solid <strong>node</strong> at the base (free waterproof bottom!). Make an angled <span class="note-formula">45&deg;</span> bevel cut for pens and a shorter vertical segment for erasers/paperclips, glue onto a reclaimed plywood base with PVA wood glue, sand smooth, and rub with beeswax.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Why Moisture Seasoning Matters</span>
          <p><strong>Question:</strong> Why do artisans season freshly cut green bamboo before building furniture?</p>
          <p><strong>Answer:</strong> Green bamboo holds high sap moisture and starch that attract wood-boring beetles and cause warping/cracking as it dries. Seasoning (air-drying or mild borax-boric natural treatment) stabilizes shape and prevents insect damage for decades.</p>
        </div>

        <h2>5. Common Mistakes &amp; Workshop Checklist</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Workshop Safety &amp; Quality Rules</span>
          <ul>
            <li>Wear <strong>safety goggles</strong> and dust masks while sawing or sanding; tie back loose hair and sleeves.</li>
            <li>Never hammer nails straight into dry bamboo without pre-drilling pilot holes.</li>
            <li>Measure from the same reference edge and allow for saw <strong>kerf</strong> thickness.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Carpentry & Bamboo Craft Project Planning Sheet",
          description: "Project blueprint checklist: orthographic sketch, bill of materials, kerf allowance, and safety PPE.",
          htmlContent: `
            <h2>Craft Project Blueprint Card</h2>
            <ul>
              <li><strong>5 Design Steps:</strong> Identify Need &rarr; Sketch Dimensions (mm) &rarr; List Materials &amp; Waste Reuse &rarr; Safe Cut &amp; Join &rarr; Sand &amp; Natural Finish.</li>
              <li><strong>Key Terms:</strong> <em>Culm</em> (bamboo stem), <em>Node</em> (solid cross-wall), <em>Kerf</em> (saw cut width), <em>Try-Square</em> (90&deg; check), <em>Pilot Hole</em> (prevents splitting).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Why should a carpenter always drill a small pilot hole before inserting screws into dry bamboo?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To prevent the bamboo's lengthwise fibres from splitting apart" },
            { id: "b", text: "To make the bamboo heavier" },
            { id: "c", text: "To melt the metal screw" },
            { id: "d", text: "To turn the bamboo blue" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Bamboo has strong longitudinal fibres that split easily if a screw is forced directly in without a pre-drilled pilot hole.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the carpentry term 'kerf' refer to?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The natural polish applied to wood" },
            { id: "b", text: "The width of material removed as sawdust by a saw blade's cut" },
            { id: "c", text: "A 90-degree metal ruler" },
            { id: "d", text: "A type of bamboo leaf" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Every saw blade has thickness and removes a narrow strip (kerf) of material; forgetting kerf leads to slightly short cuts.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A try-square is used to mark and verify accurate 90-degree right angles on wood pieces.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. A try-square ensures clean perpendicular lines and square corners during layout and assembly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When using a wood chisel, you should always aim the blade toward your supporting hand so you can watch it closely.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Always clamp the workpiece securely and push chisels away from your body with both hands behind the blade.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL reasons why bamboo is prized for sustainable Kaushal Bodh design:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It matures in 3–5 years and regrows naturally from its root system" },
            { id: "b", text: "Solid bamboo nodes provide natural dividers for cups and pen holders" },
            { id: "c", text: "It is biodegradable and replaces single-use plastics" },
            { id: "d", text: "It takes 200 years to grow a single stem" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Rapid regrowth (a), natural solid nodes (b), and biodegradability (c) make bamboo a premier sustainable craft material.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do carpenters prefer interlocking lap joints or wooden dowels instead of relying only on thick layers of glue in bamboo craft?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thick glue weakens and shrinks as it dries, whereas dowel and lap joints create strong mechanical contact without plastic fasteners" },
            { id: "b", text: "Wooden dowels soften when painted with linseed oil" },
            { id: "c", text: "Lap joints double the moisture inside green bamboo" },
            { id: "d", text: "Glue dissolves solid bamboo nodes on contact" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Mechanical joinery such as wooden dowels and interlocking lap notches spreads load across wood fibres cleanly without brittle glue blobs or plastic clips.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student cuts a 90 cm pine strip into 4 segments of 22 cm each, making 3 interior saw cuts (no end trim needed). If each saw cut removes a 3 mm (0.3 cm) kerf, what is the total length consumed by the 4 pieces plus the 3 kerfs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "88.0 cm" },
            { id: "b", text: "88.6 cm" },
            { id: "c", text: "88.9 cm" },
            { id: "d", text: "89.2 cm" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Step 1: Length of 4 dividers = 4 × 22 cm = 88.0 cm. Step 2: 3 saw cuts remove 3 × 0.3 cm = 0.9 cm as sawdust (kerf). Total length consumed = 88.0 + 0.9 = 88.9 cm, leaving 1.1 cm offcut.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): Freshly harvested green bamboo is seasoned (air-dried or treated with mild borax-boric solution) before crafting furniture. Reason (R): Green bamboo contains sap moisture and starch that attract boring beetles and cause warping or cracking while drying.",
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
            "Seasoning removes excess sap moisture and starches that invite beetles and shrinkage cracks, ensuring bamboo items stay sturdy and straight for years.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When finishing a wooden shelf before applying beeswax, you should sand first with fine 180-grit sandpaper and finish with coarse 80-grit sandpaper across the wood grain.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Always start with coarse sandpaper (80 grit) to level rough splinters, progress to fine sandpaper (180–220 grit), and always sand ALONG the grain.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL safe and accurate workshop practices when crafting a bamboo or reclaimed-wood organizer:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Clamping small workpieces firmly in a bench vice before sawing" },
            { id: "b", text: "Wearing safety goggles and a dust mask during sawing and sanding" },
            { id: "c", text: "Applying natural finishes like beeswax or linseed oil instead of toxic varnishes" },
            { id: "d", text: "Measuring each segment from a different random edge to save time" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Clamping securely (a), wearing PPE (b), and using eco-friendly finishes (c) ensure safety and quality; measuring from inconsistent reference edges (d) ruins joint accuracy.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Water Harvesting & Eco-Conservation Projects (Kaushal Bodh)",
      description:
        "NCF-SE Kaushal Bodh Project — Auditing school/home water usage, designing a Rooftop Rainwater Harvesting (RWH) filtration model, recharge pits, traditional Indian stepwells/johads, and greywater reuse.",
      htmlContent: `
        <h2>1. Learning Objectives & India's Water Challenge</h2>
        <p>India holds roughly 18% of the world's population but only ~4% of global freshwater resources—most arriving in intense bursts during the 3–4 months of monsoon! Instead of letting precious rainwater rush down paved drains into storm sewers, <strong>Rainwater Harvesting (RWH)</strong> captures, filters, and stores water or recharges depleted underground <strong>aquifers</strong>.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Five Core Components of Rooftop Rainwater Harvesting</span>
          <ol>
            <li><strong>Catchment Area:</strong> Clean roof surface (concrete, GI sheet, or tiled terrace) where rain lands.</li>
            <li><strong>Conduits / Gutters:</strong> Sloped PVC pipes carrying roof water downward smoothly.</li>
            <li><strong>First-Flush Diverter:</strong> Crucial valve that discards the <em>first 5–10 minutes</em> of rain washing bird droppings and roof dust away before collection!</li>
            <li><strong>Multi-Layer Filter Unit:</strong> Sand, fine gravel, coarse pebbles, and activated charcoal layers trapping suspended dirt.</li>
            <li><strong>Storage Tank or Recharge Pit:</strong> Direct covered cistern for non-potable/filtered use, or a percolation pit refilling borewells/groundwater.</li>
          </ol>
        </div>

        <h2>2. Traditional Indian Wisdom &amp; Modern Conservation</h2>
        <table>
          <thead>
            <tr>
              <th>Region / System</th>
              <th>Traditional / Modern Structure</th>
              <th>How It Works</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rajasthan &amp; Gujarat</strong></td>
              <td><em>Johads</em>, <em>Tankas</em> &amp; <em>Baolis</em> (Stepwells)</td>
              <td>Check-dams and shaded subterranean chambers store monsoon runoff with minimal evaporation</td>
            </tr>
            <tr>
              <td><strong>Ladakh</strong></td>
              <td><em>Zings</em> &amp; Ice Stupas</td>
              <td>Channels divert daytime glacier melt into tanks and conical winter ice mounds for spring sowing</td>
            </tr>
            <tr>
              <td><strong>Tamil Nadu &amp; Karnataka</strong></td>
              <td><em>Eri</em> / <em>Kere</em> Cascading Tanks</td>
              <td>Interconnected village lakes spill overflow into downstream tanks, sustaining farming &amp; wells</td>
            </tr>
            <tr>
              <td><strong>Urban Schools &amp; Homes</strong></td>
              <td>Aerators, Dual-Flush &amp; Greywater Gardens</td>
              <td>Tap aerators cut flow by 40–50%; RO reject / handwash greywater feeds kitchen gardens</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Calculating Harvestable Rainwater Potential</h2>
        <p>Engineers estimate annual rainwater harvest using the standard conservation formula:</p>
        <p><span class="note-formula">Harvestable Volume (Litres) = Roof Area (m&sup2;) &times; Annual Rainfall (mm) &times; Runoff Coefficient (C)</span></p>
        <p><em>Note:</em> <span class="note-formula">1 mm</span> of rain over <span class="note-formula">1 m&sup2;</span> equals exactly <span class="note-formula">1 Litre</span> of water! A concrete roof has runoff coefficient <span class="note-formula">C &approx; 0.80</span> (80% runs off; 20% evaporates or wets pores).</p>

        <h2>4. Worked Project Calculations &amp; Lab Model</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — School Roof Harvest Calculation</span>
          <p><strong>Problem:</strong> A school library roof measures <span class="note-formula">20 m &times; 10 m</span>. The city receives <span class="note-formula">800 mm</span> annual rainfall, and the concrete roof runoff coefficient is <span class="note-formula">0.80</span>. How many litres can be harvested per year?</p>
          <p><strong>Solution:</strong><br>
          Roof Area = <span class="note-formula">20 &times; 10 = 200 m&sup2;</span>.<br>
          Volume = <span class="note-formula">200 &times; 800 &times; 0.80 = 1,28,000 Litres</span>!<br>
          That fills more than <strong>12 large 10,000-litre tankers</strong> free from the sky!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Building a Bottle Filter Column (Kaushal Bodh Model)</span>
          <p>Cut the bottom off an inverted 2-litre transparent plastic bottle. Layer from narrow neck upward: <strong>cotton cloth</strong> &rarr; <strong>activated charcoal</strong> (absorbs odour/colour) &rarr; <strong>washed fine river sand</strong> &rarr; <strong>pea gravel</strong> &rarr; <strong>coarse pebbles</strong> on top. Pour muddy rainwater slowly through—observe clear filtered water emerging below!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Fixing a Dripping Tap Water Audit</span>
          <p><strong>Audit Finding:</strong> One dripping school tap loses 1 drop per second (~0.05 mL). In 1 day (<span class="note-formula">86,400 seconds</span>), that single tap wastes <span class="note-formula">4.32 Litres/day</span> = <span class="note-formula">1,576 Litres/year</span>! Replacing a ₹10 rubber washer saves over 1,500 litres annually.</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Crucial RWH Engineering Tips</span>
          <ul>
            <li>Never skip the <strong>First-Flush Diverter</strong>—the initial roof runoff carries leaves, dust, and soot.</li>
            <li>Keep storage tanks covered with mosquito-proof mesh so stagnant water never breeds dengue mosquitoes.</li>
            <li>Remember the unit magic: <span class="note-formula">1 m&sup2; &times; 1 mm rain = 1 Litre</span>!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "School Water Audit & Rainwater Math Worksheet",
          description: "Quick formula sheet for rainwater harvesting volume, filter layer order, and daily water-saving checklist.",
          htmlContent: `
            <h2>Water Conservation Quick Card</h2>
            <ul>
              <li><strong>Harvest Formula:</strong> <span class="note-formula">Litres = Area (m&sup2;) &times; Rainfall (mm) &times; Runoff Factor</span>.</li>
              <li><strong>Filter Layer Order (Top to Bottom):</strong> Coarse Pebbles &rarr; Gravel &rarr; Fine Sand &rarr; Charcoal &rarr; Mesh.</li>
              <li><strong>School Actions:</strong> Fix dripping taps, install tap aerators, reuse RO reject water for mopping/plants, and recharge borewells.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the primary purpose of a 'First-Flush Diverter' in a rooftop rainwater harvesting system?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To flush away the initial dirty rainwater containing roof dust and bird droppings before storage" },
            { id: "b", text: "To heat the water using electricity" },
            { id: "c", text: "To add soap to the storage tank" },
            { id: "d", text: "To pump groundwater upward onto the roof" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The first few minutes of rain wash dust and debris off the roof; diverting it ensures much cleaner water enters the filter and tank.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A 100 m² concrete roof (runoff coefficient = 0.8) receives 500 mm of rainfall. How much rainwater can be harvested?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4,000 Litres" },
            { id: "b", text: "40,000 Litres" },
            { id: "c", text: "50,000 Litres" },
            { id: "d", text: "80,000 Litres" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Harvestable Volume = 100 m² × 500 mm × 0.8 = 40,000 Litres.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "One millimetre of rainfall landing on one square metre of roof equals one litre of water.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. 1 m² × 0.001 m = 0.001 m³ = 1 Litre.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Open uncovered rainwater tanks are ideal because sunlight stops mosquitoes from laying eggs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Rainwater tanks must be tightly covered with fine mesh to prevent mosquito breeding, algae growth, and contamination.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL effective water conservation practices for schools and homes:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Installing tap aerators and repairing dripping washers promptly" },
            { id: "b", text: "Building recharge pits to replenish underground aquifers" },
            { id: "c", text: "Reusing RO reject water or kitchen rinse water to irrigate garden beds" },
            { id: "d", text: "Washing paved driveways daily with a running hosepipe" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Aerators/leak repairs (a), recharge pits (b), and greywater reuse (c) conserve freshwater; hosing pavements (d) wastes hundreds of litres.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a multi-layer bottle filtration column for rainwater harvesting, why is an activated charcoal layer included above the cotton cloth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To freeze harvested water into ice blocks" },
            { id: "b", text: "To adsorb unpleasant odours, organic impurities, and discolouration from water" },
            { id: "c", text: "To boil rainwater using solar electricity" },
            { id: "d", text: "To add soapy bubbles to the filtered water" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "While gravel and fine sand trap larger suspended dirt particles, porous activated charcoal adsorbs odours, subtle colours, and fine organic contaminants.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A school water audit finds 3 dripping taps, each losing 1 drop per second (~0.05 mL/drop). Taking 1 day = 86,400 seconds and 1,000 mL = 1 Litre, how much water do all 3 taps waste together in 10 days?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12.96 Litres" },
            { id: "b", text: "43.20 Litres" },
            { id: "c", text: "129.60 Litres" },
            { id: "d", text: "432.00 Litres" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Step 1: One tap wastes 86,400 × 0.05 mL = 4,320 mL = 4.32 Litres/day. Step 2: Three taps waste 3 × 4.32 = 12.96 Litres/day. Step 3: Over 10 days, total wastage = 12.96 × 10 = 129.60 Litres.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In high-altitude Ladakh, streams freeze solid in winter while spring crops urgently need water before glaciers melt fully. Which local water conservation systems store daytime meltwater and winter ice for spring sowing?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Zings and conical Ice Stupas" },
            { id: "b", text: "Unshaded rooftop evaporation pans" },
            { id: "c", text: "Underground petrol storage tanks" },
            { id: "d", text: "Open coastal salt pans" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Traditional Zings (diversion channels and storage tanks) and modern conical Ice Stupas freeze winter meltwater with low surface-area exposure so it melts gradually for spring irrigation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Tamil Nadu and Karnataka, traditional 'Eri' or 'Kere' cascading tank systems link village lakes so overflow from upstream tanks replenishes downstream tanks and nearby wells.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Cascading Eri/Kere tank chains capture monsoon runoff across entire watersheds, preventing floods and sustaining irrigation and groundwater.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A school terrace of 150 m² (concrete runoff coefficient C = 0.80) receives 600 mm of rainfall. Select ALL accurate statements about this rainwater harvesting setup:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The harvestable rainwater potential is 72,000 Litres" },
            { id: "b", text: "In a bottle filter column (top to bottom), coarse pebbles sit above gravel and fine sand" },
            { id: "c", text: "A first-flush diverter prevents initial roof dust and bird droppings from entering the cistern" },
            { id: "d", text: "A runoff coefficient of 0.80 means 80% of rainwater evaporates before reaching the gutters" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Harvestable volume = 150 × 600 × 0.80 = 72,000 Litres (a). Coarse-to-fine top-down layering prevents clogging (b), and first-flush removes initial dirt (c). C = 0.80 means 80% runs off, not evaporates (d).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "HTML5 Formatting, Lists, Images & Hyperlinks",
      description:
        "Level-up HTML5 web authoring — ordered & unordered lists, embedding images with src/alt/width, creating hyperlinks (external, internal & email), and semantic tags (<header>, <nav>, <main>, <footer>).",
      htmlContent: `
        <h2>1. Learning Objectives & Rich Web Content</h2>
        <p>In Class 6, you built plain text pages using headings and paragraphs. Real websites connect documents together using <strong>hyperlinks</strong> (the "HyperText" in HTML!), organize items cleanly in <strong>lists</strong>, display crisp <strong>images</strong>, and use semantic HTML5 landmarks so both browsers and screen-readers understand the page layout.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Understanding HTML Attributes</span>
          <p>Tags become powerful when given <strong>attributes</strong> inside the opening tag using the syntax <span class="note-formula">name="value"</span>. For example, in <code>&lt;a href="https://ncert.nic.in" target="_blank"&gt;NCERT&lt;/a&gt;</code>, <code>href</code> and <code>target</code> are attributes telling the browser <em>where</em> to go and <em>how</em> to open the tab.</p>
        </div>

        <h2>2. Lists, Images &amp; Hyperlinks Reference</h2>
        <table>
          <thead>
            <tr>
              <th>Element</th>
              <th>Purpose</th>
              <th>Exact HTML5 Syntax</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Unordered List</strong></td>
              <td>Bulleted list (order does not matter)</td>
              <td><code>&lt;ul&gt;&lt;li&gt;Milk&lt;/li&gt;&lt;li&gt;Bread&lt;/li&gt;&lt;/ul&gt;</code></td>
            </tr>
            <tr>
              <td><strong>Ordered List</strong></td>
              <td>Numbered steps (sequence matters)</td>
              <td><code>&lt;ol&gt;&lt;li&gt;Boil water&lt;/li&gt;&lt;li&gt;Steep tea&lt;/li&gt;&lt;/ol&gt;</code></td>
            </tr>
            <tr>
              <td><strong>Image (Void Tag)</strong></td>
              <td>Embeds an image; <code>alt</code> gives accessible fallback text</td>
              <td><code>&lt;img src="solar.jpg" alt="Solar Panel" width="300"&gt;</code></td>
            </tr>
            <tr>
              <td><strong>Hyperlink (Anchor)</strong></td>
              <td>Clickable link to another webpage or section</td>
              <td><code>&lt;a href="about.html"&gt;About Us&lt;/a&gt;</code></td>
            </tr>
            <tr>
              <td><strong>Semantic Landmarks</strong></td>
              <td>Meaningful page structure tags</td>
              <td><code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Absolute vs. Relative Links &amp; Image Accessibility</h2>
        <ul>
          <li><strong>Absolute URL:</strong> Full internet web address starting with protocol—e.g., <code>https://www.isro.gov.in</code> (used for external sites).</li>
          <li><strong>Relative Path:</strong> Local file path inside your own project folder—e.g., <code>images/bamboo.png</code> or <code>contact.html</code> (keeps your website working even when moved to another computer!).</li>
          <li><strong>Why <code>alt</code> Is Mandatory on <code>&lt;img&gt;</code>:</strong> Visually impaired users rely on screen readers that read the <code>alt</code> description aloud, and if the image fails to load, the browser shows the <code>alt</code> text instead of a broken mystery icon!</li>
        </ul>

        <h2>4. Worked HTML5 Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Nested Eco-Club Navigation &amp; Checklist</span>
          <p><code>&lt;header&gt;&lt;h1&gt;Green School Portal&lt;/h1&gt;&lt;/header&gt;</code><br>
          <code>&lt;nav&gt;&lt;a href="index.html"&gt;Home&lt;/a&gt; | &lt;a href="water.html"&gt;Water Audit&lt;/a&gt;&lt;/nav&gt;</code><br>
          <code>&lt;main&gt;</code><br>
          <code>&nbsp;&nbsp;&lt;h2&gt;Daily Eco Steps&lt;/h2&gt;</code><br>
          <code>&nbsp;&nbsp;&lt;ol&gt;&lt;li&gt;Check garden moisture&lt;/li&gt;&lt;li&gt;Sort dry &amp; wet waste&lt;/li&gt;&lt;/ol&gt;</code><br>
          <code>&lt;/main&gt;</code></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Making an Image Clickable</span>
          <p>Wrap an <code>&lt;img&gt;</code> tag inside an <code>&lt;a&gt;</code> tag! Clicking the ISRO logo opens ISRO's site in a new tab:<br>
          <code>&lt;a href="https://www.isro.gov.in" target="_blank"&gt;</code><br>
          <code>&nbsp;&nbsp;&lt;img src="isro-logo.png" alt="Visit ISRO Website" width="120"&gt;</code><br>
          <code>&lt;/a&gt;</code></p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Why Semantic Tags Beat Plain <code>&lt;div&gt;</code> Soup</span>
          <p>Search engines (Google/Bing) and assistive screen readers inspect <code>&lt;nav&gt;</code> to jump straight to menus and <code>&lt;main&gt;</code> to skip straight to the lesson—making your website faster to index and inclusive for everyone.</p>
        </div>

        <h2>5. Common Mistakes &amp; Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common HTML5 Coding Bugs</span>
          <ul>
            <li>Writing <code>&lt;img scr="..."&gt;</code> (typo!) instead of <code>&lt;img src="..."&gt;</code> (short for <strong>source</strong>).</li>
            <li>Linking to <code>C:\Users\Desktop\pic.jpg</code>—this breaks completely on every other computer! Always copy images into an <code>images/</code> folder beside your HTML file and use a relative path!</li>
            <li>Forgetting <code>&lt;li&gt;</code> inside <code>&lt;ul&gt;</code> or <code>&lt;ol&gt;</code>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "HTML5 Lists, Media & Semantic Tags Reference",
          description: "Quick tag lookup for <ul>, <ol>, <img>, <a>, and semantic layout containers.",
          htmlContent: `
            <h2>HTML5 Quick Sheet</h2>
            <ul>
              <li><strong>Lists:</strong> <code>&lt;ul&gt;</code> (bullets), <code>&lt;ol type="1/A/i"&gt;</code> (numbered), <code>&lt;li&gt;</code> (list item).</li>
              <li><strong>Images:</strong> <code>&lt;img src="path" alt="description" width="250"&gt;</code> (no closing tag!).</li>
              <li><strong>Links:</strong> <code>&lt;a href="url" target="_blank"&gt;Click Text&lt;/a&gt;</code>; Email link: <code>href="mailto:info@school.edu"</code>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which HTML attribute inside an <img> tag specifies the file path or URL of the picture?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "href" },
            { id: "b", text: "src" },
            { id: "c", text: "link" },
            { id: "d", text: "title" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The src (source) attribute points to the image file path, whereas href is used on <a> anchor links.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is including a descriptive 'alt' attribute on every <img> element important?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Screen readers read it aloud for visually impaired users, and it displays if the image fails to load" },
            { id: "b", text: "It turns black-and-white images into 3D videos" },
            { id: "c", text: "It deletes unused CSS files" },
            { id: "d", text: "It automatically translates HTML into Python" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The alt attribute ensures web accessibility for screen-reader users and provides fallback text when an image is unavailable.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An ordered list (<ol>) automatically numbers items (1, 2, 3...) while an unordered list (<ul>) displays bullet points.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. <ol> denotes sequence/order (numbers/letters), whereas <ul> denotes unnumbered bullet items.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Adding target='_blank' to an <a> hyperlink opens the linked webpage in a new browser tab.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. target='_blank' tells browsers to open external links in a fresh tab while keeping your site open.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid HTML5 semantic structural tags:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "<header>" },
            { id: "b", text: "<nav>" },
            { id: "c", text: "<footer>" },
            { id: "d", text: "<boldcolor>" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "<header>, <nav>, and <footer> are official HTML5 semantic landmarks; <boldcolor> is not a real HTML tag.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which attribute-value pair in an HTML5 <a> tag creates an email link that opens a mail message addressed to eco@school.edu?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "href=\"email://eco@school.edu\"" },
            { id: "b", text: "href=\"mailto:eco@school.edu\"" },
            { id: "c", text: "src=\"mail:eco@school.edu\"" },
            { id: "d", text: "target=\"eco@school.edu\"" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The mailto: scheme inside href (e.g., <a href=\"mailto:eco@school.edu\">) instructs the browser to launch the user's default email client.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student writes <a href=\"https://www.isro.gov.in\"><img src=\"C:\\Users\\Aarav\\Desktop\\isro.png\" alt=\"ISRO Logo\"></a>. The image displays on Aarav's laptop but breaks on every classmate's computer. Why?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "HTML5 forbids placing an <img> element inside an <a> link" },
            { id: "b", text: "The src attribute uses an absolute local Windows path instead of a project-relative path like images/isro.png" },
            { id: "c", text: "The alt attribute hides the picture whenever href is present" },
            { id: "d", text: "PNG files cannot load inside web browsers" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Hard-coded local drive paths (C:\\Users\\...) do not exist on other computers. Copying assets into an images/ folder and using a relative path like images/isro.png keeps links portable.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Using semantic HTML5 tags like <header>, <nav>, <main>, and <footer> instead of generic <div> tags improves website accessibility and search engine indexing. Reason (R): Assistive screen readers and search bots recognize semantic landmarks to jump straight to navigation menus or primary article content.",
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
            "Semantic landmarks describe page structure meaningfully so screen readers and search engines interpret content roles accurately.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The HTML5 <img> element is a void tag and does not require a separate </img> closing tag.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. <img> is a void element that holds attributes like src, alt, and width without wrapping inner text or needing a closing tag.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid HTML5 code snippets that follow proper syntax:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "<ol type=\"A\"><li>Step One</li><li>Step Two</li></ol>" },
            { id: "b", text: "<a href=\"water.html\">Water Audit</a>" },
            { id: "c", text: "<img src=\"images/bamboo.jpg\" alt=\"Bamboo pen stand\" width=\"250\">" },
            { id: "d", text: "<ul>Milk<li>Bread</li></ul>" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Ordered lists with type attributes (a), relative anchor tags (b), and images with src/alt/width (c) are valid HTML5; list items must always sit inside <li> tags, making (d) invalid.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "CSS Styling Basics: Colours, Fonts & Box Model",
      description:
        "Designing beautiful webpages with CSS3 — Inline, Internal & External CSS, selectors (element, class, id), colours (named, hex, RGB), typography, and the CSS Box Model (Content, Padding, Border, Margin).",
      htmlContent: `
        <h2>1. Learning Objectives & Separation of Structure and Style</h2>
        <p>If <strong>HTML</strong> is the skeleton and bricks of a house, <strong>CSS (Cascading Style Sheets)</strong> is the paint, interior lighting, flooring, and spacing! By keeping HTML focused on <em>meaning</em> and CSS focused on <em>visual presentation</em>, changing one line in a CSS stylesheet can restyle an entire 50-page website instantaneously.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">CSS Rule Anatomy</span>
          <p>Every CSS rule has a <strong>Selector</strong> and a <strong>Declaration Block</strong> inside curly braces <code>{ }</code>:</p>
          <p><span class="note-formula">h1 { color: #1d4ed8; font-size: 28px; }</span></p>
          <ul>
            <li><strong>Selector:</strong> <code>h1</code> (targets all <code>&lt;h1&gt;</code> elements).</li>
            <li><strong>Property &amp; Value:</strong> <code>color</code> is the property; <code>#1d4ed8</code> is the value (always end declarations with a semicolon <code>;</code>!).</li>
          </ul>
        </div>

        <h2>2. Three Ways to Apply CSS &amp; Selector Types</h2>
        <table>
          <thead>
            <tr>
              <th>CSS Method / Selector</th>
              <th>Syntax Example</th>
              <th>When to Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Inline CSS</strong></td>
              <td><code>&lt;p style="color: green;"&gt;Hi&lt;/p&gt;</code></td>
              <td>Quick one-off test; avoid for large sites (hard to maintain)</td>
            </tr>
            <tr>
              <td><strong>Internal CSS</strong></td>
              <td><code>&lt;style&gt; p { color: navy; } &lt;/style&gt;</code> inside <code>&lt;head&gt;</code></td>
              <td>Styling a single standalone HTML page</td>
            </tr>
            <tr>
              <td><strong>External CSS (Best!)</strong></td>
              <td><code>&lt;link rel="stylesheet" href="style.css"&gt;</code></td>
              <td>Shares one clean stylesheet across an entire multi-page website</td>
            </tr>
            <tr>
              <td><strong>Class Selector (<code>.</code>)</strong></td>
              <td><code>.card { background: #f8fafc; }</code></td>
              <td>Reusable style applied to many elements via <code>class="card"</code></td>
            </tr>
            <tr>
              <td><strong>ID Selector (<code>#</code>)</strong></td>
              <td><code>#banner { text-align: center; }</code></td>
              <td>Unique single element on a page via <code>id="banner"</code></td>
            </tr>
          </tbody>
        </table>

        <h2>3. The CSS Box Model (Crucial Layout Concept!)</h2>
        <p>CSS treats every HTML element as a rectangular box built from <strong>four concentric layers</strong> from inside out:</p>
        <ol>
          <li><strong>Content:</strong> The actual text or image inside (controlled by <code>width</code> and <code>height</code>).</li>
          <li><strong>Padding:</strong> Transparent breathing space <em>inside</em> the border around the content.</li>
          <li><strong>Border:</strong> Visible frame line wrapping the padding and content (e.g., <code>border: 2px solid #0f172a;</code>).</li>
          <li><strong>Margin:</strong> Transparent outer space pushing <em>neighbouring</em> elements away outside the border!</li>
        </ol>
        <p><span class="note-formula">Total Rendered Width = Content Width + Left/Right Padding + Left/Right Border + Left/Right Margin</span></p>

        <h2>4. Worked CSS Styling &amp; Box Math Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Calculating Total Box Width</span>
          <p><strong>CSS Rule:</strong> <code>.box { width: 200px; padding: 20px; border: 5px solid black; margin: 10px; }</code></p>
          <p><strong>Calculation:</strong> Remember padding, border, and margin apply to <em>both</em> left and right sides!
          <br>Border-box width = <span class="note-formula">200 + (20&times;2) + (5&times;2) = 250 px</span>.
          <br>Full footprint including outer margin = <span class="note-formula">250 + (10&times;2) = 270 px</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Understanding Hex &amp; RGB Colours</span>
          <p>Digital screens mix <strong>Red, Green, Blue (RGB)</strong> light from <code>0</code> to <code>255</code> (or Hexadecimal <code>00</code> to <code>FF</code>):</p>
          <ul>
            <li><code>#FF0000</code> or <code>rgb(255, 0, 0)</code> = Pure Red</li>
            <li><code>#000000</code> = Black (zero light); <code>#FFFFFF</code> = White (full Red+Green+Blue light!)</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Why Class Selectors Beat IDs for Cards</span>
          <p>Suppose your page displays 6 science project cards. Give all 6 <code>class="project-card"</code> so one <code>.project-card { border-radius: 12px; padding: 16px; }</code> rule styles every card uniformly—since an <code>id</code> must never be duplicated on the same page!</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for These CSS Bugs</span>
          <ul>
            <li>Forgetting the semicolon <code>;</code> between CSS properties breaks the next rule!</li>
            <li>Confusing <strong>Padding</strong> (cushioning <em>inside</em> the border, gets background colour) with <strong>Margin</strong> (gap <em>outside</em> the border, stays transparent).</li>
            <li>Forgetting the dot <code>.</code> before class names or hash <code>#</code> before IDs in CSS files.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "CSS3 Properties & Box Model Quick Sheet",
          description: "Cheat sheet of CSS linking, selectors, colours, typography, and Box Model layer order.",
          htmlContent: `
            <h2>CSS3 Quick Reference</h2>
            <ul>
              <li><strong>External Link (in &lt;head&gt;):</strong> <code>&lt;link rel="stylesheet" href="styles.css"&gt;</code></li>
              <li><strong>Selectors:</strong> Tag <code>p</code> | Class <code>.btn</code> | ID <code>#header</code></li>
              <li><strong>Box Model Order (Inside &rarr; Out):</strong> Content &rarr; Padding &rarr; Border &rarr; Margin.</li>
              <li><strong>Typography:</strong> <code>font-family</code>, <code>font-size</code>, <code>line-height</code>, <code>text-align</code>, <code>color</code>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "In the CSS Box Model, which property creates transparent space INSIDE the border around the content?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "margin" },
            { id: "b", text: "padding" },
            { id: "c", text: "float" },
            { id: "d", text: "outline" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Padding sits between the content and the border, whereas margin lies outside the border separating the box from neighbouring elements.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which symbol prefixes a reusable Class selector in a CSS stylesheet?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "#" },
            { id: "b", text: "." },
            { id: "c", text: "@" },
            { id: "d", text: "&" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Class selectors begin with a dot (e.g., .card { ... }), whereas unique ID selectors begin with a hash (#).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An external CSS file linked via <link rel='stylesheet' href='style.css'> allows multiple HTML pages to share consistent styling.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. External stylesheets separate style from structure and apply consistent design across an entire site.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The hexadecimal colour #FFFFFF represents pure black.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. #FFFFFF has maximum Red, Green, and Blue (255, 255, 255), producing pure white; #000000 is pure black.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL layers of the CSS Box Model:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Content" },
            { id: "b", text: "Padding" },
            { id: "c", text: "Border and Margin" },
            { id: "d", text: "Hyperlink" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "The four layers of the CSS Box Model from inside out are Content, Padding, Border, and Margin.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which CSS integration method is BEST practice when maintaining consistent typography and colours across a 20-page school website?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Inline style attributes inside every <p> and <h1> tag" },
            { id: "b", text: "An external stylesheet linked in <head> via <link rel=\"stylesheet\" href=\"style.css\">" },
            { id: "c", text: "Placing CSS properties inside <img> alt text" },
            { id: "d", text: "Copying separate <style> blocks into the <footer> of every HTML file" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "External CSS separates presentation from HTML structure so editing one stylesheet updates every linked webpage instantaneously.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the total horizontal layout width (including outer margin) occupied by an element with the CSS rule: .card { width: 240px; padding: 15px; border: 4px solid #0f172a; margin: 12px; }?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "271 px" },
            { id: "b", text: "278 px" },
            { id: "c", text: "302 px" },
            { id: "d", text: "310 px" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Padding, border, and margin apply to both left and right sides: Total width = 240 + (15 × 2) + (4 × 2) + (12 × 2) = 240 + 30 + 8 + 24 = 302 px.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A student designs 8 Science Project cards on one page. Why should all 8 cards share a CSS Class (.project-card) rather than reusing id=\"project-card\" on every card?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "An id must uniquely identify only one element on a page, whereas a class is meant to be reused across multiple elements" },
            { id: "b", text: "Class selectors automatically execute Python calculations" },
            { id: "c", text: "ID selectors cannot apply border or padding properties" },
            { id: "d", text: "Browsers restrict IDs to text colour only" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "HTML standards require id values to be unique per document, while class selectors (.name) cleanly apply shared styling across repeating components like cards or buttons.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When a box has a background colour in CSS, that colour extends across its content and padding areas inside the border, while its margin remains transparent.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Padding is interior cushioning inside the border (receiving the element's background), whereas margin is transparent outer spacing separating neighbouring boxes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid CSS rules and colour specifications:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "h1 { color: #FF0000; font-size: 28px; }" },
            { id: "b", text: "rgb(0, 0, 0) represents pure black (zero red, green, and blue light)" },
            { id: "c", text: "#banner { text-align: center; } targets the element with id=\"banner\"" },
            { id: "d", text: ".card { padding: 10px color: navy }" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Semicolon-separated declarations (a), rgb(0, 0, 0) for black (b), and # ID selectors (c) are valid CSS; omitting the semicolon between declarations in (d) breaks the rule.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Introduction to Python: Variables, Input/Output & Arithmetic",
      description:
        "Transitioning from Scratch blocks to real text coding in Python — print(), variables & naming rules, core data types (int, float, str, bool), input() with type casting, and all 7 arithmetic operators.",
      htmlContent: `
        <h2>1. Learning Objectives & Why Python?</h2>
        <p>Created by Guido van Rossum in 1991, <strong>Python</strong> is today's most widely used beginner and professional programming language—powering school projects, ISRO data pipelines, web apps, and Artificial Intelligence! Its clean, English-like syntax lets you express ideas in far fewer lines than older languages.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Variables &amp; Naming Rules</span>
          <p>A <strong>variable</strong> is a named container stored in computer memory (RAM), created with the assignment operator <code>=</code>: e.g., <code>score = 95</code>.</p>
          <ul>
            <li>Must start with a letter (<code>a–z, A–Z</code>) or underscore (<code>_</code>)—<strong>never a digit</strong> (<code>2fast</code> is illegal!).</li>
            <li>No spaces or hyphens allowed (use <code>snake_case</code> like <code>total_marks</code>).</li>
            <li>Case-sensitive: <code>Age</code> and <code>age</code> are two distinct variables!</li>
            <li>Cannot reuse Python reserved keywords like <code>if</code>, <code>for</code>, <code>True</code>, or <code>print</code> as variable names.</li>
          </ul>
        </div>

        <h2>2. Core Data Types, Input/Output &amp; Type Casting</h2>
        <table>
          <thead>
            <tr>
              <th>Data Type</th>
              <th>Meaning</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>int</code></td>
              <td>Whole integers (positive, negative, zero)</td>
              <td><code>42</code>, <code>-7</code>, <code>0</code></td>
            </tr>
            <tr>
              <td><code>float</code></td>
              <td>Decimal (floating-point) numbers</td>
              <td><code>3.14</code>, <code>-0.5</code>, <code>12.0</code></td>
            </tr>
            <tr>
              <td><code>str</code></td>
              <td>Text strings inside quotes (<code>"..."</code> or <code>'...'</code>)</td>
              <td><code>"India"</code>, <code>'105'</code></td>
            </tr>
            <tr>
              <td><code>bool</code></td>
              <td>Logical truth values (capitalized!)</td>
              <td><code>True</code>, <code>False</code></td>
            </tr>
          </tbody>
        </table>

        <p><strong>Crucial Rule for <code>input()</code>:</strong> Python's <code>input("Prompt: ")</code> <em>ALWAYS returns a string (<code>str</code>)</em>—even when the user types <code>25</code>! To perform math, wrap it with <code>int(...)</code> or <code>float(...)</code>.</p>

        <h2>3. Python's Seven Arithmetic Operators</h2>
        <table>
          <thead>
            <tr>
              <th>Operator</th>
              <th>Name</th>
              <th>Example &amp; Output</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>+</code>, <code>-</code>, <code>*</code></td><td>Addition, Subtraction, Multiplication</td><td><code>5 * 3 &rarr; 15</code></td></tr>
            <tr><td><code>/</code></td><td>True Division (always returns a <code>float</code>!)</td><td><code>10 / 2 &rarr; 5.0</code></td></tr>
            <tr><td><code>//</code></td><td>Floor (Integer) Division (drops remainder)</td><td><code>17 // 5 &rarr; 3</code></td></tr>
            <tr><td><code>%</code></td><td>Modulus (gives the <strong>remainder</strong>!)</td><td><code>17 % 5 &rarr; 2</code></td></tr>
            <tr><td><code>**</code></td><td>Exponentiation (power)</td><td><code>2 ** 4 &rarr; 16</code></td></tr>
          </tbody>
        </table>

        <h2>4. Worked Python Programs</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Rectangle Area Calculator (Input + Casting)</span>
          <p><code>length = float(input("Enter length in cm: "))</code><br>
          <code>breadth = float(input("Enter breadth in cm: "))</code><br>
          <code>area = length * breadth</code><br>
          <code>print(f"Area = {area} sq cm")</code></p>
          <p>Notice the <strong>f-string</strong> (<code>f"..."</code>) smoothly embeds variable values inside curly braces <code>{area}</code>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — String Concatenation vs. Addition Trap</span>
          <p>If <code>a = input()</code> receives <code>"5"</code> and <code>b = input()</code> receives <code>"3"</code> WITHOUT <code>int()</code>, then <code>print(a + b)</code> glues the two strings together and prints <strong><code>53</code></strong> instead of <code>8</code>! Adding <code>int(input())</code> converts them so <code>5 + 3 = 8</code>.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Splitting Minutes into Hours &amp; Remaining Minutes</span>
          <p>Given <code>total_mins = 145</code>:<br>
          <code>hours = total_mins // 60</code> &rarr; <strong>2</strong><br>
          <code>rem_mins = total_mins % 60</code> &rarr; <strong>25</strong><br>
          Output: <code>2 hours and 25 minutes</code>! Look how cleanly <code>//</code> and <code>%</code> work together.</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Python Beginner Gotchas</span>
          <ul>
            <li>Remember PEMDAS/BODMAS operator precedence: <code>**</code> runs first, then <code>*, /, //, %</code> left-to-right, then <code>+, -</code>.</li>
            <li>Single <code>=</code> means <strong>assignment</strong> (store right side into left variable); never write <code>10 = x</code>!</li>
            <li>Use <code>#</code> to write helpful comments explaining your logic.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Python Basics & Operators Cheat Sheet",
          description: "Quick reference for Python data types, f-strings, int/float casting, and / vs // vs %.",
          htmlContent: `
            <h2>Python Basics Quick Card</h2>
            <ul>
              <li><strong>Input &amp; Cast:</strong> <code>n = int(input("Number: "))</code> (always cast before math!).</li>
              <li><strong>Division Trio:</strong> <code>7 / 2 = 3.5</code> | <code>7 // 2 = 3</code> | <code>7 % 2 = 1</code> | <code>2 ** 3 = 8</code>.</li>
              <li><strong>F-String:</strong> <code>print(f"Total is {total}")</code>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What is the output of the Python expression: 17 % 5 ?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3" },
            { id: "b", text: "2" },
            { id: "c", text: "3.4" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The modulus operator (%) returns the remainder after integer division: 17 divided by 5 gives quotient 3 and remainder 2.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a user types 10 and 20 for a = input() and b = input() without int(), what does print(a + b) output?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30" },
            { id: "b", text: "1020" },
            { id: "c", text: "200" },
            { id: "d", text: "10.20" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "input() always returns a string (str); the + operator on strings concatenates ('10' + '20' = '1020').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Python, the '/' operator always produces a decimal floating-point result (for example, 8 / 2 gives 4.0).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. True division (/) always returns a float in Python 3, while floor division (//) returns an integer when dividing ints.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'2nd_score' is a completely valid Python variable name.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Python variable names cannot start with a digit (0–9); they must start with a letter or underscore.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid Python variable names:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "student_age" },
            { id: "b", text: "_totalMarks" },
            { id: "c", text: "score2" },
            { id: "d", text: "first-name" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "student_age, _totalMarks, and score2 follow Python naming rules; hyphens (first-name) are interpreted as subtraction and cause SyntaxError.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which built-in Python function converts user text returned by input() into a decimal number such as 14.75?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "str()" },
            { id: "b", text: "float()" },
            { id: "c", text: "bool()" },
            { id: "d", text: "print()" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "input() always returns a string (str). Wrapping it in float() converts decimal text like \"14.75\" into a floating-point number ready for arithmetic (int() only handles whole integers).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What exact output is printed by the following Python snippet?\nmins = 195\nhrs = mins // 60\nrem = mins % 60\nprint(f\"{hrs}h {rem}m, power={2 ** 3}\")",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3.25h 15m, power=6" },
            { id: "b", text: "3h 15m, power=8" },
            { id: "c", text: "3h 15m, power=6" },
            { id: "d", text: "15h 3m, power=8" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Floor division 195 // 60 gives whole hours (3). Modulus 195 % 60 gives remaining minutes (15). Exponentiation 2 ** 3 equals 2 × 2 × 2 = 8. The f-string prints: 3h 15m, power=8.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A beginner writes Age = 12 on line 1 and print(age) on line 2, triggering a NameError. What caused this error?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Python identifiers are case-sensitive, so Age and age are treated as completely separate variables" },
            { id: "b", text: "Python variables cannot store two-digit numbers" },
            { id: "c", text: "print() cannot display numbers without f-strings" },
            { id: "d", text: "Variable names must end with an underscore" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Python distinguishes uppercase and lowercase letters in variable names. Since only Age was assigned, referencing lowercase age raises a NameError.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Python's order of operations, exponentiation (**) is evaluated before multiplication (*), division (/, //, %), and addition (+).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Following PEMDAS/BODMAS, ** runs highest among arithmetic operators, followed by *, /, //, % left-to-right, and then + and -.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL Python expressions that evaluate to the value 4:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "20 // 5" },
            { id: "b", text: "19 % 5" },
            { id: "c", text: "2 ** 2" },
            { id: "d", text: "17 // 5" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "20 // 5 = 4, 19 % 5 = 4 (remainder of 19 ÷ 5), and 2 ** 2 = 4. By contrast, 17 // 5 evaluates to 3.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Python Conditional Logic (if, elif, else) & Relational Operators",
      description:
        "Making smart decisions in Python — boolean conditions, relational operators (==, !=, <, >, <=, >=), logical operators (and, or, not), strict 4-space indentation, and if/elif/else decision ladders.",
      htmlContent: `
        <h2>1. Learning Objectives & Decision-Making in Code</h2>
        <p>Programs become truly intelligent when they can inspect data and choose different paths—just like a Diamond decision block in a flowchart! In Python, <strong>conditional statements</strong> evaluate expressions to either <code>True</code> or <code>False</code> and execute matching indented code blocks.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rule of Python: Colons (:) &amp; Indentation</span>
          <p>Unlike JavaScript or C++ which use curly braces <code>{ }</code>, Python defines code blocks using a trailing <strong>colon (<code>:</code>)</strong> followed by consistent <strong>4-space indentation</strong>! If you forget the colon or misalign spaces, Python raises an immediate <code>IndentationError</code> or <code>SyntaxError</code>.</p>
        </div>

        <h2>2. Relational &amp; Logical Operators</h2>
        <table>
          <thead>
            <tr>
              <th>Operator</th>
              <th>Meaning</th>
              <th>Example (let <code>x = 10</code>)</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>==</code></td><td>Equal to (double equals!)</td><td><code>x == 10</code></td><td><code>True</code></td></tr>
            <tr><td><code>!=</code></td><td>Not equal to</td><td><code>x != 5</code></td><td><code>True</code></td></tr>
            <tr><td><code>&gt;</code>, <code>&lt;</code></td><td>Greater than / Less than</td><td><code>x &gt; 20</code></td><td><code>False</code></td></tr>
            <tr><td><code>&gt;=</code>, <code>&lt;=</code></td><td>Greater or equal / Less or equal</td><td><code>x &lt;= 10</code></td><td><code>True</code></td></tr>
            <tr><td><code>and</code></td><td>True ONLY if <strong>both</strong> sides are True</td><td><code>x &gt; 5 and x &lt; 15</code></td><td><code>True</code></td></tr>
            <tr><td><code>or</code></td><td>True if <strong>at least one</strong> side is True</td><td><code>x &lt; 5 or x == 10</code></td><td><code>True</code></td></tr>
            <tr><td><code>not</code></td><td>Flips True &harr; False</td><td><code>not (x == 10)</code></td><td><code>False</code></td></tr>
          </tbody>
        </table>

        <h2>3. The <code>if - elif - else</code> Ladder</h2>
        <p>When checking mutually exclusive ranges (like grading scales or ticket prices), use <code>if ... elif ... else</code>. Python tests conditions from top to bottom and runs <strong>only the FIRST matching branch</strong>, skipping all remaining <code>elif</code> and <code>else</code> branches!</p>

        <h2>4. Worked Python Conditional Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Student Grade Calculator</span>
          <p><code>marks = int(input("Marks (0-100): "))</code><br>
          <code>if marks &gt;= 90:</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;print("Grade A+")</code><br>
          <code>elif marks &gt;= 75:</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;print("Grade A")</code><br>
          <code>elif marks &gt;= 40:</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;print("Pass")</code><br>
          <code>else:</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;print("Needs Improvement")</code></p>
          <p><strong>Trace for <code>marks = 82</code>:</strong> <code>82 &gt;= 90</code> is False &rarr; <code>82 &gt;= 75</code> is True &rarr; prints <strong>Grade A</strong> and exits the ladder cleanly!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Even or Odd Checker</span>
          <p><code>num = int(input("Enter integer: "))</code><br>
          <code>if num % 2 == 0:</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;print("Even")</code><br>
          <code>else:</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;print("Odd")</code></p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Why Order Matters in an <code>elif</code> Ladder!</span>
          <p>Suppose you wrote <code>if marks &gt;= 40: print("Pass")</code> <em>above</em> <code>elif marks &gt;= 90: print("Grade A+")</code>. For <code>marks = 95</code>, the very first check <code>95 &gt;= 40</code> is already True—so the student would wrongly get "Pass" and never reach "Grade A+"! Always order thresholds from <strong>highest to lowest</strong> (or lowest to highest consistently).</p>
        </div>

        <h2>5. Common Mistakes &amp; Debugging Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Avoid These Classic Bugs</span>
          <ul>
            <li><strong><code>=</code> vs <code>==</code>:</strong> Single <code>=</code> assigns a value; double <code>==</code> compares equality! Writing <code>if x = 5:</code> throws a <code>SyntaxError</code>.</li>
            <li><strong><code>else</code> takes NO condition:</strong> Never write <code>else x &lt; 0:</code>—if you need a condition, use <code>elif</code>!</li>
            <li><strong>Writing <code>if age == 12 or 13:</code></strong> is a bug because non-zero <code>13</code> is always truthy! Always write both sides fully: <code>if age == 12 or age == 13:</code>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Python Conditionals & Boolean Logic Quick Sheet",
          description: "Summary of == vs =, and/or/not truth tables, and if-elif-else syntax rules.",
          htmlContent: `
            <h2>Python Conditionals Quick Card</h2>
            <ul>
              <li><strong>Syntax:</strong> <code>if cond:</code> ... <code>elif cond2:</code> ... <code>else:</code> (indent 4 spaces!).</li>
              <li><strong>Compare:</strong> <code>==</code> (equal), <code>!=</code> (not equal), <code>&lt;=</code>, <code>&gt;=</code>.</li>
              <li><strong>Combine:</strong> <code>and</code> (all True), <code>or</code> (any True), <code>not</code> (invert).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which operator checks whether two values are equal inside a Python 'if' condition?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "=" },
            { id: "b", text: "==" },
            { id: "c", text: "!=" },
            { id: "d", text: "=<" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Double equals (==) tests equality, whereas single equals (=) performs variable assignment.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Given score = 88 in an if/elif/else ladder checking (score >= 90 -> 'A+', elif score >= 75 -> 'A', elif score >= 60 -> 'B', else -> 'C'), what prints?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A+" },
            { id: "b", text: "A" },
            { id: "c", text: "A and B together" },
            { id: "d", text: "C" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "88 >= 90 is False, so Python checks the first elif (88 >= 75), which is True. It prints 'A' and skips all remaining branches.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Python, consistent indentation (typically 4 spaces) after a colon (:) defines which lines belong inside an 'if' block.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Python uses colons and indentation rather than curly braces to group code blocks.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The expression (10 > 5 and 3 > 8) evaluates to True.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The 'and' operator requires BOTH sides to be True; since 3 > 8 is False, the entire condition is False.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid Python conditional syntax practices:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ending if, elif, and else header lines with a colon (:)" },
            { id: "b", text: "Writing both comparisons fully: if x == 5 or x == 6:" },
            { id: "c", text: "Using 'not' to invert a boolean condition" },
            { id: "d", text: "Adding a condition directly on else like: else x < 0:" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Colons (a), complete comparisons (b), and 'not' (c) are valid Python; 'else' never takes a condition (use 'elif').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does the Python logical operator 'not' produce in the expression not (10 > 20)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It raises an IndentationError" },
            { id: "b", text: "It flips False to True, so the expression evaluates to True" },
            { id: "c", text: "It subtracts 10 from 20" },
            { id: "d", text: "It evaluates to False" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Inside the parentheses, 10 > 20 is False. Applying 'not' inverts False into True.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Trace the following Python code for marks = 94:\nif marks >= 40:\n    print(\"Pass\")\nelif marks >= 90:\n    print(\"Grade A+\")\nelse:\n    print(\"Retry\")\nWhat is printed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Grade A+" },
            { id: "b", text: "Pass followed by Grade A+" },
            { id: "c", text: "Pass only" },
            { id: "d", text: "Retry" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An if-elif-else ladder executes ONLY the first True branch. Because 94 >= 40 is True, Python prints \"Pass\" and skips elif marks >= 90! Thresholds should be ordered highest-to-lowest.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A student wants to print \"FizzBuzz\" only when an integer n is divisible by BOTH 3 and 5. Which Python condition is correct?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "if n % 3 == 0 or n % 5 == 0:" },
            { id: "b", text: "if n % 3 == 0 and n % 5 == 0:" },
            { id: "c", text: "if n / 3 = 0 and n / 5 = 0:" },
            { id: "d", text: "if n == 3 or 5:" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A remainder of 0 (n % 3 == 0) checks divisibility, and 'and' ensures both divisors divide n evenly. Using '=' inside an if condition (c) is a SyntaxError.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Writing 'if age == 12 or 13:' in Python accurately checks whether age equals 12 or 13, returning False when age = 20.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Python reads it as (age == 12) or (13). Because any non-zero integer like 13 is truthy, the condition becomes True even when age is 20. Always write: if age == 12 or age == 13:.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Given x = 12 and y = 5, select ALL Python boolean expressions that evaluate to True:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "x != y" },
            { id: "b", text: "x >= 12 and y < 10" },
            { id: "c", text: "x < 5 or y == 5" },
            { id: "d", text: "not (x > y)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "12 != 5 is True (a), both parts of (12 >= 12 and 5 < 10) are True (b), and y == 5 makes the 'or' expression True (c). Since 12 > 5 is True, not (x > y) is False (d).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Databases & Information Management Basics",
      description:
        "How apps organize millions of records reliably — data vs information, tables/records/fields, Primary Keys, why relational databases beat scattered text files, and introductory SQL querying (SELECT, FROM, WHERE).",
      htmlContent: `
        <h2>1. Learning Objectives & Data vs. Information</h2>
        <p>Think of your school library, railway ticket booking, or an LMS gradebook. Storing thousands of students, books, and quiz scores in random Word documents would cause duplicates, typos, and slow searches! A <strong>Database</strong> is an organized, structured collection of data managed by a <strong>DBMS (Database Management System)</strong> so records can be searched, updated, and secured in milliseconds.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Data vs. Information</span>
          <ul>
            <li><strong>Raw Data:</strong> Unprocessed isolated facts—e.g., <code>"Riya", 89, "Class 7"</code>.</li>
            <li><strong>Information:</strong> Processed, meaningful context—e.g., <em>"Riya in Class 7 scored 89%, ranking 2nd in Science."</em></li>
          </ul>
        </div>

        <h2>2. Anatomy of a Relational Database Table</h2>
        <p>In a <strong>Relational Database</strong> (like SQLite, PostgreSQL, or MySQL), data lives in neatly structured <strong>Tables</strong>:</p>
        <table>
          <thead>
            <tr>
              <th>Term</th>
              <th>Visual Part of Table</th>
              <th>School Library Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Table (Relation)</strong></td>
              <td>Complete grid for one entity type</td>
              <td><code>Books</code> table, <code>Students</code> table</td>
            </tr>
            <tr>
              <td><strong>Field / Column (Attribute)</strong></td>
              <td>Vertical column holding one kind of data</td>
              <td><code>BookID</code>, <code>Title</code>, <code>Author</code>, <code>Available</code></td>
            </tr>
            <tr>
              <td><strong>Record / Row (Tuple)</strong></td>
              <td>Horizontal entry representing one complete item</td>
              <td><code>(104, "Wings of Fire", "A.P.J. Abdul Kalam", "Yes")</code></td>
            </tr>
            <tr>
              <td><strong>Primary Key</strong></td>
              <td>Column that <strong>uniquely identifies</strong> every row (never blank or duplicated!)</td>
              <td><code>AdmissionNo</code> or <code>BookID</code> (Two students may share the name "Aarav", never the same AdmissionNo!)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Why Databases Beat Flat Spreadsheets for Big Systems</h2>
        <ul>
          <li><strong>Eliminates Data Redundancy:</strong> Instead of retyping a student's home address on 50 library borrow rows, we store <code>StudentID</code> once in a <code>Borrowings</code> table and link it (a <strong>Foreign Key</strong>) to the <code>Students</code> table!</li>
          <li><strong>Data Integrity &amp; Validation:</strong> Databases enforce types (e.g., <code>Marks</code> must be a number 0–100) and prevent duplicate Primary Keys.</li>
          <li><strong>Concurrent Access:</strong> Thousands of users can book train tickets simultaneously without overwriting each other's seats.</li>
        </ul>

        <h2>4. Worked Database &amp; SQL Query Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Selecting a Reliable Primary Key</span>
          <p><strong>Question:</strong> A school table stores <code>Name</code>, <code>Phone</code>, <code>DateOfBirth</code>, and <code>StudentID</code>. Which is the best Primary Key?</p>
          <p><strong>Answer:</strong> <strong><code>StudentID</code></strong>! Names repeat frequently, siblings share a parent's Phone number, and twins share DateOfBirth—only <code>StudentID</code> is guaranteed unique and permanent for each student.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Reading Your First SQL Queries</span>
          <p><strong>SQL (Structured Query Language)</strong> lets us ask questions of a database in near-English:</p>
          <ul>
            <li><span class="note-formula">SELECT Title, Author FROM Books;</span> &rarr; Shows only Title and Author columns for all books.</li>
            <li><span class="note-formula">SELECT * FROM Books WHERE Available = 'Yes';</span> &rarr; Filters only currently available books (<code>*</code> means all columns!).</li>
            <li><span class="note-formula">SELECT Name, Marks FROM Students WHERE Marks &gt;= 90 ORDER BY Marks DESC;</span> &rarr; Lists top scorers in descending order!</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Linking Two Tables (Foreign Key Concept)</span>
          <p>If <code>Students(StudentID, Name)</code> connects to <code>TestScores(ScoreID, StudentID, Marks)</code> via <code>StudentID</code>, updating a student's spelling in <code>Students</code> automatically reflects everywhere without editing 10 separate test records!</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Database Concepts Checklist</span>
          <ul>
            <li>Never pick <strong>First Name</strong> or <strong>City</strong> as a Primary Key—always pick an ID number that never repeats or becomes NULL.</li>
            <li>In tables: <strong>Row = Record</strong>; <strong>Column = Field</strong>.</li>
            <li>In SQL: <code>SELECT</code> picks columns, <code>FROM</code> picks the table, and <code>WHERE</code> filters rows!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Database Terminology & SQL Starter Card",
          description: "Quick reference for Table, Record, Field, Primary Key, Foreign Key, and SQL SELECT/WHERE.",
          htmlContent: `
            <h2>Databases &amp; SQL Quick Sheet</h2>
            <ul>
              <li><strong>Row = Record (Tuple)</strong> | <strong>Column = Field (Attribute)</strong>.</li>
              <li><strong>Primary Key:</strong> Unique, non-empty identifier per row (e.g., <code>RollNo</code>, <code>ISBN</code>).</li>
              <li><strong>SQL Pattern:</strong> <code>SELECT columns FROM table WHERE condition ORDER BY col;</code></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which column in a school Students table is the BEST choice for a Primary Key?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "First Name" },
            { id: "b", text: "Admission Number (StudentID)" },
            { id: "c", text: "Favourite Subject" },
            { id: "d", text: "City of Birth" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A Primary Key must uniquely identify every record and never be duplicated or empty; Admission Number/StudentID satisfies this, whereas names and cities repeat.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a database table, what is a horizontal row representing one complete student or book entry called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A Field" },
            { id: "b", text: "A Record (or Tuple)" },
            { id: "c", text: "A Font" },
            { id: "d", text: "A Query" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Each horizontal row is a Record (tuple) containing one entity's values across all vertical columns (fields).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In SQL, the WHERE clause is used to filter only the rows that match a specific condition.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. For example, WHERE Marks >= 80 returns only rows meeting that criterion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Raw isolated numbers without context (like '42, 91') are already considered rich Information rather than raw Data.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Isolated raw values are Data; once organized, labelled, and interpreted into meaning, they become Information.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL benefits of using a Relational Database Management System (RDBMS):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Reduces duplicate data storage across related tables" },
            { id: "b", text: "Enforces data accuracy rules and unique Primary Keys" },
            { id: "c", text: "Enables fast searching and filtering using queries like SQL" },
            { id: "d", text: "Deletes all student records automatically every midnight" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "RDBMS platforms minimize redundancy (a), enforce integrity (b), and support fast querying (c).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a relational school database, why is StudentID stored inside a Borrowings table to connect each book loan back to the Students table?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It serves as a Foreign Key linking tables without repeating student names and addresses on every loan row" },
            { id: "b", text: "It automatically deletes overdue student records" },
            { id: "c", text: "It converts table columns into HTML hyperlinks" },
            { id: "d", text: "It stops students from borrowing more than one book" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Linking tables via a Foreign Key (StudentID) eliminates data redundancy and guarantees that updating a student's details in the Students table updates all linked views cleanly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Given the table Books(BookID, Title, Author, Available), which SQL query retrieves ONLY the Title and Author of currently available books?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "SELECT * FROM Books WHERE Title = 'Yes';" },
            { id: "b", text: "SELECT Title, Author FROM Books WHERE Available = 'Yes';" },
            { id: "c", text: "SELECT Available FROM Books ORDER BY Title;" },
            { id: "d", text: "FILTER Title, Author IN Books IF Available = 'Yes';" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In SQL, SELECT specifies the desired columns (Title, Author), FROM selects the table (Books), and WHERE filters rows matching Available = 'Yes'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Assertion (A): FirstName or City should never be chosen as the Primary Key of a large school Students table. Reason (R): A Primary Key must uniquely identify each row without duplicates or blanks, whereas different students can share the same first name or city.",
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
            "Two students named 'Aarav' from 'Jaipur' would collide if FirstName or City were the Primary Key; a unique AdmissionNo or StudentID prevents collisions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In SQL, adding ORDER BY Marks DESC to a SELECT query sorts matching rows from highest marks to lowest marks.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. ORDER BY column DESC orders results in descending (highest-to-lowest) sequence, whereas ASC orders ascending.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about relational databases and SQL:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A vertical column such as Author or Marks is called a Field (Attribute)" },
            { id: "b", text: "Using SELECT * retrieves every column from the specified table" },
            { id: "c", text: "Isolated values become Information once processed and placed in meaningful context" },
            { id: "d", text: "A Primary Key column is permitted to store duplicate IDs across multiple rows" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Columns are fields (a), SELECT * picks all columns (b), and context transforms raw data into information (c). Primary Keys must always be unique and non-null (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Introduction to Artificial Intelligence: Sensors, Data & Decisions",
      description:
        "Demystifying AI — how machines perceive via sensors, learn patterns from data vs rigid rule-based coding, the Sense-Reason-Act loop, AI domains (Vision, NLP, Data), and everyday AI applications.",
      htmlContent: `
        <h2>1. Learning Objectives & What Is Artificial Intelligence?</h2>
        <p>When you unlock a phone with your face, ask a voice assistant about tomorrow's weather, or see a spam filter block junk email, you are interacting with <strong>Artificial Intelligence (AI)</strong>—computer systems engineered to perform tasks that normally require human intelligence, such as visual perception, speech understanding, pattern recognition, and decision-making.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Traditional Rule-Based Code vs. AI Learning from Data</span>
          <ul>
            <li><strong>Traditional Program:</strong> A human writes explicit rules (<span class="note-formula">Input + Exact Rules &rarr; Output</span>). Example: <code>if temp &gt; 30: fan = ON</code>.</li>
            <li><strong>AI / Machine Learning System:</strong> The computer inspects thousands of labelled examples (<span class="note-formula">Input Data + Expected Answers &rarr; Learned Patterns</span>) and discovers its own decision rules—even for messy tasks like recognizing handwritten digits or leaf diseases!</li>
          </ul>
        </div>

        <h2>2. How Intelligent Systems Work: Sense &rarr; Reason &rarr; Act</h2>
        <p>Just as humans sense through eyes/ears, think with their brain, and act with hands/voice, smart machines follow the <strong>Sense–Reason–Act cycle</strong>:</p>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Hardware / Software Used</th>
              <th>Real-World School / Home Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Sense (Input)</strong></td>
              <td>Sensors: Camera, Microphone, Ultrasonic distance sensor, Soil moisture probe, Temperature thermistor</td>
              <td>Soil probe reads moisture <span class="note-formula">18%</span>; camera captures leaf image</td>
            </tr>
            <tr>
              <td><strong>2. Reason (Process)</strong></td>
              <td>AI model / microcontroller analyses patterns against training data</td>
              <td>Recognizes dry soil or spots early tomato blight pattern</td>
            </tr>
            <tr>
              <td><strong>3. Act (Output)</strong></td>
              <td>Actuators: Water pump valve, motor, speaker, screen alert</td>
              <td>Opens drip irrigation valve for 3 minutes and alerts gardener</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Three Major Domains of AI</h2>
        <ul>
          <li><strong>Computer Vision (CV):</strong> Teaching machines to "see" and interpret images/video (e.g., sorting ripe vs unripe apples, medical X-ray screening, traffic sign detection).</li>
          <li><strong>Natural Language Processing (NLP):</strong> Understanding and generating human text/speech (e.g., translating Hindi &harr; Tamil, voice assistants, spellcheckers).</li>
          <li><strong>Statistical Data / Recommendation Systems:</strong> Finding trends in numbers (e.g., predicting monsoon crop yields, weather forecasting, recommending study videos).</li>
        </ul>

        <h2>4. Worked AI Classification &amp; Sensor Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Is It AI or Simple Automation?</span>
          <p><strong>Case A:</strong> A microwave oven beeps after counting down 60 seconds. &rarr; <strong>Simple Automation</strong> (fixed timer rule, no learning or adaptation).<br>
          <strong>Case B:</strong> A crop-health phone app scans a photo of a potato leaf and identifies early blight from 20,000 learned leaf photos. &rarr; <strong>Artificial Intelligence (Computer Vision)</strong>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Garbage In, Garbage Out (Why Training Data Quality Matters)</span>
          <p>Suppose you train an AI image classifier to recognize "Dogs" using 500 photos of Golden Retrievers only, and zero photos of Pugs or Indian Pariah dogs. When shown a Pug, it may fail completely! Diverse, accurately labelled training data is essential for smart AI.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Smart Classroom Energy Saver</span>
          <p>Combine a <strong>PIR Motion Sensor</strong> + <strong>LDR Light Sensor</strong> (Sense) with logic checking room occupancy and daylight (Reason) to dim LEDs or switch off idle fans automatically (Act)—saving school electricity cleanly!</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Important AI Truths</span>
          <ul>
            <li>AI does NOT "think with feelings or consciousness" like humans—it computes mathematical probabilities from data!</li>
            <li>Not every machine with a button is AI: automatic doors on a simple infrared switch are rule-based automation, whereas face recognition is AI.</li>
            <li>AI works best as a <strong>human assistant</strong>—doctors, farmers, and teachers still verify critical decisions.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "AI Domains, Sensors & Sense-Reason-Act Sheet",
          description: "Quick summary distinguishing automation vs AI, sensors vs actuators, and CV/NLP/Data domains.",
          htmlContent: `
            <h2>AI Foundations Quick Card</h2>
            <ul>
              <li><strong>Cycle:</strong> <strong>Sense</strong> (Camera, Mic, Moisture Sensor) &rarr; <strong>Reason</strong> (AI Pattern Model) &rarr; <strong>Act</strong> (Motor, Display, Speaker).</li>
              <li><strong>3 AI Domains:</strong> Computer Vision (images), Natural Language Processing (text/speech), Data/Predictive Models (numbers).</li>
              <li><strong>Key Rule:</strong> Good diverse training data = accurate AI; biased or tiny data = poor predictions!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which statement best explains the difference between traditional programming and Machine Learning (AI)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Traditional programs use human-written fixed rules, whereas AI learns patterns directly from training data examples" },
            { id: "b", text: "AI runs without electricity or computers" },
            { id: "c", text: "Traditional programs cannot perform arithmetic" },
            { id: "d", text: "AI only works with mechanical gears" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rule-based code follows explicit programmer-written rules; AI/ML models infer patterns from labelled examples.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which domain of Artificial Intelligence allows a smartphone camera app to identify plant leaf diseases from photographs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Computer Vision (CV)" },
            { id: "b", text: "Carpentry Joinery" },
            { id: "c", text: "Binary Division" },
            { id: "d", text: "CSS Box Model" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Computer Vision enables AI systems to analyse and classify visual patterns inside images and video.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In an intelligent irrigation system, a soil moisture probe acts as a Sensor, while the water valve acts as an Actuator.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Sensors measure environmental inputs (Sense), and actuators perform physical actions (Act).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A simple toaster that pops bread up after a fixed 2-minute countdown timer is an example of advanced Artificial Intelligence.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. A fixed countdown timer is basic mechanical/electronic automation, not AI learning from data.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL real-world applications powered by Artificial Intelligence:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Translating spoken sentences between Indian languages (NLP)" },
            { id: "b", text: "Filtering spam emails automatically by learning spam patterns" },
            { id: "c", text: "Detecting anomalies in medical scan images (Computer Vision)" },
            { id: "d", text: "A wooden ruler measuring 15 centimetres" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Language translation (a), adaptive spam filtering (b), and medical image analysis (c) are genuine AI applications.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the Sense → Reason → Act loop of a smart energy-saving classroom, which devices handle the 'Sense' stage?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ceiling fan motors and LED light dimmers" },
            { id: "b", text: "PIR motion sensors and LDR light sensors measuring occupancy and daylight" },
            { id: "c", text: "The wooden classroom door hinges" },
            { id: "d", text: "A printed timetable pinned on the wall" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sensors (PIR for human motion, LDR for ambient brightness) collect real-time environmental inputs during the Sense stage; fans and dimmers are Actuators in the Act stage.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student trains an AI image classifier to identify 'Dogs' using 500 photos of Golden Retrievers and zero photos of Pugs or Indian Pariah dogs. When tested on a Pug, the model fails. What key AI principle does this case illustrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "AI models need diverse, representative, accurately labelled training data ('Garbage In, Garbage Out') to generalize well" },
            { id: "b", text: "AI models forget everything after 100 images" },
            { id: "c", text: "Cameras cannot detect small animals" },
            { id: "d", text: "Computer Vision works only on black-and-white drawings" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Machine learning systems only recognize patterns represented in their training dataset. Biased or narrow datasets produce blind spots on unseen varieties.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which major domain of Artificial Intelligence enables a voice assistant to understand spoken Hindi sentences and reply naturally in Tamil?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Computer Vision (CV)" },
            { id: "b", text: "Natural Language Processing (NLP)" },
            { id: "c", text: "CSS Box Model" },
            { id: "d", text: "Wood Joinery" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Natural Language Processing (NLP) focuses on speech recognition, translation, grammar understanding, and generating human languages.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Modern AI systems feel genuine human emotions and possess self-awareness when they recommend study videos or classify photos.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. AI models calculate statistical probabilities and patterns learned from data; they do not possess emotions, consciousness, or human intent.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about Artificial Intelligence domains and smart systems:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Forecasting monsoon crop yields from historical rainfall tables uses Statistical Data / Predictive AI" },
            { id: "b", text: "An automatic sliding door triggered by a simple fixed infrared trip switch is rule-based automation rather than learning AI" },
            { id: "c", text: "Unlocking a tablet with facial recognition relies on Computer Vision" },
            { id: "d", text: "An AI model stays completely accurate even when trained on mislabelled data" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Yield prediction is statistical/data AI (a), simple infrared switches are non-learning automation (b), and face unlock uses Computer Vision (c). Mislabelled training data degrades accuracy (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
