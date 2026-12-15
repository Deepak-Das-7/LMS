import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS8_COMPUTER_VOCATIONAL: SeedSubjectSpec = {
  name: "Computer Science & Vocational Skills",
  description:
    "NCF-SE Kaushal Bodh & Middle Stage Capstone Computer Science (Class 8) — Digital Product Design & Financial Recordkeeping, Renewable Solar Prototyping, Python Loops & Functions, HTML Forms/Tables & Multi-Page Web Design, Networking (LAN/WAN/IP/DNS), Spreadsheet Conditional Analysis, Machine Learning & AI Ethics, and Cyber Security & IT Act Awareness.",
  books: [
    {
      title: "Class 8 Kaushal Bodh & Computer Science — Capstone Engineering, Python & Cyber Guide",
      author: "EduPulse STEM & Vocational Faculty",
      publisher: "EduPulse NCF-SE Study Series",
      language: "English",
      description:
        "Downloadable PDF companion covering Class 8 Kaushal Bodh vocational enterprise & solar prototyping projects alongside Python loops/functions, HTML tables & forms, Computer Networks, Conditional Data Analysis, ML Ethics, and Cyber Law.",
      fileName: "class8-computer-vocational-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Kaushal Bodh Enterprise, Solar Energy & Python Mastery (Ch. 1 - 4)",
          lines: [
            "1. Digital Product Design & Financial Recordkeeping: Design Thinking (Empathise-Define-Ideate-Prototype-Test), unit cost vs selling price, break-even math & digital ledger sheets.",
            "2. Renewable Energy & Solar Model Prototyping: Photovoltaic (PV) effect, series vs parallel solar cell voltage/current, optimal tilt angle, charge controllers & solar efficiency math.",
            "3. Python Loops (for, while), Ranges & Patterns: range(start, stop, step), accumulators, nested loops for star/number patterns, break vs continue.",
            "4. Python Functions & Modular Design: def, parameters vs arguments, return vs print, variable scope (local vs global) & reusable helper modules.",
          ],
        },
        {
          heading: "Part II: Full Web Apps, Networks, Data Science, AI Ethics & Cyber Law (Ch. 5 - 9)",
          lines: [
            "5. Multi-Page Websites (Tables, Forms & CSS): <table>/<thead>/<tbody>/<tr>/<th>/<td>, <form>/<label>/<input>/<select>/<button>, Flexbox/layout & shared navigation.",
            "6. Computer Networks (LAN, WAN, IP & DNS): LAN/MAN/WAN, switches vs routers, packets, IPv4/IPv6 addressing, DNS domain resolution & HTTP vs HTTPS.",
            "7. Data Visualisation & Conditional Analysis: =IF(), =SUMIF(), =COUNTIF(), conditional formatting, clean chart design & avoiding misleading axes.",
            "8. Machine Learning & AI Ethics: Supervised/Unsupervised/Reinforcement learning, train-test split, algorithmic bias, deepfakes & data privacy consent.",
            "9. Cyber Crimes, Passwords & IT Act Awareness: Phishing, OTP/UPI fraud, malware/ransomware, strong passphrases + 2FA, India's IT Act 2000 & 1930 Cyber Helpline.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 8 CS & Kaushal Bodh — Term I (Enterprise, Solar Prototyping & Python) Exam",
      description:
        "Term I assessment covering Digital Product Design & Bookkeeping, Solar Prototyping, Python Loops & Patterns, and Python Functions (Ch. 1–4).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Digital Product Design & Financial Recordkeeping (Kaushal Bodh)",
        "Renewable Energy & Solar Model Prototyping (Kaushal Bodh)",
        "Python Loops (for, while), Ranges & Pattern Programs",
        "Python Functions & Modular Problem Solving",
      ],
    },
    {
      title: "Class 8 CS & Kaushal Bodh — Term II (Web Forms, Networks, Data, AI Ethics & Cyber Law) Exam",
      description:
        "Term II assessment covering Multi-Page HTML/CSS Forms & Tables, Computer Networks, Spreadsheet Conditional Analysis, ML Ethics, and Cyber Security (Ch. 5–9).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Building Multi-Page Websites with HTML Tables, Forms & CSS",
        "Computer Networks: LAN, WAN, Routers, IP & DNS",
        "Data Visualisation & Spreadsheet Conditional Analysis",
        "Understanding Machine Learning & AI Ethics (Bias & Privacy)",
        "Cyber Crimes, Phishing, Passwords & IT Act Awareness",
      ],
    },
  ],
  chapters: [
    {
      title: "Digital Product Design & Financial Recordkeeping (Kaushal Bodh)",
      description:
        "NCF-SE Kaushal Bodh Project — Applying Design Thinking to build useful products/digital services, creating posters/catalogues, tracking costs, profit/loss, break-even quantity, and digital ledger bookkeeping.",
      htmlContent: `
        <h2>1. Learning Objectives & From Idea to Sustainable Micro-Enterprise</h2>
        <p>Great makers do not just build crafts—they understand who needs the product, how to price it fairly, and how to keep transparent accounts! In this <strong>Kaushal Bodh</strong> capstone project, student teams combine <strong>Design Thinking</strong>, simple digital marketing (flyers/QR catalogues), and accurate <strong>financial recordkeeping</strong> for a school fair or community micro-enterprise (such as selling handmade seed-paper bookmarks, bamboo pen stands, or organic spice packets).</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Five Stages of Human-Centred Design Thinking</span>
          <ol>
            <li><strong>Empathise:</strong> Interview classmates, teachers, or parents to uncover real frustrations (e.g., tangled earphone cables or leaking lunchboxes).</li>
            <li><strong>Define:</strong> Frame a clear problem statement (<em>"Students need an affordable, eco-friendly cable &amp; stationery organizer."</em>).</li>
            <li><strong>Ideate:</strong> Brainstorm multiple sketches—quantity first, polish later!</li>
            <li><strong>Prototype:</strong> Build a quick, low-cost sample using cardboard, bamboo, or digital wireframes.</li>
            <li><strong>Test &amp; Iterate:</strong> Let real users try it, note flaws, and refine before batch production.</li>
          </ol>
        </div>

        <h2>2. Essential Financial Recordkeeping Formulas</h2>
        <table>
          <thead>
            <tr>
              <th>Financial Term</th>
              <th>Formula / Meaning</th>
              <th>School Craft Stall Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Fixed Cost (FC)</strong></td>
              <td>One-time setup costs regardless of units sold</td>
              <td>Stall banner, glue gun, scissors = <span class="note-formula">&#8377;300</span></td>
            </tr>
            <tr>
              <td><strong>Variable Cost (VC) per Unit</strong></td>
              <td>Raw materials consumed per single item</td>
              <td>Paper, twine &amp; seeds per bookmark = <span class="note-formula">&#8377;15</span></td>
            </tr>
            <tr>
              <td><strong>Selling Price (SP)</strong></td>
              <td>Price charged to customer per item</td>
              <td><span class="note-formula">&#8377;35</span> per bookmark</td>
            </tr>
            <tr>
              <td><strong>Contribution Margin / Unit</strong></td>
              <td><span class="note-formula">SP - VC</span></td>
              <td><span class="note-formula">35 - 15 = &#8377;20</span> earned toward fixed costs</td>
            </tr>
            <tr>
              <td><strong>Break-Even Point (Units)</strong></td>
              <td><span class="note-formula">Fixed Cost / (SP - VC)</span></td>
              <td><span class="note-formula">300 / 20 = 15 bookmarks</span> (zero loss, zero profit!)</td>
            </tr>
            <tr>
              <td><strong>Net Profit / Loss</strong></td>
              <td><span class="note-formula">Total Revenue - Total Cost</span></td>
              <td>Positive = Profit; Negative = Loss</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Digital Ledger &amp; Inventory Tracking</h2>
        <p>Every transaction must be logged on the spot—never from memory at the end of the day! A clean <strong>Cashbook / Digital Ledger</strong> tracks: <code>Date | Item Description | Qty | Cash In (Credit) | Cash Out (Debit) | Running Balance</code>, plus GST/bill receipts for transparency.</p>

        <h2>4. Worked Enterprise Math Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Finding Break-Even &amp; Profit for 40 Bookmarks</span>
          <p><strong>Given:</strong> Fixed setup cost = <span class="note-formula">&#8377;300</span>; material cost per bookmark = <span class="note-formula">&#8377;15</span>; selling price = <span class="note-formula">&#8377;35</span>. Your team sells <strong>40 bookmarks</strong> at the Annual Fair.</p>
          <p><strong>Solution:</strong><br>
          Total Revenue = <span class="note-formula">40 &times; 35 = &#8377;1,400</span>.<br>
          Total Cost = <span class="note-formula">Fixed Cost + Variable Cost = 300 + (40 &times; 15) = 300 + 600 = &#8377;900</span>.<br>
          Net Profit = <span class="note-formula">1400 - 900 = &#8377;500</span>! Note that after selling the 15th bookmark (break-even), every extra bookmark added &#8377;20 pure profit.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Designing a Clean Digital Flyer (4-Point Visual Rule)</span>
          <p>When creating a digital poster in Canva/LibreOffice Impress: (1) Big clear headline; (2) High-contrast text on clean background; (3) Exact price + product benefit; (4) Scannable QR code or stall number—never cram 8 tiny fonts onto one page!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Why Revenue &ne; Profit</span>
          <p>A student proudly reports "We collected ₹2,000 in cash today!" Does that mean ₹2,000 profit? <strong>No!</strong> ₹2,000 is <strong>Gross Revenue</strong>. If raw materials, packaging, and stall fees cost ₹1,650, the real <strong>Net Profit</strong> is only <span class="note-formula">&#8377;350</span>.</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Enterprise Checklist</span>
          <ul>
            <li>Never forget hidden variable costs (packaging bags, tape, electricity, transport) when pricing products!</li>
            <li>Always record every cash inflow and outflow in a ledger immediately so accounts balance at day's end.</li>
            <li>Break-even units formula: <span class="note-formula">Fixed Cost / (Selling Price - Variable Cost per Unit)</span>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Design Thinking & Break-Even Ledger Sheet",
          description: "Quick formula sheet for Fixed/Variable cost, Break-Even Point, Gross Revenue vs Net Profit, and ledger columns.",
          htmlContent: `
            <h2>Enterprise &amp; Bookkeeping Card</h2>
            <ul>
              <li><strong>Design Thinking:</strong> Empathise &rarr; Define &rarr; Ideate &rarr; Prototype &rarr; Test.</li>
              <li><strong>Break-Even Units:</strong> <span class="note-formula">FC / (SP - VC)</span>.</li>
              <li><strong>Net Profit:</strong> <span class="note-formula">(Qty &times; SP) - [FC + (Qty &times; VC)]</span>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "A student craft team has Fixed Costs of ₹400, Variable Cost of ₹20 per item, and sells each item for ₹40. How many items must they sell to break even?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10 items" },
            { id: "b", text: "20 items" },
            { id: "c", text: "30 items" },
            { id: "d", text: "40 items" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Contribution per unit = 40 - 20 = ₹20. Break-even units = Fixed Cost / Contribution = 400 / 20 = 20 items.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Design Thinking, which stage comes FIRST so designers truly understand users' real needs before sketching solutions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Empathise" },
            { id: "b", text: "Mass Produce" },
            { id: "c", text: "Test" },
            { id: "d", text: "Delete" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Design Thinking begins with Empathise—observing and interviewing users before defining the problem and ideating.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Total cash collected from customers (Revenue) is always equal to Net Profit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Net Profit equals Total Revenue minus all Fixed and Variable Costs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Building a quick low-cost prototype helps uncover design flaws early before spending money on full production.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Rapid prototyping enables affordable testing and iteration.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL essential entries in a reliable financial recordkeeping ledger:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Date and clear description of each purchase or sale" },
            { id: "b", text: "Cash In (Income/Receipts) and Cash Out (Expenses)" },
            { id: "c", text: "Updated running balance matching physical cash/bank records" },
            { id: "d", text: "Guessing totals once a year without keeping receipts" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Dates/descriptions (a), income/expense columns (b), and reconciled running balances (c) ensure transparent bookkeeping.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Design Thinking, which stage focuses on framing a clear problem statement from user interviews before brainstorming solutions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Test" },
            { id: "b", text: "Define" },
            { id: "c", text: "Packaging" },
            { id: "d", text: "Accounting" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "After Empathise (interviewing users), the Define stage synthesizes insights into a clear, actionable problem statement before Ideate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A school craft team has Fixed Costs of ₹300 and Variable Cost of ₹18 per eco-pen stand. If they sell 50 pen stands at ₹30 each, what is their Net Profit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹600" },
            { id: "b", text: "₹1,200" },
            { id: "c", text: "₹300" },
            { id: "d", text: "₹1,500" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Total Revenue = 50 × ₹30 = ₹1,500. Total Cost = Fixed Cost (₹300) + Variable Cost (50 × ₹18 = ₹900) = ₹1,200. Net Profit = ₹1,500 − ₹1,200 = ₹300.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Forgetting hidden variable costs like packaging bags and tape while pricing handmade goods can turn an expected profit into a loss. Reason (R): Contribution margin per unit depends on subtracting all Variable Costs per unit from the Selling Price.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is not the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because contribution margin equals SP − VC, omitting per-unit packaging or tape underestimates VC, overstates profit per unit, and lowers the true break-even cushion.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "According to the 4-point visual rule for digital flyers, squeezing eight different fonts and long paragraphs onto one poster makes customers read more carefully.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Effective digital posters use a clear headline, high-contrast text on a clean layout, exact price/benefit, and a scannable QR code or stall number without font clutter.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student stall has Fixed Costs = ₹500, Variable Cost = ₹25 per item, and Selling Price = ₹50 per item. Select ALL mathematically correct statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Contribution margin per unit is ₹25" },
            { id: "b", text: "Selling 20 items achieves exact break-even (₹0 profit, ₹0 loss)" },
            { id: "c", text: "Selling 12 items yields a net profit of ₹100" },
            { id: "d", text: "Selling 30 items yields a net profit of ₹250" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Contribution = 50 − 25 = ₹25 (a). Break-even = 500 / 25 = 20 units (b). At 30 units, Revenue = ₹1,500 and Cost = 500 + 750 = ₹1,250, giving ₹250 profit (d). At 12 units, Revenue = ₹600 vs Cost = ₹800, which is a ₹200 loss (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Renewable Energy & Solar Model Prototyping (Kaushal Bodh)",
      description:
        "NCF-SE Kaushal Bodh Project — Photovoltaic solar energy, wiring mini solar panels in series vs parallel, calculating Electrical Power (P = V × I), optimal tilt angles in India, and building a solar fan/lamp prototype.",
      htmlContent: `
        <h2>1. Learning Objectives & Why Clean Solar Power?</h2>
        <p>Fossil fuels (coal, petrol, diesel) release greenhouse gases that drive climate change and will eventually deplete. India enjoys over <strong>300 sunny days</strong> a year across most states—making solar energy our most abundant clean power source! Under <strong>Kaushal Bodh</strong>, students prototype small <strong>Photovoltaic (PV)</strong> solar devices—such as a solar desk fan, solar garden lantern, or solar water-pump model.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">How a Photovoltaic (PV) Solar Cell Works</span>
          <p>Solar panels are made from semiconductor wafers (usually <strong>silicon</strong>). When sunlight photons strike the silicon junction, they knock electrons loose—creating Direct Current (<strong>DC</strong>) electricity with zero moving parts, zero smoke, and zero noise! Notice: solar panels produce DC, whereas wall sockets use AC (converted via an <strong>inverter</strong> in rooftop home systems).</p>
        </div>

        <h2>2. Electrical Power &amp; Wiring Mini Solar Panels</h2>
        <p>Every electrical device obeys the core power law:</p>
        <p><span class="note-formula">Electrical Power (Watts, W) = Voltage (Volts, V) &times; Current (Amperes, A)</span></p>
        <table>
          <thead>
            <tr>
              <th>Connection Type</th>
              <th>How Two Identical Solar Panels (6 V, 0.5 A each) Wire</th>
              <th>Combined Voltage (V)</th>
              <th>Combined Current (A)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Series Connection</strong><br>(<code>+</code> of Panel 1 to <code>-</code> of Panel 2)</td>
              <td>Chained end-to-end</td>
              <td><strong>Adds up:</strong> <span class="note-formula">6 + 6 = 12 V</span></td>
              <td>Stays same: <span class="note-formula">0.5 A</span></td>
            </tr>
            <tr>
              <td><strong>Parallel Connection</strong><br>(<code>+</code> to <code>+</code>, and <code>-</code> to <code>-</code>)</td>
              <td>Joined side-by-side</td>
              <td>Stays same: <span class="note-formula">6 V</span></td>
              <td><strong>Adds up:</strong> <span class="note-formula">0.5 + 0.5 = 1.0 A</span></td>
            </tr>
          </tbody>
        </table>
        <p>Notice that in <strong>both</strong> cases, total power is identical: <span class="note-formula">12 V &times; 0.5 A = 6 W</span> and <span class="note-formula">6 V &times; 1.0 A = 6 W</span>—we choose series or parallel to match the voltage/current rating of our motor or battery!</p>

        <h2>3. Maximizing Solar Output: Orientation &amp; Tilt Angle</h2>
        <ul>
          <li><strong>Direction in India (Northern Hemisphere):</strong> Always face fixed solar panels due <strong>South</strong> so they capture maximum sunlight across the Sun's southern arc from morning to evening!</li>
          <li><strong>Tilt Angle Rule of Thumb:</strong> Tilt the panel approximately equal to your city's <strong>latitude</strong> (e.g., ~28&deg; in Delhi, ~13&deg; in Bengaluru/Chennai) so noon rays strike nearly perpendicular (<span class="note-formula">90&deg;</span>).</li>
          <li><strong>Prevent Partial Shading:</strong> Even shading 10% of one solar cell in a series string can slash the entire panel's output by 50–80%!</li>
        </ul>

        <h2>4. Worked Prototyping &amp; Power Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Selecting Wiring for a 12 V DC Solar Fan</span>
          <p><strong>Challenge:</strong> You have two <strong>6 V, 0.4 A</strong> mini solar panels and a <strong>12 V DC cooling fan</strong> requiring 0.35 A. Should you connect the panels in Series or Parallel?</p>
          <p><strong>Solution:</strong> Connect them in <strong>Series</strong> (<code>+</code> of A to <code>-</code> of B)! That supplies <span class="note-formula">6 + 6 = 12 V</span> at <span class="note-formula">0.4 A</span>, matching the 12 V fan cleanly. Parallel would give only 6 V—too weak to spin a 12 V motor properly.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Solar Energy Harvest Over 5 Sunny Hours</span>
          <p><strong>Problem:</strong> A rooftop panel delivers <span class="note-formula">250 W</span> steady output for <span class="note-formula">5 hours</span>. How many kilowatt-hours (kWh, electricity "units") does it generate?</p>
          <p><strong>Solution:</strong> Energy = <span class="note-formula">Power (kW) &times; Time (h) = 0.25 kW &times; 5 h = 1.25 kWh</span> (1.25 units)—enough to run a 25 W ceiling LED fan for <strong>50 hours</strong>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Why Add a Blocking Diode &amp; Charge Controller in Solar Lamps?</span>
          <p>When charging a rechargeable battery during the day, what happens after sunset? Without a one-way <strong>diode</strong> or charge controller, current can leak <em>backward</em> from the battery into the dark solar panel, draining your lantern overnight!</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Solar Lab Tips</span>
          <ul>
            <li>Never place a solar panel indoors under cool LED bulbs expecting outdoor output—room lighting has less than 1% of direct sunlight irradiance!</li>
            <li>Keep glass surfaces wiped clean of dust; dust drops efficiency by 15–25%.</li>
            <li>In India, point panels <strong>South</strong>; use <strong>Series</strong> to boost Voltage, <strong>Parallel</strong> to boost Current.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Solar Prototyping Formulas & Wiring Sheet",
          description: "Quick reference for P=VI, Series vs Parallel PV wiring, kWh energy calculation, and South-facing tilt rules.",
          htmlContent: `
            <h2>Solar Engineering Quick Card</h2>
            <ul>
              <li><strong>Power Formula:</strong> <span class="note-formula">P (W) = V &times; I</span> | <strong>Energy:</strong> <span class="note-formula">E (kWh) = (W / 1000) &times; Hours</span>.</li>
              <li><strong>Series Wiring:</strong> Voltages ADD, Current unchanged.</li>
              <li><strong>Parallel Wiring:</strong> Currents ADD, Voltage unchanged.</li>
              <li><strong>India Direction:</strong> Face South, tilted near local latitude; keep unshaded &amp; dust-free!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "If you wire two identical 6 V, 0.5 A solar panels in SERIES, what is the combined output voltage and current?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "12 V and 0.5 A" },
            { id: "b", text: "6 V and 1.0 A" },
            { id: "c", text: "12 V and 1.0 A" },
            { id: "d", text: "3 V and 0.25 A" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In a series connection, voltages add (6 V + 6 V = 12 V) while current capacity remains 0.5 A.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In India (Northern Hemisphere), which compass direction should fixed rooftop solar panels face to capture maximum year-round sunlight?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "North" },
            { id: "b", text: "South" },
            { id: "c", text: "Straight downward" },
            { id: "d", text: "West only" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because India lies north of the Equator, the Sun arcs across the southern sky—so South-facing panels collect maximum irradiance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Solar photovoltaic panels generate Direct Current (DC) electricity, which rooftop systems convert to Alternating Current (AC) using an inverter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. PV cells output DC; inverters convert DC to 230 V AC for household appliances.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Shading just a small corner of a solar panel has zero effect on its electrical power output.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Because cells inside a module are wired in series, shading even a small patch sharply reduces current across the whole string.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about renewable solar energy and prototyping:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Electrical Power (Watts) equals Voltage (V) multiplied by Current (A)" },
            { id: "b", text: "Parallel wiring keeps voltage constant while adding current from identical panels" },
            { id: "c", text: "Solar PV cells operate without burning fossil fuels or emitting CO2 during generation" },
            { id: "d", text: "Indoor ceiling bulbs produce stronger electricity from solar panels than midday sunlight" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "P = V × I (a), parallel current summation (b), and zero operational emissions (c) are true.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is a blocking diode or charge controller placed between a solar panel and a rechargeable battery in a solar lamp prototype?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To increase the silicon cell surface area at night" },
            { id: "b", text: "To convert solar electricity into thermal heat" },
            { id: "c", text: "To stop current from leaking backward from the battery into the dark solar panel after sunset" },
            { id: "d", text: "To turn Direct Current into mechanical friction" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Without a one-way blocking diode or charge controller, a charged battery can discharge backward through the dark solar panel overnight.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A rooftop solar panel delivers a steady electrical power of 400 W for 5 sunny hours. How many kilowatt-hours (kWh, electricity units) does it generate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0.8 kWh" },
            { id: "b", text: "2.0 kWh" },
            { id: "c", text: "20 kWh" },
            { id: "d", text: "80 kWh" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Power in kW = 400 W / 1000 = 0.4 kW. Energy = 0.4 kW × 5 h = 2.0 kWh (2 electricity units).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "You have two identical 6 V, 0.5 A solar panels and need to run a 6 V DC water pump rated at 0.9 A. How should you wire the panels?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "In series, to obtain 12 V and 0.5 A" },
            { id: "b", text: "Using only one panel at a 90° North angle" },
            { id: "c", text: "In series, because current doubles in series circuits" },
            { id: "d", text: "In parallel (+ to + and − to −), keeping 6 V while combining current to 1.0 A" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Parallel wiring keeps the voltage matched at 6 V while summing the two 0.5 A currents to 1.0 A, safely supplying the 0.9 A pump.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In India, tilting a fixed rooftop solar panel at an angle roughly equal to the local city's latitude helps capture nearly perpendicular midday sunlight.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Tilting panels near the local latitude (for example ~28° in Delhi or ~13° in Bengaluru) optimizes year-round solar irradiance.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate engineering principles for solar PV prototyping:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Two 6 V, 0.5 A panels deliver 6 W total theoretical power in both series and parallel wiring" },
            { id: "b", text: "Dust buildup on glass covers can cut panel efficiency by 15–25%" },
            { id: "c", text: "Shading 10% of one cell in a series string barely affects output because other cells compensate" },
            { id: "d", text: "Silicon photovoltaic cells convert sunlight photons into DC electricity with no moving parts" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Series (12 V × 0.5 A = 6 W) and parallel (6 V × 1.0 A = 6 W) yield equal theoretical power (a), dust reduces output (b), and silicon PV cells produce DC silently (d). Partial shading of a series cell can slash output by 50–80%, so (c) is false.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Python Loops (for, while), Ranges & Pattern Programs",
      description:
        "Automating repetition in Python — for loops with range(start, stop, step), while loops & termination conditions, accumulator sums, break vs continue, and nested loops for geometric patterns.",
      htmlContent: `
        <h2>1. Learning Objectives & Why Repetition Matters</h2>
        <p>Imagine printing multiplication tables up to 20 or averaging marks for 500 students by copy-pasting 500 lines of code—exhausting and error-prone! <strong>Loops</strong> let computers repeat an indented block of code dozens or millions of times cleanly. Python provides two core loop constructs: <strong><code>for</code> loops</strong> (definite iteration) and <strong><code>while</code> loops</strong> (condition-controlled iteration).</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Mastering <code>range(start, stop, step)</code></span>
          <p>In Python, <code>range()</code> includes <code>start</code> and <strong>stops BEFORE <code>stop</code></strong> (exclusive upper bound!):</p>
          <ul>
            <li><code>range(5)</code> &rarr; <code>0, 1, 2, 3, 4</code> (5 numbers starting at 0!)</li>
            <li><code>range(1, 6)</code> &rarr; <code>1, 2, 3, 4, 5</code></li>
            <li><code>range(2, 11, 2)</code> &rarr; <code>2, 4, 6, 8, 10</code> (step = +2)</li>
            <li><code>range(5, 0, -1)</code> &rarr; <code>5, 4, 3, 2, 1</code> (countdown!)</li>
          </ul>
        </div>

        <h2>2. Comparing <code>for</code> vs. <code>while</code> &amp; Control Keywords</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th><code>for</code> Loop</th>
              <th><code>while</code> Loop</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Best Used When</strong></td>
              <td>You know the exact sequence or number of repetitions beforehand</td>
              <td>Repetition continues until a condition turns False (e.g., user types <code>"quit"</code>)</td>
            </tr>
            <tr>
              <td><strong>Syntax</strong></td>
              <td><code>for i in range(1, 6):<br>&nbsp;&nbsp;print(i)</code></td>
              <td><code>n = 1<br>while n &lt;= 5:<br>&nbsp;&nbsp;print(n)<br>&nbsp;&nbsp;n += 1</code></td>
            </tr>
            <tr>
              <td><strong><code>break</code> vs <code>continue</code></strong></td>
              <td colspan="2"><code>break</code> exits the loop completely immediately; <code>continue</code> skips the rest of the current pass and jumps to the next iteration.</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Python Loop &amp; Pattern Programs</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Accumulator Sum of 1 to N</span>
          <p><code>n = 5</code><br>
          <code>total = 0</code><br>
          <code>for i in range(1, n + 1):</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;total += i</code><br>
          <code>print("Sum =", total)</code> &rarr; Output: <strong><code>Sum = 15</code></strong> (<span class="note-formula">1+2+3+4+5</span>). Remember to initialize <code>total = 0</code> <em>before</em> the loop starts!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Nested Loops for a Right-Triangle Star Pattern</span>
          <p>An outer loop controls <strong>rows</strong>, and an inner loop controls <strong>columns/stars</strong>:</p>
          <p><code>for row in range(1, 5):</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;for col in range(row):</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("*", end=" ")</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;print()  # Moves to next line after finishing each row</code></p>
          <p>Output:<br>
          <code>*</code><br>
          <code>* *</code><br>
          <code>* * *</code><br>
          <code>* * * *</code></p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Password Retry with <code>while</code> &amp; <code>break</code></span>
          <p><code>attempts = 0</code><br>
          <code>while attempts &lt; 3:</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;pin = input("PIN: ")</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;if pin == "4321":</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Unlocked!")</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;break</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;attempts += 1</code></p>
        </div>

        <h2>4. Common Mistakes &amp; Infinite Loop Prevention</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for These Loop Bugs</span>
          <ul>
            <li><strong>Off-by-One Error:</strong> Writing <code>range(1, 10)</code> stops at <strong>9</strong>, NOT 10! Always write <code>range(1, 11)</code> to include 10.</li>
            <li><strong>Infinite <code>while</code> Loop:</strong> Forgetting <code>n += 1</code> inside <code>while n &lt;= 5:</code> keeps <code>n = 1</code> forever! (Press <code>Ctrl+C</code> to stop a runaway loop.)</li>
            <li><strong>Resetting <code>total = 0</code> Inside the Loop:</strong> Always initialize accumulator variables <em>above</em> the loop, never inside it!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Python Loops & range() Quick Sheet",
          description: "Cheat sheet for range(start, stop, step), for vs while, break vs continue, and nested pattern templates.",
          htmlContent: `
            <h2>Python Loops Quick Reference</h2>
            <ul>
              <li><strong><code>range(a, b, s)</code>:</strong> Starts at <code>a</code>, stops <em>strictly before</em> <code>b</code>, steps by <code>s</code>.</li>
              <li><strong><code>break</code>:</strong> Stops and exits the loop immediately.</li>
              <li><strong><code>continue</code>:</strong> Skips remaining statements in current pass and starts next pass.</li>
              <li><strong>Nested Loop Print:</strong> Use <code>print("*", end="")</code> in inner loop + empty <code>print()</code> at end of outer loop!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which exact sequence of numbers does Python's range(2, 10, 3) generate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2, 5, 8" },
            { id: "b", text: "2, 5, 8, 10" },
            { id: "c", text: "3, 6, 9" },
            { id: "d", text: "2, 4, 6, 8, 10" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Starting at 2 and stepping by +3 gives 2, 5, 8; the next value (11) exceeds the exclusive stop value 10.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What happens when Python executes a 'continue' statement inside a loop?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It terminates the entire program immediately" },
            { id: "b", text: "It skips the rest of the current iteration and jumps straight to the next loop pass" },
            { id: "c", text: "It exits the loop permanently like break" },
            { id: "d", text: "It resets all variables to zero" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "continue skips only the remaining lines in the current iteration, whereas break exits the loop completely.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Python, for i in range(1, 5): executes for values 1, 2, 3, and 4 (stopping before 5).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. The stop argument in range(start, stop) is always exclusive.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a while loop's condition never becomes False and there is no break statement, the program enters an infinite loop.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Always ensure the loop variable updates toward termination.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Python loops:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "range(5, 0, -1) counts down: 5, 4, 3, 2, 1" },
            { id: "b", text: "Accumulator variables like total = 0 must be initialized before the loop starts" },
            { id: "c", text: "Nested loops are useful for printing 2D rows and columns of star patterns" },
            { id: "d", text: "for loops cannot work with range() at all" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Negative steps (a), pre-loop initialization (b), and nested loops for 2D patterns (c) are core Python loop techniques.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Python keyword immediately terminates and exits a loop when a target condition (such as entering the right PIN) is met?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "continue" },
            { id: "b", text: "range" },
            { id: "c", text: "break" },
            { id: "d", text: "pass" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "break exits the enclosing loop immediately, whereas continue only skips to the next iteration.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What exact output is printed by the following Python snippet?\ntotal = 0\nfor k in range(1, 6, 2):\n    total += k\nprint(total)",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "6" },
            { id: "b", text: "9" },
            { id: "c", text: "15" },
            { id: "d", text: "12" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "range(1, 6, 2) generates 1, 3, and 5 (stopping before 6). Adding them gives 1 + 3 + 5 = 9.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student tries to print a 4-row star triangle using nested loops, but every single '*' appears on its own separate line instead of side-by-side per row. Which fix resolves this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Replace for loops with import math" },
            { id: "b", text: "Remove the inner loop entirely" },
            { id: "c", text: "Set total = 0 inside the inner loop" },
            { id: "d", text: "Use print('*', end=' ') inside the inner loop and add an empty print() at the end of the outer loop" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "By default print() ends with a newline. Passing end=' ' keeps stars on the same line within a row, and an outer print() starts the next row.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Placing total = 0 inside the body of a for loop still accumulates the correct total across all iterations.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Resetting total = 0 inside the loop wipes out previous iterations on every pass; accumulators must be initialized before the loop.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following Python range() calls include the integer 10 in their generated sequence?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "range(1, 10)" },
            { id: "b", text: "range(2, 11, 2)" },
            { id: "c", text: "range(10, 0, -3)" },
            { id: "d", text: "range(0, 12, 5)" },
          ],
          correctAnswers: ["b", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "range(2, 11, 2) gives 2, 4, 6, 8, 10 (b); range(10, 0, -3) starts at 10 (c); range(0, 12, 5) gives 0, 5, 10 (d). range(1, 10) stops at 9 because stop is exclusive (a is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Python Functions & Modular Problem Solving",
      description:
        "Writing clean reusable Python code — defining functions with def, parameters vs arguments, return vs print, default parameters, local vs global scope, and modular decomposition.",
      htmlContent: `
        <h2>1. Learning Objectives & Why Modular Code?</h2>
        <p>As programs grow from 10 lines to 500 lines, dumping everything into one giant script becomes unreadable and hard to debug. Software engineers follow the <strong>DRY Principle ("Don't Repeat Yourself")</strong> by packaging reusable tasks—like computing GST, checking prime numbers, or formatting marksheets—into named building blocks called <strong>Functions</strong>.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Anatomy of a Python Function (<code>def</code>)</span>
          <p><code>def rectangle_area(length, width):</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;area = length * width</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;return area</code></p>
          <ul>
            <li><strong><code>def</code> keyword:</strong> Defines a new function (Python remembers it, but does NOT run it until called!).</li>
            <li><strong>Parameters:</strong> Placeholder variable names inside <code>(length, width)</code> in the definition.</li>
            <li><strong>Arguments:</strong> Actual values passed when calling it, e.g., <code>ans = rectangle_area(8, 5)</code>.</li>
            <li><strong><code>return</code>:</strong> Sends the calculated result back to the caller and immediately exits the function!</li>
          </ul>
        </div>

        <h2>2. <code>return</code> vs. <code>print()</code> &amp; Variable Scope</h2>
        <table>
          <thead>
            <tr>
              <th>Concept</th>
              <th>What Happens</th>
              <th>Example &amp; Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong><code>return value</code></strong></td>
              <td>Hands data back to your code so you can store or reuse it in later math</td>
              <td><code>tax = calc_gst(500)</code> &rarr; <code>total = 500 + tax</code> works!</td>
            </tr>
            <tr>
              <td><strong><code>print(value)</code> inside function</strong></td>
              <td>Only displays text on screen; function implicitly returns <code>None</code>!</td>
              <td>Trying <code>500 + print_gst(500)</code> crashes with <code>TypeError: int + NoneType</code>!</td>
            </tr>
            <tr>
              <td><strong>Local Variable</strong></td>
              <td>Created inside a function; invisible outside it</td>
              <td><code>temp = 10</code> inside <code>foo()</code> cannot be accessed outside <code>foo()</code></td>
            </tr>
            <tr>
              <td><strong>Default Parameter</strong></td>
              <td>Fallback value used if caller omits that argument</td>
              <td><code>def greet(name, msg="Welcome"):</code></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Worked Python Function Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Built-in Functions vs. User-Defined Functions</span>
          <p>Python already includes handy <strong>built-in functions</strong> like <code>len("India") &rarr; 5</code>, <code>max(4, 9, 2) &rarr; 9</code>, <code>round(3.14159, 2) &rarr; 3.14</code>, and <code>abs(-12) &rarr; 12</code>. Using <code>def</code> lets you invent your own domain functions—and import Python's standard modules like <code>import math</code> (<code>math.sqrt(49) &rarr; 7.0</code>)!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Prime Number Checker Function</span>
          <p><code>def is_prime(n):</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;if n &lt; 2: return False</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;for d in range(2, int(n ** 0.5) + 1):</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;if n % d == 0:</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return False</code><br>
          <code>&nbsp;&nbsp;&nbsp;&nbsp;return True</code></p>
          <p>Now finding every prime between 1 and 50 takes just 3 lines using <code>if is_prime(num): print(num)</code>—clean modular decomposition!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Tracing Local Scope Safely</span>
          <p>Suppose <code>x = 50</code> (global). Inside <code>def test(): x = 10; print(x)</code>. Calling <code>test()</code> prints <code>10</code>, and then <code>print(x)</code> outside still prints <strong><code>50</code></strong>! Functions keep their own local workspace safe from accidentally overwriting main program variables.</p>
        </div>

        <h2>4. Common Mistakes &amp; Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Function Debugging Checklist</span>
          <ul>
            <li><strong>Defining Without Calling:</strong> Writing <code>def show(): ...</code> does nothing until you call <code>show()</code>!</li>
            <li><strong>Forgetting Parentheses:</strong> Writing <code>show</code> instead of <code>show()</code> refers to the function object without running it.</li>
            <li><strong>Code After <code>return</code> Never Runs:</strong> Any statement placed after <code>return</code> inside the same branch is unreachable dead code.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Python Functions, Scope & Modules Cheat Sheet",
          description: "Quick summary of def, return vs print, default parameters, and math/random standard modules.",
          htmlContent: `
            <h2>Python Functions Quick Card</h2>
            <ul>
              <li><strong>Template:</strong> <code>def name(param1, param2=default): ... return result</code></li>
              <li><strong>DRY Rule:</strong> Package repeated calculations into functions once and reuse anywhere.</li>
              <li><strong>Standard Modules:</strong> <code>import math</code> (<code>math.sqrt</code>, <code>math.pi</code>) &amp; <code>import random</code> (<code>random.randint(1, 6)</code>).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which keyword is used in Python to define a new user-defined function?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "func" },
            { id: "b", text: "def" },
            { id: "c", text: "function" },
            { id: "d", text: "define" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Python functions are declared using the def keyword, followed by the function name, parentheses, and a colon (:).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What value does a Python function return by default if it ends without a 'return' statement (for example, if it only uses print())?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "0" },
            { id: "b", text: "None" },
            { id: "c", text: "True" },
            { id: "d", text: "An empty string" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Any Python function that finishes without executing a return statement implicitly returns None.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Variables created inside a Python function have local scope and cannot normally be accessed outside that function.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Local variables live only during the function call and are isolated from outside code.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Code placed immediately after a 'return' statement inside the same indented branch still executes normally.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Executing return immediately exits the function and hands the value back to the caller.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL advantages of using functions in modular programming:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Reusability without copy-pasting duplicate logic (DRY principle)" },
            { id: "b", text: "Easier testing and debugging of isolated sub-tasks" },
            { id: "c", text: "Cleaner, more readable program structure" },
            { id: "d", text: "Functions eliminate the need for computers to use memory" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Reusability (a), isolated debugging (b), and clean readability (c) are the key benefits of modular functions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the function definition 'def rectangle_area(length, width):' and the call 'rectangle_area(8, 5)', how are (length, width) and (8, 5) distinguished?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "length and width are parameters; 8 and 5 are arguments" },
            { id: "b", text: "length and width are arguments; 8 and 5 are parameters" },
            { id: "c", text: "Both pairs are global constants" },
            { id: "d", text: "8 and 5 are return keywords" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Parameters are the placeholder names listed in the function header, while arguments are the concrete values passed when calling the function.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Given 'def greet(name, msg=\"Namaste\"): return msg + \", \" + name', what does calling greet(\"Aarav\") return?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Error: missing argument msg" },
            { id: "b", text: "None" },
            { id: "c", text: "\"Namaste, Aarav\"" },
            { id: "d", text: "\"Aarav, Namaste\"" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because msg has a default parameter value of \"Namaste\", omitting the second argument falls back to \"Namaste\" and returns \"Namaste, Aarav\".",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Running 'total = 500 + print_gst(500)' crashes with a TypeError if print_gst only calls print() and omits a return statement. Reason (R): A Python function without a return statement returns None, which cannot be added to an integer.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is not the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "print() only displays output on screen and returns None implicitly; adding 500 + None triggers TypeError: unsupported operand type(s) for +: 'int' and 'NoneType'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Writing a function name without parentheses (such as 'show' instead of 'show()') immediately executes the function's code.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Omitting parentheses refers to the function object itself without calling or running it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Consider: x = 50; def test(): x = 10; return x; y = test(). Select ALL true statements about scope and Python functions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "y receives the returned value 10" },
            { id: "b", text: "The global variable x outside test() stays 50" },
            { id: "c", text: "x = 10 inside test() permanently overwrites the global variable x" },
            { id: "d", text: "Built-in library functions such as math.sqrt(49) require 'import math' first" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "test() returns local x = 10 to y (a) while global x remains 50 due to local scoping (b), and math.sqrt needs import math (d). Local assignment does not overwrite global x (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Building Multi-Page Websites with HTML Tables, Forms & CSS",
      description:
        "Capstone Web Development — Structuring tabular data (<table>, <thead>, <tr>, <th>, <td>), creating interactive HTML5 forms (<form>, <label>, <input>, <select>, <textarea>, validation), and linking multi-page layouts with Flexbox CSS.",
      htmlContent: `
        <h2>1. Learning Objectives & From Single Pages to Real Websites</h2>
        <p>Every school portal, e-commerce checkout, or exam registration page relies on three core web skills: <strong>HTML Tables</strong> to organize structured rows and columns, <strong>HTML Forms</strong> to collect user input safely, and <strong>consistent multi-page navigation</strong> styled cleanly with a shared external CSS file and <strong>CSS Flexbox</strong>.</p>

        <h2>2. HTML5 Data Tables</h2>
        <p>Tables display structured schedules, timetables, and product price lists cleanly:</p>
        <table>
          <thead>
            <tr>
              <th>Table Tag</th>
              <th>Role</th>
              <th>Best Practice</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>&lt;table&gt;</code></td><td>Outer container wrapping the entire grid</td><td>Use CSS <code>border-collapse: collapse;</code> for crisp single borders</td></tr>
            <tr><td><code>&lt;thead&gt;</code> &amp; <code>&lt;tbody&gt;</code></td><td>Separates column headers from data rows</td><td>Improves accessibility and print pagination</td></tr>
            <tr><td><code>&lt;tr&gt;</code></td><td>Table Row</td><td>Holds <code>&lt;th&gt;</code> or <code>&lt;td&gt;</code> cells</td></tr>
            <tr><td><code>&lt;th&gt;</code> vs <code>&lt;td&gt;</code></td><td>Header cell (bold/centred) vs Data cell</td><td>Always use <code>&lt;th&gt;</code> for column headings!</td></tr>
          </tbody>
        </table>

        <h2>3. Interactive HTML5 Forms &amp; Input Types</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Anatomy of an Accessible Form</span>
          <p><code>&lt;form action="/submit" method="POST"&gt;</code><br>
          <code>&nbsp;&nbsp;&lt;label for="uname"&gt;Student Name:&lt;/label&gt;</code><br>
          <code>&nbsp;&nbsp;&lt;input type="text" id="uname" name="studentName" required&gt;</code><br>
          <code>&nbsp;&nbsp;&lt;button type="submit"&gt;Register&lt;/button&gt;</code><br>
          <code>&lt;/form&gt;</code></p>
          <ul>
            <li><strong><code>&lt;label for="..."&gt;</code>:</strong> Links the label to the input's <code>id</code>—clicking the label focuses the box, and screen readers announce it clearly!</li>
            <li><strong>Useful <code>type</code> values:</strong> <code>text</code>, <code>email</code>, <code>password</code> (masks dots), <code>number</code>, <code>date</code>, <code>radio</code> (pick ONE using shared <code>name</code>), <code>checkbox</code> (pick MANY).</li>
            <li><strong>Built-in HTML5 Validation:</strong> Attributes like <code>required</code>, <code>min="1"</code>, <code>max="100"</code>, and <code>type="email"</code> catch blank or invalid entries before submission!</li>
          </ul>
        </div>

        <h2>4. Worked Multi-Page &amp; Flexbox Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Radio Buttons vs. Checkboxes</span>
          <p>Suppose a club registration asks for <strong>Grade</strong> (Class 6, 7, or 8 — pick ONLY ONE) and <strong>Interests</strong> (Coding, Solar, Gardening — pick MULTIPLE). Give all three Grade <code>&lt;input type="radio"&gt;</code> elements the <strong>exact same <code>name="grade"</code></strong> so selecting one automatically unchecks the others; use <code>type="checkbox"</code> for Interests!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Modern Navigation Bar with CSS Flexbox</span>
          <p>Instead of clunky old tables for page layout, add <code>display: flex; justify-content: space-between; gap: 16px;</code> to your <code>&lt;nav&gt;</code> container in external <code>styles.css</code>, then link <code>styles.css</code> from all 3 pages (<code>index.html</code>, <code>projects.html</code>, <code>register.html</code>) for a unified site header!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — GET vs. POST in Form Submission</span>
          <p>Use <code>method="GET"</code> for public search bars (parameters appear in URL like <code>?q=solar</code>); ALWAYS use <code>method="POST"</code> for login passwords or personal registrations so sensitive fields are NOT exposed in the browser address bar or history!</p>
        </div>

        <h2>5. Common Mistakes &amp; Revision Checklist</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Web Developer Best Practices</span>
          <ul>
            <li>Never use HTML <code>&lt;table&gt;</code> for overall webpage layout—use CSS <strong>Flexbox</strong> or Grid, reserving tables strictly for tabular data!</li>
            <li>Always include a <code>name="..."</code> attribute on every form input, otherwise the browser sends nothing when submitted.</li>
            <li>Keep all site pages linked via consistent relative links (e.g., <code>index.html</code> as the homepage).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "HTML5 Tables, Forms & Flexbox Quick Sheet",
          description: "Cheat sheet of table tags, input types, radio grouping, GET vs POST, and Flexbox alignment.",
          htmlContent: `
            <h2>Web Building Quick Card</h2>
            <ul>
              <li><strong>Table Structure:</strong> <code>&lt;table&gt; &gt; &lt;thead&gt;/&lt;tbody&gt; &gt; &lt;tr&gt; &gt; &lt;th&gt;/&lt;td&gt;</code>.</li>
              <li><strong>Form Controls:</strong> <code>&lt;input type="text/email/password/radio/checkbox"&gt;</code>, <code>&lt;select&gt;&lt;option&gt;</code>, <code>&lt;textarea&gt;</code>, <code>&lt;button type="submit"&gt;</code>.</li>
              <li><strong>Flexbox Row:</strong> <code>display: flex; justify-content: space-between; align-items: center;</code></li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which HTML form input rule ensures a user can select ONLY ONE option among a group of radio buttons?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "All radio buttons in the group must share the exact same 'name' attribute" },
            { id: "b", text: "All radio buttons must have identical 'id' attributes" },
            { id: "c", text: "Use type='checkbox' instead" },
            { id: "d", text: "Wrap each radio button inside <table>" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Radio buttons with the same 'name' attribute form a mutually exclusive choice group, while 'id' values remain unique for each <label>.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which form method should ALWAYS be used when submitting sensitive data like passwords instead of appending values to the URL?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "GET" },
            { id: "b", text: "POST" },
            { id: "c", text: "SHOW" },
            { id: "d", text: "LINK" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "POST sends form data inside the HTTP request body rather than exposing it in the URL query string like GET.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In modern web development, CSS Flexbox or Grid should be used for page layouts while HTML <table> tags are reserved for tabular data.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Using Flexbox/Grid keeps markup semantic, responsive on mobile screens, and accessible.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The 'required' attribute on an HTML <input> prevents the user from submitting the form while that field is empty.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Native HTML5 constraint validation blocks submission and prompts the user if a required input is blank.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid HTML elements used inside a data table or interactive form:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "<th> for table header cells and <td> for table data cells" },
            { id: "b", text: "<label for='...'> paired with an input's id for accessibility" },
            { id: "c", text: "<select> with <option> tags for dropdown menus" },
            { id: "d", text: "<rowdata> as a replacement for <tr>" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "<th>/<td> (a), <label> (b), and <select>/<option> (c) are standard HTML5 tags; <rowdata> does not exist.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pair of HTML table tags separates column header rows from the main body data rows for better accessibility and print pagination?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "<top> and <bottom>" },
            { id: "b", text: "<thead> and <tbody>" },
            { id: "c", text: "<title> and <main>" },
            { id: "d", text: "<header> and <footer>" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Inside <table>, <thead> groups header rows and <tbody> groups data rows cleanly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which CSS rule applied to an HTML <table> merges adjacent cell borders into a crisp single-line grid instead of separated double borders?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "display: flex;" },
            { id: "b", text: "border-style: double;" },
            { id: "c", text: "border-collapse: collapse;" },
            { id: "d", text: "grid-gap: 0;" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "border-collapse: collapse; tells browsers to merge neighbouring cell borders into clean single lines.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A student creates an <input type='text' id='city'> inside a <form>, types 'Jaipur', and clicks Submit, yet the server receives no parameter for city. Which missing attribute caused this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "placeholder='Jaipur'" },
            { id: "b", text: "border-collapse" },
            { id: "c", text: "align='center'" },
            { id: "d", text: "name='city'" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Browsers use the name attribute as the key when serializing form data; an input without a name attribute is omitted from form submission.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Using method='GET' on a login form hides the user's password from the browser address bar and history.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. GET appends form fields directly onto the URL query string (exposing them in history/logs). Always use method='POST' for passwords or private data.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate practices for HTML5 forms and multi-page CSS Flexbox design:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Linking one shared external styles.css across index.html, projects.html, and register.html ensures consistent site styling" },
            { id: "b", text: "Multiple radio buttons in one group must share identical id attributes instead of name attributes" },
            { id: "c", text: "<input type='checkbox'> lets visitors pick multiple club interests simultaneously" },
            { id: "d", text: "Applying display: flex; justify-content: space-between; on <nav> lays out links in a clean horizontal bar" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Shared external CSS (a), checkboxes for multi-selection (c), and Flexbox nav alignment (d) are best practices. Every HTML id must be unique—radio buttons share 'name', not 'id' (b is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Computer Networks: LAN, WAN, Routers, IP & DNS",
      description:
        "How the Internet connects the world — PAN/LAN/MAN/WAN networks, switches vs routers, packet switching, IPv4/IPv6 addresses, DNS domain lookup, and HTTP vs encrypted HTTPS.",
      htmlContent: `
        <h2>1. Learning Objectives & How Data Travels Online</h2>
        <p>When you click a video lesson or send a message from Delhi to Bengaluru, how does your device find the exact server among billions of computers worldwide in under a tenth of a second? Through layered <strong>Computer Networks</strong>—standardized hardware, addresses, and communication <strong>protocols</strong> (rules) that make the global Internet work seamlessly!</p>

        <h2>2. Types of Networks by Geographical Scale</h2>
        <table>
          <thead>
            <tr>
              <th>Network Type</th>
              <th>Full Name</th>
              <th>Coverage &amp; Everyday Example</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>PAN</strong></td><td>Personal Area Network</td><td>~10 metres; Bluetooth earbuds or smartwatch paired to your phone</td></tr>
            <tr><td><strong>LAN</strong></td><td>Local Area Network</td><td>Single building/campus; school computer lab linked via Ethernet &amp; Wi-Fi</td></tr>
            <tr><td><strong>MAN</strong></td><td>Metropolitan Area Network</td><td>Entire city; city-wide cable TV or municipal fibre network</td></tr>
            <tr><td><strong>WAN</strong></td><td>Wide Area Network</td><td>Countries &amp; continents; submarine fibre cables forming the global <strong>Internet</strong>!</td></tr>
          </tbody>
        </table>

        <h2>3. Essential Networking Hardware &amp; Addressing</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Modem, Switch, Router — Know the Difference!</span>
          <ul>
            <li><strong>Switch:</strong> Connects multiple computers <em>inside one LAN</em> (e.g., 30 school lab PCs) using hardware MAC addresses.</li>
            <li><strong>Router:</strong> Connects <em>different networks together</em> (your home/school LAN &harr; ISP &harr; global WAN) and picks the smartest path for each data packet!</li>
            <li><strong>Modem (Modulator–Demodulator):</strong> Translates signals between your Internet Service Provider's fibre/telephone line and digital network packets.</li>
          </ul>
        </div>

        <ul>
          <li><strong>IP Address (Internet Protocol):</strong> Every connected device gets a unique numeric address—either <strong>IPv4</strong> (four 0–255 octets like <code>192.168.1.10</code>, ~4.3 billion addresses) or modern <strong>IPv6</strong> (128-bit hexadecimal like <code>2001:0db8::1</code>, virtually unlimited addresses!).</li>
          <li><strong>DNS (Domain Name System):</strong> The "phonebook of the Internet"! Humans remember <code>ncert.nic.in</code> easily, whereas routers need numeric IP addresses. DNS servers translate domain names into IP addresses automatically behind the scenes.</li>
          <li><strong>Packet Switching:</strong> Large files are chopped into tiny numbered <strong>packets</strong> (each carrying Source IP, Destination IP, and Sequence Number), routed independently around busy cables, and reassembled at the destination!</li>
        </ul>

        <h2>4. Worked Networking Trace Walkthroughs</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Journey of Loading <code>https://ncert.nic.in</code></span>
          <ol>
            <li><strong>DNS Lookup:</strong> Your browser asks a DNS server for the IP address of <code>ncert.nic.in</code>.</li>
            <li><strong>TCP/TLS Handshake:</strong> Using <strong>HTTPS</strong> (HTTP Secure), your browser and server establish an encrypted lock-pad tunnel so eavesdroppers cannot read traffic.</li>
            <li><strong>Packet Routing:</strong> Your local router forwards request packets across ISP fibre routers to NCERT's server, which streams HTML/PDF packets back!</li>
          </ol>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 2 — Why Switch from IPv4 to IPv6?</span>
          <p>IPv4 uses 32 bits (<span class="note-formula">2^32 &approx; 4.29 billion</span> addresses)—already exhausted by smartphones, laptops, and smartwatches! IPv6 uses 128 bits (<span class="note-formula">2^128 &approx; 3.4 &times; 10^38</span> addresses), giving every IoT sensor on Earth plenty of room.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Why Packet Switching Beats a Single Dedicated Wire</span>
          <p>If one fibre cable beneath the ocean breaks, packet-switched routers instantly reroute remaining packets along alternative paths—making the Internet remarkably resilient!</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Networking Quick Check</span>
          <ul>
            <li>Never confuse <strong>HTTP</strong> (plain unencrypted text—unsafe on public Wi-Fi) with <strong>HTTPS</strong> (encrypted with TLS/SSL padlock!).</li>
            <li><strong>DNS</strong> translates Domain Name &rarr; IP Address (not the physical wires!).</li>
            <li><strong>LAN</strong> = Local room/building; <strong>WAN</strong> = Wide global network (the Internet).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Networking Protocols, IP & DNS Cheat Sheet",
          description: "Quick comparison of PAN/LAN/MAN/WAN, Switch vs Router, IPv4 vs IPv6, DNS, and HTTP/HTTPS.",
          htmlContent: `
            <h2>Computer Networks Quick Card</h2>
            <ul>
              <li><strong>Scale Order:</strong> PAN (10 m) &lt; LAN (Building) &lt; MAN (City) &lt; WAN (Global Internet).</li>
              <li><strong>DNS:</strong> Translates readable domain names (<code>isro.gov.in</code>) into numeric IP addresses.</li>
              <li><strong>HTTPS:</strong> Encrypts browser–server communication using TLS; always check the padlock on login/payment sites!</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which system acts as the 'phonebook of the Internet' by translating human-readable domain names (like ncert.nic.in) into numeric IP addresses?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "DNS (Domain Name System)" },
            { id: "b", text: "USB" },
            { id: "c", text: "CPU Cache" },
            { id: "d", text: "HDMI" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "DNS resolves domain names into IP addresses so routers can locate the destination server.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which network device connects your school or home LAN to the wider Internet (WAN) and determines the best path for data packets?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Router" },
            { id: "b", text: "Printer" },
            { id: "c", text: "Projector" },
            { id: "d", text: "Microphone" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Routers forward data packets across distinct networks using IP routing tables.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "HTTPS encrypts data travelling between your browser and a website, protecting passwords and banking details from eavesdroppers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. HTTPS uses TLS/SSL encryption, whereas plain HTTP transmits data in readable cleartext.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Bluetooth connecting wireless headphones to a phone a metre away is an example of a Wide Area Network (WAN).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Short-range personal connections around a user (~10 m) form a PAN (Personal Area Network).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about modern Internet addressing and packet switching:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Large files are split into small numbered packets that reassemble at the destination" },
            { id: "b", text: "IPv6 (128-bit) provides vastly more addresses than IPv4 (32-bit)" },
            { id: "c", text: "A school computer lab network inside one building is a LAN" },
            { id: "d", text: "Packet switching requires burying a separate physical wire from every house to every website" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Packet switching (a), IPv6 capacity (b), and campus LANs (c) are core networking concepts.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which networking device connects multiple computers inside a single Local Area Network (such as 30 school lab PCs) using hardware MAC addresses?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Modem" },
            { id: "b", text: "Switch" },
            { id: "c", text: "DNS Resolver" },
            { id: "d", text: "Scanner" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A Switch connects devices within the same LAN via MAC addresses, whereas a Router interconnects different networks (such as LAN to WAN).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following is a valid IPv4 address?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "310.45.12.8" },
            { id: "b", text: "2001:0db8::1" },
            { id: "c", text: "192.168.1.10" },
            { id: "d", text: "ncert.nic.in" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "IPv4 addresses consist of four decimal octets each between 0 and 255 separated by dots, like 192.168.1.10. 310 exceeds 255, 2001:0db8::1 is IPv6, and ncert.nic.in is a domain name.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): The global Internet remains resilient and continues delivering data even if an undersea fibre-optic cable breaks. Reason (R): Packet switching divides data into independent numbered packets carrying destination IP addresses that routers can reroute along alternate paths.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is not the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because packets carry destination headers and travel independently, routers immediately redirect traffic around damaged links.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "IPv4 addresses use 128-bit hexadecimal notation, whereas IPv6 addresses use 32-bit addresses limited to about 4.3 billion devices.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It is the reverse: IPv4 is 32-bit (~4.29 billion addresses) and IPv6 is 128-bit hexadecimal (~3.4 × 10^38 addresses).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "When loading https://ncert.nic.in in your browser, select ALL accurate statements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A Modem translates signals between your ISP's fibre/phone line and digital network packets" },
            { id: "b", text: "A city-wide cable TV or municipal fibre network is classified as a MAN" },
            { id: "c", text: "Plain HTTP automatically encrypts passwords with TLS without needing HTTPS" },
            { id: "d", text: "DNS translates ncert.nic.in into a numeric IP address before packets reach NCERT's server" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Modems modulate/demodulate ISP signals (a), city-wide networks are MANs (b), and DNS resolves domains to IPs (d). Plain HTTP is unencrypted; HTTPS provides TLS encryption (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Data Visualisation & Spreadsheet Conditional Analysis",
      description:
        "Turning raw datasets into insights — conditional functions (=IF, =COUNTIF, =SUMIF, =AVERAGEIF), sorting & multi-column filtering, conditional formatting heatmaps, and spotting misleading charts.",
      htmlContent: `
        <h2>1. Learning Objectives & Asking Questions of Data</h2>
        <p>In Class 6, you used <code>=SUM()</code> and <code>=AVERAGE()</code> on small lists. Real-world school attendance logs, weather stations, and sales tables hold hundreds of rows! <strong>Conditional Spreadsheet Analysis</strong> lets you answer targeted questions automatically—such as <em>"How many students scored above 80 in Science?"</em> or <em>"What was total solar kWh generated only on Sunny days?"</em></p>

        <h2>2. Essential Conditional Functions</h2>
        <table>
          <thead>
            <tr>
              <th>Function</th>
              <th>Syntax</th>
              <th>Example &amp; Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong><code>=IF()</code></strong></td>
              <td><code>=IF(condition, true_val, false_val)</code></td>
              <td><code>=IF(B2&gt;=40, "Pass", "Retest")</code> &rarr; Auto-assigns status!</td>
            </tr>
            <tr>
              <td><strong><code>=COUNTIF()</code></strong></td>
              <td><code>=COUNTIF(range, criteria)</code></td>
              <td><code>=COUNTIF(C2:C50, "&gt;=90")</code> &rarr; Counts Distinction scores</td>
            </tr>
            <tr>
              <td><strong><code>=SUMIF()</code></strong></td>
              <td><code>=SUMIF(criteria_range, criteria, sum_range)</code></td>
              <td><code>=SUMIF(A2:A20, "Solar", B2:B20)</code> &rarr; Sums sales for Solar stalls only</td>
            </tr>
            <tr>
              <td><strong><code>=AVERAGEIF()</code></strong></td>
              <td><code>=AVERAGEIF(criteria_range, criteria, avg_range)</code></td>
              <td><code>=AVERAGEIF(B2:B30, "Class 8", C2:C30)</code> &rarr; Mean score for Class 8 only</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Conditional Formatting &amp; Ethical Data Visualisation</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Conditional Formatting = Instant Visual Alerts</span>
          <p><strong>Conditional Formatting</strong> automatically colours cells based on their values—for example, highlighting attendance below <code>75%</code> in soft red and above <code>90%</code> in emerald green, letting teachers spot struggling students in one glance!</p>
        </div>

        <p><strong>Spotting Misleading Charts (Critical Data Literacy!):</strong> Always inspect a chart carefully before trusting its headline:</p>
        <ul>
          <li><strong>Truncated Y-Axis:</strong> Starting a Bar/Column chart's vertical axis at <code>90</code> instead of <code>0</code> makes a tiny 2% difference between 92% and 94% look three times taller!</li>
          <li><strong>Missing Units / Unlabelled Axes:</strong> A line going up means nothing if we do not know whether it measures rupees, millimetres, or thousands!</li>
          <li><strong>Overcrowded Pie Charts:</strong> Pie charts with 12 tiny slices become unreadable—use a sorted horizontal Bar Chart instead!</li>
        </ul>

        <h2>4. Worked Data Analysis Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Automated Grade &amp; Scholarship Flag with <code>=IF()</code></span>
          <p>Marks sit in <code>B2:B40</code>. To label Merit students (<code>&ge; 85</code>), write in <code>C2</code>:<br>
          <span class="note-formula">=IF(B2&gt;=85, "Merit", "Standard")</span> and drag down! Then count total Merit scholars in <code>C42</code> using:<br>
          <span class="note-formula">=COUNTIF(C2:C40, "Merit")</span>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Category Expense Audit with <code>=SUMIF()</code></span>
          <p>Suppose Column A lists Expense Category (<code>Travel</code>, <code>Food</code>, <code>Books</code>) across <code>A2:A15</code> and Column B lists Amount in <code>B2:B15</code>. Total spent purely on Books = <span class="note-formula">=SUMIF(A2:A15, "Books", B2:B15)</span>. Notice criteria text like <code>"Books"</code> or <code>"&gt;=80"</code> MUST sit inside double quotes!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Example 3 — Fixing a Truncated Bar Chart</span>
          <p>An advertisement shows Product A's bar (98% satisfaction) looking 5&times; taller than Product B's bar (96% satisfaction). Checking the Y-axis reveals it starts at <strong>95.5%</strong> instead of <strong>0%</strong>! Setting Y-axis minimum to <code>0</code> restores honest proportions immediately.</p>
        </div>

        <h2>5. Common Mistakes &amp; Quick Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Watch Out for These Formula Errors</span>
          <ul>
            <li>Forgetting quotation marks around criteria in <code>=COUNTIF(B2:B10, "&gt;50")</code> causes a syntax error!</li>
            <li>Forgetting absolute references (<code>$B$2:$B$10</code>) if dragging a <code>COUNTIF</code> formula down rows.</li>
            <li>Always start Bar/Column chart Y-axes at <strong>zero</strong> to avoid exaggerating tiny differences.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Conditional Spreadsheet & Chart Audit Sheet",
          description: "Quick syntax reference for =IF, =COUNTIF, =SUMIF, absolute ($) references, and chart truthfulness rules.",
          htmlContent: `
            <h2>Conditional Analysis Quick Card</h2>
            <ul>
              <li><strong><code>=IF(test, yes, no)</code></strong> — Branch logic per row.</li>
              <li><strong><code>=COUNTIF(range, "&gt;=75")</code></strong> — Count matching cells (criteria in quotes!).</li>
              <li><strong><code>=SUMIF(cat_range, "Eco", amt_range)</code></strong> — Add values matching a category.</li>
              <li><strong>Honest Charts:</strong> Bar Y-axis starts at <code>0</code>; clear title, legend &amp; units; never force 10+ categories into a Pie chart.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which spreadsheet formula automatically displays 'Pass' if cell B2 is 40 or more, and 'Fail' otherwise?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: '=IF(B2>=40, "Pass", "Fail")' },
            { id: "b", text: '=SUM(B2>=40, "Pass", "Fail")' },
            { id: "c", text: '=COUNT(B2, "Pass")' },
            { id: "d", text: '=MAX(B2, 40)' },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The =IF(condition, value_if_true, value_if_false) function evaluates B2 >= 40 and returns the matching label.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why can starting a Bar Chart's vertical Y-axis at 90 instead of 0 mislead readers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It visually exaggerates tiny numerical differences, making 94 look dramatically bigger than 92" },
            { id: "b", text: "It deletes half the table rows" },
            { id: "c", text: "It converts numbers into binary" },
            { id: "d", text: "It prevents colours from printing" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A truncated Y-axis distorts bar height ratios and exaggerates minor gaps.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In =COUNTIF(C2:C20, '>=80'), comparison criteria like '>=80' must be enclosed in double quotes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Spreadsheet engines require text and comparison operator criteria in COUNTIF/SUMIF to be wrapped in double quotes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Conditional Formatting allows a spreadsheet to automatically colour cells red or green depending on their numeric values.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Conditional Formatting highlights thresholds, duplicates, and outliers dynamically.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL practices that make data visualisations clear and honest:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Starting bar chart value axes at zero" },
            { id: "b", text: "Labelling both axes with clear measurement units" },
            { id: "c", text: "Using sorted bar charts instead of crowded 15-slice pie charts" },
            { id: "d", text: "Omitting units and titles so readers guess what numbers mean" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Zero-based bar axes (a), clear axis labels/units (b), and readable chart types (c) uphold visual clarity and integrity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In an expense ledger where A2:A15 holds categories (Travel, Food, Books) and B2:B15 holds amounts, which formula computes total spending ONLY on Books?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "=COUNTIF(A2:A15, \"Books\")" },
            { id: "b", text: "=SUMIF(A2:A15, \"Books\", B2:B15)" },
            { id: "c", text: "=IF(A2:A15=\"Books\", B2:B15)" },
            { id: "d", text: "=AVERAGEIF(B2:B15, \"Books\", A2:A15)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "=SUMIF(criteria_range, criteria, sum_range) checks A2:A15 for \"Books\" and adds the corresponding amounts in B2:B15.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Cells B2:B30 record class sections (\"8A\", \"8B\") and C2:C30 record Science marks. Which formula calculates the mean Science mark for section \"8A\" alone?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "=AVERAGE(C2:C30)" },
            { id: "b", text: "=SUMIF(B2:B30, \"8A\", C2:C30)" },
            { id: "c", text: "=AVERAGEIF(B2:B30, \"8A\", C2:C30)" },
            { id: "d", text: "=COUNTIF(B2:B30, \"8A\")" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "=AVERAGEIF(criteria_range, criteria, avg_range) computes the mean of cells in C2:C30 only where B2:B30 matches \"8A\".",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "You write =COUNTIF(B2:B10, \">50\") in cell D2 and plan to drag it down to D3 and D4. How should you write the range so it stays locked to B2:B10?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "=COUNTIF(B2:B10, >50)" },
            { id: "b", text: "=COUNTIF(#B2:#B10, \">50\")" },
            { id: "c", text: "=COUNTIF(&B2:&B10, \">50\")" },
            { id: "d", text: "=COUNTIF($B$2:$B$10, \">50\")" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Dollar signs create an absolute reference ($B$2:$B$10) that does not shift row numbers when copied or dragged downward.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A pie chart containing 15 narrow slices makes it easier to compare small category differences accurately than a sorted horizontal bar chart.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Pie charts with many tiny slices are overcrowded and hard to read; a sorted horizontal bar chart lets viewers compare lengths cleanly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about spreadsheet conditional functions and visual integrity:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Writing =COUNTIF(B2:B10, >50) without double quotes around >50 produces an error" },
            { id: "b", text: "=IF(B2>=85, \"Merit\", \"Standard\") returns \"Merit\" when B2 equals 85" },
            { id: "c", text: "Starting a bar chart's Y-axis at 95.5% instead of 0% shrinks visual differences between 96% and 98%" },
            { id: "d", text: "Unlabelled axes hide whether numbers represent rupees, millimetres, or percentages" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Comparison criteria require quotes (a), >=85 includes 85 (b), and missing axis units create ambiguity (d). Truncating the Y-axis exaggerates differences rather than shrinking them (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Understanding Machine Learning & AI Ethics (Bias & Privacy)",
      description:
        "How Machine Learning models train and test on data (Supervised, Unsupervised & Reinforcement Learning), overfitting vs generalization, and critical AI ethics — algorithmic bias, deepfakes, copyright, and user data privacy.",
      htmlContent: `
        <h2>1. Learning Objectives & Inside Machine Learning</h2>
        <p>In Class 7, we saw that AI learns patterns from data rather than hardcoded rules. Now let's look under the hood at <strong>Machine Learning (ML)</strong>—how engineers split data into training and testing sets, the three major learning styles, and why building <strong>fair, transparent, privacy-respecting AI</strong> is one of the biggest responsibilities of our generation.</p>

        <h2>2. Three Types of Machine Learning</h2>
        <table>
          <thead>
            <tr>
              <th>ML Type</th>
              <th>How It Learns</th>
              <th>Real-World Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Supervised Learning</strong></td>
              <td>Learns from <strong>labelled</strong> examples (inputs paired with known correct answers)</td>
              <td>Spam vs Not-Spam email filter; predicting house price from size &amp; location</td>
            </tr>
            <tr>
              <td><strong>Unsupervised Learning</strong></td>
              <td>Finds hidden clusters/patterns in <strong>unlabelled</strong> data on its own</td>
              <td>Grouping shoppers with similar habits; detecting unusual credit-card fraud spikes</td>
            </tr>
            <tr>
              <td><strong>Reinforcement Learning</strong></td>
              <td>Learns by trial-and-error via <strong>rewards &amp; penalties</strong> in an environment</td>
              <td>Teaching a robot arm to walk or an AI agent to play chess</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Train/Test Split Matters (Avoiding "Memorization" / Overfitting)</span>
          <p>Imagine a student who memorizes the exact 20 textbook questions word-for-word, then fails an exam with fresh unseen questions! Similarly, ML engineers split data into ~<strong>80% Training Data</strong> (used to learn patterns) and ~<strong>20% Testing Data</strong> (held back as an unseen final exam) to check whether the model truly generalizes—avoiding <strong>Overfitting</strong>.</p>
        </div>

        <h2>3. AI Ethics: Algorithmic Bias, Privacy &amp; Deepfakes</h2>
        <ul>
          <li><strong>Algorithmic Bias:</strong> AI is NOT automatically neutral—it inherits human biases buried inside historical training data! If a hiring model trains mostly on past resumes from one gender or region, or a facial recognition tool trains mostly on light skin tones, it will unfairly misclassify underrepresented groups.</li>
          <li><strong>Data Privacy &amp; Informed Consent:</strong> AI models hunger for massive personal data (photos, voice recordings, medical records, location). Ethical systems minimize collected data, anonymize identities, and obtain clear user consent!</li>
          <li><strong>Deepfakes &amp; Generative AI Responsibility:</strong> Modern AI can synthesize realistic fake videos or voices (<strong>deepfakes</strong>) and essays. Using AI to impersonate people, spread election disinformation, or submit plagiarized homework violates ethics and law!</li>
          <li><strong>Transparency &amp; Human Accountability:</strong> High-stakes decisions (hospital diagnosis, school admissions, bank loans) should always keep a <strong>human-in-the-loop</strong> who can explain and appeal mistakes.</li>
        </ul>

        <h2>4. Worked ML &amp; Ethics Case Studies</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Case 1 — Auditing a Biased Medical Skin-Scan App</span>
          <p><strong>Scenario:</strong> A dermatology AI app scores 95% accuracy on fair skin tones but drops to 58% accuracy on darker skin tones. Why did this happen, and how do we fix it?</p>
          <p><strong>Solution:</strong> The training dataset lacked balanced representation across diverse skin tones (<strong>Sampling Bias</strong>). Fix: Curate a diverse, balanced dataset spanning all skin tones, test subgroup accuracy separately before launch, and require doctor review!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Case 2 — Identifying Supervised vs. Unsupervised</span>
          <p><strong>Task A:</strong> Sorting 10,000 handwritten digits already tagged with labels <code>0–9</code> &rarr; <strong>Supervised Learning</strong> (Classification).<br>
          <strong>Task B:</strong> Grouping 5,000 news articles into natural topic clusters with zero pre-assigned tags &rarr; <strong>Unsupervised Learning</strong> (Clustering).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Case 3 — Ethical Use of Generative AI for Homework</span>
          <p>Using an AI chatbot to explain a tough science concept or quiz you on practice questions accelerates learning. Copying its generated essay word-for-word as your own—and trusting unverified "hallucinated" citations—is unethical and error-prone!</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">AI Ethics &amp; ML Checklist</span>
          <ul>
            <li>Never test an ML model solely on the same data it trained on—use a separate <strong>Test Split</strong> to catch overfitting.</li>
            <li>"AI can't be biased because it's math" is a myth—biased training data produces biased AI!</li>
            <li>Always check sources for Generative AI outputs (AI can hallucinate plausible-sounding falsehoods).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Machine Learning & AI Ethics Revision Card",
          description: "Quick reference comparing Supervised/Unsupervised/RL, Train-Test split, Overfitting, and 4 AI Ethics pillars.",
          htmlContent: `
            <h2>ML &amp; AI Ethics Quick Sheet</h2>
            <ul>
              <li><strong>ML Trio:</strong> Supervised (labelled data), Unsupervised (unlabelled clusters), Reinforcement (rewards/penalties).</li>
              <li><strong>Evaluation:</strong> ~80% Train / ~20% Test split prevents <strong>Overfitting</strong> (memorizing noise).</li>
              <li><strong>4 Ethical Pillars:</strong> Fairness (no bias), Privacy &amp; Consent, Transparency/Explainability, Human Accountability.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which type of Machine Learning trains using examples that already include the correct answer tags (labels), such as 'Spam' or 'Not Spam'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Supervised Learning" },
            { id: "b", text: "Unsupervised Learning" },
            { id: "c", text: "Manual Copy-Pasting" },
            { id: "d", text: "Binary Overflow" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Supervised Learning learns input-to-output mappings from labelled training pairs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do Machine Learning engineers hold back ~20% of data as an unseen 'Test Set' instead of training on 100% of the data?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To verify whether the model generalizes to new unseen examples instead of merely memorizing training data (overfitting)" },
            { id: "b", text: "To intentionally make the computer slower" },
            { id: "c", text: "Because Python can only read 80% of files" },
            { id: "d", text: "To delete user privacy policies" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A separate test split measures true real-world generalization and exposes overfitting.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "An AI system trained on imbalanced or prejudiced historical data can amplify unfair bias against underrepresented groups.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Algorithmic bias often originates in unrepresentative or historically skewed training datasets.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Generative AI chatbots always state 100% verified facts and never invent false citations or dates.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Generative AI models predict likely text sequences and can 'hallucinate' convincing-sounding errors; outputs must be fact-checked.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL ethical practices when designing or using AI systems:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Auditing datasets for diversity and fairness across different user groups" },
            { id: "b", text: "Protecting user privacy through consent and data anonymization" },
            { id: "c", text: "Keeping human oversight in high-stakes medical or legal decisions" },
            { id: "d", text: "Publishing realistic deepfake videos to deceive voters" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Fairness audits (a), privacy/consent (b), and human oversight (c) uphold ethical AI; deceptive deepfakes (d) are unethical and illegal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which branch of Machine Learning trains a robot or game-playing AI through trial-and-error rewards and penalties in an environment?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Supervised Classification" },
            { id: "b", text: "Unsupervised Clustering" },
            { id: "c", text: "Reinforcement Learning" },
            { id: "d", text: "Static Spreadsheet Filtering" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Reinforcement Learning learns optimal actions by receiving rewards or penalties from an environment over repeated trials.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A news portal groups 5,000 unlabelled articles into natural topic clusters without any pre-assigned category tags. Which Machine Learning method is used?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Supervised Learning" },
            { id: "b", text: "Unsupervised Learning" },
            { id: "c", text: "Reinforcement Learning" },
            { id: "d", text: "Hardcoded IF-ELSE rules" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Finding hidden clusters or patterns in unlabelled data without known target answers is Unsupervised Learning.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): A dermatology AI app scored 95% accuracy on light skin tones but dropped to 58% on darker skin tones. Reason (R): Sampling bias in an imbalanced training dataset prevents an AI model from generalizing fairly to underrepresented groups.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A" },
            { id: "b", text: "Both A and R are true, but R is not the correct explanation of A" },
            { id: "c", text: "A is true, but R is false" },
            { id: "d", text: "A is false, but R is true" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because ML models learn patterns strictly from training examples, underrepresentation of darker skin tones in training data causes severe accuracy drops for those groups.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Overfitting occurs when a Machine Learning model memorizes quirks of its training data so tightly that it performs poorly on fresh unseen test examples.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Holding back a ~20% test split detects overfitting by measuring generalization on unseen inputs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL responsible practices for developing or using AI in education and society:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Verifying citations and facts generated by AI chatbots before trusting them" },
            { id: "b", text: "Minimizing collected personal data and obtaining informed user consent" },
            { id: "c", text: "Allowing an unexplainable AI score to make final medical decisions with zero human oversight" },
            { id: "d", text: "Testing subgroup accuracy across diverse demographics prior to deployment" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Fact-checking hallucinations (a), data minimization/consent (b), and subgroup fairness testing (d) are key AI ethics pillars; removing human oversight in medical decisions (c) violates accountability.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Cyber Crimes, Phishing, Passwords & IT Act Awareness",
      description:
        "Digital defence & Indian Cyber Law — recognizing phishing, smishing, OTP/QR scams, malware/ransomware, building strong passphrases + 2FA, India's Information Technology (IT) Act 2000, and reporting via 1930 / cybercrime.gov.in.",
      htmlContent: `
        <h2>1. Learning Objectives & Why Cyber Hygiene Matters</h2>
        <p>As India leads the world in digital payments (UPI), online schooling, and cloud services, cybercriminals increasingly target everyday students and families—not with sci-fi hacking, but with clever psychological tricks called <strong>Social Engineering</strong>! Mastering password hygiene, threat detection, and India's legal protections keeps both your identity and family finances safe.</p>

        <h2>2. Common Cyber Threats &amp; How They Work</h2>
        <table>
          <thead>
            <tr>
              <th>Threat</th>
              <th>How Attackers Trick Victims</th>
              <th>Immediate Defence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Phishing / Smishing</strong></td>
              <td>Fake emails or SMS (e.g., <em>"Your bank KYC expired—click bit.ly/kyc-fix!"</em>) leading to lookalike login pages</td>
              <td>Inspect exact sender domain; NEVER click urgent login links—open the official app/URL yourself</td>
            </tr>
            <tr>
              <td><strong>UPI / OTP &amp; Digital Arrest Scams</strong></td>
              <td>Fake callers posing as bank/police officers demanding OTPs, remote-access apps, or QR scans</td>
              <td>Hang up! Police NEVER arrest via video call; UPI PIN is ONLY for sending money</td>
            </tr>
            <tr>
              <td><strong>Malware &amp; Ransomware</strong></td>
              <td>Trojan apps ("free cracked game APK") that spy on keystrokes or encrypt files demanding ransom</td>
              <td>Install apps ONLY from official stores (Google Play / App Store), keep OS updated &amp; back up files offline</td>
            </tr>
            <tr>
              <td><strong>Identity Theft</strong></td>
              <td>Stealing Aadhaar/PAN photos or passwords to impersonate victims or open fake accounts</td>
              <td>Use masked Aadhaar where possible; never share ID photos on unverified chats</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Passphrases, Password Managers &amp; Two-Factor Authentication (2FA)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Building Uncrackable Accounts</span>
          <ul>
            <li><strong>Ditch Weak Passwords:</strong> Brute-force software cracks <code>123456</code>, <code>password</code>, or <code>aarav2012</code> in under 1 second!</li>
            <li><strong>Use Long Passphrases (12–16+ chars):</strong> Combine 3–4 unrelated words + symbols/numbers, e.g., <code>Mango!Cycle#River84</code>—easy for you to remember, centuries for attackers to guess!</li>
            <li><strong>Never Reuse Passwords:</strong> If one gaming forum leaks its database, hackers test that same email+password across banks and emails (<strong>Credential Stuffing</strong>).</li>
            <li><strong>Enable 2FA (Multi-Factor Authentication):</strong> Even if someone steals your password, 2FA blocks login without your second factor (authenticator app code or hardware key).</li>
          </ul>
        </div>

        <h2>4. India's Cyber Law &amp; Official Reporting Channels</h2>
        <p>India's <strong>Information Technology (IT) Act, 2000</strong> (and its amendments) legally recognizes electronic records and defines strict penalties for cyber crimes:</p>
        <ul>
          <li><strong>Section 66C:</strong> Identity theft (fraudulently using another person's password or digital signature).</li>
          <li><strong>Section 66D:</strong> Cheating by impersonation using a computer resource (phishing &amp; fake profiles).</li>
          <li><strong>Section 66E &amp; 67:</strong> Privacy violation (capturing/sharing private images without consent) and publishing obscene material.</li>
          <li><strong>Emergency Reporting (Golden Hour!):</strong> If money is stolen via cyber fraud, call India's national cyber helpline <strong><code>1930</code></strong> immediately (within the first hour to freeze fraudulent bank transfers!) and file a complaint at <strong><code>https://cybercrime.gov.in</code></strong>.</li>
        </ul>

        <h2>5. Worked Cyber Defence Scenarios</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Scenario 1 — Spotting a Lookalike Phishing URL</span>
          <p><strong>Link received:</strong> <code>https://sbi-kyc-update.support-login.xyz/verify</code>.<br>
          <strong>Analysis:</strong> Look right before the first single slash <code>/</code>—the real registered domain here is <code>support-login.xyz</code>, NOT <code>sbi.co.in</code> or <code>onlinesbi.sbi</code>! Attackers place trusted bank names as subdomains on the left to fool rushed readers.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Worked Scenario 2 — Public Wi-Fi Trap at a Railway Station</span>
          <p><strong>Rule:</strong> Never log into net-banking or enter passwords over unencrypted open public Wi-Fi without HTTPS—use mobile cellular data or a trusted network instead.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Scenario 3 — Why Offline Backups Beat Ransomware</span>
          <p>If ransomware locks all files on your school PC, having a weekly backup on an <strong>unplugged external hard drive</strong> (disconnected when not backing up) lets you wipe the PC clean and restore every file without paying criminals a single rupee!</p>
        </div>

        <h2>6. Quick Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Cyber Safety Action Plan</span>
          <ul>
            <li>Unique 12+ character passphrases + <strong>2FA</strong> on every important account.</li>
            <li>Inspect the true domain name before entering credentials; avoid pirated/cracked software.</li>
            <li>In case of Indian cyber financial fraud: call <strong><code>1930</code></strong> immediately and report on <strong><code>cybercrime.gov.in</code></strong>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Cyber Security, Passwords & IT Act Quick Sheet",
          description: "Quick reference for spotting phishing URLs, passphrase + 2FA hygiene, IT Act sections, and 1930 helpline.",
          htmlContent: `
            <h2>Cyber Safety &amp; Law Quick Card</h2>
            <ul>
              <li><strong>Strong Security:</strong> Unique 12+ char passphrase + 2FA (Authenticator/OTP) + regular OS updates + offline backups.</li>
              <li><strong>Phishing Check:</strong> Verify the actual domain right before the first <code>/</code> (e.g., <code>.gov.in</code> vs fake <code>.xyz</code>).</li>
              <li><strong>IT Act 2000 &amp; Helpline:</strong> Sec 66C (Identity Theft), Sec 66D (Impersonation Cheating); dial <strong>1930</strong> or visit <strong>cybercrime.gov.in</strong>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which national helpline number in India should victims dial immediately during the 'Golden Hour' after online financial or UPI fraud?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1930" },
            { id: "b", text: "198" },
            { id: "c", text: "139" },
            { id: "d", text: "1077" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Dialing 1930 (and reporting at cybercrime.gov.in) alerts authorities rapidly to freeze stolen funds before scammers withdraw them.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "An SMS warns 'Your electricity will be cut tonight—click http://ebill-pay.fake-site.xyz to pay ₹10'. What type of cyber attack is this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Phishing / Smishing (social engineering via deceptive link)" },
            { id: "b", text: "Overfitting" },
            { id: "c", text: "CSS Box Model collision" },
            { id: "d", text: "Rainwater harvesting" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Fake urgent messages sent via SMS (smishing) or email (phishing) try to panic victims into clicking fraudulent domains.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Enabling Two-Factor Authentication (2FA) helps protect an account even if a thief discovers your password.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. 2FA requires a second verification factor (like a time-based authenticator code) beyond just the password.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Reusing the exact same short password across your email, school portal, and gaming accounts is completely safe.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. A data leak on one site allows attackers to break into all your other accounts via credential stuffing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL strong cyber security habits and legal protections:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Creating unique 12+ character passphrases for each important account" },
            { id: "b", text: "Keeping offline backups on a disconnected drive to recover from ransomware" },
            { id: "c", text: "Understanding that India's IT Act, 2000 penalizes identity theft (Sec 66C) and online impersonation (Sec 66D)" },
            { id: "d", text: "Installing pirated game APK files from unknown chat links" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Unique passphrases (a), offline backups (b), and IT Act awareness (c) build cyber resilience; pirated APKs (d) frequently carry malware.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under India's Information Technology (IT) Act, 2000, which cyber crime is specifically addressed under Section 66C?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Speeding on highways" },
            { id: "b", text: "Identity theft (fraudulently using another person's password or digital signature)" },
            { id: "c", text: "Unlicensed radio broadcasting" },
            { id: "d", text: "Copyright in print textbooks" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Section 66C of the IT Act, 2000 penalizes identity theft involving dishonest use of another person's electronic signature, password, or unique identification feature.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "You receive an urgent link: 'https://sbi-kyc-update.support-login.xyz/verify'. Which part is the true registered domain controlled by the site owner?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "sbi-kyc-update" },
            { id: "b", text: "sbi.co.in" },
            { id: "c", text: "support-login.xyz" },
            { id: "d", text: "/verify" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The true registered domain sits immediately before the first single slash '/': support-login.xyz. 'sbi-kyc-update' is just a deceptive subdomain placed on the left.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why do security experts warn that reusing one password on a casual gaming forum and your bank/email enables 'Credential Stuffing' attacks?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because gaming forums automatically delete bank accounts" },
            { id: "b", text: "Because browsers refuse to save long passphrases" },
            { id: "c", text: "Because 2FA stops working when two sites share a password" },
            { id: "d", text: "Because attackers test email-password pairs leaked from one breached site across banks and other important accounts" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In Credential Stuffing, criminals take stolen username/password dumps from a weakly protected site and automatically replay them on high-value portals.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Police officers in India conduct legitimate 'Digital Arrests' over video calls and ask citizens to transfer verification money using their UPI PIN.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Police never arrest citizens via video call or demand money transfers—this is a well-known social engineering scam.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements regarding digital safety and cyber crime reporting in India:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Entering a UPI PIN is required ONLY for sending money, never for receiving money" },
            { id: "b", text: "Victims can file official cyber complaints at https://cybercrime.gov.in alongside calling 1930" },
            { id: "c", text: "Leaving an external backup hard drive permanently plugged into a PC prevents ransomware from encrypting the backup" },
            { id: "d", text: "Avoiding unencrypted open public Wi-Fi for net-banking protects login sessions" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "UPI PIN is strictly for outgoing payments (a), cybercrime.gov.in + 1930 are official Indian reporting channels (b), and avoiding open public Wi-Fi prevents sniffing (d). An always-connected drive can also get encrypted by ransomware, so backups must be disconnected offline (c is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
