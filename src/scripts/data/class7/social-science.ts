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
      ],
    },
  ],
};
