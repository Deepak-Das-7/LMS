import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS6_SOCIAL_SCIENCE: SeedSubjectSpec = {
  name: "Social Science",
  description:
    "Exploring Society: India and Beyond (NCERT Class 6) — Geography, Ancient Indian History, Cultural Heritage, Civics & Governance, and Economics across 14 chapters.",
  books: [
    {
      title: "Class 6 Exploring Society: India and Beyond — Complete Revision & Map Guide",
      author: "EduPulse Social Science Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF guide covering Earth coordinates, oceans/continents, landforms, BCE/CE timelines, Harappan civilisation, cultural roots, governance & Panchayati Raj, and economic sectors across all 14 chapters.",
      fileName: "class6-exploring-society-guide.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Themes A & B: India and the World — Land, People & Past (Ch. 1 - 7)",
          lines: [
            "1. Locating Places on the Earth: Latitude (Equator 0 deg), Longitude (Prime Meridian 0 deg), IST (82.5 deg E = UTC+5:30), International Date Line.",
            "2. Oceans and Continents: 5 Oceans (Pacific, Atlantic, Indian, Southern, Arctic) & 7 Continents; islands & tsunami safety.",
            "3. Landforms and Life: Mountains (conical trees, terrace farming), Plateaus (mineral storehouses), Plains (fertile river agriculture).",
            "4. Timeline and Sources of History: BCE/CE counting, archaeological vs literary sources, stone age to bronze/iron ages.",
            "5. India, That Is Bharat: Origin of 'Bharat' (Rigveda/Bharata), 'Sapta Sindhu' -> 'Hind'/'Indos'/'India', Jambudvipa.",
            "6. The Beginnings of Indian Civilisation: Harappan / Indus-Sarasvati cities (Mohenjo-daro, Harappa, Dholavira, Lothal), drainage, weights, seals.",
            "7. India's Cultural Roots: Vedas, Upanishads, Buddhism (Four Noble Truths, Eightfold Path), Jainism (Ahimsa, Mahavira), folk traditions.",
          ],
        },
        {
          heading: "Themes C, D & E: Cultural Unity, Governance & Economic Life (Ch. 8 - 14)",
          lines: [
            "8. Unity in Diversity: Diversity in food (staples/spices), dress (sari/dhoti), festivals, epics (Ramayana/Mahabharata) uniting India.",
            "9. Family and Community: Nuclear vs joint families, roles, mutual care, Resident Welfare Associations & village communities.",
            "10. Governance: Legislature (makes laws), Executive (implements), Judiciary (protects justice); Democracy & 3 levels of government.",
            "11. Local Government in Rural Areas: 3-tier Panchayati Raj—Gram Panchayat (village), Panchayat Samiti (block), Zila Parishad (district).",
            "12. Local Government in Urban Areas: Municipal Corporation (Mahanagar Nigam), Municipal Council (Nagar Palika), Nagar Panchayat, Ward Committees.",
            "13. The Value of Work: Economic (paid) vs Non-economic (unpaid care/seva/volunteering) activities; dignity of labour.",
            "14. Economic Activities Around Us: Primary (agriculture/mining), Secondary (manufacturing/processing), Tertiary (services/transport/banking).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 6 Social Science — Geography & History Exam (Ch. 1 to 7)",
      description:
        "Comprehensive test covering Maps/Coordinates, Oceans, Landforms, Historical Sources, Ancient Bharat, Harappan Civilisation, and Cultural Roots.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Locating Places on the Earth",
        "Oceans and Continents",
        "Landforms and Life",
        "Timeline and Sources of History",
        "India, That Is Bharat",
        "The Beginnings of Indian Civilisation",
        "India’s Cultural Roots",
      ],
    },
    {
      title: "Class 6 Social Science — Civics & Economics Exam (Ch. 8 to 14)",
      description:
        "Comprehensive test covering Unity in Diversity, Family & Community, Governance, Rural & Urban Local Government, Value of Work, and Economic Sectors.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Unity in Diversity, or ‘Many in the Others’",
        "Family and Community",
        "Governance",
        "Local Government in Rural Areas",
        "Local Government in Urban Areas",
        "The Value of Work",
        "Economic Activities Around Us",
      ],
    },
  ],
  chapters: [
    {
      title: "Locating Places on the Earth",
      description:
        "Maps, scale, symbols, latitudes (Equator), longitudes (Prime Meridian), time zones, and Indian Standard Time (IST).",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>How does a ship captain in the middle of the ocean or a pilot flying over clouds know their exact location? Using an invisible grid of <strong>Latitudes</strong> and <strong>Longitudes</strong>! Chapter 1 explains map components, Earth's coordinate grid, and how longitude determines local time and <strong>Indian Standard Time (IST)</strong>.</p>

        <h2>2. Latitudes vs Longitudes & Time Zones</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Parallels of Latitude</th>
              <th>Meridians of Longitude</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Direction</td>
              <td>East–West horizontal circles</td>
              <td>North–South half-circles from Pole to Pole</td>
            </tr>
            <tr>
              <td>0&deg; Reference Line</td>
              <td><strong>Equator (0&deg;)</strong> — divides North &amp; South Hemispheres</td>
              <td><strong>Prime Meridian (0&deg;)</strong> at Greenwich — divides East &amp; West Hemispheres</td>
            </tr>
            <tr>
              <td>Key Facts</td>
              <td>Parallel; shrink towards poles (90&deg;N, 90&deg;S)</td>
              <td>All equal length; meet at poles (0&deg; to 180&deg;)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Earth's Rotation & Time Math</span>
          <p>Earth rotates <span class="note-formula">360&deg;</span> in <span class="note-formula">24 hours</span> &rarr; <span class="note-formula">15&deg; per hour</span> (or <span class="note-formula">1&deg; every 4 minutes</span>).</p>
          <p><strong>Indian Standard Time (IST):</strong> Based on <span class="note-formula">82.5&deg; E</span> meridian (near Prayagraj/Mirzapur): <span class="note-formula">82.5 &divide; 15 = 5 hours 30 minutes ahead of GMT/UTC</span> (<span class="note-formula">UTC+5:30</span>).</p>
        </div>

        <h2>3. Solved Examples & Map Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Calculating Time from Longitude</span>
          <p><strong>Problem:</strong> When it is <span class="note-formula">12:00 noon</span> in London (0&deg; Greenwich), what is the time in India (<span class="note-formula">IST = 82.5&deg; E</span>)?</p>
          <p><strong>Solution:</strong> Moving East adds time: <span class="note-formula">82.5 &times; 4 minutes = 330 minutes = 5 hours 30 minutes</span> ahead &rarr; <span class="note-formula">5:30 p.m.</span> in India!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Three Essential Components of Every Map</span>
          <p><strong>1. Distance (Scale)</strong> &nbsp;|&nbsp; <strong>2. Direction (North Arrow)</strong> &nbsp;|&nbsp; <strong>3. Symbols (Conventional Legend)</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — International Date Line (180&deg;)</span>
          <p>Crossing the <strong>180&deg; longitude</strong> (International Date Line in the Pacific Ocean) changes the calendar date by one full day!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Historical Indian Prime Meridian!</span>
          <p>Long before Greenwich (1884), ancient Indian astronomers measured longitudes from the <strong>Ujjain Prime Meridian (Madhya Rekha)</strong>!</p>
        </div>
      `,
      questions: [
        {
          text: "Which imaginary line at 0° divides the Earth into Northern and Southern Hemispheres?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Prime Meridian" },
            { id: "b", text: "Equator" },
            { id: "c", text: "Tropic of Cancer" },
            { id: "d", text: "International Date Line" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Equator (0° latitude) splits Earth equally into Northern and Southern Hemispheres.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Indian Standard Time (IST) is 5 hours and 30 minutes ahead of Greenwich Mean Time (GMT).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "IST uses the 82.5° E meridian: 82.5 x 4 minutes = 330 minutes = 5 hours 30 minutes ahead of GMT.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Earth rotates 15° of longitude in how much time?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "15 minutes" },
            { id: "b", text: "1 hour (60 minutes)" },
            { id: "c", text: "4 hours" },
            { id: "d", text: "24 hours" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "360° / 24 hours = 15° per hour (or 1° every 4 minutes).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL three essential components of a geographic map:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Distance (Scale)" },
            { id: "b", text: "Direction (North line)" },
            { id: "c", text: "Symbols (Legend)" },
            { id: "d", text: "Musical notation" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Distance/scale, direction, and conventional symbols are the three pillars of cartography.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Oceans and Continents",
      description:
        "Distribution of water and land; five oceans, seven continents, islands, marine life, and natural disasters like tsunamis.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Seen from space, Earth glows blue because nearly <strong>three-fourths (71%)</strong> of its surface is water and only <strong>29%</strong> is land. Chapter 2 maps the <strong>five great oceans</strong> and <strong>seven continents</strong>, explores India's island and Antarctic stations, and highlights why protecting ocean ecosystems is vital for all life.</p>

        <h2>2. Oceans & Continents Overview</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Ordered Largest to Smallest</th>
              <th>Notable Fact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>5 Oceans</strong></td>
              <td>Pacific &gt; Atlantic &gt; Indian &gt; Southern (Antarctic) &gt; Arctic</td>
              <td><strong>Indian Ocean</strong> is the only ocean named after a country (India)!</td>
            </tr>
            <tr>
              <td><strong>7 Continents</strong></td>
              <td>Asia &gt; Africa &gt; North America &gt; South America &gt; Antarctica &gt; Europe &gt; Australia</td>
              <td>Asia &amp; Europe together form the landmass <strong>Eurasia</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Geography Insights</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Why Are Oceans Called "Earth's Lungs" Too?</span>
          <p><strong>Explanation:</strong> Over <strong>half of Earth's oxygen</strong> is produced by tiny ocean plants (phytoplankton) and seaweeds—and oceans also drive rainfall through the water cycle!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — India's Scientific Stations in Antarctica</span>
          <p>India's research team operates scientific bases on icy Antarctica: <strong>Dakshin Gangotri</strong> (first, 1983), <strong>Maitri</strong>, and <strong>Bharati</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Tsunamis & Early Warning</span>
          <p>A <strong>tsunami</strong> is a series of giant ocean waves triggered by underwater earthquakes or volcanic eruptions (like the 2004 Indian Ocean tsunami). India now operates a high-tech Tsunami Early Warning System in the Indian Ocean.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Island vs Continent</span>
          <p>Greenland is the world's largest <strong>island</strong> (surrounded by water on all sides); <strong>Australia</strong> is the smallest continent!</p>
        </div>
      `,
      questions: [
        {
          text: "Which is the largest and deepest ocean on Earth?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Indian Ocean" },
            { id: "b", text: "Atlantic Ocean" },
            { id: "c", text: "Pacific Ocean" },
            { id: "d", text: "Arctic Ocean" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Pacific Ocean is both the largest and deepest ocean on Earth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "More than half of the Earth's surface (about 71%) is covered by water.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "About 71% of Earth's surface is water and ~29% is land.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pair names India's active scientific research stations in Antarctica?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Maitri and Bharati" },
            { id: "b", text: "Nalanda and Takshashila" },
            { id: "c", text: "Ganga and Kaveri" },
            { id: "d", text: "Aryabhata and Bhaskara" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Following Dakshin Gangotri, India's active Antarctic research stations are Maitri and Bharati.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL statements true about oceans and continents:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Asia is the largest continent by area and population." },
            { id: "b", text: "The Indian Ocean is named after India." },
            { id: "c", text: "Marine phytoplankton produce a huge share of Earth's oxygen." },
            { id: "d", text: "Australia is larger in area than Asia." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Asia is the largest continent, Australia is the smallest; the Indian Ocean is named after India, and ocean flora produce over half of Earth's oxygen.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Landforms and Life",
      description:
        "Three major landforms—mountains, plateaus, and plains—their formation, climate, livelihoods, and human resilience.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Earth's surface is shaped into towering peaks, flat elevated tables, and broad fertile valleys. Chapter 3 examines the three primary <strong>landforms</strong>—<strong>Mountains, Plateaus, and Plains</strong>—and how each shapes local farming, housing, minerals, and culture.</p>

        <h2>2. Comparing Mountains, Plateaus & Plains</h2>
        <table>
          <thead>
            <tr>
              <th>Landform</th>
              <th>Key Physical Features</th>
              <th>Main Occupations &amp; Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Mountains</strong></td>
              <td>High elevation, steep slopes, narrow summits (peaks &amp; ranges)</td>
              <td><strong>Terrace farming</strong>, herding, forestry, tourism; Himalayas, Alps, Andes</td>
            </tr>
            <tr>
              <td><strong>Plateaus</strong></td>
              <td>Elevated flat-topped tableland with steep sides</td>
              <td>Rich in <strong>minerals</strong> (iron, coal, gold) &amp; waterfalls; Deccan Plateau, Tibetan Plateau ("Roof of the World")</td>
            </tr>
            <tr>
              <td><strong>Plains</strong></td>
              <td>Low, flat/gently rolling fertile land formed by river silt (alluvium)</td>
              <td>Dense farming (rice, wheat), railways &amp; cities; Indo-Gangetic Plains</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Geography Cases</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Why Are River Plains the Most Densely Populated?</span>
          <p><strong>Answer:</strong> Flat terrain makes building roads, railways, and homes easy; fertile river silt yields abundant crops; and rivers supply water for irrigation and transport.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Terrace Farming in Mountains</span>
          <p>Mountain farmers cut step-like flat terraces into hillsides to hold rainwater and prevent fertile soil from washing down steep slopes!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Young vs Old Mountains</span>
          <p>The <strong>Himalayas</strong> are young fold mountains with sharp, jagged high peaks (Mt. Everest, Kanchenjunga), whereas the <strong>Aravalli Range</strong> is one of the world's oldest mountain ranges, worn down smooth over millions of years!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Storehouses of Minerals</span>
          <p><strong>Plateaus</strong> (like the Chota Nagpur &amp; Deccan Plateaus in India) are called <em>storehouses of minerals</em>!</p>
        </div>
      `,
      questions: [
        {
          text: "Which landform is known as a 'storehouse of minerals' because of rich deposits of coal, iron ore, and metals?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "River delta" },
            { id: "b", text: "Plateau" },
            { id: "c", text: "Sand dune" },
            { id: "d", text: "Glacier" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Plateaus (such as India's Chota Nagpur and Deccan Plateaus) are rich in mineral resources.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Aravalli Range in India is older and much more rounded by erosion than the young Himalayas.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Aravallis are ancient eroded mountains, while the Himalayas are geologically young with tall sharp peaks.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why do mountain farmers carve flat steps (terrace farming) on hillsides?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To slow rainwater runoff and prevent soil erosion while growing crops" },
            { id: "b", text: "To invite avalanches" },
            { id: "c", text: "To increase steepness" },
            { id: "d", text: "To stop plants from getting sunlight" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Terraces create flat soil plots that retain water and hold topsoil on steep slopes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct examples of landforms:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tibetan Plateau ('Roof of the World')" },
            { id: "b", text: "Indo-Gangetic Plains (fertile river plains)" },
            { id: "c", text: "Himalayas (young high mountains)" },
            { id: "d", text: "Atlantic Ocean (mountain range)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Tibetan Plateau, Indo-Gangetic Plains, and Himalayas are major landforms; the Atlantic is an ocean.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Timeline and Sources of History",
      description:
        "Measuring historical time (BCE/CE, centuries, millennia), archaeologists vs historians, and archaeological & literary sources.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>How do historians know what happened 4,500 years ago when nobody alive today was there? Chapter 4 explains how timelines count backward in <strong>BCE</strong> and forward in <strong>CE</strong>, and how <strong>archaeologists, epigraphists, and historians</strong> reconstruct the past from clues!</p>

        <h2>2. Historical Timelines (BCE & CE)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">BCE & CE Number-Line Rule (No Year Zero!)</span>
          <ul>
            <li><strong>BCE (Before Common Era, formerly BC):</strong> Counts <em>backward</em>—<span class="note-formula">2500 BCE</span> is OLDER than <span class="note-formula">500 BCE</span>!</li>
            <li><strong>CE (Common Era, formerly AD):</strong> Counts <em>forward</em>—<span class="note-formula">2026 CE</span> is NEWER than <span class="note-formula">1500 CE</span>.</li>
            <li><strong>Century &amp; Millennium:</strong> <span class="note-formula">10 years = 1 Decade</span> | <span class="note-formula">100 years = 1 Century</span> | <span class="note-formula">1,000 years = 1 Millennium</span>.</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Type of Historical Source</th>
              <th>Examples</th>
              <th>Who Studies It?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Archaeological (Material)</strong></td>
              <td>Pottery, stone tools, coins, monuments, seals, bones</td>
              <td>Archaeologists, Anthropologists, Numismatists (coins)</td>
            </tr>
            <tr>
              <td><strong>Inscriptions (Epigraphs)</strong></td>
              <td>Ashokan edicts carved on rocks/pillars, copper plates</td>
              <td>Epigraphists</td>
            </tr>
            <tr>
              <td><strong>Literary &amp; Oral</strong></td>
              <td>Vedas, epics, travelogues (Megasthenes, Xuanzang), folk songs</td>
              <td>Historians</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Timeline Math</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Years Between BCE and CE (Watch for No Year 0!)</span>
          <p><strong>Problem:</strong> How many years passed between <span class="note-formula">560 BCE</span> (approx. birth of Gautama Buddha) and <span class="note-formula">2025 CE</span>?</p>
          <p><strong>Solution:</strong> Because there is no year 0, add the two numbers and subtract 1: <span class="note-formula">560 + 2025 - 1 = 2,584 years</span>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Which Century Is Year 1857 CE?</span>
          <p><strong>Rule:</strong> Take the first two digits (18) and add 1 &rarr; <span class="note-formula">19th Century CE</span>! Similarly, <span class="note-formula">2026 CE</span> is in the <strong>21st Century CE</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Cross-Checking Sources</span>
          <p>Historians never rely on a single source; comparing an inscription with coins and foreign travellers' accounts confirms what really happened.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Don't Forget "1st Century"!</span>
          <p>Years 1 CE to 100 CE belong to the <strong>1st Century CE</strong>, so years 1901–2000 belong to the <strong>20th Century</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "Which year happened EARLIER in history?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2600 BCE" },
            { id: "b", text: "500 BCE" },
            { id: "c", text: "100 CE" },
            { id: "d", text: "1500 CE" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "In BCE, larger numbers represent older/earlier dates, so 2600 BCE occurred long before 500 BCE.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the Gregorian historical calendar, there is a Year 0 between 1 BCE and 1 CE.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "There is no Year 0; 1 BCE is followed immediately by 1 CE.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which century CE does the year 1947 CE belong to?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "19th Century CE" },
            { id: "b", text: "20th Century CE" },
            { id: "c", text: "21st Century CE" },
            { id: "d", text: "18th Century CE" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Years 1901 to 2000 belong to the 20th Century CE.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL examples of archaeological (material) sources of history:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ancient pottery and terracotta toys" },
            { id: "b", text: "Stone inscriptions and metal coins" },
            { id: "c", text: "Ruins of ancient buildings and tools" },
            { id: "d", text: "Modern weather apps" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Pottery, inscriptions, coins, tools, and ruins are physical archaeological remains studied to reconstruct history.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "India, That Is Bharat",
      description:
        "Origin and evolution of the names Sapta Sindhu, Bharatavarsha, Jambudvipa, Hind, and India; Article 1 of the Constitution.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Article 1 of the Indian Constitution begins with the words: <em>"India, that is Bharat, shall be a Union of States."</em> Where did the names <strong>Bharat</strong>, <strong>Jambudvipa</strong>, <strong>Hindustan</strong>, and <strong>India</strong> come from? Chapter 5 traces thousands of years of geography and history behind our nation's names!</p>

        <h2>2. Evolution of India's Historical Names</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Source / Origin</th>
              <th>Meaning / Region</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sapta Sindhu</strong></td>
              <td><em>Rigveda</em> (oldest Indian text)</td>
              <td>"Land of the Seven Rivers" (Indus &amp; its tributaries in NW India)</td>
            </tr>
            <tr>
              <td><strong>Bharatavarsha</strong></td>
              <td><em>Mahabharata</em>, <em>Vishnu Purana</em> &amp; Rigvedic Bharata clan</td>
              <td>Land of the Bharatas; entire Subcontinent from Himalayas to the southern ocean</td>
            </tr>
            <tr>
              <td><strong>Jambudvipa</strong></td>
              <td>Ancient Indian texts &amp; Emperor Ashoka's inscriptions</td>
              <td>"Island of the Jamun tree" — referring to the Indian subcontinent</td>
            </tr>
            <tr>
              <td><strong>Hind / India</strong></td>
              <td>Ancient Persians &amp; Greeks (<span class="note-formula">Sindhu &rarr; Hindhu &rarr; Indos &rarr; India</span>)</td>
              <td>Persians replaced 'S' with 'H' (<em>Hind</em>); Greeks dropped 'H' (<em>Indoi / India</em>)!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Textual Evidence</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — How "Sindhu" Became Both "India" and "Hindustan"!</span>
          <p><strong>Trace:</strong> Sanskrit river <strong>Sindhu</strong> &rarr; Ancient Persians pronounced 'S' as 'H' calling the region <strong>Hind / Hindu</strong> (later <em>Hindustan</em>) &rarr; Ancient Greeks learned it from Persians, dropped the initial 'H', writing <strong>Indos / India</strong>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Ancient Geographic Unity in the Vishnu Purana</span>
          <p>The <em>Vishnu Purana</em> describes <strong>Bharata</strong> clearly as the land lying <em>"north of the ocean and south of the snowy mountains (Himalayas)"</em>—showing Indians viewed the subcontinent as one cultural and geographic whole over 2,000 years ago!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Chinese Travellers' Name "Tianzhu"</span>
          <p>Chinese pilgrims like <strong>Xuanzang</strong> called India <strong>Tianzhu</strong> (derived from Sindhu/Hindu), also meaning "heavenly master" as the birthplace of Buddha.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Ashoka's Name for India</span>
          <p>Around 250 BCE, Emperor Ashoka used the name <strong>Jambudvipa</strong> in his stone inscriptions!</p>
        </div>
      `,
      questions: [
        {
          text: "From which Sanskrit river name did the names 'Hind' and 'India' originally evolve?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kaveri" },
            { id: "b", text: "Sindhu (Indus)" },
            { id: "c", text: "Narmada" },
            { id: "d", text: "Godavari" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Persians pronounced 'Sindhu' as 'Hind' and Greeks adapted it to 'Indos/India'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The ancient name 'Jambudvipa' was used in Emperor Ashoka's inscriptions to refer to the Indian subcontinent.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Ashoka used Jambudvipa ('island of the jamun tree') in his edicts around 250 BCE.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What does the Rigvedic term 'Sapta Sindhu' mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Seven Mountains" },
            { id: "b", text: "Land of the Seven Rivers" },
            { id: "c", text: "Seven Islands" },
            { id: "d", text: "Seven Seasons" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "'Sapta' means seven and 'Sindhu' means rivers—referring to the Indus river basin.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL historical names used for India in ancient texts and inscriptions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bharatavarsha" },
            { id: "b", text: "Jambudvipa" },
            { id: "c", text: "Sapta Sindhu" },
            { id: "d", text: "Mesopotamia" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Bharatavarsha, Jambudvipa, and Sapta Sindhu are historic names for India/Indian regions; Mesopotamia was ancient Iraq.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Beginnings of Indian Civilisation",
      description:
        "Harappan / Indus-Sarasvati Civilisation (2600–1900 BCE): town planning, drainage, Great Bath, Lothal dockyard, Dholavira, trade, and decline.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Around <strong>2600 BCE</strong>, along the fertile valleys of the <strong>Indus</strong> and ancient <strong>Sarasvati (Ghaggar–Hakra)</strong> rivers, flourished one of the world's most advanced Bronze Age urban cultures: the <strong>Harappan (Indus–Sarasvati) Civilisation</strong>! Chapter 6 takes us inside Mohenjo-daro, Harappa, Dholavira, Kalibangan, Rakhigarhi, and Lothal.</p>

        <h2>2. Key Harappan Cities & Achievements</h2>
        <table>
          <thead>
            <tr>
              <th>Site</th>
              <th>Modern Location</th>
              <th>Unique Highlight</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Harappa &amp; Mohenjo-daro</strong></td>
              <td>Punjab &amp; Sindh (Pakistan)</td>
              <td>Grid streets, Citadel &amp; Lower Town, covered brick drains, <strong>Great Bath</strong></td>
            </tr>
            <tr>
              <td><strong>Dholavira</strong></td>
              <td>Kachchh, Gujarat</td>
              <td>Three town divisions, giant stone rainwater <strong>reservoirs</strong>, Harappan signboard</td>
            </tr>
            <tr>
              <td><strong>Lothal</strong></td>
              <td>Gujarat</td>
              <td>World's oldest known brick <strong>tidal dockyard</strong> &amp; bead-making hub</td>
            </tr>
            <tr>
              <td><strong>Rakhigarhi &amp; Kalibangan</strong></td>
              <td>Haryana &amp; Rajasthan</td>
              <td>Largest Indian Harappan site (Rakhigarhi); ploughed agricultural fields (Kalibangan)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Archaeological Clues</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Urban Sanitation Engineering</span>
          <p><strong>Question:</strong> Why do archaeologists admire Harappan drainage systems?</p>
          <p><strong>Answer:</strong> Every house had bathrooms connected to sloping brick drains running neatly under grid streets, covered with removable stone slabs for cleaning—showing unmatched concern for public hygiene!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Trade, Seals & Standard Weights</span>
          <p>Harappan merchants used standardised cubical <strong>chert stone weights</strong> and carved <strong>steatite seals</strong> (depicting unicorns, bulls, and undeciphered script) to trade carnelian beads, cotton, and ivory by sea with <strong>Mesopotamia</strong> (called <em>Meluhha</em> in Mesopotamian records).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Why Did the Cities Decline (~1900 BCE)?</span>
          <p>Not because of a mythical foreign invasion, but due to <strong>climate change (weakening monsoons)</strong> and the drying up of the <strong>Sarasvati river</strong>, prompting people to shift toward smaller rural settlements in the Ganga plains.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember: Bronze Age, Not Iron!</span>
          <p>Harappans mastered <strong>copper and bronze</strong> tools—<strong>iron</strong> came much later!</p>
        </div>
      `,
      questions: [
        {
          text: "Which Harappan site in Gujarat is famous for its massive brick-lined tidal dockyard for maritime trade?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kalibangan" },
            { id: "b", text: "Lothal" },
            { id: "c", text: "Rakhigarhi" },
            { id: "d", text: "Banawali" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Lothal in Gujarat had a remarkable rectangular brick basin connected to river/sea tides serving as an ancient dockyard.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Harappan cities were built carefully on grid plans with covered brick street drains connected to household bathrooms.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Remarkable urban planning and underground brick drainage were hallmarks of Mohenjo-daro, Harappa, and Dholavira.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Harappan city in Kachchh (Gujarat) built large stone-lined rainwater reservoirs to survive dry climates?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dholavira" },
            { id: "b", text: "Harappa" },
            { id: "c", text: "Mohenjo-daro" },
            { id: "d", text: "Pataliputra" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Dholavira (a UNESCO World Heritage Site) featured ingenious water-harvesting channels and giant stone reservoirs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL items produced or traded by Harappan craftspeople:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Steatite seals with animal carvings" },
            { id: "b", text: "Carnelian beads and shell bangles" },
            { id: "c", text: "Woven cotton textiles and bronze tools" },
            { id: "d", text: "Plastic water bottles" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Harappans excelled in steatite seal carving, carnelian bead drilling, shell/bronze crafts, and early cotton weaving.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "India’s Cultural Roots",
      description:
        "Vedic wisdom, Upanishads, Buddhism, Jainism, tribal & folk traditions, and shared Indian values of truth, compassion, and ahimsa.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Like a giant banyan tree nourished by deep interconnected roots, Indian culture draws strength from ancient <strong>Vedic and Upanishadic</strong> insights, <strong>Buddhism</strong>, <strong>Jainism</strong>, and vibrant <strong>tribal and folk traditions</strong>! Chapter 7 traces these spiritual and philosophical streams.</p>

        <h2>2. Major Philosophical Traditions</h2>
        <table>
          <thead>
            <tr>
              <th>Tradition</th>
              <th>Key Texts / Founders</th>
              <th>Core Teachings</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Vedas &amp; Upanishads</strong></td>
              <td>4 Vedas (Rig, Yajur, Sama, Atharva); Upanishads</td>
              <td><em>Ekam sat vipra bahudha vadanti</em> (Truth is one, sages call it by many names); <em>Vasudhaiva Kutumbakam</em> (the world is one family)</td>
            </tr>
            <tr>
              <td><strong>Buddhism</strong></td>
              <td>Siddhartha Gautama (<strong>The Buddha</strong>)</td>
              <td>Overcoming suffering via the <strong>Eightfold Path</strong>, compassion (<em>karuna</em>), and non-violence (<em>ahimsa</em>); Sangha</td>
            </tr>
            <tr>
              <td><strong>Jainism</strong></td>
              <td>Vardhamana <strong>Mahavira</strong> (24th Tirthankara)</td>
              <td><strong>Ahimsa</strong> (non-violence to all life), <strong>Anekantavada</strong> (truth has many sides), <strong>Aparigraha</strong> (non-possession)</td>
            </tr>
            <tr>
              <td><strong>Folk &amp; Tribal Roots</strong></td>
              <td>Oral traditions across India</td>
              <td>Reverence for sacred groves, mountains, rivers, and animals; mutual enrichment with classical texts</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Concept Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Meaning of "Anekantavada"</span>
          <p><strong>Explanation:</strong> Remember the story of blind men touching different parts of an elephant? Jainism's <strong>Anekantavada</strong> teaches that truth has multiple perspectives—so we should listen respectfully to others' viewpoints instead of claiming only our view is absolute!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Common Ground Across Traditions</span>
          <p>Vedic, Buddhist, Jain, and tribal traditions all share deep respect for <strong>Ahimsa (non-harming)</strong>, truth, inner self-discipline, and harmony with nature.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — UNESCO Heritage: Vedic Chanting</span>
          <p>For over 3,000 years, Vedic hymns were preserved purely orally with exact pronunciation and rhythm—recognised by UNESCO as Intangible Cultural Heritage!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Terms</span>
          <p><strong>Ahimsa</strong> = Non-violence | <strong>Anekantavada</strong> = Many-sidedness of truth | <strong>Aparigraha</strong> = Non-attachment / living simply.</p>
        </div>
      `,
      questions: [
        {
          text: "Which Jain principle teaches that truth and reality have many aspects and should be viewed from multiple perspectives?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Anekantavada" },
            { id: "b", text: "Industrialisation" },
            { id: "c", text: "Cartography" },
            { id: "d", text: "Urbanisation" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Anekantavada ('many-sidedness') encourages open-minded respect for multiple perspectives of truth.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Ahimsa (non-violence towards all living beings) is a core principle shared across Jainism, Buddhism, and Vedic/Upanishadic teachings.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Ahimsa and compassion form a common ethical foundation across India's spiritual traditions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who founded Buddhism and taught the Noble Eightfold Path to overcome suffering?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Vardhamana Mahavira" },
            { id: "b", text: "Siddhartha Gautama (The Buddha)" },
            { id: "c", text: "Chanakya" },
            { id: "d", text: "Megasthenes" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Siddhartha Gautama attained enlightenment at Bodh Gaya and became the Buddha.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true facts about the Vedas and Upanishads:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The four Vedas are Rigveda, Yajurveda, Samaveda, and Atharvaveda." },
            { id: "b", text: "Vedic hymns were preserved accurately for millennia through oral chanting." },
            { id: "c", text: "Upanishads explore deep questions on truth, self, and unity of life." },
            { id: "d", text: "The Vedas were first printed on plastic sheets in 1990." },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "The four Vedas and Upanishads are ancient Indian philosophical/poetic works preserved orally long before writing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Unity in Diversity, or ‘Many in the Others’",
      description:
        "India's cultural diversity in food, textiles, festivals, and folk epics (Panchatantra, Ramayana, Mahabharata) woven into shared national unity.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Travel across India and you will hear hundreds of languages, taste thousands of regional dishes, and see distinct textile weaves—yet notice the <strong>same staple grains, shared harvest rhythms, draped garments like the sari, and beloved epics</strong> connecting every corner! Chapter 8 explains how diversity enriches unity.</p>

        <h2>2. Threads That Unite India's Diversity</h2>
        <table>
          <thead>
            <tr>
              <th>Cultural Area</th>
              <th>Diversity (Many Forms)</th>
              <th>Underlying Unity (Shared Roots)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Food for All</strong></td>
              <td>Idli-dosa, dal-baati, dhokla, momos, fish curry</td>
              <td>Shared staples (rice, wheat, millets, pulses) &amp; spices (turmeric, ginger, cumin, cardamom)</td>
            </tr>
            <tr>
              <td><strong>Textiles &amp; Dress</strong></td>
              <td>Banarasi, Kanjeevaram, Patola, Pochampally, Muga silk</td>
              <td>Unstitched draped garments like the <strong>sari</strong> and <strong>dhoti</strong> adapted to local climates</td>
            </tr>
            <tr>
              <td><strong>Festivals</strong></td>
              <td>Pongal, Makar Sankranti, Lohri, Bihu, Uttarayan</td>
              <td>Same mid-January solar/harvest celebration across states</td>
            </tr>
            <tr>
              <td><strong>Stories &amp; Epics</strong></td>
              <td>Hundreds of regional &amp; tribal folk retellings</td>
              <td><em>Panchatantra</em>, <em>Ramayana</em>, and <em>Mahabharata</em> shared from Kashmir to Kanyakumari</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Cultural Reflection</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Why Did Sri Aurobindo Call Diversity Essential?</span>
          <p><strong>Insight:</strong> Uniformity (everyone forced to be identical) is dull and weak; <strong>unity in diversity</strong> lets every region's language, art, and wisdom flourish while standing together as one nation!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — The Sari: One Garment, Dozens of Drapes!</span>
          <p>Whether draped in Gujarati, Bengali, Marathi (<em>nauvari</em>), or Tamil style, the single unstitched sari demonstrates unity of concept with regional creativity.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Global Reach of Panchatantra</span>
          <p>The Sanskrit animal fables of the <em>Panchatantra</em> travelled across Asia, the Middle East, and Europe, inspiring over 200 translations!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember!</span>
          <p>India's diversity is not a weakness—it is our greatest strength, like colourful threads woven into one strong tapestry!</p>
        </div>
      `,
      questions: [
        {
          text: "Which statement best captures the idea of 'Unity in Diversity' in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Everyone must speak only one language and eat one dish" },
            { id: "b", text: "Different regions have unique customs, foods, and languages yet share deep cultural bonds and national unity" },
            { id: "c", text: "States never share festivals or stories" },
            { id: "d", text: "Diversity divides people automatically" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Unity in diversity celebrates regional uniqueness alongside shared values, staples, stories, and brotherhood.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Makar Sankranti, Pongal, Lohri, and Magh Bihu celebrate the same winter harvest season in different styles across India.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Every January, states across India celebrate the harvest and Sun's northward journey under regional festival names.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which ancient Indian collection of animal fables was translated into over 200 versions worldwide?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Panchatantra" },
            { id: "b", text: "Arthashastra" },
            { id: "c", text: "Charaka Samhita" },
            { id: "d", text: "Sulba Sutras" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Panchatantra's wise fables spread globally across dozens of languages and cultures.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL examples of shared cultural elements linking Indian states:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Common staple grains and spices like rice, pulses, and turmeric" },
            { id: "b", text: "Unstitched draped garments like the sari and dhoti" },
            { id: "c", text: "Regional adaptations of the Ramayana and Mahabharata" },
            { id: "d", text: "Identical climate in Ladakh and Kerala" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Staples/spices, draped textiles, and shared epics unite regions even though climates differ vastly between Ladakh and Kerala.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Family and Community",
      description:
        "Joint and nuclear families, family values (dharma/kartavya), interdependence, and community solidarity (RWAs, village cooperatives).",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>No human being grows up completely alone! From parents and grandparents who care for us at home to neighbours, farmers, sanitation workers, and teachers in our neighbourhood, Chapter 9 explores how <strong>families and communities</strong> support one another through cooperation and shared responsibility.</p>

        <h2>2. Family Types & Community Ties</h2>
        <table>
          <thead>
            <tr>
              <th>Structure</th>
              <th>Who Lives Together</th>
              <th>Key Strengths</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Joint Family</strong></td>
              <td>Grandparents, parents, children, uncles, aunts, cousins</td>
              <td>Shared childcare &amp; eldercare, rich traditions, shared chores</td>
            </tr>
            <tr>
              <td><strong>Nuclear Family</strong></td>
              <td>Parents and their children</td>
              <td>Close bonding, flexibility for jobs/schooling, shared household duties</td>
            </tr>
            <tr>
              <td><strong>Community</strong></td>
              <td>Neighbours, village/town groups, RWAs, self-help groups</td>
              <td>Water conservation, festival celebrations, disaster relief, shared parks</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Civic Values</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Halma Tradition in Madhya Pradesh (Bhil Community)</span>
          <p><strong>Story:</strong> In Jhabua (MP), the Bhil community practises <strong>Halma</strong>—everyone gathers voluntarily to dig rainwater ponds and plant thousands of trees together, helping each other without expecting payment!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Urban Community Support</span>
          <p>In cities, <strong>Resident Welfare Associations (RWAs)</strong> unite apartment neighbours to manage waste segregation, security, rainwater harvesting, and park cleanliness.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Responsibility at Home</span>
          <p>Helping pack tiffins, keeping study areas tidy, listening to elders, and caring for younger siblings build empathy and family harmony.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember "Halma"!</span>
          <p><strong>Halma</strong> is the traditional community-help practice of the <strong>Bhil</strong> tribe in Madhya Pradesh for shared work and water conservation.</p>
        </div>
      `,
      questions: [
        {
          text: "A family consisting of grandparents, parents, uncles, aunts, and cousins living together is called a:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nuclear family" },
            { id: "b", text: "Joint family" },
            { id: "c", text: "Single-member household" },
            { id: "d", text: "Municipality" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A joint family includes multiple generations and extended relatives living under one roof.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Communities are interconnected networks where families support one another during festivals, water scarcity, and emergencies.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Mutual support and collective problem-solving lie at the heart of strong communities.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is 'Halma' practised by the Bhil community in Madhya Pradesh?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A traditional community effort where villagers voluntarily work together on water conservation and planting trees" },
            { id: "b", text: "A solo video game" },
            { id: "c", text: "An urban traffic fine" },
            { id: "d", text: "A banking tax" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Through Halma, communities unite voluntarily to solve water crises and reforest hills.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL examples of healthy community participation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Organising neighbourhood clean-up and tree-planting drives" },
            { id: "b", text: "Helping elderly neighbours during illness or emergencies" },
            { id: "c", text: "Following Resident Welfare Association waste-sorting rules" },
            { id: "d", text: "Dumping household garbage outside a neighbour's gate" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Cleanliness drives, helping elders, and sorting waste build cooperative, caring neighbourhoods.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Governance",
      description:
        "Why rules and government exist; three organs (Legislature, Executive, Judiciary), three tiers (Local, State, Central), and Grassroots Democracy.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Imagine roads without traffic rules or schools without schedules—chaos would follow! <strong>Governance</strong> is the system of making rules (laws), putting them into action, and ensuring fairness for every citizen. Chapter 10 explains the <strong>three organs of government</strong>, <strong>three levels of government in India</strong>, and why <strong>democracy</strong> means rule by the people.</p>

        <h2>2. Three Organs & Three Levels of Government</h2>
        <table>
          <thead>
            <tr>
              <th>Organ of Government</th>
              <th>Primary Function</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Legislature</strong></td>
              <td>Makes and updates laws</td>
              <td>Parliament (Lok Sabha &amp; Rajya Sabha) &amp; State Vidhan Sabhas</td>
            </tr>
            <tr>
              <td><strong>Executive</strong></td>
              <td>Implements/enforces laws and runs public services</td>
              <td>Prime Minister, Chief Ministers, Ministers, Police, Civil Servants</td>
            </tr>
            <tr>
              <td><strong>Judiciary</strong></td>
              <td>Settles disputes, punishes lawbreakers, protects rights</td>
              <td>Supreme Court, High Courts, District Courts</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Three Tiers (Levels) of Indian Government</span>
          <ol>
            <li><strong>Local Government:</strong> Villages (Panchayats) &amp; Cities (Municipalities) — solves immediate daily issues.</li>
            <li><strong>State Government:</strong> Police, state highways, state schools &amp; health across a state.</li>
            <li><strong>Central / Union Government:</strong> National defence, railways, foreign affairs, currency across all India.</li>
          </ol>
        </div>

        <h2>3. Solved Examples & Civic Reasoning</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Checks and Balances</span>
          <p><strong>Question:</strong> Why shouldn't one single person make laws, enforce them, AND act as judge?</p>
          <p><strong>Answer:</strong> Separating <strong>Legislature, Executive, and Judiciary</strong> prevents misuse of absolute power—each organ keeps watch ("checks and balances") so citizens' rights stay protected!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Representative Democracy</span>
          <p>In a country of 1.4 billion citizens, everyone cannot sit in one hall to vote on every law—so adult citizens (18+) elect <strong>representatives</strong> (MLAs and MPs) to speak and decide on their behalf!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Dr. A.P.J. Abdul Kalam's Motto</span>
          <p><strong>"Satyameva Jayate"</strong> (Truth alone triumphs) is India's national motto, while the Supreme Court's motto is <em>"Yato Dharmastato Jayah"</em> (Where there is dharma/righteousness, there is victory).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Direct vs Representative Democracy</span>
          <p><strong>Gram Sabha</strong> in a village is <em>direct</em> democracy (all adult villagers attend directly), whereas Parliament/Assemblies are <em>representative</em> democracy!</p>
        </div>
      `,
      questions: [
        {
          text: "Which organ of government has the primary responsibility to interpret laws, settle disputes, and ensure justice?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Legislature" },
            { id: "b", text: "Executive" },
            { id: "c", text: "Judiciary" },
            { id: "d", text: "Post Office" },
          ],
          correctAnswers: ["c"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Judiciary (courts) resolves disputes, ensures fair trials, and safeguards constitutional rights.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Separating the Legislature, Executive, and Judiciary helps provide checks and balances against misuse of power.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Separation of powers ensures no single branch holds unchecked authority.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which level of government handles national defence, currency, and foreign affairs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gram Panchayat" },
            { id: "b", text: "Central (Union) Government" },
            { id: "c", text: "Ward Committee" },
            { id: "d", text: "Block Samiti" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Defence, railways, currency, and foreign relations are managed at the national level by the Central/Union Government.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL the three organs of government:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Legislature (law-making)" },
            { id: "b", text: "Executive (law-implementing)" },
            { id: "c", text: "Judiciary (justice & dispute resolution)" },
            { id: "d", text: "Monopoly (private business)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Legislature, Executive, and Judiciary are the three democratic organs of government.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Local Government in Rural Areas",
      description:
        "Panchayati Raj three-tier system (Gram Panchayat, Panchayat Samiti, Zila Parishad), Gram Sabha, Sarpanch, and Child-Friendly Panchayats.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>If a village handpump breaks or a school road needs repair, people shouldn't have to travel all the way to the state capital! India's <strong>Panchayati Raj System</strong> brings democracy directly to villages so local residents solve local problems themselves.</p>

        <h2>2. Three-Tier Panchayati Raj Structure</h2>
        <table>
          <thead>
            <tr>
              <th>Tier / Level</th>
              <th>Body Name</th>
              <th>Key Role &amp; Leaders</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Village Level</strong></td>
              <td><strong>Gram Panchayat</strong> (accountable to <strong>Gram Sabha</strong>)</td>
              <td>Elected head: <strong>Sarpanch / Pradhan</strong>; handles local roads, drinking water, streetlights, primary schools, sanitation</td>
            </tr>
            <tr>
              <td><strong>2. Block Level</strong></td>
              <td><strong>Panchayat Samiti</strong> (Janpad Panchayat)</td>
              <td>Links village panchayats across a development block; coordinates bigger schemes</td>
            </tr>
            <tr>
              <td><strong>3. District Level</strong></td>
              <td><strong>Zila Parishad</strong></td>
              <td>Top rural tier overseeing district-wide rural funds and planning</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Real Inspiring Cases</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Gram Sabha vs Gram Panchayat</span>
          <p><strong>Distinction:</strong> The <strong>Gram Sabha</strong> is the general assembly of <em>ALL adult voters (18+)</em> in a village. The <strong>Gram Panchayat</strong> is the smaller <em>elected council</em> (Sarpanch + Ward Panchs) that executes decisions and answers to the Gram Sabha!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Bal Sabha & Child-Friendly Panchayats</span>
          <p>Across states like Rajasthan (<em>Bal Panchayats</em>) and Maharashtra (<em>Sangkhu Radhu Khandu</em> / Sikkim), children participate in Bal Sabhas to raise issues like fixing school boundary walls, banning child labour, and building playgrounds!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Women's Representation</span>
          <p>At least <strong>one-third (33%)</strong> (and up to 50% in many states) of seats in Panchayats are reserved for women, empowering remarkable women Sarpanches across India!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Three Tiers in Order</span>
          <p><strong>Village:</strong> Gram Panchayat &rarr; <strong>Block:</strong> Panchayat Samiti &rarr; <strong>District:</strong> Zila Parishad!</p>
        </div>
      `,
      questions: [
        {
          text: "What is the general meeting of ALL adult registered voters (18+) of a village called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Zila Parishad" },
            { id: "b", text: "Gram Sabha" },
            { id: "c", text: "Lok Sabha" },
            { id: "d", text: "Municipal Corporation" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Every adult voter in the village is a member of the Gram Sabha, which reviews the work of the Gram Panchayat.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Zila Parishad operates at the district level as the highest tier of the Panchayati Raj system.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The three tiers are Gram Panchayat (village), Panchayat Samiti (block), and Zila Parishad (district).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who is the elected head of a Gram Panchayat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mayor" },
            { id: "b", text: "Sarpanch (Pradhan)" },
            { id: "c", text: "Governor" },
            { id: "d", text: "Chief Justice" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The Sarpanch (or Pradhan) heads the elected Gram Panchayat council.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL functions typically handled by a Gram Panchayat:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Maintaining village roads, streetlights, and drinking water sources" },
            { id: "b", text: "Keeping birth and death records and supporting local schools" },
            { id: "c", text: "Improving village sanitation and drainage" },
            { id: "d", text: "Printing India's currency notes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Local roads, water, sanitation, and local registries belong to the Gram Panchayat; currency is printed at the national Union level.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Local Government in Urban Areas",
      description:
        "Urban local bodies (Mahanagar Nigam, Nagar Palika, Nagar Panchayat), Ward Committees, Mayor, Municipal Commissioner, and civic duties.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Just as villages have Panchayats, India's growing towns and cities need clean drinking water, garbage collection, streetlights, parks, and fire services. Chapter 12 explains <strong>Urban Local Bodies (ULBs)</strong>—how cities of different sizes govern themselves and how citizens partner with them!</p>

        <h2>2. Three Types of Urban Local Bodies</h2>
        <table>
          <thead>
            <tr>
              <th>City / Town Size</th>
              <th>Urban Local Body</th>
              <th>Key Functionaries</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Large Cities (&gt;10 lakh population, e.g., Mumbai, Delhi, Chennai)</td>
              <td><strong>Municipal Corporation (Mahanagar Nigam)</strong></td>
              <td>Elected <strong>Mayor</strong> &amp; Councillors + Appointed <strong>Municipal Commissioner</strong></td>
            </tr>
            <tr>
              <td>Medium Cities / Towns (1–10 lakh)</td>
              <td><strong>Municipal Council (Nagar Palika)</strong></td>
              <td>Elected Chairperson &amp; Ward Councillors</td>
            </tr>
            <tr>
              <td>Smaller Towns transitioning from rural to urban</td>
              <td><strong>Nagar Panchayat</strong></td>
              <td>Elected members managing town infrastructure</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Civic Partnership</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — How Urban Local Bodies Raise Funds</span>
          <p><strong>Sources of Revenue:</strong> Property tax, water charges, trade licence fees, parking/market fees, and grants from the State Government.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Indore's Cleanliness Success (Citizen + Municipality)</span>
          <p>Indore repeatedly ranked India's cleanest city because residents actively segregated household waste into wet, dry, and hazardous bins alongside the Municipal Corporation's door-to-door collection!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Wards & Ward Committees</span>
          <p>Cities are divided into smaller neighbourhoods called <strong>Wards</strong>, each electing a Ward Councillor and forming Ward Committees to report broken drains, potholes, or stray animal issues quickly.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Oldest Municipal Corporation in India</span>
          <p>The <strong>Greater Chennai Corporation</strong> (established in <strong>1688</strong> as Madras Corporation) is India's oldest municipal institution!</p>
        </div>
      `,
      questions: [
        {
          text: "Which urban local body governs very large cities with a population above 10 lakhs (1 million)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gram Panchayat" },
            { id: "b", text: "Municipal Corporation (Mahanagar Nigam)" },
            { id: "c", text: "Panchayat Samiti" },
            { id: "d", text: "Nagar Panchayat" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Large metropolitan cities are governed by a Municipal Corporation (Mahanagar Nigam).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Greater Chennai Corporation (founded in 1688) is the oldest municipal corporation in India.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Established in 1688 as Madras Corporation, it is India's oldest municipal body.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is a large city divided into smaller areas called 'Wards'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To make elections, local representation, and civic service delivery manageable" },
            { id: "b", text: "To stop people from visiting other streets" },
            { id: "c", text: "To replace state governments" },
            { id: "d", text: "To build walls around houses" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Dividing a city into wards ensures every neighbourhood elects a Ward Councillor and resolves civic issues efficiently.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL public services managed by urban municipalities:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Garbage collection, drainage, and public sanitation" },
            { id: "b", text: "Streetlights, local parks, and drinking water supply" },
            { id: "c", text: "Property tax collection and building permits" },
            { id: "d", text: "Signing international peace treaties" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Sanitation, water, streetlights, parks, and local property taxes belong to urban local bodies; international treaties belong to the Union Government.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Value of Work",
      description:
        "Economic (income-earning) vs Non-economic (unpaid care, volunteering, seva) activities, payment in money vs kind, and dignity of labour.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>A shopkeeper sells groceries for money, while a grandmother cooks lunch lovingly for her grandchildren or a youth volunteer teaches street children for free. Does unpaid work have value? <strong>YES—enormous value!</strong> Chapter 13 distinguishes <strong>Economic</strong> and <strong>Non-Economic</strong> activities and highlights the dignity of every honest task.</p>

        <h2>2. Economic vs Non-Economic Activities</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Definition</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Economic Activities</strong></td>
              <td>Work done to earn money or livelihood (salary, wage, fee, profit, or payment in kind)</td>
              <td>Teacher in school, tailor stitching shirts, doctor in clinic, farmer selling harvest</td>
            </tr>
            <tr>
              <td><strong>Non-Economic Activities</strong></td>
              <td>Work done out of love, care, gratitude, duty, or community service (no money expected)</td>
              <td>Parents cooking for family, <em>langar / seva</em> at a temple or gurudwara, tree-planting volunteers (<em>Van Mahotsav</em>)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Case Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Same Action, Different Category!</span>
          <p><strong>Problem:</strong> Chef Kavita cooks meals at a busy restaurant, and at home she cooks dinner for her son. Classify both!</p>
          <p><strong>Solution:</strong> Cooking at the restaurant earns a salary &rarr; <strong>Economic activity</strong>. Cooking for her son out of parental love &rarr; <strong>Non-economic activity</strong>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Payment in Kind vs Salary</span>
          <p><strong>Modes of Earning:</strong> Salaried employees receive fixed monthly <strong>salary</strong>; daily workers earn <strong>wages</strong>; professionals (lawyers, tutors) earn a <strong>fee</strong>; sometimes farm helpers receive bags of grain—called <strong>payment in kind</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Swachh Bharat & Community Seva</span>
          <p>Volunteering in community cleanliness drives or serving meals at a community kitchen (<em>langar / prasad</em>) builds social harmony and deserves deep respect.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">"Non-Economic" Does NOT Mean "Unimportant"!</span>
          <p>Unpaid family care and community <em>seva</em> hold society together—they simply aren't measured in rupees!</p>
        </div>
      `,
      questions: [
        {
          text: "Which of the following is an example of a NON-ECONOMIC activity?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A tailor stitching school uniforms for customers for ₹400 each" },
            { id: "b", text: "A father helping his daughter with maths homework out of care" },
            { id: "c", text: "A bus driver earning a monthly salary" },
            { id: "d", text: "A shopkeeper selling stationery" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Helping family members or volunteering without expecting money is a non-economic activity driven by affection and care.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Non-economic activities have zero value to families and society because no money is paid for them.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Non-economic activities such as parenting, eldercare, and community seva are priceless and vital for human well-being.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When a farm worker receives bags of rice or wheat instead of cash for helping during harvest, this is called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Payment in kind" },
            { id: "b", text: "Taxation" },
            { id: "c", text: "Volunteering" },
            { id: "d", text: "Bank loan" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Receiving goods/produce as compensation for work is termed payment in kind (still an economic activity!).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL examples of economic (income-earning) activities:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A nurse working at a hospital for a salary" },
            { id: "b", text: "A farmer selling vegetables in the mandi" },
            { id: "c", text: "A carpenter making and selling wooden chairs" },
            { id: "d", text: "A student cleaning her own study table" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Nurse, farmer selling crops, and carpenter earn income; cleaning one's own desk is personal/non-economic.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Economic Activities Around Us",
      description:
        "Three sectors of the economy—Primary (agriculture/mining), Secondary (manufacturing/processing), Tertiary (services)—and Amul dairy cooperative case study.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Trace a glass of milk, a cotton T-shirt, or a wooden notebook back to its origins! Every product passes through three interconnected economic sectors: <strong>Primary</strong> (extracting from nature), <strong>Secondary</strong> (transforming into finished goods), and <strong>Tertiary</strong> (transporting, selling, banking, and serving). Chapter 14 also celebrates India's famous <strong>AMUL Milk Cooperative</strong>!</p>

        <h2>2. The Three Sectors of Economic Activity</h2>
        <table>
          <thead>
            <tr>
              <th>Sector</th>
              <th>What It Does</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Primary Sector</strong></td>
              <td>Extracts or harvests raw materials directly from nature</td>
              <td>Farming, dairy herding, fishing, forestry, mining coal/iron</td>
            </tr>
            <tr>
              <td><strong>Secondary Sector</strong></td>
              <td>Processes raw materials into finished/semi-finished goods (manufacturing &amp; construction)</td>
              <td>Spinning cotton into cloth, making butter/cheese from milk, baking bread, building houses</td>
            </tr>
            <tr>
              <td><strong>Tertiary Sector (Service)</strong></td>
              <td>Supports both primary &amp; secondary sectors and serves consumers directly</td>
              <td>Transport trucks, retail shops, banks, teachers, doctors, software &amp; telecom</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Interdependence</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — The AMUL Cooperative Story (Anand, Gujarat)</span>
          <p><strong>Story:</strong> In 1946, dairy farmers in Anand (Gujarat) were exploited by middlemen paying unfair prices for perishable milk. Guided by <strong>Sardar Vallabhbhai Patel</strong>, <strong>Tribhuvandas Patel</strong>, and <strong>Dr. Verghese Kurien</strong>, farmers formed a <strong>cooperative</strong>—collecting milk themselves (Primary), processing butter/ghee/milk powder in farmer-owned factories (Secondary), and transporting &amp; selling nationwide (Tertiary)!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — From Cotton Boll to T-Shirt</span>
          <p>Growing cotton on farms = <strong>Primary</strong> &rarr; Spinning yarn &amp; stitching T-shirts in textile mills = <strong>Secondary</strong> &rarr; Trucking &amp; selling T-shirts in a store = <strong>Tertiary</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Why Sectors Depend on Each Other</span>
          <p>A factory (Secondary) cannot make bread without wheat from farmers (Primary) or deliver loaves to shops without trucks and shops (Tertiary)!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Distinction</span>
          <p><strong>Milking a cow</strong> = Primary; <strong>making cheese/butter in a plant</strong> = Secondary; <strong>selling milk cartons in a shop</strong> = Tertiary!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Exploring Society Class 6 — Civics & Economics Rapid Sheet",
          description: "Quick summary of Government organs, Panchayati Raj, Urban bodies, and 3 economic sectors.",
          htmlContent: `
            <h2>Class 6 Civics & Economics Quick Sheet</h2>
            <ul>
              <li><strong>3 Organs:</strong> Legislature (makes laws), Executive (enforces), Judiciary (interprets/justice).</li>
              <li><strong>Rural 3 Tiers:</strong> Gram Panchayat &rarr; Panchayat Samiti &rarr; Zila Parishad.</li>
              <li><strong>Urban Bodies:</strong> Municipal Corporation (&gt;10L), Municipal Council, Nagar Panchayat.</li>
              <li><strong>3 Economic Sectors:</strong> Primary (nature), Secondary (factories/processing), Tertiary (services).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which economic sector involves extracting or harvesting raw resources directly from nature, such as farming, fishing, and mining?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Primary sector" },
            { id: "b", text: "Secondary sector" },
            { id: "c", text: "Tertiary sector" },
            { id: "d", text: "Quaternary sector" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Agriculture, dairy farming, fishing, forestry, and mining form the Primary sector.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Turning raw sugarcane into jaggery and sugar inside a processing mill belongs to the Secondary sector.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Processing raw agricultural products into finished manufactured goods is a Secondary sector activity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In which town in Gujarat did dairy farmers unite to build the famous AMUL milk cooperative?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Surat" },
            { id: "b", text: "Anand" },
            { id: "c", text: "Rajkot" },
            { id: "d", text: "Porbandar" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Anand Milk Union Limited (AMUL) began in Anand, Gujarat, transforming India into the world's largest milk producer.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL activities that belong to the Tertiary (Service) sector:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Truck driver transporting apples from Himachal to Delhi" },
            { id: "b", text: "Doctor treating patients at a clinic" },
            { id: "c", text: "Banker helping farmers open savings accounts" },
            { id: "d", text: "Miner digging iron ore from the earth" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Transport, healthcare, and banking provide services (Tertiary); mining iron ore is Primary.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
