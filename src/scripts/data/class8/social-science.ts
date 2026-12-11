import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS8_SOCIAL_SCIENCE: SeedSubjectSpec = {
  name: "Social Science",
  description:
    "Exploring Society: India and Beyond (NCERT Class 8, Parts I & II) — Integrated Geography, Medieval & Modern Indian History (Delhi Sultanate to Independence), Architectural Heritage, Bhakti-Sufi Cultural Currents, Indian Constitution, Elections, Parliament, Judiciary, Citizenship, Population, Urbanization, and Economics.",
  books: [
    {
      title: "Class 8 Exploring Society — Complete History, Geography, Civics & Economics Guide",
      author: "EduPulse Social Science Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF summarizing all 15 chapters of NCERT Class 8 Exploring Society (Parts I & II)—resource geography, 13th-20th century Indian history, Maratha & freedom movements, architectural styles, democratic institutions, judiciary, population & urban geography, and factors of production.",
      fileName: "class8-exploring-society-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Resources, Medieval-Colonial History, Governance & Economics (Ch. 1 - 7)",
          lines: [
            "1. Natural Resources and Their Use: Renewable vs Non-renewable, Biotic vs Abiotic, Resource Curse vs sustainable stewardship, circular economy & Sikkim organic farming.",
            "2. Reshaping India's Political Map (13th-17th C): Delhi Sultanate, Vijayanagara Empire (Krishnadevaraya), Ahoms (Lachit Borphukan), Mewar/Rajputs, Mughals, and Sikh resistance.",
            "3. The Rise of the Marathas: Chhatrapati Shivaji Maharaj, Swarajya, Ashtapradhan council, Guerrilla warfare (Ganimi Kava), naval power (Kanhoji Angre), Ahilyabai Holkar.",
            "4. The Colonial Era in India: European trading companies, Battle of Plassey (1757), Drain of Wealth, Permanent Settlement, deindustrialisation, 1857 Uprising.",
            "5. Universal Franchise & India's Electoral System: Article 326 (18+ voting), ECI (Article 324), FPTP Lok Sabha vs Rajya Sabha proportional elections, EVMs & VVPAT.",
            "6. Parliamentary System: Legislature (Lok Sabha 543, Rajya Sabha 245) & Executive (President, PM, Council of Ministers); Question Hour, Zero Hour, Money Bills, No-Confidence.",
            "7. Factors of Production: Land, Labour, Capital (physical & human), Entrepreneurship, and Technology in modern supply chains.",
          ],
        },
        {
          heading: "Part II: World Geography, Freedom Struggle, Architecture, Civics & Society (Ch. 8 - 15)",
          lines: [
            "8. World Geography: Some Glimpses: Major biomes, mountain belts, river basins, ocean currents, strategic straits (Malacca, Suez, Panama), and global interdependence.",
            "9. India's Long Road to Independence: Swadeshi (1905), Gandhi's Champaran/Non-Cooperation/Dandi Salt March/Quit India (1942), Revolutionaries (Bhagat Singh, INA/Subhas Chandra Bose), 1947.",
            "10. A Journey Through Indian Architecture: Nagara, Dravida & Vesara temples; Stepwells (Rani ki Vav); Indo-Islamic domes/pietra dura; Stupas & rock-cut caves.",
            "11. Role of the Judiciary: Independent Supreme Court, High Courts, District Courts; Judicial Review, PIL, Civil vs Criminal law, Rule of Law.",
            "12. Citizenship: Rights and Duties: Part III Fundamental Rights (Articles 14-32), Article 51A Fundamental Duties, Constitutional Remedies & active civic participation.",
            "13. Dynamics of Population: Birth/death rates, demographic transition, population pyramid, literacy, sex ratio, demographic dividend.",
            "14. India's Urban Landscape: Rural-urban migration, census towns vs megacities, Smart Cities, urban heat islands, transit & waste governance.",
            "15. Cultural Currents (13th-17th C): Bhakti & Sufi movements (Kabir, Nanak, Mirabai, Ravidas, Tukaram, Chaitanya, Nizamuddin Auliya), vernacular literature & synthesis.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 8 Social Science — Part I (Resources, History, Polity & Economics) Exam",
      description:
        "Comprehensive Part I exam covering Chapters 1 to 7: Natural Resources, Political Map (13th–17th C), Rise of the Marathas, Colonial Era, Elections, Parliament, and Factors of Production.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Natural Resources and Their Use",
        "Reshaping India’s Political Map",
        "The Rise of the Marathas",
        "The Colonial Era in India",
        "Universal Franchise and India’s Electoral System",
        "The Parliamentary System: Legislature and Executive",
        "Factors of Production",
      ],
    },
    {
      title: "Class 8 Social Science — Part II (Geography, Freedom Struggle, Civics & Culture) Exam",
      description:
        "Comprehensive Part II exam covering Chapters 8 to 15: World Geography, Freedom Struggle, Indian Architecture, Judiciary, Citizenship, Population, Urban Landscape, and Cultural Currents.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "World Geography: Some Glimpses",
        "India’s Long Road to Independence",
        "A Journey Through Indian Architecture",
        "The Role of the Judiciary in Our Society",
        "Citizenship: Rights and Duties",
        "Dynamics of Population",
        "India’s Urban Landscape",
        "Cultural Currents: 13th to 17th Centuries",
      ],
    },
  ],
  chapters: [
    {
      title: "Natural Resources and Their Use",
      description:
        "Classification of natural resources (renewable vs non-renewable, biotic vs abiotic), sustainable regeneration, the 'resource curse' paradox, and conservation practices.",
      htmlContent: `
        <h2>1. When Nature Becomes a Resource</h2>
        <p>Anything in nature (water, forests, minerals, sunlight, fertile soil) becomes a <strong>resource</strong> when human society has the <em>technological know-how, economic feasibility, and cultural acceptance</em> to use it responsibly. Over-exploitation breaks nature's regenerative cycle, threatening future generations.</p>

        <h2>2. Resource Classification &amp; Sustainability Table</h2>
        <table>
          <thead>
            <tr>
              <th>Basis</th>
              <th>Type A</th>
              <th>Type B</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Exhaustibility</strong></td>
              <td><strong>Renewable:</strong> Solar, wind, flowing water, forests (if harvested slower than regrowth!)</td>
              <td><strong>Non-Renewable:</strong> Coal, petroleum, natural gas, iron ore (take millions of years to form)</td>
            </tr>
            <tr>
              <td><strong>Origin</strong></td>
              <td><strong>Biotic:</strong> Forests, fisheries, livestock</td>
              <td><strong>Abiotic:</strong> Rocks, minerals, air, sunlight</td>
            </tr>
            <tr>
              <td><strong>Distribution</strong></td>
              <td><strong>Ubiquitous:</strong> Air, sunlight</td>
              <td><strong>Localized:</strong> Uranium, lithium, bauxite</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">The 'Resource Curse' &amp; Sustainable Stewardship</span>
          <p>Simply having abundant minerals does NOT guarantee prosperity—without good governance, skill-building, and environmental care, regions can suffer the <strong>resource curse</strong> (pollution, displacement, and boom-bust economies). Conversely, <strong>Sikkim's 100% organic farming</strong> and the <strong>International Solar Alliance</strong> model regenerative development.</p>
        </div>

        <h2>3. Solved Exercises &amp; Case Analyses</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Can a Renewable Resource Become Exhaustible?</span>
          <p><strong>Question:</strong> Groundwater is naturally replenished by monsoon rain, yet Punjab and parts of Rajasthan face severe water-table decline. Explain why.</p>
          <p><strong>Answer:</strong> A renewable resource remains sustainable ONLY when the <strong>rate of extraction is less than or equal to the rate of natural recharge</strong>. Tubewell over-pumping faster than rainwater percolation depletes aquifers faster than nature refills them.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Circular vs Linear Economy</span>
          <p><strong>Linear:</strong> Take $\\to$ Make $\\to$ Waste. <strong>Circular:</strong> Reduce $\\to$ Reuse $\\to$ Repair $\\to$ Recycle (e.g., e-waste gold recovery and fly-ash bricks from thermal plants).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Ecological Footprints</span>
          <p>Replacing coal power with rooftop solar, shifting to drip irrigation ("Per Drop More Crop"), and preserving sacred groves balance economic needs with biodiversity.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Distinction</span>
          <ul>
            <li>Never write that renewable resources can <em>never</em> run out—over-fishing, deforestation, and aquifer mining can collapse renewable stocks!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Under what condition can a renewable resource like groundwater or a forest become depleted?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Whenever it is used by humans at all" },
            { id: "b", text: "When the rate of human extraction exceeds nature's rate of replenishment" },
            { id: "c", text: "Only when sunlight stops shining" },
            { id: "d", text: "Renewable resources can never be depleted under any circumstance" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Sustainability requires extraction rate ≤ natural regeneration rate; over-pumping aquifers or clear-cutting forests depletes them.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the 'resource curse' refer to in economic geography?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Regions rich in raw minerals failing to achieve broad prosperity due to poor governance, inequality, and environmental damage" },
            { id: "b", text: "Countries with no minerals automatically starving" },
            { id: "c", text: "A magical spell on coal mines" },
            { id: "d", text: "Using solar energy instead of diesel" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Without value-added industry, transparency, and environmental protection, resource-rich areas often suffer slow broad growth and pollution.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Coal and petroleum are classified as non-renewable abiotic resources because they take millions of years to form geologically.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Fossil fuels form over geological timescales and cannot replenish within human lifetimes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL practices that support sustainable resource management:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Rainwater harvesting and micro-drip irrigation" },
            { id: "b", text: "Transitioning toward solar and wind energy" },
            { id: "c", text: "Recycling metals and e-waste in a circular economy" },
            { id: "d", text: "Dumping untreated industrial effluents into rivers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) conserve finite stocks and protect ecosystems.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Reshaping India’s Political Map",
      description:
        "India from the 13th to 17th centuries—Delhi Sultanate, Vijayanagara Empire, Rajputs of Mewar, Ahoms of Assam, Mughal administration, and regional resilience.",
      htmlContent: `
        <h2>1. Shifting Powers Across Medieval India (1200–1700 CE)</h2>
        <p>Between the 13th and 17th centuries, India's political landscape witnessed intense contests and cultural exchanges among the <strong>Delhi Sultanate</strong> (1206–1526), southern kingdoms like the <strong>Vijayanagara Empire</strong> (founded 1336), northeastern <strong>Ahom Kingdom</strong>, Rajput principalities like <strong>Mewar</strong>, the <strong>Mughal Empire</strong> (1526 onward), and later the <strong>Sikhs</strong> and <strong>Marathas</strong>.</p>

        <h2>2. Major Kingdoms &amp; Administrative Innovations</h2>
        <table>
          <thead>
            <tr>
              <th>Polity / Ruler</th>
              <th>Region &amp; Era</th>
              <th>Key Features &amp; Resistance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Delhi Sultanate</strong></td>
              <td>North India (1206–1526)</td>
              <td><em>Iqta</em> revenue system; Alauddin Khalji's market controls; Tughluq token currency experiment</td>
            </tr>
            <tr>
              <td><strong>Vijayanagara Empire</strong></td>
              <td>Deccan / Hampi (1336–1646)</td>
              <td>Harihara &amp; Bukka; golden era under <strong>Krishnadevaraya</strong>; irrigation tanks, thriving trade &amp; Telugu/Sanskrit literature</td>
            </tr>
            <tr>
              <td><strong>Mewar (Rajputs)</strong></td>
              <td>Rajasthan</td>
              <td>Rana Kumbha (Kumbhalgarh), Rana Sanga, <strong>Maharana Pratap</strong> (Battle of Haldighati, 1576)</td>
            </tr>
            <tr>
              <td><strong>Ahom Kingdom</strong></td>
              <td>Assam (1228–1826)</td>
              <td><em>Paik</em> militia/labour system; <strong>Lachit Borphukan</strong> defeated Mughal navy at Battle of Saraighat (1671)</td>
            </tr>
            <tr>
              <td><strong>Mughal Empire</strong></td>
              <td>Pan-Indian peak (1526–1707)</td>
              <td><strong>Akbar's</strong> <em>Mansabdari</em>, <em>Zabt</em> (Todar Mal), <em>Sulh-i-Kul</em> tolerance; Aurangzeb's Deccan overextension</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Regional Kingdoms Matter</span>
          <p>Indian history during 1200–1700 was NOT solely about Delhi! Prosperous regional powers—Vijayanagara in the south, Gajapatis in Odisha, Ahoms in the Brahmaputra valley, and Mewar in Rajasthan—shaped architecture, literature, irrigation, and political autonomy.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Akbar's Mansabdari &amp; Todar Mal's Bandobast</span>
          <p><strong>Question:</strong> How did Akbar organize administration and land revenue across a vast empire?</p>
          <p><strong>Answer:</strong> Nobles held a rank (<em>mansab</em>) defining salary (<em>zat</em>) and cavalry troops maintained (<em>sawar</em>). Raja Todar Mal surveyed crop yields and prices over 10 years (<em>Dahsala / Zabt</em> system) to fix fair, predictable land taxes.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Ahom Victory at Saraighat (1671)</span>
          <p><strong>Question:</strong> How did Lachit Borphukan defeat a much larger Mughal force in Assam?</p>
          <p><strong>Answer:</strong> Using local monsoon geography, bamboo river-fortifications, and agile river-boat tactics on the Brahmaputra, the Ahoms neutralized Mughal heavy cavalry and artillery.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Sikh Khalsa &amp; Guru Tradition</span>
          <p>From Guru Nanak Dev Ji to Guru Arjan Dev Ji (Adi Granth) and <strong>Guru Gobind Singh Ji</strong> (creation of the <strong>Khalsa</strong> in 1699), Sikhism championed equality, <em>seva</em>, and fearless defence of justice.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Dates &amp; Capitals</span>
          <ul>
            <li><strong>Vijayanagara:</strong> Capital Hampi (1336); <strong>First Battle of Panipat:</strong> 1526; <strong>Battle of Saraighat:</strong> 1671; <strong>Khalsa founded:</strong> 1699.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which Ahom general famously led Assam's naval forces to defeat the Mughal army at the Battle of Saraighat in 1671?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Krishnadevaraya" },
            { id: "b", text: "Lachit Borphukan" },
            { id: "c", text: "Raja Todar Mal" },
            { id: "d", text: "Baji Rao I" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Lachit Borphukan used brilliant riverine strategy on the Brahmaputra at Saraighat (1671) to preserve Ahom independence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In Mughal administration under Akbar, what did the 'Zabt' (Dahsala) revenue system formulated by Raja Todar Mal rely on?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Random guessing of harvests each month" },
            { id: "b", text: "Careful land measurement and 10-year average crop yields and prices" },
            { id: "c", text: "Abolishing all agriculture" },
            { id: "d", text: "Collecting taxes only in sea shells" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Todar Mal's Dahsala system surveyed cultivated land and averaged 10-year yields/prices for standardized cash revenue.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Hampi served as the flourishing capital of the Vijayanagara Empire, which reached a cultural peak under Krishnadevaraya.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Founded in 1336 by Harihara and Bukka, Vijayanagara's capital at Hampi became one of the world's wealthiest cities.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements about India between the 13th and 17th centuries:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Maharana Pratap of Mewar resisted Mughal expansion, notably at Haldighati (1576)" },
            { id: "b", text: "Akbar promoted 'Sulh-i-Kul' (universal peace/tolerance) across faiths" },
            { id: "c", text: "Guru Gobind Singh Ji founded the Khalsa in 1699" },
            { id: "d", text: "The Ahom kingdom was located in the Thar Desert of Gujarat" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are accurate historical facts; the Ahom kingdom was in Assam's Brahmaputra valley.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Rise of the Marathas",
      description:
        "Chhatrapati Shivaji Maharaj and the vision of Swarajya, Ashtapradhan governance, guerrilla warfare, Maratha Navy (Kanhoji Angre), expansion, and Ahilyabai Holkar's administration.",
      htmlContent: `
        <h2>1. Shivaji Maharaj &amp; The Dream of Swarajya</h2>
        <p>In the 17th century, <strong>Chhatrapati Shivaji Maharaj</strong> (1630–1680) established an indigenous, disciplined Maratha state grounded in <strong>Swarajya</strong> (self-rule) and welfare of the peasantry (<em>ryots</em>). Guided by his mother <strong>Jijabai</strong> and utilizing the rugged Sahyadri mountain forts, Shivaji transformed regional hill-forts into an administrative and military network.</p>

        <h2>2. Pillars of Maratha Statecraft &amp; Expansion</h2>
        <table>
          <thead>
            <tr>
              <th>Institution / Leader</th>
              <th>Role &amp; Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Ashtapradhan Mandal</strong></td>
              <td>Council of 8 ministers (Peshwa = Prime Minister, Amatya = Finance, Senapati = Army, Nyayadhish = Justice, etc.)</td>
            </tr>
            <tr>
              <td><strong>Ganimi Kava &amp; Forts</strong></td>
              <td>Swift mountain guerrilla tactics, tight fortress discipline, zero plunder of civilians/places of worship</td>
            </tr>
            <tr>
              <td><strong>Maratha Navy</strong></td>
              <td>Sindhudurg, Vijaydurg, and Admiral <strong>Kanhoji Angre</strong> guarded India's Konkan coast against European navies</td>
            </tr>
            <tr>
              <td><strong>Tarabai &amp; Peshwa Expansion</strong></td>
              <td>Maharani Tarabai led fierce resistance; Baji Rao I expanded Maratha influence across Malwa, Gujarat, and up to Delhi/Attock</td>
            </tr>
            <tr>
              <td><strong>Ahilyabai Holkar</strong></td>
              <td>Rebuilt ghats, wells, roads, and temples (Kashi Vishwanath) across India; promoted Maheshwar handloom textiles</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Coronation at Raigad (1674) &amp; Maritime Vision</span>
          <p>In <strong>1674</strong>, Shivaji was crowned <em>Chhatrapati</em> at Raigad Fort, minting his own coins and promoting Marathi &amp; Sanskrit governance vocabulary (<em>Rajyavyavaharakosha</em>). He was among the first Indian rulers of his era to recognize that <em>"he who rules the sea, controls trade and sovereignty."</em></p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why Shivaji Built Sea Forts Like Sindhudurg</span>
          <p><strong>Question:</strong> Why did Shivaji Maharaj invest heavily in coastal forts and a blue-water navy?</p>
          <p><strong>Answer:</strong> European powers (Portuguese, British, Dutch) and the Siddis of Janjira dominated sea trade. Building Sindhudurg and a coastal navy protected Konkan ports, prevented foreign monopoly, and asserted Indian maritime sovereignty.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Peasant Welfare &amp; Revenue Reform</span>
          <p><strong>Question:</strong> How did Shivaji's land administration protect farmers?</p>
          <p><strong>Answer:</strong> He abolished arbitrary hereditary middlemen (<em>jagirdari</em> abuses), measured land fairly with the <em>kathi</em> rod, and paid soldiers regular cash salaries so armies would not loot villagers.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Ahilyabai Holkar's Legacy</span>
          <p>Ruler of Indore (1767–1795), Ahilyabai Holkar exemplified inclusive governance—maintaining peace for 28 years, supporting weavers in Maheshwar, and restoring sacred infrastructure from Somnath to Varanasi.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Key Terms to Remember</span>
          <ul>
            <li><strong>Swarajya</strong> (self-rule), <strong>Ashtapradhan</strong> (8 ministers), <strong>Raigad (1674)</strong>, <strong>Kanhoji Angre</strong> (naval admiral), <strong>Chauth &amp; Sardeshmukhi</strong> (revenue levies).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Where and in which year was Shivaji Maharaj formally crowned 'Chhatrapati'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pune, 1659" },
            { id: "b", text: "Raigad Fort, 1674" },
            { id: "c", text: "Agra, 1666" },
            { id: "d", text: "Indore, 1707" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Chhatrapati Shivaji Maharaj was crowned at Raigad Fort in 1674.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was the 'Ashtapradhan Mandal' in Chhatrapati Shivaji Maharaj's administration?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A group of eight coastal ports" },
            { id: "b", text: "A council of eight specialized ministers heading key state departments" },
            { id: "c", text: "Eight varieties of cavalry horses" },
            { id: "d", text: "A treaty with the Portuguese" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Ashtapradhan was Shivaji's eight-minister cabinet (Peshwa, Amatya, Senapati, Sachiv, Mantri, Sumant, Panditrao, Nyayadhish).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Admiral Kanhoji Angre led the Maratha Navy and successfully defended the Konkan coast against European naval dominance.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Kanhoji Angre (1669–1729) remained undefeated along the Konkan coast.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Maratha governance and leaders:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Shivaji Maharaj built coastal forts like Sindhudurg and maintained a strong navy" },
            { id: "b", text: "Maharani Tarabai led Maratha resistance after 1700" },
            { id: "c", text: "Ahilyabai Holkar promoted Maheshwar textiles and restored public infrastructure across India" },
            { id: "d", text: "Shivaji banned Marathi in court administration" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; Shivaji actively promoted Marathi and Sanskrit administrative terms.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Colonial Era in India",
      description:
        "European arrival and British East India Company rule (1757–1857); Plassey & Buxar; land revenue systems; Drain of Wealth; deindustrialisation of Indian textiles; and the Uprising of 1857.",
      htmlContent: `
        <h2>1. From Spice Traders to Imperial Rulers</h2>
        <p>Portuguese (Vasco da Gama, 1498), Dutch, French, and British companies initially sought Indian spices, cotton muslins, silk, and saltpetre. Exploiting rivalries among Indian states after Aurangzeb's death, the <strong>British East India Company (EIC)</strong> won the <strong>Battle of Plassey (1757)</strong> and <strong>Battle of Buxar (1764)</strong>, securing <em>Diwani</em> (revenue collection rights) over Bengal, Bihar, and Orissa.</p>

        <h2>2. Economic &amp; Political Impact of Colonial Rule</h2>
        <table>
          <thead>
            <tr>
              <th>Policy / Event</th>
              <th>Mechanism</th>
              <th>Impact on India</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Permanent Settlement (1793)</strong></td>
              <td>Lord Cornwallis made zamindars hereditary owners with fixed high cash tax</td>
              <td>Peasants evicted; zamindars lost lands if late ("Sunset Law"); frequent famines</td>
            </tr>
            <tr>
              <td><strong>Ryotwari &amp; Mahalwari</strong></td>
              <td>Direct tax on cultivator (South/West) or village community (North)</td>
              <td>Rigid cash taxes forced farmers into moneylender debt</td>
            </tr>
            <tr>
              <td><strong>Deindustrialisation</strong></td>
              <td>Heavy tariffs on Indian textiles in Britain + duty-free machine cloth into India</td>
              <td>India shifted from world's top textile exporter to raw-material supplier ("Drain of Wealth")</td>
            </tr>
            <tr>
              <td><strong>Doctrine of Lapse</strong></td>
              <td>Dalhousie annexed states lacking a natural male heir (Satara, Jhansi, Nagpur)</td>
              <td>Widespread princely &amp; popular resentment fueling 1857</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Dadabhai Naoroji's 'Drain of Wealth'</span>
          <p>Before 1750, India accounted for roughly <strong>25% of global GDP</strong>. Through unrequited taxes, Home Charges, and trade monopolies, Britain transferred massive Indian wealth abroad without equivalent return—systematically exposed by <strong>Dadabhai Naoroji</strong> in <em>Poverty and Un-British Rule in India</em>.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Significance of Plassey (1757) &amp; Buxar (1764)</span>
          <p><strong>Question:</strong> Why are Plassey and Buxar seen as turning points in Indian history?</p>
          <p><strong>Answer:</strong> Plassey (mir Jaffar's betrayal of Siraj-ud-Daulah) gave the EIC political kingmaker power in Bengal; Buxar (1764) won <em>Diwani</em> rights from Mughal Emperor Shah Alam II, letting the Company fund its armies and trade using Indian taxes rather than British bullion.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Early Resistance &amp; The 1857 Uprising</span>
          <p><strong>Key Voices:</strong> Sannyasi-Fakir rebellion, Santhal Hul (1855–56), and the <strong>First War of Independence (1857)</strong>—sparked by greased cartridges at Meerut and led by Mangal Pandey, Rani Lakshmibai of Jhansi, Kunwar Singh, Nana Saheb, Tantia Tope, and Begum Hazrat Mahal. Afterward, the <strong>1858 Act</strong> transferred rule from EIC to the British Crown.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Railways: Colonial Motive vs Outcome</span>
          <p>British railways (started 1853) were primarily designed to haul raw cotton/jute to ports and move troops rapidly, funded by Indian taxpayers with guaranteed profits to British investors—though Indians later used railways to connect the national movement!</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Chronology Check</span>
          <ul>
            <li>1757 (Plassey) $\\to$ 1764 (Buxar) $\\to$ 1793 (Permanent Settlement) $\\to$ 1853 (First Railway) $\\to$ 1857 (Great Uprising) $\\to$ 1858 (British Crown Rule).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Following which battle in 1764 did the British East India Company obtain the 'Diwani' (revenue collection rights) of Bengal, Bihar, and Orissa?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Battle of Haldighati" },
            { id: "b", text: "Battle of Buxar" },
            { id: "c", text: "Third Battle of Panipat" },
            { id: "d", text: "Battle of Saraighat" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "After winning the Battle of Buxar (1764), the EIC secured the Treaty of Allahabad (1765) granting Diwani rights.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who articulated the 'Drain of Wealth' theory explaining how British colonial policies impoverished India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lord Dalhousie" },
            { id: "b", text: "Dadabhai Naoroji" },
            { id: "c", text: "Robert Clive" },
            { id: "d", text: "Lord Cornwallis" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Dadabhai Naoroji ('Grand Old Man of India') documented the Drain of Wealth in Poverty and Un-British Rule in India.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "After the Uprising of 1857, governance of India passed from the British Crown back to the East India Company.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The Government of India Act 1858 ended East India Company rule and transferred power directly to the British Crown.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true causes/effects of British colonial rule in India:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Deindustrialisation crippled traditional Indian handloom weavers" },
            { id: "b", text: "The Doctrine of Lapse annexed princely states like Jhansi and Satara" },
            { id: "c", text: "High rigid cash land taxes pushed peasants into debt and recurrent famines" },
            { id: "d", text: "Britain imported Indian textiles completely duty-free while taxing British cloth" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) occurred; Britain did the exact reverse of (d)—heavily taxing Indian textiles while flooding India with duty-free Lancashire cloth.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Universal Franchise and India’s Electoral System",
      description:
        "Universal Adult Franchise (Article 326), Election Commission of India (Article 324), First-Past-the-Post vs Proportional Representation, EVMs, VVPAT, NOTA, and model code of conduct.",
      htmlContent: `
        <h2>1. One Person, One Vote, One Value</h2>
        <p>From the very first General Election (1951–52), independent India boldly adopted <strong>Universal Adult Franchise</strong> (<strong>Article 326</strong> of the Constitution)—granting every citizen aged <strong>18 and above</strong> (lowered from 21 by the 61st Amendment, 1988) an equal vote regardless of caste, gender, religion, wealth, or literacy.</p>

        <h2>2. How India Elects Representatives</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Lok Sabha / Vidhan Sabha</th>
              <th>Rajya Sabha / President</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Election Type</strong></td>
              <td><strong>Direct Election</strong> by citizens in 543 constituencies</td>
              <td><strong>Indirect Election</strong> by elected MLAs / MPs</td>
            </tr>
            <tr>
              <td><strong>Voting System</strong></td>
              <td><strong>First-Past-the-Post (FPTP):</strong> Candidate with highest votes wins</td>
              <td><strong>Proportional Representation (PR)</strong> with Single Transferable Vote</td>
            </tr>
            <tr>
              <td><strong>Key Safeguards</strong></td>
              <td>Reserved SC/ST seats, Secret Ballot, <strong>EVM + VVPAT</strong> paper trail, <strong>NOTA</strong> option</td>
              <td>Ensures balanced state representation across the federal Union</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Election Commission of India (ECI — Article 324)</span>
          <p>An independent constitutional authority headed by the Chief Election Commissioner and Election Commissioners. ECI prepares voter rolls, schedules polls, enforces the <strong>Model Code of Conduct (MCC)</strong>, monitors campaign spending, and guarantees free &amp; fair elections without government interference.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — How FPTP Works</span>
          <p><strong>Scenario:</strong> In a constituency, Candidate A gets $42\\%$, B gets $35\\%$, and C gets $23\\%$ of votes. Who wins under FPTP?</p>
          <p><strong>Solution:</strong> <strong>Candidate A</strong> wins simply by securing more votes than any single opponent—even without crossing $50\\%$!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Why VVPAT Was Introduced</span>
          <p><strong>Answer:</strong> The <strong>Voter Verifiable Paper Audit Trail (VVPAT)</strong> prints a paper slip visible for 7 seconds inside a glass window showing the candidate's name and symbol—letting voters verify their EVM vote and enabling random physical audits.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Accessibility &amp; Inclusive Democracy</span>
          <p>Polling booths within $2\\text{ km}$ (even for a single voter in Gir forest or high-altitude Tashigang!), postal ballots, Braille EVMs, and home-voting for $85+$ seniors ensure every citizen's vote counts.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Articles &amp; Age Check</span>
          <ul>
            <li><strong>Article 324:</strong> Election Commission of India; <strong>Article 326:</strong> Universal Adult Suffrage; Voting Age: <strong>18 years</strong>; Minimum age for Lok Sabha MP: <strong>25 years</strong>; Rajya Sabha MP: <strong>30 years</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which constitutional body independently conducts Lok Sabha, Rajya Sabha, Presidential, and State Assembly elections in India under Article 324?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "NITI Aayog" },
            { id: "b", text: "Election Commission of India (ECI)" },
            { id: "c", text: "Supreme Court Bar Council" },
            { id: "d", text: "Finance Commission" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Article 324 vests superintendence, direction, and control of elections in the independent Election Commission of India.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In India's Lok Sabha elections, how does the 'First-Past-the-Post' (FPTP) system decide the winner in a constituency?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The candidate must win at least 75% of all votes" },
            { id: "b", text: "The candidate securing the highest number of valid votes among all contestants wins" },
            { id: "c", text: "All parties share seats equally regardless of votes" },
            { id: "d", text: "Only graduates are allowed to vote" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In FPTP (plurality), whichever candidate gets the most votes in that single-member constituency wins.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "India granted Universal Adult Franchise to both women and men immediately from its first General Election after Independence.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Unlike many older democracies that delayed women's/working-class voting, India adopted universal suffrage right in 1950/1951–52.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about India's electoral safeguards:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Every citizen aged 18 or older has one equal vote" },
            { id: "b", text: "VVPAT produces a paper verification slip for each EVM vote" },
            { id: "c", text: "NOTA allows voters to reject all listed candidates" },
            { id: "d", text: "Rajya Sabha members are directly elected by every voter in the country" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; Rajya Sabha MPs are elected indirectly by state MLAs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Parliamentary System: Legislature and Executive",
      description:
        "Bicameral Parliament (President, Lok Sabha, Rajya Sabha), lawmaking (Ordinary vs Money Bills), executive accountability (Question Hour, No-Confidence), and federal distribution of powers.",
      htmlContent: `
        <h2>1. India's Parliamentary Democracy</h2>
        <p>India follows a <strong>Parliamentary System</strong> where the Executive (Prime Minister &amp; Council of Ministers) is drawn from—and remains continuously accountable to—the Legislature (specifically the directly elected <strong>Lok Sabha</strong>). Parliament comprises three parts: the <strong>President of India</strong>, the <strong>Lok Sabha</strong>, and the <strong>Rajya Sabha</strong>.</p>

        <h2>2. Lok Sabha vs Rajya Sabha Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Lok Sabha (House of the People)</th>
              <th>Rajya Sabha (Council of States)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Strength</strong></td>
              <td>543 elected seats (max 550)</td>
              <td>Up to 250 (currently 245: 233 elected + 12 nominated)</td>
            </tr>
            <tr>
              <td><strong>Term</strong></td>
              <td>5 years (can be dissolved earlier)</td>
              <td><strong>Permanent House</strong> (1/3rd retire every 2 years; 6-year member term)</td>
            </tr>
            <tr>
              <td><strong>Special Powers</strong></td>
              <td>Controls <strong>Money Bills</strong> &amp; <strong>No-Confidence Motion</strong></td>
              <td>Represents states; can authorize Parliament on State List subjects</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">How a Bill Becomes an Act</span>
          <p><strong>Introduction &amp; First Reading</strong> $\\to$ <strong>Clause-by-Clause Debate / Standing Committee</strong> $\\to$ <strong>Second &amp; Third Reading Vote</strong> $\\to$ <strong>Passage by Other House</strong> $\\to$ <strong>President's Assent</strong> $\\to$ <strong>Act of Parliament</strong>! (Money Bills can ONLY originate in Lok Sabha and Rajya Sabha can hold them for at most 14 days.)</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Holding the Executive Accountable</span>
          <p><strong>Question:</strong> How does Parliament keep ministers accountable every day?</p>
          <p><strong>Answer:</strong> Through <strong>Question Hour</strong> (first hour of sitting, Starred/Unstarred questions), <strong>Zero Hour</strong>, Adjournment Debates, Parliamentary Committees, Budget scrutiny, and ultimately a <strong>No-Confidence Motion</strong> in Lok Sabha.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Nominal vs Real Executive</span>
          <p><strong>President</strong> = Head of State (constitutional head acting on ministerial advice); <strong>Prime Minister &amp; Council of Ministers</strong> = Real Executive (Head of Government) exercising day-to-day authority with Lok Sabha's confidence.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Seventh Schedule (Three Lists)</span>
          <p><strong>Union List</strong> (Defence, Railways, Foreign Affairs) | <strong>State List</strong> (Police, Public Health, Agriculture) | <strong>Concurrent List</strong> (Education, Forests — both can legislate, Union prevails on conflict).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Speaker Decides Money Bills!</span>
          <ul>
            <li>The <strong>Speaker of the Lok Sabha</strong> certifies whether a bill is a Money Bill (Article 110) and presides over Joint Sittings of both Houses!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Parliament & Federalism Quick Reference Card",
          description: "Lok Sabha vs Rajya Sabha, Union/State/Concurrent lists, and lawmaking stages.",
          htmlContent: `
            <h2>Indian Parliament Quick Card</h2>
            <ul>
              <li><strong>Three Organs of Parliament:</strong> President + Lok Sabha + Rajya Sabha.</li>
              <li><strong>Money Bills:</strong> Introduced ONLY in Lok Sabha with President's prior recommendation; Rajya Sabha max delay = 14 days.</li>
              <li><strong>Collective Responsibility (Art. 75):</strong> Council of Ministers is collectively responsible to the <strong>Lok Sabha</strong>.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Why is the Rajya Sabha called a 'Permanent House'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Its members serve for life without elections" },
            { id: "b", text: "It is never dissolved; one-third of its members retire every two years" },
            { id: "c", text: "It meets 365 days a year" },
            { id: "d", text: "It controls all Money Bills exclusively" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Unlike the Lok Sabha (5-year term), the Rajya Sabha is continuous, with 1/3rd retiring every 2 years (each member has a 6-year term).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which House of Parliament has exclusive authority to pass a No-Confidence Motion against the Council of Ministers and initiate Money Bills?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rajya Sabha" },
            { id: "b", text: "Lok Sabha" },
            { id: "c", text: "Supreme Court" },
            { id: "d", text: "NITI Aayog" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Council of Ministers is collectively responsible to the Lok Sabha, and Money Bills originate only in the Lok Sabha.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Education and Forests are placed in the Concurrent List of the Indian Constitution, allowing both Union and State legislatures to make laws on them.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Both Centre and States legislate on Concurrent List subjects (with Union law prevailing in case of conflict).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about India's Parliamentary System:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Question Hour helps MPs demand accountability from ministers" },
            { id: "b", text: "A Bill passed by both Houses requires the President's assent to become an Act" },
            { id: "c", text: "The Prime Minister is the real head of government while the President is the constitutional head of state" },
            { id: "d", text: "Rajya Sabha can reject a Money Bill permanently" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; Rajya Sabha can only suggest amendments or delay a Money Bill for up to 14 days.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Factors of Production",
      description:
        "Four core factors of production (Land, Labour, Capital, Entrepreneurship) plus Technology; physical vs human capital; interconnected supply chains and CSR.",
      htmlContent: `
        <h2>1. How Goods &amp; Services Are Produced</h2>
        <p>Whether baking a loaf of bread, weaving a Kanchipuram saree, or assembling a smartphone, every economic activity combines four classic <strong>Factors of Production</strong>—supercharged today by <strong>Technology</strong>.</p>

        <h2>2. The Factors of Production &amp; Their Rewards</h2>
        <table>
          <thead>
            <tr>
              <th>Factor</th>
              <th>Meaning &amp; Examples</th>
              <th>Factor Return</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Land (Natural)</strong></td>
              <td>Agricultural soil, water, minerals, forests, factory site</td>
              <td><strong>Rent</strong></td>
            </tr>
            <tr>
              <td><strong>2. Labour (Human Effort)</strong></td>
              <td>Physical and mental work (farmer, engineer, teacher, artisan)</td>
              <td><strong>Wages / Salaries</strong></td>
            </tr>
            <tr>
              <td><strong>3. Capital</strong></td>
              <td><strong>Physical Capital:</strong> Fixed (machines, tools) &amp; Working (raw materials, cash); <strong>Human Capital:</strong> skills, education, health</td>
              <td><strong>Interest</strong></td>
            </tr>
            <tr>
              <td><strong>4. Entrepreneurship</strong></td>
              <td>Risk-taking, organizing land/labour/capital, innovating new solutions</td>
              <td><strong>Profit</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Human Capital &amp; Technology Multiply Productivity</span>
          <p>Japan and Singapore have minimal natural resources yet high prosperity because they invested heavily in <strong>human capital</strong> (education, healthcare, R&amp;D) and <strong>technology</strong> (UPI digital payments, precision engineering).</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Fixed vs Working Capital</span>
          <p><strong>Problem:</strong> Classify a tailor's sewing machine, cloth fabric, electricity bill cash, and shop rent.</p>
          <p><strong>Solution:</strong> <strong>Sewing machine</strong> = Fixed physical capital (used repeatedly over years); <strong>Cloth &amp; cash for bills</strong> = Working capital (consumed in each production cycle); <strong>Shop site</strong> = Land.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Global Supply Chains</span>
          <p>A single smartphone uses lithium from Chile/Australia, chips designed in India/USA, fabricated in Taiwan, and assembled in Chennai/Noida—showing how all four factors operate across interconnected global supply chains.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Corporate Social Responsibility (CSR)</span>
          <p>India's Companies Act (2013) mandates large profitable firms spend at least <span class="note-formula">2% of average net profits</span> on CSR (education, clean water, skilling, environment)—linking profit with social stewardship.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Match Factor to Reward!</span>
          <ul>
            <li>Land $\\to$ <strong>Rent</strong> | Labour $\\to$ <strong>Wages</strong> | Capital $\\to$ <strong>Interest</strong> | Entrepreneur $\\to$ <strong>Profit</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In economics, a bakery's commercial oven and delivery van belong to which category of capital?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Working capital" },
            { id: "b", text: "Fixed physical capital" },
            { id: "c", text: "Natural land resource" },
            { id: "d", text: "Human capital" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Tools, machines, and buildings used repeatedly over many years are fixed physical capital; flour/sugar/cash are working capital.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which factor of production takes business risk, innovates, and coordinates land, labour, and capital?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Entrepreneurship" },
            { id: "b", text: "Fixed land" },
            { id: "c", text: "Raw material" },
            { id: "d", text: "Interest" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The entrepreneur organizes all other inputs, innovates, bears uncertainty, and earns profit (or faces loss).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Investing in citizens' education, technical skills, and healthcare builds 'human capital' that raises productivity.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Skilled, healthy people innovate and operate technology far more effectively.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct factor-to-reward pairings:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Land — Rent" },
            { id: "b", text: "Labour — Wages / Salaries" },
            { id: "c", text: "Entrepreneurship — Profit" },
            { id: "d", text: "Working capital — Raw flour and electricity paid in each production batch" },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "All four statements accurately describe factors of production and their classification/rewards.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "World Geography: Some Glimpses",
      description:
        "Major world landforms (Andes, Alps, Sahara, Amazon), ocean currents, major climatic biomes, strategic maritime choke points (Suez, Panama, Malacca), and global connections.",
      htmlContent: `
        <h2>1. Earth's Interconnected Continents &amp; Oceans</h2>
        <p>Beyond India's borders lies a richly varied planet shaped by plate tectonics, wind belts, and ocean currents. Understanding world biomes, river civilizations, and maritime choke points shows how geography drives climate, trade, and cultural exchange.</p>

        <h2>2. Global Geographic Highlights Table</h2>
        <table>
          <thead>
            <tr>
              <th>Region / Feature</th>
              <th>Location &amp; Distinction</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Andes &amp; Himalayas</strong></td>
              <td>Andes (South America) = longest continental mountain range; Himalayas = highest mountain system</td>
            </tr>
            <tr>
              <td><strong>Amazon &amp; Nile</strong></td>
              <td>Amazon (largest drainage volume &amp; rainforest "lungs of Earth"); Nile (longest river in Africa)</td>
            </tr>
            <tr>
              <td><strong>Sahara &amp; Atacama</strong></td>
              <td>Sahara = largest hot desert; Atacama (Chile) = driest non-polar desert</td>
            </tr>
            <tr>
              <td><strong>Strategic Canals &amp; Straits</strong></td>
              <td><strong>Suez Canal</strong> (Mediterranean–Red Sea), <strong>Panama Canal</strong> (Atlantic–Pacific), <strong>Strait of Malacca</strong> (Indian–Pacific trade corridor)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">How Ocean Currents Shape Climate</span>
          <p>Warm currents like the <strong>Gulf Stream</strong> keep northwestern European ports ice-free in winter, while cold currents (Humboldt/Peru Current) create nutrient-rich fisheries yet arid coastal deserts like the Atacama!</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Maritime Choke Points</span>
          <p><strong>Question:</strong> Why did opening the Suez Canal in 1869 revolutionize trade between India and Europe?</p>
          <p><strong>Answer:</strong> Ships no longer had to sail thousands of kilometres around Africa's Cape of Good Hope—cutting the Mumbai–London sea route by roughly $7,000\\text{ km}$!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Equator to Poles Biome Shift</span>
          <p>Tropical Rainforest (hot &amp; wet daily) $\\to$ Savanna grasslands $\\to$ Subtropical Deserts (~$20^\\circ$–$30^\\circ$ dry belts) $\\to$ Temperate Forests/Grasslands $\\to$ Taiga (coniferous) $\\to$ Arctic Tundra.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Ring of Fire</span>
          <p>Nearly $75\\%$ of Earth's active volcanoes and major earthquakes ring the <strong>Pacific Ocean</strong> where tectonic plates collide and subduct.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Map Smarts</span>
          <ul>
            <li>Link <strong>Suez Canal</strong> with Egypt (Red Sea $\\leftrightarrow$ Mediterranean) and <strong>Strait of Malacca</strong> with India's Andaman–Nicobar gateway toward East Asia!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which artificial waterway connects the Mediterranean Sea to the Red Sea, dramatically shortening sea travel between Europe and India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Panama Canal" },
            { id: "b", text: "Suez Canal" },
            { id: "c", text: "Strait of Magellan" },
            { id: "d", text: "Bering Strait" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Suez Canal (opened 1869 in Egypt) links the Mediterranean and Red Seas, bypassing the Cape of Good Hope.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which mountain range is the longest continental mountain chain in the world?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Alps" },
            { id: "b", text: "Andes (South America)" },
            { id: "c", text: "Urals" },
            { id: "d", text: "Aravallis" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Andes run ~7,000 km along South America's western coast, making them the longest continental chain.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Warm ocean currents such as the Gulf Stream help keep ports in Western Europe relatively mild and ice-free during winter.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Warm tropical waters carried northeast by the Gulf Stream / North Atlantic Drift moderate European winter climates.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true global geography facts:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Amazon Basin holds Earth's largest tropical rainforest and highest river water discharge" },
            { id: "b", text: "The Pacific 'Ring of Fire' experiences most of Earth's volcanic and seismic activity" },
            { id: "c", text: "The Strait of Malacca is a vital shipping lane between the Indian and Pacific Oceans" },
            { id: "d", text: "The Sahara Desert lies near the South Pole" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; the Sahara lies in North Africa.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "India’s Long Road to Independence",
      description:
        "Indian National Congress (1885), Swadeshi (1905), Mahatma Gandhi's Satyagraha (Champaran, Non-Cooperation, Dandi Salt March, Quit India), revolutionaries, Subhas Chandra Bose & INA, and Independence (1947).",
      htmlContent: `
        <h2>1. From Early Nationalism to Mass Freedom Struggle</h2>
        <p>Following the 1857 Uprising and the founding of the <strong>Indian National Congress (1885)</strong>, early Moderates exposed economic exploitation while Assertives (<strong>Lal–Bal–Pal</strong>: Lala Lajpat Rai, Bal Gangadhar Tilak, Bipin Chandra Pal) championed <em>Swaraj</em> during the 1905 <strong>Swadeshi Movement</strong> against the Partition of Bengal.</p>

        <h2>2. Milestones of the Freedom Movement (1915–1947)</h2>
        <table>
          <thead>
            <tr>
              <th>Year / Movement</th>
              <th>Leadership &amp; Key Events</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1917–1919</strong></td>
              <td>Gandhi's Champaran &amp; Kheda Satyagrahas; Rowlatt Act protests &amp; <strong>Jallianwala Bagh Massacre (1919)</strong></td>
            </tr>
            <tr>
              <td><strong>1920–1922</strong></td>
              <td><strong>Non-Cooperation Movement:</strong> Boycott of foreign cloth/courts/titles; Chauri Chaura withdrawal</td>
            </tr>
            <tr>
              <td><strong>1928–1931</strong></td>
              <td>Revolutionaries: <strong>Bhagat Singh, Rajguru, Sukhdev</strong>, Chandrashekhar Azad, Surya Sen; <strong>Purna Swaraj</strong> (Lahore, Dec 1929)</td>
            </tr>
            <tr>
              <td><strong>1930–1934</strong></td>
              <td><strong>Civil Disobedience &amp; Dandi Salt March (1930):</strong> 24-day march breaking the unjust British salt tax; Khan Abdul Ghaffar Khan</td>
            </tr>
            <tr>
              <td><strong>1942–1947</strong></td>
              <td><strong>Quit India ("Do or Die", 1942)</strong>; <strong>Netaji Subhas Chandra Bose</strong> &amp; <strong>Azad Hind Fauj (INA)</strong>; Royal Indian Navy Mutiny (1946); Independence <strong>15 August 1947</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Streams, One Goal: Purna Swaraj</span>
          <p>Freedom came through the combined sacrifice of millions: mass non-violent <em>Satyagraha</em> mobilized villagers, women (Sarojini Naidu, Aruna Asaf Ali, Rani Gaidinliu, Captain Lakshmi Sahgal), and youth, alongside fearless revolutionaries and Netaji's INA ("Give me blood, and I shall give you freedom").</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why Salt Was Chosen in 1930</span>
          <p><strong>Question:</strong> Why did Mahatma Gandhi pick salt—a humble kitchen item—to launch Civil Disobedience?</p>
          <p><strong>Answer:</strong> Salt was taxed by the British monopoly and used daily by every rich and poor household across all communities; marching 240 miles to Dandi united the entire nation against colonial injustice.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Lahore Session (1929)</span>
          <p>Presided over by Jawaharlal Nehru on the banks of the Ravi, Congress declared <strong>Purna Swaraj</strong> (Complete Independence) and celebrated <strong>26 January 1930</strong> as the first Independence Day—the exact date chosen later for Republic Day (1950)!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Pain of Partition (1947)</span>
          <p>Independence arrived alongside the tragedy of Partition (creation of India and Pakistan), displacing over 14 million people; Sardar Vallabhbhai Patel then united 560+ princely states into one Republic.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Date Memory Hook</span>
          <ul>
            <li>1905 (Swadeshi) $\\to$ 1919 (Jallianwala Bagh) $\\to$ 1920 (Non-Cooperation) $\\to$ 1930 (Dandi March) $\\to$ 1942 (Quit India) $\\to$ 1947 (Independence).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Why did Mahatma Gandhi choose salt for the 1930 Dandi March to spark the Civil Disobedience Movement?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Salt was an expensive luxury item bought only by kings" },
            { id: "b", text: "Salt was an everyday necessity taxed by British monopoly, uniting every Indian across class and region" },
            { id: "c", text: "Salt could only be imported from Europe" },
            { id: "d", text: "The British asked him to promote salt sales" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Taxing an essential natural necessity used by all rich and poor symbolized colonial oppression and rallied nationwide participation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which freedom leader founded the Forward Bloc and led the Azad Hind Fauj (Indian National Army) with the call 'Delhi Chalo'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bal Gangadhar Tilak" },
            { id: "b", text: "Netaji Subhas Chandra Bose" },
            { id: "c", text: "Lala Lajpat Rai" },
            { id: "d", text: "Gopal Krishna Gokhale" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Netaji Subhas Chandra Bose reorganized the INA (Azad Hind Fauj) in 1943 and inspired Indians with 'Jai Hind' and 'Delhi Chalo'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The 'Quit India' Movement ('Do or Die') was launched in August 1942 during World War II.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. On 8 August 1942 in Bombay, the Quit India resolution demanded immediate British withdrawal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about India's freedom struggle:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "26 January 1930 was observed as Purna Swaraj Day after the 1929 Lahore Session" },
            { id: "b", text: "Women like Sarojini Naidu, Aruna Asaf Ali, and Captain Lakshmi Sahgal played vital roles" },
            { id: "c", text: "Sardar Vallabhbhai Patel integrated over 560 princely states after Independence" },
            { id: "d", text: "The Swadeshi movement of 1905 encouraged buying imported British cloth" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; Swadeshi promoted indigenous Indian goods and boycotted British cloth.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "A Journey Through Indian Architecture",
      description:
        "Evolution of Indian architectural traditions—Buddhist stupas & rock-cut caves, Nagara, Dravida & Vesara temples, stepwells (vavs/baolis), Indo-Islamic arches/domes, and colonial-modern synthesis.",
      htmlContent: `
        <h2>1. Stone, Brick &amp; Sacred Geometry</h2>
        <p>Indian architecture reflects geography, climate, engineering skill, and devotion—from Harappan baked-brick urbanism and Mauryan polished pillars to soaring temple towers (<em>shikharas</em> &amp; <em>gopurams</em>), underground stepwells, and graceful Indo-Islamic domes.</p>

        <h2>2. Three Classic Hindu Temple Styles &amp; Other Traditions</h2>
        <table>
          <thead>
            <tr>
              <th>Style / Monument Type</th>
              <th>Distinctive Features</th>
              <th>Iconic Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Nagara (North India)</strong></td>
              <td>Curvilinear <em>Shikhara</em> crowned by <em>Amalaka</em> &amp; <em>Kalasha</em>; raised plinth</td>
              <td>Khajuraho (MP), Konark Sun Temple (Odisha), Modhera (Gujarat)</td>
            </tr>
            <tr>
              <td><strong>Dravida (South India)</strong></td>
              <td>Stepped pyramidal <em>Vimana</em>, monumental entrance gateways (<em>Gopurams</em>), temple tank</td>
              <td>Brihadisvara Temple (Thanjavur), Meenakshi Temple (Madurai), Shore Temple</td>
            </tr>
            <tr>
              <td><strong>Vesara (Deccan Hybrid)</strong></td>
              <td>Blends Nagara &amp; Dravida; star-shaped (stellate) plans in soapstone</td>
              <td>Hoysaleswara (Halebidu), Chennakesava (Belur), Pattadakal</td>
            </tr>
            <tr>
              <td><strong>Rock-Cut &amp; Stupas</strong></td>
              <td>Carved top-down from single basalt cliff; hemispherical <em>Anda</em> with <em>Toranas</em></td>
              <td>Kailasa Temple (Ellora), Ajanta caves, Sanchi Stupa</td>
            </tr>
            <tr>
              <td><strong>Stepwells &amp; Indo-Islamic</strong></td>
              <td>Multi-storey water storage; true arch, dome, calligraphy &amp; <em>Pietra Dura</em> inlay</td>
              <td>Rani ki Vav (Patan), Chand Baori; Qutb Minar, Taj Mahal, Gol Gumbaz</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Engineering Marvel: Kailasa Temple at Ellora &amp; Brihadisvara</span>
          <p>Cave 16 at Ellora (<strong>Kailasa Temple</strong>, 8th century Rashtrakuta) was carved top-down out of a single living mountain rock! Similarly, Rajaraja Chola's <strong>Brihadisvara Temple</strong> (1010 CE) used interlocking granite blocks without mortar supporting an 80-ton capstone!</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Comparing Nagara and Dravida</span>
          <p><strong>Question:</strong> State two visual differences between a Nagara and a Dravida temple.</p>
          <p><strong>Answer:</strong> (1) Nagara towers (<em>shikhara</em>) curve smoothly inward topped by a ribbed disc (<em>amalaka</em>), whereas Dravida towers (<em>vimana</em>) rise in tiered steps; (2) Dravida temples sit inside walled enclosures with towering <em>gopuram</em> gateways.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Why Stepwells (Vavs / Baolis) Thrived in Western India</span>
          <p>In semi-arid Gujarat and Rajasthan, stepwells like <strong>Rani ki Vav</strong> reached deep aquifers, kept water cool underground from evaporation, and doubled as shaded community shrines.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Indo-Islamic Synthesis</span>
          <p>Indo-Islamic monuments combined Persian arches/domes and <em>pietra dura</em> (marble stone inlay) with Indian lotus motifs, <em>jharokha</em> balconies, and bracketed pillars (e.g., Fatehpur Sikri &amp; Humayun's Tomb).</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Quick Memory Hook</span>
          <ul>
            <li><strong>Nagara = North</strong> (curved Shikhara + Amalaka); <strong>Dravida = Dakshin/South</strong> (stepped Vimana + Gopuram); <strong>Vesara = Deccan blend</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which temple style is characterized by a stepped pyramidal 'Vimana' over the sanctum and towering entrance gateways called 'Gopurams'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nagara style" },
            { id: "b", text: "Dravida style" },
            { id: "c", text: "Indo-Saracenic colonial style" },
            { id: "d", text: "Gothic Revival" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "South Indian Dravida temples feature tiered pyramidal Vimanas and grand walled Gopuram gateways.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was the primary functional and social purpose of monumental stepwells like Rani ki Vav (Patan) and Chand Baori?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Year-round groundwater harvesting, cool storage, and community gathering in arid/semi-arid regions" },
            { id: "b", text: "Launching ocean-going warships" },
            { id: "c", text: "Smelting iron ore exclusively" },
            { id: "d", text: "Storing snow glaciers in Kerala" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Stepwells conserved seasonal groundwater in semi-arid western India while serving as cool resting spaces.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Vesara style of Deccan temples (such as Belur and Halebidu) blends features of both Nagara and Dravida architecture.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Vesara (Chalukya/Hoysala) synthesizes Nagara and Dravida traditions, often on star-shaped platforms.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL famous Indian architectural sites matched accurately with their traditions:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sanchi Stupa — Buddhist hemispherical monument with carved Torana gateways" },
            { id: "b", text: "Kailasa Temple (Ellora) — Monolithic rock-cut temple carved from a single cliff" },
            { id: "c", text: "Brihadisvara Temple (Thanjavur) — Grand Chola Dravida temple" },
            { id: "d", text: "Konark Sun Temple — Roman amphitheatre in Punjab" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are accurate; Konark Sun Temple is a 13th-century Nagara chariot-temple in Odisha.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Role of the Judiciary in Our Society",
      description:
        "Independent integrated judiciary (Supreme Court, High Courts, District Courts), dispute resolution, Judicial Review, Fundamental Rights protection, PIL, and Civil vs Criminal law.",
      htmlContent: `
        <h2>1. Why an Independent Judiciary Is Essential</h2>
        <p>In a constitutional democracy, laws apply equally to ordinary citizens and powerful officials alike (<strong>Rule of Law</strong>). India's <strong>Judiciary</strong> interprets the Constitution, resolves disputes peacefully, strikes down unconstitutional laws (<strong>Judicial Review</strong>), and protects Fundamental Rights—staying independent from Executive and Legislative interference.</p>

        <h2>2. Integrated Three-Tier Court Pyramid &amp; Types of Law</h2>
        <table>
          <thead>
            <tr>
              <th>Tier / Branch</th>
              <th>Jurisdiction &amp; Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Supreme Court of India</strong> (New Delhi)</td>
              <td>Apex court; final interpreter of the Constitution; hears appeals from High Courts &amp; Fundamental Rights petitions (Art. 32)</td>
            </tr>
            <tr>
              <td><strong>2. High Courts</strong> (25 across States/UTs)</td>
              <td>Highest state appellate courts; issue writs (Art. 226) and supervise lower courts</td>
            </tr>
            <tr>
              <td><strong>3. District &amp; Subordinate Courts</strong></td>
              <td>Trial courts where most civil/criminal cases begin; also <em>Lok Adalats</em> for speedy compromise</td>
            </tr>
            <tr>
              <td><strong>Criminal vs Civil Law</strong></td>
              <td><strong>Criminal:</strong> Offences against society (theft, assault, murder) $\\to$ FIR, police probe, jail/fine.<br/><strong>Civil:</strong> Private disputes (land, rent, contract, divorce) $\\to$ compensation/relief petition</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Public Interest Litigation (PIL)</span>
          <p>Introduced in the early 1980s, <strong>PIL</strong> allows any public-spirited citizen or organization to approach the High Court or Supreme Court on behalf of disadvantaged groups—even via a simple letter! PILs expanded Article 21 (Right to Life) to include clean air, clean water, free legal aid, and mid-day meals.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — How Independence of Judges Is Protected</span>
          <p><strong>Question:</strong> What constitutional rules shield judges from political pressure?</p>
          <p><strong>Answer:</strong> Fixed tenure until retirement age (65 for SC, 62 for HC), salaries charged on Consolidated Fund (cannot be cut), difficult <strong>impeachment</strong> process in Parliament, and strict separation of judiciary from executive.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Criminal vs Civil Scenario</span>
          <p><strong>Scenario:</strong> A tenant refuses to pay rent (<strong>Civil</strong> case—landlord files civil suit for arrears/eviction). A thief steals a motorbike (<strong>Criminal</strong> case—FIR filed with police; State prosecutes).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Appellate System</span>
          <p>If a citizen feels a District Court verdict erred, they can appeal upward to the <strong>High Court</strong> and, on substantial legal/constitutional questions, to the <strong>Supreme Court</strong>—ensuring an integrated single judicial hierarchy.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Integrated, Not Separate!</span>
          <ul>
            <li>Unlike the USA (separate federal &amp; state court systems), India has a <strong>single integrated judiciary</strong> enforcing both Central and State laws from District Courts up to the Supreme Court!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What does 'Judicial Review' empower the Supreme Court and High Courts of India to do?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Write new annual budgets for ministries" },
            { id: "b", text: "Examine laws or executive actions and strike them down if they violate the Constitution" },
            { id: "c", text: "Appoint the Prime Minister directly" },
            { id: "d", text: "Conduct Lok Sabha elections" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Judicial Review lets higher courts invalidate any law or government order that violates the Constitution or Basic Structure.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "A tenant-landlord dispute over unpaid rent or property boundaries falls under which branch of law?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Criminal Law" },
            { id: "b", text: "Civil Law" },
            { id: "c", text: "Martial Law" },
            { id: "d", text: "Space Law" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Private disputes concerning contracts, rent, land, or family matters belong to Civil Law.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Public Interest Litigation (PIL) allows any citizen to approach higher courts on behalf of marginalized people whose rights are violated.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. PIL democratized access to justice by relaxing strict locus standi rules.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about India's judiciary:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "India has a single integrated court system topped by the Supreme Court" },
            { id: "b", text: "An independent judiciary upholds the Rule of Law equally for all citizens" },
            { id: "c", text: "Lok Adalats help resolve eligible disputes swiftly through mutual settlement" },
            { id: "d", text: "Cabinet ministers can dismiss Supreme Court judges at will" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; judges have security of tenure and can only be removed via strict parliamentary impeachment.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Citizenship: Rights and Duties",
      description:
        "Constitutional citizenship, the six Fundamental Rights (Part III, Articles 14–32), Article 21A Right to Education, Fundamental Duties (Article 51A), and active civic responsibility.",
      htmlContent: `
        <h2>1. Balancing Rights With Responsibilities</h2>
        <p>Citizenship means belonging to a democratic political community with equal legal standing. The Constitution of India guarantees six <strong>Fundamental Rights</strong> (Part III) to protect individual liberty and dignity, balanced by <strong>11 Fundamental Duties</strong> (Part IVA, Article 51A) reminding citizens to uphold the nation's unity, heritage, and environment.</p>

        <h2>2. Six Fundamental Rights &amp; Key Fundamental Duties</h2>
        <table>
          <thead>
            <tr>
              <th>Fundamental Right</th>
              <th>Articles</th>
              <th>Core Guarantee</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Right to Equality</strong></td>
              <td>Art. 14–18</td>
              <td>Equality before law; bans discrimination &amp; untouchability (Art. 17)</td>
            </tr>
            <tr>
              <td><strong>2. Right to Freedom</strong></td>
              <td>Art. 19–22</td>
              <td>Speech, assembly, movement, profession; Life &amp; Liberty (Art. 21); <strong>Right to Education (Art. 21A, ages 6–14)</strong></td>
            </tr>
            <tr>
              <td><strong>3. Right Against Exploitation</strong></td>
              <td>Art. 23–24</td>
              <td>Bans human trafficking, forced labour, and hazardous child labour (&lt;14 yrs)</td>
            </tr>
            <tr>
              <td><strong>4. Right to Freedom of Religion</strong></td>
              <td>Art. 25–28</td>
              <td>Secularism: freedom of conscience, practice &amp; propagation</td>
            </tr>
            <tr>
              <td><strong>5. Cultural &amp; Educational Rights</strong></td>
              <td>Art. 29–30</td>
              <td>Protects linguistic, script &amp; cultural minorities' institutions</td>
            </tr>
            <tr>
              <td><strong>6. Constitutional Remedies</strong></td>
              <td>Art. 32</td>
              <td>Right to move Supreme Court to enforce Rights (called <em>"Heart and Soul"</em> by Dr. Ambedkar)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Article 51A: Fundamental Duties (Added 42nd Amendment, 1976 + 86th Amendment, 2002)</span>
          <p>Respect Constitution, Flag &amp; Anthem; cherish freedom struggle ideals; defend sovereignty &amp; harmony; protect forests, lakes, rivers &amp; wildlife; develop <strong>scientific temper and humanism</strong>; safeguard public property; and parents/guardians to provide education to children aged 6–14.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why Dr. Ambedkar Called Article 32 the 'Heart &amp; Soul'</span>
          <p><strong>Answer:</strong> Without an enforceable remedy, written rights are mere paper promises. Article 32 empowers citizens to petition the Supreme Court directly for writs (<em>Habeas Corpus, Mandamus</em>, etc.) whenever Fundamental Rights are breached.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Rights Have Reasonable Limits</span>
          <p>Freedom of speech (Art. 19) does NOT permit hate speech, defamation, or inciting violence—every citizen's liberty ends where another citizen's safety and dignity begin.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Active Citizenship in Daily Life</span>
          <p>Segregating waste, paying taxes honestly, verifying digital news before forwarding, respecting traffic laws, and voting thoughtfully turn constitutional ideals into reality.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Justiciable vs Non-Justiciable</span>
          <ul>
            <li><strong>Fundamental Rights</strong> (Part III) are legally enforceable (justiciable) by courts; <strong>Fundamental Duties</strong> (Art. 51A) &amp; Directive Principles (Part IV) guide civic ethics and state policy.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which Fundamental Right did Dr. B.R. Ambedkar describe as the 'Heart and Soul of the Constitution'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Right to Property" },
            { id: "b", text: "Right to Constitutional Remedies (Article 32)" },
            { id: "c", text: "Right to Internet" },
            { id: "d", text: "Right to Trade" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Article 32 guarantees citizens the right to approach the Supreme Court directly to enforce their Fundamental Rights.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under Article 21A of the Constitution, free and compulsory education is a Fundamental Right for all children in which age group?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "3 to 5 years" },
            { id: "b", text: "6 to 14 years" },
            { id: "c", text: "15 to 21 years" },
            { id: "d", text: "18 to 25 years" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The 86th Constitutional Amendment (2002) inserted Article 21A making education a Fundamental Right for ages 6–14.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Article 17 of the Indian Constitution abolishes 'untouchability' and forbids its practice in any form.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Article 17 under the Right to Equality strictly bans untouchability as a punishable offence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL Fundamental Duties listed under Article 51A of India's Constitution:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Protect and improve the natural environment including forests, lakes, rivers, and wildlife" },
            { id: "b", text: "Develop scientific temper, humanism, and the spirit of inquiry and reform" },
            { id: "c", text: "Safeguard public property and abjure violence" },
            { id: "d", text: "Refuse to pay any taxes if you disagree with traffic rules" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are explicitly stated in Article 51A.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Dynamics of Population",
      description:
        "Population distribution, density, natural growth (birth rate − death rate), migration, age-sex pyramids, demographic dividend, literacy, and Census of India.",
      htmlContent: `
        <h2>1. People as a Nation's Living Resource</h2>
        <p><strong>Demography</strong> studies the size, distribution, density, and composition of human populations. While high numbers can strain water, housing, and jobs, an educated, healthy, skilled youth population creates a powerful <strong>Demographic Dividend</strong>.</p>

        <h2>2. Key Demographic Indicators &amp; Formulas</h2>
        <table>
          <thead>
            <tr>
              <th>Indicator</th>
              <th>Definition / Formula</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Population Density</strong></td>
              <td><span class="note-formula">Total Population / Total Land Area (persons per sq. km)</span> (India avg ~382 in 2011; higher in Ganga Plains)</td>
            </tr>
            <tr>
              <td><strong>Natural Growth Rate</strong></td>
              <td><span class="note-formula">Birth Rate − Death Rate</span> (per 1,000 population per year)</td>
            </tr>
            <tr>
              <td><strong>Net Population Change</strong></td>
              <td>(Births − Deaths) + (Immigration − Emigration)</td>
            </tr>
            <tr>
              <td><strong>Sex Ratio</strong></td>
              <td>Number of females per 1,000 males (a crucial measure of gender equality)</td>
            </tr>
            <tr>
              <td><strong>Working-Age Group</strong></td>
              <td>Ages <strong>15–59 (or 15–64)</strong>; Ages 0–14 &amp; 60+/65+ form the <em>dependent</em> population</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Reading a Population Pyramid</span>
          <p>A <strong>broad base &amp; narrow top</strong> (triangle) shows high birth and death rates (expanding youthful nation). A <strong>bulging middle</strong> shows a working-age surge (India's <em>demographic dividend</em>). A <strong>narrow base &amp; wide top</strong> (e.g., Japan) signals low fertility and an ageing population.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Calculating Population Density</span>
          <p><strong>Problem:</strong> District X has an area of $4,000\\text{ km}^2$ and a population of $1,800,000$. Find its population density.</p>
          <p><strong>Solution:</strong> Density $= \\frac{1,800,000}{4,000} = \\mathbf{450\\text{ persons/km}^2}$.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Why the Indo-Gangetic Plains Are Densely Populated</span>
          <p>Flat topography, fertile alluvial soil, abundant river/groundwater, mild climate, and dense rail/road networks support intensive agriculture and industry—unlike rugged Himalayan peaks or arid Thar dunes.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Turning Youth Bulge into Dividend</span>
          <p><strong>Question:</strong> Why isn't a large youth population automatically a dividend?</p>
          <p><strong>Answer:</strong> It becomes a <strong>dividend</strong> ONLY when paired with quality education, digital/vocational skilling, nutrition, healthcare, and job creation; otherwise it risks youth unemployment.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Census Interval</span>
          <ul>
            <li>India's official national Census is traditionally conducted every <strong>10 years</strong> (decennial, first complete synchronous census in 1881).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "If a district has an area of 2,500 km² and a population of 1,000,000, what is its population density?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "250 persons/km²" },
            { id: "b", text: "400 persons/km²" },
            { id: "c", text: "500 persons/km²" },
            { id: "d", text: "4,000 persons/km²" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Population Density = 1,000,000 ÷ 2,500 = 400 persons per sq. km.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the term 'demographic dividend' refer to?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Economic growth potential when a large share of the population is of working age (15–59/64) and well-skilled" },
            { id: "b", text: "Paying cash bonuses to retired citizens only" },
            { id: "c", text: "A sharp drop in literacy rates" },
            { id: "d", text: "Migration of all citizens out of cities" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "A low dependency ratio with a healthy, educated, employed working-age majority boosts economic output per capita.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Fertile river plains such as the Ganga–Brahmaputra valley generally have higher population density than steep mountain regions or arid deserts.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Flat fertile land, water availability, and easier transport attract dense settlement.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL factors that directly alter a country's total population size:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Birth rate" },
            { id: "b", text: "Death rate" },
            { id: "c", text: "International migration (immigration & emigration)" },
            { id: "d", text: "Change of local currency design" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Births, deaths, and migration are the three fundamental drivers of population change.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "India’s Urban Landscape",
      description:
        "Rural-to-urban migration (push & pull factors), tiers of towns and megacities, urban challenges (housing, water, urban heat island, waste), Smart Cities, and sustainable transit.",
      htmlContent: `
        <h2>1. India's Rapid Urban Transformation</h2>
        <p>Over a third of Indians now live in towns and cities—and that share is steadily rising! Cities act as engines of innovation, higher education, manufacturing, and healthcare, yet rapid unplanned growth strains housing, clean water, drainage, and air quality.</p>

        <h2>2. Urban Migration &amp; Governance Challenges</h2>
        <table>
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Key Concepts &amp; Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Push vs Pull Factors</strong></td>
              <td><strong>Push (from villages):</strong> Seasonal farm unemployment, small landholdings, climate shocks.<br/><strong>Pull (to cities):</strong> Year-round jobs, colleges, hospitals, better transport</td>
            </tr>
            <tr>
              <td><strong>Urban Hierarchy</strong></td>
              <td>Small/Census Towns $\\to$ Tier-2 Cities (Indore, Surat, Kochi) $\\to$ Million-Plus Metros &amp; Megacities (Delhi, Mumbai, Bengaluru, Chennai, Kolkata)</td>
            </tr>
            <tr>
              <td><strong>Key Urban Pressures</strong></td>
              <td>Informal settlements, traffic congestion, PM2.5 air pollution, loss of wetlands causing floods, <strong>Urban Heat Islands</strong> (concrete traps heat)</td>
            </tr>
            <tr>
              <td><strong>Sustainable Solutions</strong></td>
              <td>Metro rail &amp; electric buses, <strong>Indore's 100% source-segregated waste</strong> model, urban lakes/sponge parks, affordable housing</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Urban Local Bodies (74th Constitutional Amendment)</span>
          <p>Cities are governed democratically by <strong>Municipal Corporations</strong> (Mahanagar Nigam in big cities), <strong>Municipal Councils</strong> (Nagar Palika), and <strong>Nagar Panchayats</strong> (transitional towns), responsible for sanitation, street lights, water supply, and urban planning.</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — What Is an Urban Heat Island (UHI)?</span>
          <p><strong>Answer:</strong> Dense asphalt roads, dark rooftops, vehicle exhaust, and lack of trees cause city centres to record $2^\\circ\\text{C}$–$5^\\circ\\text{C}$ higher temperatures than surrounding green rural areas—mitigated by urban forests, cool reflective roofs, and lakes.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Why Preserving Urban Wetlands Prevents Floods</span>
          <p>Wetlands and lakes act as natural "sponges" absorbing intense monsoon cloudbursts; paving over lakebeds blocks drainage and causes flash flooding in metros.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Balancing Tier-2 &amp; Rural Growth</span>
          <p>Developing Tier-2 cities, agro-processing clusters, and high-speed rural digital connectivity eases overcrowding in megacities while spreading opportunity nationwide.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Know the 74th Amendment!</span>
          <ul>
            <li>73rd Amendment = Rural <em>Panchayati Raj</em>; <strong>74th Amendment (1992)</strong> = Urban Local Bodies (Municipalities &amp; Corporations) with 1/3rd seats reserved for women!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which of the following is a 'PULL' factor attracting migrants from villages toward cities?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Crop failure due to drought in the village" },
            { id: "b", text: "Year-round non-farm employment, universities, and specialized hospitals in cities" },
            { id: "c", text: "Lack of rural irrigation" },
            { id: "d", text: "High urban traffic congestion" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Opportunities (jobs, education, healthcare) 'pull' people toward cities, whereas hardships at origin 'push' them out.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What causes the 'Urban Heat Island' effect in large concrete cities?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Too many dense forests and lakes inside cities" },
            { id: "b", text: "Heat-absorbing asphalt/concrete, sparse greenery, and waste heat from traffic and ACs" },
            { id: "c", text: "Snowfall covering city streets" },
            { id: "d", text: "Underground metro lines freezing the soil" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Concrete surfaces absorb solar heat and reduced tree cover lowers evaporative cooling, making cities warmer than nearby rural zones.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The 74th Constitutional Amendment strengthens Urban Local Bodies such as Municipal Corporations and Municipal Councils.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. The 74th Amendment (1992) gave constitutional status to urban local self-governance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sustainable practices that make Indian cities more livable:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Expanding metro rail, walking paths, and electric public buses" },
            { id: "b", text: "Source segregation of wet/dry waste and composting" },
            { id: "c", text: "Restoring urban lakes, wetlands, and tree canopy" },
            { id: "d", text: "Encroaching upon natural stormwater drains for construction" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) build resilient, clean cities; blocking stormwater drains worsens urban flooding.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Cultural Currents: 13th to 17th Centuries",
      description:
        "Bhakti and Sufi movements—Kabir, Guru Nanak, Mirabai, Ravidas, Tukaram, Chaitanya Mahaprabhu, Shankaradeva, Nizamuddin Auliya; vernacular languages, music, and social equality.",
      htmlContent: `
        <h2>1. Devotion Beyond Caste &amp; Ritual</h2>
        <p>Between the 13th and 17th centuries, sweeping spiritual movements—<strong>Bhakti</strong> across India and <strong>Sufism</strong>—transformed society. Poets, weavers, cobblers, princesses, and saints sang in everyday regional languages (Hindi, Marathi, Punjabi, Assamese, Bengali, Gujarati, Tamil), asserting that God resides within every sincere heart, transcending caste discrimination and empty ritualism.</p>

        <h2>2. Great Bhakti &amp; Sufi Voices Table</h2>
        <table>
          <thead>
            <tr>
              <th>Saint / Thinker</th>
              <th>Region &amp; Language</th>
              <th>Core Message &amp; Contribution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sant Kabir &amp; Sant Ravidas</strong></td>
              <td>Varanasi / North India (Hindi/Awadhi)</td>
              <td>Nirguna Bhakti; rejected caste hierarchy &amp; hypocrisy; dignity of labour</td>
            </tr>
            <tr>
              <td><strong>Guru Nanak Dev Ji</strong></td>
              <td>Punjab (Punjabi)</td>
              <td><em>Ik Onkar</em> (One Creator), <em>Langar</em> (community kitchen), equality, <em>Kirat Karo &amp; Vand Chhako</em></td>
            </tr>
            <tr>
              <td><strong>Mirabai</strong></td>
              <td>Rajasthan / Gujarat (Rajasthani/Braj)</td>
              <td>Fearless Saguna devotion to Krishna; challenged rigid patriarchal norms</td>
            </tr>
            <tr>
              <td><strong>Namdev, Tukaram &amp; Jnaneswar</strong></td>
              <td>Maharashtra (Marathi)</td>
              <td><em>Warkari</em> tradition at Pandharpur; <em>Abhangas</em> celebrating compassion</td>
            </tr>
            <tr>
              <td><strong>Shankaradeva &amp; Chaitanya</strong></td>
              <td>Assam &amp; Bengal</td>
              <td><em>Ekasarana Dharma</em>, <em>Sattriya</em> dance/Bhaona (Assam); <em>Sankirtana</em> (Bengal)</td>
            </tr>
            <tr>
              <td><strong>Nizamuddin Auliya &amp; Amir Khusrau</strong></td>
              <td>Delhi (Persian / Hindavi)</td>
              <td>Chishti Sufi <em>khanqah</em> hospitality, <em>Qawwali</em> music, sitar/tabla traditions</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Cultural Synthesis: Vernacular Literature, Music &amp; Painting</span>
          <p>Speaking in local tongues instead of only Sanskrit or Persian democratized knowledge—giving us Tulsidas's <em>Ramcharitmanas</em>, Surdas's <em>Sursagar</em>, Guru Granth Sahib (which preserves hymns of Kabir, Namdev, Ravidas, and Baba Farid!), Hindustani/Carnatic music traditions, and miniature schools (Mughal, Rajasthani, Pahari).</p>
        </div>

        <h2>3. Solved Exercises</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 1 — Why Vernacular Languages Flourished</span>
          <p><strong>Question:</strong> Why did Bhakti and Sufi saints compose in regional languages rather than classical Sanskrit or Persian?</p>
          <p><strong>Answer:</strong> Because ordinary farmers, artisans, and women understood spoken regional dialects—using people's own languages made spiritual wisdom and social equality accessible to everyone.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Exercise 2 — Saguna vs Nirguna Bhakti</span>
          <p><strong>Saguna</strong> (with form/attributes): devotion to personal deities like Rama or Krishna (Mirabai, Surdas, Tulsidas, Chaitanya). <strong>Nirguna</strong> (formless): devotion to a transcendent, formless Divine (Kabir, Ravidas, Nanak).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Exercise 3 — Guru Granth Sahib as Living Heritage</span>
          <p>Compiled by Guru Arjan Dev Ji (1604), the Adi Granth / Guru Granth Sahib uniquely includes compositions of Sikh Gurus alongside Hindu Bhakti saints (Kabir, Namdev, Ravidas) and Sufi saint Baba Farid—embodying India's pluralistic harmony.</p>
        </div>

        <h2>4. Exam Tip</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Region-Saint Quick Match</span>
          <ul>
            <li><strong>Assam:</strong> Srimanta Shankaradeva (Sattriya); <strong>Maharashtra:</strong> Tukaram/Jnaneswar (Abhangas); <strong>Punjab:</strong> Guru Nanak; <strong>Rajasthan:</strong> Mirabai; <strong>Delhi Sufi:</strong> Nizamuddin Auliya &amp; Amir Khusrau.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Class 8 Social Science — Chronology & Constitutional Articles Sheet",
          description: "Key historical dates (1206–1950) and Constitutional Articles for rapid exam revision.",
          htmlContent: `
            <h2>History Dates &amp; Civics Articles Quick Sheet</h2>
            <ul>
              <li><strong>History:</strong> 1336 (Vijayanagara), 1526 (Panipat I), 1671 (Saraighat), 1674 (Shivaji Coronation), 1699 (Khalsa), 1757 (Plassey), 1764 (Buxar), 1857 (Uprising), 1905 (Swadeshi), 1919 (Jallianwala Bagh), 1930 (Dandi March), 1942 (Quit India), 1947 (Independence).</li>
              <li><strong>Civics Articles:</strong> Art. 14–18 (Equality), Art. 17 (No Untouchability), Art. 21A (Right to Education), Art. 32 (Constitutional Remedies), Art. 51A (Fundamental Duties), Art. 324 (ECI), Art. 326 (Universal Adult Franchise).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which medieval reformer of Assam pioneered 'Ekasarana Dharma' and the classical Sattriya dance-drama tradition?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sant Tukaram" },
            { id: "b", text: "Srimanta Shankaradeva" },
            { id: "c", text: "Amir Khusrau" },
            { id: "d", text: "Mirabai" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Srimanta Shankaradeva (1449–1568) shaped Assamese culture through Neo-Vaishnavite satras, Borgeets, and Sattriya.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What distinguishes 'Nirguna' Bhakti (e.g., Kabir, Guru Nanak) from 'Saguna' Bhakti (e.g., Mirabai, Surdas)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nirguna worships a formless Divine, whereas Saguna focuses on devotion to God in a specific form/incarnation" },
            { id: "b", text: "Nirguna forbids singing devotional poetry" },
            { id: "c", text: "Saguna was practiced only outside India" },
            { id: "d", text: "Both terms mean architectural domes" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Nirguna means 'without attributes/form'; Saguna means 'with attributes/form' (such as Krishna or Rama).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The Guru Granth Sahib includes hymns not only of the Sikh Gurus but also of Bhakti and Sufi saints like Kabir, Namdev, Ravidas, and Baba Farid.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Compiled in 1604, it preserves diverse voices celebrating universal brotherhood and devotion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true cultural legacies of 13th–17th century India:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Bhakti and Sufi saints composed poetry in everyday regional languages" },
            { id: "b", text: "Amir Khusrau enriched Hindavi poetry and Hindustani musical traditions" },
            { id: "c", text: "Guru Nanak Dev Ji established Langar (community kitchen) symbolizing social equality" },
            { id: "d", text: "Bhakti saints promoted rigid caste exclusion in temples" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "(a), (b), and (c) are true; Bhakti saints strongly opposed caste discrimination.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
