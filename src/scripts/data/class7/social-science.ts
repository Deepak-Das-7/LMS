import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS7_SOCIAL_SCIENCE: SeedSubjectSpec = {
  name: "Social Science",
  description:
    "Exploring Society: India and Beyond (NCERT Class 7, Parts I & II) — Integrated Geography, Ancient & Classical Indian History, Sacred Heritage, Civics & Constitution, Economics, Farming, Neighbours, and Personal Finance.",
  books: [
    {
      title: "Class 7 Exploring Society — Complete History, Geography, Civics & Economics Guide",
      author: "EduPulse Social Science Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Downloadable PDF handbook summarizing India's physiographic divisions, weather & monsoon climates, Janapadas to Gupta Empire, sacred geography, democracy & Constitution, money/markets, infrastructure, agriculture, neighbours, and personal finance.",
      fileName: "class7-exploring-society-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Theme A & B: India & the World: Land, Weather & History (Ch. 1 - 8)",
          lines: [
            "1. Geographical Diversity of India: Himalayas (Himadri, Himachal, Shivalik), Northern Plains, Thar Desert, Peninsular Plateau, Coastal Plains, Islands (Andaman-Nicobar & Lakshadweep).",
            "2. Understanding Weather: Elements (temperature, pressure, humidity, precipitation, wind) & instruments (thermometer, barometer, hygrometer, rain gauge, anemometer).",
            "3. Climates of India: SW Monsoon (June-Sept), NE/Retreating Monsoon (Oct-Nov), latitude, altitude, distance from sea, Western Ghats rain shadow.",
            "4. New Beginnings (Cities & States): Second Urbanization in Ganga Plains, 16 Mahajanapadas (Magadha, Vajji gana-sangha), iron tools & punch-marked coins.",
            "5. Rise of Empires: Nandas, Mauryan Empire (Chandragupta, Kautilya's Arthashastra, Ashoka's Dhamma & rock edicts).",
            "6. Age of Reorganisation: Sungas, Satavahanas (Gautamiputra Satakarni), Cholas, Cheras, Pandyas (Sangam Age), Kushanas (Kanishka) & Silk Route.",
            "7. Gupta Era: Samudragupta, Chandragupta II, Nalanda University, Aryabhata, Kalidasa, Iron Pillar at Mehrauli (rust-resistant metallurgy).",
            "8. How Land Becomes Sacred: Tirthas, rivers (Ganga, Kaveri), Jyotirlingas, Shakti Peethas, Buddhist/Jain/Sikh pilgrimage networks fostering unity.",
          ],
        },
        {
          heading: "Theme C & D: Governance, Constitution, Money & Markets (Ch. 9 - 13)",
          lines: [
            "9. Types of Government: Democracy (Direct & Representative), Monarchy (Absolute/Constitutional), Dictatorship, Theocracy, Oligarchy.",
            "10. Constitution of India: Adopted 26 Nov 1949, enacted 26 Jan 1950; Dr. B.R. Ambedkar (Drafting Chair); Preamble (Sovereign, Socialist, Secular, Democratic Republic); Fundamental Rights & Duties.",
            "11. From Barter to Money: Double coincidence of wants problem -> Commodity money -> Metallic coins -> Paper currency (RBI) -> Digital UPI.",
            "12. Understanding Markets: Weekly haats, neighbourhood shops, malls, wholesale vs retail, supply-demand, MRP & consumer rights.",
            "13. Infrastructure: Physical (roads, rail, ports, power, digital fibre) & Social (schools, hospitals) driving productivity.",
          ],
        },
        {
          heading: "Part II: Farming, Neighbours, Medieval History, Society, Governance & Finance (Ch. 13 - 20)",
          lines: [
            "13. Farming, Soils & Food Security: Alluvial, black, red, laterite soils; Kharif (monsoon) vs Rabi (winter) vs Zaid crops; sustainable irrigation & PDS.",
            "14. India & Her Neighbours: Land neighbours (Pakistan, China, Nepal, Bhutan, Bangladesh, Myanmar, Afghanistan) & Maritime (Sri Lanka, Maldives); SAARC/BIMSTEC cooperation.",
            "15. Empires and Kingdoms (6th to 10th Centuries): Pushyabhutis (Harshavardhana), Chalukyas (Pulakeshin II), Pallavas (Mamallapuram), Tripartite Struggle (Palas, Pratiharas, Rashtrakutas), Nalanda & Ellora.",
            "16. Turning Tides (11th and 12th Centuries): Imperial Cholas (Rajaraja I, Rajendra I, Brihadeeswarar, Uttaramerur sabha), Hoysalas, Chandelas (Khajuraho), Mahmud of Ghazni & Muhammad Ghori, Al-Biruni.",
            "17. India, a Home to Many: Vasudhaiva Kutumbakam; arrival and flourishing of Syriac Christians, Jews, Parsis, Arab Mappilas, Siddis, Armenians, Bahais, Tibetan Buddhists & WWII Polish children.",
            "18. The State, the Government, and You: State vs Government, Constitution supremacy, Union/State/Local tiers, Vidhan Sabha, Governor, Chief Minister & active citizenship.",
            "19. Infrastructure: Physical (roads, rail, ports, power, digital fibre) & Social (schools, hospitals) driving productivity.",
            "20. Personal Finance, Banking & Savings: Income vs expenses, Needs vs Wants, simple budgeting, bank savings accounts, interest, and UPI safety.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 7 Social Science — Part I (Geography, History & Heritage) Exam",
      description:
        "Comprehensive Part I exam covering Physical Geography, Weather & Climate, Mahajanapadas to Gupta Empire, and Sacred Geography (Ch. 1–8).",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Geographical Diversity of India",
        "Understanding the Weather",
        "Climates of India",
        "New Beginnings: Cities and States",
        "The Rise of Empires",
        "The Age of Reorganisation",
        "The Gupta Era: An Age of Tireless Creativity",
        "How the Land Becomes Sacred",
      ],
    },
    {
      title: "Class 7 Social Science — Part II (History, Civics, Economics & Contemporary India) Exam",
      description:
        "Comprehensive Part II exam covering Government, Constitution, Money & Markets, Farming, Neighbours, 6th–12th Century Kingdoms, India's Plural Heritage, State Governance, Infrastructure, and Personal Finance.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "From Rulers to the Ruled: Types of Government",
        "The Constitution of India: An Introduction",
        "From Barter to Money",
        "Understanding Markets",
        "Farming, Soils, and Food Security",
        "India and Her Neighbours",
        "Empires and Kingdoms: 6th to 10th Centuries",
        "Turning Tides: 11th and 12th Centuries",
        "India, a Home to Many",
        "The State, the Government, and You",
        "Infrastructure: Engine of India’s Development",
        "Personal Finance, Banking, and Savings",
      ],
    },
  ],
  chapters: [
    {
      title: "Geographical Diversity of India",
      description:
        "Theme A — India's major physiographic divisions: Himalayas, Northern Plains, Thar Desert, Peninsular Plateau, Coastal Plains, and Island groups.",
      htmlContent: `
        <h2>1. Learning Objectives & Big Picture</h2>
        <p>India spans snow-clad Himalayan peaks, fertile river valleys, arid sand dunes, ancient volcanic plateaus, lush coasts, and coral islands. This rich <strong>geographical diversity</strong> shapes India's rivers, soils, crops, architecture, and cultural traditions.</p>

        <h2>2. Six Major Physiographic Divisions of India</h2>
        <table>
          <thead>
            <tr>
              <th>Physiographic Region</th>
              <th>Key Features & Sub-divisions</th>
              <th>Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. The Himalayan Mountains</strong></td>
              <td>Three parallel ranges: <em>Himadri</em> (Greater, snowbound), <em>Himachal</em> (Lesser, hill stations), <em>Shivalik</em> (Outer foothills)</td>
              <td>Act as climatic barrier; feed perennial rivers (Ganga, Indus, Brahmaputra)</td>
            </tr>
            <tr>
              <td><strong>2. The Northern Plains</strong></td>
              <td>Built by Indus, Ganga, and Brahmaputra alluvium</td>
              <td>Flat, ultra-fertile "food bowl" supporting dense population</td>
            </tr>
            <tr>
              <td><strong>3. The Thar (Great Indian) Desert</strong></td>
              <td>Western Rajasthan; sand dunes, low rainfall (&lt; 150 mm), Luni seasonal river</td>
              <td>Solar power hub; Indira Gandhi Canal supports oasis farming</td>
            </tr>
            <tr>
              <td><strong>4. The Peninsular Plateau</strong></td>
              <td>Ancient triangular landmass: Central Highlands &amp; Deccan Plateau; bordered by Western &amp; Eastern Ghats</td>
              <td>Rich in minerals (iron, coal); black cotton soil (Deccan Trap)</td>
            </tr>
            <tr>
              <td><strong>5. The Coastal Plains</strong></td>
              <td>Western Coast (Konkan, Malabar) &amp; wider Eastern Coast (deltas of Mahanadi, Godavari, Krishna, Kaveri)</td>
              <td>Ports, fisheries, rice deltas, coconut &amp; spice cultivation</td>
            </tr>
            <tr>
              <td><strong>6. The Island Groups</strong></td>
              <td><strong>Andaman &amp; Nicobar</strong> (Bay of Bengal, volcanic/tectonic, Barren Island) &amp; <strong>Lakshadweep</strong> (Arabian Sea, coral atolls)</td>
              <td>Marine biodiversity, strategic maritime security</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Conceptual & Map-Based Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Perennial vs Peninsular Rivers</span>
          <p><strong>Question:</strong> Why do Himalayan rivers like the Ganga carry water year-round whereas Peninsular rivers like the Godavari depend heavily on monsoon rain?</p>
          <p><strong>Answer:</strong> Himalayan rivers are fed by <strong>both melting mountain glaciers/snow and summer monsoon rain</strong>, keeping them perennial. Peninsular rivers lack glacial sources and rely primarily on seasonal rainfall.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Eastern vs Western Coastal Plains</span>
          <p><strong>Question:</strong> Contrast India's Western and Eastern Coastal Plains.</p>
          <p><strong>Answer:</strong> The <strong>Western Coast</strong> is narrow and rocky with estuaries (Narmada, Tapi), whereas the <strong>Eastern Coast</strong> is much wider and flatter with huge fertile <strong>deltas</strong> formed by east-flowing rivers.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Island Origins</span>
          <p><strong>Question:</strong> How do Lakshadweep islands differ geologically from Andaman &amp; Nicobar?</p>
          <p><strong>Answer:</strong> <strong>Lakshadweep</strong> consists of small flat <strong>coral islands</strong> (atolls) in the Arabian Sea, while <strong>Andaman &amp; Nicobar</strong> are elevated peaks of submerged mountain ranges in the Bay of Bengal (including India's only active volcano on Barren Island).</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Order Himalayan ranges North &rarr; South: <strong>Himadri &rarr; Himachal &rarr; Shivalik</strong>.</li>
            <li>Remember: <strong>Narmada and Tapi</strong> flow Westward into the Arabian Sea through rift valleys, unlike most Peninsular rivers!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which is the northernmost and highest snow-covered parallel range of the Himalayas?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shivalik" },
            { id: "b", text: "Himachal" },
            { id: "c", text: "Himadri (Greater Himalayas)" },
            { id: "d", text: "Aravalli" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Himadri (Greater Himalayas) is the northernmost and loftiest range containing peaks like Everest and Kanchenjunga.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Indian island group is primarily formed of coral deposits (atolls) in the Arabian Sea?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Andaman Islands" },
            { id: "b", text: "Nicobar Islands" },
            { id: "c", text: "Lakshadweep Islands" },
            { id: "d", text: "Majuli Island" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Lakshadweep lies in the Arabian Sea off Kerala's coast and is composed of small coral islands.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Western Coastal Plain of India is wider and has larger river deltas than the Eastern Coastal Plain.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The Eastern Coastal Plain is wider and hosts major deltas (Mahanadi, Godavari, Krishna, Kaveri); the Western Coast is narrower.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about India's geographical diversity:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Northern Plains are formed by fertile alluvial soil from Indus, Ganga, and Brahmaputra" },
            { id: "b", text: "The Deccan Plateau is rich in mineral resources and black soil" },
            { id: "c", text: "Narmada and Tapi flow westward into the Arabian Sea" },
            { id: "d", text: "The Thar Desert receives the highest annual rainfall in India" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true. The Thar Desert is arid (<150 mm rain); Mawsynram/Cherrapunji in Meghalaya receive the highest rainfall (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Arranged strictly from North to South, what is the correct order of the three parallel Himalayan mountain ranges?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shivalik → Himachal → Himadri" },
            { id: "b", text: "Himadri (Greater) → Himachal (Lesser) → Shivalik (Outer)" },
            { id: "c", text: "Himachal → Himadri → Shivalik" },
            { id: "d", text: "Shivalik → Himadri → Himachal" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Moving southward from Tibet toward the Northern Plains, the Himalayas descend across Himadri (highest, snowbound), Himachal (middle hill stations), and Shivalik (outer foothills).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do Himalayan rivers such as the Ganga carry water all year round, whereas Peninsular rivers like the Godavari experience sharp seasonal lows in summer?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Himalayan rivers flow backward from the ocean" },
            { id: "b", text: "Peninsular plateaus have zero rainfall during the monsoon" },
            { id: "c", text: "Himalayan rivers are perennial—fed by both melting mountain glaciers and summer monsoon rains—while Peninsular rivers rely primarily on seasonal monsoon rain" },
            { id: "d", text: "Only Himalayan rivers pass through soil" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Dual feeding from Himalayan snow/glaciers and monsoon downpours keeps northern rivers flowing continuously, unlike rain-fed Peninsular rivers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A geography expedition compares India's two island groups: Island Group X lies in the Bay of Bengal and includes India's only active volcano on Barren Island, while Island Group Y lies in the Arabian Sea as low flat coral atolls. Identify X and Y.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "X = Andaman & Nicobar Islands (submerged mountain peaks); Y = Lakshadweep Islands (coral atolls)" },
            { id: "b", text: "X = Lakshadweep Islands; Y = Andaman & Nicobar Islands" },
            { id: "c", text: "X = Majuli River Island; Y = Rameswaram Island" },
            { id: "d", text: "X = Sri Lanka; Y = Diu Island" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Andaman & Nicobar in the Bay of Bengal are tectonic/volcanic peaks (hosting Barren Island volcano), whereas Lakshadweep in the Arabian Sea consists of tiny coral atolls.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The Indira Gandhi Canal delivers irrigation water into parts of Rajasthan's Thar Desert, where annual rainfall stays below 150 mm and the Luni is a seasonal river.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Canal irrigation transformed arid western desert belts into productive oasis farmland alongside growing solar power hubs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate comparisons among India's coastal plains, plateaus, and mountain divisions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Western Coastal Plain includes the Konkan and Malabar coasts with estuaries of Narmada and Tapi" },
            { id: "b", text: "The wide Eastern Coastal Plain hosts fertile deltas of the Mahanadi, Godavari, Krishna, and Kaveri" },
            { id: "c", text: "The Peninsular Plateau comprises the Central Highlands and Deccan Plateau bordered by Western and Eastern Ghats" },
            { id: "d", text: "The Shivalik foothills are taller and colder than the Greater Himalayas (Himadri)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Western coast estuaries (a), eastern deltas (b), and Peninsular divisions (c) are accurate. Himadri is the highest snow-bound Himalayan range, not Shivalik (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Understanding the Weather",
      description:
        "Theme A — Atmospheric layers (troposphere), elements of weather, measuring instruments (thermometer, barometer, hygrometer, rain gauge, anemometer), and weather forecasting.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Before stepping out with an umbrella or planning a harvest, people check the <strong>weather</strong>—the day-to-day state of the atmosphere in the <strong>troposphere</strong> (the lowest atmospheric layer where clouds, rain, and winds occur). Chapter 2 introduces how meteorologists measure every weather element accurately.</p>

        <h2>2. Elements of Weather & Measuring Instruments</h2>
        <table>
          <thead>
            <tr>
              <th>Weather Element</th>
              <th>Instrument</th>
              <th>Unit / Principle</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Temperature</strong></td>
              <td>Maximum–Minimum Thermometer / Digital Sensor</td>
              <td><span class="note-formula">&deg;C</span> (Celsius); measures hotness/coldness of air</td>
            </tr>
            <tr>
              <td><strong>Atmospheric Pressure</strong></td>
              <td><strong>Barometer</strong> (Aneroid / Mercury)</td>
              <td>Millibars (<span class="note-formula">mb</span>) or Hectopascals (<span class="note-formula">hPa</span>); falling pressure warns of storms!</td>
            </tr>
            <tr>
              <td><strong>Humidity</strong></td>
              <td><strong>Hygrometer</strong></td>
              <td>Percentage (<span class="note-formula">%</span>) of water vapour present in air</td>
            </tr>
            <tr>
              <td><strong>Precipitation (Rainfall)</strong></td>
              <td><strong>Rain Gauge</strong></td>
              <td>Millimetres (<span class="note-formula">mm</span>) collected in open space away from trees/roofs</td>
            </tr>
            <tr>
              <td><strong>Wind Speed &amp; Direction</strong></td>
              <td><strong>Anemometer</strong> (speed) &amp; <strong>Wind Vane</strong> (direction)</td>
              <td>km/h or knots; wind is named by the direction it blows <em>FROM</em></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Pressure & Wind Rule</span>
          <p>Air always blows from a region of <strong>High Pressure</strong> to a region of <strong>Low Pressure</strong>. The greater the pressure difference, the stronger and faster the wind!</p>
        </div>

        <h2>3. Solved Conceptual Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Why Keep Stevenson Screens White & Louvred?</span>
          <p><strong>Question:</strong> Why are meteorological thermometers placed inside white ventilated wooden boxes (Stevenson screens) instead of direct sunlight?</p>
          <p><strong>Answer:</strong> Direct sunlight would heat the glass bulb above true air temperature. White louvred walls reflect solar heat while letting ambient air circulate freely for accurate shade-air readings.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Reading Falling Barometer Pressure</span>
          <p><strong>Question:</strong> A coastal weather station notices a sudden, sharp drop in barometer pressure. What weather event should fishermen be warned about?</p>
          <p><strong>Answer:</strong> A sharp pressure drop signals warm air rising rapidly—often heralding strong winds, heavy rain, or an approaching <strong>cyclone/storm</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Naming Wind Direction</span>
          <p><strong>Question:</strong> If a wind vane's arrow points toward the West, which direction is the wind blowing from?</p>
          <p><strong>Answer:</strong> A wind vane points into the incoming wind—so the wind is a <strong>Westerly wind</strong> (blowing <em>from</em> West toward East).</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Keep instruments straight: <strong>Barometer</strong> = Pressure; <strong>Hygrometer</strong> = Humidity; <strong>Anemometer</strong> = Wind Speed.</li>
            <li>Weather changes hourly/daily; <strong>Climate</strong> is the 30+ year average pattern.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which instrument measures atmospheric air pressure to help predict storms?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Hygrometer" },
            { id: "b", text: "Barometer" },
            { id: "c", text: "Anemometer" },
            { id: "d", text: "Rain gauge" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A barometer measures atmospheric pressure; a rapid drop indicates low-pressure storm conditions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does a hygrometer measure?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Wind direction" },
            { id: "b", text: "Relative humidity (moisture in air)" },
            { id: "c", text: "Daily rainfall in mm" },
            { id: "d", text: "Solar UV index" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A hygrometer measures humidity—the amount of water vapour present in the air.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Wind always blows naturally from a region of low atmospheric pressure to a region of high atmospheric pressure.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Air moves from High Pressure areas toward Low Pressure areas.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about weather observation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Most weather phenomena take place in the lowest layer, the troposphere" },
            { id: "b", text: "An anemometer uses spinning cups to measure wind speed" },
            { id: "c", text: "A rain gauge should be placed in an open area away from trees and walls" },
            { id: "d", text: "Weather and climate mean the exact same thing" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are accurate. Weather is short-term daily conditions, whereas climate is a multi-decade average (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do weather stations enclose air thermometers inside white, slatted wooden boxes (Stevenson screens) rather than leaving them in direct sunlight?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To prevent rain from ever cooling the air" },
            { id: "b", text: "Direct sunlight would heat the glass bulb above true shade-air temperature, whereas white louvred walls reflect solar heat while letting ambient air circulate freely" },
            { id: "c", text: "To convert Celsius temperatures directly into millibars" },
            { id: "d", text: "Because glass thermometers stop working in daylight" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "True meteorological air temperature must be measured in the shade with unobstructed air circulation so solar radiation does not artificially inflate the reading.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "If a wind vane's pointer arrow turns directly toward the West, from which direction is the wind blowing and what is it named?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Blowing from the East (Easterly wind)" },
            { id: "b", text: "Blowing from the North (Northerly wind)" },
            { id: "c", text: "Blowing from the West toward the East (Westerly wind)" },
            { id: "d", text: "There is zero wind moving" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A wind vane points into the oncoming wind, and winds are always named after the direction they blow FROM—so pointing West indicates a Westerly wind.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A coastal weather buoy in the Bay of Bengal detects a rapid, steep drop in atmospheric pressure from 1012 hPa to 984 hPa over six hours. What warning should meteorologists issue?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Warn coastal communities and fishermen of strong winds, heavy rain, or an approaching storm/cyclone caused by rapidly rising warm air" },
            { id: "b", text: "Announce prolonged dry heatwaves with calm seas" },
            { id: "c", text: "Expect instant freezing snowfall along the beach" },
            { id: "d", text: "Ignore the reading because pressure never affects wind" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sharp barometer drops signal intense low-pressure formation as warm air rises rapidly, drawing surrounding high-pressure air inward in powerful storm winds.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "A rain gauge measures precipitation accurately even when placed directly underneath dense tree branches or near a building roof overhang.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Trees block rainfall or drip extra drops after rain stops, and walls deflect wind; a rain gauge must sit in an unobstructed open area.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate pairings of weather instruments with their primary measurement units:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Maximum–Minimum Thermometer — degrees Celsius (°C)" },
            { id: "b", text: "Barometer — millibars (mb) or hectopascals (hPa)" },
            { id: "c", text: "Hygrometer — relative humidity percentage (%)" },
            { id: "d", text: "Anemometer — soil mineral acidity (pH)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Thermometer (°C), Barometer (mb/hPa), and Hygrometer (%) match accurately; an anemometer measures wind speed in km/h or knots, not soil pH (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Climates of India",
      description:
        "Theme A — Weather vs climate, factors shaping India's climate (latitude, altitude, sea distance, relief), Southwest & Retreating Monsoons, and regional climate zones.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Why is Leh freezing cold while Kochi stays warm and humid year-round, and why does Mumbai flood in July while Chennai receives peak rain in November? Chapter 3 explains the geographical drivers of India's <strong>tropical monsoon climate</strong>.</p>

        <h2>2. Five Factors Controlling Climate</h2>
        <table>
          <thead>
            <tr>
              <th>Factor</th>
              <th>How It Shapes Temperature / Rain</th>
              <th>Indian Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Latitude</strong></td>
              <td>Closer to Equator = stronger direct sun</td>
              <td>Kanyakumari (8&deg;N) is warmer than Amritsar (31&deg;N)</td>
            </tr>
            <tr>
              <td><strong>Altitude (Elevation)</strong></td>
              <td>Temperature drops ~6.5&deg;C per 1,000 m height</td>
              <td>Shimla &amp; Ooty stay cool in summer compared to nearby plains</td>
            </tr>
            <tr>
              <td><strong>Distance from the Sea</strong></td>
              <td>Oceans moderate coastal temperatures (maritime vs continental)</td>
              <td>Mumbai has mild range; Delhi has extreme hot summers &amp; cold winters</td>
            </tr>
            <tr>
              <td><strong>Topography / Relief</strong></td>
              <td>Mountains force moist winds upward to rain (windward) leaving leeward side dry (<strong>rain shadow</strong>)</td>
              <td>Mawsynram &amp; Mahabaleshwar (heavy rain) vs interior Deccan (dry)</td>
            </tr>
            <tr>
              <td><strong>Monsoon Winds</strong></td>
              <td>Seasonal wind reversal between land and Indian Ocean</td>
              <td>SW Monsoon (Jun–Sep) &amp; Retreating NE Monsoon (Oct–Nov)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Southwest vs Retreating (Northeast) Monsoon</span>
          <ul>
            <li><strong>Southwest Monsoon (June–September):</strong> Intense summer heat creates low pressure over NW India; moist ocean winds split into <em>Arabian Sea branch</em> and <em>Bay of Bengal branch</em>, bringing ~75–80% of India's annual rain.</li>
            <li><strong>Retreating / NE Monsoon (October–November):</strong> Land cools into high pressure; winds reverse direction, pick up moisture over the Bay of Bengal, and deliver vital winter rain to <strong>Tamil Nadu &amp; coastal Andhra Pradesh</strong>.</li>
          </ul>
        </div>

        <h2>3. Solved Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Mumbai vs Pune Rainfall Contrast</span>
          <p><strong>Question:</strong> Mumbai and Pune are barely 150 km apart, yet Mumbai receives ~2,200 mm rain while Pune receives ~700 mm. Why?</p>
          <p><strong>Answer:</strong> Mumbai sits on the <strong>windward side</strong> of the Western Ghats, where Arabian Sea winds rise and dump heavy rain. Pune lies just across the crest on the <strong>leeward (rain-shadow) side</strong>, receiving dry descending air.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Shimla vs Ludhiana</span>
          <p><strong>Question:</strong> Why is Shimla pleasantly cool in May while Ludhiana at nearly the same latitude swelters above 42&deg;C?</p>
          <p><strong>Answer:</strong> <strong>Altitude!</strong> Shimla sits above 2,200 m where air is thinner and cooler, whereas Ludhiana sits on low plains.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Why Tamil Nadu Rains Late</span>
          <p><strong>Question:</strong> Why does Chennai receive its heaviest rainfall in October–December instead of July?</p>
          <p><strong>Answer:</strong> During June–September, Tamil Nadu lies in the rain shadow of the Western Ghats. In October–November, <strong>retreating Northeast Monsoon winds</strong> sweep over the Bay of Bengal and strike the Coromandel Coast directly.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember "Monsoon" comes from the Arabic word <em>Mausim</em> meaning <strong>season</strong> (seasonal reversal of winds).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Why does Pune receive significantly less monsoon rainfall than Mumbai despite being only ~150 km away?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pune is closer to the Equator" },
            { id: "b", text: "Pune lies on the leeward (rain-shadow) side of the Western Ghats" },
            { id: "c", text: "Pune sits at sea level" },
            { id: "d", text: "Monsoon winds never cross the Arabian Sea" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Moist winds lose most rain ascending the windward Western Ghats near Mumbai, leaving Pune in the drier rain-shadow zone.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Indian coastal state receives its primary rainfall during the Retreating (Northeast) Monsoon in October–November?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gujarat" },
            { id: "b", text: "Kerala" },
            { id: "c", text: "Tamil Nadu" },
            { id: "d", text: "Rajasthan" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Retreating winds cross the Bay of Bengal and bring abundant rainfall to Tamil Nadu and coastal Andhra Pradesh.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Inland cities like Delhi experience much greater annual temperature extremes than coastal cities like Mumbai.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Oceans heat and cool slowly, giving coastal cities a moderating maritime climate compared to extreme continental interiors.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL factors that directly influence India's regional climates:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Altitude above sea level (e.g., Himalayas cooling hill stations)" },
            { id: "b", text: "Latitude and the Tropic of Cancer passing through central India" },
            { id: "c", text: "Seasonal reversal of Southwest and Northeast Monsoon winds" },
            { id: "d", text: "Phases of the Moon" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Altitude (a), latitude (b), and monsoon winds (c) shape climate; lunar phases (d) affect tides, not regional climate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "From which Arabic word does the term 'Monsoon' derive, and what phenomenon does it describe?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mausim, meaning 'season'—describing the seasonal reversal of winds between landmass and ocean" },
            { id: "b", text: "Madina, meaning 'mountain ridge'" },
            { id: "c", text: "Marhab, meaning 'desert sandstorm'" },
            { id: "d", text: "Mizan, meaning 'ocean tide'" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Arab sailors coined 'mausim' for the predictable seasonal wind reversal over the Arabian Sea that carried sailing vessels between India and West Asia.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Air temperature generally drops by ~6.5°C for every 1,000 m gain in altitude. If a town on the plains at 200 m elevation records 36°C in May, approximately what temperature would a nearby hill station at 2,200 m elevation record?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "30°C" },
            { id: "b", text: "23°C" },
            { id: "c", text: "16°C" },
            { id: "d", text: "49°C" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Step 1: Elevation difference = 2,200 m - 200 m = 2,000 m (2 km). Step 2: Temperature drop = 2 × 6.5°C = 13°C. Step 3: Expected hill station temperature = 36°C - 13°C = 23°C.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Why does Chennai (Tamil Nadu) receive most of its annual rainfall during October–December rather than June–September?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "No moisture exists over the Indian Ocean during June–September" },
            { id: "b", text: "Chennai sits above 3,000 m in the Himalayas" },
            { id: "c", text: "In June–September Tamil Nadu sits in the Western Ghats rain shadow; in October–November retreating Northeast Monsoon winds cross the Bay of Bengal and strike the Coromandel Coast" },
            { id: "d", text: "Arabian Sea winds push rain exclusively toward Ladakh" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "As land cools in autumn, retreating Northeast Monsoon winds sweep across the warm Bay of Bengal, picking up fresh moisture before drenching coastal Tamil Nadu and Andhra Pradesh.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The Southwest Monsoon (June–September) divides into the Arabian Sea branch and Bay of Bengal branch, delivering roughly 75–80% of India's yearly rainfall.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Driven by intense summer low pressure over northwestern India, moist ocean winds surge northward in two main branches from June to September.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true explanations for India's diverse regional climates:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kanyakumari (~8°N, closer to the Equator) remains warmer year-round than Amritsar (~31°N)" },
            { id: "b", text: "Oceans moderate coastal Mumbai's temperatures while landlocked Delhi endures sharp seasonal extremes" },
            { id: "c", text: "Mawsynram and Mahabaleshwar receive heavy rain because they sit on the windward side of hills/ghats" },
            { id: "d", text: "High altitude makes Shimla hotter than Ludhiana every summer" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Latitude (a), maritime moderation vs continentality (b), and orographic windward rain (c) explain India's climate zones accurately; higher elevation cools Shimla well below Ludhiana (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "New Beginnings: Cities and States",
      description:
        "Theme B — Second Urbanization in the Ganga Plains (~600 BCE), Janapadas to 16 Mahajanapadas, Magadha's rise, Vajji gana-sangha, iron technology, and punch-marked coins.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>About a thousand years after the Harappan cities declined, bustling fortified towns re-emerged across the fertile Ganga basin around <strong>600 BCE</strong>—a transformation historians call the <strong>Second Urbanization</strong>. Chapter 4 traces how small territorial clans (<em>Janapadas</em>) consolidated into sixteen mighty <strong>Mahajanapadas</strong>.</p>

        <h2>2. Monarchies vs Gana-Sanghas & Rise of Magadha</h2>
        <table>
          <thead>
            <tr>
              <th>Political Form</th>
              <th>How Rulers Were Chosen</th>
              <th>Examples & Features</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Monarchy (Rajya)</strong></td>
              <td>Hereditary king holding central authority</td>
              <td><strong>Magadha</strong>, Kosala, Avanti, Vatsa; standing armies, regular taxes</td>
            </tr>
            <tr>
              <td><strong>Gana / Sangha (Republic)</strong></td>
              <td>Assembly of elders/chiefs (<em>Rajas</em>) debating &amp; voting together</td>
              <td><strong>Vajji</strong> (capital Vaishali), Malla; collective decisions</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Magadha Became the Strongest Mahajanapada</span>
          <ul>
            <li><strong>Fertile Alluvial Plains:</strong> Ganga and Son rivers yielded surplus rice and grains.</li>
            <li><strong>Rich Iron Deposits:</strong> Nearby Jharkhand/Bihar iron ore produced superior ploughshares and weapons.</li>
            <li><strong>Elephants &amp; Timber:</strong> Dense forests supplied war elephants and timber for chariots and forts.</li>
            <li><strong>River Highways &amp; Strategic Capitals:</strong> First Rajagriha (ringed by five hills), later Pataliputra at river confluences.</li>
          </ul>
        </div>

        <h2>3. Solved Historical Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Role of Iron & Punch-Marked Coins</span>
          <p><strong>Question:</strong> How did iron tools and silver punch-marked coins accelerate the Second Urbanization?</p>
          <p><strong>Answer:</strong> Heavy iron axes cleared dense Ganga forests and deep iron ploughshares boosted harvests, creating food surpluses to feed artisans and traders. Silver <strong>punch-marked coins (<em>Karshapanas</em>)</strong> replaced slow barter, powering long-distance trade.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Vajji's Democratic Tradition</span>
          <p><strong>Question:</strong> How did governance in Vajji differ from Magadha?</p>
          <p><strong>Answer:</strong> While Magadha was ruled by a single hereditary monarch, <strong>Vajji</strong> was a <em>gana-sangha</em> confederacy where hundreds of elected/clan leaders met in assembly halls (<em>santhagara</em>) to debate laws and defence collectively.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Varna & Jati Shifts</span>
          <p><strong>Question:</strong> What social changes accompanied new crafts and towns in this era?</p>
          <p><strong>Answer:</strong> Specialized occupational groups (potters, weavers, smiths, merchants) organized into guilds (<em>shrenis</em>), and social divisions solidified into hereditary <em>varnas</em> and regional <em>jatis</em>.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Distinguish <strong>Harappan First Urbanization</strong> (~2600 BCE, Indus) from <strong>Second Urbanization</strong> (~600 BCE, Ganga Plains, Iron Age).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which Mahajanapada was governed as a republican confederacy (gana-sangha) with its capital at Vaishali?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Magadha" },
            { id: "b", text: "Vajji" },
            { id: "c", text: "Avanti" },
            { id: "d", text: "Gandhara" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Vajji (capital Vaishali) was a prominent gana-sangha where assemblies of leaders made decisions collectively.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What technological advance played the biggest role in clearing Ganga forests and increasing crop yields during the Second Urbanization?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Steam tractors" },
            { id: "b", text: "Iron axes and iron ploughshares" },
            { id: "c", text: "Bronze needles" },
            { id: "d", text: "Windmills" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Widespread use of stronger iron tools enabled clearing dense forests and ploughing heavy alluvial soil.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The 'Second Urbanization' refers to the rise of Indus Valley cities like Harappa and Mohenjo-daro.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Harappa/Mohenjo-daro represent the First Urbanization; the Second Urbanization occurred in the Ganga Plains around 600 BCE.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL advantages that helped Magadha emerge as the dominant Mahajanapada:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rich nearby iron ore mines for tools and weapons" },
            { id: "b", text: "Fertile alluvial plains watered by Ganga and Son" },
            { id: "c", text: "Dense forests providing war elephants and timber" },
            { id: "d", text: "Total absence of rivers or trade routes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Iron mines (a), fertile plains (b), and forest elephants/timber (c) boosted Magadha; rivers actually gave Magadha great transport routes (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "During India's Second Urbanization (~600 BCE), what roles did 'shrenis' and silver 'Karshapanas' play in town life?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shrenis were military forts; Karshapanas were iron ploughs" },
            { id: "b", text: "Shrenis were organized guilds of artisans and merchants, and Karshapanas were silver punch-marked coins facilitating long-distance trade" },
            { id: "c", text: "Shrenis were river boats; Karshapanas were clay pots" },
            { id: "d", text: "Both terms referred to royal palace gardens" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Specialized occupational guilds (shrenis) regulated craft standards and credit, while standardized silver punch-marked coins (Karshapanas) replaced cumbersome barter.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did governance in the Vajji Mahajanapada (capital Vaishali) differ politically from Magadha?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Vajji was ruled by foreign Greek kings" },
            { id: "b", text: "Magadha held public referendums daily while Vajji had a single absolute monarch" },
            { id: "c", text: "Magadha was a hereditary monarchy with centralized royal power, whereas Vajji was a gana-sangha republic where clan leaders (Rajas) met in assembly halls (santhagara) to debate and vote collectively" },
            { id: "d", text: "Neither Magadha nor Vajji collected taxes or maintained armies" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ancient India featured both centralized monarchies (Magadha, Kosala, Avanti) and early oligarchic/republican confederacies (gana-sanghas like Vajji and Malla).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Around 600 BCE, agricultural prosperity across the Ganga plains directly spurred the growth of fortified towns and specialized crafts. Reason (R): Heavy iron axes cleared dense forests and deep iron ploughshares boosted crop yields, generating food surpluses to sustain non-farming artisans and merchants.",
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
            "Iron-age agriculture created reliable grain surpluses across the Ganga basin, enabling division of labour, guild towns, and coinage.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Magadha's early capital Rajagriha was naturally defended by five surrounding hills, and its later capital Pataliputra stood strategically at river confluences.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Both hill-fortified Rajagriha and riverine Pataliputra (at the Ganga–Son–Gandak junction) gave Magadha huge defensive and commercial advantages.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL historically accurate statements about India's Janapadas and Mahajanapadas:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Small territorial clan settlements (Janapadas) gradually merged into sixteen prominent Mahajanapadas" },
            { id: "b", text: "The Second Urbanization (~600 BCE) centred in the Ganga Plains, distinct from earlier Bronze Age Harappan cities (~2600 BCE)" },
            { id: "c", text: "Specialized occupational groups evolved into hereditary varnas and regional jatis alongside urban guilds" },
            { id: "d", text: "Coins were completely unknown during the Mahajanapada period" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Janapada-to-Mahajanapada consolidation (a), Ganga Iron Age urbanization (b), and guild/social changes (c) are accurate; silver/copper punch-marked coins thrived in this era (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Rise of Empires",
      description:
        "Theme B — Nanda dynasty, Alexander's invasion, Chandragupta Maurya & Kautilya's Arthashastra, Mauryan administration, and Emperor Ashoka's Kalinga turning point & Dhamma.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>How does a single kingdom grow into a vast multicultural <strong>empire</strong> stretching from Afghanistan to Karnataka? Chapter 5 explores India's first pan-Indian empire—the <strong>Mauryan Empire</strong> (321–185 BCE)—built by Chandragupta Maurya and Kautilya, and transformed morally by Emperor Ashoka.</p>

        <h2>2. Mauryan Administration & Ashoka's Dhamma</h2>
        <table>
          <thead>
            <tr>
              <th>Key Figure / Text</th>
              <th>Role / Contribution</th>
              <th>Historical Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Chandragupta Maurya</strong></td>
              <td>Founded Mauryan Empire (321 BCE) overthrowing Nandas; defeated Seleucus Nicator</td>
              <td>Unified northern and central India from capital Pataliputra</td>
            </tr>
            <tr>
              <td><strong>Kautilya (Chanakya)</strong></td>
              <td>Scholar-strategist; authored <em>Arthashastra</em></td>
              <td>Outlined statecraft, taxation, espionage, and <em>Saptanga</em> (7 limbs of state)</td>
            </tr>
            <tr>
              <td><strong>Megasthenes</strong></td>
              <td>Greek ambassador at Pataliputra; wrote <em>Indica</em></td>
              <td>Recorded urban municipal boards, roads, and prosperity</td>
            </tr>
            <tr>
              <td><strong>Emperor Ashoka</strong></td>
              <td>Grandson of Chandragupta; conquered Kalinga (261 BCE) then renounced war</td>
              <td>Promoted <strong>Dhamma</strong> (non-violence, tolerance, welfare) via Prakrit/Brahmi edicts</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Ashoka's Pillar & National Symbols</span>
          <p>Ashoka's <strong>Lion Capital of Sarnath</strong> is India's State Emblem, and the 24-spoked <strong>Dharma Chakra</strong> adorns the centre of our National Flag!</p>
        </div>

        <h2>3. Solved Historical Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Kingdom vs Empire</span>
          <p><strong>Question:</strong> What distinguishes an empire like the Mauryan Empire from an ordinary kingdom?</p>
          <p><strong>Answer:</strong> An empire covers a vast expanse encompassing diverse languages, regions, and conquered tributary kingdoms, requiring a hierarchical bureaucracy, provincial governors (<em>kumars</em> at Taxila, Ujjain, Tosali, Suvarnagiri), and standardized coinage/roads.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Why Ashoka Chose Prakrit & Brahmi</span>
          <p><strong>Question:</strong> Why did Ashoka carve his rock and pillar edicts in everyday <em>Prakrit</em> instead of elite Sanskrit?</p>
          <p><strong>Answer:</strong> Ashoka wanted ordinary citizens—farmers, merchants, and travellers—to read or hear his moral messages directly in the vernacular language they spoke daily.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Welfare State Under Ashoka</span>
          <p><strong>Question:</strong> How did Ashoka put <em>Dhamma</em> into practical public service?</p>
          <p><strong>Answer:</strong> He built shaded rest houses, dug wells along highways, established hospitals for both humans and animals, appointed <em>Dhamma Mahamattas</em> to promote harmony, and forbade unnecessary animal slaughter.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Ashoka's <strong>Dhamma</strong> was NOT a narrow sectarian religion—it was a universal civic ethic of compassion, truthfulness, and mutual respect among all faiths.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who authored the 'Arthashastra', the ancient Indian treatise on statecraft, economics, and governance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Megasthenes" },
            { id: "b", text: "Kautilya (Chanakya)" },
            { id: "c", text: "Kalidasa" },
            { id: "d", text: "Aryabhata" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Kautilya, advisor to Chandragupta Maurya, authored the Arthashastra detailing administration, economy, and diplomacy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which devastating battle caused Emperor Ashoka to renounce war and embrace 'Dhammavijaya' (conquest by righteousness)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Battle of Panipat" },
            { id: "b", text: "Kalinga War (261 BCE)" },
            { id: "c", text: "Battle of Hydaspes" },
            { id: "d", text: "Battle of Talikota" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Witnessing immense bloodshed and suffering in the Kalinga War (261 BCE) transformed Ashoka into a champion of peace and Dhamma.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Ashoka's rock and pillar inscriptions were composed exclusively in Greek so that Indian villagers could not read them.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Most edicts across India were written in Prakrit (Brahmi script) so common people could understand them easily (with Greek/Aramaic used only in the far northwest).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about the Mauryan Empire:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pataliputra served as the imperial capital" },
            { id: "b", text: "Megasthenes was the Greek ambassador who wrote 'Indica'" },
            { id: "c", text: "The Lion Capital at Sarnath inspired India's National Emblem" },
            { id: "d", text: "Ashoka forced every citizen to follow only one uniform ritual" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true historical facts. Ashoka's Dhamma explicitly urged respect and tolerance toward all sects (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Kautilya's 'Arthashastra', what does the 'Saptanga' doctrine describe, and which provincial capitals helped govern the vast Mauryan Empire?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Seven musical ragas played at temple festivals" },
            { id: "b", text: "Seven essential limbs of a state (ruler, ministers, territory, fort, treasury, army, allies), coordinated through provincial centres like Taxila, Ujjain, Tosali, and Suvarnagiri" },
            { id: "c", text: "Seven types of Greek sailing ships" },
            { id: "d", text: "Seven months of monsoon rain in Magadha" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Kautilya's Saptanga theory analyzed the seven interlocking pillars of statecraft, while royal princes (kumars) oversaw major Mauryan provinces from Taxila, Ujjain, Tosali, and Suvarnagiri.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Emperor Ashoka deliberately engrave his rock and pillar edicts across India in everyday Prakrit (using Brahmi script) instead of elite Sanskrit?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because Sanskrit stone cutters refused to carve rocks" },
            { id: "b", text: "Because Greek ambassadors banned Sanskrit inside Pataliputra" },
            { id: "c", text: "So that ordinary villagers, farmers, merchants, and travellers could understand his moral message of Dhamma directly in their spoken tongue" },
            { id: "d", text: "Because Prakrit was spoken exclusively in Athens" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ashoka communicated in local vernacular Prakrit (and Greek/Aramaic along northwestern borders) so every subject could grasp his ethical guidance firsthand.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "After witnessing the suffering of the Kalinga War (261 BCE), how did Emperor Ashoka put 'Dhamma' into everyday public service across the Mauryan Empire?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By digging wells, building shaded roadside rest houses, opening medical hospitals for both humans and animals, and appointing Dhamma Mahamattas to promote harmony" },
            { id: "b", text: "By shutting down all highways and forbidding internal trade" },
            { id: "c", text: "By imposing triple war taxes on Kalinga farmers forever" },
            { id: "d", text: "By replacing all public doctors with military recruiters" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ashoka pioneered an early welfare state grounded in compassion (ahimsa), public health for humans and beasts, highway facilities, and mutual respect among faiths.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Chandragupta Maurya established the Mauryan Empire around 321 BCE after overthrowing the Nanda dynasty and later defeated or concluded a treaty with Seleucus Nicator.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Guided by Kautilya, Chandragupta unified northern and central India and sent war elephants while receiving Megasthenes as Greek envoy at Pataliputra.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements comparing empires, Mauryan symbols, and Ashoka's Dhamma:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "An empire governs vast diverse regions and tributary kingdoms via a hierarchical bureaucracy, standardized coins, and highways" },
            { id: "b", text: "The 24-spoked Dharma Chakra at the centre of India's National Flag comes from Ashoka's Sarnath Lion Capital" },
            { id: "c", text: "Ashoka's Dhamma was a universal civic ethic of truthfulness, compassion, and religious tolerance—not a narrow sect" },
            { id: "d", text: "Megasthenes authored the 'Arthashastra' after invading Taxila" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Empire structure (a), Sarnath Dharma Chakra (b), and Dhamma's universal ethic (c) are true. Megasthenes wrote 'Indica', whereas Kautilya authored 'Arthashastra' (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Age of Reorganisation",
      description:
        "Theme B — Post-Mauryan India (~200 BCE–300 CE): Sungas, Satavahanas, Sangam kingdoms (Cholas, Cheras, Pandyas), Indo-Greeks, Kushanas, Silk Route trade, and Gandhara/Mathura art.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>After the Mauryan Empire fractured around 185 BCE, vibrant regional powers flourished across North, Deccan, and South India while overland <strong>Silk Route</strong> and maritime Indian Ocean trade linked India with Rome, Central Asia, and Southeast Asia.</p>

        <h2>2. Major Post-Mauryan Powers</h2>
        <table>
          <thead>
            <tr>
              <th>Dynasty / Region</th>
              <th>Notable Rulers / Features</th>
              <th>Cultural &amp; Economic Legacy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sungas &amp; Chedis</strong></td>
              <td>Pushyamitra Sunga; Kharavela of Kalinga (Hathigumpha inscription)</td>
              <td>Expanded Bharhut &amp; Sanchi stone railings and stupas</td>
            </tr>
            <tr>
              <td><strong>Satavahanas (Deccan)</strong></td>
              <td>Gautamiputra Satakarni; Pratishthana (Paithan) capital</td>
              <td>Rock-cut Buddhist caves (Karle, Nasik); maritime ship coins; matronyms</td>
            </tr>
            <tr>
              <td><strong>Sangam Kingdoms (South)</strong></td>
              <td><strong>Cholas</strong> (Kaveripattinam), <strong>Cheras</strong> (Muziris), <strong>Pandyas</strong> (Madurai)</td>
              <td>Rich Tamil Sangam poetry; Roman gold coins traded for pepper &amp; pearls</td>
            </tr>
            <tr>
              <td><strong>Kushanas (NW &amp; North)</strong></td>
              <td><strong>Kanishka</strong>; Peshawar &amp; Mathura capitals</td>
              <td>Controlled Silk Route branch; gold coins; <strong>Gandhara &amp; Mathura</strong> Buddha statues</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Cultural Fusion: Gandhara vs Mathura Art</span>
          <p><strong>Gandhara School</strong> blended Indian Buddhist themes with Greco-Roman realism (wavy hair, draped robes in grey schist), while <strong>Mathura School</strong> used indigenous red sandstone with serene Indian motifs—giving birth to the earliest iconic statues of the Buddha!</p>
        </div>

        <h2>3. Solved Historical Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Why Were Roman Gold Coins Found in Tamil Nadu?</span>
          <p><strong>Question:</strong> Archaeologists discovered hoards of Roman gold coins in South India. What does this prove?</p>
          <p><strong>Answer:</strong> During the Sangam Age, Chera, Chola, and Pandya ports (like Muziris and Arikamedu) exported black pepper ("black gold"), pearls, ivory, and fine textiles to the Roman Empire, earning huge inflows of Roman gold coins.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Kanishka's Contribution</span>
          <p><strong>Question:</strong> Why is Kushana emperor Kanishka remembered across Asian history?</p>
          <p><strong>Answer:</strong> He patronized the Fourth Buddhist Council in Kashmir, supported Mahayana Buddhism's spread along the Silk Route into Central Asia and China, issued high-purity gold coins, and started the <strong>Shaka Era</strong> (78 CE).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Satavahana 'Lords of Dakshinapatha'</span>
          <p><strong>Question:</strong> Why did Satavahana kings bear names like <em>Gautamiputra</em> and stamp two-masted ships on coins?</p>
          <p><strong>Answer:</strong> Adding their mothers' names honoured maternal lineage, and ship motifs celebrated Satavahana mastery over Arabian Sea and Bay of Bengal coastal trade.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Match the three Sangam kingdoms &amp; emblems: <strong>Chola (Tiger)</strong>, <strong>Pandya (Fish)</strong>, <strong>Chera (Bow &amp; Arrow)</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which Kushana ruler patronized the Fourth Buddhist Council and is associated with the Shaka Era (78 CE)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pushyamitra Sunga" },
            { id: "b", text: "Kanishka" },
            { id: "c", text: "Gautamiputra Satakarni" },
            { id: "d", text: "Karikala Chola" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Emperor Kanishka was the greatest Kushana ruler, patron of Mahayana Buddhism, Gandhara/Mathura art, and the 78 CE Shaka Era.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why were Roman gold coins discovered in large numbers across Sangam-era South India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Romans ruled Madurai directly" },
            { id: "b", text: "Roman merchants paid gold for South Indian spices like black pepper, pearls, and textiles" },
            { id: "c", text: "Indian kings used Roman stamps only as toys" },
            { id: "d", text: "Gold mines existed inside Muziris port" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Thriving maritime trade exported pepper and luxury goods to Rome, bringing Roman bullion into Chera, Chola, and Pandya ports.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The Gandhara school of sculpture blended Indian Buddhist subjects with Greco-Roman artistic styles.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Gandhara art combined Buddhist iconography with Hellenistic realism.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL dynasties/kingdoms active during India's Age of Reorganisation (~200 BCE–300 CE):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Satavahanas of the Deccan" },
            { id: "b", text: "Cholas, Cheras, and Pandyas of Tamilakam" },
            { id: "c", text: "Kushanas controlling Silk Route trade" },
            { id: "d", text: "Mughal Empire" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Satavahanas (a), Sangam kingdoms (b), and Kushanas (c) belong to this era; the Mughal Empire arose over a millennium later in 1526 CE (d).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which option accurately pairs the three Sangam-age South Indian kingdoms with their famous royal emblems?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chola — Fish; Pandya — Bow and Arrow; Chera — Tiger" },
            { id: "b", text: "Chola — Tiger; Pandya — Fish; Chera — Bow and Arrow" },
            { id: "c", text: "Chola — Lion; Pandya — Elephant; Chera — Lotus" },
            { id: "d", text: "Chola — Bull; Pandya — Eagle; Chera — Trident" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Classical Tamilakam emblems match Cholas (Tiger, Kaveripattinam), Pandyas (Fish, Madurai), and Cheras (Bow and Arrow, Muziris).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How do art historians distinguish Buddha sculptures of the Gandhara School from those of the Mathura School?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gandhara used baked terracotta only; Mathura used cast bronze only" },
            { id: "b", text: "Gandhara statues were painted exclusively bright blue; Mathura used white marble" },
            { id: "c", text: "Gandhara used grey schist stone with Greco-Roman realism (wavy hair, folded robes), whereas Mathura used indigenous red sandstone with serene Indian iconography" },
            { id: "d", text: "Neither school ever depicted the Buddha in human form" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Both schools emerged under Kushana patronage to create India's earliest iconic Buddha images—Gandhara reflecting Greco-Roman cross-cultural fusion and Mathura rooted in Indian sculptural warmth.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Satavahana kings (such as Gautamiputra Satakarni) include maternal names in their royal titles and stamp two-masted sailing ships on coins?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Matronyms honoured maternal lineage, while two-masted ship motifs celebrated Satavahana mastery over coastal trade across the Arabian Sea and Bay of Bengal" },
            { id: "b", text: "They banned all overland bullock carts across the Deccan" },
            { id: "c", text: "Roman captains ordered Satavahana kings to draw ships" },
            { id: "d", text: "Satavahana capitals floated on wooden barges in the ocean" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ruling from Pratishthana (Paithan), Satavahana 'Lords of Dakshinapatha' honoured mothers in their names and linked inland Deccan trade with busy western and eastern seaports.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Pushyamitra Sunga and King Kharavela of Kalinga (celebrated in the Hathigumpha inscription) belonged to the post-Mauryan period when Bharhut and Sanchi stupas were enlarged with stone railings.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Following Mauryan fragmentation (~185 BCE), Sunga, Chedi (Kalinga), Satavahana, and Kushana patronage enriched stupas, caves, and trade networks.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL major trade, religious, and artistic achievements of the Age of Reorganisation (~200 BCE–300 CE):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kushana control over Silk Route links helped Mahayana Buddhism spread into Central Asia and China" },
            { id: "b", text: "Satavahanas patronized rock-cut Buddhist chaityas and viharas at Karle and Nasik" },
            { id: "c", text: "Sangam ports like Muziris and Arikamedu traded 'black gold' (pepper), pearls, and textiles with Rome" },
            { id: "d", text: "All Indian maritime voyages stopped completely until the 19th century" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Silk Route Buddhism (a), Satavahana rock-cut caves (b), and thriving Indo-Roman spice trade (c) made this era extraordinarily dynamic (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Gupta Era: An Age of Tireless Creativity",
      description:
        "Theme B — Gupta Empire (320–550 CE): Chandragupta I, Samudragupta, Chandragupta II, Faxian's account, Aryabhata, Kalidasa, Ajanta murals, Nalanda, and Mehrauli Iron Pillar.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Between the 4th and 6th centuries CE, the <strong>Gupta Empire</strong> ushered in an extraordinary flowering of Sanskrit literature, astronomy, mathematics, metallurgy, medicine, and temple art—frequently celebrated as India's Classical Age of creativity.</p>

        <h2>2. Rulers, Scholars & Scientific Marvels</h2>
        <table>
          <thead>
            <tr>
              <th>Field / Figure</th>
              <th>Key Achievement / Work</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Samudragupta</strong></td>
              <td>Celebrated in Harishena's <em>Prayaga Prashasti</em>; poet-musician shown playing the <em>veena</em> on gold coins</td>
            </tr>
            <tr>
              <td><strong>Chandragupta II (Vikramaditya)</strong></td>
              <td>Expanded to western ports; court hosted <em>Navaratnas</em> (Nine Gems); visited by Chinese pilgrim <strong>Faxian</strong></td>
            </tr>
            <tr>
              <td><strong>Aryabhata</strong></td>
              <td><em>Aryabhatiya</em>: Earth rotates on its axis; scientific explanation of eclipses; decimal place value &amp; zero; accurate <span class="note-formula">&pi; &approx; 3.1416</span></td>
            </tr>
            <tr>
              <td><strong>Varahamihira &amp; Sushruta/Charaka traditions</strong></td>
              <td>Astronomy encyclopaedia (<em>Brihat Samhita</em>), surgical &amp; Ayurvedic compendia</td>
            </tr>
            <tr>
              <td><strong>Kalidasa</strong></td>
              <td>Greatest Sanskrit poet-dramatist: <em>Abhijnanashakuntalam</em>, <em>Meghaduta</em>, <em>Raghuvamsha</em></td>
            </tr>
            <tr>
              <td><strong>Metallurgy &amp; Art</strong></td>
              <td>Rust-resistant <strong>Iron Pillar of Mehrauli</strong> (Delhi); <strong>Ajanta Caves</strong> murals; <strong>Nalanda University</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Has the Mehrauli Iron Pillar Not Rusted in 1,600 Years?</span>
          <p>Forged during Chandragupta II's reign using high-phosphorus wrought iron, its surface forms a protective passive oxide film (misawite) that shields the iron core from Delhi's monsoon humidity!</p>
        </div>

        <h2>3. Solved Historical Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Reading Prayaga Prashasti Critically</span>
          <p><strong>Question:</strong> What is a <em>Prashasti</em>, and why must historians read Harishena's Allahabad Pillar inscription carefully?</p>
          <p><strong>Answer:</strong> A <em>prashasti</em> means "in praise of" a ruler. While Samudragupta's Prayaga Prashasti gives priceless details of conquered regions, historians verify it alongside coins and other records because court poets naturally glorified their patron.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Aryabhata's Revolutionary Astronomy</span>
          <p><strong>Question:</strong> What two bold scientific breakthroughs did Aryabhata propose in 499 CE?</p>
          <p><strong>Answer:</strong> He stated that the stars appear to move westward because <strong>Earth spins on its own axis</strong>, and that eclipses are caused by shadows of Earth and the Moon—not mythical demons!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Faxian's Travelogue</span>
          <p><strong>Question:</strong> What did Chinese Buddhist scholar Faxian record about Gupta society?</p>
          <p><strong>Answer:</strong> He praised peaceful roads, free public hospitals in Pataliputra, flourishing monasteries, minimal harsh punishments, and harmonious coexistence.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Match travellers accurately: <strong>Megasthenes</strong> &rarr; Mauryan (Chandragupta Maurya); <strong>Faxian</strong> &rarr; Gupta (Chandragupta II).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which Gupta emperor is depicted playing the veena on gold coins and praised in Harishena's Prayaga Prashasti?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chandragupta I" },
            { id: "b", text: "Samudragupta" },
            { id: "c", text: "Skandagupta" },
            { id: "d", text: "Kumargupta" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Samudragupta's court poet Harishena composed the Prayaga Prashasti, and his gold coins show him playing the veena.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Gupta-era mathematician-astronomer explained that Earth rotates on its axis and gave a scientific explanation of solar and lunar eclipses?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kalidasa" },
            { id: "b", text: "Aryabhata" },
            { id: "c", text: "Kautilya" },
            { id: "d", text: "Banabhatta" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Aryabhata (author of Aryabhatiya, 499 CE) explained Earth's rotation, eclipse shadows, and decimal computation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Iron Pillar at Mehrauli (Delhi) has completely corroded into dust because Gupta metallurgists lacked iron-smelting skill.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It still stands virtually rust-free after ~1,600 years, showcasing extraordinary ancient Indian metallurgy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL achievements belonging to the Gupta Era:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kalidasa's Sanskrit masterpieces like 'Abhijnanashakuntalam'" },
            { id: "b", text: "Founding and growth of Nalanda Mahavihara as a global centre of learning" },
            { id: "c", text: "Chinese pilgrim Faxian's visit during Chandragupta II's reign" },
            { id: "d", text: "Construction of the Taj Mahal" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) belong to the Gupta Age (4th–6th century CE); the Taj Mahal was built in the 17th century under Shah Jahan (d).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What scientific explanation accounts for why the 1,600-year-old Iron Pillar at Mehrauli (Delhi) has remained practically rust-free?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It is painted weekly with synthetic plastic varnish" },
            { id: "b", text: "Gupta metallurgists forged high-phosphorus wrought iron that forms a thin, protective passive oxide film (misawite) shielding the iron core from humidity" },
            { id: "c", text: "Delhi receives zero rainfall throughout the year" },
            { id: "d", text: "The pillar is actually carved out of black granite painted silver" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Crafted during Chandragupta II's reign, the pillar's phosphorus-rich iron chemistry naturally generates a tight protective surface film preventing deep rust.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why must historians read court inscriptions such as Harishena's Prayaga Prashasti alongside coins and independent traveller records before drawing conclusions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because inscriptions were written in coded arithmetic formulas only" },
            { id: "b", text: "Because coins always give exact poems about every battle" },
            { id: "c", text: "Because a 'prashasti' ('in praise of') was composed by court poets to glorify their royal patron, so cross-checking helps separate facts from poetic exaggeration" },
            { id: "d", text: "Because all Gupta pillars have faded beyond readability" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Critical historiography cross-verifies eulogistic prashastis with numismatics, archaeology, and foreign accounts like Faxian's travelogue.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which option accurately pairs three renowned Gupta-era scholars with their landmark contributions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Aryabhata — Aryabhatiya (pi ≈ 3.1416, decimal place value); Kalidasa — Meghaduta & Raghuvamsha; Varahamihira — Brihat Samhita" },
            { id: "b", text: "Aryabhata — Indica; Kalidasa — Harshacharita; Varahamihira — Arthashastra" },
            { id: "c", text: "Aryabhata — Kitab al-Hind; Kalidasa — Kavirajamarga; Varahamihira — Sushruta Samhita" },
            { id: "d", text: "Aryabhata — Prayaga Prashasti; Kalidasa — Ashokan Edicts; Varahamihira — Sangam Lyrics" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Gupta patronage nurtured extraordinary mathematics/astronomy (Aryabhata, Varahamihira) and classical Sanskrit poetry/drama (Kalidasa).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Chinese Buddhist pilgrim Faxian visited India during the reign of Chandragupta II (Vikramaditya) and praised its peaceful roads, charitable hospitals in Pataliputra, and flourishing monasteries.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Remember to keep the two Chinese pilgrims distinct: Faxian visited under Chandragupta II (5th c. CE), while Xuanzang visited under Harshavardhana (7th c. CE).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL landmark scientific, literary, or artistic breakthroughs of the Gupta Era (320–550 CE):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Aryabhata proposed that Earth rotates on its own axis and that eclipses are caused by Earth and Moon shadows" },
            { id: "b", text: "Exquisite Buddhist narrative murals flourished inside the Ajanta Caves" },
            { id: "c", text: "Chandragupta II's court celebrated renowned scholars known as the Navaratnas (Nine Gems)" },
            { id: "d", text: "Faxian arrived in Pataliputra as Greek ambassador to Chandragupta Maurya" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Aryabhata's astronomical explanations (a), Ajanta murals (b), and Chandragupta II's Navaratnas (c) define the Gupta Classical Age; Megasthenes—not Faxian—served as Mauryan ambassador (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "How the Land Becomes Sacred",
      description:
        "Theme B/Heritage — Sacred geography of India: Tirthas, revered rivers (Ganga, Yamuna, Kaveri), mountains, sacred groves, pilgrimage networks across faiths, and cultural unity.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Across India, mountains, rivers, forests, and ancient shrines are experienced not merely as physical resources, but as living sacred landscapes (<em>Punyabhumi</em>). Chapter 8 explores how pilgrimages (<em>Tirtha-yatra</em>) across Hindu, Buddhist, Jain, and Sikh traditions wove India into an interconnected cultural network long before modern railways.</p>

        <h2>2. India's Sacred Geographies Across Traditions</h2>
        <table>
          <thead>
            <tr>
              <th>Tradition</th>
              <th>Key Sacred Sites / Geography</th>
              <th>Cultural Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rivers &amp; Sangams</strong></td>
              <td>Ganga, Yamuna, Godavari, Narmada, Kaveri; Triveni Sangam (Prayagraj)</td>
              <td>Revered as life-giving mothers; Kumbh Mela gatherings</td>
            </tr>
            <tr>
              <td><strong>Pan-Indian Shrines</strong></td>
              <td>4 Dhamas (Badrinath, Puri, Rameswaram, Dwarka), 12 Jyotirlingas, 51 Shakti Peethas</td>
              <td>Pilgrims travel across regions, sharing stories, languages, and crafts</td>
            </tr>
            <tr>
              <td><strong>Buddhist Sites</strong></td>
              <td>Lumbini (birth), Bodh Gaya (enlightenment), Sarnath (first sermon), Kushinagar</td>
              <td>Connected India with Sri Lanka, Tibet, China, and SE Asia</td>
            </tr>
            <tr>
              <td><strong>Jain &amp; Sikh Heritage</strong></td>
              <td>Shikharji (Jharkhand), Shravanabelagola, Palitana; Harmandir Sahib (Amritsar), Nanded, Patna Sahib</td>
              <td>Emphasize non-violence (<em>Ahimsa</em>), community service (<em>Langar</em>), and equality</td>
            </tr>
            <tr>
              <td><strong>Sacred Groves</strong></td>
              <td><em>Devrais</em> (Maharashtra), <em>Kavu</em> (Kerala), <em>Orans</em> (Rajasthan), <em>Law Kyntang</em> (Meghalaya)</td>
              <td>Community-protected biodiversity forests preserving rare medicinal plants</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Sacredness & Environmental Stewardship</span>
          <p>Seeing a river or forest grove as sacred encourages sustainable care. Today, restoring polluted rivers like the Ganga and protecting sacred groves unites spiritual reverence with ecological science!</p>
        </div>

        <h2>3. Solved Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Pilgrimage & National Integration</span>
          <p><strong>Question:</strong> How did ancient pilgrimage networks (like Char Dham or Jyotirlingas) foster cultural unity across India?</p>
          <p><strong>Answer:</strong> Travellers from Tamil Nadu walked north to Badrinath and Varanasi while pilgrims from Kashmir journeyed south to Rameswaram—exchanging food, festivals, architectural styles, and a shared sense of belonging across the subcontinent.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Sacred Groves as Biodiversity Banks</span>
          <p><strong>Question:</strong> Why are <em>Kavu</em> (Kerala) and <em>Law Kyntang</em> (Meghalaya) ecologically valuable today?</p>
          <p><strong>Answer:</strong> Protected by local community taboos against logging or hunting, sacred groves shelter ancient native trees, clean watershed springs, and endangered wildlife.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Four Buddhist Pilgrimage Milestones</span>
          <p><strong>Question:</strong> Name the four principal Buddhist sacred sites and the life event linked to each.</p>
          <p><strong>Answer:</strong> <strong>Lumbini</strong> (birth), <strong>Bodh Gaya</strong> (enlightenment under the Bodhi tree), <strong>Sarnath</strong> (first sermon), and <strong>Kushinagar</strong> (Mahaparinirvana).</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember that <em>Tirtha</em> literally means a "ford" or crossing place—symbolizing both physical river crossings and spiritual transformation.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which site is sacred in Buddhism as the place where Gautama Buddha delivered his very first sermon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lumbini" },
            { id: "b", text: "Sarnath" },
            { id: "c", text: "Kushinagar" },
            { id: "d", text: "Shravanabelagola" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "After attaining enlightenment at Bodh Gaya, the Buddha delivered his first sermon (Dharmachakrapravartana) at Sarnath near Varanasi.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What are traditional community-protected forest patches such as 'Devrais', 'Kavu', and 'Law Kyntang' collectively called?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Industrial timber parks" },
            { id: "b", text: "Sacred groves" },
            { id: "c", text: "Rain-shadow basins" },
            { id: "d", text: "Coral atolls" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sacred groves are traditional patches of forest protected by local communities out of spiritual reverence, conserving rich biodiversity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The four major Char Dham pilgrimage centres—Badrinath, Puri, Rameswaram, and Dwarka—are all located inside a single state.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. They span all four corners of India: North (Uttarakhand), East (Odisha), South (Tamil Nadu), and West (Gujarat).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about India's sacred geography:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pilgrimage routes helped connect diverse regions, languages, and traditions across India" },
            { id: "b", text: "Harmandir Sahib (Golden Temple) in Amritsar is a central sacred shrine in Sikhism" },
            { id: "c", text: "Sacred groves help preserve native species and watershed springs" },
            { id: "d", text: "Bodh Gaya is the birthplace of Guru Nanak Dev Ji" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are accurate. Bodh Gaya is where Gautama Buddha attained enlightenment; Guru Nanak Dev Ji was born at Nankana Sahib (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What is the literal meaning of the Sanskrit word 'Tirtha', and what deeper spiritual idea does it signify?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A desert highway — symbolizing trade taxes" },
            { id: "b", text: "A river 'ford' or crossing place — symbolizing both physical travel across India's geography and inner spiritual transformation" },
            { id: "c", text: "A royal palace fortress — symbolizing conquest" },
            { id: "d", text: "A sea storm — symbolizing isolation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A tirtha marks a sacred crossing point (river, mountain, or shrine) visited in Tirtha-yatra to renew inner values and cultural bonds.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which chronological sequence accurately pairs the four principal Buddhist sacred sites with the life events of Gautama Buddha?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sarnath (birth) → Kushinagar (enlightenment) → Lumbini (first sermon) → Bodh Gaya (passing)" },
            { id: "b", text: "Bodh Gaya (birth) → Lumbini (first sermon) → Sarnath (passing) → Kushinagar (enlightenment)" },
            { id: "c", text: "Lumbini (birth) → Bodh Gaya (enlightenment) → Sarnath (first sermon) → Kushinagar (Mahaparinirvana)" },
            { id: "d", text: "Lumbini (first sermon) → Sarnath (birth) → Bodh Gaya (Mahaparinirvana) → Kushinagar (enlightenment)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Buddha was born at Lumbini, attained enlightenment beneath the Bodhi tree at Bodh Gaya, gave his first sermon at Sarnath, and passed into Mahaparinirvana at Kushinagar.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why do ecologists today treasure traditional sacred groves—such as Kavu (Kerala), Devrais (Maharashtra), Orans (Rajasthan), and Law Kyntang (Meghalaya)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Community reverence and customary rules against logging or hunting preserved living banks of native trees, medicinal herbs, clean springs, and rare wildlife" },
            { id: "b", text: "Because farmers cleared them to plant single-crop eucalyptus estates" },
            { id: "c", text: "Because sacred groves contain only artificial concrete statues" },
            { id: "d", text: "Because heavy mining quarries operated inside every grove" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sacred groves unite spiritual respect for nature with grassroots biodiversity conservation and groundwater protection.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Jain pilgrimage centres like Shikharji, Shravanabelagola, and Palitana emphasize Ahimsa (non-violence), while Sikh Gurdwaras like Harmandir Sahib and Patna Sahib celebrate Langar (community meals) and equality.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. India's sacred heritage spans Hindu, Buddhist, Jain, Sikh, and indigenous traditions sharing deep ethics of compassion and community service.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL ways India's sacred geography strengthened cultural unity and environmental stewardship:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pilgrims travelling between northern Badrinath/Varanasi and southern Rameswaram exchanged stories, crafts, and shared heritage" },
            { id: "b", text: "Sacred river confluences like Triveni Sangam at Prayagraj host huge Kumbh Mela gatherings" },
            { id: "c", text: "Viewing rivers like the Ganga, Yamuna, and Kaveri as sacred mothers motivates river restoration and clean-water care" },
            { id: "d", text: "Ancient pilgrimage routes strictly prohibited citizens from travelling outside their home district" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Pan-Indian cultural exchange (a), Sangam gatherings (b), and ecological care (c) show how sacred landscapes linked India together long before modern railways (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "From Rulers to the Ruled: Types of Government",
      description:
        "Theme C — Functions of government, democracy (direct vs representative), monarchy (absolute vs constitutional), dictatorship, oligarchy, and why accountability matters.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Who builds highways, sets traffic laws, maintains courts, and protects national borders? Every organized society needs a <strong>government</strong>. Chapter 9 compares how different political systems distribute power—and why <strong>democracy</strong> puts supreme authority in the hands of ordinary citizens.</p>

        <h2>2. Comparing Types of Government</h2>
        <table>
          <thead>
            <tr>
              <th>Form of Government</th>
              <th>Source of Authority</th>
              <th>Citizen Role &amp; Accountability</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Representative Democracy</strong></td>
              <td>Citizens elect representatives through periodic free elections</td>
              <td>Universal adult franchise, free press, rule of law, independent judiciary</td>
              <td>India, USA, Japan</td>
            </tr>
            <tr>
              <td><strong>Direct Democracy</strong></td>
              <td>Citizens vote directly on laws &amp; budgets themselves</td>
              <td>Feasible in small communities (e.g., Gram Sabha, Swiss cantons)</td>
              <td>Ancient Athens, Swiss referendums, India's Gram Sabha</td>
            </tr>
            <tr>
              <td><strong>Absolute Monarchy</strong></td>
              <td>Hereditary King/Queen holds supreme unchecked power</td>
              <td>Subjects have limited political say</td>
              <td>Historical kingdoms; Saudi Arabia</td>
            </tr>
            <tr>
              <td><strong>Constitutional Monarchy</strong></td>
              <td>Hereditary monarch is ceremonial head; elected Parliament governs</td>
              <td>Real power lies with elected Prime Minister &amp; Parliament</td>
              <td>United Kingdom, Japan</td>
            </tr>
            <tr>
              <td><strong>Dictatorship / Oligarchy</strong></td>
              <td>Single ruler (dictator) or small elite group (oligarchy)</td>
              <td>No free elections; opposition suppressed</td>
              <td>Military juntas / authoritarian regimes</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Three Organs of Democratic Government</span>
          <ul>
            <li><strong>Legislature:</strong> Makes laws (Parliament / Vidhan Sabha).</li>
            <li><strong>Executive:</strong> Implements laws and runs administration (PM, Ministers, Civil Servants).</li>
            <li><strong>Judiciary:</strong> Interprets laws, protects rights, and resolves disputes independently (Supreme &amp; High Courts).</li>
          </ul>
        </div>

        <h2>3. Solved Civics Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Direct vs Representative Democracy</span>
          <p><strong>Question:</strong> Why does India use <em>Representative Democracy</em> at the national level instead of Direct Democracy?</p>
          <p><strong>Answer:</strong> Gathering nearly 100 crore Indian voters in one place to debate every daily law is impossible. Instead, citizens elect MPs and MLAs to represent them in legislatures—while preserving direct democracy locally in village <strong>Gram Sabhas</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Accountability in Democracy vs Dictatorship</span>
          <p><strong>Question:</strong> What happens if an elected government in a democracy performs poorly?</p>
          <p><strong>Answer:</strong> Citizens can criticize policies peacefully through free media, question representatives, seek judicial remedy, and vote the government out of office at the next election—a peaceful transfer impossible under a dictatorship.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Constitutional Monarchy</span>
          <p><strong>Question:</strong> Why is the United Kingdom classified as a democracy even though it has a King?</p>
          <p><strong>Answer:</strong> It is a <strong>Constitutional Monarchy</strong> where the King's role is ceremonial; laws and budgets are controlled entirely by the elected Parliament and Prime Minister.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>India is a <strong>Republic</strong> (elected Head of State—the President), whereas the UK is a <strong>Constitutional Monarchy</strong> (hereditary Head of State—the King).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which organ of democratic government is responsible for interpreting laws and safeguarding citizens' rights independently?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Legislature" },
            { id: "b", text: "Executive" },
            { id: "c", text: "Judiciary" },
            { id: "d", text: "Municipal Corporation" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Judiciary (courts) interprets laws, resolves disputes, and checks whether executive or legislative actions violate the Constitution.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is a government called when a single ruler seizes absolute power without free elections or accountability?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Representative Democracy" },
            { id: "b", text: "Dictatorship" },
            { id: "c", text: "Gram Sabha" },
            { id: "d", text: "Constitutional Republic" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In a dictatorship, unchecked power is held by one individual (or junta) rather than elected representatives.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "India's village Gram Sabha is an example of direct democracy where all adult villagers can participate in local decisions.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Every adult voter on the village electoral roll is directly a member of the Gram Sabha.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL essential pillars of a healthy democracy:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Free, fair, and periodic elections with universal adult franchise" },
            { id: "b", text: "Rule of law applying equally to rulers and ordinary citizens" },
            { id: "c", text: "Protection of fundamental rights and independent courts" },
            { id: "d", text: "Banning all opposition parties permanently" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Elections (a), rule of law (b), and independent judiciary/rights (c) define democracy; banning opposition (d) belongs to dictatorship.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In a democratic government, how do the roles of the Legislature and the Executive differ?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Legislature enforces traffic rules on highways; the Executive passes constitutional bills" },
            { id: "b", text: "The Legislature (Parliament / Vidhan Sabha) debates and makes laws, whereas the Executive (PM/CM, Ministers, Civil Servants) implements laws and runs daily governance" },
            { id: "c", text: "Both terms refer strictly to hereditary kings" },
            { id: "d", text: "The Legislature runs courts while the Executive cancels elections" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Separation of powers divides governance among Legislature (law-making), Executive (policy implementation), and an independent Judiciary (interpreting laws and guarding rights).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why is the United Kingdom considered a democracy despite having a hereditary King, and how does India differ as a Republic?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The UK has no Parliament and India has a hereditary President" },
            { id: "b", text: "The UK is an absolute monarchy; India is a direct oligarchy" },
            { id: "c", text: "The UK is a Constitutional Monarchy (ceremonial monarch; elected Parliament & PM govern), whereas India is a Republic with an elected Head of State (the President)" },
            { id: "d", text: "Neither the UK nor India holds parliamentary elections" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A Constitutional Monarchy keeps a symbolic hereditary monarch under a constitution while elected leaders govern; a Republic elects its Head of State as well.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Since gathering ~100 crore Indian voters in one stadium to pass daily laws is impractical, how does India combine Representative Democracy nationally with Direct Democracy locally?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Citizens elect MPs and MLAs through universal adult franchise to legislate in assemblies, while adult villagers vote directly on local development in Gram Sabhas" },
            { id: "b", text: "Only citizens over age 60 are allowed to vote in national elections" },
            { id: "c", text: "Laws are decided solely by random lottery across cities" },
            { id: "d", text: "Village Gram Sabhas are banned from discussing local budgets" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Representative democracy makes large-scale national governance workable, while Gram Sabhas preserve direct citizen participation at the village grassroots.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Under a dictatorship or oligarchy, ordinary citizens routinely remove unpopular leaders through free, peaceful multi-party elections every five years.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Dictatorships (single unchecked ruler) and oligarchies (small elite group) suppress free elections, opposition, and independent media.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL peaceful ways citizens hold an elected democratic government accountable:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Critiquing government policies openly through a free press and peaceful public debate" },
            { id: "b", text: "Seeking judicial remedy from independent courts when rights or laws are breached" },
            { id: "c", text: "Voting a poorly performing government out of office at the next periodic election" },
            { id: "d", text: "Allowing elected ministers to declare themselves rulers for life without elections" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Free media scrutiny (a), independent courts (b), and peaceful electoral turnover (c) keep democratic leaders answerable to the people.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Constitution of India: An Introduction",
      description:
        "Theme C — Making of the Constitution (Constituent Assembly, Dr. Rajendra Prasad, Dr. B.R. Ambedkar), Preamble ideals, Fundamental Rights, Directive Principles, and Fundamental Duties.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Every game needs fair rules so no player cheats; similarly, a diverse nation of 1.4 billion people needs a supreme rulebook—the <strong>Constitution of India</strong>. Adopted on <strong>26 November 1949</strong> and brought into force on <strong>26 January 1950</strong> (celebrated as Republic Day), it is the world's longest written constitution.</p>

        <h2>2. Key Facts & Preamble Ideals</h2>
        <table>
          <thead>
            <tr>
              <th>Term in Preamble</th>
              <th>Exact Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sovereign</strong></td>
              <td>India makes its own internal and foreign decisions free from external control</td>
            </tr>
            <tr>
              <td><strong>Socialist</strong></td>
              <td>Reducing extreme economic inequality and ensuring social welfare</td>
            </tr>
            <tr>
              <td><strong>Secular</strong></td>
              <td>The state has no official religion; treats all faiths equally with freedom of worship</td>
            </tr>
            <tr>
              <td><strong>Democratic</strong></td>
              <td>Governments are elected by citizens through universal adult franchise (age 18+)</td>
            </tr>
            <tr>
              <td><strong>Republic</strong></td>
              <td>Head of State (the President) is elected, not a hereditary monarch</td>
            </tr>
            <tr>
              <td><strong>Justice, Liberty, Equality, Fraternity</strong></td>
              <td>Social/economic/political fairness; freedom of thought/expression; equal opportunity; brotherhood</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Architects & Six Fundamental Rights</span>
          <p><strong>Constituent Assembly President:</strong> Dr. Rajendra Prasad | <strong>Drafting Committee Chairman:</strong> Dr. B.R. Ambedkar (Chief Architect).</p>
          <p><strong>6 Fundamental Rights:</strong> (1) Right to Equality, (2) Right to Freedom, (3) Right against Exploitation, (4) Right to Freedom of Religion, (5) Cultural &amp; Educational Rights, (6) Right to Constitutional Remedies (allows citizens to approach courts if rights are violated).</p>
        </div>

        <h2>3. Solved Civics Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Why Choose 26 January for Enforcement?</span>
          <p><strong>Question:</strong> The Constitution was adopted on 26 November 1949. Why did leaders wait until 26 January 1950 to enforce it?</p>
          <p><strong>Answer:</strong> On 26 January 1930, the Indian National Congress had proclaimed <em>Purna Swaraj</em> (Complete Independence) at Lahore. Enforcing the Constitution on 26 January honoured that historic pledge!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Rights & Duties Go Hand in Hand</span>
          <p><strong>Question:</strong> Why did the Constitution later add <strong>Fundamental Duties</strong> alongside Fundamental Rights?</p>
          <p><strong>Answer:</strong> Rights flourish only when citizens uphold duties—protecting public property, preserving rivers and forests, respecting the Constitution and National Flag, and fostering harmony.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Living Document</span>
          <p><strong>Question:</strong> Why is India's Constitution called a "living document"?</p>
          <p><strong>Answer:</strong> Its core basic values stay firm, yet Parliament can pass <strong>amendments</strong> to address new social and technological needs—such as adding the Right to Education (Article 21A) for children aged 6–14!</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li><strong>26 November 1949</strong> = Constitution Day (Adoption); <strong>26 January 1950</strong> = Republic Day (Commencement).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Constitution of India — Preamble & Rights Revision Card",
          description: "Quick reference for Constituent Assembly dates, Preamble keywords, and 6 Fundamental Rights.",
          htmlContent: `
            <h2>Constitution Quick Card</h2>
            <ul>
              <li><strong>Adopted:</strong> 26 Nov 1949 | <strong>Enforced:</strong> 26 Jan 1950.</li>
              <li><strong>Drafting Chair:</strong> Dr. B.R. Ambedkar | <strong>Assembly President:</strong> Dr. Rajendra Prasad.</li>
              <li><strong>6 Fundamental Rights:</strong> Equality, Freedom, Against Exploitation, Freedom of Religion, Cultural/Educational, Constitutional Remedies.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Who served as the Chairman of the Drafting Committee of the Indian Constitution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dr. Rajendra Prasad" },
            { id: "b", text: "Dr. B.R. Ambedkar" },
            { id: "c", text: "Jawaharlal Nehru" },
            { id: "d", text: "Sardar Vallabhbhai Patel" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Dr. B.R. Ambedkar chaired the Drafting Committee, while Dr. Rajendra Prasad was President of the Constituent Assembly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the Preamble word 'Republic' mean for India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "India has an official state religion" },
            { id: "b", text: "India's Head of State (the President) is elected rather than a hereditary monarch" },
            { id: "c", text: "Only landowners can vote" },
            { id: "d", text: "Laws cannot be amended" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A Republic means the Head of State is elected directly or indirectly by the people, not born into a royal dynasty.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Constitution of India came into effect on 26 January 1950, celebrated as Republic Day.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Adopted on 26 Nov 1949, it came into full effect on 26 Jan 1950.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL Fundamental Rights guaranteed by the Indian Constitution:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Right to Equality" },
            { id: "b", text: "Right to Freedom" },
            { id: "c", text: "Right to Constitutional Remedies" },
            { id: "d", text: "Right to break traffic laws without penalty" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Equality (a), Freedom (b), and Constitutional Remedies (c) are Fundamental Rights; breaking laws is never a right (d).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Although the Constituent Assembly adopted India's Constitution on 26 November 1949, why did national leaders bring it into force on 26 January 1950?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because printing presses broke down for two months" },
            { id: "b", text: "Because 26 November was not a weekday" },
            { id: "c", text: "To honour 26 January 1930, the historic date when the Indian National Congress declared Purna Swaraj (Complete Independence) at Lahore" },
            { id: "d", text: "Because the British monarch requested a two-month delay" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "26 November is observed as Constitution Day (adoption), while 26 January is celebrated as Republic Day (commencement) in tribute to the 1930 Purna Swaraj pledge.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Preamble ideal guarantees that India has NO official state religion and extends equal respect and freedom of worship to followers of all faiths?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Socialist" },
            { id: "b", text: "Secular" },
            { id: "c", text: "Sovereign" },
            { id: "d", text: "Monarchic" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Secularism in the Indian Constitution guarantees state neutrality across religions alongside every citizen's Right to Freedom of Religion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Suppose a local authority unfairly denies 10-year-old children in a village admission to public elementary school. Which constitutional addition and Fundamental Right empower parents to seek justice in court?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Right to Education (Article 21A, added via amendment to our living Constitution) enforced through the Right to Constitutional Remedies" },
            { id: "b", text: "The Right to Foreign Travel only" },
            { id: "c", text: "The Directive banning all rural schools" },
            { id: "d", text: "Citizens have zero legal right to approach courts over education" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "India's Constitution is a 'living document' that added Article 21A (free compulsory education for ages 6–14), backed by the Right to Constitutional Remedies allowing citizens to petition High/Supreme Courts.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Dr. Rajendra Prasad served as President of the Constituent Assembly while Dr. B.R. Ambedkar chaired the Drafting Committee.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Together with diverse Assembly members across India, they crafted the world's longest written democratic constitution.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements about Preamble ideals, Rights, and Fundamental Duties in India's Constitution:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'Sovereign' means India takes internal and foreign decisions independently free from outside control" },
            { id: "b", text: "'Fraternity' calls for brotherhood, harmony, and respect for human dignity among all citizens" },
            { id: "c", text: "Fundamental Duties encourage citizens to protect public property, forests, and rivers alongside exercising Fundamental Rights" },
            { id: "d", text: "Universal adult franchise restricts voting strictly to wealthy landowners" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Sovereignty (a), Fraternity (b), and balancing Rights with Fundamental Duties (c) are core constitutional pillars; universal adult franchise grants equal voting rights to every citizen aged 18+ (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "From Barter to Money",
      description:
        "Theme D — Barter system & double coincidence of wants, evolution from commodity/metallic coins to paper currency, RBI's role, and digital UPI payments.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Imagine trading a sack of wheat for a pair of shoes—only to find the cobbler doesn't want wheat, he wants firewood! Chapter 11 traces humanity's journey from clumsy <strong>barter</strong> to universally trusted <strong>money</strong> and instant digital <strong>UPI</strong>.</p>

        <h2>2. Evolution of Money</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Example</th>
              <th>Advantage / Limitation Solved</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Barter System</strong></td>
              <td>Swapping grain directly for pots</td>
              <td>Required <strong>double coincidence of wants</strong>; hard to divide or store value</td>
            </tr>
            <tr>
              <td><strong>2. Commodity Money</strong></td>
              <td>Cowrie shells (<em>kaudi</em>), salt, cattle, grain</td>
              <td>Widely accepted, yet bulky or perishable</td>
            </tr>
            <tr>
              <td><strong>3. Metallic Coins</strong></td>
              <td>Punch-marked silver coins (<em>Karshapanas</em>), Gupta gold <em>dinars</em></td>
              <td>Durable, portable, divisible, standardized weight</td>
            </tr>
            <tr>
              <td><strong>4. Paper Currency</strong></td>
              <td>Indian Rupee notes issued by <strong>RBI</strong></td>
              <td>Backed by sovereign law (<em>Fiat Money</em>); light for large amounts</td>
            </tr>
            <tr>
              <td><strong>5. Digital Money</strong></td>
              <td>Debit/Credit cards, NEFT, <strong>UPI (QR codes)</strong></td>
              <td>Instant, cashless, traceable, zero-change hassle</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Core Functions of Money</span>
          <ol>
            <li><strong>Medium of Exchange:</strong> Eliminates barter's double coincidence of wants.</li>
            <li><strong>Measure of Value (Unit of Account):</strong> Prices every good in rupees.</li>
            <li><strong>Store of Value:</strong> Saves purchasing power for future needs (unlike rotting tomatoes!).</li>
            <li><strong>Standard of Deferred Payment:</strong> Enables loans and monthly EMIs.</li>
          </ol>
        </div>

        <h2>3. Solved Economics Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Double Coincidence of Wants</span>
          <p><strong>Question:</strong> Why did barter make it difficult for a potter to buy an ox?</p>
          <p><strong>Answer:</strong> Not only did the potter have to find someone selling an ox who simultaneously wanted hundreds of clay pots (<strong>double coincidence of wants</strong>), but dividing an ox into small parts for smaller purchases was impossible!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Who Issues India's Currency?</span>
          <p><strong>Question:</strong> Why can't private banks print their own ₹500 notes?</p>
          <p><strong>Answer:</strong> In India, the <strong>Reserve Bank of India (RBI)</strong> holds the sole legal authority to issue currency notes (while ₹1 notes/coins are minted under the Government of India), maintaining uniform trust and controlling inflation.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Impact of UPI</span>
          <p><strong>Question:</strong> How has UPI transformed small street vendors and rural commerce in India?</p>
          <p><strong>Answer:</strong> Even tiny transactions (like ₹15 vegetables) settle instantly into bank accounts via smartphone QR codes without needing exact loose change, building formal transaction histories.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li><strong>Double Coincidence of Wants</strong> is the key technical term for barter's biggest limitation.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What is the biggest limitation of the barter system solved by introducing money?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Double coincidence of wants" },
            { id: "b", text: "Excessive digital speed" },
            { id: "c", text: "Too many ATMs" },
            { id: "d", text: "Over-production of paper" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Barter requires both parties to want exactly what the other offers at the same time (double coincidence of wants).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which institution has the sole authority to issue currency notes (₹10, ₹100, ₹500, etc.) in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "State Bank of India" },
            { id: "b", text: "Reserve Bank of India (RBI)" },
            { id: "c", text: "NITI Aayog" },
            { id: "d", text: "Election Commission" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Reserve Bank of India (RBI) is India's central bank responsible for issuing and regulating currency notes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Perishable items like fresh tomatoes make an ideal long-term 'store of value' compared to metallic coins or bank deposits.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Perishable goods spoil quickly and lose value, whereas money stores purchasing power reliably over time.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL major functions performed by money:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Medium of exchange" },
            { id: "b", text: "Common measure of value" },
            { id: "c", text: "Store of value for future purchases" },
            { id: "d", text: "Causing physical rainstorms" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Money serves as a medium of exchange (a), unit/measure of value (b), and store of value (c).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Arranged chronologically from earliest to most modern, which sequence accurately traces the evolution of money?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Digital UPI → Metallic Coins → Barter → Commodity Money" },
            { id: "b", text: "Barter → Commodity Money (cowrie shells/grain) → Metallic Coins → Paper Currency → Digital UPI" },
            { id: "c", text: "Paper Currency → Barter → Commodity Money → Metallic Coins" },
            { id: "d", text: "Metallic Coins → Digital UPI → Commodity Money → Barter" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Trade progressed from direct barter to widely accepted commodities (shells, salt), durable stamped metallic coins, legal paper currency, and instant cashless digital systems like UPI.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did direct barter fail so severely when a village potter tried to trade clay pots for a live ox?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Clay pots were outlawed in ancient villages" },
            { id: "b", text: "Oxen could only be purchased using smartphone QR codes" },
            { id: "c", text: "Not only did the potter need someone selling an ox who simultaneously wanted hundreds of pots (double coincidence of wants), but an ox could not be divided into small pieces for smaller trades" },
            { id: "d", text: "Potters refused to measure the value of grain" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Barter struggled with matching simultaneous wants, indivisible livestock/goods, and poor storability of perishable crops.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How has Unified Payments Interface (UPI) via smartphone QR codes specifically empowered small street vendors and rural commerce in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Even tiny ₹15 transactions settle instantaneously into bank accounts without loose-change shortages while building formal digital transaction records" },
            { id: "b", text: "Vendors must pay ₹500 per scan in paper stamp fees" },
            { id: "c", text: "UPI works only for transactions exceeding ₹1,00,000" },
            { id: "d", text: "It forces buyers to carry heavy sacks of silver coins" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Zero-friction instant QR payments eliminate small-change bottlenecks and integrate micro-merchants cleanly into the formal banking economy.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Private commercial banks in India are legally permitted to design and print their own ₹500 currency notes whenever customers demand cash.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The Reserve Bank of India (RBI) holds sole legal authority to issue currency notes (while ₹1 notes/coins are minted under the Government of India) to preserve uniform trust and control inflation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about forms and functions of money:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Money acts as a 'Standard of Deferred Payment', enabling loans and monthly EMIs" },
            { id: "b", text: "Indian Rupee notes are 'Fiat Money' backed by sovereign law rather than gold weight" },
            { id: "c", text: "Punch-marked Karshapanas and Gupta gold dinars were key metallic coins in Indian history" },
            { id: "d", text: "Barter completely eliminates the double coincidence of wants problem" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Deferred payments (a), fiat currency backing (b), and ancient Indian coinage (c) are accurate; barter CAUSED the double coincidence of wants hurdle (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Understanding Markets",
      description:
        "Theme D — Types of markets (weekly haats, neighbourhood shops, shopping malls, online marketplaces), wholesale vs retail chains, price discovery, MRP, and consumer awareness.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Where do fresh mangoes on your dining table come from, and why do apples cost ₹180/kg in winter yet ₹80/kg in peak harvest? Chapter 12 explores how <strong>markets</strong> connect producers, wholesalers, retailers, and consumers.</p>

        <h2>2. Types of Markets & Supply Chain</h2>
        <table>
          <thead>
            <tr>
              <th>Market Type</th>
              <th>Characteristics</th>
              <th>Pros for Buyers</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Weekly Market (<em>Haat</em>)</strong></td>
              <td>Held on fixed weekday; temporary stalls, low overhead</td>
              <td>Affordable prices, bargaining possible, fresh local produce</td>
            </tr>
            <tr>
              <td><strong>Neighbourhood Kirana Shop</strong></td>
              <td>Permanent local shop near homes</td>
              <td>Convenient daily access, personal trust, occasional credit</td>
            </tr>
            <tr>
              <td><strong>Shopping Complex / Mall</strong></td>
              <td>Multi-storey air-conditioned branded stores</td>
              <td>Fixed MRP prices, wide branded variety under one roof</td>
            </tr>
            <tr>
              <td><strong>Online / E-Commerce</strong></td>
              <td>App/website ordering with home delivery</td>
              <td>Price comparison, reviews, 24&times;7 reach</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Wholesale vs Retail & Consumer Protection</span>
          <p><strong>Producer (Farmer/Factory) &rarr; Mandi / Wholesaler (bulk lots) &rarr; Retailer (small quantities) &rarr; Consumer.</strong><br/>Always check <strong>MRP (Maximum Retail Price)</strong>, expiry date, and quality marks (<strong>FSSAI</strong> for food, <strong>ISI</strong> for appliances, <strong>AGMARK</strong> for agricultural goods, <strong>Hallmark</strong> for gold).</p>
        </div>

        <h2>3. Solved Market Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Why Weekly Markets Are Cheaper</span>
          <p><strong>Question:</strong> Why can vendors at a weekly haat sell clothes or vegetables cheaper than a mall showroom?</p>
          <p><strong>Answer:</strong> Haat vendors do not pay expensive permanent shop rents, electricity bills for air-conditioning, or extra staff salaries; often family members help run the stall, lowering overhead costs.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Demand & Supply Pricing</span>
          <p><strong>Question:</strong> Why do tomato prices suddenly spike when unseasonal floods damage crops?</p>
          <p><strong>Answer:</strong> Supply drops sharply while daily household demand remains high—buyers compete for fewer tomatoes, pushing market prices upward until fresh supply arrives.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Consumer Rights Check</span>
          <p><strong>Question:</strong> Can a shopkeeper charge ₹25 for a packaged biscuit whose printed MRP is ₹20? What should you check?</p>
          <p><strong>Answer:</strong> <strong>No!</strong> Charging above MRP is illegal in India. Always demand a bill and report overcharging or expired goods on the National Consumer Helpline (1915).</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Know the quality logos: <strong>FSSAI</strong> (Food), <strong>AGMARK</strong> (Farm products), <strong>ISI</strong> (Industrial/Electrical safety), <strong>BIS Hallmark</strong> (Gold purity).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which trader buys goods in very large quantities directly from producers or mandis and sells them to local shopkeepers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Retailer" },
            { id: "b", text: "Wholesaler" },
            { id: "c", text: "End consumer" },
            { id: "d", text: "Quality inspector" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Wholesalers buy in bulk from farmers/manufacturers and supply smaller lots to retailers, who then sell to consumers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Indian certification mark ensures the safety and purity of packaged food products?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Hallmark" },
            { id: "b", text: "FSSAI" },
            { id: "c", text: "ISI only for jewellery" },
            { id: "d", text: "PIN code" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "FSSAI (Food Safety and Standards Authority of India) certifies packaged food quality and hygiene.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A retail shopkeeper is legally permitted to charge higher than the printed MRP if a product is in high demand.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. MRP stands for Maximum Retail Price (inclusive of all taxes); selling above MRP violates consumer law.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about markets:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Weekly markets generally have lower prices due to minimal fixed rent and overhead" },
            { id: "b", text: "Neighbourhood kirana stores provide everyday convenience and personal familiarity" },
            { id: "c", text: "Prices tend to rise when supply falls sharply while demand remains high" },
            { id: "d", text: "Online markets require buyers and sellers to stand in the same physical room" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) are true. Online markets allow remote digital transactions without physical proximity (d is false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why can vendors at a weekly market (haat) typically sell everyday clothes or fresh vegetables cheaper than branded mall showrooms?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Weekly markets pay higher air-conditioning electricity bills" },
            { id: "b", text: "Haat vendors avoid permanent showroom rents, high utility bills, and large salaried staff—often relying on family help with minimal overhead costs" },
            { id: "c", text: "All goods in weekly markets are expired or damaged" },
            { id: "d", text: "Showrooms do not pay wholesalers for their inventory" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because permanent malls carry steep real-estate rents, lighting, AC, and branding costs, their retail prices reflect higher overheads than temporary weekly haats.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When unseasonal floods destroy half of a region's tomato harvest while daily household demand remains unchanged, what happens to tomato prices and why?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Prices drop to zero immediately" },
            { id: "b", text: "Prices stay frozen forever because vegetables have fixed MRP" },
            { id: "c", text: "Supply falls sharply while demand stays high, so buyers compete for fewer tomatoes and market prices rise until fresh harvests arrive" },
            { id: "d", text: "Demand disappears completely during floods" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Market price discovery responds to supply and demand: scarcity amid steady demand pushes prices upward until supply recovers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A consumer buys an electric kettle lacking safety certification, and finds a shopkeeper charging ₹25 for a biscuit pack printed with MRP ₹20. Which safety mark should the kettle bear, and which helpline handles MRP overcharging?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ISI mark for electrical appliance safety; report overcharging to the National Consumer Helpline (1915)" },
            { id: "b", text: "AGMARK for electrical kettles; report to the Reserve Bank of India" },
            { id: "c", text: "BIS Hallmark for kettles; report only to weekly haat vendors" },
            { id: "d", text: "FSSAI for kettles; charging above MRP is legal during summer" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Quality logos match specific domains: ISI for electrical/industrial appliances, FSSAI for packaged food, AGMARK for farm produce, and Hallmark for gold. Overcharging above MRP is illegal—call 1915.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In India, BIS Hallmark certifies the purity of gold jewellery whereas AGMARK certifies agricultural products.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Checking official certification logos, expiry dates, and printed MRP protects consumers against substandard or counterfeit goods.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about market chains and modern retail formats:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A typical supply chain runs Producer (Farmer/Factory) → Mandi / Wholesaler → Retailer → Consumer" },
            { id: "b", text: "Shopping complexes/malls provide branded variety and fixed MRP prices under one roof" },
            { id: "c", text: "Online e-commerce allows consumers to compare prices and read reviews 24×7" },
            { id: "d", text: "Consumers should avoid asking for printed bills or checking expiry dates" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Supply-chain order (a), mall features (b), and e-commerce convenience (c) are accurate; responsible consumers always verify expiry dates and request bills (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Empires and Kingdoms: 6th to 10th Centuries",
      description:
        "Part II Theme — Post-Gupta India (6th–10th centuries CE): Harshavardhana, Chalukyas, Pallavas, the Tripartite Struggle (Palas, Gurjara-Pratiharas, Rashtrakutas), Nalanda, and rock-cut temple architecture.",
      htmlContent: `
        <h2>1. Learning Objectives & Historical Context</h2>
        <p>Following the decline of the Gupta Empire in the mid-6th century CE, the Indian subcontinent witnessed a vibrant era of powerful regional kingdoms rather than a single pan-Indian empire. Between <strong>600 CE and 1000 CE</strong>, dynasties across North, Deccan, and South India competed for fertile territories while patronizing Sanskrit and regional literature, rock-cut temples, universities, and long-distance maritime trade.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Concept: Samantas & Regional Power</span>
          <p>During this era, great kings relied on <strong><em>samantas</em></strong> (subordinate regional chiefs or vassal lords) who collected land revenue, maintained troops, and attended royal courts. Whenever a central ruler weakened, ambitious <em>samantas</em> declared independence and founded new dynasties—such as the Rashtrakutas rising after serving the Chalukyas.</p>
        </div>

        <h2>2. Major Kingdoms of North, Deccan & South India</h2>
        <h3>2.1 Harshavardhana & Kannauj (Early 7th Century CE)</h3>
        <ul>
          <li><strong>Pushyabhuti Dynasty:</strong> King <strong>Harshavardhana</strong> (606–647 CE) ruled first from Thanesar and later made <strong>Kannauj</strong> (on the Ganga plains) the premier political capital of northern India.</li>
          <li><strong>Literary & Traveller Accounts:</strong> Court poet <strong>Banabhatta</strong> composed the <em>Harshacharita</em> (biography of Harsha) in Sanskrit, while the Chinese Buddhist pilgrim-scholar <strong>Xuanzang (Hiuen Tsang)</strong> spent years at <strong>Nalanda Mahavihara</strong> and documented Harsha's charitable assemblies at Prayaga.</li>
          <li><strong>Limits of Expansion:</strong> When Harsha marched south across the Narmada River, he was decisively halted by the Chalukya emperor <strong>Pulakeshin II</strong>, as recorded in Ravikirti's famous <strong>Aihole Prashasti</strong> inscription.</li>
        </ul>

        <h3>2.2 The Tripartite Struggle for Kannauj (8th–10th Centuries)</h3>
        <p>Because Kannauj controlled the fertile Ganga–Yamuna trade artery, three mighty dynasties fought a centuries-long three-way contest—known as the <strong>Tripartite Struggle</strong>:</p>
        <table>
          <thead>
            <tr>
              <th>Dynasty</th>
              <th>Core Region</th>
              <th>Notable Rulers &amp; Achievements</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Gurjara-Pratiharas</strong></td>
              <td>Western India &amp; Malwa (Ujjain / Kannauj)</td>
              <td>Nagabhata I, Mihira Bhoja; defended western frontiers and patronized temple architecture</td>
            </tr>
            <tr>
              <td><strong>Palas</strong></td>
              <td>Eastern India (Bengal &amp; Bihar)</td>
              <td>Gopala (elected founder), Dharmapala, Devapala; founded <strong>Vikramashila</strong> &amp; supported <strong>Nalanda</strong>; trade links with Southeast Asia</td>
            </tr>
            <tr>
              <td><strong>Rashtrakutas</strong></td>
              <td>Deccan (Manyakheta, Karnataka)</td>
              <td>Dantidurga, Krishna I, Amoghavarsha; carved the monolithic <strong>Kailasanatha Temple at Ellora</strong>; wrote <em>Kavirajamarga</em> (earliest Kannada poetics)</td>
            </tr>
            <tr>
              <td><strong>Chalukyas of Badami</strong></td>
              <td>Northern Karnataka (Vatapi / Badami, Aihole, Pattadakal)</td>
              <td>Pulakeshin II; pioneered Vesara temple style blending Nagara and Dravida forms</td>
            </tr>
            <tr>
              <td><strong>Pallavas of Kanchipuram</strong></td>
              <td>Northern Tamil Nadu</td>
              <td>Mahendravarman I, Narasimhavarman I; carved the Shore Temple and Pancha Rathas at <strong>Mamallapuram (Mahabalipuram)</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>3. Religion, Learning & Temple Architecture</h2>
        <p>Temples in this period were not merely places of worship—they functioned as centres of learning, art, music, land management, and community charity. Simultaneously, early <strong>Bhakti saint-poets</strong> in Tamil Nadu—the Shaiva <strong>Nayanars</strong> and Vaishnava <strong>Alvars</strong>—composed devotional hymns in Tamil rather than exclusively in Sanskrit, making spiritual expression accessible to all castes and women (such as Andal and Karaikkal Ammaiyar).</p>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Engineering Marvel: Kailasanatha Temple, Ellora</span>
          <p>Built under Rashtrakuta king <strong>Krishna I</strong> (8th century CE), the Kailasanatha Temple (Cave 16 at Ellora) was carved <strong>top-down from a single basalt mountain cliff</strong>! Artisans excavated nearly 200,000 tonnes of rock using chisels and hammers without adding a single brick.</p>
        </div>

        <h2>4. Solved NCERT Conceptual Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Why Was Kannauj So Coveted?</span>
          <p><strong>Question:</strong> Why did the Palas, Gurjara-Pratiharas, and Rashtrakutas fight the Tripartite Struggle specifically over Kannauj?</p>
          <p><strong>Answer:</strong> Kannauj sat along the fertile Ganga River valley and connected overland trade routes linking northern, eastern, and western India. Controlling Kannauj symbolized imperial prestige and brought rich agricultural taxes and river-trade tolls.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 2 — Reading Prashastis Critically</span>
          <p><strong>Question:</strong> What is a <em>prashasti</em> (such as the Aihole inscription of Pulakeshin II), and why must historians verify it carefully?</p>
          <p><strong>Answer:</strong> A <em>prashasti</em> is a Sanskrit eulogy composed by court poets praising a king's victories, lineage, and generosity. While it provides exact royal dates and geography, historians cross-check it with rival inscriptions and foreign travelogues (like Xuanzang's) to separate fact from royal exaggeration.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Role of Bhakti Poets</span>
          <p><strong>Question:</strong> How did the Nayanars and Alvars transform South Indian society between the 6th and 9th centuries?</p>
          <p><strong>Answer:</strong> By composing heartfelt hymns in everyday Tamil (later compiled as <em>Tevaram</em> and <em>Nalayira Divya Prabandham</em>) and welcoming devotees from diverse occupations, they emphasized personal devotion (<em>bhakti</em>) over rigid birth-based hierarchy.</p>
        </div>

        <h2>5. Common Mistakes & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Common Mistakes &amp; Exam Tip</span>
          <ul>
            <li>Do not confuse <strong>Xuanzang</strong> (visited during Harsha's reign in the 7th century CE) with <strong>Faxian</strong> (visited during Chandragupta II's Gupta reign in the 5th century CE).</li>
            <li>Remember the three Tripartite powers with the acronym <strong>P-P-R</strong>: <strong>P</strong>alas (East), <strong>P</strong>ratiharas (West/North), <strong>R</strong>ashtrakutas (Deccan).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "6th–10th Centuries Dynasties & Monuments Cheat Sheet",
          description: "Quick comparison of capitals, founders, scholars, and UNESCO monuments from Harsha to the Rashtrakutas.",
          htmlContent: `
            <h2>Dynasties &amp; Heritage Summary (600–1000 CE)</h2>
            <ul>
              <li><strong>Harshavardhana (Kannauj):</strong> Biographer Banabhatta (<em>Harshacharita</em>); visitor Xuanzang; defeated by Pulakeshin II on the Narmada.</li>
              <li><strong>Chalukyas (Badami):</strong> Pulakeshin II; temples at Aihole, Badami &amp; Pattadakal.</li>
              <li><strong>Pallavas (Kanchipuram):</strong> Narasimhavarman I; rock-cut Rathas &amp; Shore Temple at Mamallapuram.</li>
              <li><strong>Palas (Bengal–Bihar):</strong> Dharmapala founded Vikramashila; patronized Nalanda.</li>
              <li><strong>Rashtrakutas (Manyakheta):</strong> Krishna I built monolithic Kailasanatha Temple at Ellora; Amoghavarsha patronized Kannada literature.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which three dynasties fought the centuries-long 'Tripartite Struggle' for control of Kannauj?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mauryas, Guptas, and Kushanas" },
            { id: "b", text: "Palas, Gurjara-Pratiharas, and Rashtrakutas" },
            { id: "c", text: "Cholas, Cheras, and Pandyas" },
            { id: "d", text: "Nandas, Shungas, and Satavahanas" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Palas (eastern India), Gurjara-Pratiharas (western/northern India), and Rashtrakutas (Deccan) contended for Kannauj from the 8th to 10th centuries CE.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Chalukya ruler defeated Harshavardhana near the Narmada River, as celebrated in the Aihole Prashasti?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Narasimhavarman I" },
            { id: "b", text: "Pulakeshin II" },
            { id: "c", text: "Dantidurga" },
            { id: "d", text: "Dharmapala" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ravikirti's Aihole inscription records that Chalukya emperor Pulakeshin II halted Harsha's southward advance along the Narmada.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The monolithic Kailasanatha Temple at Ellora was carved top-down from a single rock cliff under the Rashtrakuta ruler Krishna I.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Cave 16 at Ellora (Kailasanatha Temple) was excavated downwards from solid basalt rock under Rashtrakuta king Krishna I.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Xuanzang (Hiuen Tsang) visited India during the Gupta reign of Samudragupta in the 4th century CE.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Xuanzang visited India in the 7th century CE during the reign of Harshavardhana and studied at Nalanda.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about India between the 6th and 10th centuries CE:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pala rulers founded Vikramashila and supported Nalanda Mahavihara" },
            { id: "b", text: "Pallava kings carved the Shore Temple and Pancha Rathas at Mamallapuram" },
            { id: "c", text: "Nayanar and Alvar poets composed Tamil devotional hymns" },
            { id: "d", text: "India had zero maritime trade with Southeast Asia during this period" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) accurately reflect Pala learning centres, Pallava architecture, and early Tamil Bhakti; Indian merchants actively traded with Southeast Asia (making d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Who were 'samantas' between the 6th and 10th centuries CE, and how did dynasties such as the Rashtrakutas rise through this system?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Greek sea navigators mapping the Arabian Sea" },
            { id: "b", text: "Subordinate regional chiefs/vassals who collected revenue and maintained troops—and declared independence when central overlords weakened (e.g., Rashtrakutas rising after serving the Chalukyas)" },
            { id: "c", text: "Village potters elected by annual lotteries" },
            { id: "d", text: "Buddhist monks forbidden from holding any land" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "As central empires decentralized, powerful samantas like Dantidurga of the Rashtrakutas transitioned from subordinate vassals into independent sovereign kings.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which option accurately pairs the Sanskrit work 'Harshacharita' and the Kannada work 'Kavirajamarga' with their historical contexts?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Harshacharita by Pulakeshin II; Kavirajamarga by Xuanzang" },
            { id: "b", text: "Harshacharita by Kalidasa; Kavirajamarga by Narasimhavarman I" },
            { id: "c", text: "Harshacharita by Banabhatta at Harshavardhana's court; Kavirajamarga linked to Rashtrakuta ruler Amoghavarsha" },
            { id: "d", text: "Harshacharita by Nagabhata I; Kavirajamarga by Gopala" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Banabhatta authored the Sanskrit biography 'Harshacharita', while Rashtrakuta king Amoghavarsha authored/patronized 'Kavirajamarga', the earliest extant work on Kannada poetics.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did the Palas of Bengal, Gurjara-Pratiharas of western India, and Rashtrakutas of the Deccan wage the Tripartite Struggle specifically over Kannauj?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kannauj commanded the fertile Ganga–Yamuna plain and major overland/river trade arteries, bringing imperial prestige, agricultural taxes, and trade tolls" },
            { id: "b", text: "Kannauj was India's deepest seaport on the Indian Ocean" },
            { id: "c", text: "Kannauj held the only iron mine in South Asia" },
            { id: "d", text: "Because Xuanzang ordered all three kings to live in Kannauj" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "After Harshavardhana made Kannauj the premier northern capital, controlling this central Ganga valley hub meant wealth, trade access, and political supremacy.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The Chalukyas of Badami developed the Vesara style of temple architecture—blending northern Nagara and southern Dravida elements—at Aihole, Badami, and Pattadakal.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Chalukyan temple hubs in northern Karnataka became architectural laboratories combining Nagara and Dravida forms.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true cultural, political, and religious statements about 6th–10th century India:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Temples functioned as community centres of education, music, art, charity, and land administration" },
            { id: "b", text: "Female Bhakti saint-poets like Andal and Karaikkal Ammaiyar composed Tamil devotional hymns welcoming all devotees" },
            { id: "c", text: "Gopala was the elected founder of the Pala dynasty, followed by Dharmapala who founded Vikramashila" },
            { id: "d", text: "Harshavardhana decisively defeated Pulakeshin II and captured Manyakheta" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Temple roles (a), inclusive Tamil Bhakti hymns (b), and Pala history (c) are verified facts; Pulakeshin II halted Harshavardhana's southern advance near the Narmada (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Turning Tides: 11th and 12th Centuries",
      description:
        "Part II Theme — The Imperial Cholas and village self-governance (Uttaramerur), Rajputs, Chandelas & Hoysalas, invasions of Mahmud of Ghazni and Muhammad Ghori, and Al-Biruni.",
      htmlContent: `
        <h2>1. Learning Objectives & Big Picture</h2>
        <p>The 11th and 12th centuries CE (1000–1200 CE) were indeed <strong>"turning tides"</strong> in Indian history. In southern and central India, kingdoms such as the <strong>Imperial Cholas</strong>, <strong>Hoysalas</strong>, and <strong>Chandelas</strong> reached dazzling peaks in bronze metallurgy, temple architecture, irrigation, and village democracy. Across the northwestern passes, however, Central Asian Turkic armies led by <strong>Mahmud of Ghazni</strong> and later <strong>Muhammad Ghori</strong> launched repeated invasions that reshaped North India's political map by 1192 CE.</p>

        <h2>2. Southern & Central Indian Splendour</h2>
        <h3>2.1 The Imperial Cholas (Thanjavur & Gangaikondacholapuram)</h3>
        <ul>
          <li><strong>Rajaraja Chola I (985–1014 CE):</strong> Consolidated Tamilakam, built the towering granite <strong>Brihadeeswarar (Rajarajeshvara) Temple</strong> at Thanjavur, and strengthened a blue-water navy.</li>
          <li><strong>Rajendra Chola I (1014–1044 CE):</strong> Led expeditions up to the Ganga River (founding <em>Gangaikondacholapuram</em>) and sent an overseas naval fleet across the Bay of Bengal to the <strong>Srivijaya</strong> kingdom (Sumatra/Malay Peninsula) to protect Indian merchant guilds.</li>
          <li><strong>Chola Bronze Art:</strong> Using the <strong>lost-wax (<em>cire perdue</em>)</strong> technique, Chola artisans cast exquisite bronze sculptures—most famously the cosmic <strong>Nataraja</strong> (Shiva as Lord of Dance).</li>
        </ul>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Spotlight: Grassroots Democracy at Uttaramerur</span>
          <p>The 10th-century <strong>Uttaramerur inscriptions</strong> (Tamil Nadu) record how Chola village assemblies (<strong><em>Sabha</em></strong> for brahmadeya villages and <strong><em>Ur</em></strong> for general villages) elected committee members (<em>Variyam</em>) for irrigation, gardens, and justice using the <strong><em>Kudavolai</em> (pot-ticket lottery)</strong> system—with strict rules on eligibility, property honesty, and term rotation!</p>
        </div>

        <h3>2.2 Regional Powers & Masterpieces Across India</h3>
        <table>
          <thead>
            <tr>
              <th>Kingdom / Dynasty</th>
              <th>Region &amp; Period</th>
              <th>Key Cultural &amp; Architectural Legacy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Imperial Cholas</strong></td>
              <td>Tamil Nadu &amp; Bay of Bengal (9th–13th c.)</td>
              <td>Brihadeeswarar Temple (Thanjavur), Grand Anicut repairs, <em>Sabha/Ur</em> assemblies, lost-wax bronzes</td>
            </tr>
            <tr>
              <td><strong>Chandelas</strong></td>
              <td>Bundelkhand (Madhya Pradesh)</td>
              <td><strong>Khajuraho</strong> Nagara-style temples (Kandariya Mahadeva)</td>
            </tr>
            <tr>
              <td><strong>Hoysalas</strong></td>
              <td>Southern Karnataka</td>
              <td>Star-shaped soapstone temples at <strong>Belur, Halebidu &amp; Somanathapura</strong></td>
            </tr>
            <tr>
              <td><strong>Paramaras &amp; Solankis</strong></td>
              <td>Malwa &amp; Gujarat</td>
              <td>King <strong>Bhoja</strong> of Dhara (polymath scholar); Rani ki Vav stepwell &amp; Modhera Sun Temple</td>
            </tr>
            <tr>
              <td><strong>Chahamanas (Chauhans)</strong></td>
              <td>Ajmer &amp; Delhi</td>
              <td><strong>Prithviraj Chauhan</strong> (celebrated in <em>Prithviraj Raso</em>)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Northwestern Incursions & Cultural Encounters</h2>
        <ul>
          <li><strong>Mahmud of Ghazni (r. 998–1030 CE):</strong> Launched 17 rapid raids into northwestern and western India (including Mathura, Kannauj, and the <strong>Somnath</strong> temple in 1025 CE) to finance his Central Asian empire in Ghazni.</li>
          <li><strong>Al-Biruni's <em>Kitab al-Hind</em>:</strong> Accompanying Mahmud's court, the brilliant Persian polymath <strong>Al-Biruni</strong> learned Sanskrit, studied Indian astronomy, mathematics, and philosophy, and wrote <em>Kitab al-Hind</em>—an objective, respectful window into 11th-century Indian science and society.</li>
          <li><strong>Muhammad Ghori &amp; Battles of Tarain (1191 &amp; 1192 CE):</strong> Unlike Mahmud's raids, Ghori sought permanent territory. <strong>Prithviraj Chauhan</strong> defeated Ghori in the <strong>First Battle of Tarain (1191)</strong>, but Ghori returned in <strong>1192</strong> and won the <strong>Second Battle of Tarain</strong>, paving the way for the Delhi Sultanate in 1206 CE.</li>
        </ul>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Why Were Divided Kingdoms Vulnerable?</span>
          <p>Although Indian kings fielded brave armies and vast resources, political fragmentation—frequent rivalries between neighbours like the Chahamanas and Gahadavalas—and slower cavalry mobility hindered a unified defence against mounted Central Asian horse-archers.</p>
        </div>

        <h2>4. Solved NCERT Conceptual Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Chola Maritime Reach</span>
          <p><strong>Question:</strong> Why did Rajendra Chola I send a naval expedition across the Bay of Bengal to Srivijaya?</p>
          <p><strong>Answer:</strong> South Indian merchant guilds (like the Ayyavole and Manigramam) traded spices, textiles, and camphor with Southeast Asia and China. When Srivijaya restricted free trade through the Strait of Malacca, the Chola navy intervened to secure open maritime trade routes.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Mahmud of Ghazni vs Muhammad Ghori</span>
          <p><strong>Question:</strong> Contrast the historical objectives of Mahmud of Ghazni and Muhammad Ghori in India.</p>
          <p><strong>Answer:</strong> Mahmud of Ghazni focused on plundering temple treasuries and cities to enrich his capital in Afghanistan (annexing only Punjab). Muhammad Ghori aimed to conquer and govern North India permanently, leaving generals like Qutb ud-Din Aibak behind after 1192 CE.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Value of Al-Biruni's Scholarship</span>
          <p><strong>Question:</strong> Why do historians value Al-Biruni's <em>Kitab al-Hind</em> as a primary source?</p>
          <p><strong>Answer:</strong> Rather than relying on hearsay, Al-Biruni learned Sanskrit firsthand, translated works of Aryabhata and Brahmagupta, and documented Indian festivals, weights, astronomy, and social customs with scientific curiosity.</p>
        </div>

        <h2>5. Quick Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Dates to Remember</span>
          <ul>
            <li><strong>1010 CE:</strong> Completion of Brihadeeswarar Temple at Thanjavur under Rajaraja Chola I.</li>
            <li><strong>1025 CE:</strong> Mahmud of Ghazni's raid on Somnath Temple.</li>
            <li><strong>1191 &amp; 1192 CE:</strong> First and Second Battles of Tarain between Prithviraj Chauhan and Muhammad Ghori.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "11th–12th Centuries: Cholas, Tarain & Architecture Sheet",
          description: "Quick revision table of Chola administration, bronze art, Hoysala/Chandela temples, and 1191–1192 battles.",
          htmlContent: `
            <h2>Turning Tides — Quick Sheet</h2>
            <ul>
              <li><strong>Chola Local Assemblies:</strong> <em>Ur</em> (general village), <em>Sabha</em> (Brahmin village), <em>Nagaram</em> (merchant town), elected via <em>Kudavolai</em> pot-tickets (Uttaramerur inscription).</li>
              <li><strong>Temple Styles:</strong> Cholas (Dravida vimana, Thanjavur); Chandelas (Nagara shikhara, Khajuraho); Hoysalas (stellate star-plan, Belur–Halebidu).</li>
              <li><strong>Tarain Turning Point:</strong> 1191 CE — Prithviraj Chauhan won; 1192 CE — Muhammad Ghori won.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which Chola king constructed the Brihadeeswarar Temple at Thanjavur around 1010 CE?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rajaraja Chola I" },
            { id: "b", text: "Vijayalaya Chola" },
            { id: "c", text: "Narasimhavarman I" },
            { id: "d", text: "Pulakeshin II" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rajaraja Chola I commissioned the monumental granite Brihadeeswarar (Rajarajeshvara) Temple at Thanjavur.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who wrote 'Kitab al-Hind' after learning Sanskrit and studying 11th-century Indian astronomy, mathematics, and society?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ibn Battuta" },
            { id: "b", text: "Al-Biruni" },
            { id: "c", text: "Megasthenes" },
            { id: "d", text: "Xuanzang" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Al-Biruni authored 'Kitab al-Hind', a detailed scholarly study of Indian sciences, religion, and customs in the early 11th century.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Uttaramerur inscriptions describe how Chola village assemblies elected committee members using the Kudavolai (pot-ticket) method.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. The Uttaramerur inscriptions provide detailed rules for village Sabha elections via Kudavolai palm-leaf ballots.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Prithviraj Chauhan won the Second Battle of Tarain in 1192 CE and annexed Ghazni.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Prithviraj Chauhan won the First Battle of Tarain (1191 CE), whereas Muhammad Ghori defeated him in the Second Battle of Tarain (1192 CE).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL cultural and architectural achievements of the 11th and 12th centuries in India:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Chola lost-wax bronze sculptures such as Nataraja" },
            { id: "b", text: "Hoysala star-shaped soapstone temples at Belur and Halebidu" },
            { id: "c", text: "Chandela temples at Khajuraho" },
            { id: "d", text: "Construction of the Taj Mahal by Shah Jahan" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Chola bronzes (a), Hoysala temples (b), and Khajuraho temples (c) belong to this era; the Taj Mahal (d) was built in the 17th century.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did Rajendra Chola I dispatch a blue-water naval expedition across the Bay of Bengal to the Srivijaya kingdom (Sumatra/Malay Peninsula)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To search for polar glaciers in Southeast Asia" },
            { id: "b", text: "To safeguard South Indian merchant guilds (like Ayyavole and Manigramam) and keep maritime trade through the Strait of Malacca open" },
            { id: "c", text: "To flee from the Chandelas of Khajuraho" },
            { id: "d", text: "To ban all spice exports from Tamilakam" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "When Srivijaya hindered Indian merchant guilds' access toward China and Southeast Asia, the Chola navy projected maritime power to defend open sea trade.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How did Muhammad Ghori's strategic goal in northern India contrast with Mahmud of Ghazni's earlier 17 raids?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mahmud settled permanently in Thanjavur while Ghori stayed in Sri Lanka" },
            { id: "b", text: "Both came solely as peaceful Buddhist pilgrims" },
            { id: "c", text: "Mahmud focused mainly on plundering treasuries (like Somnath in 1025 CE) to fund Ghazni, whereas Ghori sought permanent territorial rule after the Second Battle of Tarain (1192 CE)" },
            { id: "d", text: "Mahmud defeated Prithviraj Chauhan in 1192 CE while Ghori fought in 1025 CE" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Mahmud annexed only Punjab while draining wealth back to Afghanistan; Ghori left commanders like Qutb ud-Din Aibak to govern conquered lands, leading to the Delhi Sultanate in 1206 CE.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Which option accurately pairs three 11th–12th century monuments with their regional dynasties?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kandariya Mahadeva (Khajuraho) — Chandelas; Belur & Halebidu star-plan temples — Hoysalas; Rani ki Vav & Modhera Sun Temple — Solankis of Gujarat" },
            { id: "b", text: "Khajuraho — Cholas; Belur — Paramaras; Rani ki Vav — Chahamanas" },
            { id: "c", text: "Brihadeeswarar — Hoysalas; Modhera — Chandelas; Halebidu — Pallavas" },
            { id: "d", text: "Gangaikondacholapuram — Solankis; Khajuraho — Rashtrakutas; Belur — Guptas" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Chandelas of Bundelkhand built Khajuraho, Hoysalas of southern Karnataka sculpted intricate stellate soapstone temples, and Solankis of Gujarat built Rani ki Vav and Modhera.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Chola local administration documented at Uttaramerur, 'Ur' meant general village assemblies, 'Sabha' meant Brahmin village assemblies, and 'Nagaram' meant merchant town assemblies.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Committee members (Variyam) managing irrigation tanks, gardens, and justice were elected transparently via Kudavolai pot-tickets.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate historical facts about the 11th and 12th centuries CE in India:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rivalries among northern Indian kingdoms (like Chahamanas and Gahadavalas) hindered a unified defence against mounted Central Asian horse-archers" },
            { id: "b", text: "Al-Biruni learned Sanskrit firsthand and translated Aryabhata and Brahmagupta while authoring Kitab al-Hind" },
            { id: "c", text: "Chola metalworkers mastered the lost-wax (cire perdue) technique to cast cosmic Nataraja bronzes" },
            { id: "d", text: "Prithviraj Chauhan never fought Muhammad Ghori at Tarain in 1191 CE" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Political fragmentation (a), Al-Biruni's scholarly engagement (b), and Chola lost-wax bronzes (c) are true; Prithviraj Chauhan won the First Battle of Tarain in 1191 CE before falling in 1192 CE (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "India, a Home to Many",
      description:
        "Part II Theme — India's tradition of hospitality (Vasudhaiva Kutumbakam) and the histories of Syriac Christians, Jews, Parsis, Arab Mappilas, Siddis, Armenians, Bahá'ís, Tibetans, and WWII Polish refugees.",
      htmlContent: `
        <h2>1. Learning Objectives & Core Philosophy</h2>
        <p>Across two millennia, India has served not only as a land of rich internal diversity, but also as a welcoming sanctuary for traders, scholars, and persecuted communities fleeing conflict around the world. Guided by the civilizational ethos of <strong><em>Vasudhaiva Kutumbakam</em></strong> ("the world is one family") and <em>Atithi Devo Bhava</em>, Indian rulers and local communities repeatedly offered land, religious freedom, and dignity to newcomers—who in turn enriched India's science, cuisine, industry, music, and architecture.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Did Communities Seek Shelter or Settle in India?</span>
          <ul>
            <li><strong>Maritime Trade Winds:</strong> Seasonal monsoon winds across the Arabian Sea connected Kerala, Gujarat, and Tamil ports with Mesopotamia, Arabia, East Africa, and Rome.</li>
            <li><strong>Safety from Persecution:</strong> Groups fleeing religious or political upheaval elsewhere found protection under Indian kings who allowed them to build synagogues, fire temples, churches, mosques, and monasteries freely.</li>
          </ul>
        </div>

        <h2>2. Communities Who Made India Their Home</h2>
        <table>
          <thead>
            <tr>
              <th>Community</th>
              <th>Origin &amp; Timeline</th>
              <th>Where They Settled &amp; Lasting Contributions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Syriac / St. Thomas Christians</strong></td>
              <td>West Asia / Levant (1st–4th centuries CE)</td>
              <td>Kerala (Malabar coast); integrated Malayalam customs with Syriac liturgy and built historic churches</td>
            </tr>
            <tr>
              <td><strong>Indian Jewish Communities</strong> (Cochin, Bene Israel, Baghdadi)</td>
              <td>Ancient Judea &amp; West Asia (over 2,000 years ago; later 18th c.)</td>
              <td>Kochi (Paradesi Synagogue, 1568), Konkan coast (Maharashtra), Mumbai &amp; Kolkata; received copper-plate grants from Kerala rulers</td>
            </tr>
            <tr>
              <td><strong>Parsis (Zoroastrians)</strong></td>
              <td>Persia / Iran (8th–10th centuries CE)</td>
              <td>Sanjan (Gujarat) under King Jadi Rana, later Mumbai &amp; Surat; the famous <em>"sugar in a full bowl of milk"</em> pledge; pioneers in shipbuilding, steel (Tata), atomic energy (Homi Bhabha) &amp; freedom movement (Dadabhai Naoroji)</td>
            </tr>
            <tr>
              <td><strong>Arab Mappilas</strong></td>
              <td>Arabian Peninsula (from 7th century CE)</td>
              <td>Malabar coast (Kerala); Cheraman Juma Mosque (Kodungallur), peaceful maritime spice trade and Mappila literature</td>
            </tr>
            <tr>
              <td><strong>Siddis</strong></td>
              <td>East Africa (from medieval period)</td>
              <td>Gujarat, Karnataka &amp; Hyderabad; renowned sailors, administrators (Malik Ambar), and folk traditions like <em>Dhamal</em> dance</td>
            </tr>
            <tr>
              <td><strong>Armenians</strong></td>
              <td>Armenia / Persia (16th–17th centuries)</td>
              <td>Agra, Surat, Chennai &amp; Kolkata; built the Armenian Church (Kolkata, 1724) and contributed to printing and trade</td>
            </tr>
            <tr>
              <td><strong>Bahá'ís</strong></td>
              <td>Persia (19th–20th centuries)</td>
              <td>Across India; built the iconic <strong>Lotus Temple</strong> in New Delhi symbolizing unity of faiths</td>
            </tr>
            <tr>
              <td><strong>Polish Children (WWII)</strong></td>
              <td>Poland (1942–1946)</td>
              <td><strong>Balachadi (Jamnagar, Gujarat)</strong> &amp; Valivade (Kolhapur); Jam Saheb Digvijaysinhji sheltered ~1,000 orphaned Polish children during World War II</td>
            </tr>
            <tr>
              <td><strong>Tibetan Community</strong></td>
              <td>Tibet (1959 onwards)</td>
              <td>Dharamshala (Himachal Pradesh), Bylakuppe (Karnataka), Ladakh; preserved Buddhist manuscripts, thangka art, and Tibetan medicine</td>
            </tr>
          </tbody>
        </table>

        <h2>3. The "Sugar in Milk" Story & Cultural Synthesis</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Cultural Parable: King Jadi Rana &amp; the Parsi Refugees</span>
          <p>According to the <em>Qissa-i-Sanjan</em>, when Zoroastrians landed at Sanjan in Gujarat seeking refuge, the local ruler <strong>Jadi Rana</strong> silently sent a bowl filled to the brim with milk—signifying that his kingdom was already full. The Parsi priest gently stirred a spoonful of <strong>sugar</strong> into the milk without spilling a drop, promising: <em>"We shall blend into your land peacefully and sweeten it without displacing anyone!"</em> Moved by this wisdom, the king granted them land and freedom to build their sacred fire temple.</p>
        </div>

        <h2>4. Solved NCERT Conceptual Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Integration Without Losing Identity</span>
          <p><strong>Question:</strong> How did communities like the Parsis, Cochin Jews, and Syriac Christians keep their ancestral heritage alive while becoming fully Indian?</p>
          <p><strong>Answer:</strong> They adopted local languages (Gujarati, Marathi, Malayalam), regional attire, and culinary ingredients while preserving their core prayers, scripts, festivals (Navroz, Hanukkah, Christmas), and ethical values—demonstrating harmony without forced uniformity.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 2 — Jam Saheb's Humanitarian Example</span>
          <p><strong>Question:</strong> Who was Jam Saheb Digvijaysinhji, and why is he remembered gratefully in Poland even today?</p>
          <p><strong>Answer:</strong> During World War II (1942), Maharaja Jam Saheb Digvijaysinhji of Nawanagar (Gujarat) opened a warm refuge camp at Balachadi for nearly 1,000 Polish refugee children displaced by war, calling himself their "Bapu" (father). Squares and schools in Poland still bear his name in gratitude.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Unity in Diversity in Everyday Life</span>
          <p><strong>Question:</strong> Give two examples of how migrant communities enriched modern India.</p>
          <p><strong>Answer:</strong> (1) Parsi pioneers built foundational institutions such as Tata Steel, the Indian Institute of Science (IISc), and India's nuclear programme (Dr. Homi J. Bhabha); (2) Tibetan centres at Dharamshala and Bylakuppe preserved ancient Nalanda Buddhist texts and introduced global audiences to mindfulness and Tibetan crafts.</p>
        </div>

        <h2>5. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember that <strong>Malabar (Kerala)</strong> and the <strong>Gujarat coast</strong> served as India's primary maritime gateways for early Christian, Jewish, Arab, and Parsi arrivals because of predictable Arabian Sea monsoon winds.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "India, a Home to Many — Communities & Landmarks Card",
          description: "Quick match sheet linking refugee/settler communities with Indian host regions and iconic heritage sites.",
          htmlContent: `
            <h2>Communities &amp; Heritage Landmarks</h2>
            <ul>
              <li><strong>Parsis:</strong> Sanjan (Gujarat) &amp; Udvada Sacred Fire Temple; sugar-in-milk promise to Jadi Rana.</li>
              <li><strong>Cochin Jews:</strong> Paradesi Synagogue, Mattancherry (Kochi, Kerala).</li>
              <li><strong>Polish WWII Children:</strong> Balachadi Camp (Jamnagar) by Maharaja Jam Saheb Digvijaysinhji.</li>
              <li><strong>Tibetan Refugees:</strong> Dharamshala (HP) &amp; Bylakuppe (Karnataka) since 1959.</li>
              <li><strong>Bahá'ís:</strong> Lotus Temple, New Delhi.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which community's leaders famously promised King Jadi Rana of Sanjan that they would blend into Gujarat 'like sugar in a bowl of milk'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Parsis (Zoroastrians)" },
            { id: "b", text: "The Armenians" },
            { id: "c", text: "The Tibetan Buddhists" },
            { id: "d", text: "The Polish refugees" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "According to the Qissa-i-Sanjan, Zoroastrian (Parsi) refugees reassured King Jadi Rana with the sugar-in-milk metaphor—promising to enrich Gujarat peacefully.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Indian ruler sheltered nearly 1,000 orphaned Polish children at Balachadi (Gujarat) during World War II?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rajaraja Chola I" },
            { id: "b", text: "Maharaja Jam Saheb Digvijaysinhji of Nawanagar" },
            { id: "c", text: "Maharaja Ranjit Singh" },
            { id: "d", text: "Krishnadevaraya" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Jam Saheb Digvijaysinhji provided refuge, schooling, and care for Polish children displaced during World War II at Balachadi near Jamnagar.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Paradesi Synagogue in Kochi (Kerala) is one of the oldest active synagogues associated with India's historic Jewish community.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Built in 1568 in Mattancherry, Kochi, the Paradesi Synagogue reflects centuries of Jewish heritage in Kerala.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Communities settling in India were forced by law to abandon their ancestral languages and religious festivals immediately.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Indian society's pluralism allowed newcomers to preserve their faiths and customs while adopting local languages and civic life.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL communities that found sanctuary or built lasting homes in India across history:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Syriac Christians and Jewish communities on the Malabar & Konkan coasts" },
            { id: "b", text: "Siddis of East African origin in Gujarat, Karnataka, and Hyderabad" },
            { id: "c", text: "Tibetan communities in Dharamshala and Bylakuppe" },
            { id: "d", text: "Martian colonists from outer space" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Syriac Christians, Jews, Siddis, and Tibetans are among the many real historical communities who became part of India's diverse fabric.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which community built New Delhi's iconic Lotus Temple symbolizing the unity of faiths, and which coastal community is linked with the historic Cheraman Juma Mosque at Kodungallur (Kerala)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Armenians (Lotus Temple) and Tibetan Buddhists (Cheraman Juma Mosque)" },
            { id: "b", text: "Bahá'ís (Lotus Temple) and Arab Mappilas (Cheraman Juma Mosque)" },
            { id: "c", text: "Polish refugees (Lotus Temple) and Parsis (Cheraman Juma Mosque)" },
            { id: "d", text: "Siddis (Lotus Temple) and Cochin Jews (Cheraman Juma Mosque)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Bahá'í House of Worship (Lotus Temple) stands in New Delhi, while the Arab Mappila community along Kerala's Malabar coast built early maritime spice ties and the Cheraman Juma Mosque.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Kerala's Malabar coast and Gujarat's shoreline repeatedly act as India's primary maritime gateways for early Christian, Jewish, Arab, and Parsi arrivals?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because those coasts had frozen ice bridges connecting directly to Europe" },
            { id: "b", text: "Because India's eastern coasts were uninhabited deserts" },
            { id: "c", text: "Predictable Arabian Sea seasonal monsoon winds guided sailing ships straight between West Asia/East Africa and western Indian ports, where local kings offered hospitality and religious freedom" },
            { id: "d", text: "Because steam railways ran across the Arabian Sea in the 1st century CE" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Seasonal monsoon navigation paired with India's ethos of Atithi Devo Bhava and Vasudhaiva Kutumbakam welcomed diverse seafarers and refugees for two millennia.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How do the histories of Parsi and Tibetan communities illustrate cultural integration in India without forced assimilation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They adopted local languages and foods while building landmark institutions (like Tata Steel, IISc, Dr. Homi Bhabha's atomic programme, and Tibetan Buddhist preservation in Dharamshala/Bylakuppe) and keeping their prayers and festivals alive" },
            { id: "b", text: "They refused to speak any Indian language or interact with neighbours" },
            { id: "c", text: "They were compelled by royal decrees to destroy all ancestral manuscripts" },
            { id: "d", text: "They lived exclusively on uninhabited coral reefs" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "True to the Parsi 'sugar in milk' pledge, newcomer groups enriched India's science, industry, and arts while preserving their own heritage freely.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The Siddis of East African origin settled in Gujarat, Karnataka, and Hyderabad, contributing skilled sailors, folk traditions like Dhamal dance, and famous Deccan statesman Malik Ambar.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. From medieval Indian Ocean links onward, Afro-Indian Siddi communities wove rich music, martial heritage, and administrative leadership into Indian history.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL verified historical community profiles from 'India, a Home to Many':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Armenians settled in Agra, Surat, Chennai, and Kolkata (building the 1724 Armenian Church) and contributed to trade and printing" },
            { id: "b", text: "Indian Jewish communities (Cochin, Bene Israel, Baghdadi) received protective copper-plate grants from Kerala rulers" },
            { id: "c", text: "The Qissa-i-Sanjan narrates how Parsi refugees landed in Gujarat under King Jadi Rana before establishing sacred fire temples like Udvada" },
            { id: "d", text: "Polish WWII orphaned children at Balachadi were denied food and shelter by Maharaja Jam Saheb" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Armenian merchants (a), Jewish copper-plate charters (b), and the Qissa-i-Sanjan Parsi story (c) are accurate; Jam Saheb Digvijaysinhji cared warmly as 'Bapu' for ~1,000 Polish orphans (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The State, the Government, and You",
      description:
        "Part II Theme — Understanding the difference between State and Government, Union/State/Local tiers of Indian democracy, State Legislature (MLA, Chief Minister, Governor), and active citizen participation.",
      htmlContent: `
        <h2>1. Learning Objectives & Core Distinction</h2>
        <p>In daily conversation, people often say "the State" and "the Government" as if they mean the exact same thing. In Political Science, however, understanding the difference between the <strong>State</strong> (permanent nation-entity) and the <strong>Government</strong> (elected team temporarily running administration), alongside how citizens interact with State-level institutions, makes us informed, empowered participants in India's democracy.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">State vs. Government — Crucial Distinction</span>
          <table>
            <thead>
              <tr>
                <th>Feature</th>
                <th>The State (e.g., Republic of India)</th>
                <th>The Government (e.g., Union or State Ministry)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Permanence</strong></td>
                <td>Permanent—continues even when elections change leaders</td>
                <td>Temporary—changes every 5 years or if it loses majority</td>
              </tr>
              <tr>
                <td><strong>Four Elements</strong></td>
                <td>Defined Territory, Population, Government, Sovereignty</td>
                <td>One working organ inside the State</td>
              </tr>
              <tr>
                <td><strong>Accountability</strong></td>
                <td>Bound by the Supreme Constitution</td>
                <td>Accountable to Parliament / Assembly, Courts &amp; Voters</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>2. Three Tiers of Government in India (Federalism)</h2>
        <p>India is too vast and diverse to be governed from one office alone. Therefore, the Constitution divides powers across <strong>three tiers</strong>:</p>
        <ul>
          <li><strong>Union (Central) Government:</strong> Handles national matters—defence, railways, currency, foreign affairs, and national highways (Prime Minister &amp; Parliament in New Delhi).</li>
          <li><strong>State Government:</strong> Manages subjects closer to citizens—public health, school education, state police, agriculture, and local irrigation (28 States &amp; 8 Union Territories).</li>
          <li><strong>Local Self-Government:</strong> Rural <em>Panchayati Raj</em> (Gram Panchayat, Block Samiti, Zila Parishad) and Urban Municipalities (Nagar Nigam / Municipality) for street lighting, sanitation, and local roads.</li>
        </ul>

        <h2>3. How a State Government Works</h2>
        <table>
          <thead>
            <tr>
              <th>Role / Institution</th>
              <th>How Chosen</th>
              <th>Primary Responsibility</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>MLA (Member of Legislative Assembly)</strong></td>
              <td>Directly elected by voters of an assembly constituency</td>
              <td>Represents citizens in the <strong>Vidhan Sabha</strong>, debates laws, questions ministers, monitors local development</td>
            </tr>
            <tr>
              <td><strong>Vidhan Sabha &amp; Vidhan Parishad</strong></td>
              <td>Lower House (all States) &amp; Upper House (select States like UP, Maharashtra, Karnataka, Bihar, AP, Telangana)</td>
              <td>Passes State laws and approves the annual State Budget</td>
            </tr>
            <tr>
              <td><strong>Chief Minister &amp; Council of Ministers</strong></td>
              <td>Leader of the majority party/coalition in the Vidhan Sabha</td>
              <td>Real executive head of the State; leads departments (Education, Health, Transport, Agriculture)</td>
            </tr>
            <tr>
              <td><strong>Governor</strong></td>
              <td>Appointed by the President of India</td>
              <td>Constitutional head of the State; signs State Bills into law and ensures constitutional rule</td>
            </tr>
            <tr>
              <td><strong>High Court</strong></td>
              <td>Independent Judiciary</td>
              <td>Protects Fundamental Rights at the State level and checks that laws follow the Constitution</td>
            </tr>
          </tbody>
        </table>

        <h2>4. "...And You": Active Citizenship in a Democracy</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">How Can Citizens &amp; Students Participate?</span>
          <p>Democracy does not sleep between elections! Citizens participate by: (1) voting thoughtfully at age 18+; (2) attending <strong>Gram Sabhas</strong> or ward meetings; (3) using the <strong>Right to Information (RTI Act, 2005)</strong> or public grievance portals to track public spending; (4) paying honest taxes; and (5) practising civic duties—keeping public spaces clean, obeying traffic rules, and respecting diversity.</p>
        </div>

        <h2>5. Solved NCERT Conceptual Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Why Is a State Permanent While Governments Change?</span>
          <p><strong>Question:</strong> After a general election, a new political party forms the government. Does India cease to be the same State? Explain.</p>
          <p><strong>Answer:</strong> No! India remains the same sovereign State with its unchanged territory, population, and Constitution. Only the elected <em>government</em>—the team temporarily entrusted with administering laws and budgets—changes peacefully through the ballot box.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 2 — MLA vs Minister</span>
          <p><strong>Question:</strong> Every State Cabinet Minister is usually an MLA, yet not every MLA is a Minister. Clarify the difference.</p>
          <p><strong>Answer:</strong> An <strong>MLA</strong> represents one constituency in the Vidhan Sabha (Legislature). A <strong>Minister</strong> is an MLA chosen by the Chief Minister to also run an Executive department (such as School Education or Health) and answer questions in the Assembly.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Role of Checks & Balances</span>
          <p><strong>Question:</strong> What happens if a State Legislature passes a law that violates a citizen's Fundamental Rights?</p>
          <p><strong>Answer:</strong> Under India's Constitutional supremacy, an affected citizen can approach the <strong>State High Court</strong> or the <strong>Supreme Court</strong>, which holds the power of judicial review to strike down unconstitutional laws.</p>
        </div>

        <h2>6. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Do not confuse the <strong>Chief Minister</strong> (elected real executive leader of a State) with the <strong>Governor</strong> (appointed constitutional head representing the Centre/Constitution).</li>
            <li>Remember the 4 pillars of a State: <span class="note-formula">Territory + Population + Government + Sovereignty</span>.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "State, Government & Citizenship — Quick Summary Sheet",
          description: "Compare State vs Government, Union/State/Local tiers, MLA/CM/Governor roles, and citizen tools like RTI.",
          htmlContent: `
            <h2>State, Government &amp; You — Cheat Sheet</h2>
            <ul>
              <li><strong>4 Elements of State:</strong> Population, Defined Territory, Government, Sovereignty.</li>
              <li><strong>State Legislature:</strong> Vidhan Sabha (Legislative Assembly of MLAs) + Governor (+ Vidhan Parishad in 6 states).</li>
              <li><strong>Citizen Tools:</strong> Voting (18+), Gram Sabha/Ward meetings, Right to Information (RTI, 2005), Public Interest Petitions &amp; Fundamental Duties.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which four essential elements together constitute a 'State' in Political Science?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Population, Defined Territory, Government, and Sovereignty" },
            { id: "b", text: "Political parties, Television channels, Malls, and Airports" },
            { id: "c", text: "Only a King, an Army, and Gold mines" },
            { id: "d", text: "Courts, Schools, Banks, and Cricket stadiums" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A sovereign State consists of a permanent population, defined geographical territory, an organized government, and sovereignty (supreme internal/external authority).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who is the real executive head of an Indian State government, leading the Council of Ministers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Chief Justice of India" },
            { id: "b", text: "The Chief Minister" },
            { id: "c", text: "The District Collector" },
            { id: "d", text: "The Village Sarpanch" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Chief Minister, supported by the majority in the Vidhan Sabha, leads the State Council of Ministers as the real executive head.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A government changes periodically through elections, whereas the Republic of India as a State continues permanently.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Governments are temporary elected administrations, while the State itself is permanent.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Governor of an Indian State is directly elected by all voters in the State's assembly constituencies.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Voters directly elect MLAs to the Vidhan Sabha; the Governor is appointed by the President of India.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL ways citizens actively participate in strengthening Indian democracy beyond election day:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Using the Right to Information (RTI) to seek transparency in public works" },
            { id: "b", text: "Attending Gram Sabha or municipal ward meetings" },
            { id: "c", text: "Approaching courts if Fundamental Rights are violated" },
            { id: "d", text: "Ignoring all civic rules and refusing to pay lawful taxes" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "RTI inquiries (a), local assemblies (b), and constitutional remedies (c) are vital tools of active citizenship.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Across India's three-tier federal system, which set of subjects belongs primarily to State Governments rather than the Union Government or Municipalities?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Currency printing, national defence, and foreign treaties" },
            { id: "b", text: "Public health, state police, school education, agriculture, and local irrigation" },
            { id: "c", text: "International space launches and airlines only" },
            { id: "d", text: "Streetlight bulb replacement in a single village ward only" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "India divides powers across Union (defence, currency, railways, foreign affairs), State (health, police, schools, agriculture), and Local Self-Government (sanitation, local roads, streetlights).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Every State Cabinet Minister is usually an MLA, yet not every MLA is a Minister. What accurately explains this difference?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "MLAs work inside High Courts while Ministers work in Gram Sabhas" },
            { id: "b", text: "Ministers are appointed directly from outside India without elections" },
            { id: "c", text: "An MLA represents one constituency in the Vidhan Sabha (Legislature), whereas a Minister is an MLA chosen by the Chief Minister to also head an Executive department like Health or Education" },
            { id: "d", text: "MLAs only vote once every twenty years" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "All elected MLAs serve in the legislative Vidhan Sabha; the Chief Minister selects a Council of Ministers from the majority group to direct executive ministries and remain accountable to the Assembly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What constitutional safeguard applies if a State Legislature passes an Act that violates citizens' Fundamental Rights?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Under Constitutional supremacy, affected citizens can approach the State High Court or Supreme Court, which holds judicial review to strike down unconstitutional laws" },
            { id: "b", text: "Citizens must accept every law silently because legislatures outrank the Constitution" },
            { id: "c", text: "Only the District Collector can rewrite the Indian Constitution" },
            { id: "d", text: "Fundamental Rights vanish whenever a State Assembly meets" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An independent Judiciary acts as guardian of the Constitution, ensuring neither State nor Union laws breach Fundamental Rights.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Every single State in India possesses a bicameral legislature containing both a lower Vidhan Sabha and an upper Vidhan Parishad.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. All Indian States have a Vidhan Sabha (Legislative Assembly), while only six States (UP, Maharashtra, Karnataka, Bihar, Andhra Pradesh, and Telangana) also maintain an upper Vidhan Parishad.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements distinguishing the State, Government, and State-level constitutional offices:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Governor is appointed by the President of India as constitutional head of a State and assents to State Bills" },
            { id: "b", text: "The Chief Minister leads the majority party or coalition in the Vidhan Sabha" },
            { id: "c", text: "Rural Panchayati Raj (Gram Panchayat, Block Samiti, Zila Parishad) and Urban Municipalities form India's third tier of local self-government" },
            { id: "d", text: "When elections change the ruling party, India ceases to be the same sovereign State" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Governor's appointment (a), CM's majority leadership (b), and third-tier local bodies (c) are core facts. Governments rotate peacefully, while the State remains permanent (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Infrastructure: Engine of India’s Development",
      description:
        "Theme D — Physical infrastructure (highways, railways, ports, power grids, digital/UPI networks) and social infrastructure (schools, hospitals, sanitation) driving national growth.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Even the finest farmer or software engineer cannot thrive without smooth roads, reliable electricity, high-speed internet, clean schools, and hospitals. Chapter 13 explains why <strong>infrastructure</strong> is called the <em>engine of economic and human development</em>.</p>

        <h2>2. Physical vs Social Infrastructure</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Core Components</th>
              <th>How It Powers Development</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Physical (Economic) Infrastructure</strong></td>
              <td>Highways, Expressways, Railways, Metro, Seaports, Airports, Electricity Grids, Optical Fibre / 5G</td>
              <td>Cuts transport time &amp; spoilage, connects rural farms to cities, attracts factories &amp; startups</td>
            </tr>
            <tr>
              <td><strong>Social Infrastructure</strong></td>
              <td>Schools, Universities, Primary Health Centres, Hospitals, Clean Drinking Water &amp; Sanitation</td>
              <td>Builds healthy, skilled, educated citizens (human capital)</td>
            </tr>
            <tr>
              <td><strong>Digital Public Infrastructure</strong></td>
              <td>Aadhaar, UPI, DigiLocker, Rural Broadband</td>
              <td>Delivers direct government benefits, instant payments, and online learning everywhere</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Green & Sustainable Infrastructure</span>
          <p>India is rapidly shifting toward cleaner infrastructure: electrified railway tracks, solar parks, metro rail networks reducing urban traffic emissions, and climate-resilient bridges.</p>
        </div>

        <h2>3. Solved Development Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Connecting Villages With All-Weather Roads</span>
          <p><strong>Question:</strong> How does building a paved all-weather road transform a remote farming village?</p>
          <p><strong>Answer:</strong> Farmers can transport perishable milk and vegetables to town markets before spoiling; children reach secondary schools safely even during heavy monsoons; ambulances reach patients rapidly.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Why Social Infrastructure Matters Equally</span>
          <p><strong>Question:</strong> Why aren't highways and power plants enough without schools and hospitals?</p>
          <p><strong>Answer:</strong> Physical infrastructure boosts machines and trade, but only healthy, well-educated people can innovate, operate industries safely, and lead fulfilling lives.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Civic Responsibility</span>
          <p><strong>Question:</strong> Why must citizens avoid vandalizing trains, street lights, or public taps?</p>
          <p><strong>Answer:</strong> Public infrastructure is built from taxpayers' money for everyone's shared benefit—damaging it wastes national resources and harms our own community.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Classify clearly: Roads/Ports/Power = <strong>Physical Infrastructure</strong>; Schools/Hospitals/Sanitation = <strong>Social Infrastructure</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which pair belongs exclusively to 'Social Infrastructure'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Seaports and expressways" },
            { id: "b", text: "Schools and hospitals" },
            { id: "c", text: "Coal power plants and freight railways" },
            { id: "d", text: "Airports and oil pipelines" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Schools and hospitals develop human health and education (Social Infrastructure), whereas ports, roads, and power grids are Physical Infrastructure.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does improved rural road and cold-storage infrastructure directly help farmers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It reduces post-harvest spoilage and connects produce to wider markets" },
            { id: "b", text: "It stops crops from needing water" },
            { id: "c", text: "It eliminates the need for seeds" },
            { id: "d", text: "It replaces sunlight" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "All-weather roads and cold chains preserve perishable fruits, vegetables, and dairy and give farmers better market prices.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Digital platforms like UPI and rural broadband are considered part of modern India's infrastructure.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Digital Public Infrastructure (connectivity, UPI, digital IDs) underpins modern banking, education, and governance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL benefits of strong national infrastructure:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Faster movement of goods and lower logistics costs" },
            { id: "b", text: "Better access to healthcare, schools, and jobs" },
            { id: "c", text: "Cleaner transit through electrified rail and metro networks" },
            { id: "d", text: "Increasing isolation of rural villages" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Infrastructure lowers logistics costs (a), expands healthcare/education access (b), and supports green mobility (c); it reduces—not increases—isolation (d).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which collection contains ONLY examples of Physical (Economic) Infrastructure rather than Social Infrastructure?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Primary health centres, universities, and school libraries" },
            { id: "b", text: "Expressways, electrified railways, seaports, power grids, and 5G optical-fibre networks" },
            { id: "c", text: "Village nutrition centres and public hospitals" },
            { id: "d", text: "Textbooks and classroom blackboards" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Physical infrastructure encompasses transport, energy, and telecom networks; schools, hospitals, and sanitation constitute Social Infrastructure.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why are highways, freight corridors, and power plants insufficient for national progress unless paired equally with Social Infrastructure (schools, clinics, sanitation)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because schools supply coal to locomotives" },
            { id: "b", text: "Because highways cannot carry agricultural crops" },
            { id: "c", text: "Physical networks speed up trade and industry, yet only healthy, educated, and skilled people (human capital) can innovate, operate technology safely, and lead prosperous lives" },
            { id: "d", text: "Because hospitals consume zero electricity" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "True economic and human development depends on both physical connectivity and healthy, knowledgeable citizens.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "A state replaces diesel commuter trains with electrified metro lines and builds solar parks feeding its regional power grid. Which modern infrastructure priority does this illustrate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Green and sustainable infrastructure—cutting carbon emissions and air pollution while building climate-resilient transit and power" },
            { id: "b", text: "De-industrializing urban public transport" },
            { id: "c", text: "Abandoning digital connectivity across villages" },
            { id: "d", text: "Increasing reliance on imported diesel fuel" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Electrified rail, solar parks, and metro transit modernize infrastructure cleanly while reducing urban emissions.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Vandalizing public buses, train windows, or streetlamps causes zero harm to ordinary citizens because public infrastructure is paid for privately by foreign tourists.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Public infrastructure is built using Indian citizens' tax money for everyone's shared use; damaging it wastes national funds and hurts our own communities.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true examples of how Physical, Social, and Digital Public Infrastructure accelerate India's growth:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Aadhaar, UPI, and DigiLocker streamline instant digital payments, verified records, and direct benefit transfers" },
            { id: "b", text: "All-weather rural roads enable ambulances to reach patients quickly and students to attend school during monsoons" },
            { id: "c", text: "Reliable electricity grids power both cold storages for farmers and computer labs in schools" },
            { id: "d", text: "Cold-storage warehouses increase vegetable spoilage before reaching city markets" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Digital Public Infrastructure (a), all-weather rural roads (b), and power grids (c) drive inclusive progress; cold storage sharply REDUCES food spoilage (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Farming, Soils, and Food Security",
      description:
        "Part II Theme — Major Indian soils (alluvial, black, red, laterite), cropping seasons (Kharif, Rabi, Zaid), irrigation methods, sustainable farming, and food security.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Agriculture feeds India's 1.4 billion citizens and employs nearly half of India's rural workforce. This Part II theme explores how different <strong>soils</strong>, <strong>cropping seasons</strong>, and water-saving <strong>irrigation</strong> sustain India's food security.</p>

        <h2>2. Soils & Cropping Seasons of India</h2>
        <table>
          <thead>
            <tr>
              <th>Cropping Season</th>
              <th>Sowing &amp; Harvesting</th>
              <th>Major Crops</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Kharif (Monsoon)</strong></td>
              <td>Sown June–July; harvested Sept–Oct</td>
              <td>Rice (paddy), maize, jowar, bajra, cotton, groundnut</td>
            </tr>
            <tr>
              <td><strong>Rabi (Winter)</strong></td>
              <td>Sown Oct–Nov; harvested March–April</td>
              <td>Wheat, barley, mustard, gram (chickpea), peas</td>
            </tr>
            <tr>
              <td><strong>Zaid (Summer)</strong></td>
              <td>March–June between Rabi and Kharif</td>
              <td>Watermelon, muskmelon, cucumber, fodder crops</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Major Indian Soil Types</span>
          <ul>
            <li><strong>Alluvial Soil:</strong> Northern Plains &amp; coastal deltas; ultra-fertile for wheat, rice, sugarcane.</li>
            <li><strong>Black (Regur) Soil:</strong> Deccan lava plateau; retains moisture deeply—ideal for <strong>cotton</strong>.</li>
            <li><strong>Red &amp; Yellow Soil:</strong> Peninsular highlands; iron-rich colour; grows millets, pulses with manure/irrigation.</li>
            <li><strong>Laterite Soil:</strong> Heavy-rain hills (Western Ghats, NE); suited for tea, coffee, cashew.</li>
          </ul>
        </div>

        <h2>3. Solved Agricultural Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Why Drip Irrigation Matters</span>
          <p><strong>Question:</strong> Why are farmers in arid Rajasthan and Maharashtra adopting <strong>drip irrigation</strong> instead of flooding fields?</p>
          <p><strong>Answer:</strong> Flood irrigation loses huge amounts of water to evaporation. Drip pipes deliver water drop-by-drop directly to plant roots, saving up to 50–70% water while preventing soil salinization.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Role of Buffer Stocks & PDS</span>
          <p><strong>Question:</strong> How does India ensure food security during drought years?</p>
          <p><strong>Answer:</strong> The government procures surplus wheat and rice at <strong>Minimum Support Price (MSP)</strong>, maintains <strong>buffer stocks</strong> in Food Corporation of India (FCI) godowns, and distributes affordable grains via the <strong>Public Distribution System (PDS / ration shops)</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Crop Rotation & Millets</span>
          <p><strong>Question:</strong> Why is growing millets (<em>Shree Anna</em> like jowar, bajra, ragi) and rotating pulses beneficial?</p>
          <p><strong>Answer:</strong> Millets thrive on minimal water and pack high iron/fibre nutrition, while leguminous pulses naturally fix nitrogen back into depleted soil.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember: <strong>Rice = Kharif</strong> (needs standing monsoon water); <strong>Wheat = Rabi</strong> (needs cool winter + bright spring sun).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which pair correctly matches an Indian cropping season with its signature crop?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rabi — Wheat and mustard" },
            { id: "b", text: "Kharif — Winter barley" },
            { id: "c", text: "Zaid — Paddy rice only" },
            { id: "d", text: "Rabi — Monsoon jute" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Wheat, mustard, and gram are classic Rabi (winter) crops harvested in spring; paddy and jute are Kharif crops.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which soil type of the Deccan Plateau is famous for retaining moisture and growing cotton?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Desert sandy soil" },
            { id: "b", text: "Black (Regur) soil" },
            { id: "c", text: "Mountain peat soil" },
            { id: "d", text: "Saline marsh soil" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Black volcanic soil (regur) holds moisture remarkably well and is also called black cotton soil.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Drip irrigation wastes more water through evaporation than open-channel flood irrigation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Drip irrigation delivers water slowly right at plant roots, dramatically saving water compared to flooding fields.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL practices that strengthen sustainable agriculture and food security:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Crop rotation with nitrogen-fixing pulses" },
            { id: "b", text: "Cultivating climate-resilient millets (jowar, bajra, ragi)" },
            { id: "c", text: "Maintaining grain buffer stocks and Public Distribution System (PDS)" },
            { id: "d", text: "Over-pumping groundwater recklessly without recharging aquifers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "(a), (b), and (c) promote soil health, nutrition, and food security; unchecked groundwater depletion (d) harms long-term farming.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which brief Indian cropping season falls between March and June (between Rabi harvest and monsoon Kharif sowing) and specializes in watermelon, muskmelon, and cucumber?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kharif" },
            { id: "b", text: "Rabi" },
            { id: "c", text: "Zaid" },
            { id: "d", text: "Winter Monsoon" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Zaid is the warm summer window (March–June) producing fast-maturing melons, cucumbers, and green fodder.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which option correctly matches three major Indian soil types with their primary regions and signature crops?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Alluvial — Western Ghats (coffee); Laterite — Ganga plains (wheat); Red — Deccan lava (cotton)" },
            { id: "b", text: "Alluvial — Northern Plains & coastal deltas (wheat/rice/sugarcane); Laterite — heavy-rain Western Ghats/NE hills (tea/coffee/cashew); Red & Yellow — Peninsular highlands (millets/pulses)" },
            { id: "c", text: "Laterite — Thar dunes (paddy); Alluvial — Ladakh snows (coconut); Red — coastal swamps (cotton)" },
            { id: "d", text: "Black — Himalayan peaks (barley); Alluvial — central desert (tea)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Riverine Alluvial Plains anchor wheat/rice/sugarcane, leached heavy-rain Laterite hills grow tea/coffee/cashew, and iron-tinted Peninsular Red/Yellow soils sustain millets and pulses.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why are dryland farmers increasingly encouraged to replace open flood irrigation with drip irrigation, cultivate Shree Anna millets, and rotate leguminous pulses?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Drip pipes deliver water straight to roots (cutting 50–70% water waste and preventing soil salinization), water-frugal millets supply iron/fibre, and pulses fix atmospheric nitrogen into depleted soil" },
            { id: "b", text: "Because millets require deeper standing monsoon water than paddy" },
            { id: "c", text: "Because pulses drain all nitrogen out of soil within a week" },
            { id: "d", text: "Because drip irrigation evaporates 90% of water faster than canals" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Combining water-saving drip technology with climate-resilient millets and nitrogen-fixing legumes ensures long-term ecological and nutritional security.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "To protect families during drought years, India procures surplus wheat and rice at Minimum Support Price (MSP), stores buffer stocks in Food Corporation of India (FCI) godowns, and distributes affordable grain through the Public Distribution System (PDS).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. MSP procurement, FCI buffer reserves, and PDS ration shops together form the safety net of India's food security system.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about Indian cropping calendars and irrigation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kharif crops (rice paddy, maize, jowar, bajra, cotton, groundnut) are sown with monsoon rains in June–July and harvested in Sept–Oct" },
            { id: "b", text: "Rabi crops (wheat, barley, gram, peas, mustard) are sown in cool Oct–Nov and harvested in March–April" },
            { id: "c", text: "Flooding open fields wastes significant water to evaporation and can leave harmful salt crusts (salinization)" },
            { id: "d", text: "Wheat is primarily a tropical monsoon Kharif crop requiring standing flooded fields in July" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Kharif monsoon calendar (a), Rabi winter calendar (b), and flood-irrigation drawbacks (c) are accurate. Wheat is a classic Rabi crop (d is false).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "India and Her Neighbours",
      description:
        "Part II Theme — India's geographical location in South Asia, 7 land neighbours & 2 maritime neighbours, shared rivers/cultural ties, and Neighbourhood First cooperation.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Sitting centrally at the head of the Indian Ocean, India shares land frontiers (~15,106 km) with seven nations and maritime boundaries with island neighbours—linked across history by shared Himalayan rivers, trade routes, languages, and cultural heritage.</p>

        <h2>2. India's Land & Maritime Neighbours</h2>
        <table>
          <thead>
            <tr>
              <th>Neighbour</th>
              <th>Direction / Border Type</th>
              <th>Capital &amp; Shared Tie</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bangladesh</strong></td>
              <td>East (Longest land border: ~4,096 km)</td>
              <td>Dhaka; Ganga–Brahmaputra delta, Bengal heritage, rail/river transit</td>
            </tr>
            <tr>
              <td><strong>China</strong></td>
              <td>North / Northeast</td>
              <td>Beijing; Himalayan frontier, historic Silk Route &amp; Buddhist ties</td>
            </tr>
            <tr>
              <td><strong>Pakistan</strong></td>
              <td>Northwest</td>
              <td>Islamabad; Indus River basin, shared ancient Harappan sites</td>
            </tr>
            <tr>
              <td><strong>Nepal</strong></td>
              <td>North (Open border)</td>
              <td>Kathmandu; Kosi/Gandak rivers, Lumbini–Bodh Gaya cultural bonds</td>
            </tr>
            <tr>
              <td><strong>Bhutan</strong></td>
              <td>Northeast</td>
              <td>Thimphu; Hydropower cooperation, Gross National Happiness, Buddhist heritage</td>
            </tr>
            <tr>
              <td><strong>Myanmar</strong></td>
              <td>Far East</td>
              <td>Naypyidaw; Gateway to Southeast Asia (Act East Policy)</td>
            </tr>
            <tr>
              <td><strong>Afghanistan</strong></td>
              <td>Extreme Northwest (Wakhan Corridor, Ladakh)</td>
              <td>Kabul; Shortest land border (~106 km)</td>
            </tr>
            <tr>
              <td><strong>Sri Lanka &amp; Maldives</strong></td>
              <td>South (Maritime via Palk Strait / Indian Ocean)</td>
              <td>Sri Jayawardenepura Kotte / Colombo &amp; Malé; Ashokan Buddhist mission, maritime security</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Neighbourhood First & Regional Cooperation</span>
          <p>India collaborates with neighbours on disaster relief, cross-border electricity grids, student scholarships, and regional forums like <strong>SAARC</strong> and <strong>BIMSTEC</strong> (connecting South and Southeast Asia).</p>
        </div>

        <h2>3. Solved Geography & Diplomacy Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 1 — Longest & Shortest Land Borders</span>
          <p><strong>Question:</strong> With which country does India share its longest land border, and with which its shortest?</p>
          <p><strong>Answer:</strong> Longest land border is with <strong>Bangladesh</strong> (~4,096 km); shortest is with <strong>Afghanistan</strong> (~106 km in northern Ladakh).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Question 2 — Separating Strait Between India and Sri Lanka</span>
          <p><strong>Question:</strong> Which narrow waterway separates Tamil Nadu (India) from Sri Lanka?</p>
          <p><strong>Answer:</strong> The <strong>Palk Strait</strong> and the <strong>Gulf of Mannar</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question 3 — Why Transboundary River Cooperation Matters</span>
          <p><strong>Question:</strong> Why must India cooperate closely with Nepal, Bhutan, and Bangladesh on river management?</p>
          <p><strong>Answer:</strong> Rivers like the Ganga, Brahmaputra, and Kosi cross national borders; sharing monsoon flood forecasts, clean water treaties, and sustainable hydropower protects millions downstream in every country.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Remember: <strong>7 Land Neighbours + 2 Maritime Island Neighbours (Sri Lanka, Maldives)</strong> = 9 close neighbours!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "With which neighbouring country does India share its longest international land border?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "China" },
            { id: "b", text: "Pakistan" },
            { id: "c", text: "Bangladesh" },
            { id: "d", text: "Nepal" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "India shares its longest land border (~4,096 km) with Bangladesh across West Bengal, Assam, Meghalaya, Tripura, and Mizoram.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which body of water separates India from its southern maritime neighbour Sri Lanka?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bering Strait" },
            { id: "b", text: "Palk Strait and Gulf of Mannar" },
            { id: "c", text: "Strait of Malacca" },
            { id: "d", text: "Suez Canal" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The Palk Strait and Gulf of Mannar lie between southeastern Tamil Nadu and Sri Lanka.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Maldives and Sri Lanka share land borders directly connected by highways to northern India.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Both Sri Lanka and Maldives are island nations in the Indian Ocean—maritime neighbours of India.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL countries that share a land border with India:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Nepal" },
            { id: "b", text: "Bhutan" },
            { id: "c", text: "Myanmar" },
            { id: "d", text: "Thailand" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Nepal, Bhutan, and Myanmar share direct land borders with India; Thailand lies east of Myanmar and has no direct land border with India.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "With which neighbouring nation does India share its SHORTEST international land border (~106 km across the Wakhan Corridor in northern Ladakh)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bhutan" },
            { id: "b", text: "Afghanistan" },
            { id: "c", text: "Myanmar" },
            { id: "d", text: "Sri Lanka" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "While Bangladesh forms India's longest land border (~4,096 km), Afghanistan forms the shortest land frontier (~106 km) in extreme northwestern Ladakh.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which neighbour serves as India's far-eastern land gateway to Southeast Asia (Act East Policy), and which northeastern neighbour partners closely on hydropower and Gross National Happiness?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pakistan (Act East gateway) and Maldives (hydropower)" },
            { id: "b", text: "Bangladesh (Act East gateway) and Afghanistan (Gross National Happiness)" },
            { id: "c", text: "Myanmar (capital Naypyidaw; Act East gateway) and Bhutan (capital Thimphu; hydropower & GNH)" },
            { id: "d", text: "Sri Lanka (far-eastern gateway) and China (Palk Strait)" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Myanmar borders Arunachal Pradesh, Nagaland, Manipur, and Mizoram to the far east, while Bhutan cooperates closely on clean Himalayan hydropower and shared Buddhist heritage.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is transboundary river cooperation among India, Nepal, Bhutan, and Bangladesh essential during the South Asian monsoon?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because shared rivers like the Ganga, Brahmaputra, Kosi, and Gandak cross borders—making early flood warnings, water treaties, and sustainable hydropower crucial to protect millions downstream" },
            { id: "b", text: "Because rivers reverse direction and flow uphill into Tibet during July" },
            { id: "c", text: "Because none of these countries receive monsoon rain" },
            { id: "d", text: "Because all Himalayan rivers dry up completely between June and September" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Geographically linked Himalayan watersheds demand shared meteorological data, flood-forecast coordination, and cooperative resource management.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "India has seven land neighbours and two southern Indian Ocean island neighbours (Sri Lanka and the Maldives), making nine immediate neighbours.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Land neighbours: Bangladesh, China, Pakistan, Nepal, Myanmar, Bhutan, Afghanistan (7) + Maritime neighbours: Sri Lanka and Maldives (2).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements about India's neighbours and regional cooperation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bangladesh (capital Dhaka) shares India's longest land frontier (~4,096 km) and the Ganga–Brahmaputra delta" },
            { id: "b", text: "Nepal (capital Kathmandu) shares an open border and deep Lumbini–Bodh Gaya cultural bonds" },
            { id: "c", text: "Regional groupings like SAARC and BIMSTEC connect South and Southeast Asian neighbours on trade and disaster relief" },
            { id: "d", text: "India's total international land frontier measures less than 500 km" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Bangladesh ties (a), Nepal cultural/open border (b), and SAARC/BIMSTEC cooperation (c) are accurate; India's total land frontier stretches roughly 15,106 km (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Personal Finance, Banking, and Savings",
      description:
        "Part II Theme — Income vs expenditure, needs vs wants, household budgeting, bank savings & interest, ATM/UPI digital safety, and avoiding cyber scams.",
      htmlContent: `
        <h2>1. Learning Objectives</h2>
        <p>Why do some families handle unexpected medical emergencies calmly while others fall into high-interest debt? Understanding <strong>personal finance</strong>—tracking income, prioritizing needs over wants, saving steadily in banks, and safeguarding digital passwords—empowers smart lifelong habits.</p>

        <h2>2. Needs vs Wants & Banking Basics</h2>
        <table>
          <thead>
            <tr>
              <th>Financial Concept</th>
              <th>Meaning</th>
              <th>Practical Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Needs vs Wants</strong></td>
              <td>Essentials for survival/education vs optional desires</td>
              <td>Need: textbooks, nutritious food; Want: designer sneakers, extra video game skins</td>
            </tr>
            <tr>
              <td><strong>Budgeting Rule</strong></td>
              <td><span class="note-formula">Income - Savings = Expenses</span> (Pay yourself first!)</td>
              <td>Set aside 20% savings before spending pocket money</td>
            </tr>
            <tr>
              <td><strong>Savings Bank Account</strong></td>
              <td>Safe account earning <strong>interest</strong> while staying withdrawable</td>
              <td>Banks pay interest on deposits and lend safely to borrowers</td>
            </tr>
            <tr>
              <td><strong>Simple Interest</strong></td>
              <td><span class="note-formula">SI = (P &times; R &times; T) / 100</span></td>
              <td>₹5,000 at 6% for 2 years earns <span class="note-formula">₹600</span></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Digital Banking & Cyber Safety Golden Rules</span>
          <ul>
            <li><strong>NEVER share OTPs, ATM PINs, or UPI PINs</strong> with anyone—not even callers claiming to be bank officers!</li>
            <li>Remember: You enter a UPI PIN <strong>ONLY to SEND money</strong>—you NEVER enter a PIN to <em>receive</em> money!</li>
            <li>Verify official bank URLs and avoid clicking suspicious lottery/prize links.</li>
          </ul>
        </div>

        <h2>3. Solved Finance Problems</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Monthly Pocket Budget</span>
          <p><strong>Problem:</strong> Aarav receives ₹500 monthly pocket allowance. He saves 25% first, spends ₹180 on stationery, and ₹120 on bus fare. How much remains for leisure?</p>
          <p><strong>Solution:</strong> Savings = <span class="note-formula">25% of 500 = ₹125</span>. Fixed needs = <span class="note-formula">180 + 120 = ₹300</span>. Remaining leisure budget = <span class="note-formula">500 - 125 - 300 = ₹75</span>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Example 2 — Why Banks Are Safer Than Keeping Cash Under a Mattress</span>
          <p><strong>Question:</strong> Give two reasons to deposit savings in a bank instead of hiding cash at home.</p>
          <p><strong>Answer:</strong> (1) Cash at home risks theft/fire and loses purchasing power to <strong>inflation</strong>; (2) Bank deposits are insured/secure and earn <strong>interest</strong>, growing over time.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 3 — Spotting a UPI Scam</span>
          <p><strong>Question:</strong> A stranger claims he sent you ₹2,000 by mistake and asks you to scan a QR code and enter your UPI PIN to "collect the refund". What is happening?</p>
          <p><strong>Answer:</strong> It is a classic <strong>cyber fraud trap</strong>! Entering your UPI PIN authorizes a debit <em>out</em> of your account—never scan unknown QR codes or enter your PIN to receive money.</p>
        </div>

        <h2>4. Common Mistakes & Revision Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip</span>
          <ul>
            <li>Smart savers use: <span class="note-formula">Savings first, Expenses second</span>—never wait to save "whatever is left over"!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which budgeting habit builds financial security most reliably?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Spend on all wants first and borrow if needed" },
            { id: "b", text: "Set aside savings from income first, then plan expenses within the balance" },
            { id: "c", text: "Keep all cash unprotected in a school bag" },
            { id: "d", text: "Share bank PINs with friends for backup" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Setting savings aside first ('Income - Savings = Expenses') ensures steady emergency funds and avoids unnecessary debt.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "If someone sends you a QR code or link asking you to enter your UPI PIN in order to 'receive' prize money, what should you do?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Enter your PIN immediately" },
            { id: "b", text: "Refuse and report it as a scam, because UPI PIN is only required to send money" },
            { id: "c", text: "Share your OTP instead" },
            { id: "d", text: "Forward the link to classmates" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Entering a UPI PIN always authorizes outgoing payments from your account—never incoming receipts.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Money deposited in a bank savings account earns interest over time and is safer than storing large cash at home.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Savings accounts protect cash against theft/loss and pay periodic interest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL safe personal finance and digital banking practices:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Distinguishing essential 'needs' from optional 'wants' before buying" },
            { id: "b", text: "Never sharing OTPs, CVV numbers, or ATM/UPI PINs with anyone" },
            { id: "c", text: "Tracking monthly income and expenses in a budget" },
            { id: "d", text: "Posting photos of your debit card online" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Distinguishing needs/wants (a), guarding PINs/OTPs (b), and budgeting (c) protect financial health; sharing card photos (d) invites fraud.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "When preparing a monthly family or student budget, what distinguishes a 'Need' from a 'Want'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Needs cost more money than wants" },
            { id: "b", text: "Needs are essentials for health, survival, and education (textbooks, nutritious food), whereas wants are optional desires (designer sneakers, extra video game skins)" },
            { id: "c", text: "Wants are mandatory items required for survival" },
            { id: "d", text: "There is no difference between needs and wants in budgeting" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Prioritizing essential needs before optional wants keeps households out of high-interest debt and builds steady emergency savings.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Riya deposits ₹6,000 in a bank savings account earning 5% simple interest per annum for 3 years. Using SI = (P × R × T) / 100, how much interest does she earn and what is her total balance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹300 interest; ₹6,300 total" },
            { id: "b", text: "₹900 interest; ₹6,900 total" },
            { id: "c", text: "₹1,500 interest; ₹7,500 total" },
            { id: "d", text: "₹90 interest; ₹6,090 total" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Step 1: SI = (6,000 × 5 × 3) / 100 = 90,000 / 100 = ₹900 interest. Step 2: Total amount = Principal + Interest = 6,000 + 900 = ₹6,900.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Aarav receives a ₹600 monthly pocket allowance. Following 'Pay Yourself First', he saves 25% immediately, spends ₹210 on stationery, and ₹140 on bus fare. How much remains for leisure?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "₹50" },
            { id: "b", text: "₹100" },
            { id: "c", text: "₹150" },
            { id: "d", text: "₹250" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Step 1: Savings = 25% of ₹600 = ₹150. Step 2: Fixed expenses = ₹210 + ₹140 = ₹350. Step 3: Remaining leisure budget = 600 - (150 + 350) = ₹100.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Storing large bundles of paper currency under a mattress at home protects purchasing power against inflation better than depositing it in a bank savings account.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Cash hidden at home earns zero interest (losing purchasing power as prices rise with inflation) and risks theft or fire, whereas bank deposits stay protected and earn interest.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL essential smart-saving and digital cyber-safety habits:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Budgeting by Income - Savings = Expenses ('Pay yourself first') instead of saving only leftovers" },
            { id: "b", text: "Remembering that you enter a UPI PIN ONLY to send/pay money—never to receive money or refunds" },
            { id: "c", text: "Refusing to share OTPs, ATM PINs, or CVV numbers even with callers claiming to be bank staff" },
            { id: "d", text: "Scanning unknown refund QR codes and typing your UPI PIN to collect prize money" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Pay-yourself-first budgeting (a), PIN-to-pay rule (b), and strict OTP/PIN secrecy (c) keep money safe. Typing a UPI PIN after scanning a stranger's QR code debits your account (d is false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};
