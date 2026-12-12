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
        <p>How does a ship captain in the middle of the ocean or a pilot flying above thick clouds know their exact location? Using an invisible coordinate grid of <strong>Latitudes</strong> and <strong>Longitudes</strong>! Chapter 1 explains the three essential components of maps, Earth's coordinate grid, heat zones, and how longitude determines local time and <strong>Indian Standard Time (IST)</strong>.</p>
        <ul>
          <li>Compare <strong>parallels of latitude</strong> and <strong>meridians of longitude</strong> using 0&deg; reference lines.</li>
          <li>Apply the three pillars of cartography: <strong>Distance (Scale), Direction, and Symbols</strong>.</li>
          <li>Calculate local time differences from longitude (<span class="note-formula">15&deg; = 1 hour</span>; <span class="note-formula">1&deg; = 4 minutes</span>) and explain <strong>IST (UTC+5:30)</strong>.</li>
        </ul>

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
              <td>Parallel; never meet; shrink towards poles (90&deg;N, 90&deg;S)</td>
              <td>All equal length; meet at both poles (0&deg; to 180&deg; E/W)</td>
            </tr>
            <tr>
              <td>Special Lines</td>
              <td>Tropic of Cancer (23.5&deg;N, passes through India!), Tropic of Capricorn (23.5&deg;S)</td>
              <td>82.5&deg; E (IST Meridian) &amp; 180&deg; (International Date Line)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Earth's Rotation & Time Math</span>
          <p>Earth rotates West-to-East through <span class="note-formula">360&deg;</span> in <span class="note-formula">24 hours</span> &rarr; <span class="note-formula">15&deg; per hour</span> (or <span class="note-formula">1&deg; every 4 minutes</span>).</p>
          <p><strong>Indian Standard Time (IST):</strong> Based on <span class="note-formula">82.5&deg; E</span> meridian (near Prayagraj/Mirzapur): <span class="note-formula">82.5 &divide; 15 = 5 hours 30 minutes ahead of GMT/UTC</span> (<span class="note-formula">UTC+5:30</span>).</p>
        </div>

        <h2>3. Solved Examples & Map Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Calculating Time from Longitude</span>
          <p><strong>Problem:</strong> When it is <span class="note-formula">12:00 noon</span> in London (0&deg; Greenwich), what is the time in India (<span class="note-formula">IST = 82.5&deg; E</span>) and at <span class="note-formula">30&deg; W</span>?</p>
          <p><strong>Solution:</strong> Moving <strong>East adds time</strong>: <span class="note-formula">82.5 &times; 4 minutes = 330 minutes = 5 hours 30 minutes</span> ahead &rarr; <span class="note-formula">5:30 p.m.</span> in India! Moving <strong>West subtracts time</strong>: <span class="note-formula">30 &divide; 15 = 2 hours</span> behind &rarr; <span class="note-formula">10:00 a.m.</span> at 30&deg; W!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Three Essential Components of Every Map</span>
          <p><strong>1. Distance (Scale:</strong> e.g. <span class="note-formula">1 cm = 10 km</span>, so 4.5 cm on map = 45 km on ground) &nbsp;|&nbsp; <strong>2. Direction (Cardinal N, S, E, W &amp; Intermediate NE, SE, SW, NW)</strong> &nbsp;|&nbsp; <strong>3. Symbols (Conventional Legend</strong> used worldwide for rivers, railways, temples, post offices).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — International Date Line (180&deg;)</span>
          <p>Crossing the <strong>180&deg; longitude</strong> (International Date Line zig-zagging across the Pacific Ocean to avoid splitting island nations) changes the calendar date by one full day!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Historical Indian Prime Meridian &amp; East/West Rule</span>
          <ul>
            <li>Long before Greenwich (1884), ancient Indian astronomers measured longitudes from the <strong>Ujjain Prime Meridian (Madhya Rekha)</strong>!</li>
            <li><strong>East Gain Add (EGA):</strong> Places East of Greenwich are <em>ahead</em> in time; places West are <em>behind</em>!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Locating Places — Coordinates, Map Scale & IST Sheet",
          description: "Quick reference for Latitude vs Longitude, 3 map components, and IST time formula.",
          htmlContent: `
            <h2>Maps &amp; Coordinates Quick Sheet</h2>
            <ul>
              <li><strong>Equator:</strong> 0&deg; Latitude | <strong>Prime Meridian:</strong> 0&deg; Longitude (Greenwich; historically Ujjain in India).</li>
              <li><strong>Rotation &amp; Time:</strong> <span class="note-formula">15&deg; = 1 hr</span> | <span class="note-formula">1&deg; = 4 min</span> | <strong>IST (82.5&deg; E):</strong> <span class="note-formula">GMT + 5 hr 30 min</span>.</li>
              <li><strong>3 Map Pillars:</strong> Distance (Scale), Direction, Conventional Symbols.</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "When it is 12:00 noon in London (0° Prime Meridian), what is the local time at 30° W longitude?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10:00 a.m." },
            { id: "b", text: "2:00 p.m." },
            { id: "c", text: "5:30 p.m." },
            { id: "d", text: "8:00 a.m." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Earth rotates 15° per hour. Moving West subtracts time: 30° ÷ 15° = 2 hours behind London, so 12:00 noon - 2 hours = 10:00 a.m.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which special parallel of latitude at 23.5° N passes across India, and which historic Indian city served as an ancient Prime Meridian (Madhya Rekha)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tropic of Capricorn; Kanyakumari" },
            { id: "b", text: "Tropic of Cancer; Ujjain" },
            { id: "c", text: "Arctic Circle; Varanasi" },
            { id: "d", text: "Equator; Prayagraj" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "The Tropic of Cancer (23.5° N) passes directly through India, and ancient Indian astronomers measured longitudes from the Ujjain Prime Meridian (Madhya Rekha).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "On a map with scale 1 cm = 10 km, two towns are 4.5 cm apart. What is their ground distance, and what happens when travellers cross the 180° International Date Line?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "45 km; the calendar date changes by one full day" },
            { id: "b", text: "450 km; time stops for 12 hours" },
            { id: "c", text: "14.5 km; latitude becomes zero" },
            { id: "d", text: "4.5 km; only the month changes" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "4.5 cm × 10 km/cm = 45 km; crossing the 180° International Date Line shifts the calendar date by one full day.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Meridians of longitude are parallel circles that shrink in size toward the poles and never meet each other.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Parallels of latitude shrink toward the poles and never meet; meridians of longitude are equal half-circles that all converge at the North and South Poles.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Earth's coordinate grid and time zones:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Earth rotates West-to-East by 1° of longitude every 4 minutes" },
            { id: "b", text: "India's IST meridian (82.5° E) passes near Prayagraj/Mirzapur" },
            { id: "c", text: "Under the East-Gain-Add rule, places East of Greenwich are ahead in time" },
            { id: "d", text: "The Equator divides Earth into Eastern and Western Hemispheres" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; the Equator divides Earth into Northern and Southern Hemispheres (while the Prime Meridian divides East and West).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Oceans and Continents",
      description:
        "Distribution of water and land; five oceans, seven continents, islands, marine life, and natural disasters like tsunamis.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Seen from space, Earth glows blue because nearly <strong>three-fourths (71%)</strong> of its surface is water and only <strong>29%</strong> is land. Chapter 2 maps the <strong>five great oceans</strong> and <strong>seven continents</strong>, explores India's island groups and Antarctic research bases, explains ocean disasters like tsunamis, and highlights why protecting marine ecosystems is vital for all life on Earth.</p>
        <ul>
          <li>Rank the <strong>five oceans</strong> and <strong>seven continents</strong> by size and locate them globally.</li>
          <li>Explain how oceans produce oxygen, regulate climate, and drive rainfall.</li>
          <li>Identify India's islands (Andaman &amp; Nicobar, Lakshadweep) and Antarctic stations (<strong>Dakshin Gangotri, Maitri, Bharati</strong>).</li>
        </ul>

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
              <td><strong>Indian Ocean</strong> is the only ocean named after a country (India), bounded by Asia, Africa &amp; Australia!</td>
            </tr>
            <tr>
              <td><strong>7 Continents</strong></td>
              <td>Asia &gt; Africa &gt; North America &gt; South America &gt; Antarctica &gt; Europe &gt; Australia</td>
              <td>Asia &amp; Europe form one continuous landmass called <strong>Eurasia</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">India's Islands &amp; Marine Life Protection</span>
          <p>India has two major island groups: the volcanic/forest-rich <strong>Andaman and Nicobar Islands</strong> in the Bay of Bengal, and the coral <strong>Lakshadweep Islands</strong> in the Arabian Sea. Overfishing and plastic pollution threaten marine life—making <strong>World Oceans Day (8 June)</strong> a vital reminder to keep oceans clean!</p>
        </div>

        <h2>3. Solved Examples & Geography Insights</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Why Are Oceans Called "Earth's Lungs" Too?</span>
          <p><strong>Explanation:</strong> Over <strong>half of Earth's oxygen</strong> is produced by tiny ocean plants (phytoplankton) and seaweeds—and ocean evaporation drives global monsoons and freshwater rainfall through the water cycle!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — India's Scientific Stations in Antarctica</span>
          <p>India's polar research programme operates scientific bases on icy Antarctica to study glaciers, climate, and wildlife: <strong>Dakshin Gangotri</strong> (first, 1983), <strong>Maitri</strong>, and <strong>Bharati</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Tsunamis &amp; Early Warning</span>
          <p>A <strong>tsunami</strong> is a series of giant ocean waves triggered by underwater earthquakes or volcanic eruptions (like the December 2004 Indian Ocean tsunami). India now operates a state-of-the-art Tsunami Early Warning System in Hyderabad to alert coastal communities quickly.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Island vs Continent &amp; Freshwater vs Saltwater</span>
          <ul>
            <li><strong>Greenland</strong> is the world's largest <strong>island</strong> (surrounded by water on all sides); <strong>Australia</strong> is the smallest continent!</li>
            <li>All five oceans are actually interconnected—scientists divide them into 5 names by geography, not walls!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Oceans and Continents — Size Order & Polar Stations Sheet",
          description: "Quick ranking of 5 oceans, 7 continents, Indian islands, and Antarctic bases.",
          htmlContent: `
            <h2>Oceans &amp; Continents Quick Sheet</h2>
            <ul>
              <li><strong>5 Oceans (Large &rarr; Small):</strong> Pacific, Atlantic, Indian, Southern, Arctic.</li>
              <li><strong>7 Continents (Large &rarr; Small):</strong> Asia, Africa, North America, South America, Antarctica, Europe, Australia.</li>
              <li><strong>India in Antarctica:</strong> Dakshin Gangotri (1983), Maitri, Bharati.</li>
              <li><strong>Largest Island:</strong> Greenland | <strong>Smallest Continent:</strong> Australia.</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "What was India's FIRST scientific research station in Antarctica (established in 1983), and on which date is World Oceans Day observed?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dakshin Gangotri; 8 June" },
            { id: "b", text: "Maitri; 15 August" },
            { id: "c", text: "Bharati; 26 January" },
            { id: "d", text: "Himadri; 5 September" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Dakshin Gangotri (1983) was India's first Antarctic base before Maitri and Bharati, and World Oceans Day is observed annually on 8 June.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which two continents form one continuous landmass called Eurasia, and which is the smallest continent?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "North and South America; Antarctica" },
            { id: "b", text: "Asia and Europe; Australia" },
            { id: "c", text: "Africa and Asia; Europe" },
            { id: "d", text: "Europe and Antarctica; South America" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Asia and Europe share a single landmass called Eurasia, while Australia is Earth's smallest continent.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What usually triggers a tsunami, and where does India operate its Tsunami Early Warning System?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Underwater earthquakes or volcanic eruptions; Hyderabad" },
            { id: "b", text: "Gentle river breezes; Ladakh" },
            { id: "c", text: "Desert dust storms; Jaipur" },
            { id: "d", text: "Moonlight reflections; Bengaluru" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Sudden seafloor displacement from underwater earthquakes or volcanic eruptions triggers giant tsunami waves, monitored by India's Tsunami Early Warning System in Hyderabad.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Greenland is the world's smallest continent, whereas Australia is the world's largest island.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It is the reverse: Greenland is the world's largest island, and Australia is the smallest continent.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about oceans and India's islands:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Andaman and Nicobar Islands lie in the Bay of Bengal, while Lakshadweep Islands lie in the Arabian Sea" },
            { id: "b", text: "From largest to smallest, the five oceans are Pacific, Atlantic, Indian, Southern, and Arctic" },
            { id: "c", text: "All five oceans on Earth are interconnected with one another" },
            { id: "d", text: "The Arctic Ocean is larger and deeper than the Pacific Ocean" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are accurate; the Arctic Ocean is the smallest and shallowest ocean, while the Pacific is the largest and deepest.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Landforms and Life",
      description:
        "Three major landforms—mountains, plateaus, and plains—their formation, climate, livelihoods, and human resilience.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Earth's surface is shaped into towering peaks, flat elevated tables, and broad fertile valleys. Chapter 3 examines the three primary <strong>landforms</strong>—<strong>Mountains, Plateaus, and Plains</strong>—along with deserts and coastal landforms, showing how each shapes local farming, housing, minerals, and human culture.</p>
        <ul>
          <li>Compare elevation, slope, climate, and livelihoods across <strong>mountains, plateaus, and plains</strong>.</li>
          <li>Explain special adaptations like <strong>terrace farming</strong> and mountain/desert resilience.</li>
          <li>Contrast young fold mountains (<strong>Himalayas</strong>) with ancient eroded ranges (<strong>Aravallis</strong>).</li>
        </ul>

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
              <td>Rich in <strong>minerals</strong> (iron, coal, gold) &amp; waterfalls (Hundru, Jog); Deccan Plateau, Tibetan Plateau ("Roof of the World")</td>
            </tr>
            <tr>
              <td><strong>Plains</strong></td>
              <td>Low (&le;300 m), flat/gently rolling fertile land formed by river silt (alluvium)</td>
              <td>Dense farming (rice, wheat), railways &amp; cities; Indo-Gangetic Plains</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Mountain Pioneers &amp; Sacred Peaks</span>
          <p>In 1953, <strong>Tenzing Norgay</strong> and <strong>Edmund Hillary</strong> were the first to summit Mount Everest (8,848.86 m; called <em>Sagarmatha</em> in Nepal and <em>Chomolungma</em> in Tibet). In 1984, <strong>Bachendri Pal</strong> became the first Indian woman to reach Everest's summit, and <strong>Arunima Sinha</strong> became the first female amputee climber to conquer Everest!</p>
        </div>

        <h2>3. Solved Examples & Geography Cases</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Why Are River Plains the Most Densely Populated?</span>
          <p><strong>Answer:</strong> Flat terrain makes building roads, railways, canals, and homes far easier; fertile river alluvium yields abundant food crops; and rivers supply year-round water for drinking, irrigation, and inland transport.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Terrace Farming in Mountains</span>
          <p>Mountain farmers cut step-like flat terraces into hillsides to slow rainwater runoff, retain moisture, and prevent fertile topsoil from washing down steep slopes during heavy rains!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Young vs Old Mountains</span>
          <p>The <strong>Himalayas</strong> are young fold mountains with sharp, jagged snow-covered peaks (Mt. Everest, Kanchenjunga), whereas the <strong>Aravalli Range</strong> in Rajasthan–Delhi is one of the world's oldest mountain ranges, worn down smooth and rounded by millions of years of erosion!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Storehouses of Minerals &amp; Deserts</span>
          <ul>
            <li><strong>Plateaus</strong> (like the Chota Nagpur &amp; Deccan Plateaus in India) are called <em>storehouses of minerals</em>!</li>
            <li>Not all deserts are hot sand! The Sahara and Thar are <strong>hot deserts</strong>, while Ladakh and the Gobi are <strong>cold deserts</strong>—both share very low precipitation!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Landforms and Life — Mountains, Plateaus & Plains Sheet",
          description: "Quick comparison of 3 major landforms, Indian examples, and Everest milestones.",
          htmlContent: `
            <h2>Landforms Quick Reference</h2>
            <ul>
              <li><strong>Mountains:</strong> Himalayas (young, sharp), Aravallis (old, rounded) &rarr; Terrace farming, herding.</li>
              <li><strong>Plateaus:</strong> Deccan, Chota Nagpur, Tibetan ("Roof of the World") &rarr; Storehouses of minerals &amp; waterfalls.</li>
              <li><strong>Plains:</strong> Indo-Gangetic Plains &rarr; Fertile alluvial silt, dense cities &amp; farming.</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "Who became the first Indian woman to reach the summit of Mount Everest (in 1984), and what is Everest called in Nepal?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bachendri Pal; Sagarmatha" },
            { id: "b", text: "Kalpana Chawla; Chomolungma" },
            { id: "c", text: "Arunima Sinha; Vindhya" },
            { id: "d", text: "Sarojini Naidu; Kanchenjunga" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Bachendri Pal reached Everest's summit in 1984. Mount Everest (8,848.86 m) is known as Sagarmatha in Nepal and Chomolungma in Tibet.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How do hot deserts (like the Thar or Sahara) and cold deserts (like Ladakh or Gobi) compare?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both receive very little precipitation despite drastic temperature differences" },
            { id: "b", text: "Cold deserts receive heavy monsoon floods every week" },
            { id: "c", text: "Hot deserts are always high snow-covered mountains" },
            { id: "d", text: "Neither is considered a desert landform" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "A desert is defined primarily by very low rainfall/precipitation—whether scorching hot like Thar/Sahara or freezing cold like Ladakh/Gobi.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are river plains such as the Indo-Gangetic Plains among the most densely populated regions in the world?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Flat terrain eases transport/housing, fertile river alluvium boosts farming, and rivers supply year-round water" },
            { id: "b", text: "Steep rocky cliffs prevent roads and crops from being built" },
            { id: "c", text: "Plains have zero rivers and zero soil" },
            { id: "d", text: "Temperatures stay below -30°C all year" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Gentle low elevation, rich alluvial soil deposited by rivers, and abundant freshwater make plains ideal for agriculture, cities, roads, and railways.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In 1953, Tenzing Norgay and Edmund Hillary became the first climbers to reach the summit of Mount Everest.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Tenzing Norgay and Edmund Hillary made history on 29 May 1953 as the first recorded climbers to summit Mount Everest.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about major landforms:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Plateaus have flat-topped elevated surfaces and spectacular waterfalls like Hundru and Jog" },
            { id: "b", text: "Arunima Sinha became the first female amputee climber to conquer Mount Everest" },
            { id: "c", text: "Plains are low-lying landforms (generally up to 300 m elevation) built by fertile river alluvium" },
            { id: "d", text: "The Aravalli Range is younger and more jagged than the Himalayas" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; the Aravallis are ancient, rounded mountains worn down over millions of years, unlike the young sharp Himalayas.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Timeline and Sources of History",
      description:
        "Measuring historical time (BCE/CE, centuries, millennia), archaeologists vs historians, and archaeological & literary sources.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>How do historians know what happened 4,500 years ago when nobody alive today was there? Chapter 4 explains how timelines count backward in <strong>BCE</strong> and forward in <strong>CE</strong>, and how <strong>archaeologists, epigraphists, numismatists, anthropologists, and historians</strong> reconstruct the past from physical and written clues!</p>
        <ul>
          <li>Count years, decades, centuries, and millennia accurately across <strong>BCE and CE</strong> (with no Year Zero!).</li>
          <li>Classify historical evidence into <strong>archaeological, inscriptional, literary, and oral sources</strong>.</li>
          <li>Trace how early hunter-gatherers transitioned into settled farmers after the last Ice Age.</li>
        </ul>

        <h2>2. Historical Timelines (BCE & CE)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">BCE & CE Number-Line Rule (No Year Zero!)</span>
          <ul>
            <li><strong>BCE (Before Common Era, formerly BC):</strong> Counts <em>backward</em>—<span class="note-formula">2500 BCE</span> is OLDER than <span class="note-formula">500 BCE</span>!</li>
            <li><strong>CE (Common Era, formerly AD):</strong> Counts <em>forward</em>—<span class="note-formula">2026 CE</span> is NEWER than <span class="note-formula">1500 CE</span>.</li>
            <li><strong>Time Units:</strong> <span class="note-formula">10 years = 1 Decade</span> | <span class="note-formula">100 years = 1 Century</span> | <span class="note-formula">1,000 years = 1 Millennium</span>.</li>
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
              <td>Pottery, stone tools, coins, monuments, seals, bones, charred grains</td>
              <td>Archaeologists, Anthropologists, Numismatists (coins)</td>
            </tr>
            <tr>
              <td><strong>Inscriptions (Epigraphs)</strong></td>
              <td>Ashokan edicts carved on rocks/pillars, copper plates</td>
              <td>Epigraphists</td>
            </tr>
            <tr>
              <td><strong>Literary &amp; Oral</strong></td>
              <td>Vedas, epics, travelogues (Megasthenes, Xuanzang), folk songs &amp; genealogies</td>
              <td>Historians</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Timeline Math</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Years Between BCE and CE (Watch for No Year 0!)</span>
          <p><strong>Problem:</strong> How many years passed between <span class="note-formula">560 BCE</span> (approx. birth of Gautama Buddha) and <span class="note-formula">2025 CE</span>?</p>
          <p><strong>Solution:</strong> Because there is no year 0 between 1 BCE and 1 CE, add the two numbers and subtract 1: <span class="note-formula">560 + 2025 - 1 = 2,584 years</span>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Which Century Is Year 1857 CE or 320 BCE?</span>
          <p><strong>Rule:</strong> Take the first digits before the last two and add 1! For <span class="note-formula">1857 CE</span>: <span class="note-formula">18 + 1 = 19th Century CE</span>. For <span class="note-formula">2026 CE</span>: <span class="note-formula">20 + 1 = 21st Century CE</span>. For <span class="note-formula">320 BCE</span>: <span class="note-formula">3 + 1 = 4th Century BCE</span>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Cross-Checking Sources</span>
          <p>Historians never rely on a single source; comparing an Ashokan stone inscription with excavated coins, pottery layers, and foreign travellers' diaries confirms what really happened without bias.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Don't Forget "1st Century" &amp; BCE Direction!</span>
          <ul>
            <li>Years 1 CE to 100 CE belong to the <strong>1st Century CE</strong>, so years 1901–2000 belong to the <strong>20th Century CE</strong> (not 19th!).</li>
            <li>In BCE, moving forward in time makes the number <em>smaller</em> (e.g., from 3000 BCE toward 1000 BCE).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Timeline & Sources of History — BCE/CE & Specialists Sheet",
          description: "Quick BCE-to-CE formula, century rule, and historian/archaeologist roles.",
          htmlContent: `
            <h2>Historical Timelines Quick Sheet</h2>
            <ul>
              <li><strong>No Year Zero:</strong> Years from <span class="note-formula">X BCE</span> to <span class="note-formula">Y CE</span> = <span class="note-formula">X + Y - 1</span>.</li>
              <li><strong>Century Rule:</strong> 1947 CE &rarr; 20th Century CE; 320 BCE &rarr; 4th Century BCE.</li>
              <li><strong>Specialists:</strong> Archaeologist (excavations), Epigraphist (inscriptions), Numismatist (coins), Palaeontologist (fossils).</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "Remembering that there is no Year 0 between 1 BCE and 1 CE, how many years passed between 560 BCE and 2025 CE?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "1,465 years" },
            { id: "b", text: "2,584 years" },
            { id: "c", text: "2,585 years" },
            { id: "d", text: "2,586 years" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Without a Year 0, total elapsed years = 560 + 2025 - 1 = 2,584 years.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which specialists study ancient inscriptions carved on rocks/pillars and ancient metal coins respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Epigraphists and Numismatists" },
            { id: "b", text: "Meteorologists and Botanists" },
            { id: "c", text: "Cartographers and Physicists" },
            { id: "d", text: "Astronomers and Geographers" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Epigraphists decipher ancient inscriptions (epigraphs) like Ashokan edicts, whereas Numismatists study coins.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "To which century BCE does the year 320 BCE belong?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2nd Century BCE" },
            { id: "b", text: "3rd Century BCE" },
            { id: "c", text: "4th Century BCE" },
            { id: "d", text: "32nd Century BCE" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Years 301 BCE to 400 BCE fall in the 4th Century BCE (using the rule: 3 + 1 = 4).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Historians rely on a single coin or inscription alone without cross-checking other archaeological and literary evidence.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Historians cross-check inscriptions, excavated artefacts, coins, and travelogues together to avoid bias and confirm facts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about historical timelines and sources:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "10 years = 1 Decade, 100 years = 1 Century, and 1,000 years = 1 Millennium" },
            { id: "b", text: "Travelogues of Megasthenes and Xuanzang are literary sources of history" },
            { id: "c", text: "Folk songs and traditional genealogies preserved orally are oral sources" },
            { id: "d", text: "The years 1901–2000 CE belong to the 19th Century CE" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; years 1901–2000 CE belong to the 20th Century CE.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "India, That Is Bharat",
      description:
        "Origin and evolution of the names Sapta Sindhu, Bharatavarsha, Jambudvipa, Hind, and India; Article 1 of the Constitution.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Article 1 of the Indian Constitution begins with the words: <em>"India, that is Bharat, shall be a Union of States."</em> Where did the names <strong>Bharat</strong>, <strong>Jambudvipa</strong>, <strong>Hindustan</strong>, <strong>Tianzhu</strong>, and <strong>India</strong> come from? Chapter 5 traces thousands of years of geography, literature, and cross-cultural encounters behind our nation's names!</p>
        <ul>
          <li>Trace how ancient Indian texts named the land: <strong>Sapta Sindhu, Bharatavarsha, and Jambudvipa</strong>.</li>
          <li>Explain the linguistic evolution <span class="note-formula">Sindhu &rarr; Hind &rarr; Indos &rarr; India</span> via Persian and Greek contacts.</li>
          <li>Appreciate how Indians viewed the subcontinent from the Himalayas to the seas as one shared home.</li>
        </ul>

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
          <p><strong>Trace:</strong> Sanskrit river <strong>Sindhu</strong> &rarr; Ancient Persians pronounced 'S' as 'H', calling the land <strong>Hind / Hindu</strong> (later <em>Hindustan</em> in Persian records ~1,800 years ago) &rarr; Ancient Greeks learned it from Persians, dropped the initial 'H', writing <strong>Indos / Indike / India</strong>!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Ancient Geographic Unity in the Vishnu Purana</span>
          <p>The <em>Vishnu Purana</em> defines <strong>Bharata</strong> geographically as the land lying <em>"north of the ocean and south of the snowy mountains (Himalayas)"</em>—proving Indians recognised the subcontinent as one cultural and geographic whole over 2,000 years ago! Even Tamil Sangam poems describe the land bounded by snowy northern peaks and southern seas.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Chinese Travellers' Name "Tianzhu"</span>
          <p>Chinese pilgrims like <strong>Xuanzang</strong> (7th century CE) called India <strong>Yindu / Tianzhu</strong> (derived from Sindhu/Hindu), also carrying the respectful meaning "heavenly master" as the birthplace of the Buddha.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Ashoka's Name &amp; Constitutional Link</span>
          <p>Around 250 BCE, Emperor Ashoka used the name <strong>Jambudvipa</strong> in his stone inscriptions! Remember also that the Constitution explicitly links both names: <em>"India, that is Bharat"</em> (and in Hindi: <em>"Bharat, arthat India"</em>).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "India, That Is Bharat — Timeline of Historical Names Sheet",
          description: "Quick match of Sapta Sindhu, Bharatavarsha, Jambudvipa, Hind, Indos, and Tianzhu.",
          htmlContent: `
            <h2>Names of Bharat Quick Sheet</h2>
            <ul>
              <li><strong>Sapta Sindhu:</strong> Rigveda ("Land of Seven Rivers").</li>
              <li><strong>Bharatavarsha:</strong> Mahabharata &amp; Vishnu Purana (Himalayas to Ocean).</li>
              <li><strong>Jambudvipa:</strong> Emperor Ashoka's inscriptions (~250 BCE).</li>
              <li><strong>Linguistic Chain:</strong> <span class="note-formula">Sindhu (Sanskrit) &rarr; Hind (Persian) &rarr; Indos/India (Greek/Latin)</span>; <em>Tianzhu</em> (Chinese).</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "Which Article of the Indian Constitution begins with the phrase 'India, that is Bharat, shall be a Union of States'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Article 1" },
            { id: "b", text: "Article 14" },
            { id: "c", text: "Article 21" },
            { id: "d", text: "Article 370" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Article 1 of the Constitution of India officially opens with 'India, that is Bharat, shall be a Union of States.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which ancient Indian text defines Bharata geographically as the land lying 'north of the ocean and south of the snowy mountains (Himalayas)'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Vishnu Purana" },
            { id: "b", text: "Arthashastra" },
            { id: "c", text: "Indica" },
            { id: "d", text: "Panchatantra" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "The Vishnu Purana explicitly defines the geographic expanse of Bharata from the southern ocean to the snowy Himalayas.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which respectful name did Chinese pilgrims such as Xuanzang (7th century CE) use for India—derived from Sindhu/Hindu and also meaning 'heavenly master'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Meluhha" },
            { id: "b", text: "Tianzhu (Yindu)" },
            { id: "c", text: "Eurasia" },
            { id: "d", text: "Gondwana" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Chinese travellers adapted Sindhu/Hindu into Yindu and Tianzhu, viewing India with respect as the birthplace of the Buddha.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Ancient Persians pronounced the 'S' of Sanskrit 'Sindhu' as 'H' ('Hind'), and ancient Greeks later dropped the initial 'H' to form 'Indos/India'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. This linguistic chain (Sindhu -> Hind -> Indos -> India) explains both 'Hindustan' and 'India'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate links between India's historic names and their textual or cultural sources:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sapta Sindhu appears in the Rigveda, referring to the Land of Seven Rivers" },
            { id: "b", text: "Bharatavarsha appears in the Mahabharata and Vishnu Purana" },
            { id: "c", text: "Ancient Tamil Sangam poems also describe the land bounded by northern snowy peaks and southern seas" },
            { id: "d", text: "Emperor Ashoka invented the English word 'India' in 1857 CE" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are accurate historical facts; Ashoka (~250 BCE) used Prakrit/Brahmi terms like Jambudvipa, not English.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Beginnings of Indian Civilisation",
      description:
        "Harappan / Indus-Sarasvati Civilisation (2600–1900 BCE): town planning, drainage, Great Bath, Lothal dockyard, Dholavira, trade, and decline.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Around <strong>2600 BCE</strong>, along the fertile valleys of the <strong>Indus</strong> and ancient <strong>Sarasvati (Ghaggar–Hakra)</strong> rivers, flourished one of the world's most advanced Bronze Age urban cultures: the <strong>Harappan (Indus–Sarasvati) Civilisation</strong>! Chapter 6 takes us inside Mohenjo-daro, Harappa, Dholavira, Kalibangan, Rakhigarhi, and Lothal to examine town planning, water engineering, crafts, trade, and eventual urban decline.</p>
        <ul>
          <li>Locate key Harappan cities across India and Pakistan and list each site's distinctive achievement.</li>
          <li>Explain urban planning features: <strong>Citadel vs Lower Town, grid streets, covered drains, Great Bath, and reservoirs</strong>.</li>
          <li>Evaluate archaeological evidence for maritime trade (Lothal, seals, weights) and climate-driven decline (~1900 BCE).</li>
        </ul>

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
              <td>Grid streets, Citadel &amp; Lower Town, covered brick drains, waterproof <strong>Great Bath</strong>, Dancing Girl &amp; Priest-King sculptures</td>
            </tr>
            <tr>
              <td><strong>Dholavira</strong></td>
              <td>Kachchh, Gujarat</td>
              <td>Three town divisions, giant stone rainwater <strong>reservoirs</strong>, famous 10-sign Harappan signboard (UNESCO Heritage Site)</td>
            </tr>
            <tr>
              <td><strong>Lothal</strong></td>
              <td>Gujarat</td>
              <td>World's oldest known brick <strong>tidal dockyard</strong> &amp; carnelian bead-making hub</td>
            </tr>
            <tr>
              <td><strong>Rakhigarhi &amp; Kalibangan</strong></td>
              <td>Haryana &amp; Rajasthan</td>
              <td>Largest Harappan site overall (Rakhigarhi); earliest ploughed agricultural fields (Kalibangan)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Archaeological Clues</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Urban Sanitation Engineering</span>
          <p><strong>Question:</strong> Why do archaeologists admire Harappan drainage systems?</p>
          <p><strong>Answer:</strong> Every house had paved bathrooms connected to sloping baked-brick drains running neatly under grid streets, covered with removable stone slabs for regular cleaning—showing civic discipline and public hygiene unmatched in the ancient world!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Trade, Seals &amp; Standard Weights</span>
          <p>Harappan merchants used standardised cubical <strong>chert stone weights</strong> (following neat doubling/decimal ratios) and carved <strong>steatite seals</strong> (depicting unicorns, bulls, and undeciphered script) to trade carnelian beads, cotton, and ivory by sea with <strong>Mesopotamia</strong> (called <em>Meluhha</em> in Mesopotamian cuneiform records).</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Why Did the Cities Decline (~1900 BCE)?</span>
          <p>Not because of a mythical foreign invasion or warfare (almost no signs of large armies exist!), but due to <strong>climate change (weakening monsoons)</strong> and the gradual drying up of the <strong>Sarasvati river</strong>, prompting families to shift eastward toward smaller rural settlements in the Ganga plains.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember: Bronze Age, Not Iron!</span>
          <p>Harappans mastered <strong>copper and bronze</strong> tools (and gold/silver ornaments)—<strong>iron</strong> was NOT yet in use! Also remember: the Harappan script remains <strong>undeciphered</strong>, so all our knowledge comes from archaeology!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Beginnings of Indian Civilisation — Harappan Sites & Trade Sheet",
          description: "Quick match of Mohenjo-daro, Dholavira, Lothal, Rakhigarhi, Kalibangan, and decline causes.",
          htmlContent: `
            <h2>Harappan Civilisation Quick Sheet</h2>
            <ul>
              <li><strong>Period:</strong> ~2600–1900 BCE (Bronze Age; copper + bronze, NO iron).</li>
              <li><strong>Sites:</strong> Mohenjo-daro (Great Bath) | Lothal (Dockyard) | Dholavira (Reservoirs) | Rakhigarhi (Largest) | Kalibangan (Ploughed fields).</li>
              <li><strong>Decline:</strong> Weakening monsoons + drying of Sarasvati river (~1900 BCE).</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "Which Harappan site in Haryana is the largest Harappan site discovered overall, and which site in Rajasthan shows the earliest ploughed agricultural fields?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rakhigarhi and Kalibangan" },
            { id: "b", text: "Lothal and Mohenjo-daro" },
            { id: "c", text: "Dholavira and Harappa" },
            { id: "d", text: "Pataliputra and Ujjain" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Rakhigarhi (Haryana) is the largest known Harappan settlement, while Kalibangan (Rajasthan) preserves furrow marks of ploughed fields.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "By what name did ancient Mesopotamian cuneiform records refer to the Harappan trade region, and which stone was used for standardised cubical weights?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Meluhha; chert stone" },
            { id: "b", text: "Tianzhu; diamond" },
            { id: "c", text: "Eurasia; iron" },
            { id: "d", text: "Jambudvipa; plastic" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Mesopotamian tablets called the Indus trade partner 'Meluhha', and Harappan merchants weighed goods with precise cubical chert stone weights.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Based on archaeological evidence, what primarily caused the decline of major Harappan cities around 1900 BCE?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Climate change (weakening monsoons) and the gradual drying up of the Sarasvati river, prompting shifts to smaller rural settlements" },
            { id: "b", text: "A massive nuclear explosion" },
            { id: "c", text: "Harappans moving into space stations" },
            { id: "d", text: "Total flooding of the Himalayas" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Archaeology shows little evidence of large-scale warfare; instead, weakening monsoons and the drying Sarasvati (Ghaggar–Hakra) river led populations eastward toward rural settlements.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Harappan cities relied heavily on iron tools and weapons, and archaeologists have already completely deciphered the Harappan script.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The Harappan civilisation was a Bronze Age culture using copper and bronze (not iron), and its script remains undeciphered.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL authentic features of Harappan (Indus–Sarasvati) cities:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Waterproof Great Bath and Dancing Girl sculpture found at Mohenjo-daro" },
            { id: "b", text: "Three town divisions and a 10-sign signboard found at Dholavira" },
            { id: "c", text: "Covered baked-brick street drains with removable stone slabs for cleaning" },
            { id: "d", text: "Iron railway engines built inside Lothal" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are iconic Harappan achievements; iron and railways did not exist in the Bronze Age.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "India’s Cultural Roots",
      description:
        "Vedic wisdom, Upanishads, Buddhism, Jainism, tribal & folk traditions, and shared Indian values of truth, compassion, and ahimsa.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Like a giant banyan tree nourished by deep interconnected roots, Indian culture draws strength from ancient <strong>Vedic and Upanishadic</strong> insights, <strong>Buddhism</strong>, <strong>Jainism</strong>, and vibrant <strong>tribal and folk traditions</strong>! Chapter 7 traces these spiritual, ethical, and philosophical streams across millennia.</p>
        <ul>
          <li>Identify the four Vedas, key Upanishadic ideas (<em>Vasudhaiva Kutumbakam</em>), and UNESCO-recognised oral Vedic chanting.</li>
          <li>Explain core teachings of <strong>Gautama Buddha</strong> (Eightfold Path, <em>karuna</em>) and <strong>Vardhamana Mahavira</strong> (<em>ahimsa, anekantavada, aparigraha</em>).</li>
          <li>Recognise how folk and tribal traditions enriched classical Indian thought with deep reverence for nature.</li>
        </ul>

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
              <td>4 Vedas (Rig, Yajur, Sama, Atharva); Upanishads (<em>Gargi, Maitreyi, Nachiketa</em> dialogues)</td>
              <td><em>Ekam sat vipra bahudha vadanti</em> (Truth is one, sages call it by many names); <em>Vasudhaiva Kutumbakam</em> (the world is one family)</td>
            </tr>
            <tr>
              <td><strong>Buddhism</strong></td>
              <td>Siddhartha Gautama (<strong>The Buddha</strong>, Bodh Gaya)</td>
              <td>Overcoming suffering via the <strong>Noble Eightfold Path</strong>, compassion (<em>karuna</em>), and non-violence (<em>ahimsa</em>); Sangha</td>
            </tr>
            <tr>
              <td><strong>Jainism</strong></td>
              <td>Vardhamana <strong>Mahavira</strong> (24th Tirthankara)</td>
              <td><strong>Ahimsa</strong> (non-violence to all life), <strong>Anekantavada</strong> (truth has many sides), <strong>Aparigraha</strong> (non-possession)</td>
            </tr>
            <tr>
              <td><strong>Folk &amp; Tribal Roots</strong></td>
              <td>Oral traditions across India (e.g., Toda, Bhil, Santhal, Munda)</td>
              <td>Reverence for sacred groves, mountains, rivers, and animals; mutual enrichment with classical texts</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Examples & Concept Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Meaning of "Anekantavada"</span>
          <p><strong>Explanation:</strong> Remember the famous parable of blind men touching different parts of an elephant (one feels a pillar-like leg, another a fan-like ear)? Jainism's <strong>Anekantavada</strong> teaches that truth has multiple perspectives—so we should listen respectfully to others' viewpoints instead of claiming only our view is complete!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Common Ground Across Traditions</span>
          <p>Vedic, Buddhist, Jain, and tribal traditions all share deep respect for <strong>Ahimsa (non-harming)</strong>, truthfulness, inner self-discipline, selfless service, and harmony with nature—creating mutual dialogue rather than rigid walls.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — UNESCO Heritage: Oral Vedic Chanting</span>
          <p>For over 3,000 years, Vedic hymns were preserved purely orally with exact pronunciation, pitch, and rhythm—recognised by UNESCO as a Masterpiece of Oral and Intangible Cultural Heritage of Humanity!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Terms &amp; Thinkers</span>
          <p><strong>Ahimsa</strong> = Non-violence | <strong>Anekantavada</strong> = Many-sidedness of truth | <strong>Aparigraha</strong> = Non-attachment / living simply. Note also that Upanishadic debates welcomed wise women philosophers like <strong>Gargi</strong> and <strong>Maitreyi</strong>!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "India's Cultural Roots — Vedas, Buddhism & Jainism Sheet",
          description: "Quick match of Vedic, Buddhist, Jain, and tribal core concepts and Sanskrit terms.",
          htmlContent: `
            <h2>Cultural Roots Quick Sheet</h2>
            <ul>
              <li><strong>4 Vedas:</strong> Rigveda, Yajurveda, Samaveda, Atharvaveda (preserved orally; UNESCO Heritage).</li>
              <li><strong>Buddhism (The Buddha):</strong> Eightfold Path, <em>Karuna</em> (compassion), <em>Ahimsa</em>.</li>
              <li><strong>Jainism (Mahavira):</strong> <em>Ahimsa</em>, <em>Anekantavada</em> (many-sided truth), <em>Aparigraha</em> (non-possession).</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "What does the Upanishadic ideal 'Vasudhaiva Kutumbakam' mean?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only one city matters" },
            { id: "b", text: "The whole world is one family" },
            { id: "c", text: "Gold is the highest truth" },
            { id: "d", text: "Rivers never meet the sea" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Vasudhaiva Kutumbakam expresses universal brotherhood—viewing the entire world as one interconnected family.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Jain philosophy, what does the ethical principle of 'Aparigraha' teach?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Hoarding as much wealth as possible" },
            { id: "b", text: "Non-possession, non-attachment, and living simply" },
            { id: "c", text: "Building giant fortresses" },
            { id: "d", text: "Counting stars at noon" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Along with Ahimsa (non-violence) and Anekantavada (many-sided truth), Aparigraha teaches detachment from greed and excessive possessions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does the famous parable of blind people touching different parts of an elephant illustrate Jainism's 'Anekantavada'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Each person feels only one part and mistakes it for the whole, showing truth has multiple perspectives we should respect" },
            { id: "b", text: "It proves only one single viewpoint can ever contain any truth" },
            { id: "c", text: "It teaches people never to listen to others" },
            { id: "d", text: "It is a guide for measuring elephant weight" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Just as an elephant feels like a pillar, rope, or fan from different angles, reality has many facets—encouraging humility and dialogue.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Vedic hymns were preserved orally with exact pronunciation, pitch, and rhythm for over 3,000 years, earning UNESCO recognition as Intangible Cultural Heritage.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Oral Vedic chanting techniques preserved syllable pitch and metre across millennia and are recognised by UNESCO.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about India's spiritual, philosophical, and folk traditions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Wise women philosophers such as Gargi and Maitreyi took part in Upanishadic dialogues" },
            { id: "b", text: "Buddhism emphasises compassion (karuna) and the Noble Eightfold Path" },
            { id: "c", text: "Tribal and folk traditions (like Toda, Bhil, Santhal, and Munda) hold deep reverence for sacred groves, rivers, and nature" },
            { id: "d", text: "Vardhamana Mahavira founded Buddhism at Bodh Gaya" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; Siddhartha Gautama (the Buddha) founded Buddhism, whereas Vardhamana Mahavira was the 24th Tirthankara of Jainism.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Unity in Diversity, or ‘Many in the Others’",
      description:
        "India's cultural diversity in food, textiles, festivals, and folk epics (Panchatantra, Ramayana, Mahabharata) woven into shared national unity.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Travel across India and you will hear hundreds of languages, taste thousands of regional dishes, and see distinct textile weaves—yet notice the <strong>same staple grains, shared harvest rhythms, draped garments like the sari, and beloved epics</strong> connecting every corner! Chapter 8 explains how diversity enriches unity rather than weakening it.</p>
        <ul>
          <li>Identify unifying cultural threads across Indian <strong>cuisine, textiles, harvest festivals, and epics</strong>.</li>
          <li>Explain why <strong>"Unity in Diversity"</strong> differs from forced uniformity.</li>
          <li>Trace how the <em>Panchatantra, Ramayana, and Mahabharata</em> spread across regional and global traditions.</li>
        </ul>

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
              <td>Idli-dosa, dal-baati, dhokla, momos, fish curry, litti-chokha</td>
              <td>Shared staples (rice, wheat, millets, pulses) &amp; spices (turmeric, ginger, cumin, cardamom)</td>
            </tr>
            <tr>
              <td><strong>Textiles &amp; Dress</strong></td>
              <td>Banarasi, Kanjeevaram, Patola, Pochampally, Muga silk, Chintz</td>
              <td>Unstitched draped garments like the <strong>sari</strong> and <strong>dhoti</strong> adapted to local climates</td>
            </tr>
            <tr>
              <td><strong>Festivals</strong></td>
              <td>Pongal, Makar Sankranti, Lohri, Magh Bihu, Uttarayan</td>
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
          <p><strong>Insight:</strong> Uniformity (everyone forced to be identical) is dull and fragile; <strong>unity in diversity</strong> lets every region's language, cuisine, craft, and wisdom flourish while standing together as one vibrant nation!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — The Sari: One Garment, Dozens of Drapes!</span>
          <p>Whether draped in Gujarati, Bengali, Marathi (<em>nauvari</em>), Kodagu, or Tamil style, the single unstitched sari demonstrates unity of concept paired with regional creativity—and Indian printed cottons like <em>chintz</em> were prized worldwide!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Global Reach of Panchatantra</span>
          <p>The Sanskrit animal fables of the <em>Panchatantra</em> travelled across Asia, the Middle East (as <em>Kalila wa Dimna</em>), and Europe, inspiring over 200 translations and adaptations!</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember: Unity &ne; Uniformity!</span>
          <p>India's diversity is not a weakness—it is our greatest strength, like colourful threads woven into one strong tapestry! Do not confuse "unity" (shared harmony) with "uniformity" (forcing everyone to be identical).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Unity in Diversity — Food, Textiles, Festivals & Epics Sheet",
          description: "Quick overview of shared staples, sari drapes, harvest festivals, and Panchatantra.",
          htmlContent: `
            <h2>Unity in Diversity Quick Sheet</h2>
            <ul>
              <li><strong>Shared Staples &amp; Spices:</strong> Rice, wheat, millets, pulses + turmeric, ginger, cumin.</li>
              <li><strong>January Harvest Festivals:</strong> Makar Sankranti, Pongal (TN), Lohri (Punjab), Magh Bihu (Assam), Uttarayan (Gujarat).</li>
              <li><strong>Global Epics/Fables:</strong> <em>Panchatantra</em> (&gt;200 translations), <em>Ramayana</em>, <em>Mahabharata</em>.</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "Under what title did the Sanskrit animal fables of the Panchatantra travel through the Middle East before inspiring stories across Europe?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kalila wa Dimna" },
            { id: "b", text: "Rigveda" },
            { id: "c", text: "Sagarmatha" },
            { id: "d", text: "Madhya Rekha" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "The Panchatantra was adapted into Persian and Arabic as 'Kalila wa Dimna', spreading across Asia, the Middle East, and Europe in over 200 versions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does the traditional Indian sari demonstrate 'Unity in Diversity'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "One single unstitched garment is woven in rich regional silks/cottons (Banarasi, Kanjeevaram, Patola) and draped in dozens of local styles" },
            { id: "b", text: "Everyone across all 28 states must wear the exact same factory uniform" },
            { id: "c", text: "It is worn in only one district of India" },
            { id: "d", text: "It cannot be adapted to different climates" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "From Gujarati and Bengali styles to the Marathi nauvari, the sari combines shared unstitched heritage with vibrant regional weaving and draping.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did thinker Sri Aurobindo warn against confusing national 'unity' with 'uniformity'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Uniformity forces everyone to be identical and dull, whereas unity in diversity lets unique regional languages, foods, and arts flourish together" },
            { id: "b", text: "Uniformity means celebrating too many festivals" },
            { id: "c", text: "Unity requires erasing all regional cuisines" },
            { id: "d", text: "Diversity weakens trade and crafts" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "True unity weaves varied threads into one strong fabric without erasing regional identities.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Indian printed cotton textiles such as chintz were highly prized in global trade long before modern factories.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Indian weavers produced vibrant printed and dyed cottons like chintz that were sought after across Asia and Europe.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL harvest festivals celebrated around mid-January across different regions of India:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pongal in Tamil Nadu" },
            { id: "b", text: "Lohri in Punjab" },
            { id: "c", text: "Magh Bihu in Assam" },
            { id: "d", text: "Uttarayan in July monsoon" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Pongal, Lohri, Magh Bihu, Makar Sankranti, and Uttarayan are all mid-January winter harvest/solar celebrations.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Family and Community",
      description:
        "Joint and nuclear families, family values (dharma/kartavya), interdependence, and community solidarity (RWAs, village cooperatives).",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>No human being grows up completely alone! From parents and grandparents who care for us at home to neighbours, farmers, sanitation workers, and teachers in our neighbourhood, Chapter 9 explores how <strong>families and communities</strong> support one another through love, <em>dharma / kartavya</em> (duty), cooperation, and shared responsibility.</p>
        <ul>
          <li>Compare the structure and strengths of <strong>joint families</strong> and <strong>nuclear families</strong>.</li>
          <li>Explain how Indian languages distinguish maternal vs paternal family relationships richly.</li>
          <li>Analyse real-world community solidarity examples like <strong>Bhil Halma</strong>, disaster relief, and urban <strong>RWAs</strong>.</li>
        </ul>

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
              <td>Shared childcare &amp; eldercare, rich traditions, shared household chores</td>
            </tr>
            <tr>
              <td><strong>Nuclear Family</strong></td>
              <td>Parents (or single parent) and their children</td>
              <td>Close bonding, flexibility for jobs/schooling, shared household duties</td>
            </tr>
            <tr>
              <td><strong>Community</strong></td>
              <td>Neighbours, village/town groups, RWAs, self-help groups</td>
              <td>Water conservation, festival celebrations, disaster relief, shared parks</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Richness of Indian Kinship Words</span>
          <p>In English, "uncle" or "cousin" covers many relatives; in Hindi, Tamil, Bengali, and other Indian languages, distinct words like <em>bua, masi, chacha, mama, dada, nana</em> show the special warmth and clarity of extended family ties!</p>
        </div>

        <h2>3. Solved Examples & Civic Values</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Halma Tradition in Madhya Pradesh (Bhil Community)</span>
          <p><strong>Story:</strong> In Jhabua (MP), the Bhil community practises <strong>Halma</strong>—everyone gathers voluntarily to dig rainwater ponds, trenches, and plant thousands of trees together, helping each other without expecting payment! Even during the Chennai floods or Kerala rains, community kitchens and volunteers step up similarly.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Urban Community Support</span>
          <p>In cities, <strong>Resident Welfare Associations (RWAs)</strong> unite apartment neighbours to manage waste segregation, security, rainwater harvesting, and park cleanliness—proving that even strangers in cities form caring communities.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Responsibility &amp; Values at Home</span>
          <p>Helping pack tiffins, keeping study areas tidy, listening respectfully to elders, conserving water/electricity, and caring for younger siblings build empathy and family harmony (<em>ahimsa, dana, seva, tyaga</em>).</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Remember "Halma" &amp; Family Equality!</span>
          <p><strong>Halma</strong> is the traditional community-help practice of the <strong>Bhil</strong> tribe in Madhya Pradesh for shared work and water conservation. Also remember: both nuclear and joint families can stay tightly connected across cities through visits, phone calls, and mutual care!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Family and Community — Joint/Nuclear & Halma Sheet",
          description: "Quick review of family structures, civic duties, Halma tradition, and RWAs.",
          htmlContent: `
            <h2>Family &amp; Community Quick Sheet</h2>
            <ul>
              <li><strong>Joint vs Nuclear:</strong> Multi-generational extended household vs parents + children.</li>
              <li><strong>Halma (Jhabua, MP):</strong> Bhil community voluntary teamwork for water harvesting &amp; afforestation.</li>
              <li><strong>RWA:</strong> Urban Resident Welfare Association coordinating waste, parks, and shared safety.</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "In Indian cities, what do Resident Welfare Associations (RWAs) commonly organise among apartment neighbours?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Waste segregation, rainwater harvesting, neighbourhood security, and park upkeep" },
            { id: "b", text: "Printing national passports" },
            { id: "c", text: "Managing international shipping routes" },
            { id: "d", text: "Running railway locomotives" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "RWAs bring urban neighbours together to manage shared community spaces, cleanliness, security, and local water conservation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How do Indian languages (such as Hindi, Tamil, and Bengali) reflect extended family relationships compared to English?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They have specific distinct words like bua, masi, chacha, mama, dada, and nana instead of broad terms like 'uncle'" },
            { id: "b", text: "They have no words for grandparents" },
            { id: "c", text: "They use one single word for every relative" },
            { id: "d", text: "They forbid calling elders by kinship names" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Specific kinship terms distinguish maternal vs paternal uncles, aunts, and grandparents, reflecting the warmth and clarity of family bonds.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How do everyday acts at home—such as tidying one's desk, helping elders, and saving water/electricity—connect to values like kartavya and seva?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Practising duty (kartavya) and selfless care (seva) at home builds empathy that strengthens the wider community" },
            { id: "b", text: "Children have zero responsibilities until age 25" },
            { id: "c", text: "Helping elders weakens family independence" },
            { id: "d", text: "Conserving water at home harms neighbours" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Values of duty, sharing, and mutual care begin in daily family habits and naturally extend into community solidarity.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Nuclear families living in cities cannot maintain strong bonds or mutual care with grandparents or relatives living elsewhere.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Both nuclear and joint families stay closely bonded across distances through regular visits, festivals, calls, and mutual support.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about families and community solidarity:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "In Jhabua (MP), the Bhil community practises Halma to build rainwater structures and plant trees voluntarily" },
            { id: "b", text: "A nuclear family consists of parents (or a single parent) and their children" },
            { id: "c", text: "Community kitchens and volunteers support families during floods and disasters" },
            { id: "d", text: "Communities function best when neighbours never cooperate with each other" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) highlight real family structures and community solidarity; cooperation—not isolation—keeps neighbourhoods resilient.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Governance",
      description:
        "Why rules and government exist; three organs (Legislature, Executive, Judiciary), three tiers (Local, State, Central), and Grassroots Democracy.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Imagine roads without traffic rules or schools without schedules—chaos would follow! <strong>Governance</strong> is the system of making rules (laws), putting them into action, and ensuring fairness for every citizen. Chapter 10 explains the <strong>three organs of government</strong>, <strong>three levels (tiers) of government in India</strong>, and why <strong>democracy</strong> means rule by the people.</p>
        <ul>
          <li>Distinguish the roles of the <strong>Legislature, Executive, and Judiciary</strong> and explain checks &amp; balances.</li>
          <li>Allocate responsibilities across <strong>Local, State, and Central (Union)</strong> governments.</li>
          <li>Contrast <strong>direct democracy</strong> (e.g., Gram Sabha) with <strong>representative democracy</strong> (MPs/MLAs).</li>
        </ul>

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
              <td>Makes, debates, and updates laws</td>
              <td>Parliament (Lok Sabha &amp; Rajya Sabha) &amp; State Vidhan Sabhas</td>
            </tr>
            <tr>
              <td><strong>Executive</strong></td>
              <td>Implements/enforces laws and runs public services</td>
              <td>Prime Minister, Chief Ministers, Ministers, Police, Civil Servants</td>
            </tr>
            <tr>
              <td><strong>Judiciary</strong></td>
              <td>Interprets laws, settles disputes, punishes lawbreakers, protects rights</td>
              <td>Supreme Court, High Courts, District Courts</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Three Tiers (Levels) of Indian Government</span>
          <ol>
            <li><strong>Local Government:</strong> Villages (Panchayats) &amp; Cities (Municipalities) — solves immediate daily issues like water, local roads, sanitation.</li>
            <li><strong>State Government:</strong> Police, state highways, state schools &amp; health across a state.</li>
            <li><strong>Central / Union Government:</strong> National defence, railways, foreign affairs, currency, communications across all India.</li>
          </ol>
        </div>

        <h2>3. Solved Examples & Civic Reasoning</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Checks and Balances</span>
          <p><strong>Question:</strong> Why shouldn't one single person make laws, enforce them, AND act as judge?</p>
          <p><strong>Answer:</strong> Separating <strong>Legislature, Executive, and Judiciary</strong> prevents misuse of absolute power—each organ keeps watch ("checks and balances") so citizens' rights and justice stay protected!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Representative Democracy &amp; Universal Adult Franchise</span>
          <p>In a country of 1.4 billion citizens, everyone cannot sit in one hall to vote on every law—so all adult citizens aged <strong>18+</strong> elect <strong>representatives</strong> (MLAs for state assemblies and MPs for Parliament) to speak and decide on their behalf!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — National &amp; Judicial Mottos + Dr. A.P.J. Abdul Kalam</span>
          <p><strong>"Satyameva Jayate"</strong> (Truth alone triumphs) is India's national motto, while the Supreme Court's motto is <em>"Yato Dharmastato Jayah"</em> (Where there is dharma/righteousness, there is victory). Dr. Kalam reminded youth to work with integrity for a vibrant nation.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Direct vs Representative Democracy (and "Organs" vs "Levels"!)</span>
          <ul>
            <li>Do not confuse the <strong>3 Organs</strong> (Legislature, Executive, Judiciary) with the <strong>3 Levels/Tiers</strong> (Local, State, Union)!</li>
            <li><strong>Gram Sabha</strong> in a village is <em>direct</em> democracy (all adult villagers attend directly), whereas Parliament/Assemblies are <em>representative</em> democracy!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Governance — 3 Organs vs 3 Tiers Quick Reference",
          description: "Clear distinction between Legislature/Executive/Judiciary and Local/State/Central tiers.",
          htmlContent: `
            <h2>Governance Quick Reference</h2>
            <ul>
              <li><strong>3 Organs (Separation of Powers):</strong> Legislature (makes laws) | Executive (implements) | Judiciary (justice/courts).</li>
              <li><strong>3 Tiers (Levels):</strong> Local (Panchayat/Municipality) | State (Police, State Highways) | Union/Central (Defence, Currency, Foreign Affairs).</li>
              <li><strong>Democracy:</strong> Greek <em>demos</em> (people) + <em>kratos</em> (rule); Voting age in India = <strong>18+</strong>.</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "What does 'democracy' mean from its Greek roots (demos + kratos), and at what age do Indian citizens gain the right to vote?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rule by the people; age 18 and above" },
            { id: "b", text: "Rule by monarchs; age 25 and above" },
            { id: "c", text: "Rule by judges only; age 30 and above" },
            { id: "d", text: "Rule without laws; age 12 and above" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Demos (people) + kratos (rule) means 'rule by the people', and under Universal Adult Franchise in India all citizens aged 18+ can vote.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are India's national motto and the Supreme Court of India's motto respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'Satyameva Jayate' and 'Yato Dharmastato Jayah'" },
            { id: "b", text: "'Vasudhaiva Kutumbakam' and 'Sapta Sindhu'" },
            { id: "c", text: "'Halma' and 'Anekantavada'" },
            { id: "d", text: "'Meluhha' and 'Jambudvipa'" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "'Satyameva Jayate' (Truth alone triumphs) is India's national motto, while 'Yato Dharmastato Jayah' (Where there is dharma/righteousness, there is victory) is the Supreme Court's motto.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does a village Gram Sabha differ from Parliament or a State Vidhan Sabha in democratic participation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gram Sabha is direct democracy where all adult voters participate directly, whereas Parliament/Vidhan Sabhas are representative democracy through elected MPs/MLAs" },
            { id: "b", text: "Gram Sabha only includes school students, while Parliament includes all 1.4 billion citizens in one hall" },
            { id: "c", text: "Both are examples of monarchy" },
            { id: "d", text: "Gram Sabha passes national defence budgets" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "In a small village, all adult voters can gather directly in a Gram Sabha (direct democracy); at state/national scale, citizens elect MLAs and MPs (representative democracy).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In India's system of governance, the three 'organs' of government mean the exact same thing as the three 'tiers' of government.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The three organs are Legislature, Executive, and Judiciary (branches of power), whereas the three tiers are Local, State, and Central/Union levels.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about India's organs and levels of government:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Legislature includes Parliament (Lok Sabha & Rajya Sabha) and State Vidhan Sabhas" },
            { id: "b", text: "The Executive implements laws through ministers, police, and civil servants" },
            { id: "c", text: "State Governments handle state police, state highways, and state health/education" },
            { id: "d", text: "Local Gram Panchayats control India's national railways and foreign treaties" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) accurately describe Indian governance; national railways and foreign affairs belong to the Union (Central) Government.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Local Government in Rural Areas",
      description:
        "Panchayati Raj three-tier system (Gram Panchayat, Panchayat Samiti, Zila Parishad), Gram Sabha, Sarpanch, and Child-Friendly Panchayats.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>If a village handpump breaks or a school road needs repair, people shouldn't have to travel all the way to the state capital! India's <strong>Panchayati Raj System</strong> brings grassroots democracy directly to over 6 lakh villages so local residents plan, fund, and solve local problems themselves.</p>
        <ul>
          <li>Describe the <strong>three-tier Panchayati Raj structure</strong> (Village, Block, District).</li>
          <li>Distinguish clearly between the <strong>Gram Sabha</strong> and the <strong>Gram Panchayat</strong>.</li>
          <li>Highlight inspiring examples of <strong>Child-Friendly Panchayats (Bal Sabhas)</strong> and women leadership.</li>
        </ul>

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
              <td>Elected head: <strong>Sarpanch / Pradhan</strong> + Ward Panchs; handles local roads, drinking water, streetlights, primary schools, sanitation, birth/death records</td>
            </tr>
            <tr>
              <td><strong>2. Block Level</strong></td>
              <td><strong>Panchayat Samiti</strong> (Janpad Panchayat / Mandal Parishad)</td>
              <td>Links village panchayats across a development block; coordinates bigger schemes &amp; funds</td>
            </tr>
            <tr>
              <td><strong>3. District Level</strong></td>
              <td><strong>Zila Parishad</strong></td>
              <td>Top rural tier overseeing district-wide rural development plans &amp; budgets</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Panchayat Secretary &amp; Patwari</span>
          <p>Alongside elected leaders (Sarpanch &amp; Panchs), a government-appointed <strong>Panchayat Secretary</strong> maintains official records, calls meetings, and tracks accounts, while a <strong>Patwari</strong> maintains village land records.</p>
        </div>

        <h2>3. Solved Examples & Real Inspiring Cases</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Gram Sabha vs Gram Panchayat</span>
          <p><strong>Distinction:</strong> The <strong>Gram Sabha</strong> is the general assembly of <em>ALL adult voters (18+)</em> in a village. The <strong>Gram Panchayat</strong> is the smaller <em>elected council</em> (Sarpanch + Ward Panchs) that executes decisions and answers to the Gram Sabha!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Bal Sabha &amp; Child-Friendly Panchayats</span>
          <p>Across states like Rajasthan (<em>Bal Panchayats</em>), Maharashtra (<em>Hiware Bazar / Tarangwadi</em>), and Sikkim (<em>Sangkhu Radhu Khandu</em>), children participate in Bal Sabhas to raise issues like fixing school boundary walls, ending child labour/child marriage, and building safe playgrounds!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Women's Representation &amp; Kautilya's Arthashastra</span>
          <p>At least <strong>one-third (33%)</strong> (and up to 50% in many states) of seats in Panchayats are reserved for women, empowering remarkable women Sarpanches like Dnyaneshwar Kamble and Popatrao Pawar's water-conservation teams across India! Ancient texts like Kautilya's <em>Arthashastra</em> also described village-to-regional administration units.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Three Tiers in Order</span>
          <p><strong>Village:</strong> Gram Panchayat &rarr; <strong>Block:</strong> Panchayat Samiti &rarr; <strong>District:</strong> Zila Parishad! Remember that the <em>Gram Sabha</em> is NOT a separate elected council—it is the assembly of ALL village voters!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Rural Local Government — 3-Tier Panchayati Raj Sheet",
          description: "Quick summary of Gram Sabha vs Gram Panchayat, 3 rural tiers, and Bal Sabhas.",
          htmlContent: `
            <h2>Panchayati Raj Quick Sheet</h2>
            <ul>
              <li><strong>3 Tiers:</strong> Gram Panchayat (Village) &rarr; Panchayat Samiti (Block) &rarr; Zila Parishad (District).</li>
              <li><strong>Gram Sabha:</strong> ALL 18+ adult voters of the village (direct democracy).</li>
              <li><strong>Sarpanch / Pradhan:</strong> Elected head of Gram Panchayat; 33%+ seats reserved for women.</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "Which intermediate tier of the Panchayati Raj system coordinates development schemes across a block of villages?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gram Sabha" },
            { id: "b", text: "Panchayat Samiti (Janpad Panchayat / Mandal Parishad)" },
            { id: "c", text: "Mahanagar Nigam" },
            { id: "d", text: "Supreme Court" },
          ],
          correctAnswers: ["b"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "Panchayat Samiti operates at the block level, linking village Gram Panchayats with the district-level Zila Parishad.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are the roles of a government-appointed Panchayat Secretary and a Patwari in rural governance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Panchayat Secretary keeps official records, calls meetings, and tracks accounts, while the Patwari maintains village land records" },
            { id: "b", text: "Both are elected mayors of metropolitan cities" },
            { id: "c", text: "The Patwari commands the navy, while the Secretary runs airlines" },
            { id: "d", text: "Neither keeps any written records" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Alongside elected Panchs and the Sarpanch, the Panchayat Secretary handles official Panchayat records/accounts and the Patwari maintains village land records.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What kinds of real issues have children raised through Bal Sabhas and Child-Friendly Panchayats in states like Rajasthan, Maharashtra, and Sikkim?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Fixing school boundary walls, ending child labour/child marriage, and creating safe playgrounds" },
            { id: "b", text: "Launching rockets to Jupiter" },
            { id: "c", text: "Replacing Zila Parishad budgets with video games" },
            { id: "d", text: "Closing down all village primary schools" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Child-Friendly Panchayats and Bal Sabhas empower children to voice needs such as school safety, ending child labour/marriage, and playgrounds.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Under India's Panchayati Raj system, no seats are reserved for women in Gram Panchayats.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. At least one-third (33%)—and up to 50% in many states—of Panchayat seats are reserved for women.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Panchayati Raj and rural local government:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Gram Panchayat (Sarpanch + Ward Panchs) is accountable to the Gram Sabha" },
            { id: "b", text: "Kautilya's Arthashastra described structured village-to-regional administrative units in ancient India" },
            { id: "c", text: "Panchayati Raj brings grassroots democracy to over 6 lakh Indian villages" },
            { id: "d", text: "The Gram Sabha consists only of 5 appointed government officers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) are true; the Gram Sabha includes ALL adult registered voters (18+) of the village.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Local Government in Urban Areas",
      description:
        "Urban local bodies (Mahanagar Nigam, Nagar Palika, Nagar Panchayat), Ward Committees, Mayor, Municipal Commissioner, and civic duties.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Just as villages have Panchayats, India's growing towns and cities need clean drinking water, garbage collection, streetlights, parks, storm drains, and fire services. Chapter 12 explains <strong>Urban Local Bodies (ULBs)</strong>—how cities of different population sizes govern themselves, how they raise funds, and how citizens partner with municipalities!</p>
        <ul>
          <li>Match city population size to the right Urban Local Body: <strong>Municipal Corporation, Municipal Council, or Nagar Panchayat</strong>.</li>
          <li>Explain the roles of <strong>Wards, Ward Councillors, Mayor, and Municipal Commissioner</strong>.</li>
          <li>Identify municipal revenue sources and civic participation examples (like Indore's cleanliness success).</li>
        </ul>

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
              <td>Elected <strong>Mayor</strong> &amp; Councillors + Appointed IAS <strong>Municipal Commissioner</strong></td>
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

        <div class="note-box note-box-blue">
          <span class="note-box-title">Elected Leaders vs Appointed Administrators</span>
          <p>In a Municipal Corporation, the <strong>Mayor</strong> and <strong>Ward Councillors</strong> are elected by citizens, whereas the <strong>Municipal Commissioner</strong> is a trained government administrator appointed to execute policies and manage municipal staff daily.</p>
        </div>

        <h2>3. Solved Examples & Civic Partnership</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — How Urban Local Bodies Raise Funds</span>
          <p><strong>Sources of Revenue:</strong> Property tax (house/land tax), water charges, trade licence fees, parking/market fees, and development grants from the State Government.</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Indore's Cleanliness Success (Citizen + Municipality)</span>
          <p>Indore repeatedly ranked India's cleanest city under Swachh Survekshan because residents actively segregated household waste into wet (compostable), dry (recyclable), and hazardous bins alongside the Municipal Corporation's prompt door-to-door collection!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Wards &amp; Ward Committees</span>
          <p>Cities are divided into smaller neighbourhoods called <strong>Wards</strong>, each electing a Ward Councillor and forming Ward Committees so citizens can quickly report broken drains, potholes, water leaks, or stray animal issues.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Oldest Municipal Corporation in India</span>
          <p>The <strong>Greater Chennai Corporation</strong> (established in <strong>1688</strong> as Madras Corporation) is India's oldest municipal institution! Also remember: rural = <em>Panchayat</em>; urban = <em>Municipality</em>.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Urban Local Government — ULBs, Wards & Revenue Sheet",
          description: "Quick match of city sizes to Mahanagar Nigam, Nagar Palika, Nagar Panchayat, and revenue.",
          htmlContent: `
            <h2>Urban Local Bodies Quick Sheet</h2>
            <ul>
              <li><strong>&gt;10 Lakh City:</strong> Municipal Corporation (<em>Mahanagar Nigam</em>; Mayor + Commissioner).</li>
              <li><strong>1–10 Lakh Town:</strong> Municipal Council (<em>Nagar Palika</em>).</li>
              <li><strong>Transitioning Town:</strong> Nagar Panchayat | <strong>Oldest in India:</strong> Chennai (1688).</li>
              <li><strong>Funds:</strong> Property tax, water/market fees, trade licences, state grants.</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "Which Urban Local Bodies govern medium-sized towns (1–10 lakh population) and smaller towns transitioning from rural to urban respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Municipal Council (Nagar Palika) and Nagar Panchayat" },
            { id: "b", text: "Zila Parishad and Gram Sabha" },
            { id: "c", text: "Mahanagar Nigam and Lok Sabha" },
            { id: "d", text: "Panchayat Samiti and High Court" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Cities above 10 lakh have a Municipal Corporation (Mahanagar Nigam), 1–10 lakh towns have a Municipal Council (Nagar Palika), and transitioning towns have a Nagar Panchayat.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In a Municipal Corporation, how does the Mayor differ from the Municipal Commissioner?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Mayor is elected by citizens/councillors, whereas the Municipal Commissioner is an appointed government administrator executing policies daily" },
            { id: "b", text: "The Municipal Commissioner is elected every month, while the Mayor is appointed by the army" },
            { id: "c", text: "Both titles refer to the exact same person" },
            { id: "d", text: "Neither works inside cities" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Citizens elect Ward Councillors and the Mayor, while the Municipal Commissioner is a trained civil servant (IAS) appointed to oversee day-to-day municipal administration.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which citizen habit partnered with municipal door-to-door collection to help Indore repeatedly win India's cleanest city ranking?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Household waste segregation into wet (compostable), dry (recyclable), and hazardous bins" },
            { id: "b", text: "Burning all plastic waste on main roads" },
            { id: "c", text: "Dumping garbage into storm drains" },
            { id: "d", text: "Abolishing all Ward Committees" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Indore's success shows civic partnership: residents carefully segregate household waste at source alongside prompt municipal collection and recycling.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Municipal Corporations fund their roads, streetlights, and water pipelines solely by printing their own currency notes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Urban local bodies raise revenue through property taxes, water/parking/market fees, trade licences, and State Government grants.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid sources of funds for Urban Local Bodies (Municipalities):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Property tax on houses and land" },
            { id: "b", text: "Water charges and market/parking fees" },
            { id: "c", text: "Trade licence fees and State Government grants" },
            { id: "d", text: "Customs tariffs on foreign military aircraft" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Property tax, water/market fees, trade licences, and state grants fund urban local bodies; international customs belong to the Union Government.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Value of Work",
      description:
        "Economic (income-earning) vs Non-economic (unpaid care, volunteering, seva) activities, payment in money vs kind, and dignity of labour.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>A shopkeeper sells groceries for money, while a grandmother cooks lunch lovingly for her grandchildren or a youth volunteer teaches street children for free. Does unpaid work have value? <strong>YES—enormous value!</strong> Chapter 13 distinguishes <strong>Economic</strong> and <strong>Non-Economic</strong> activities, compares modes of compensation (salary, wage, fee, payment in kind), and honours the dignity of every honest task.</p>
        <ul>
          <li>Classify human activities into <strong>economic (income-earning)</strong> and <strong>non-economic (unpaid care/seva)</strong>.</li>
          <li>Distinguish <strong>salary, daily wages, professional fees, and payment in kind</strong>.</li>
          <li>Appreciate community service traditions like <em>langar, seva, Swachh Bharat, and Van Mahotsav</em>.</li>
        </ul>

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

        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Ways Economic Work Is Paid</span>
          <ul>
            <li><strong>Salary:</strong> Fixed monthly pay (e.g., schoolteacher, software engineer).</li>
            <li><strong>Wage:</strong> Daily or hourly pay (e.g., construction worker, mason).</li>
            <li><strong>Fee:</strong> Charge per consultation/service (e.g., lawyer, private doctor, plumber).</li>
            <li><strong>Payment in Kind:</strong> Goods like grain or fruit given instead of cash (still an economic activity!).</li>
          </ul>
        </div>

        <h2>3. Solved Examples & Case Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 1 — Same Action, Different Category!</span>
          <p><strong>Problem:</strong> Chef Kavita cooks meals at a busy restaurant, and at home she cooks dinner for her son. Classify both!</p>
          <p><strong>Solution:</strong> Cooking at the restaurant earns a salary &rarr; <strong>Economic activity</strong>. Cooking for her son out of parental love &rarr; <strong>Non-economic activity</strong>! (Same with a teacher teaching students at school vs helping her own younger sister at home.)</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Case 2 — Payment in Kind vs Volunteering</span>
          <p><strong>Key Check:</strong> If a farm helper receives 50 kg of mangoes in return for harvest labour, that is <strong>payment in kind</strong> (an <em>economic</em> activity because there is agreed material compensation). Volunteering at a flood camp for free is <strong>non-economic</strong>!</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Case 3 — Swachh Bharat &amp; Community Seva</span>
          <p>Volunteering in community cleanliness drives, planting saplings during Van Mahotsav, or serving meals at a community kitchen (<em>langar / prasad</em>) builds social harmony and deserves deep respect.</p>
        </div>

        <h2>4. Common Misconceptions & Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">"Non-Economic" Does NOT Mean "Unimportant"!</span>
          <p>Unpaid family care, eldercare, and community <em>seva</em> hold society together—they simply aren't measured in rupees! Every honest job—whether sanitation work, farming, tailoring, or surgery—carries equal dignity.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "The Value of Work — Economic vs Non-Economic Sheet",
          description: "Quick reference for economic vs non-economic work and salary/wage/fee/kind payments.",
          htmlContent: `
            <h2>Value of Work Quick Sheet</h2>
            <ul>
              <li><strong>Economic:</strong> Done for income/livelihood (Salary, Wage, Fee, Profit, or <strong>Payment in Kind</strong>).</li>
              <li><strong>Non-Economic:</strong> Done out of love, duty, or <em>seva</em> (family care, <em>langar</em>, volunteering).</li>
              <li><strong>Rule:</strong> Same skill (cooking, teaching) switches category based on whether it is done for payment or affection!</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "How do a salary, a wage, and a professional fee differ as modes of economic payment?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Salary is fixed monthly pay; wage is daily/hourly pay; fee is a charge per consultation or service" },
            { id: "b", text: "Salary is always paid in rice; wage is unpaid; fee is only for school students" },
            { id: "c", text: "All three are non-economic volunteering" },
            { id: "d", text: "Only daily wages count as economic work" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Teachers/engineers receive monthly salaries, construction workers/masons earn daily wages, and doctors/lawyers/plumbers charge professional fees.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Chef Kavita cooks meals at a busy restaurant for a monthly salary, and at home she cooks dinner for her son out of love. How are these two activities classified?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Restaurant cooking is economic; cooking for her son at home is non-economic" },
            { id: "b", text: "Both are non-economic because cooking is always unpaid" },
            { id: "c", text: "Both are economic activities" },
            { id: "d", text: "Home cooking is payment in kind" },
          ],
          correctAnswers: ["a"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "The exact same skill switches category depending on whether it is performed for income/livelihood (economic) or affection/care (non-economic).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If a harvest helper receives 50 kg of mangoes in return for farm work instead of cash, how is this work classified?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "An economic activity (payment in kind), because there is agreed material compensation" },
            { id: "b", text: "A non-economic activity, because no paper rupee notes were exchanged" },
            { id: "c", text: "An illegal municipal tax" },
            { id: "d", text: "Unpaid family care" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Payment in kind—receiving goods like grain or fruit for agreed labour—is still an economic activity.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Serving free meals at a community langar or planting saplings during a Van Mahotsav volunteer drive is a non-economic activity.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Community seva, langar service, and volunteering are done out of care, gratitude, or civic duty without expecting monetary return.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about the Value of Work and Dignity of Labour:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A schoolteacher teaching in class for pay is economic, while helping her younger sister at home is non-economic" },
            { id: "b", text: "Honest work such as sanitation, farming, tailoring, and surgery all carry equal human dignity" },
            { id: "c", text: "Unpaid parenting, eldercare, and seva have immense social value even though not measured in rupees" },
            { id: "d", text: "Only high-paying office jobs deserve respect in society" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a), (b), and (c) capture the core message of dignity of labour and the priceless value of both paid and unpaid work.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Economic Activities Around Us",
      description:
        "Three sectors of the economy—Primary (agriculture/mining), Secondary (manufacturing/processing), Tertiary (services)—and Amul dairy cooperative case study.",
      htmlContent: `
        <h2>1. Learning Objectives & Introduction</h2>
        <p>Trace a glass of milk, a cotton T-shirt, or a wooden notebook back to its origins! Every product passes through three interconnected economic sectors: <strong>Primary</strong> (extracting from nature), <strong>Secondary</strong> (transforming into finished goods), and <strong>Tertiary</strong> (transporting, selling, banking, and serving). Chapter 14 also celebrates India's famous <strong>AMUL Milk Cooperative</strong> and the <strong>White Revolution</strong>!</p>
        <ul>
          <li>Classify jobs and industries accurately into <strong>Primary, Secondary, and Tertiary</strong> sectors.</li>
          <li>Trace supply chains (e.g., milk, cotton, paper) to prove how all three sectors depend on one another.</li>
          <li>Explain how farmer cooperatives like <strong>AMUL (Anand, Gujarat)</strong> eliminate exploitation by middlemen.</li>
        </ul>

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

        <div class="note-box note-box-blue">
          <span class="note-box-title">Secondary Value Addition &amp; Recycling</span>
          <p>Secondary factories add value to primary raw materials—for example, turning bamboo/wood pulp into paper notebooks, or turning sugarcane into jaggery and sugar! Recycling 1 tonne of waste paper saves ~17 trees and cuts water &amp; electricity waste.</p>
        </div>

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
        {
          text: "Which leaders guided dairy farmers in Anand (Gujarat) in building the AMUL cooperative to end exploitation by middlemen?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sardar Vallabhbhai Patel, Tribhuvandas Patel, and Dr. Verghese Kurien" },
            { id: "b", text: "Tenzing Norgay and Edmund Hillary" },
            { id: "c", text: "Megasthenes and Xuanzang" },
            { id: "d", text: "Gargi and Maitreyi" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Guided by Sardar Vallabhbhai Patel, Tribhuvandas Patel, and Dr. Verghese Kurien, Anand's dairy cooperative transformed India's dairy economy (White Revolution).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Approximately how many trees are saved by recycling 1 tonne of waste paper in paper manufacturing?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "2 trees" },
            { id: "b", text: "17 trees" },
            { id: "c", text: "500 trees" },
            { id: "d", text: "0 trees" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Recycling 1 tonne of waste paper saves roughly 17 trees while also conserving large amounts of water and electricity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Trace a cotton T-shirt's supply chain in order: (1) growing cotton on farms, (2) spinning yarn & stitching shirts in mills, (3) trucking & selling shirts in a store. Which sector sequence is this?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Primary -> Secondary -> Tertiary" },
            { id: "b", text: "Tertiary -> Primary -> Secondary" },
            { id: "c", text: "Secondary -> Tertiary -> Primary" },
            { id: "d", text: "Primary -> Tertiary -> Primary" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "Growing cotton harvests from nature (Primary); spinning and stitching manufacture goods (Secondary); trucking and retail provide services (Tertiary).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The Secondary (manufacturing) sector can operate completely independently without any raw materials from the Primary sector or transport/retail services from the Tertiary sector.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. All three sectors are deeply interdependent: bakeries need farmers' wheat (Primary) and delivery trucks/shops (Tertiary) to reach consumers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate sector matches in the dairy supply chain:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Milking cows on a farm belongs to the Primary sector" },
            { id: "b", text: "Making butter, cheese, and milk powder in a processing plant belongs to the Secondary sector" },
            { id: "c", text: "Transporting and selling milk cartons at a retail shop belongs to the Tertiary sector" },
            { id: "d", text: "Grazing dairy cattle in a village belongs to the Tertiary sector" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 2,
          negativeMarks: 0.25,
          explanation:
            "(a) Primary, (b) Secondary, and (c) Tertiary are exact matches; dairy herding/milking is a Primary activity.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
