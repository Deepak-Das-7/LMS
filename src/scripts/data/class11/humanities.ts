import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS11_HISTORY: SeedSubjectSpec = {
  name: "History",
  description:
    "NCERT Class 11 History (Themes in World History — Rationalised 2026–27) — Complete world history curriculum spanning Mesopotamia, the Roman Empire, Mongol Nomadic Empires, Feudal Europe's Three Orders, Renaissance & Reformation, Indigenous Peoples of Americas & Australia, and Paths to Modernisation in China & Japan.",
  books: [
    {
      title: "Class 11 History — Themes in World History Chronology & Sourcebook",
      author: "EduPulse Humanities Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Comprehensive downloadable revision PDF covering all 7 rationalised chapters of Themes in World History with key dates, primary source excerpts, historiographical debates, and CBSE map/source-based points.",
      fileName: "class11-history-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Themes 1–4: Early Societies & Medieval Empires",
          lines: [
            "1. Writing and City Life (c. 3200 BCE onwards): Southern Mesopotamia (Sumer, Akkad, Babylon, Assyria). Cuneiform on clay tablets, Warka Head, Uruk & Mari, Epic of Gilgamesh.",
            "2. An Empire Across Three Continents (27 BCE – 6th c. CE): Augustus establishes Principate; Roman Mediterranean world; Silver denarius, amphorae, slavery, Late Antiquity & Constantine.",
            "3. Nomadic Empires (1206 – 14th c.): Temujin becomes Genghis Khan (1206); Yasa legal code, Yam courier network, Qubcur tax, Ulus territorial divisions, Pax Mongolica.",
            "4. The Three Orders (9th – 16th c.): Clergy, Nobility (Vassals/Fiefs), Peasantry (Free & Serfs) in France & England; 11th-c. agricultural revolution, Guilds & Cathedral towns.",
          ],
        },
        {
          heading: "Themes 5–7: Early Modern & Modern Transformations",
          lines: [
            "5. Changing Cultural Traditions (14th – 17th c.): Italian Renaissance (Florence, Venice), Civic Humanism (Petrarch, Machiavelli), Printing Press (1455), Copernicus/Galileo, Reformation (Luther 1517).",
            "6. Displacing Indigenous Peoples (18th – 20th c.): Settler colonialism in USA, Canada & Australia; Trail of Tears (1830s), Gold Rush (1849), Terra Nullius & Mabo Case (1992).",
            "7. Paths to Modernisation (19th – 20th c.): Japan Meiji Restoration (1868), Fukoku Kyohei, post-war miracle; China Qing decline, 1911 Revolution (Sun Yat-sen), 1949 PRC (Mao), 1978 Reforms (Deng).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 History — Ancient & Medieval World Themes Unit Exam",
      description:
        "Assessment covering Mesopotamia, the Roman Empire, Nomadic Empires (Mongols), and The Three Orders (Chapters 1 to 4).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Writing and City Life",
        "An Empire Across Three Continents",
        "Nomadic Empires",
        "The Three Orders",
      ],
    },
    {
      title: "Class 11 History — Renaissance, Settler Colonialism & Modernisation Exam",
      description:
        "Assessment covering Changing Cultural Traditions, Displacing Indigenous Peoples, and Paths to Modernisation (Chapters 5 to 7).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Changing Cultural Traditions",
        "Displacing Indigenous Peoples",
        "Paths to Modernisation",
      ],
    },
  ],
  chapters: [
    {
      title: "Writing and City Life",
      description:
        "Theme 1 — Urbanisation in southern Mesopotamia (Tigris-Euphrates), cuneiform writing, Uruk temples, Mari pastoral-urban trade, and the legacy of time-reckoning.",
      htmlContent: `
        <h2>1. Learning Objectives & Geographical Context</h2>
        <p>City life first emerged in <strong>Mesopotamia</strong> (from Greek <em>mesos</em> = middle, <em>potamos</em> = river), the fertile alluvial plain lying between the <strong>Tigris</strong> and <strong>Euphrates</strong> rivers in modern-day Iraq. After completing this chapter, you will understand how agricultural surplus, division of labour, and long-distance trade transformed southern Mesopotamia (<em>Sumer</em> and <em>Akkad</em>, later <em>Babylonia</em>) into the world's earliest urban civilisation around <span class="note-formula">3200 BCE</span>.</p>
        <ul>
          <li>Explain why urbanisation requires social organisation, transport efficiency, and craft specialisation.</li>
          <li>Trace the development of <strong>cuneiform script</strong> from temple accounting tokens to literature.</li>
          <li>Contrast southern temple cities such as <strong>Uruk</strong> and <strong>Ur</strong> with the northern trading metropolis of <strong>Mari</strong>.</li>
        </ul>

        <h2>2. Urbanism, Economy & Cuneiform Writing</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Pillars of Mesopotamian Urbanism</span>
          <ul>
            <li><strong>Resource Paradox:</strong> Southern Mesopotamia possessed exceptionally fertile river silt, date palms, and sheep wool, yet lacked timber, hard stone, and metals (copper, tin, gold). Consequently, cities depended heavily on <strong>river-borne trade</strong> along the Euphrates with Turkey, Syria, and Iran (<em>Magan</em> and <em>Meluhha</em>).</li>
            <li><strong>Division of Labour:</strong> Urban crafts (bronze metallurgy, seal carving, pottery) meant specialists no longer produced their own food and relied on centralised ration distribution (e.g., bevelled-rim bowls).</li>
            <li><strong>Cuneiform Script:</strong> Derived from Latin <em>cuneus</em> (wedge) and <em>forma</em> (shape). Scribes pressed a sharp reed stylus onto wet clay tablets, which were sun-dried into virtually indestructible archives. Over time, pictograms evolved into phonetic syllables representing first <strong>Sumerian</strong> and later <strong>Akkadian</strong> (from c. 2400 BCE).</li>
          </ul>
        </div>

        <h3>Temples, Kingship & The Trading City of Mari</h3>
        <p>Early settlements grew around shrines made of unbaked brick—initially dedicated to gods like <strong>Nanna</strong> (Moon God of Ur) and <strong>Inanna</strong> (Goddess of Love and War at Uruk). As temples organised irrigation, grain storage, and workshops, political leadership shifted toward war-chiefs (<em>lugals</em>) who built palaces and monumental walls, such as the mythical King <strong>Enmerkar</strong> and <strong>Gilgamesh</strong> of Uruk.</p>
        <p>Further upstream on the Euphrates lay <strong>Mari</strong> (flourished c. 2000–1750 BCE), a royal capital situated where nomadic pastoralists (Akkadians, Amorites, Assyrians, Armenians) exchanged livestock, cheese, and leather for grain and metal tools. Mari's palace (King <strong>Zimrilim</strong>) covered 2.4 hectares with 260 rooms and acted as a toll hub taxing river barges carrying wood, copper, wine, and tin.</p>

        <h2>3. Chronology & Key Archaeological Evidence</h2>
        <table>
          <thead>
            <tr>
              <th>Period / Site</th>
              <th>Key Development</th>
              <th>Historical Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>c. 5000 BCE</td>
              <td>Early settlements in Southern Mesopotamia (Eridu)</td>
              <td>Beginnings of mud-brick shrines and irrigated barley farming</td>
            </tr>
            <tr>
              <td>c. 3200 BCE</td>
              <td>First clay tablets at Uruk (Warka)</td>
              <td>Pictographic lists of oxen, fish, bread loaves—birth of writing</td>
            </tr>
            <tr>
              <td>c. 3000 BCE</td>
              <td>Warka Head &amp; Cylinder Seals</td>
              <td>Imported white marble sculpture &amp; stone seals authenticating property</td>
            </tr>
            <tr>
              <td>c. 2600 BCE</td>
              <td>Full cuneiform script; Royal Graves of Ur</td>
              <td>Literacy used for dictionaries, legal deeds, and royal proclamations</td>
            </tr>
            <tr>
              <td>c. 2000–1750 BCE</td>
              <td>Zenith of Mari &amp; Old Babylonian period (Hammurabi)</td>
              <td>Pastoral-agricultural symbiosis; mathematical &amp; astronomical tables</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions & Source Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why was literacy restricted in Mesopotamia?</span>
          <p><strong>Question:</strong> Explain why very few Mesopotamians could read and write despite the invention of cuneiform.</p>
          <p><strong>Model Answer:</strong> Cuneiform comprised hundreds of complex wedge-shaped signs, many carrying multiple syllabic or ideographic values depending on context. Mastering these required years of rigorous training in scribal schools (<em>edubba</em>). Hence, literacy remained concentrated among professional scribes, priests, and royal administrators—not even all kings (except scholars like <strong>Assurbanipal</strong>) could read tablets fluently.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Town Planning at Ur vs Mohenjodaro</span>
          <p><strong>Question:</strong> What do excavations at Ur reveal about Mesopotamian residential life and town planning?</p>
          <p><strong>Model Answer:</strong> Unlike the grid-iron streets of Mohenjodaro, Ur had narrow, winding lanes unsuitable for wheeled carts, forcing goods to be carried on donkeys. Houses lacked street-facing windows for privacy, received light from central courtyards, and drained household waste into clay sump-pots inside courtyards rather than street drains. Superstitions recorded on omen tablets (e.g., raised thresholds bringing wealth) further illuminate everyday beliefs.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Legacy of Mesopotamian Time &amp; Mathematics</span>
          <p>Mesopotamia's greatest enduring gift to science is its <strong>sexagesimal (base-60)</strong> counting system and calendrical divisions: <span class="note-formula">1 year = 12 months</span> (lunar), <span class="note-formula">1 day = 24 hours</span>, <span class="note-formula">1 hour = 60 minutes</span>, and <span class="note-formula">1 circle = 360&deg;</span>. Tablets from c. 1800 BCE also record multiplication tables, square roots, and compound interest calculations.</p>
        </div>

        <h2>5. Common Misconceptions & Quick Revision</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Points</span>
          <ul>
            <li><strong>Do not confuse</strong> Mesopotamian cylinder seals (rolled over wet clay to leave a continuous impression) with Harappan square stamp seals.</li>
            <li><strong>Pastoralists vs Settled Farmers:</strong> Nomads at Mari were not merely raiders; they provided vital seasonal harvest labour, manure, and wool in exchange for grain and tools, though tensions arose when herds trampled sown fields.</li>
            <li><strong>Epic of Gilgamesh:</strong> Written on 12 tablets, it reflects Mesopotamian pride in city walls (Uruk) and human mortality after Gilgamesh fails to retain the plant of immortality.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Writing and City Life — Primary Terms & Map Sheet",
          description: "Quick-revision sheet on Sumerian/Akkadian terms, Uruk, Ur, and Mari.",
          htmlContent: `
            <h2>Key Terms &amp; Sites</h2>
            <ul>
              <li><strong>Alashiya (Cyprus):</strong> Major source of copper imported into Mari.</li>
              <li><strong>Inanna &amp; Nanna:</strong> Principal deities of Uruk and Ur respectively.</li>
              <li><strong>Nuclear Family Norm:</strong> In Mesopotamian society, the father was the head of a nuclear family; bride's parents received gifts and inheritance passed to sons.</li>
              <li><strong>Assurbanipal's Library (Nineveh, 7th c. BCE):</strong> Over 30,000 clay tablets preserved systematically by the Assyrian king.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which two rivers framed the fertile alluvial plains of ancient Mesopotamia?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nile and Jordan" },
            { id: "b", text: "Tigris and Euphrates" },
            { id: "c", text: "Indus and Saraswati" },
            { id: "d", text: "Danube and Rhine" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Mesopotamia ('land between rivers') lies between the Tigris and Euphrates in modern-day Iraq.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did southern Mesopotamia rely heavily on long-distance trade despite having rich agricultural yields?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It lacked fertile soil for barley cultivation" },
            { id: "b", text: "It lacked mineral resources, metals, hard stone, and quality timber" },
            { id: "c", text: "Its rivers were unnavigable throughout the year" },
            { id: "d", text: "It had no domestic animals for wool or dairy" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "While fertile in silt, southern Mesopotamia lacked stone, wood, copper, and tin, prompting riverine trade with Syria, Turkey, and Iran.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about the Mesopotamian city of Ur and its urban layout:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Narrow winding streets prevented wheeled carts from reaching most houses" },
            { id: "b", text: "Houses lacked street-facing windows to protect family privacy" },
            { id: "c", text: "Every street had covered brick public drains like Mohenjodaro" },
            { id: "d", text: "Inward-sloping roofs channelled rainwater into courtyard sumps" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Ur lacked the grid streets and covered street drainage typical of Harappan cities like Mohenjodaro; drainage went into courtyard sumps.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Mesopotamian scribes wrote cuneiform characters on papyrus scrolls using carbon ink.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Papyrus was Egyptian; Mesopotamians impressed wedge-shaped signs onto wet clay tablets using a reed stylus.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "An Empire Across Three Continents",
      description:
        "Theme 2 — The Roman Empire across Europe, West Asia, and North Africa; Principate, economic infrastructure, slavery, gender & literacy, and Late Antiquity.",
      htmlContent: `
        <h2>1. Learning Objectives & Imperial Geography</h2>
        <p>Stretching from the Atlantic Ocean and Hadrian's Wall in Britain to the Euphrates River, and from the Rhine-Danube frontier down to the Sahara Desert, the <strong>Roman Empire</strong> united three continents around the Mediterranean Sea—its economic lifeline ("<em>Mare Nostrum</em>"). Unlike the contemporary <strong>Iranian (Parthian/Sassanian)</strong> empire, Rome governed extraordinary linguistic and cultural diversity under a single legal and administrative framework.</p>
        <ul>
          <li>Trace the transition from the Roman Republic to the <strong>Principate</strong> founded by <strong>Augustus</strong> in <span class="note-formula">27 BCE</span>.</li>
          <li>Examine the three main political pillars: <strong>Emperor</strong>, <strong>Senate</strong>, and <strong>Army</strong>.</li>
          <li>Analyse Roman economic expansion (olive oil, wine, <em>amphorae</em>, <em>solidus</em> currency), labour systems, and the transformations of <strong>Late Antiquity</strong>.</li>
        </ul>

        <h2>2. Political Structure: Principate, Crisis & Late Antiquity</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">The Three Players of the Early Empire (27 BCE – 3rd Century CE)</span>
          <ul>
            <li><strong>The Emperor (Princeps):</strong> Augustus carefully avoided the title of king, calling himself <em>Princeps</em> ("first citizen") while holding absolute command. Succession ideally passed to biological or adopted sons (e.g., Tiberius, Trajan, Hadrian).</li>
            <li><strong>The Senate:</strong> Composed of wealthy aristocratic families of Rome and Italy (later expanding to provincial elites), the Senate held immense social prestige and fear/hatred of tyrannical emperors, as chronicled by historian <strong>Tacitus</strong>.</li>
            <li><strong>The Army:</strong> Unlike Iran's conscripted forces, Rome maintained a paid, professional standing army of ~600,000 soldiers serving 25 years. Soldiers frequently mutinied when pay or conditions worsened, making military support decisive in imperial succession.</li>
          </ul>
        </div>

        <h3>Expansion, Provincial Administration & Third-Century Crisis</h3>
        <p>The first two centuries CE marked the <em>Pax Romana</em>—peak urban prosperity where cities like <strong>Carthage</strong>, <strong>Alexandria</strong>, and <strong>Antioch</strong> collected taxes on behalf of the central state. Emperor <strong>Gallienus</strong> (253–268 CE) later excluded senators from military commands to curb usurpations, empowering equestrian provincial governors. During the turbulent <strong>third century CE</strong>, Sassanian Persian invasions (e.g., Shapur I capturing Emperor Valerian in 260 CE), Germanic raids across the Rhine-Danube, and 25 emperors in 47 years strained imperial finances.</p>

        <h2>3. Society, Economy & Currency Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Early Empire (1st–3rd c. CE)</th>
              <th>Late Antiquity (4th–7th c. CE)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monetary Standard</td>
              <td><strong>Silver Denarius</strong> (4.5 g pure silver); collapsed as Spanish silver mines exhausted</td>
              <td><strong>Gold Solidus</strong> (4.5 g pure gold) introduced by <strong>Constantine</strong>; circulated widely</td>
            </tr>
            <tr>
              <td>Administration &amp; Capital</td>
              <td>Single capital at Rome; Senatorial-equestrian divide</td>
              <td><strong>Diocletian</strong> fortified frontiers &amp; separated civil/military commands; Constantine built <strong>Constantinople</strong></td>
            </tr>
            <tr>
              <td>Religion</td>
              <td>Polytheistic cults + Imperial cult; sporadic persecution of Christians</td>
              <td>Constantine made Christianity legal (313 CE); Theodosius I made it state religion (391 CE)</td>
            </tr>
            <tr>
              <td>Trade &amp; Commodities</td>
              <td>Spanish olive oil (Dressel 20 amphorae at Monte Testaccio), Italian/Campanian wine, Egyptian wheat</td>
              <td>North African olive oil &amp; Eastern Mediterranean trade prospered until 7th-c. Arab conquests</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions & Primary Evidence</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Was Roman society genuinely "slavery-based" throughout?</span>
          <p><strong>Question:</strong> Critically evaluate the role of slavery and alternative labour systems in the Roman Empire.</p>
          <p><strong>Model Answer:</strong> While slaves formed a crucial labour force in Republican Italy and early imperial mines or estates (e.g., Columella recommended strict supervision in squads), once warfare slowed after Augustus, slave supply shrank. Landowners shifted to <strong>slave-breeding</strong>, hiring <strong>wage labourers</strong> (often cheaper than maintaining slaves year-round), <strong>debt-bondage</strong>, and <strong>free tenants (<em>coloni</em>)</strong>. Even Augustine noted in the 5th century that parents sometimes sold children into 25-year labour contracts.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Status of Women & Literacy in Rome</span>
          <p><strong>Question:</strong> What evidence highlights the relatively strong legal position of Roman women compared to many ancient societies?</p>
          <p><strong>Model Answer:</strong> In Roman law, a married woman did not transfer her natal property to her husband; her dowry returned upon divorce, and she remained a primary heir to her father's estate. Consequently, Roman women could own, inherit, and manage property independently (Augustine's mother Monica managed household finances, and women in Pompeii owned shops/workshops). Divorce was relatively straightforward for either spouse, though marriages remained arranged and husbands held patriarchal authority.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Archaeological Insight — Monte Testaccio &amp; Oxyrhynchus</span>
          <p><strong>Monte Testaccio</strong> in Rome is an artificial hill composed of over <strong>50 million broken Spanish olive oil amphorae</strong> (<em>Dressel 20</em>), proving state-subsidised Mediterranean trade at industrial scale. Meanwhile, dry Egyptian sands preserved thousands of Greek/Latin <strong>papyri at Oxyrhynchus</strong>, recording contracts, literacy rates among soldiers and Pompeii graffiti, and tax receipts.</p>
        </div>

        <h2>5. Common Misconceptions & Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; Key Distinctions</span>
          <ul>
            <li><strong>Roman vs Iranian Empires:</strong> Rome was culturally diverse (Latin in West, Greek in East) with a professional volunteer army; Sassanian Iran had a largely Persian-speaking core and conscripted forces.</li>
            <li><strong>Equites (Knights):</strong> Originally cavalrymen, they became wealthy merchants, bankers, and landowners who surpassed senators in administrative influence under Gallienus and Diocletian.</li>
            <li><strong>Humiliores vs Honestiores:</strong> By the late empire, Roman law explicitly distinguished respectable elites (<em>honestiores</em>) from lower classes (<em>humiliores</em>), subjecting the latter to harsher judicial punishments.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Roman Empire — Key Emperors, Terms & Trade Map",
          description: "Quick revision sheet on Augustus, Diocletian, Constantine, and Roman terminology.",
          htmlContent: `
            <h2>Important Emperors &amp; Terms</h2>
            <ul>
              <li><strong>Augustus (27 BCE – 14 CE):</strong> First emperor (Octavian); established Principate.</li>
              <li><strong>Trajan (98–117 CE):</strong> Expanded empire to maximum extent (briefly conquered Mesopotamia).</li>
              <li><strong>Diocletian (284–305 CE):</strong> Cut back overextended frontiers, reorganised provinces, separated civil &amp; military authority.</li>
              <li><strong>Constantine (306–337 CE):</strong> Issued gold <em>solidus</em>, founded Constantinople, patronised Christianity.</li>
              <li><strong>Transhumance:</strong> Seasonal migration of herdsmen (e.g., Numidia) between summer mountains and winter plains.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Who established the 'Principate' in 27 BCE, ruling as 'first citizen' while holding supreme military command?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Julius Caesar" },
            { id: "b", text: "Augustus (Octavian)" },
            { id: "c", text: "Constantine" },
            { id: "d", text: "Diocletian" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Augustus (formerly Octavian) founded the Principate in 27 BCE, ending the Roman Republic while preserving senatorial titles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which gold coin weighing 4.5 grams was introduced by Constantine and outlasted the Western Roman Empire?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Denarius" },
            { id: "b", text: "Drachma" },
            { id: "c", text: "Solidus" },
            { id: "d", text: "Sestertius" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Constantine minted the 4.5 g gold solidus after silver mining in Spain declined, stabilising Late Antique trade.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct statements regarding Late Antiquity and Roman society:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Roman women retained legal ownership of their natal property after marriage" },
            { id: "b", text: "Diocletian separated civil and military functions across reorganised provinces" },
            { id: "c", text: "Monte Testaccio is an artificial mound of discarded Egyptian papyrus scrolls" },
            { id: "d", text: "Water-powered mills and hydraulic mining in Spain showcased Roman technical sophistication" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Monte Testaccio is made of over 50 million broken Spanish olive oil amphorae, not papyrus scrolls.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Unlike the Iranian Empire, the Roman Empire relied on a professional, paid standing army rather than mass conscription.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Roman soldiers served long-term paid contracts (usually 25 years), whereas Sassanian Iran relied heavily on conscription.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Nomadic Empires",
      description:
        "Theme 3 — Genghis Khan and the rise of the Mongol Empire across Eurasia; decimal military organisation, Yam courier network, Yasa code, and Pax Mongolica.",
      htmlContent: `
        <h2>1. Learning Objectives & Steppe Ecology</h2>
        <p>In the early thirteenth century, pastoral nomads from the Central Asian steppes forged the largest contiguous land empire in human history under <strong>Genghis Khan</strong> (born <strong>Temujin</strong>, c. 1162–1227). Though chroniclers of sedentary civilisations—China, Iran, and Russia—often portrayed the Mongols solely as ruthless destroyers, modern historiography (such as Igor de Rachewiltz and Thomas Allsen) reveals sophisticated statecraft, religious tolerance, and transcontinental commerce.</p>
        <ul>
          <li>Understand how nomadic pastoralism shaped Mongol mobility, horse-archery, and alliances.</li>
          <li>Trace Temujin's rise at the <span class="note-formula">1206 Quriltai</span> to supreme ruler (<em>Oceanic Khan</em>).</li>
          <li>Evaluate Mongol institutions: the <strong>tuman</strong> military decimal system, <strong>Yam</strong> postal relay, <strong>Qubcur</strong> tax, and the <strong>Yasa</strong> legal code.</li>
        </ul>

        <h2>2. Military Transformation & Imperial Governance</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Genghis Khan Rebuilt Steppe Society &amp; Army</span>
          <ul>
            <li><strong>Breaking Tribal Loyalties:</strong> Temujin erased older clan divisions (Tatars, Kereyits, Naimans) and reorganised soldiers into decimal units of <span class="note-formula">10, 100, 1,000, and 10,000 (tuman)</span> mixed across tribes, placing loyal companions (<em>naukars</em>) and adopted blood-brothers (<em>anda</em>) in command.</li>
            <li><strong>Siege Engineering &amp; Mobility:</strong> Light cavalry armed with composite bows, horse-relay mobility, and winter campaigns across frozen rivers were paired with Chinese and Muslim siege engineers (catapults, naphtha bombs) to breach fortified cities like Zhongdu (Beijing), Bukhara, and Samarkand.</li>
            <li><strong>The Yam Courier System:</strong> Relay posts spaced roughly 25–30 miles apart supplied fresh mounts and provisions, funded by the <strong>qubcur</strong> tax (one-tenth of herds). Safe-conduct passes (<em>paiza / gerege</em>) allowed envoys and merchants to traverse Eurasia rapidly.</li>
          </ul>
        </div>

        <h3>Divisions of the Empire (Ulus) &amp; Sedentary Accommodation</h3>
        <p>Before his death in 1227, Genghis Khan partitioned territories (<em>ulus</em>) among his four sons: <strong>Jochi</strong> (Russian steppes / Golden Horde), <strong>Chaghatai</strong> (Transoxiana / Central Asia), <strong>Ogodei</strong> (Great Khan at Karakorum), and <strong>Tolui</strong> (Mongol homeland). Later, Tolui's sons <strong>Mongke</strong>, <strong>Qubilai Khan</strong> (founder of China's <strong>Yuan Dynasty</strong>), and <strong>Hulegu</strong> (founder of the <strong>Il-Khanate</strong> in Iran) pivoted from plunder to settled agrarian governance—exemplified by <strong>Ghazan Khan</strong>'s conversion to Islam and warnings against oppressing peasants.</p>

        <h2>3. Historiography &amp; Key Mongol Terms</h2>
        <table>
          <thead>
            <tr>
              <th>Term / Source</th>
              <th>Meaning &amp; Historical Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><em>Secret History of the Mongols</em></td>
              <td>Earliest Mongolian literary chronicle (~1240); key insider narrative of Temujin's youth and rise</td>
            </tr>
            <tr>
              <td><em>Quriltai</em></td>
              <td>Assembly of Mongol chieftains that elected Great Khans and decided major military campaigns</td>
            </tr>
            <tr>
              <td><em>Yasa / Yasaq</em></td>
              <td>Code of decrees attributed to Genghis Khan; initially military/hunting regulations, later invoked to assert Mongol identity</td>
            </tr>
            <tr>
              <td><em>Qubcur</em> &amp; <em>Baj</em></td>
              <td>Livestock/communication tax for the Yam (<em>qubcur</em>) and commercial transit tax paid by merchants (<em>baj</em>)</td>
            </tr>
            <tr>
              <td><em>Paiza / Gerege</em></td>
              <td>Inscribed metal tablet guaranteeing safe passage and supplies along imperial courier routes</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Source Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Balancing Destructive Conquests and Pax Mongolica</span>
          <p><strong>Question:</strong> Why do historians view Genghis Khan's legacy as paradoxical for Eurasia?</p>
          <p><strong>Model Answer:</strong> During initial conquests (1219–1221 in Transoxiana and Khurasan), Mongol armies razed cities like Nishapur and Balkh, collapsed fragile <em>qanat</em> underground irrigation canals in arid Iran, and killed hundreds of thousands. Yet once rule stabilised, the <strong>Pax Mongolica</strong> unified the Silk Route from China to the Mediterranean, lowered trade barriers, patronised astronomers, physicians, and multi-faith debates (Buddhists, Christians, Muslims, Daoists), and facilitated Marco Polo's journeys.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Evolution of the Yasa</span>
          <p><strong>Question:</strong> How did the meaning of the <em>Yasa</em> change from Genghis Khan's lifetime to the era of his grandsons?</p>
          <p><strong>Model Answer:</strong> Originally called <em>yasaq</em> ("law, decree, or order"), it comprised pragmatic rules on hunting, army discipline, and courier duties rather than a written universal constitution. By the mid-13th century, as Mongols settled in China and Iran, Mongol rulers elevated the "Yasa of Genghis Khan" into a sacred legal heritage to preserve Mongol distinctiveness while ruling sedentary subjects.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Source Critique — Persian Chronicler Juwaini</span>
          <p>Persian historian <strong>Ala-ud-din Ata Malik Juwaini</strong> wrote under Mongol patronage in the Il-Khanate. While lamenting the devastation of Nishapur and Bukhara, he praised Mongol discipline and administrative order—illustrating how sedentary bureaucrats adapted to Mongol overlordship.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; Quick Recall</span>
          <ul>
            <li><strong>Nomads were NOT self-sufficient:</strong> Steppe pastoralists depended on China and sedentary neighbours for grain, iron weapons, and textiles—trade blockades often triggered nomadic raids.</li>
            <li><strong>Tamarisk vs Tuman:</strong> A <em>tuman</em> was the largest decimal unit (10,000 cavalrymen), while <em>tama</em> referred to frontier garrison contingents stationed in conquered lands.</li>
            <li><strong>Religious Toleration:</strong> Mongols exempted clergy of all faiths from certain taxes, seeking prayers and spiritual favour from every tradition.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Nomadic Empires — Mongol Ulus & Timeline",
          description: "Chronology of Genghis Khan, Ogedei, Qubilai, and Ghazan Khan.",
          htmlContent: `
            <h2>Essential Timeline</h2>
            <ul>
              <li><strong>1167 (c.):</strong> Birth of Temujin into the Borjigin clan.</li>
              <li><strong>1206:</strong> Quriltai proclaims Temujin as Genghis Khan; creation of decimal army &amp; Yam.</li>
              <li><strong>1219–1221:</strong> Campaigns against Khwarazmshah (Bukhara, Samarkand, Nishapur).</li>
              <li><strong>1258:</strong> Hulegu sacks Baghdad, ending the Abbasid Caliphate.</li>
              <li><strong>1271–1294:</strong> Qubilai Khan rules China as Yuan Emperor; visited by Marco Polo.</li>
              <li><strong>1295–1304:</strong> Ghazan Khan reforms Il-Khanate taxation and embraces Islam.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What was the 'Yam' in the Mongol Empire?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A heavy siege catapult used against Chinese walls" },
            { id: "b", text: "A rapid courier and horse-relay communication network" },
            { id: "c", text: "An assembly of Mongol tribal elders" },
            { id: "d", text: "A silver coin minted in Karakorum" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Yam was a vast courier postal network with fresh horses and rest stations funded by the qubcur tax.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which grandson of Genghis Khan founded the Yuan Dynasty in China?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Batu Khan" },
            { id: "b", text: "Hulegu Khan" },
            { id: "c", text: "Qubilai Khan" },
            { id: "d", text: "Chaghatai" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Qubilai Khan (grandson via Tolui) completed the conquest of Song China and established the Yuan Dynasty.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements about Mongol military and administrative reforms:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Soldiers were organised into decimal units of 10, 100, 1,000, and 10,000 (tuman)" },
            { id: "b", text: "Older tribal identities were preserved untouched inside each tuman" },
            { id: "c", text: "Paiza (gerege) tablets served as safe-conduct passes for envoys and traders" },
            { id: "d", text: "Ghazan Khan warned Mongol elites against pillaging sedentary peasants" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Genghis Khan deliberately broke up old tribal groupings and mixed warriors across decimal units to ensure loyalty to him alone.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under Genghis Khan, the Mongol Empire enforced strict conversion to Shamanism across all conquered territories.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The Mongols practised broad religious tolerance, recruiting Buddhist, Christian, Muslim, and Daoist administrators and clergy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Three Orders",
      description:
        "Theme 4 — Medieval European feudalism in France and England; Clergy, Nobility, and Peasantry; manorial economy, 11th-century agricultural boom, towns, and 14th-century crisis.",
      htmlContent: `
        <h2>1. Learning Objectives & Concept of Feudalism</h2>
        <p>Between the ninth and sixteenth centuries, Western Europe (especially France, England, and Germany) evolved a socio-economic system historians call <strong>feudalism</strong> (from German <em>feud</em> = a piece of land). Medieval writers imagined Christian society divided into three interdependent orders: those who prayed (<strong>Clergy</strong>), those who fought (<strong>Nobility</strong>), and those who laboured (<strong>Peasantry</strong>). Later, the revival of towns and trade introduced a dynamic "<strong>Fourth Order</strong>" of merchants and artisans.</p>
        <ul>
          <li>Analyse mutual obligations of lordship, <strong>vassalage</strong>, and <strong>fiefs</strong>.</li>
          <li>Explain manorial life, <em>tithe</em>, <em>taille</em>, and the difference between free peasants and <strong>serfs</strong>.</li>
          <li>Trace how eleventh-century agricultural innovations sparked urbanisation, cathedral building, and eventually the 14th-century crisis and "New Monarchies".</li>
        </ul>

        <h2>2. The Three Orders &amp; Manorial Economy</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Structure of Medieval European Society</span>
          <ul>
            <li><strong>First Order — The Clergy:</strong> Led by the Pope in Rome, bishops, and monastic communities (Benedictines, later friars like St. Francis). The Church owned vast tax-free estates, collected one-tenth of peasants' produce as the <strong>tithe</strong>, and preserved Latin scholarship in monasteries (e.g., Cluny).</li>
            <li><strong>Second Order — The Nobility:</strong> Aristocrats held land directly from the king through a ceremony of <strong>vassalage</strong> (homage and oaths on the Bible), receiving a <em>fief</em> (estate). Nobles maintained castles, dispensed justice, minted coins, and raised mounted warriors called <strong>knights</strong>.</li>
            <li><strong>Third Order — The Peasantry:</strong> Divided into <strong>free peasants</strong> (tenants paying fixed rent and military service) and <strong>serfs</strong> (bound to the lord's <em>manor</em>, forced to work unpaid days on the lord's demesne, needing the lord's permission to marry or use the manor's grain mill and oven).</li>
          </ul>
        </div>

        <h3>Technological Breakthroughs (11th Century) &amp; Rise of the Fourth Order</h3>
        <p>From the 1000s, Europe's climate warmed, expanding arable land. Heavy <strong>iron-tipped ploughs</strong> tilled dense northern clay soils; the <strong>shoulder-harness</strong> allowed horses to pull ploughs faster than oxen; <strong>three-field crop rotation</strong> (autumn wheat/rye, spring oats/peas, fallow) boosted yields by a third; and watermills and windmills mechanised milling and fulling. Surplus food doubled Europe's population (~42 million in 1000 to ~73 million in 1300), reviving towns, merchant <strong>guilds</strong>, and soaring Gothic <strong>cathedrals</strong> (Chartres, Salisbury) financed by urban donations.</p>

        <h2>3. Crisis of the 14th Century &amp; Transition to Nation-States</h2>
        <table>
          <thead>
            <tr>
              <th>Phase</th>
              <th>Key Factors &amp; Events</th>
              <th>Historical Consequence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Early 14th-c. Ecological &amp; Monetary Crisis</td>
              <td>Little Ice Age cooling, soil exhaustion, severe famines (1315–17), shortage of silver</td>
              <td>Reduced harvests, inflation, and social unrest across countryside</td>
            </tr>
            <tr>
              <td>Black Death (1347–1350)</td>
              <td>Bubonic plague brought via Mediterranean trade ships killed ~20–40% of Europe's population</td>
              <td>Acute labour scarcity raised wages; serfdom declined in Western Europe; peasant revolts (Jacquerie 1358, England 1381)</td>
            </tr>
            <tr>
              <td>15th–16th c. New Monarchies</td>
              <td>Louis XI (France), Henry VII (England), Ferdinand &amp; Isabella (Spain)</td>
              <td>Permanent standing armies, gunpowder artillery, direct taxation weakened feudal lords and birthed centralised states</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Historiography</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why did "Town air make free" in medieval Europe?</span>
          <p><strong>Question:</strong> Explain the medieval proverb "Town air makes free" in the context of the Fourth Order.</p>
          <p><strong>Model Answer:</strong> As trade revived after the 11th century, towns formed around castles, fairs, and cathedrals, offering paid craft work and cash wages instead of feudal labour dues. If a runaway serf lived undetected in a chartered town for <strong>one year and a day</strong>, he legally became a free citizen, weakening manorial bondage.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Marc Bloch on European Feudalism</span>
          <p><strong>Question:</strong> Briefly outline French historian Marc Bloch's contribution to the study of feudalism.</p>
          <p><strong>Model Answer:</strong> A pioneer of the <em>Annales</em> school, <strong>Marc Bloch</strong> (<em>Feudal Society</em>) moved history beyond kings and battles to examine geography, climate, peasant customs, and mentalities. He showed how medieval society was knit together by personal bonds of protection and service from the king down to the village manor.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Abbess Hildegard &amp; Monastic Life</span>
          <p>Monasteries were open to women (nunneries), though women could not become priests. Notable figures like <strong>Abbess Hildegard of Bingen</strong> composed liturgical music and wrote medical treatises, while wandering <strong>friars</strong> (Franciscans/Dominicans) from the 13th century lived among ordinary townspeople rather than in secluded abbeys.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; Key Tax Terms</span>
          <ul>
            <li><strong>Tithe vs Taille:</strong> <em>Tithe</em> was the 10% religious tax paid to the Church; <em>Taille</em> was a direct royal/seigneurial tax imposed on peasants (clergy and nobles were exempt!).</li>
            <li><strong>Minstrels:</strong> Travelling bards (<em>jongleurs</em>) spread chivalric legends of brave knights across manors where few people could read.</li>
            <li><strong>Monks vs Friars:</strong> Monks stayed permanently in cloistered abbeys; friars moved from town to town preaching and living on alms.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "The Three Orders — Feudal Glossary & Dates",
          description: "Quick glossary covering Vassalage, Fief, Manor, Tithe, Taille, Guilds, and Black Death.",
          htmlContent: `
            <h2>Essential Feudal Terms</h2>
            <ul>
              <li><strong>Gaul &rarr; France:</strong> Named after the Germanic <em>Franks</em> under Clovis and Charlemagne (crowned Holy Roman Emperor, 800 CE).</li>
              <li><strong>Manor:</strong> Self-sufficient rural estate owned by a lord, including castle, church, village huts, arable fields, and common woods.</li>
              <li><strong>Three-Field System:</strong> Left only 1/3 fallow per year instead of 1/2, raising food output and nutrition.</li>
              <li><strong>1066 CE:</strong> Norman Conquest of England by Duke William of Normandy (<em>Domesday Book</em> land survey).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which tax was collected by the medieval Catholic Church as one-tenth of a peasant's annual agricultural produce?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Taille" },
            { id: "b", text: "Tithe" },
            { id: "c", text: "Qubcur" },
            { id: "d", text: "Fief" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Church was entitled to a tenth share of peasants' produce, known as the tithe; taille was a direct state tax on peasants.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which eleventh-century technological changes boosted European agricultural productivity?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Heavy iron-tipped mouldboard ploughs" },
            { id: "b", text: "Horse shoulder-harness replacing throat straps" },
            { id: "c", text: "Three-field crop rotation system" },
            { id: "d", text: "Steam-powered tractors" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Iron ploughs, horse collars, three-field rotation, and water/wind mills drove the 11th-century agricultural revolution; steam tractors appeared centuries later.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did serfdom decline rapidly in Western Europe after the mid-fourteenth century?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Black Death created an acute labour shortage, strengthening peasants' bargaining power for cash wages" },
            { id: "b", text: "The Pope abolished all land ownership in 1350" },
            { id: "c", text: "All European peasants migrated to North America" },
            { id: "d", text: "Nobles voluntarily distributed their manors to serfs out of charity" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "High mortality from the Black Death (1347–50) made labour scarce; lords had to pay money wages or face peasant flight and revolts.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In medieval Europe, travelling preachers who moved from town to town living on alms were called friars.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Unlike cloistered monks, friars (such as Franciscans and Dominicans) travelled among urban communities.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Changing Cultural Traditions",
      description:
        "Theme 5 — The Italian Renaissance (humanism, art, architecture, print), Scientific Revolution (Copernicus to Newton), and Protestant Reformation & Catholic Counter-Reformation.",
      htmlContent: `
        <h2>1. Learning Objectives & Meaning of the Renaissance</h2>
        <p>Between the fourteenth and seventeenth centuries, European intellectual and artistic life underwent a profound renewal known as the <strong>Renaissance</strong> ("rebirth"), first articulated by Swiss historian <strong>Jacob Burckhardt</strong> (1860). Enabled by thriving Italian city-states—<strong>Florence</strong>, <strong>Venice</strong>, <strong>Genoa</strong>, and <strong>Rome</strong>—thinkers rediscovered classical Greek and Roman texts preserved by Arab scholars like <strong>Ibn Sina (Avicenna)</strong> and <strong>Ibn Rushd (Averroes)</strong>, shifting focus from purely otherworldly theology to human agency and civic virtue.</p>
        <ul>
          <li>Define <strong>Humanism</strong> and trace its roots from <strong>Petrarch</strong> to <strong>Machiavelli</strong>.</li>
          <li>Examine breakthroughs in realist art, anatomy, architecture, and <strong>Gutenberg's printing press</strong> (<span class="note-formula">1455</span>).</li>
          <li>Evaluate the <strong>Protestant Reformation</strong> (1517) and the <strong>Copernican Scientific Revolution</strong>.</li>
        </ul>

        <h2>2. Humanism, Art, Women &amp; Print Culture</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Elements of Renaissance Humanism</span>
          <ul>
            <li><strong>Studia Humanitatis:</strong> Coined from Cicero's <em>humanitas</em>, humanist education at Bologna and Padua prioritised grammar, rhetoric, poetry, history, and moral philosophy over scholastic theology. <strong>Francesco Petrarch</strong> urged direct engagement with classical Latin authors.</li>
            <li><strong>Arab-European Knowledge Bridge:</strong> European universities translated Greek science (Aristotle, Ptolemy, Galen) from Arabic manuscripts preserved in Spain (Toledo) and Sicily.</li>
            <li><strong>Realism in Art &amp; Architecture:</strong> Artists studied human anatomy directly (<strong>Andreas Vesalius</strong> dissected cadavers; <strong>Leonardo da Vinci</strong> sketched muscles) and used mathematical <strong>linear perspective</strong> and oil paint. Masterworks included <strong>Michelangelo</strong>'s <em>Piet&agrave;</em> and Sistine Chapel ceiling, and <strong>Filippo Brunelleschi</strong>'s dome of Florence Cathedral.</li>
            <li><strong>Printing Revolution:</strong> Around <strong>1455</strong>, Johannes Gutenberg's movable metal type in Mainz printed 150 Bibles rapidly—making humanist and vernacular books affordable and accelerating debate across Europe.</li>
          </ul>
        </div>

        <h3>Debates on Women &amp; Political Realism</h3>
        <p>While aristocratic daughters received humanist education in merchant households, public life remained male-dominated. Pioneering women like <strong>Cassandra Fedele</strong> (Venice) argued that women were equally capable of scholarship, and <strong>Isabella d'Este</strong> ruled Mantua astutely. In political thought, <strong>Niccol&ograve; Machiavelli</strong>'s <em>The Prince</em> (1513) analysed politics pragmatically—separating statecraft from Christian morality.</p>

        <h2>3. Reformation &amp; Scientific Revolution Overview</h2>
        <table>
          <thead>
            <tr>
              <th>Movement / Thinker</th>
              <th>Landmark Date / Work</th>
              <th>Core Break with Medieval Orthodoxy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Martin Luther</strong> (Germany)</td>
              <td>1517 — <em>Ninety-Five Theses</em></td>
              <td>Condemned sale of <em>Indulgences</em>; championed <em>faith alone</em> and vernacular Bible</td>
            </tr>
            <tr>
              <td><strong>Zwingli &amp; John Calvin</strong></td>
              <td>1520s–1530s (Switzerland)</td>
              <td>Radical Protestant reforms; Calvinism stressed predestination and disciplined civic life</td>
            </tr>
            <tr>
              <td><strong>Catholic Counter-Reformation</strong></td>
              <td>1540 / 1545 (Ignatius Loyola &amp; Council of Trent)</td>
              <td>Founded Jesuits to serve the poor and reform clerical discipline without abandoning papal authority</td>
            </tr>
            <tr>
              <td><strong>Nicolaus Copernicus</strong></td>
              <td>1543 — <em>De Revolutionibus</em></td>
              <td>Proposed <strong>heliocentric</strong> model (Sun at centre), challenging Ptolemaic geocentric cosmos</td>
            </tr>
            <tr>
              <td><strong>Kepler, Galileo &amp; Newton</strong></td>
              <td>1609–1687 (<em>Principia</em>)</td>
              <td>Elliptical orbits, telescope observations, and universal gravitation proved mathematical laws of nature</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Historiographical Debate</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Was there really a "Renaissance" in the 14th century?</span>
          <p><strong>Question:</strong> Why did historian Peter Burke question Jacob Burckhardt's sharp contrast between the "Dark Ages" and the "Renaissance"?</p>
          <p><strong>Model Answer:</strong> Burckhardt portrayed the Renaissance as a sudden burst of individualism breaking out of medieval "darkness". Later scholars like <strong>Peter Burke</strong> pointed out that medieval monasteries already preserved classical learning, twelfth-century towns experienced earlier cultural revivals, and religious devotion remained intense even among Renaissance humanists. Moreover, ordinary peasants and many women were largely excluded from elite humanist culture—leading <strong>Joan Kelly</strong> to ask, "Did women have a Renaissance?"</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why did Gutenberg's Press fuel the Reformation?</span>
          <p><strong>Question:</strong> Explain the connection between print technology and the spread of Martin Luther's ideas.</p>
          <p><strong>Model Answer:</strong> Before printing, Church authorities could easily suppress handwritten heresies. After Gutenberg, Luther's German New Testament and anti-indulgence pamphlets were printed in hundreds of thousands of copies within weeks, accompanied by woodcut illustrations for semi-literate audiences. Literacy and vernacular languages (Italian, German, English, French) empowered ordinary citizens to interpret scripture independently.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Key Distinction — Humanism vs Secularism</span>
          <p>Renaissance humanists like <strong>Thomas More</strong> (<em>Utopia</em>) and <strong>Erasmus</strong> (<em>In Praise of Folly</em>) were NOT atheists; they remained devout Christians who wanted to purify religion from clerical corruption and enrich civic ethics using classical wisdom.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; Quick Recall</span>
          <ul>
            <li><strong>Thomas Aquinas vs Humanists:</strong> Scholastic philosophers tried to reconcile Aristotle strictly with Church dogma; humanists valued human dignity and earthly civic life in its own right.</li>
            <li><strong>Andreas Vesalius (1543):</strong> Published <em>On the Structure of the Human Body</em>, correcting ancient errors of Galen through direct anatomical dissection.</li>
            <li><strong>Council of Trent &amp; Index:</strong> While Jesuits promoted global education and discipline, the Church also banned heretical books (including Galileo's writings) and upheld papal supremacy.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Renaissance & Reformation — Thinkers & Works Matrix",
          description: "High-yield list of authors, artists, scientists, and their landmark works.",
          htmlContent: `
            <h2>Who Wrote / Created What?</h2>
            <ul>
              <li><strong>Dante Alighieri:</strong> <em>Divine Comedy</em> (vernacular Italian poetry).</li>
              <li><strong>Leon Battista Alberti:</strong> Defined "Renaissance Man" as one who excels in multiple arts and sciences.</li>
              <li><strong>Thomas More:</strong> <em>Utopia</em> (1516, critique of greed and inequality).</li>
              <li><strong>William Harvey:</strong> Demonstrated blood circulation (1628).</li>
              <li><strong>Ignatius Loyola:</strong> Founded the Society of Jesus (Jesuits) in 1540.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Who published the 'Ninety-Five Theses' in 1517, sparking the Protestant Reformation in Germany?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ignatius Loyola" },
            { id: "b", text: "Martin Luther" },
            { id: "c", text: "Desiderius Erasmus" },
            { id: "d", text: "Niccol&ograve; Machiavelli" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Martin Luther nailed/circulated the Ninety-Five Theses in Wittenberg in 1517 against the sale of papal indulgences.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Italian scholar and diplomat authored 'The Prince' (1513), separating pragmatic statecraft from traditional religious morality?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Francesco Petrarch" },
            { id: "b", text: "Niccol&ograve; Machiavelli" },
            { id: "c", text: "Galileo Galilei" },
            { id: "d", text: "Filippo Brunelleschi" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Machiavelli argued in 'The Prince' that rulers must reckon realistically with human self-interest to preserve political stability.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Renaissance art, science, and knowledge transmission:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Arab scholars like Ibn Sina and Ibn Rushd preserved and commented on Greek science later translated into Latin" },
            { id: "b", text: "Andreas Vesalius used direct human dissection to pioneer modern anatomy" },
            { id: "c", text: "Johannes Gutenberg invented the telescope in 1455" },
            { id: "d", text: "Copernicus delayed publishing his heliocentric theory until 1543 out of fear of clerical backlash" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Gutenberg invented movable metal-type printing around 1455; Galileo later perfected astronomical use of the telescope in 1609.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Cassandra Fedele was a prominent Venetian humanist woman who argued for women's intellectual equality.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Cassandra Fedele corresponded with scholars across Italy and publicly defended women's access to higher learning.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Displacing Indigenous Peoples",
      description:
        "Theme 6 — European settler colonialism in North America and Australia; native displacement, Trail of Tears, Gold Rush, Terra Nullius, Stolen Generations, and 20th-century constitutional recognition.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Settler Colonialism</h2>
        <p>Unlike European commercial colonies in Asia, the Americas and Australia experienced <strong>settler colonialism</strong>, in which Europeans permanently migrated to settle land by displacing indigenous populations. From the eighteenth to the twentieth centuries, new nations such as the <strong>United States</strong>, <strong>Canada</strong>, and <strong>Australia</strong> were built over ancestral homelands, erasing indigenous sovereignty under legal fictions and frontier violence until twentieth-century human-rights movements forced official reckonings.</p>
        <ul>
          <li>Distinguish indigenous perspectives on land, reciprocity, and literacy from European concepts of private property.</li>
          <li>Trace forced dispossession in the USA (<strong>Cherokee Trail of Tears</strong>, <strong>Gold Rush</strong>, reservations) and Australia (<strong>Terra Nullius</strong>, <strong>Stolen Generations</strong>).</li>
          <li>Evaluate the "<strong>Winds of Change</strong>" (1960s–1990s), including the <em>Mabo Judgement</em> (1992) and Canada's Constitution Act (1982).</li>
        </ul>

        <h2>2. North America: Trade, Treaties &amp; Forced Removal</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Clashing Worldviews &amp; Mechanisms of Dispossession</span>
          <ul>
            <li><strong>Reciprocity vs Commodity:</strong> Native Americans viewed land as shared sustenance—exchanging gifts rather than buying real estate. When Europeans offered blankets, iron pots, or alcohol for "land sales," natives often understood these as shared use-rights, not permanent alienation.</li>
            <li><strong>The Cherokee Paradox &amp; Trail of Tears:</strong> Among the "Five Civilised Tribes," the <strong>Cherokee</strong> adopted settled farming, a constitutional government, and a written syllabary (invented by <strong>Sequoyah</strong>). Yet when gold was discovered in Georgia, President <strong>Andrew Jackson</strong> ignored Chief Justice John Marshall's Supreme Court ruling protecting Cherokee sovereignty, forcibly marching 15,000 Cherokees westward (<span class="note-formula">1838–39</span>)—where over a quarter perished on the <strong>Trail of Tears</strong>.</li>
            <li><strong>Westward Expansion &amp; Reservations:</strong> The <strong>Louisiana Purchase</strong> (1803), the <strong>California Gold Rush</strong> (1849), transcontinental railways, and extermination of buffalo herds confined surviving tribes to marginal <strong>reservations</strong>, while residential boarding schools sought forced assimilation ("kill the Indian, save the man").</li>
          </ul>
        </div>

        <h2>3. Australia: Terra Nullius, Stolen Generations &amp; Reckoning</h2>
        <table>
          <thead>
            <tr>
              <th>Region / Concept</th>
              <th>Colonial Policy (18th–Mid 20th c.)</th>
              <th>Modern Turning Point ("Winds of Change")</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>United States</strong></td>
              <td>Indian Removal Act (1830); forced boarding schools; frontier wars</td>
              <td>Indian Reorganisation Act (1934) restored communal reservation rights; Red Power activism</td>
            </tr>
            <tr>
              <td><strong>Canada</strong></td>
              <td>Gradual displacement after 1867 Confederation; residential schools</td>
              <td>Constitution Act (1982) recognised existing Aboriginal &amp; treaty rights; Nunavut creation (1999)</td>
            </tr>
            <tr>
              <td><strong>Australia</strong></td>
              <td><em>Terra Nullius</em> ("nobody's land"); sheep/wheat stations; <strong>Stolen Generations</strong> (forced removal of mixed-descent children)</td>
              <td>1967 Referendum counted Aborigines; <em>Bringing Them Home</em> report (1997); <strong>Mabo Case (1992)</strong> overturned <em>Terra Nullius</em>; 2008 National Apology</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Source Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — How did European writers justify taking indigenous land?</span>
          <p><strong>Question:</strong> Explain the Enlightenment and colonial ideology used by Europeans to justify displacing Native Americans and Aboriginal Australians.</p>
          <p><strong>Model Answer:</strong> Thinkers like <strong>John Locke</strong> argued that land belonged rightfully to those who enclosed and "improved" it through intensive agriculture. Because many indigenous societies combined hunting, foraging, and seasonal movement without fences or cash markets, settlers dismissed them as "uncivilised" and declared Australia <strong><em>terra nullius</em></strong> (belonging to no one)—erasing 40,000+ years of Aboriginal stewardship.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Significance of the 1992 Mabo Judgement &amp; W.E.H. Stanner</span>
          <p><strong>Question:</strong> Why was anthropologist W.E.H. Stanner's 1968 lecture <em>The Great Australian Silence</em> a turning point?</p>
          <p><strong>Model Answer:</strong> Until the 1960s, Australian history textbooks largely omitted Aboriginal resistance, massacres, and dispossession—a silence Stanner exposed in 1968. Combined with <strong>Henry Reynolds'</strong> historical research (<em>Why Weren't We Told?</em>) and Eddie Mabo's legal battle, Australia's High Court in <strong>1992 (Mabo v. Queensland)</strong> legally abolished the myth of <em>terra nullius</em> and recognised "Native Title."</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">The Dreamtime &amp; Oral History</span>
          <p>Australian Aboriginal communities preserve history through "<strong>The Dreamtime</strong>"—a sacred spatial-temporal continuum linking ancestral creation, land law, songlines, and kinship, rather than European linear dates. Similarly, Native American <strong>wampum belts</strong> recorded diplomatic treaties visually using shell beads.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Terminology shift:</strong> Colonial Europeans used "Native / Red Indian / Aborigine"; today respectful terms include <strong>First Nations</strong> (Canada), <strong>Native Americans</strong> (USA), and <strong>First Australians / Aboriginal &amp; Torres Strait Islander peoples</strong>.</li>
            <li><strong>The Gold Rush Impact (1849):</strong> Triggered transcontinental railway construction using thousands of Chinese and European labourers, accelerating Native American displacement across the Plains.</li>
            <li><strong>1974 Australian Multiculturalism:</strong> Replaced the racist "White Australia" immigration policy, opening citizenship to Asian and non-European migrants.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Displacing Indigenous Peoples — Key Dates & Cases",
          description: "Quick reference on Cherokee removal, Gold Rush, 1967 Referendum, and Mabo Case.",
          htmlContent: `
            <h2>Chronology of Recognition &amp; Resistance</h2>
            <ul>
              <li><strong>1770:</strong> Captain James Cook lands at Botany Bay, Australia; First Fleet penal colony arrives in 1788.</li>
              <li><strong>1830 / 1838–39:</strong> Indian Removal Act &amp; Cherokee Trail of Tears.</li>
              <li><strong>1934:</strong> US Indian Reorganisation Act ends forced allotment and allows tribal self-government.</li>
              <li><strong>1967:</strong> Australian constitutional referendum grants federal citizenship counting to Aboriginal peoples.</li>
              <li><strong>1992:</strong> Mabo High Court decision rejects <em>terra nullius</em>.</li>
              <li><strong>2008:</strong> Prime Minister Kevin Rudd delivers formal National Apology to the Stolen Generations.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What did the British legal doctrine of 'Terra Nullius' claim regarding Australia?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Land belonged jointly to British settlers and Aboriginal clans" },
            { id: "b", text: "Australia was 'nobody's land' prior to British settlement" },
            { id: "c", text: "Only coastal regions could be settled by Europeans" },
            { id: "d", text: "Mineral rights belonged exclusively to indigenous tribes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Terra Nullius ('nobody's land') denied indigenous ownership until overturned by Australia's High Court in the 1992 Mabo Case.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who were the 'Stolen Generations' in twentieth-century Australia?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "British convicts transported to Tasmania in 1788" },
            { id: "b", text: "Mixed-descent Aboriginal children forcibly separated from their families by the state" },
            { id: "c", text: "Chinese gold miners expelled during the 1850s" },
            { id: "d", text: "Native American students sent to eastern boarding schools" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "For decades, Australian authorities forcibly removed mixed-descent Aboriginal children from their mothers to assimilate them into white society.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL correct facts about Native American displacement in the United States:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Cherokee developed a written script, newspaper, and constitutional system before forced removal" },
            { id: "b", text: "President Andrew Jackson enforced the Supreme Court's ruling in favour of the Cherokee" },
            { id: "c", text: "The 1849 California Gold Rush accelerated westward railway expansion and frontier displacement" },
            { id: "d", text: "The 1934 Indian Reorganisation Act enabled tribes to hold land communally and buy land" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Andrew Jackson defied Chief Justice Marshall's pro-Cherokee ruling, triggering the tragic Trail of Tears removal in 1838–39.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: W.E.H. Stanner coined the phrase 'The Great Australian Silence' to criticise historians for ignoring Aboriginal history.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Stanner's 1968 Boyer Lectures exposed the systematic erasure of indigenous peoples from mainstream Australian historiography.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Paths to Modernisation",
      description:
        "Theme 7 — Contrasting East Asian trajectories of Japan (Meiji Restoration, militarism, post-war economic miracle) and China (Qing decline, 1911 Republic, Mao's PRC, Deng's Four Modernisations).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; East Asian Contrast</h2>
        <p>In the nineteenth century, Western gunboats forced both East Asian powers out of isolation. Yet <strong>Japan</strong> and <strong>China</strong> pursued dramatically different routes to modernity. Japan—an island nation preserving indigenous emperor symbolism—rapidly industrialised from the top down via the <strong>Meiji Restoration</strong> (<span class="note-formula">1868</span>), later plunging into militarism before rising as a peaceful economic superpower after 1945. China—a vast continental empire humiliated by Opium Wars and Unequal Treaties—underwent republican collapse, civil war, a <strong>Communist Revolution (1949)</strong> under <strong>Mao Zedong</strong>, and market-oriented <strong>Four Modernisations</strong> after 1978.</p>
        <ul>
          <li>Compare Tokugawa Japan's preparation for rapid reform with late-Qing China's structural crises.</li>
          <li>Analyse Meiji slogans (<em>Fukoku Kyohei</em>), the <strong>Zaibatsu</strong>, and Japan's post-WWII recovery.</li>
          <li>Evaluate Sun Yat-sen's <em>Three Principles</em>, the <strong>May Fourth Movement</strong>, Mao's mass campaigns, and <strong>Deng Xiaoping</strong>'s reforms.</li>
        </ul>

        <h2>2. Japan: Meiji Modernisation, Militarism &amp; Post-War Miracle</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">From Tokugawa Shogunate to Economic Superpower</span>
          <ul>
            <li><strong>Tokugawa Foundations (1603–1867):</strong> Despite seclusion (<em>sakoku</em>), Tokugawa Japan saw high urbanisation (Edo, Osaka, Kyoto), commercialised rice markets, and widespread literacy—creating fertile ground when US Commodore <strong>Matthew Perry</strong> arrived in <strong>1853</strong>.</li>
            <li><strong>Meiji Restoration (1868):</strong> Samurai reformers toppled the Shogun, restored the Emperor (Meiji), abolished feudal domains (<em>han</em>) for prefectures, built railways and telegraph networks, introduced compulsory schooling, and pursued <strong><em>Fukoku Kyohei</em></strong> ("Rich Country, Strong Army").</li>
            <li><strong>Zaibatsu &amp; Constitution (1889):</strong> Giant family-owned conglomerates (Mitsubishi, Mitsui, Sumitomo, Yasuda) drove heavy industry alongside the Imperial Constitution, even as militarists later hijacked politics in the 1930s (Manchuria 1931, WWII defeat 1945).</li>
            <li><strong>Post-War Miracle:</strong> Under the 1947 Peace Constitution (Article 9 renouncing war), land reforms, US capital, quality engineering, and lifetime employment propelled Japan to host the <strong>1964 Tokyo Olympics</strong> as a global industrial giant.</li>
          </ul>
        </div>

        <h2>3. China: Revolution, Maoism &amp; Market Socialism</h2>
        <table>
          <thead>
            <tr>
              <th>Phase / Leader</th>
              <th>Key Events &amp; Policies</th>
              <th>Outcomes &amp; Challenges</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Late Qing &amp; 1911 Revolution</strong> (Sun Yat-sen)</td>
              <td>Opium Wars (1839–42); Self-Strengthening failed; 1911 Xinhai Revolution ended empire; <strong>Three Principles</strong> (Nationalism, Democracy, Livelihood)</td>
              <td>Warlord fragmentation; May Fourth Movement (1919) demanded science, democracy &amp; vernacular Chinese</td>
            </tr>
            <tr>
              <td><strong>GMD vs CCP</strong> (Chiang Kai-shek vs Mao Zedong)</td>
              <td>Northern Expedition; <strong>Long March (1934–35)</strong> to Yan'an; Mao built peasant guerrilla bases</td>
              <td>Japanese invasion united briefly, then Civil War ended with CCP victory on <strong>1 Oct 1949</strong></td>
            </tr>
            <tr>
              <td><strong>Maoist Era (1949–1976)</strong></td>
              <td>Land reform, <strong>Great Leap Forward (1958)</strong> (people's communes, backyard steel), <strong>Cultural Revolution (1966–76)</strong></td>
              <td>Gains in literacy &amp; women's status, but catastrophic 1959–61 famine and political persecution of intellectuals</td>
            </tr>
            <tr>
              <td><strong>Deng Xiaoping (1978 onwards)</strong></td>
              <td><strong>Four Modernisations</strong> (Agriculture, Industry, Science/Tech, Defence); Household Responsibility &amp; SEZs</td>
              <td>Explosive GDP growth &amp; WTO entry (2001), alongside inequality and demand for political reform (Tiananmen 1989)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Comparative Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why did Meiji Japan succeed where Qing China struggled?</span>
          <p><strong>Question:</strong> Account for Japan's rapid modernisation after 1868 compared to China's protracted crisis.</p>
          <p><strong>Model Answer:</strong> First, Japan's smaller island geography and unified leadership under young Meiji reformers enabled decisive institutional reform, whereas Qing rulers (seen as alien Manchus by Han Chinese) faced massive internal rebellions like the <strong>Taiping Rebellion</strong> (1850–64). Second, Japan had already separated political prestige from rigid Confucian examination orthodoxy, allowing samurai to embrace Western science and finance eagerly, while Chinese gentry clung longer to classical exams until 1905.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Significance of the May Fourth Movement (1919)</span>
          <p><strong>Question:</strong> Why is 4 May 1919 regarded as the intellectual turning point of modern China?</p>
          <p><strong>Model Answer:</strong> Triggered by the Versailles Treaty awarding former German concessions in Shandong to Japan instead of China, students in Beijing protested against imperialism and warlord weakness. Thinkers like <strong>Chen Duxiu</strong> and <strong>Hu Shi</strong> attacked foot-binding and Confucian patriarchy, promoted vernacular Chinese (<em>baihua</em>), and championed "Mr. Science and Mr. Democracy"—paving the way for both the CCP (1921) and modern Chinese nationalism.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Bonus NCERT Context — Taiwan &amp; South Korea</span>
          <p>Following 1949, Chiang Kai-shek's Guomindang retreated to <strong>Taiwan</strong>, combining US aid with land reform and export electronics to become an Asian Tiger before transitioning to democracy in the late 1980s. Similarly, <strong>South Korea</strong> under Park Chung-hee built state-backed conglomerates (<em>chaebols</em>) into a tech powerhouse alongside student-led democratisation.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Points</span>
          <ul>
            <li><strong>"Four Great Needs" vs "Four Modernisations":</strong> Sun Yat-sen highlighted Clothing, Food, Housing, and Transportation; Deng Xiaoping launched the <em>Four Modernisations</em> (Agriculture, Industry, Science &amp; Technology, Defence).</li>
            <li><strong>Socialist Man vs Material Incentives:</strong> Mao rejected material bonuses during the Cultural Revolution, stressing ideological zeal ("Red over Expert"); Deng reversed this ("It doesn't matter whether a cat is black or white, as long as it catches mice").</li>
            <li><strong>Japanese Environmental Awakening:</strong> Post-war rapid growth caused severe industrial pollution (Minamata mercury disease, Yokkaichi asthma), prompting strict Japanese environmental laws in the 1970s.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Paths to Modernisation — China vs Japan Side-by-Side",
          description: "Compact comparison sheet of dates, slogans, and key leaders.",
          htmlContent: `
            <h2>East Asia Comparison Matrix</h2>
            <ul>
              <li><strong>Japan Slogans:</strong> <em>Fukoku Kyohei</em> (Rich Country, Strong Army); <em>Bunmei Kaika</em> (Civilisation &amp; Enlightenment).</li>
              <li><strong>China Slogans:</strong> <em>Three Principles of the People</em> (San Min Zhu Yi — Sun Yat-sen); <em>Four Modernisations</em> (Zhou Enlai / Deng Xiaoping).</li>
              <li><strong>Key Turning Years:</strong> 1853 (Perry), 1868 (Meiji), 1911 (Xinhai), 1919 (May 4), 1949 (PRC), 1964 (Tokyo Olympics), 1978 (Reform &amp; Opening).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "What did the Meiji Restoration slogan 'Fukoku Kyohei' mean in English?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Peaceful Islands, Closed Borders" },
            { id: "b", text: "Rich Country, Strong Army" },
            { id: "c", text: "Peasant Communes, Industrial Farms" },
            { id: "d", text: "Three Principles of the People" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Fukoku Kyohei ('Rich Country, Strong Army') guided Meiji reformers to build both industrial wealth and modern military capability.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which four sectors were targeted by Deng Xiaoping's 'Four Modernisations' in China from 1978?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Agriculture and Industry" },
            { id: "b", text: "Science and Technology" },
            { id: "c", text: "National Defence" },
            { id: "d", text: "Restoration of the Qing Monarchy" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The Four Modernisations targeted Agriculture, Industry, Science & Technology, and National Defence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did the May Fourth Movement erupt in Beijing on 4 May 1919?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To protest the Versailles Treaty handing former German territories in China to Japan" },
            { id: "b", text: "To support the restoration of Emperor Puyi" },
            { id: "c", text: "To celebrate the completion of the Long March" },
            { id: "d", text: "To oppose the opening of Special Economic Zones" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Chinese students protested the Paris Peace Conference's decision to award Shandong concessions to Japan despite China siding with the Allies.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The 'Zaibatsu' in Japan were giant family-controlled industrial and banking conglomerates that dominated the Meiji and pre-war economy.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Conglomerates like Mitsui, Mitsubishi, Sumitomo, and Yasuda (Zaibatsu) dominated modern Japanese banking, shipping, and industry.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS11_POLITICAL_SCIENCE: SeedSubjectSpec = {
  name: "Political Science",
  description:
    "NCERT Class 11 Political Science — Complete two-book mastery of Indian Constitution at Work (10 chapters: Fundamental Rights, Elections, Executive, Legislature, Judiciary, Federalism, Local Governments, Amendments & Constitutional Philosophy) and Political Theory (8 chapters: Freedom, Equality, Social Justice, Rights, Citizenship, Nationalism, Secularism).",
  books: [
    {
      title: "Class 11 Political Science — Indian Constitution & Political Theory Compendium",
      author: "EduPulse Political Science Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Complete downloadable study PDF covering Constitutional Articles, Writs, Election Systems, Parliamentary Executive, Judicial Review, 73rd/74th Amendments, Basic Structure Doctrine, and core Political Theory debates.",
      fileName: "class11-political-science-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Book 1: Indian Constitution at Work (Ch. 1 – 10)",
          lines: [
            "1. Constitution: Why & How? Coordination, limits on government, Constituent Assembly (Objective Resolution, borrowed provisions).",
            "2. Rights in the Indian Constitution: Fundamental Rights (Art. 14–32), 5 Writs (Art. 32), DPSP (Part IV), Fundamental Duties (Art. 51A).",
            "3. Election & Representation: FPTP vs PR, Election Commission (Art. 324), Reserved Constituencies, Delimitation.",
            "4–6. Executive, Legislature & Judiciary: Parliamentary Executive (PM & CoM), Lok Sabha vs Rajya Sabha, Law-making, Judicial Review & PIL.",
            "7–8. Federalism & Local Governments: Union/State/Concurrent Lists, Centre-State tensions, 73rd (Panchayati Raj) & 74th (Nagarpalikas) Amendments.",
            "9–10. Living Document & Philosophy: Art. 368 Amending Procedure, Kesavananda Bharati (1973) Basic Structure, Secularism & Universal Franchise.",
          ],
        },
        {
          heading: "Book 2: Political Theory (Ch. 11 – 18)",
          lines: [
            "11–12. Political Theory & Freedom: Negative vs Positive Liberty, J.S. Mill's Harm Principle, Swaraj & Freedom of Expression.",
            "13–14. Equality & Social Justice: Formal vs Substantive Equality, Affirmative Action, John Rawls' Veil of Ignorance & Difference Principle.",
            "15–16. Rights & Citizenship: Moral vs Legal Rights, Human Rights, Full & Equal Membership, Global Citizenship.",
            "17–18. Nationalism & Secularism: Nation vs State, Tagore's critique, Western vs Indian Principled Distance Secularism.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Political Science — Indian Constitution at Work Unit Exam",
      description:
        "Comprehensive Book 1 exam covering Constitutional Design, Fundamental Rights, Elections, Executive, Legislature, Judiciary, Federalism, Local Governance, and Basic Structure (Chapters 1 to 10).",
      durationMinutes: 60,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Constitution: Why and How?",
        "Rights in the Indian Constitution",
        "Election and Representation",
        "Executive",
        "Legislature",
        "Judiciary",
        "Federalism",
        "Local Governments",
        "Constitution as a Living Document",
        "The Philosophy of the Constitution",
      ],
    },
    {
      title: "Class 11 Political Science — Political Theory Unit Exam",
      description:
        "Comprehensive Book 2 exam covering Political Theory, Freedom, Equality, Social Justice, Rights, Citizenship, Nationalism, and Secularism (Chapters 11 to 18).",
      durationMinutes: 50,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Political Theory: An Introduction",
        "Freedom",
        "Equality",
        "Social Justice",
        "Rights",
        "Citizenship",
        "Nationalism",
        "Secularism",
      ],
    },
  ],
  chapters: [
    {
      title: "Constitution: Why and How?",
      description:
        "Book 1, Ch. 1 — Functions of a constitution, authority & effectiveness, Constituent Assembly of India, Objective Resolution, and borrowed constitutional features.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Functions of a Constitution</h2>
        <p>A <strong>constitution</strong> is the supreme legal charter that defines the foundational rules of a polity. Beyond a dry legal text, it transforms diverse groups into a shared political community by creating trust, allocating power, and restraining state tyranny. In this chapter, you will examine why societies need a constitution and how India's <strong>Constituent Assembly</strong> crafted an enduring, consensus-driven charter between <span class="note-formula">December 1946 and November 1949</span>.</p>
        <ul>
          <li>Identify the four core functions of any effective constitution.</li>
          <li>Explain why constitutions succeed (mode of promulgation, substantive justice, balanced institutional design).</li>
          <li>Trace the composition, committees, and borrowed wisdom of India's Constituent Assembly.</li>
        </ul>

        <h2>2. Four Functions &amp; Sources of Effectiveness</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Core Functions of a Constitution</span>
          <ol>
            <li><strong>Coordination &amp; Assurance:</strong> Provides a minimal set of publicly known rules so diverse citizens know their rights and duties without perpetual conflict.</li>
            <li><strong>Specification of Decision-Making Powers:</strong> Clarifies who makes laws (Parliament), who enforces them (Executive), and how rulers are chosen.</li>
            <li><strong>Limitations on Government Power:</strong> Sets boundaries (e.g., Fundamental Rights) that even a majority government cannot cross arbitrarily.</li>
            <li><strong>Enabling Aspirations of Society:</strong> Empowers the state to take positive steps toward justice, equality, and dignity (e.g., abolishing untouchability, Directive Principles).</li>
          </ol>
        </div>

        <h3>Making of the Indian Constitution</h3>
        <p>Constituted under the <strong>Cabinet Mission Plan (1946)</strong> via indirect elections by Provincial Legislative Assemblies (roughly 1 seat per million population, divided across General, Muslim, and Sikh communities, plus 93 Princely State seats), the Constituent Assembly first met on <strong>9 December 1946</strong>. After Partition, 299 members remained, chaired by <strong>Dr. Rajendra Prasad</strong>, with <strong>Dr. B.R. Ambedkar</strong> leading the Drafting Committee. On 13 December 1946, Jawaharlal Nehru moved the historic <strong>Objectives Resolution</strong>—defining India as an independent, sovereign republic guaranteeing social, economic, and political justice. Adopted on <strong>26 November 1949</strong>, it took effect on <strong>26 January 1950</strong>.</p>

        <h2>3. Provisions Adapted from World Constitutions</h2>
        <table>
          <thead>
            <tr>
              <th>Source Country</th>
              <th>Key Features Adapted into India's Constitution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>United Kingdom (British)</strong></td>
              <td>First-Past-the-Post elections, Parliamentary form of government, Rule of Law, Speaker's role, Law-making procedure</td>
            </tr>
            <tr>
              <td><strong>United States (USA)</strong></td>
              <td>Charter of Fundamental Rights, Power of Judicial Review, Independence of the Judiciary</td>
            </tr>
            <tr>
              <td><strong>Ireland</strong></td>
              <td>Directive Principles of State Policy (DPSP)</td>
            </tr>
            <tr>
              <td><strong>France</strong></td>
              <td>Principles of Liberty, Equality, and Fraternity (in the Preamble)</td>
            </tr>
            <tr>
              <td><strong>Canada</strong></td>
              <td>Quasi-federal structure (strong Union government) and Residual Powers vested in the Centre</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Conceptual Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why did India's Constitution succeed where Nepal or Iraq struggled?</span>
          <p><strong>Question:</strong> What three factors determine whether a constitution remains effective rather than a mere "paper document"?</p>
          <p><strong>Model Answer:</strong> First, <strong>Mode of Promulgation</strong>: India's constitution was drafted by leaders possessing immense moral legitimacy from the freedom struggle, unlike military-imposed charters. Second, <strong>Substantive Provisions</strong>: it gave every section—minorities, Dalits, women, linguistic groups—a stake in preserving it. Third, <strong>Balanced Institutional Design</strong>: checks and balances across Parliament, Executive, Judiciary, and Election Commission prevent any single branch from subverting democracy.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Was borrowing from foreign constitutions "blind imitation"?</span>
          <p><strong>Question:</strong> Defend the Constituent Assembly against the charge that India's Constitution is merely a "bag of borrowings".</p>
          <p><strong>Model Answer:</strong> As Dr. Ambedkar explained, no country holds a patent on basic democratic principles. Every borrowed institution was consciously modified to fit Indian realities—for instance, adopting Canadian strong federalism to prevent post-Partition secession while retaining vibrant linguistic states, and pairing US-style Fundamental Rights with Irish-inspired DPSPs to fight colonial poverty and caste hierarchy.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Principle of Deliberation &amp; Consensus</span>
          <p>The Constituent Assembly sat for <strong>166 days</strong> across nearly three years (2 years, 11 months, 18 days). Remarkably, only one major provision—<strong>Universal Adult Suffrage</strong>—passed virtually without debate; all other clauses underwent searching public scrutiny and reasoned compromise rather than narrow majority voting.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>26 November 1949 vs 26 January 1950:</strong> Adopted/enacted on 26 Nov 1949 (Constitution Day); commenced fully on 26 Jan 1950 (Republic Day, honouring the 1930 Purna Swaraj pledge).</li>
            <li><strong>Not Universal Suffrage Assembly, yet Representative:</strong> Although elected indirectly by limited-franchise provincial assemblies under British rule, Congress deliberately nominated prominent non-Congress jurists, Dalits, women, and minorities.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Constitution: Why & How? — Objectives Resolution & Borrowed Matrix",
          description: "Quick revision sheet of Constituent Assembly dates, chairs, and global inspirations.",
          htmlContent: `
            <h2>Quick Revision Sheet</h2>
            <ul>
              <li><strong>Temporary Chair (9 Dec 1946):</strong> Dr. Sachchidananda Sinha; <strong>Permanent President (11 Dec 1946):</strong> Dr. Rajendra Prasad.</li>
              <li><strong>Drafting Committee Chair:</strong> Dr. B.R. Ambedkar; <strong>Constitutional Advisor:</strong> B.N. Rau.</li>
              <li><strong>Objectives Resolution (13 Dec 1946):</strong> Moved by Jawaharlal Nehru; adopted unanimously 22 Jan 1947.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "From which country's constitution did India adapt the Directive Principles of State Policy (DPSP)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "United States" },
            { id: "b", text: "Ireland" },
            { id: "c", text: "Canada" },
            { id: "d", text: "France" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "India adapted Directive Principles of State Policy from the Irish Constitution.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following are essential functions of a constitution according to NCERT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Providing basic coordination and minimal assurance among diverse citizens" },
            { id: "b", text: "Placing limits on what a government can impose on citizens" },
            { id: "c", text: "Enabling government to fulfil societal aspirations for justice" },
            { id: "d", text: "Guaranteeing that only one political party remains in power permanently" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Democratic constitutions ensure coordination, limit state power, and enable socio-economic justice; they never guarantee single-party monopoly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who moved the historic 'Objectives Resolution' in the Constituent Assembly on 13 December 1946?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dr. B.R. Ambedkar" },
            { id: "b", text: "Sardar Vallabhbhai Patel" },
            { id: "c", text: "Jawaharlal Nehru" },
            { id: "d", text: "Dr. Rajendra Prasad" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Jawaharlal Nehru moved the Objectives Resolution, outlining the philosophical core of India's Preamble.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Canada's constitution inspired India's quasi-federal arrangement with a strong Centre and residual powers vested in the Union.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. The Canadian model gave India a strong Union framework with residual powers at the Centre.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Rights in the Indian Constitution",
      description:
        "Book 1, Ch. 2 — Fundamental Rights (Articles 14–32), Five Writs under Article 32, Preventive Detention, Directive Principles of State Policy (DPSP), and Fundamental Duties.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Bill of Rights</h2>
        <p>Democracy is hollow if majorities can crush individual liberty or minority dignity. Inspired by the <strong>Motilal Nehru Report (1928)</strong> and the US Bill of Rights, Part III (Articles <span class="note-formula">12 to 35</span>) of India's Constitution enshrines six enforceable <strong>Fundamental Rights</strong>, balanced with non-justiciable socio-economic goals in Part IV (<strong>Directive Principles of State Policy</strong>) and <strong>Fundamental Duties</strong> (Article 51A).</p>
        <ul>
          <li>Classify all six Fundamental Rights and distinguish ordinary legal rights from Fundamental Rights.</li>
          <li>Master the five constitutional <strong>writs</strong> under Articles 32 and 226.</li>
          <li>Analyse the relationship and conflicts between Fundamental Rights and DPSPs.</li>
        </ul>

        <h2>2. Six Fundamental Rights &amp; The Five Writs</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Summary of Fundamental Rights (Part III)</span>
          <ul>
            <li><strong>Right to Equality (Art. 14–18):</strong> Equality before law (Art. 14), non-discrimination on religion/race/caste/sex/place of birth (Art. 15), equality in public employment with affirmative reservations (Art. 16), abolition of untouchability (Art. 17), abolition of titles (Art. 18).</li>
            <li><strong>Right to Freedom (Art. 19–22):</strong> Six freedoms under Art. 19 (speech, peaceful assembly, associations, movement, residence, profession—subject to reasonable restrictions); protection against arbitrary conviction (Art. 20); Right to Life &amp; Personal Liberty (Art. 21) &amp; Free Education 6–14 yrs (Art. 21A); safeguards against arrest and <strong>Preventive Detention</strong> limits (Art. 22).</li>
            <li><strong>Right against Exploitation (Art. 23–24):</strong> Bans human trafficking/forced labour (<em>begar</em>) and child labour below age 14 in hazardous jobs.</li>
            <li><strong>Right to Freedom of Religion (Art. 25–28):</strong> Conscience &amp; free profession/propagation, managing religious affairs, no religious tax, no religious instruction in wholly state-funded schools.</li>
            <li><strong>Cultural &amp; Educational Rights (Art. 29–30):</strong> Protects distinct languages/scripts and empowers religious/linguistic minorities to establish and administer educational institutions.</li>
            <li><strong>Right to Constitutional Remedies (Art. 32):</strong> Called the <em>"heart and soul of the Constitution"</em> by Dr. Ambedkar; empowers citizens to move the Supreme Court directly via writs.</li>
          </ul>
        </div>

        <h2>3. The Five Writs &amp; Fundamental Rights vs DPSP</h2>
        <table>
          <thead>
            <tr>
              <th>Writ / Concept</th>
              <th>Literal Meaning &amp; Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Habeas Corpus</strong></td>
              <td><em>"To have the body"</em> — Court orders detained person to be produced to test legality of arrest</td>
            </tr>
            <tr>
              <td><strong>Mandamus</strong></td>
              <td><em>"We command"</em> — Orders a public official or body to perform a legal duty they have neglected</td>
            </tr>
            <tr>
              <td><strong>Prohibition</strong></td>
              <td>Higher court forbids a lower court/tribunal from exceeding its jurisdiction</td>
            </tr>
            <tr>
              <td><strong>Quo Warranto</strong></td>
              <td><em>"By what authority?"</em> — Restrains a person from holding a public office they are not legally entitled to</td>
            </tr>
            <tr>
              <td><strong>Certiorari</strong></td>
              <td>Higher court quashes an order already passed by a lower court/tribunal lacking jurisdiction</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Case Law</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Ordinary Legal Rights vs Fundamental Rights</span>
          <p><strong>Question:</strong> Distinguish between an ordinary legal right (such as Right to Property) and a Fundamental Right.</p>
          <p><strong>Model Answer:</strong> Ordinary legal rights (e.g., Right to Property under Article 300A after the <strong>44th Amendment, 1978</strong>) are protected and altered by ordinary legislation passed by Parliament. Fundamental Rights are guaranteed by the Constitution itself, can only be modified by a constitutional amendment without violating the Basic Structure, and can be enforced directly in the Supreme Court under Article 32.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Clash &amp; Harmony between Fundamental Rights and DPSP</span>
          <p><strong>Question:</strong> Why did conflicts arise between Fundamental Rights and Directive Principles over zamindari abolition, and how were they resolved?</p>
          <p><strong>Model Answer:</strong> When governments abolished zamindari and enacted land ceilings to implement DPSPs (Art. 39 equitable distribution), landlords challenged them under the then-Fundamental Right to Property (Art. 31). After prolonged friction (<em>Golaknath</em> vs <em>Kesavananda Bharati 1973</em>), Parliament enacted the 44th Amendment removing Property from Part III, while courts affirmed that Rights and DPSPs are complementary wheels of the same constitutional chariot.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Institutional Safeguard — NHRC</span>
          <p>Established in <strong>1993</strong>, the <strong>National Human Rights Commission (NHRC)</strong> investigates custodial deaths, police excesses, and rights violations independently, though its recommendations are advisory rather than directly binding like court writs.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Preventive Detention (Art. 22):</strong> Allows detention up to 3 months without trial on apprehension of threat to public order/national security—requiring Advisory Board review beyond 3 months.</li>
            <li><strong>42nd Amendment (1976):</strong> Inserted 10 <strong>Fundamental Duties</strong> (Art. 51A, now 11 duties after 86th Amendment); they are non-enforceable by courts directly.</li>
            <li><strong>Art. 21 Expansion:</strong> The Supreme Court expanded "Life and Personal Liberty" to include shelter, clean environment, privacy, speedy trial, and livelihood.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Fundamental Rights — Articles 14–32 Cheat Sheet",
          description: "Compact mapping of Articles, Writs, and 44th/86th Amendments.",
          htmlContent: `
            <h2>Articles Quick Map</h2>
            <ul>
              <li><strong>Art. 17:</strong> Abolition of Untouchability (absolute right).</li>
              <li><strong>Art. 21A (86th Amend, 2002):</strong> Free &amp; compulsory education (6–14 years).</li>
              <li><strong>Art. 32 vs Art. 226:</strong> Supreme Court (only Fundamental Rights) vs High Court (Fundamental Rights + other legal rights).</li>
              <li><strong>Art. 37:</strong> DPSPs are non-justiciable yet fundamental in governance.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which constitutional writ is issued by a court to question the legal authority by which a person holds a public office?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Habeas Corpus" },
            { id: "b", text: "Mandamus" },
            { id: "c", text: "Quo Warranto" },
            { id: "d", text: "Prohibition" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Quo Warranto ('by what authority') prevents an unauthorised person from usurping a public office.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Constitutional Amendment removed the Right to Property from the list of Fundamental Rights and made it a legal right under Article 300A?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "42nd Amendment (1976)" },
            { id: "b", text: "44th Amendment (1978)" },
            { id: "c", text: "73rd Amendment (1992)" },
            { id: "d", text: "86th Amendment (2002)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The 44th Constitutional Amendment Act, 1978 shifted the Right to Property from Article 31 to Article 300A.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements regarding Directive Principles of State Policy (DPSP) and Fundamental Duties:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "DPSPs are non-justiciable guidelines for socio-economic welfare" },
            { id: "b", text: "Fundamental Duties were added by the 42nd Amendment under Article 51A" },
            { id: "c", text: "Citizens can directly petition the Supreme Court under Article 32 to enforce DPSPs" },
            { id: "d", text: "Article 32 was called the 'heart and soul of the Constitution' by Dr. B.R. Ambedkar" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "DPSPs are non-justiciable (Article 37), meaning courts cannot directly compel governments to implement them via Article 32.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under Preventive Detention in Article 22, a person cannot be detained beyond three months without approval from an Advisory Board.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Article 22 mandates Advisory Board review before preventive detention exceeds three months.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Election and Representation",
      description:
        "Book 1, Ch. 3 — Direct vs indirect democracy, FPTP vs Proportional Representation (PR), Reserved Constituencies, Independent Election Commission (Art. 324), and Electoral Reforms.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Why Election Rules Matter</h2>
        <p>Different voting rules can turn identical vote shares into completely different parliamentary majorities. India adopted the <strong>First-Past-the-Post (FPTP)</strong> system for Lok Sabha and Vidhan Sabha elections, while reserving <strong>Proportional Representation (PR)</strong> for Rajya Sabha, President, and Vice-President elections. In this chapter, you will evaluate why India made these choices and how the <strong>Election Commission of India (ECI)</strong> safeguards free and fair elections.</p>
        <ul>
          <li>Compare <strong>FPTP</strong> and <strong>Proportional Representation (PR)</strong> using real Indian examples (e.g., 1984 Congress landslide).</li>
          <li>Distinguish <strong>Reserved Constituencies</strong> from colonial <em>Separate Electorates</em>.</li>
          <li>Examine the independence and functions of the ECI under <span class="note-formula">Article 324</span> and key electoral reforms.</li>
        </ul>

        <h2>2. FPTP vs Proportional Representation (PR)</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>First-Past-the-Post (FPTP)</th>
              <th>Proportional Representation (PR)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Constituency Size</td>
              <td>Country divided into small single-member constituencies</td>
              <td>Large multi-member regions or entire country as one constituency (e.g., Israel, Netherlands)</td>
            </tr>
            <tr>
              <td>Voter Choice</td>
              <td>Votes for a <strong>specific candidate</strong></td>
              <td>Votes for a <strong>political party list</strong></td>
            </tr>
            <tr>
              <td>Seat Allocation</td>
              <td>Plurality winner (even &lt;50% votes wins the seat!)</td>
              <td>Seats allotted strictly proportional to party vote share</td>
            </tr>
            <tr>
              <td>Indian Usage</td>
              <td>Lok Sabha, State Legislative Assemblies, Panchayats</td>
              <td><strong>Single Transferable Vote (STV)</strong> PR for Rajya Sabha, President, Vice-President</td>
            </tr>
            <tr>
              <td>Strength / Weakness</td>
              <td>Simple for voters; stable governments; clear MLA/MP accountability — but distorts vote-to-seat ratio (e.g., 1984: 48% votes won 80% seats!)</td>
              <td>Fair minority representation — but weakens local representative link and can produce unstable coalitions</td>
            </tr>
          </tbody>
        </table>

        <h3>Reserved Constituencies vs Separate Electorates</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why India Chose Joint Electorates with Reservations</span>
          <p>Under British rule, <strong>Separate Electorates</strong> meant Muslims could vote only for Muslim candidates—deepening communal division. Independent India rejected separate electorates in favour of <strong>Reserved Constituencies</strong> for Scheduled Castes (<strong>84 seats</strong>) and Scheduled Tribes (<strong>47 seats</strong> in Lok Sabha out of 543): <em>all voters</em> in the constituency cast ballots, though candidates must belong to the SC/ST community. Demarcation is done periodically by an independent <strong>Delimitation Commission</strong>.</p>
        </div>

        <h2>3. Election Commission of India &amp; Electoral Reforms</h2>
        <p>Under <strong>Article 324</strong>, the ECI enjoys constitutional independence (Chief Election Commissioner removable only via special parliamentary majority like a Supreme Court judge). Since <strong>1993</strong>, it has been a <strong>multi-member body</strong> (1 CEC + 2 ECs with equal powers). Its tasks include updating electoral rolls (Universal Adult Franchise lowered from 21 to <strong>18 years</strong> via the <strong>61st Amendment, 1989</strong>), recognising political parties, enforcing the <strong>Model Code of Conduct</strong>, deploying central observers, and ordering repolls.</p>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — How Rajya Sabha PR (STV) Works</span>
          <p><strong>Question:</strong> Explain the formula used by MLAs to elect Rajya Sabha members under the Single Transferable Vote system.</p>
          <p><strong>Model Answer:</strong> Each state's MLAs rank candidates by preference (1, 2, 3...). To win, a candidate must achieve a minimum quota of votes:</p>
          <p><span class="note-formula">Quota = [ Total Votes Polled / (Total Seats to be Filled + 1) ] + 1</span></p>
          <p>For example, if 200 MLAs vote for 4 Rajya Sabha seats, the quota is <span class="note-formula">[200 / (4 + 1)] + 1 = 41</span> votes. Surplus votes of winners or votes of eliminated lowest candidates transfer by second preferences.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Key Suggested Electoral Reforms</span>
          <p><strong>Question:</strong> Identify four major electoral reforms widely recommended in India to strengthen democratic fairness.</p>
          <p><strong>Model Answer:</strong> (1) Shifting partially or fully toward PR to reflect vote shares fairly; (2) Reserving at least one-third seats for women in Parliament and Assemblies (<em>Nari Shakti Vandan Adhiniyam</em>, 2023); (3) State funding of elections to curb money power; (4) Strict disqualification of candidates facing serious criminal charges and banning caste/religious appeals.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Success of Indian Democracy Since 1951–52</span>
          <p>Guided by India's first CEC <strong>Sukumar Sen</strong>, India defied sceptics by enfranchising 17 crore mostly illiterate voters in 1951–52, using party symbols and colour-coded ballot boxes—establishing one of the world's most credible electoral records with smooth peaceful transfers of power.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; Quick Recall</span>
          <ul>
            <li><strong>FPTP does NOT require 50%+1 votes:</strong> Only a <em>plurality</em> (more votes than any other single candidate) is needed—even 30% wins in a multi-cornered contest.</li>
            <li><strong>Delimitation Commission:</strong> Appointed by the President in consultation with the ECI; reserves SC seats in proportion to SC population and where SCs are distributed evenly, and ST seats in highest ST-concentration constituencies.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which Constitutional Amendment lowered the minimum voting age in India from 21 years to 18 years?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "42nd Amendment (1976)" },
            { id: "b", text: "61st Amendment (1989)" },
            { id: "c", text: "73rd Amendment (1992)" },
            { id: "d", text: "91st Amendment (2003)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The 61st Constitutional Amendment Act (1988, effective 1989) lowered the voting age from 21 to 18.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In an election for 3 Rajya Sabha seats with 150 valid MLA votes cast, what is the minimum quota required to win a seat under STV?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "38 votes" },
            { id: "b", text: "50 votes" },
            { id: "c", text: "51 votes" },
            { id: "d", text: "76 votes" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Quota = [150 / (3 + 1)] + 1 = [150 / 4] + 1 = 37 + 1 = 38 votes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements comparing Reserved Constituencies with Separate Electorates:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "In a Reserved Constituency, all eligible voters in that constituency vote regardless of caste" },
            { id: "b", text: "Separate Electorates allow only voters from a specific community to vote for that community's candidate" },
            { id: "c", text: "Currently 84 Lok Sabha seats are reserved for SCs and 47 for STs" },
            { id: "d", text: "India uses Separate Electorates for Lok Sabha elections today" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Independent India abolished separate electorates and uses joint-electorate Reserved Constituencies (84 SC, 47 ST).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under India's First-Past-the-Post system, a candidate must secure more than 50% of total votes polled to be declared winner.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. FPTP requires only a plurality (highest vote share among candidates), not an absolute majority (>50%).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Executive",
      description:
        "Book 1, Ch. 4 — Parliamentary vs Presidential & Semi-Presidential systems; President's discretionary powers, Prime Minister & Council of Ministers, 91st Amendment, and Permanent Bureaucracy.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Types of Executive</h2>
        <p>The <strong>Executive</strong> implements laws and policies framed by the legislature. Democracies organise their executives in three main ways: <strong>Presidential</strong> (USA—single head of state and government directly elected), <strong>Semi-Presidential</strong> (France, Russia, Sri Lanka—both elected President and PM), and <strong>Parliamentary</strong> (India, UK, Germany, Japan—where the real executive is collectively accountable to the legislature). India opted for the Parliamentary model at both Union and State levels to ensure daily accountability and avoid personality cults.</p>
        <ul>
          <li>Contrast Political Executive (Ministers) and Permanent Executive (Civil Servants).</li>
          <li>Analyse the President's formal powers alongside three crucial <strong>situational discretions</strong>.</li>
          <li>Understand the Prime Minister's pre-eminence, coalition constraints, and IAS/IPS bureaucracy.</li>
        </ul>

        <h2>2. President, Prime Minister &amp; Council of Ministers</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Article 74 &amp; Real Executive Authority</span>
          <p><strong>Article 74(1)</strong> mandates a Council of Ministers headed by the Prime Minister to <em>aid and advise</em> the President, who acts in accordance with that advice (after the 42nd Amendment made it binding, softened by the 44th Amendment allowing the President to send advice back <strong>once</strong> for reconsideration).</p>
          <ul>
            <li><strong>Three Discretionary Powers of the President:</strong> (1) Returning cabinet advice once for reconsideration; (2) <strong>Pocket Veto</strong> (keeping a non-Money Bill pending indefinitely with no constitutional time limit, as Giani Zail Singh did with the 1986 Postal Bill); (3) Appointing a Prime Minister when no party wins a clear majority in a hung Lok Sabha.</li>
            <li><strong>91st Amendment Act (2003):</strong> Capped the total size of the Council of Ministers (including PM/CM) at <span class="note-formula">15%</span> of the total strength of the Lok Sabha (or State Assembly).</li>
            <li><strong>Collective Responsibility:</strong> Under Article 75(3), the Council of Ministers swims and sinks together—a vote of no-confidence against one minister forces the entire government to resign.</li>
          </ul>
        </div>

        <h2>3. Comparison of Executive Systems &amp; Civil Services</h2>
        <table>
          <thead>
            <tr>
              <th>System / Service</th>
              <th>Head of State vs Head of Government</th>
              <th>Accountability &amp; Key Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Presidential</strong></td>
              <td>Same person is both Head of State and Head of Government</td>
              <td>Fixed term; not removable by legislative vote of no-confidence (USA, Brazil)</td>
            </tr>
            <tr>
              <td><strong>Semi-Presidential</strong></td>
              <td>Elected President + Prime Minister from Parliament</td>
              <td>Powers shared; cohabitation possible if different parties control them (France, Sri Lanka)</td>
            </tr>
            <tr>
              <td><strong>Parliamentary</strong></td>
              <td>Monarch/President (nominal) + Prime Minister (real executive)</td>
              <td>PM &amp; Cabinet continuously accountable to lower house majority (India, UK, Germany, Japan)</td>
            </tr>
            <tr>
              <td><strong>All-India Services (IAS/IPS)</strong></td>
              <td>Permanent Executive recruited on merit by <strong>UPSC</strong></td>
              <td>Work under State governments while controlled centrally (only Union can dismiss/suspend)—creates dual accountability &amp; national integration</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — How did Coalition Politics reshape the Prime Minister's power?</span>
          <p><strong>Question:</strong> Compare the authority of an Indian Prime Minister leading a single-party majority with one heading a coalition government (1989–2014).</p>
          <p><strong>Model Answer:</strong> Under a clear single-party majority (e.g., Nehru, Indira Gandhi, or post-2014), the PM functions as the undisputed pivot choosing ministers, portfolios, and policies freely. In coalition governments, however, partners negotiate portfolios, Common Minimum Programmes, and policy vetoes, making the PM more of a consensus-builder while simultaneously expanding the President's discretionary role during hung parliaments.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why must Civil Servants be Politically Neutral?</span>
          <p><strong>Question:</strong> Explain the significance of permanent bureaucracy and UPSC neutrality in Indian democracy.</p>
          <p><strong>Model Answer:</strong> Elected governments change after elections, yet administration requires continuity and technical expertise. Merit-based recruitment via the <strong>Union Public Service Commission (UPSC)</strong> shields civil servants from political patronage ("spoils system"), ensuring that policies of any legitimately elected government are implemented impartially without fear or favour.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Presidential Election &amp; Impeachment</span>
          <p>The President serves a <strong>5-year term</strong>, elected indirectly by an electoral college of elected MPs and elected MLAs using PR-STV. Removal requires <strong>Impeachment</strong> solely for "violation of the Constitution" by a special majority of both Houses of Parliament.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Money Bills &amp; Reconsideration:</strong> The President CANNOT send a Money Bill back for reconsideration; it must be assented to.</li>
            <li><strong>Governor's Discretionary Scope:</strong> State Governors enjoy broader situational discretion than the President—including reserving certain state bills for presidential assent and reporting breakdown of constitutional machinery (Art. 356).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Under the 91st Constitutional Amendment Act (2003), the size of the Council of Ministers cannot exceed what percentage of the Lok Sabha's total strength?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "10%" },
            { id: "b", text: "15%" },
            { id: "c", text: "20%" },
            { id: "d", text: "25%" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The 91st Amendment capped the Union and State Councils of Ministers at 15% of the lower house's total membership.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following are genuine discretionary situations available to the President of India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Returning non-Money Bill cabinet advice once for reconsideration" },
            { id: "b", text: "Exercising a 'pocket veto' by withholding assent indefinitely without a time limit" },
            { id: "c", text: "Appointing a Prime Minister when no party has a clear majority in Lok Sabha" },
            { id: "d", text: "Vetoing a Money Bill passed by Lok Sabha" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The President has no power to reject or return a Money Bill, whereas returning advice once, pocket veto on ordinary bills, and hung-parliament PM selection are valid discretions.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which body recruits All-India Services (IAS and IPS) officers to ensure merit-based political neutrality?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Election Commission of India" },
            { id: "b", text: "Union Public Service Commission (UPSC)" },
            { id: "c", text: "NITI Aayog" },
            { id: "d", text: "Supreme Court Collegium" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "UPSC conducts competitive examinations independently under the Constitution to select IAS, IPS, and Central Services officers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: If a single Union Minister loses a no-confidence motion in Lok Sabha, only that minister resigns while the Prime Minister remains in office.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Collective responsibility (Art. 75(3)) means the entire Council of Ministers resigns together upon a vote of no-confidence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Legislature",
      description:
        "Book 1, Ch. 5 — Bicameral Parliament (Lok Sabha vs Rajya Sabha), law-making stages, Money vs Ordinary Bills, parliamentary control instruments, committees, and Anti-Defection Law.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Why Bicameralism?</h2>
        <p>Far from being a mere law-making factory, Parliament is the supreme arena of democratic representation, debate, financial scrutiny, and executive accountability. India adopted a <strong>bicameral</strong> national legislature comprising the directly elected <strong>Lok Sabha</strong> (House of the People, 543 elected seats, 5-year term) and the indirectly elected <strong>Rajya Sabha</strong> (Council of States, up to 250 members—elected by State MLAs plus 12 presidential nominees from literature, science, art, and social service).</p>
        <ul>
          <li>Explain why Rajya Sabha is a permanent house (1/3 members retire every 2 years, 6-year term) and why six Indian states also have bicameral legislatures (<em>Vidhan Parishads</em>).</li>
          <li>Compare special powers of Lok Sabha vs Rajya Sabha.</li>
          <li>Trace how a Bill becomes an Act, and examine Parliamentary Committees and the <strong>Anti-Defection Law</strong> (52nd Amendment).</li>
        </ul>

        <h2>2. Lok Sabha vs Rajya Sabha &amp; Types of Bills</h2>
        <table>
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Lok Sabha (Lower House)</th>
              <th>Rajya Sabha (Upper House)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Representation Principle</td>
              <td>Population-based territorial constituencies (equal value per vote)</td>
              <td>Asymmetrical federal representation (e.g., UP 31 seats vs Sikkim 1 seat, unlike US Senate's 2 per state)</td>
            </tr>
            <tr>
              <td>Money Bills (Art. 110)</td>
              <td><strong>Exclusive control:</strong> Can only be introduced in Lok Sabha; Speaker certifies Money Bill</td>
              <td>Cannot reject or amend; may only suggest recommendations within <strong>14 days</strong></td>
            </tr>
            <tr>
              <td>Control over Executive</td>
              <td>Council of Ministers is collectively responsible <strong>only</strong> to Lok Sabha (No-Confidence Motion)</td>
              <td>Can question, debate, and pass resolutions, but cannot remove the government</td>
            </tr>
            <tr>
              <td>Exclusive Powers</td>
              <td>Approves Demands for Grants &amp; Budget</td>
              <td><strong>Art. 249:</strong> Can authorise Parliament to legislate on State List items; <strong>Art. 312:</strong> Can create new All-India Services</td>
            </tr>
          </tbody>
        </table>

        <h3>How Parliament Controls the Executive &amp; Regulates Itself</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Instruments of Parliamentary Control</span>
          <ol>
            <li><strong>Deliberation &amp; Discussion:</strong> Question Hour (Starred/Unstarred questions), Zero Hour, Half-an-Hour Discussions, and Adjournment Motions expose government lapses publicly.</li>
            <li><strong>Approval or Refusal of Laws:</strong> Every Bill undergoes three readings, committee scrutiny, and passage by both Houses (with a <strong>Joint Sitting</strong> under Art. 108 resolving deadlocks on Ordinary Bills—where Lok Sabha's larger numbers prevail).</li>
            <li><strong>Financial Control:</strong> Budget presentation, Cut Motions, and Comptroller &amp; Auditor General (CAG) reports audited by the <strong>Public Accounts Committee</strong>.</li>
            <li><strong>No-Confidence Motion:</strong> The ultimate weapon forcing a government losing Lok Sabha majority to step down.</li>
          </ol>
        </div>

        <h2>3. Law-Making Stages &amp; Anti-Defection Law</h2>
        <p>Bills are classified as <strong>Government Bills</strong> (by Ministers) or <strong>Private Member's Bills</strong> (by any MP), and as Ordinary, Money, Financial, or Constitutional Amendment Bills. Standing Committees examine bills clause-by-clause away from partisan noise, strengthening legislative quality. Meanwhile, the <strong>52nd Amendment (1985 — Tenth Schedule)</strong>, tightened by the <strong>91st Amendment (2003)</strong>, disqualifies MPs/MLAs who disobey party whips, abstain against party direction, or switch parties—with the <strong>Presiding Officer (Speaker/Chairman)</strong> acting as adjudicating authority.</p>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Has the Indian Parliament declined in recent decades?</span>
          <p><strong>Question:</strong> Critically examine concerns over the declining effectiveness of Parliament and suggest remedies.</p>
          <p><strong>Model Answer:</strong> Critics cite shrinking sitting days, frequent walkouts/disruptions wiping out Question Hour, hasty passage of bills without committee referral, and absence of quorum. Strengthening the <strong>Department-related Standing Committees (24 committees)</strong>, granting opposition guaranteed agenda days, and reforming the Anti-Defection Law to allow conscience votes on non-confidence bills can revitalise parliamentary deliberation.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why did India adopt asymmetrical Rajya Sabha representation?</span>
          <p><strong>Question:</strong> Contrast India's Rajya Sabha seat allocation with the US Senate.</p>
          <p><strong>Model Answer:</strong> In the US Senate, every state gets 2 seats regardless of population—making Wyoming equal to California. India rejected strict equality because vast population differences (UP vs small North-Eastern states) could let tiny states outvote massive populations; hence Fourth Schedule seats reflect state population while ensuring every state has a voice.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">States with Bicameral Legislatures</span>
          <p>Only six Indian states currently maintain both a Legislative Assembly (<em>Vidhan Sabha</em>) and a Legislative Council (<em>Vidhan Parishad</em>): <strong>Andhra Pradesh, Bihar, Karnataka, Maharashtra, Telangana, and Uttar Pradesh</strong>.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>No Joint Sitting for Money or Constitutional Amendment Bills:</strong> Article 108 Joint Sittings apply <em>only</em> to Ordinary Bills (and non-Money Financial Bills), never to Money Bills or Art. 368 Amendment Bills!</li>
            <li><strong>Speaker's Certification Finality:</strong> Whether a Bill is a Money Bill is certified solely by the <strong>Speaker of Lok Sabha</strong>.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Within how many days must the Rajya Sabha return a Money Bill to the Lok Sabha with or without recommendations?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "7 days" },
            { id: "b", text: "14 days" },
            { id: "c", text: "30 days" },
            { id: "d", text: "6 months" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Rajya Sabha cannot amend or reject a Money Bill and must return it within 14 days, failing which it is deemed passed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Constitutional power belongs EXCLUSIVELY to the Rajya Sabha?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Passing a No-Confidence Motion against the Prime Minister" },
            { id: "b", text: "Introducing a Money Bill" },
            { id: "c", text: "Authorising Parliament to legislate on a State List matter (Art. 249) or creating a new All-India Service (Art. 312)" },
            { id: "d", text: "Certifying whether a bill is a Money Bill" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "As the Council of States, Rajya Sabha alone can pass resolutions under Art. 249 and Art. 312.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Parliament's functioning and rules:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Tenth Schedule (52nd Amendment, 1985) addresses disqualification on grounds of defection" },
            { id: "b", text: "A Joint Sitting under Article 108 can be summoned to pass a Constitutional Amendment Bill" },
            { id: "c", text: "One-third of Rajya Sabha members retire every two years, making it a permanent House" },
            { id: "d", text: "Twelve members of the Rajya Sabha are nominated by the President" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Constitutional Amendment Bills under Article 368 must be passed separately by both Houses; Joint Sittings do not apply to them.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In India, the Speaker of the Lok Sabha decides conclusively whether a Bill is a Money Bill.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Article 110(3) makes the Lok Sabha Speaker's decision final on Money Bill certification.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Judiciary",
      description:
        "Book 1, Ch. 6 — Independent integrated judiciary, appointment & removal of judges, Supreme Court jurisdictions (Original, Appellate, Advisory, Writ), PIL, Judicial Activism, and Judiciary-Parliament relationship.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Independence of Judiciary</h2>
        <p>To uphold the Rule of Law and protect individual rights against majoritarian or executive overreach, India established a single <strong>integrated judicial hierarchy</strong>—from Subordinate Courts and High Courts up to the apex <strong>Supreme Court of India</strong> (unlike the dual federal-state courts of the USA). Judicial independence means judges must decide disputes strictly by law without fear of executive retaliation or political favour.</p>
        <ul>
          <li>Identify constitutional safeguards ensuring judicial independence (security of tenure, high special-majority removal, fixed salaries charged on Consolidated Fund, ban on post-retirement practice).</li>
          <li>Distinguish the four jurisdictions of the Supreme Court: <strong>Original</strong>, <strong>Writ</strong>, <strong>Appellate</strong>, and <strong>Advisory</strong>.</li>
          <li>Evaluate <strong>Public Interest Litigation (PIL)</strong>, Judicial Activism, and the Judiciary-Parliament balance.</li>
        </ul>

        <h2>2. Supreme Court Jurisdictions &amp; Appointment</h2>
        <table>
          <thead>
            <tr>
              <th>Jurisdiction</th>
              <th>Article</th>
              <th>Scope &amp; Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Original Jurisdiction</strong></td>
              <td>Art. 131</td>
              <td>Exclusive authority over federal disputes: Centre vs State(s), or State vs State</td>
            </tr>
            <tr>
              <td><strong>Writ Jurisdiction</strong></td>
              <td>Art. 32</td>
              <td>Direct petitions for enforcement of Fundamental Rights (5 writs)</td>
            </tr>
            <tr>
              <td><strong>Appellate Jurisdiction</strong></td>
              <td>Art. 132–136</td>
              <td>Appeals from High Courts in civil, criminal, constitutional matters + Special Leave Petition (Art. 136)</td>
            </tr>
            <tr>
              <td><strong>Advisory Jurisdiction</strong></td>
              <td>Art. 143</td>
              <td>President seeks SC opinion on public importance/legal questions (opinion is <em>not binding</em> on President)</td>
            </tr>
          </tbody>
        </table>

        <h3>Collegium Appointment &amp; Removal Process</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Appointment, Tenure &amp; Impeachment Rules</span>
          <ul>
            <li><strong>Appointment (Collegium System):</strong> Under Articles 124 and 217, the President appoints judges "in consultation" with the Chief Justice of India (CJI). Following Supreme Court rulings (1993, 1998), the CJI recommends names jointly with the <strong>four senior-most SC judges</strong> (Collegium), preserving judicial primacy.</li>
            <li><strong>Removal:</strong> A Supreme Court or High Court judge can be removed only on proven <em>misbehaviour or incapacity</em> by an address of both Houses passed with a <strong>special majority</strong> (majority of total membership + 2/3 of members present and voting). Only one judge (Justice V. Ramaswami, 1991–93) ever faced a parliamentary vote—which failed.</li>
          </ul>
        </div>

        <h2>3. Judicial Review, PIL &amp; Judicial Activism</h2>
        <p><strong>Judicial Review</strong> allows the Supreme Court and High Courts to strike down any legislative statute or executive order that violates Fundamental Rights or exceeds federal legislative competence (Union/State Lists). Beginning in 1979–80 (e.g., <em>Hussainara Khatoon</em> on undertrial prisoners, led by Justices <strong>P.N. Bhagwati</strong> and <strong>V.R. Krishna Iyer</strong>), the Court relaxed traditional <em>locus standi</em> rules through <strong>Public Interest Litigation (PIL)</strong>—allowing public-spirited citizens or NGOs to file petitions (even via postcards!) for bonded labourers, pollution control, and prison reform.</p>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Benefits and Risks of Judicial Activism</span>
          <p><strong>Question:</strong> Assess both the positive contributions and potential pitfalls of Judicial Activism via PIL.</p>
          <p><strong>Model Answer:</strong> <em>Benefits:</em> PIL democratised access to justice for poor and marginalised citizens, enforced clean air (CNG buses in Delhi), banned custodial torture, and held corrupt officials accountable when the executive dragged its feet. <em>Risks:</em> Overburdened courts faced frivolous petitions, blurred the constitutional <strong>separation of powers</strong> by micro-managing executive policy (e.g., running municipal landfills or traffic rules), and risked judicial overreach without democratic accountability.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why can Parliament not discuss Judges' conduct?</span>
          <p><strong>Question:</strong> Explain how constitutional restrictions on legislative criticism protect judicial independence.</p>
          <p><strong>Model Answer:</strong> Under Articles 121 and 211, Parliament and State Legislatures cannot discuss the conduct of any Supreme Court or High Court judge in the discharge of duties except during a formal removal motion. Combined with immunity from contempt challenges and non-reducible salaries, judges are shielded from populist intimidation.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Judicial Structure Pyramid</span>
          <p><span class="note-formula">Supreme Court of India</span> (decisions binding on all courts, Art. 141) &rarr; <span class="note-formula">High Courts</span> (superintendence over state courts, Art. 226/227) &rarr; <span class="note-formula">District &amp; Sessions Courts</span> &rarr; <span class="note-formula">Subordinate / Magistrate Courts</span>.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Term "Judicial Review" not explicitly in Constitution:</strong> Though not named verbatim, Articles 13, 32, 131–136, and 226 firmly establish it!</li>
            <li><strong>Advisory Opinion (Art. 143) is NOT binding:</strong> Neither is the Supreme Court always forced to answer every question, nor is the President legally bound to accept the advice.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Disputes between the Government of India and one or more States fall under which jurisdiction of the Supreme Court?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Appellate Jurisdiction" },
            { id: "b", text: "Original Jurisdiction (Art. 131)" },
            { id: "c", text: "Advisory Jurisdiction (Art. 143)" },
            { id: "d", text: "Special Leave Jurisdiction (Art. 136)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Federal disputes between Union and States or between States lie exclusively within the Supreme Court's Original Jurisdiction under Article 131.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which two Supreme Court Justices pioneered Public Interest Litigation (PIL) in India during 1979–80?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Justice H.R. Khanna and Justice A.N. Ray" },
            { id: "b", text: "Justice P.N. Bhagwati and Justice V.R. Krishna Iyer" },
            { id: "c", text: "Justice B.N. Rau and Justice M. Hidayatullah" },
            { id: "d", text: "Justice J.S. Verma and Justice R.S. Pathak" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Justices V.R. Krishna Iyer and P.N. Bhagwati relaxed locus standi rules, launching PIL in cases like Hussainara Khatoon.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL constitutional provisions that protect the independence of the Indian Judiciary:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Salaries and allowances of judges cannot be reduced during their tenure except during Financial Emergency" },
            { id: "b", text: "Judges can be removed only by a special majority of both Houses on grounds of proven misbehaviour or incapacity" },
            { id: "c", text: "Retired Supreme Court judges are barred from pleading before any court in India" },
            { id: "d", text: "Parliament regularly debates day-to-day judicial conduct during Zero Hour" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Article 121 forbids parliamentary discussion of judges' judicial conduct except during a formal motion for removal.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under Article 143, the Supreme Court's advisory opinion is legally binding on the President of India.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Advisory opinions under Article 143 are consultative and not legally binding on the President.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Federalism",
      description:
        "Book 1, Ch. 7 — Federalism with a strong central government, Seventh Schedule (Union, State, Concurrent Lists), Centre-State conflicts, President's Rule (Art. 356), Sarkaria Commission, and Special Provisions (Art. 371).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; India's Quasi-Federal Model</h2>
        <p>Notice that Article 1 describes India not as a "Federation" but as a <strong>"Union of States"</strong>. Combining regional diversity with national unity after Partition, the framers built a <strong>federalism with a strong central government</strong>—recognising two tiers of elected governments, a written supreme Constitution, and an independent Supreme Court umpire, while giving the Union dominant fiscal, emergency, and legislative leverage.</p>
        <ul>
          <li>Classify subjects across the <strong>Union, State, and Concurrent Lists</strong> (Seventh Schedule).</li>
          <li>Analyse Centre-State friction points: Governor's role, <strong>Article 356 (President's Rule)</strong>, and fiscal distribution.</li>
          <li>Understand asymmetric federalism via <strong>Article 371</strong> provisions for North-Eastern and other states.</li>
        </ul>

        <h2>2. Division of Powers (Seventh Schedule)</h2>
        <table>
          <thead>
            <tr>
              <th>List</th>
              <th>Who Legislates?</th>
              <th>Key Subject Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Union List</strong> (~100 subjects)</td>
              <td>Union Parliament exclusively</td>
              <td>Defence, Atomic Energy, Foreign Affairs, Railways, Banking, Currency, Post &amp; Telegraph</td>
            </tr>
            <tr>
              <td><strong>State List</strong> (~61 subjects)</td>
              <td>State Legislatures normally</td>
              <td>Police, Public Health, Agriculture, Prisons, Local Government, Land</td>
            </tr>
            <tr>
              <td><strong>Concurrent List</strong> (~52 subjects)</td>
              <td>Both Union &amp; States (Union law prevails on conflict!)</td>
              <td>Education, Forests, Trade Unions, Marriage &amp; Divorce, Adulteration, Civil/Criminal Procedure</td>
            </tr>
            <tr>
              <td><strong>Residuary Powers</strong> (Art. 248)</td>
              <td>Union Parliament exclusively</td>
              <td>Cyber laws, E-commerce, subjects unmentioned in any list</td>
            </tr>
          </tbody>
        </table>

        <h3>Why India Built a Strong Centre &amp; Asymmetric Provisions</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Centralising Features &amp; Special Provisions</span>
          <ul>
            <li><strong>Boundary Redrawing (Art. 3):</strong> Parliament can alter state boundaries or create new states (e.g., Telangana 2014, reorganisation of J&amp;K 2019) by simple majority after seeking state assembly views.</li>
            <li><strong>Financial Dependence:</strong> Major elastic revenue taxes belong to the Centre (Income Tax, Customs, GST Council sharing), distributed via the <strong>Finance Commission</strong> (Art. 280).</li>
            <li><strong>Emergency &amp; Art. 356:</strong> During National Emergency (Art. 352) or President's Rule (Art. 356), federal division virtually turns unitary.</li>
            <li><strong>Special Provisions (Art. 371 to 371-J):</strong> Safeguard tribal customary laws and land rights in Nagaland (371A), Mizoram (371G), Assam, Manipur, Sikkim, etc., illustrating flexible asymmetric federalism.</li>
          </ul>
        </div>

        <h2>3. Centre-State Conflicts &amp; Judicial Remedies</h2>
        <p>From 1967 onwards, as non-Congress parties won state assemblies, opposition states demanded greater autonomy (e.g., 1977 West Bengal memo, Akali Dal Anandpur Sahib Resolution). The <strong>Sarkaria Commission (1983–88)</strong> urged neutral non-partisan Governors and sparing use of Article 356. Crucially, in the landmark <strong><em>S.R. Bommai v. Union of India</em> (1994)</strong> ruling, the Supreme Court held that Article 356 is subject to Judicial Review and an assembly's majority must be tested on the <strong>floor of the House</strong>, curbing arbitrary dismissal of elected state governments.</p>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Linguistic Reorganisation &amp; National Unity</span>
          <p><strong>Question:</strong> Did creating linguistic states weaken or strengthen Indian federalism?</p>
          <p><strong>Model Answer:</strong> Though early leaders feared linguistic states (States Reorganisation Commission, 1956) might spark separatism, accommodating Telugu, Marathi, Gujarati, and Punjabi identities actually <strong>strengthened</strong> unity. Administration became accessible in citizens' mother tongues, regional grievances found democratic channels, and federalism deepened into cooperative diversity.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Inter-State Water &amp; Border Disputes</span>
          <p><strong>Question:</strong> How does the Constitution resolve disputes between two Indian states?</p>
          <p><strong>Model Answer:</strong> Inter-state border claims (e.g., Maharashtra–Karnataka over Belgaum) and river disputes (Cauvery, Narmada) cannot be settled unilaterally. Under <strong>Article 262</strong>, Parliament sets up Inter-State Water Disputes Tribunals, while <strong>Article 263</strong> provides for an Inter-State Council to promote cooperative federalism.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">GST &amp; Cooperative Federalism</span>
          <p>The <strong>101st Constitutional Amendment (2016)</strong> created the <strong>Goods and Services Tax (GST) Council</strong>—challenging states and the Union to pool indirect tax sovereignty jointly on a consensus-driven federal council.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Education &amp; Forests shifted in 1976:</strong> Originally State List items, the 42nd Amendment moved Education and Forests into the <strong>Concurrent List</strong>!</li>
            <li><strong>Single Citizenship:</strong> Unlike the US (dual federal + state citizenship), India grants only single national citizenship.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which landmark Supreme Court judgment curbed the misuse of President's Rule (Article 356) by mandating floor-tests and judicial review?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Golaknath v. State of Punjab (1967)" },
            { id: "b", text: "S.R. Bommai v. Union of India (1994)" },
            { id: "c", text: "Minerva Mills v. Union of India (1980)" },
            { id: "d", text: "Indra Sawhney v. Union of India (1992)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In S.R. Bommai (1994), the SC declared Article 356 proclamations subject to judicial review and stressed testing majority on the assembly floor.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In India's Seventh Schedule, who holds legislative authority over 'Residuary Powers' such as cyber laws?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "State Legislatures" },
            { id: "b", text: "Union Parliament" },
            { id: "c", text: "Gram Sabhas" },
            { id: "d", text: "Supreme Court" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Under Article 248 (inspired by Canada), Residuary Powers belong exclusively to the Union Parliament.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL subjects placed under the Concurrent List of the Indian Constitution:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Education" },
            { id: "b", text: "Forests" },
            { id: "c", text: "Defence and Foreign Affairs" },
            { id: "d", text: "Marriage, Divorce and Trade Unions" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Defence and Foreign Affairs are exclusively Union List subjects; Education, Forests, Marriage/Divorce, and Trade Unions are Concurrent.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Unlike the United States, Indian states do not have separate state constitutions or dual citizenship.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. India has a single integrated Constitution and single national citizenship.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Local Governments",
      description:
        "Book 1, Ch. 8 — Evolution of Panchayati Raj (Balwantrai Mehta, P.K. Thungon), 73rd (Rural) and 74th (Urban) Constitutional Amendments, Three-Tier structure, 1/3 women's reservation, PESA 1996, and SEC/SFC.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Grassroots Democracy</h2>
        <p>True democracy cannot flourish solely in New Delhi or state capitals; citizens must participate in decisions affecting their own villages, wards, water supply, and schools. After Gandhiji's vision of <em>Gram Swaraj</em> and early Community Development programmes (1952), constitutional backing arrived via the landmark <strong>73rd and 74th Constitutional Amendments (1992, effective 1993)</strong>—transforming India into a three-tier federal democracy with over 32 lakh elected local representatives.</p>
        <ul>
          <li>Trace the path from the <strong>Balwantrai Mehta Committee</strong> to the <strong>P.K. Thungon Committee (1989)</strong>.</li>
          <li>Master the mandatory provisions of the <strong>73rd Amendment</strong> (Part IX, 11th Schedule) and <strong>74th Amendment</strong> (Part IX-A, 12th Schedule).</li>
          <li>Evaluate achievements (women's empowerment) and persisting bottlenecks (the 3 Fs: Funds, Functions, Functionaries).</li>
        </ul>

        <h2>2. Comparing the 73rd and 74th Amendments</h2>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>73rd Amendment (Panchayati Raj — Rural)</th>
              <th>74th Amendment (Nagarpalikas — Urban)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Constitutional Part &amp; Schedule</td>
              <td>Part IX; <strong>Eleventh Schedule</strong> (<strong>29 subjects</strong>: agriculture, minor irrigation, rural roads, primary schools)</td>
              <td>Part IX-A; <strong>Twelfth Schedule</strong> (<strong>18 subjects</strong>: urban planning, sanitation, fire services, slum improvement)</td>
            </tr>
            <tr>
              <td>Structure</td>
              <td>Three-tier: <strong>Gram Panchayat</strong> (village), <strong>Mandal/Block Samiti</strong> (skipped if pop &lt; 20 lakh), <strong>Zilla Parishad</strong> (district)</td>
              <td><strong>Nagar Panchayat</strong> (transitional), <strong>Municipal Council</strong> (small towns), <strong>Municipal Corporation</strong> (big cities)</td>
            </tr>
            <tr>
              <td>Direct Democracy</td>
              <td><strong>Gram Sabha</strong> (all registered adult voters in the village)</td>
              <td>Ward Committees in cities with population &ge; 3 lakh</td>
            </tr>
            <tr>
              <td>Reservations</td>
              <td><strong>1/3 seats reserved for women</strong> (several states raised to 50%); SC/ST proportional to population; OBC optional</td>
              <td>Same: <strong>1/3 seats for women</strong> (including chairperson posts) + SC/ST proportional reservation</td>
            </tr>
            <tr>
              <td>Tenure &amp; Elections</td>
              <td>5-year fixed term; fresh elections within <strong>6 months</strong> if dissolved early; conducted by independent <strong>State Election Commission</strong></td>
              <td>Same: 5-year term; 6-month re-election rule; State Election Commission &amp; State Finance Commission</td>
            </tr>
          </tbody>
        </table>

        <h3>PESA Act (1996) &amp; Fiscal Decentralisation</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Special Tribal Safeguards &amp; State Finance Commissions</span>
          <ul>
            <li><strong>PESA (1996):</strong> The <em>Panchayats (Extension to Scheduled Areas) Act</em> extended 73rd Amendment powers to Fifth Schedule tribal areas while protecting traditional Gram Sabhas' control over community resources, minor forest produce, and land alienation.</li>
            <li><strong>State Finance Commission (Art. 243-I):</strong> Appointed every <strong>5 years</strong> by each state to review local bodies' financial health and recommend revenue sharing between state and local governments.</li>
          </ul>
        </div>

        <h2>3. Solved Board Questions &amp; Assessment</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Impact of Women's Reservation in Local Bodies</span>
          <p><strong>Question:</strong> Assess how the 73rd and 74th Amendments transformed women's political participation in India.</p>
          <p><strong>Model Answer:</strong> Over <strong>13–14 lakh women</strong> now hold elected seats in Panchayats and Municipalities—including Sarpanch and Mayor roles—building grassroots leadership and shifting budgets toward drinking water, sanitation, and primary schooling. While proxy control ("Sarpanch Pati") persists in some regions, successive terms have steadily increased women's independent confidence and voice.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why do Local Bodies remain weak in many states?</span>
          <p><strong>Question:</strong> Explain the "3 Fs" problem limiting Panchayati Raj effectiveness.</p>
          <p><strong>Model Answer:</strong> Although the 11th and 12th Schedules list 29 and 18 subjects respectively, transferring real powers remains discretionary with State Governments. Many states fail to devolve genuine <strong>Functions</strong>, adequate independent <strong>Funds</strong> (local bodies generate under 5–10% of their own revenue, depending on tied state/central grants), and administrative <strong>Functionaries</strong> (staff answer to state departments rather than the Sarpanch).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Lord Ripon &amp; Early Milestones</span>
          <p>Viceroy <strong>Lord Ripon (1882)</strong> initiated elected local boards ("Magna Carta of Local Self-Government"). Later, <strong>Rajasthan (Nagaur, 2 Oct 1959)</strong> and Andhra Pradesh became the first states to launch Panchayati Raj after the Balwantrai Mehta report.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>State Election Commissioner vs ECI:</strong> Local body elections are conducted by the <strong>State Election Commission</strong> (Art. 243K), NOT the central Election Commission of India!</li>
            <li><strong>Gram Panchayat vs Gram Sabha:</strong> Gram Sabha is the entire body of adult village voters; Gram Panchayat is the small elected executive council.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "How many functional items are listed in the Eleventh Schedule (Panchayats) and Twelfth Schedule (Municipalities) respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "18 and 29" },
            { id: "b", text: "29 and 18" },
            { id: "c", text: "25 and 15" },
            { id: "d", text: "32 and 22" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Eleventh Schedule (73rd Amendment) lists 29 rural subjects, and the Twelfth Schedule (74th Amendment) lists 18 urban subjects.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who conducts elections to Panchayats and Municipalities in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Election Commission of India" },
            { id: "b", text: "State Election Commission" },
            { id: "c", text: "District Collector independently" },
            { id: "d", text: "State Legislative Assembly Speaker" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Under Articles 243K and 243ZA, an independent State Election Commission conducts all local rural and urban elections.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL mandatory provisions introduced by the 73rd Constitutional Amendment Act (1992):",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "At least one-third of all seats and chairperson positions reserved for women" },
            { id: "b", text: "Mandatory fresh elections within 6 months if a Panchayat is dissolved early" },
            { id: "c", text: "Constitution of a State Finance Commission every 5 years" },
            { id: "d", text: "Mandatory 27% reservation for OBCs across all Indian states" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Women's 1/3 reservation, 6-month re-election, and 5-yearly SFC are mandatory; OBC reservation was left voluntary for state legislatures.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: A state with a population under 20 lakh may skip establishing the intermediate block-level Panchayat tier.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Article 243B allows states with population not exceeding 20 lakhs to omit the intermediate Panchayat tier.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Constitution as a Living Document",
      description:
        "Book 1, Ch. 9 — Why constitutions need flexibility and stability; three amendment procedures (Simple, Art. 368 Special, Special + Half of States), major amendments (42nd, 44th, 73rd/74th), and Kesavananda Bharati (1973) Basic Structure Doctrine.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Flexibility Meets Rigidity</h2>
        <p>Unlike rigid constitutions that shatter under changing times (France had multiple republics, USSR dissolved in 1991) or overly flexible texts easily hijacked by transient majorities, India's Constitution behaves like a <strong>"living document"</strong>. Over 100 amendments since 1950 have kept it responsive to social change while preserving its democratic core through the Supreme Court's <strong>Basic Structure Doctrine</strong>.</p>
        <ul>
          <li>Compare the three ways India's Constitution can be amended.</li>
          <li>Categorise India's amendments into technical, political-consensus, and controversial/judicial-clash amendments.</li>
          <li>Explain the landmark <span class="note-formula">Kesavananda Bharati (1973)</span> ruling and how judicial interpretation itself evolves the Constitution.</li>
        </ul>

        <h2>2. Three Modes of Constitutional Amendment</h2>
        <table>
          <thead>
            <tr>
              <th>Amendment Method</th>
              <th>Requirement</th>
              <th>Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Simple Majority</strong> (Outside Art. 368)</td>
              <td>&gt;50% of members present &amp; voting in each House (like ordinary law)</td>
              <td>Admitting/reorganising states (Art. 2–3), Citizenship laws, Parliamentary salaries, Abolition/creation of Vidhan Parishad</td>
            </tr>
            <tr>
              <td><strong>2. Special Majority</strong> (Art. 368)</td>
              <td>Majority of <strong>total membership</strong> of each House AND <strong>&ge;2/3 of members present &amp; voting</strong> (separately in both Houses, NO Joint Sitting!)</td>
              <td>Fundamental Rights, DPSPs, most constitutional provisions</td>
            </tr>
            <tr>
              <td><strong>3. Special Majority + Ratification by &ge;50% State Legislatures</strong> (Art. 368)</td>
              <td>Special majority in Parliament + simple majority approval in at least half of all State Assemblies</td>
              <td>Federal provisions: Election of President, Union/State Executive powers, Supreme/High Courts, 7th Schedule Lists, Art. 368 itself</td>
            </tr>
          </tbody>
        </table>

        <h3>Landmark Amendments &amp; Kesavananda Bharati (1973)</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Basic Structure Doctrine &amp; Key Amendments</span>
          <ul>
            <li><strong>The 42nd Amendment (1976):</strong> Enacted during the Emergency, this "Mini-Constitution" added <em>Socialist, Secular, Integrity</em> to the Preamble, inserted Fundamental Duties, curtailed Judicial Review, and extended Lok Sabha tenure to 6 years.</li>
            <li><strong>The 43rd &amp; 44th Amendments (1977–78):</strong> Restored judicial powers, returned Lok Sabha term to 5 years, made Emergency rules stricter ("armed rebellion" instead of "internal disturbance"), and shifted Property out of Fundamental Rights.</li>
            <li><strong>Kesavananda Bharati v. State of Kerala (1973):</strong> By a 7–6 bench, the Supreme Court held that while Parliament can amend <em>any</em> part of the Constitution (including Fundamental Rights) under Article 368, it <strong>cannot alter or destroy the "Basic Structure"</strong> (Supremacy of Constitution, Democracy, Secularism, Federalism, Judicial Review, Separation of Powers).</li>
          </ul>
        </div>

        <h2>3. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why didn't India copy the US Referendum or High Threshold?</span>
          <p><strong>Question:</strong> Why did India's framers deliberately avoid overly difficult amendment rules like the USA (which saw only 27 amendments in 230+ years)?</p>
          <p><strong>Model Answer:</strong> The framers anticipated rapid post-independence transformation—agrarian reform, linguistic states, Panchayati Raj, and affirmative action. Requiring 3/4 states or national referendums for every change would have caused gridlock and potential revolutionary rupture. Simultaneously, requiring special majorities (and state ratification for federal issues) prevented any ruling party without broad consensus from tampering casually.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Living Document through Judicial Interpretation</span>
          <p><strong>Question:</strong> How does the Judiciary transform the Constitution without a single formal amendment?</p>
          <p><strong>Model Answer:</strong> Through progressive interpretation, the Supreme Court has infused new life into original text—expanding Article 21 ("Right to Life") to include clean environment, education, privacy, and dignity; evolving the Basic Structure Doctrine (1973); and applying creamy-layer limits in <em>Indra Sawhney</em> (1992). Thus, both Parliament and Judiciary act as co-custodians of the living charter.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Two-Thirds + Absolute Majority Arithmetic</span>
          <p>In a 543-member Lok Sabha, a special majority requires at least <span class="note-formula">272</span> affirmative votes (majority of total strength) <strong>AND</strong> at least 2/3 of those present and voting! If 300 MPs attend and vote, 2/3 is 200—yet 272 is still mandatory because absolute majority &gt; 200!</p>
        </div>

        <h2>4. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>President MUST assent to Amendment Bills:</strong> Under the 24th Amendment (1971), the President cannot veto or return a Constitutional Amendment Bill!</li>
            <li><strong>No Constitutional Convention or Referendum in India:</strong> Unlike Switzerland or Australia, Indian amendments never go to a public referendum.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which landmark 1973 Supreme Court judgment established the 'Basic Structure Doctrine' limiting Parliament's amending power?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A.K. Gopalan v. State of Madras" },
            { id: "b", text: "Kesavananda Bharati v. State of Kerala" },
            { id: "c", text: "Maneka Gandhi v. Union of India" },
            { id: "d", text: "Minerva Mills v. Union of India" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In Kesavananda Bharati (1973), a 13-judge bench ruled that Parliament cannot destroy the Basic Structure of the Constitution under Art. 368.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which type of Constitutional Amendment requires both a Special Majority in Parliament AND ratification by at least half of all State Legislatures?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Changing the name or boundary of an existing state" },
            { id: "b", text: "Altering Seventh Schedule Legislative Lists or the method of Presidential election" },
            { id: "c", text: "Modifying Parliamentary salaries" },
            { id: "d", text: "Revising Fundamental Duties" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Amendments affecting federal distribution (7th Schedule, Presidential election, Supreme Court, Art. 368) require state ratification.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about amending India's Constitution:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Constitutional Amendment Bills under Art. 368 cannot be resolved via a Joint Sitting" },
            { id: "b", text: "The President is bound to give assent to a Constitutional Amendment Bill passed by Parliament" },
            { id: "c", text: "Simple-majority changes under Articles 2 and 3 are not treated as amendments under Article 368" },
            { id: "d", text: "Every amendment in India must be approved in a nationwide voter referendum" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "India's Constitution does not provide for a popular referendum for amendments.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The 42nd Constitutional Amendment (1976) is often dubbed the 'Mini-Constitution' because of its sweeping Emergency-era changes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Enacted during the Emergency, the 42nd Amendment altered the Preamble, Fundamental Duties, Judicial powers, and federal balance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Philosophy of the Constitution",
      description:
        "Book 1, Ch. 10 — Moral vision behind India's Constitution; Liberal-Individualism, Social Justice, Community Rights, Asymmetric Federalism, Procedural Achievements, and Criticisms.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Political Philosophy Approach</h2>
        <p>Why study constitutional philosophy rather than treating the Constitution purely as a lawyers' manual? Because every clause rests on moral principles—such as <strong>freedom of conscience</strong>, <strong>social justice</strong>, and <strong>respect for diversity</strong>—debated passionately in the Constituent Assembly. Understanding this philosophy helps citizens judge contemporary laws against the Preamble's enduring ideals of Justice, Liberty, Equality, and Fraternity.</p>
        <ul>
          <li>Identify the core ideological pillars of India's Constitution (Individual Freedom, Social Justice, Diversity/Minority Rights, Indian Secularism, Universal Franchise).</li>
          <li>Evaluate India's distinctive model of <strong>Principled Distance Secularism</strong> vs Western strict separation.</li>
          <li>Examine both procedural achievements and major criticisms (unwieldy size, unrepresentative assembly claim, Western alienness).</li>
        </ul>

        <h2>2. Five Philosophical Pillars of the Indian Constitution</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Value Architecture (Rajeev Bhargava Framework)</span>
          <ol>
            <li><strong>Individual Freedom:</strong> Rooted in Rammohan Roy's defence of press liberty and the freedom struggle, protecting expression, association, and conscience (Art. 19, 21).</li>
            <li><strong>Social Justice without Abandoning Liberalism:</strong> Classical Western liberalism opposed state intervention; Indian constitutionalism linked individual liberty to <em>affirmative action</em> (SC/ST/OBC reservations, Art. 15(4), 16(4)) to dismantle centuries of caste oppression.</li>
            <li><strong>Respect for Diversity &amp; Community Rights:</strong> Rather than enforcing cultural assimilation, India recognised community-based educational and linguistic rights (Art. 29–30).</li>
            <li><strong>Indian Secularism ("Principled Distance"):</strong> Unlike Western strict non-interference, the Indian state maintains <em>principled distance</em>—neither establishing a state religion nor staying blind to religious oppression (thus banning untouchability and reforming personal laws, while subsidising minority schools equally).</li>
            <li><strong>Universal Franchise &amp; Federalism:</strong> Granting every adult citizen—regardless of wealth, gender, or literacy—one equal vote in 1950 was a revolutionary leap ahead of many European democracies.</li>
          </ol>
        </div>

        <h2>3. Answering Major Criticisms of the Constitution</h2>
        <table>
          <thead>
            <tr>
              <th>Criticism</th>
              <th>Philosophical Counter-Response</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>"Unwieldy &amp; Overly Long"</strong></td>
              <td>Size includes detailed state-level administration, minority safeguards, and federal rules in ONE charter—preventing ambiguity (unlike US states having separate constitutions)</td>
            </tr>
            <tr>
              <td><strong>"Unrepresentative Assembly"</strong></td>
              <td>Though indirectly elected, every social voice—Dalits, tribals, women, religious minorities, socialists, conservatives—debated publicly across 166 days</td>
            </tr>
            <tr>
              <td><strong>"Alien / Un-Indian"</strong></td>
              <td>Far from blind Western copying, borrowed tools were transformed to serve indigenous struggles (e.g., social justice, Gandhian Panchayats, community dignity)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — How does Indian Secularism differ from Western Secularism?</span>
          <p><strong>Question:</strong> Explain the concept of "Principled Distance" in Indian constitutional secularism.</p>
          <p><strong>Model Answer:</strong> Western (especially American/French) secularism treats religion purely as a private matter separated by a "wall" from the state. In multi-religious India, public religious practices (such as caste exclusion in temples) directly affected citizens' equal dignity. Therefore, Indian secularism grants equal respect to all faiths (<em>Sarva Dharma Sambhava</em>) while allowing the state to intervene constructively—either to reform oppressive practices (abolishing untouchability) or to protect minority institutions—guided strictly by freedom and equality.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Procedural Achievements of India's Constitution</span>
          <p><strong>Question:</strong> What are the two primary "procedural achievements" highlighted in NCERT Chapter 10?</p>
          <p><strong>Model Answer:</strong> First, <strong>Faith in Political Deliberation</strong>—showing willingness to revise earlier rigid stances through reasoned debate and inclusiveness rather than coercion. Second, <strong>Spirit of Compromise and Accommodation</strong>—valuing consensus over narrow majoritarian triumph when fundamental values collide.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Limitation — Socio-Economic Rights in Part IV</span>
          <p>A genuine limitation noted by NCERT is that socio-economic rights (right to work, living wage, free healthcare) were placed in non-justiciable Directive Principles rather than enforceable Fundamental Rights due to scarce 1950 fiscal resources—leaving their realisation dependent on political will and judicial activism.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>No "Religious-Free" Secularism:</strong> Indian secularism is <em>not</em> anti-religious; it rejects theocracy and religious favouritism while protecting religious freedom for all.</li>
            <li><strong>Universal Adult Suffrage predated independence ideals:</strong> Demanded since the 1928 Motilal Nehru Report and 1931 Karachi Resolution.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which phrase best describes the relationship between the Indian State and religion in Indian constitutional philosophy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Strict non-interference wall regardless of social evils" },
            { id: "b", text: "Principled distance allowing intervention for equality and social reform" },
            { id: "c", text: "Theocratic preference for the majority faith" },
            { id: "d", text: "Total ban on all religious festivals and institutions" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Indian secularism follows 'principled distance'—maintaining state neutrality while intervening when needed to abolish caste oppression or protect minority rights.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why did India's framers combine Individual Liberalism with group-based Social Justice (reservations)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To weaken individual Fundamental Rights" },
            { id: "b", text: "Because historical caste and tribal inequalities prevented formal equality alone from ensuring fair opportunity" },
            { id: "c", text: "Because Western constitutions already practised caste-based reservations" },
            { id: "d", text: "To abolish the Supreme Court's authority" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Formal equality alone cannot uplift communities oppressed for centuries; affirmative action makes liberty meaningful for all.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL core philosophical features of the Indian Constitution highlighted in NCERT Chapter 10:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Universal Adult Franchise adopted at independence" },
            { id: "b", text: "Recognition of minority cultural and educational community rights" },
            { id: "c", text: "Asymmetric federal provisions respecting regional diversity (e.g., Art. 371)" },
            { id: "d", text: "Making socio-economic DPSPs directly enforceable as Fundamental Rights in 1950" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Socio-economic rights were placed in non-justiciable Directive Principles (Part IV), which NCERT notes as a key limitation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The demand for Universal Adult Suffrage in India had already been articulated in the 1928 Motilal Nehru Report before independence.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Indian nationalist consensus supported universal suffrage decades prior to the Constituent Assembly.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Political Theory: An Introduction",
      description:
        "Book 2, Ch. 11 — What is Politics vs Political Theory? Key thinkers (Socrates, Aristotle, Rousseau, Marx, Gandhi, Ambedkar), why ordinary citizens study political theory, and applying concepts to real life.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; What Is Politics?</h2>
        <p>Many people dismiss politics as dirty power-brokering, corruption, or empty election slogans. Yet <strong>Mahatma Gandhi</strong> observed that politics envelops us like the coils of a snake—we cannot escape it, so we must wrestle with it. At its core, <strong>politics</strong> is the collective process through which societies negotiate conflicting interests, decide how public resources are distributed, and hold governments accountable. <strong>Political Theory</strong> systematically examines the foundational values—freedom, equality, justice, rights, secularism—that shape laws and institutions.</p>
        <ul>
          <li>Distinguish cynical power manipulation from constructive democratic politics.</li>
          <li>Trace contributions of classic thinkers: <strong>Socrates, Plato, Aristotle, Rousseau, Marx, Gandhi, and Ambedkar</strong>.</li>
          <li>Explain why Political Theory matters not only to politicians and judges, but to every citizen.</li>
        </ul>

        <h2>2. Thinkers, Ideas &amp; Why Study Political Theory?</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Practical Reasons to Study Political Theory</span>
          <ol>
            <li><strong>Conceptual Clarity for Future Professions:</strong> Lawyers, bureaucrats, journalists, teachers, and citizens all use terms like "rights," "secularism," or "equality"—political theory teaches precise meaning beyond slogans.</li>
            <li><strong>Training in Rational Public Debate:</strong> Just as mathematics trains logical deduction, political theory equips us to examine hidden prejudices and defend opinions with reasoned arguments rather than shouting.</li>
            <li><strong>Testing New Realities:</strong> Rapid technological shifts (internet surveillance, AI privacy, climate justice) generate novel dilemmas requiring reinterpretation of constitutional ideals.</li>
            <li><strong>Awareness of Rights &amp; Duties:</strong> Empowers citizens to recognise systemic injustice (caste, patriarchy, censorship) and participate responsibly in civic life.</li>
          </ol>
        </div>

        <h2>3. Landmark Thinkers &amp; Enduring Questions</h2>
        <table>
          <thead>
            <tr>
              <th>Thinker</th>
              <th>Core Political Concept</th>
              <th>Key Work / Contribution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Socrates &amp; Plato</strong> (Ancient Greece)</td>
              <td>Rational inquiry into Justice</td>
              <td><em>The Republic</em> (Plato portrays Socrates questioning conventional power)</td>
            </tr>
            <tr>
              <td><strong>Aristotle</strong></td>
              <td>Human as a "political animal"</td>
              <td>Classified constitutions; analysed citizenship and civic virtue</td>
            </tr>
            <tr>
              <td><strong>Jean-Jacques Rousseau</strong></td>
              <td>Popular Sovereignty &amp; General Will</td>
              <td>Argued freedom is a fundamental right; inspired French Revolution</td>
            </tr>
            <tr>
              <td><strong>Karl Marx</strong></td>
              <td>Class struggle &amp; Economic Equality</td>
              <td>Showed formal political equality is incomplete without ending economic exploitation</td>
            </tr>
            <tr>
              <td><strong>Mahatma Gandhi &amp; Dr. B.R. Ambedkar</strong></td>
              <td><em>Swaraj</em> &amp; Annihilation of Caste</td>
              <td>Gandhi (<em>Hind Swaraj</em>) linked self-rule to moral restraint; Ambedkar demanded social democracy alongside political democracy</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Conceptual Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Should Political Science be value-free like Physics?</span>
          <p><strong>Question:</strong> How does Political Theory differ from natural sciences like Chemistry or Mathematics?</p>
          <p><strong>Model Answer:</strong> In Geometry, a triangle has one universal definition. In Political Theory, concepts like "equality" or "freedom" deal with human beings and conflicting moral aspirations—so definitions evolve through social struggle (e.g., expanding equality from "free adult males" to women, workers, and marginalised castes). Thus political theory engages with both empirical facts and normative values ("what ought to be").</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Everyday Politics Beyond Elections</span>
          <p><strong>Question:</strong> Give two examples proving that politics operates in society outside legislatures and political parties.</p>
          <p><strong>Model Answer:</strong> (1) Residents' Welfare Associations campaigning for clean municipal water or street lighting engage in local collective bargaining; (2) Workers forming unions for minimum wages or students protesting unfair fee hikes negotiate power relations—demonstrating that wherever public decisions affect shared life, politics is present.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Socratic Method</span>
          <p>Socrates demonstrated in 5th-century BCE Athens that questioning conventional wisdom exposes contradictions—proving that critical political thinking is essential for an examined, democratic life.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Politics != Party Politicking:</strong> Political manipulation is only a distorted fraction; constructive politics creates laws, welfare, and conflict resolution.</li>
            <li><strong>Constitutional Debates Are Political Theory in Action:</strong> India's Constituent Assembly debates directly drew upon thinkers from Rousseau and Mill to Gandhi and Ambedkar.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who authored 'Hind Swaraj' (1909), arguing that genuine self-rule requires moral self-discipline rather than merely replacing British rulers with Indian rulers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Karl Marx" },
            { id: "b", text: "Mahatma Gandhi" },
            { id: "c", text: "Jean-Jacques Rousseau" },
            { id: "d", text: "Aristotle" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Mahatma Gandhi wrote Hind Swaraj in 1909, defining Swaraj as self-mastery and moral autonomy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statement explains why concepts in Political Theory (like Equality or Freedom) have multiple interpretations unlike mathematical definitions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Political theorists never read each other's books" },
            { id: "b", text: "Human relationships and moral values evolve continuously with historical contexts and social struggles" },
            { id: "c", text: "Political Theory relies strictly on laboratory experiments" },
            { id: "d", text: "Constitutions forbid defining political terms clearly" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Unlike static geometrical objects, political concepts address lived human values and evolving social struggles.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid reasons why ordinary citizens benefit from studying Political Theory:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It helps citizens articulate reasoned arguments in public debates" },
            { id: "b", text: "It clarifies constitutional ideals like rights, secularism, and justice" },
            { id: "c", text: "It helps evaluate emerging challenges like digital privacy and environmental policy" },
            { id: "d", text: "It guarantees a seat in the Union Cabinet" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Political theory sharpens civic reasoning, conceptual clarity, and policy judgement for all citizens.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Dr. B.R. Ambedkar argued that Scheduled Castes must be recognised as a minority requiring special constitutional safeguards.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Ambedkar vigorously argued for constitutional protections and social equality for marginalised castes.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Freedom",
      description:
        "Book 2, Ch. 12 — Two dimensions of Freedom (absence of constraints + self-expression), Nelson Mandela & Aung San Suu Kyi, Swaraj, J.S. Mill's Harm Principle, Negative vs Positive Liberty, and Freedom of Expression.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Ideal of Freedom</h2>
        <p>Countless movements—from Nelson Mandela's 28-year struggle against apartheid (<em>Long Walk to Freedom</em>) to Aung San Suu Kyi's defence of "freedom from fear"—show humanity's thirst for <strong>liberty</strong>. Freedom has two intertwined aspects: (1) the <strong>absence of external constraints</strong> (coercion, arbitrary imprisonment) and (2) expanding conditions where individuals can develop their creativity, talents, and reasoned choices.</p>
        <ul>
          <li>Explain why societies need justifiable constraints while rejecting authoritarian control.</li>
          <li>Apply <strong>John Stuart Mill's Harm Principle</strong> to distinguish self-regarding from other-regarding actions.</li>
          <li>Contrast <strong>Negative Liberty</strong> ("freedom from") and <strong>Positive Liberty</strong> ("freedom to") and evaluate limits on free speech.</li>
        </ul>

        <h2>2. Negative vs Positive Liberty &amp; J.S. Mill's Harm Principle</h2>
        <table>
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Negative Liberty</th>
              <th>Positive Liberty</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Core Question</td>
              <td><em>"Over what area am I left free from external interference?"</em></td>
              <td><em>"Who governs me / what conditions enable me to realise my potential?"</em></td>
            </tr>
            <tr>
              <td>Focus</td>
              <td>Defends an inviolable private sphere ("minimum area of non-interference") against state/society</td>
              <td>Focuses on material, educational, and social enabling conditions (food, healthcare, schooling, self-rule)</td>
            </tr>
            <tr>
              <td>Thinkers &amp; Risks</td>
              <td>Isaiah Berlin, Classical Liberals — risk of ignoring poverty/exploitation if state does nothing</td>
              <td>Rousseau, T.H. Green, Gandhi (<em>Swaraj</em>) — risk of authoritarian regimes claiming "they know what's truly good for you"</td>
            </tr>
          </tbody>
        </table>

        <h3>J.S. Mill's Harm Principle (On Liberty, 1859)</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Self-Regarding vs Other-Regarding Actions</span>
          <p>Mill famously proposed: <em>"The sole end for which mankind are warranted in interfering with the liberty of action of any of their number is self-protection."</em></p>
          <ul>
            <li><strong>Self-Regarding Actions:</strong> Consequences affect only the individual actor (e.g., choice of clothing, reading, personal diet)—state/society should <strong>never</strong> coerce here.</li>
            <li><strong>Other-Regarding Actions:</strong> Actions that cause <em>serious, tangible harm</em> to others (e.g., drunk driving, hate violence, industrial pollution)—justifying legal restraint.</li>
            <li><strong>Reasonable vs Minor Annoyance:</strong> Mill warned against banning lifestyles or opinions merely because a majority finds them offensive; minor irritations merit social disapproval, not police punishment!</li>
          </ul>
        </div>

        <h2>3. Freedom of Expression &amp; Censorship</h2>
        <p>Voltaire's famous maxim—<em>"I disapprove of what you say, but I will defend to the death your right to say it"</em>—captures why free speech is vital even for unpopular views. In <em>On Liberty</em>, J.S. Mill gave four arguments for protecting dissenting ideas: (1) No idea is completely false—it may hold a grain of truth; (2) Truth emerges only through vigorous clash of opposing views; (3) Unchallenged truth ossifies into dead dogma; (4) Today's heresy may be tomorrow's accepted wisdom. Still, democracies impose narrow, proportional <strong>reasonable restrictions</strong> (e.g., incitement to violence, defamation, national security) rather than casual censorship.</p>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Applying Mill's Harm Principle to Loud Music</span>
          <p><strong>Question:</strong> Should playing loud DJ music at 2:00 AM inside one's apartment be protected as "self-regarding freedom"?</p>
          <p><strong>Model Answer:</strong> No. While choosing one's music genre is self-regarding, blasting high-decibel noise at night causes direct sleep deprivation and health harm to neighbours—making it an <strong>other-regarding action</strong> causing serious harm, hence justifiably regulated by noise ordinances.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — What is Gandhi's concept of Swaraj?</span>
          <p><strong>Question:</strong> Distinguish <em>Swaraj</em> as national independence from Gandhi's deeper philosophical meaning.</p>
          <p><strong>Model Answer:</strong> Literally <em>Swa</em> (self) + <em>Raj</em> (rule), <strong>Swaraj</strong> meant both political independence from British colonial rule and personal self-mastery over greed, hatred, and fear. True freedom flourishes when individuals exercise moral responsibility toward community welfare rather than unbridled selfishness.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Why Censorship Is a Slippery Slope</span>
          <p>Banning films or books (e.g., Deepa Mehta's film controversy or Salman Rushdie's/Aubrey Menen's bans cited in NCERT) quickly becomes habitual: once governments gain power to silence art over minor hurt feelings, critical journalism and minority voices are suppressed next.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Constraints != Lack of Freedom:</strong> Traffic lights or anti-monopoly laws restrict chaos so that everyone enjoys greater safe mobility—only arbitrary, unjust constraints destroy freedom.</li>
            <li><strong>Negative and Positive Liberty are Complementary:</strong> Without free speech (Negative) and quality education/health (Positive), genuine human flourishing is impossible.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "According to John Stuart Mill's 'Harm Principle', when is society or the state justified in restricting an individual's liberty?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Whenever the majority dislikes the individual's lifestyle or opinions" },
            { id: "b", text: "Only to prevent serious harm to other people (other-regarding actions)" },
            { id: "c", text: "Whenever an individual makes a poor personal financial decision" },
            { id: "d", text: "Only during wartime" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Mill argued self-regarding actions must remain free; coercion is warranted solely to prevent serious harm to others.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pair of thinkers/leaders matches their famous work on Freedom?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Nelson Mandela — Long Walk to Freedom; Aung San Suu Kyi — Freedom from Fear" },
            { id: "b", text: "J.S. Mill — Das Kapital; Karl Marx — On Liberty" },
            { id: "c", text: "Voltaire — Hind Swaraj; Gandhi — The Social Contract" },
            { id: "d", text: "Isaiah Berlin — The Republic; Plato — Two Concepts of Liberty" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Mandela authored 'Long Walk to Freedom' and Aung San Suu Kyi authored 'Freedom from Fear'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements distinguishing Negative Liberty and Positive Liberty:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Negative liberty protects a minimum area of non-interference from external authority" },
            { id: "b", text: "Positive liberty emphasises material and social conditions enabling self-development" },
            { id: "c", text: "Gandhi's Swaraj is completely unrelated to self-discipline or positive freedom" },
            { id: "d", text: "Both negative and positive liberty together support genuine democratic freedom" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Gandhi's Swaraj directly embodies positive self-mastery and enabling civic responsibility.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: J.S. Mill argued that even false or unpopular opinions should not be suppressed because clashing ideas keep truth alive rather than turning it into dead dogma.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. In 'On Liberty', Mill offered four classic philosophical defences of open free expression.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Equality",
      description:
        "Book 2, Ch. 13 — Natural vs Social inequalities, Three Dimensions of Equality (Political, Social, Economic), Socialism vs Liberalism, Feminism & Patriarchy, and Affirmative Action.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Meaning of Equality</h2>
        <p>Equality does NOT mean treating everyone identically regardless of effort or need—nobody insists brain surgeons and beginners earn identical pay or everyone gets identical grades. Rather, <strong>moral equality</strong> demands that every human being deserves <strong>equal dignity, equal rights, and fair life opportunities</strong> regardless of birth traits like caste, race, gender, or religion. Yet huge gaps persist globally: the world's richest 1% hold disproportionate wealth while millions lack clean water and schooling.</p>
        <ul>
          <li>Distinguish <strong>natural inequalities</strong> (height, innate talent) from <strong>socially produced inequalities</strong> (caste barriers, gender wage gaps, inherited poverty).</li>
          <li>Analyse the three dimensions of equality: <strong>Political</strong>, <strong>Social</strong>, and <strong>Economic</strong>.</li>
          <li>Compare Liberalism, Marxism, and Feminism on how to promote equality via <strong>Affirmative Action</strong>.</li>
        </ul>

        <h2>2. Three Dimensions of Equality &amp; Ideologies</h2>
        <table>
          <thead>
            <tr>
              <th>Dimension / Ideology</th>
              <th>Core Principle</th>
              <th>Key Mechanism / Critique</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Political Equality</strong></td>
              <td>Equal citizenship, one person one vote, right to contest &amp; free speech</td>
              <td>Necessary first step, yet insufficient alone when deep social/economic gaps remain</td>
            </tr>
            <tr>
              <td><strong>Social Equality</strong></td>
              <td>Equal social status, end of caste untouchability, patriarchy &amp; racial bias</td>
              <td>Requires affirmative action, anti-discrimination laws, and cultural transformation</td>
            </tr>
            <tr>
              <td><strong>Economic Equality</strong></td>
              <td>Narrowing extreme wealth/income gaps and guaranteeing basic minimum needs</td>
              <td>Progressive taxation, minimum wages, public healthcare and free quality schooling</td>
            </tr>
            <tr>
              <td><strong>Liberalism vs Socialism</strong></td>
              <td>Liberals favour open <em>competition</em> with equal starting rules; Socialists target <em>structural private ownership</em></td>
              <td>Indian socialism (Rammanohar Lohia's <em>Sapta Kranti</em>) targeted seven interlocking inequalities (gender, colour, caste, colonial, economic, arms, privacy)</td>
            </tr>
          </tbody>
        </table>

        <h3>Feminism, Patriarchy &amp; Differential Treatment</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Sex vs Gender &amp; Why Equal Treatment Sometimes Requires Differential Treatment</span>
          <ul>
            <li><strong>Sex vs Gender:</strong> <em>Sex</em> refers to biological differences; <em>Gender</em> refers to socially constructed roles (e.g., assuming childcare is "naturally" only women's unpaid work). Feminists challenge <strong>patriarchy</strong>—systems privileging male authority in family and public spheres.</li>
            <li><strong>Differential Treatment for Substantive Equality:</strong> Providing wheelchair ramps for persons with disabilities, maternity leave for expectant mothers, or reserved seats/scholarships for historically excluded castes does <em>not</em> violate equality—it removes unfair handicaps to ensure genuine equal opportunity!</li>
          </ul>
        </div>

        <h2>3. Affirmative Action Debate</h2>
        <p><strong>Affirmative Action</strong> (reservations, scholarships, outreach) goes beyond formal equality by correcting deep-rooted historical injustices. Supporters argue that centuries of caste exclusion denied marginalised communities generational wealth, networks, and schooling—so merit tests without level playing fields merely reproduce privilege. Critics warn of reverse discrimination or stigmatisation, prompting policy safeguards such as periodic review and excluding the "creamy layer" where appropriate.</p>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Are "Natural Inequalities" truly unchangeable?</span>
          <p><strong>Question:</strong> Why do modern political theorists question the rigid boundary between "natural" and "social" inequalities?</p>
          <p><strong>Model Answer:</strong> Historically, women were excluded from voting and Africans were enslaved by falsely claiming "natural inferiority". Today, medical technology (glasses, prosthetics, nutrition) mitigates physical limitations, while poverty and bad schools stunt innate potential—showing that society largely decides which differences turn into inequalities.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Lohia's Five/Seven Revolutions (Sapta Kranti)</span>
          <p><strong>Question:</strong> Highlight Rammanohar Lohia's contribution to socialist thinking on equality in India.</p>
          <p><strong>Model Answer:</strong> Unlike orthodox Marxists who reduced all oppression to economic class, <strong>Rammanohar Lohia</strong> identified five core inequalities needing simultaneous revolt—gender inequality, racial bias, caste oppression, colonial rule, and economic inequality—later adding two more (banning nuclear weapons and protecting individual privacy against collective encroachment), totalling <em>Sapta Kranti</em>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Equality vs Uniformity</span>
          <p><em>"Equality means equal concern and respect, not identical uniformity."</em> Treating a sprinter and a wheelchair athlete identically (forcing both to climb stairs) is unjust; differential accommodation creates genuine fairness.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Equality of Opportunity != Equality of Outcome:</strong> Ensuring every child has quality schools and nutrition is Equality of Opportunity; rewards may still differ fairly based on effort and skill.</li>
            <li><strong>Double Burden on Women:</strong> Women performing paid jobs plus unpaid domestic care suffer unequal time poverty—a core feminist critique of the artificial "public vs private" split.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which Indian socialist leader formulated 'Sapta Kranti' (Seven Revolutions) targeting caste, gender, race, colonial, and economic inequalities simultaneously?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Karl Marx" },
            { id: "b", text: "Rammanohar Lohia" },
            { id: "c", text: "John Rawls" },
            { id: "d", text: "J.S. Mill" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Dr. Rammanohar Lohia argued that Indian socialism must fight caste and gender oppression alongside class inequality.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Providing ramps in public buildings for wheelchair users or maternity leave for working mothers is an example of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Violation of Article 14 formal equality" },
            { id: "b", text: "Differential treatment to achieve substantive equality of opportunity" },
            { id: "c", text: "Unfair favouritism" },
            { id: "d", text: "Natural inequality" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Equality sometimes demands differential treatment to remove specific structural barriers so everyone can participate equally.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements regarding Equality and Feminism:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sex is biological, whereas gender refers to socially constructed roles assigned to men and women" },
            { id: "b", text: "Formal political equality guarantees automatic economic equality" },
            { id: "c", text: "Affirmative action aims to offset cumulative historical disadvantages" },
            { id: "d", text: "Patriarchy privileges men over women across social, economic, and cultural spheres" },
          ],
          correctAnswers: ["a", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Political equality (one vote) alone does not eliminate deep economic disparities without active welfare and social measures.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Equality demands that every citizen receive identical salaries regardless of effort, risk, or qualification.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Equality demands equal dignity, basic needs, and fair opportunities, not identical outcomes irrespective of effort or contribution.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Social Justice",
      description:
        "Book 2, Ch. 14 — Three principles of Justice (Equal Treatment for Equals, Proportionate Justice, Recognition of Special Needs), John Rawls' Veil of Ignorance & Difference Principle, Just Distribution, and Free Markets vs State Intervention.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; What Is Justice?</h2>
        <p>Across cultures—from <strong>Confucius</strong> in China and <strong>Plato</strong> in Greece (<em>giving each person their due</em>) to <strong>Immanuel Kant</strong> (treating every human as an end, never merely a means)—justice has meant fairness and human dignity. In modern democracies, <strong>Social Justice</strong> extends beyond courts to the fair distribution of wealth, opportunities, healthcare, and education across society.</p>
        <ul>
          <li>Apply the three complementary principles of justice: <strong>Equal Treatment for Equals</strong>, <strong>Proportionate Justice</strong>, and <strong>Special Needs</strong>.</li>
          <li>Master <strong>John Rawls' Theory of Justice</strong> (1971) using the thought experiment of the <strong>Veil of Ignorance</strong>.</li>
          <li>Evaluate the debate between unregulated <strong>Free Markets</strong> and state-backed welfare distribution.</li>
        </ul>

        <h2>2. Three Principles of Justice &amp; Rawls' Veil of Ignorance</h2>
        <table>
          <thead>
            <tr>
              <th>Principle</th>
              <th>Meaning &amp; Real-World Application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Equal Treatment for Equals</strong></td>
              <td>Same civil/political rights and equal pay for equal work regardless of caste, gender, or race</td>
            </tr>
            <tr>
              <td><strong>2. Proportionate Justice</strong></td>
              <td>Rewarding effort, skill, and danger proportionately (e.g., higher pay for risky coal miners or skilled surgeons than casual tasks)</td>
            </tr>
            <tr>
              <td><strong>3. Recognition of Special Needs</strong></td>
              <td>Modifying strict merit/proportion to assist elderly, disabled, or deprived groups (e.g., subsidised food, reservation, scholarships)</td>
            </tr>
          </tbody>
        </table>

        <h3>John Rawls' Veil of Ignorance (A Theory of Justice)</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How Rational Self-Interest Produces Fairness</span>
          <p>Suppose we must design laws for a society WITHOUT knowing what position we will occupy once the "curtain" lifts—whether rich or poor, upper-caste or Dalit, healthy or disabled, male or female. Behind this <strong>Veil of Ignorance</strong>, even a purely rational, self-interested person will reject slavery or extreme poverty out of fear of landing at the bottom! Rawls shows we would choose two principles:</p>
          <ol>
            <li><strong>Equal Basic Liberties</strong> for everyone.</li>
            <li><strong>Difference Principle:</strong> Social and economic inequalities are justified <em>only</em> if they work to the greatest benefit of the <strong>least advantaged</strong> members of society.</li>
          </ol>
        </div>

        <h2>3. Free Markets vs State Intervention</h2>
        <p>Advocates of <strong>free markets</strong> argue that voluntary exchange rewards efficiency and spares bureaucrats from deciding "who deserves what". Critics respond that markets only serve those with purchasing power—leaving rural clinics, clean drinking water, and primary schools unprofitable unless the state steps in to ensure basic minimum conditions (nutrition, shelter, healthcare, schooling) for all citizens.</p>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Balancing Proportionate Justice with Special Needs</span>
          <p><strong>Question:</strong> Show how a school or state balances proportionate justice and special needs without contradiction.</p>
          <p><strong>Model Answer:</strong> Awarding academic merit prizes based on exam scores reflects <em>proportionate justice</em> (rewarding hard work). Simultaneously, providing Braille textbooks, extra writing time, or mid-day meals reflects <em>recognition of special needs</em> so disadvantaged students can compete fairly in the first place.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why does Rawls reject pure Utilitarianism?</span>
          <p><strong>Question:</strong> How does Rawls' Veil of Ignorance protect minorities better than simple majority welfare?</p>
          <p><strong>Model Answer:</strong> Pure utilitarianism could justify sacrificing a small minority if it boosts total average happiness. Under the Veil of Ignorance, nobody would gamble on becoming that sacrificed minority—guaranteeing basic liberties and floor protections for the worst-off.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Dr. Ambedkar on Just Society</span>
          <p>Dr. B.R. Ambedkar defined a just society as one in which <em>"ascending sense of reverence and descending sense of contempt is dissolved into the creation of a compassionate society."</em></p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Rawls' Veil is NOT altruism:</strong> Rawls cleverly proves justice emerges from <em>rational self-interest under uncertainty</em>—requiring no saintly self-sacrifice!</li>
            <li><strong>Distributive Justice:</strong> Concerns fair allocation of goods, jobs, and basic social primary goods—not merely criminal punishment.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which philosopher formulated the 'Veil of Ignorance' thought experiment in 'A Theory of Justice' (1971)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Immanuel Kant" },
            { id: "b", text: "John Rawls" },
            { id: "c", text: "Plato" },
            { id: "d", text: "Robert Nozick" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "John Rawls used the Veil of Ignorance to derive fair principles of justice from impartial rational choice.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Rewarding workers differently based on skill, effort, and occupational hazard illustrates which principle of justice?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Equal treatment for equals" },
            { id: "b", text: "Proportionate justice" },
            { id: "c", text: "Free-market charity" },
            { id: "d", text: "Utilitarianism" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Proportionate justice matches rewards fairly to effort, skill, and risk involved.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Social Justice and Just Distribution:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Immanuel Kant argued every human possesses dignity and should be treated as an end, never solely as a means" },
            { id: "b", text: "Rawls' Difference Principle permits inequalities only if they benefit the least advantaged members of society" },
            { id: "c", text: "Unregulated free markets always guarantee affordable healthcare and schooling for the poorest citizens" },
            { id: "d", text: "Special needs adjustments complement rather than replace equal rights" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Free markets respond to purchasing power, often failing poor or remote populations unless the state guarantees basic minimum needs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Plato's 'The Republic', Socrates concludes that justice means helping friends and harming enemies.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Socrates refutes Polemarchus's claim and argues that a just person never intentionally harms anyone; justice promotes the well-being of all.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Rights",
      description:
        "Book 2, Ch. 15 — Meaning and justification of Rights, Kant's Moral Conception, Natural vs Human Rights, Legal Rights & State Sovereign Authority, Kinds of Rights, and Rights-Responsibilities balance.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; What Are Rights?</h2>
        <p>A <strong>right</strong> is not merely a selfish wish; it is a <em>justified entitlement</em>—something society and the state must recognise as essential for living a life of dignity, self-respect, and agency. In this chapter, you will explore where rights come from (moral philosophy vs state constitutions), how <strong>Universal Human Rights</strong> expanded after 1948, and why every right carries reciprocal <strong>duties</strong>.</p>
        <ul>
          <li>Explain why a claim becomes a "right" only when universalised and tied to human well-being.</li>
          <li>Trace the shift from 17th-century <strong>Natural Rights</strong> to the 1948 <strong>Universal Declaration of Human Rights (UDHR)</strong>.</li>
          <li>Classify Political, Civil, Economic, and Cultural rights, and understand how rights limit state sovereignty.</li>
        </ul>

        <h2>2. Origins, Kantian Dignity &amp; Types of Rights</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Philosophical Foundations of Rights</span>
          <ul>
            <li><strong>Natural Rights (Locke, 17th–18th c.):</strong> Held that individuals possess inborn rights to <em>Life, Liberty, and Property</em> granted by nature/God prior to the state—meaning governments cannot arbitrarily snatch them away.</li>
            <li><strong>Human Rights &amp; Immanuel Kant:</strong> Modern theory prefers "Human Rights" over "Natural Rights" because rights derive from our shared moral humanity. Kant's <em>Categorical Imperative</em> urges us to treat every person with respect as an end in themselves—which is why slavery, torture, and untouchability are universally wrong even if once legal!</li>
            <li><strong>Legal Recognition:</strong> While moral claims inspire reform, rights become enforceable only when codified in constitutions (such as India's Fundamental Rights) and protected by independent courts.</li>
          </ul>
        </div>

        <h2>3. Categories of Rights &amp; Corresponding Duties</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Examples</th>
              <th>Corresponding State / Citizen Duty</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Civil Liberties</strong></td>
              <td>Right to life, free trial, freedom of speech, belief, movement</td>
              <td>State must refrain from arbitrary arrest; citizens respect others' equal liberty</td>
            </tr>
            <tr>
              <td><strong>Political Rights</strong></td>
              <td>Right to vote, contest elections, form political parties, criticise government</td>
              <td>State ensures free &amp; fair polls; citizens participate responsibly</td>
            </tr>
            <tr>
              <td><strong>Economic Rights</strong></td>
              <td>Right to work, fair wage, food, shelter, basic healthcare (e.g., MGNREGA)</td>
              <td>State creates social safety nets so poverty does not nullify civil rights</td>
            </tr>
            <tr>
              <td><strong>Cultural &amp; Emerging Rights</strong></td>
              <td>Mother-tongue education, minority schools, clean environment, digital privacy</td>
              <td>Preserve ecological balance &amp; protect diversity without harming common good</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — How do Rights place limits on the State?</span>
          <p><strong>Question:</strong> Explain why sovereign democratic states still accept constitutional limits imposed by Fundamental Rights.</p>
          <p><strong>Model Answer:</strong> Sovereignty belongs to the people, not to temporary governments. Rights tell the state what it <em>must do</em> (provide clean water, schools, fair courts) and what it <em>must NOT do</em> (censor dissent, detain without trial, discriminate by caste). Without rights, an elected majority could degenerate into tyranny.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Relationship between Rights and Responsibilities</span>
          <p><strong>Question:</strong> Why are rights inseparable from responsibilities?</p>
          <p><strong>Model Answer:</strong> First, rights oblige us to think of the <strong>common good</strong> (protecting ozone, forests, public health). Second, my right to free expression requires me to respect <strong>others' equal rights</strong> and dignity. Third, when rights collide (e.g., press freedom vs personal privacy), citizens must exercise reasoned restraint and vigilance against state abuse.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">10 December 1948 — UDHR Milestone</span>
          <p>Adopted by the UN General Assembly after WWII atrocities, the <strong>Universal Declaration of Human Rights</strong> affirmed inherent dignity for all humans—inspiring liberation struggles against colonialism and apartheid worldwide.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Harmful Preferences Are NOT Rights:</strong> Smoking in a crowded bus or spreading hate violence cannot be claimed as a "right" because they harm others' health and safety.</li>
            <li><strong>Emerging Rights:</strong> Right to Information (RTI), Right to Clean Environment, and Right to Privacy show how human rights keep expanding with social awareness.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which eighteenth-century philosopher grounded human dignity in the principle that every person must be treated as an end in themselves and never merely as a means?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Thomas Hobbes" },
            { id: "b", text: "Immanuel Kant" },
            { id: "c", text: "Niccol&ograve; Machiavelli" },
            { id: "d", text: "Jeremy Bentham" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Immanuel Kant's moral philosophy grounds universal human rights in equal human dignity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "On which date did the United Nations General Assembly adopt the Universal Declaration of Human Rights (UDHR)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "26 January 1950" },
            { id: "b", text: "10 December 1948" },
            { id: "c", text: "15 August 1947" },
            { id: "d", text: "24 October 1945" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The UDHR was adopted on 10 December 1948, commemorated annually as Human Rights Day.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Rights and Responsibilities:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Civil liberties and political rights together sustain democratic accountability" },
            { id: "b", text: "Economic rights ensure that severe poverty does not render political rights meaningless" },
            { id: "c", text: "Rights impose limits on what a sovereign state can do to its citizens" },
            { id: "d", text: "Every personal habit or harmful desire automatically qualifies as a human right" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Only claims consistent with universal human dignity and the common good qualify as rights; harmful habits do not.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In the seventeenth and eighteenth centuries, theorists argued that 'Natural Rights' (Life, Liberty, Property) existed prior to governments and could not be arbitrarily revoked by rulers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Thinkers like John Locke used Natural Rights to challenge absolute monarchy.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Citizenship",
      description:
        "Book 2, Ch. 16 — Full and equal membership of a political community; T.H. Marshall's three classes of rights, internal migration & urban slums, Citizenship in India (Articles 5–11 & Citizenship Act 1955), refugees, and Global Citizenship.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Full and Equal Membership</h2>
        <p><strong>Citizenship</strong> is famously defined as <em>"full and equal membership of a political community."</em> Unlike subjects under a monarch, citizens hold equal legal standing regardless of wealth, region, or creed. Yet achieving genuine equality in practice remains contested—from Martin Luther King Jr.'s US Civil Rights movement against segregation to debates over internal migrants, urban slum dwellers, stateless refugees, and emerging <strong>Global Citizenship</strong>.</p>
        <ul>
          <li>Analyse <strong>T.H. Marshall's</strong> triad of Civil, Political, and Social citizenship rights.</li>
          <li>Examine tensions between "sons-of-the-soil" exclusion and constitutional freedom of movement across India.</li>
          <li>Understand Indian citizenship provisions (<strong>jus soli</strong> vs <strong>jus sanguinis</strong>) and the ideal of Global Citizenship.</li>
        </ul>

        <h2>2. T.H. Marshall's Triad &amp; Challenges to Equal Citizenship</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Core Concept &amp; Indian Context</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>T.H. Marshall (1950)</strong></td>
              <td>Citizenship involves <strong>Civil Rights</strong> (life, speech, property), <strong>Political Rights</strong> (voting, participation), and <strong>Social Rights</strong> (education, welfare floor)—guaranteeing dignity</td>
            </tr>
            <tr>
              <td><strong>Internal Migrants &amp; Urban Poor</strong></td>
              <td>Article 19 guarantees freedom to reside/work anywhere in India; yet poor migrants in slums often lack voter IDs, sanitation, or ration cards, prompting Supreme Court rulings (e.g., <em>Olga Tellis</em>, 1985 on pavement dwellers' livelihood)</td>
            </tr>
            <tr>
              <td><strong>Indian Citizenship Act (1955)</strong></td>
              <td>Five modes of acquisition: Birth, Descent, Registration, Naturalisation, and Incorporation of Territory (plus Constitutional Articles 5–11)</td>
            </tr>
            <tr>
              <td><strong>Refugees &amp; Stateless Persons</strong></td>
              <td>People displaced by war/persecution (e.g., Tibetans, Rohingyas, war refugees) often lack basic state protection anywhere</td>
            </tr>
          </tbody>
        </table>

        <h3>Citizen and Nation &amp; Global Citizenship</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Inclusive Nationalism vs Global Challenges</span>
          <ul>
            <li><strong>France vs Germany Model:</strong> France historically emphasised civic integration (anyone accepting republican secular laws could naturalise), whereas earlier German rules stressed ethnic ancestry (<em>jus sanguinis</em>). India's 1950 Constitution forged a secular, inclusive civic citizenship across religions and languages.</li>
            <li><strong>Global Citizenship:</strong> Does NOT mean a single world government replacing nations. Rather, because crises like <strong>climate change, pandemics, terrorism, and refugee flows</strong> ignore national borders, citizens increasingly recognise moral solidarity and joint action across frontiers.</li>
          </ul>
        </div>

        <h2>3. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why are "Sons-of-the-Soil" movements problematic?</span>
          <p><strong>Question:</strong> Evaluate the tension between local job preference movements and constitutional citizenship in India.</p>
          <p><strong>Model Answer:</strong> When regional groups oppose migrants from other Indian states ("outsiders taking jobs"), they undermine Article 19(1)(d)–(e)'s guarantee of a single national citizenship allowing free movement and work across India. Democratic politics must resolve regional economic anxieties through development and dialogue rather than violent exclusion of fellow citizens.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Significance of the 1985 Olga Tellis Case</span>
          <p><strong>Question:</strong> How did the Supreme Court defend the citizenship rights of Mumbai's pavement dwellers in 1985?</p>
          <p><strong>Model Answer:</strong> In <em>Olga Tellis v. Bombay Municipal Corporation</em>, the Supreme Court held that Article 21 ("Right to Life") includes the <strong>Right to Livelihood</strong>—recognising that poor urban workers who build cities cannot be evicted summarily as mere trespassers without humane rehabilitation procedures.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">National Policy on Urban Street Vendors (2004)</span>
          <p>Recognising hawkers and informal workers as vital contributors to urban economies, India framed national guidelines protecting vendors' right to earn a living peacefully without police harassment.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Citizenship != Just a Passport:</strong> True citizenship includes citizen-to-citizen solidarity and active participation in community welfare, not merely legal state paperwork.</li>
            <li><strong>Single Citizenship in India:</strong> Citizens belong to the Union of India, not separately to Maharashtra or Tamil Nadu.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who defined citizenship as 'full and equal membership of a political community' encompassing Civil, Political, and Social rights?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "John Locke" },
            { id: "b", text: "T.H. Marshall" },
            { id: "c", text: "Benedict Anderson" },
            { id: "d", text: "Ernest Gellner" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "British sociologist T.H. Marshall (1950) analysed citizenship across civil, political, and social dimensions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Under the Indian Citizenship Act, 1955, which of the following are valid modes of acquiring Indian citizenship?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "By Birth and Descent" },
            { id: "b", text: "By Registration and Naturalisation" },
            { id: "c", text: "By Incorporation of Territory" },
            { id: "d", text: "By Purchasing real estate worth over Rs. 1 crore" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The Citizenship Act, 1955 lists five modes: Birth, Descent, Registration, Naturalisation, and Incorporation of Territory.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which landmark 1985 Supreme Court case affirmed that Article 21's Right to Life includes the Right to Livelihood for Mumbai's pavement dwellers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kesavananda Bharati" },
            { id: "b", text: "Olga Tellis v. Bombay Municipal Corporation" },
            { id: "c", text: "S.R. Bommai" },
            { id: "d", text: "Minerva Mills" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In Olga Tellis (1985), the Supreme Court connected urban workers' livelihood directly to Article 21 dignity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: 'Global Citizenship' requires abolishing all existing nation-states in favour of a single world government.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Global citizenship emphasises cross-border moral solidarity and cooperation on climate, refugees, and human rights without replacing nation-states.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Nationalism",
      description:
        "Book 2, Ch. 17 — Nation vs State, Benedict Anderson's 'Imagined Communities', factors forging nations (shared beliefs, history, territory, shared political ideals), National Self-Determination, and Tagore's Critique of aggressive nationalism.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Defining Nations</h2>
        <p>Over the last two centuries, <strong>nationalism</strong> redrew world maps—uniting Italy and Germany, dismantling empires in Asia and Africa, and also sparking catastrophic world wars and ethnic cleansing. Unlike a family or village where everyone knows one another personally, a nation is what <strong>Benedict Anderson</strong> termed an <strong>"imagined community"</strong> held together by shared beliefs, history, territory, and political aspirations.</p>
        <ul>
          <li>Distinguish a <strong>Nation</strong> (cultural/political community) from a <strong>State</strong> (sovereign legal authority).</li>
          <li>Examine the five subjective and objective elements of nationhood.</li>
          <li>Critically evaluate <strong>National Self-Determination</strong> and <strong>Rabindranath Tagore's</strong> critique of narrow nationalism.</li>
        </ul>

        <h2>2. Elements of a Nation &amp; Pluralist Nationalism</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Five Foundations of National Identity</span>
          <ol>
            <li><strong>Shared Beliefs:</strong> A collective conviction that a people belong together—not a physical tree or river, but an idea forged in collective imagination.</li>
            <li><strong>History:</strong> Shared memories, heroes, struggles, and symbols (e.g., Nehru's <em>Discovery of India</em> celebrating continuity amid diversity).</li>
            <li><strong>Territory:</strong> Attachment to a homeland ("motherland" or "holy land"), though competing territorial claims often cause conflict (e.g., Palestine/Israel).</li>
            <li><strong>Shared Political Ideals:</strong> Commitment to democracy, secularism, and constitutional values—often far more unifying in diverse nations than single language or religion!</li>
            <li><strong>Common Political Identity (vs Shared Culture):</strong> Relying on ONE language or ONE religion threatens minorities; democratic states thrive on shared constitutional loyalty.</li>
          </ol>
        </div>

        <h2>3. National Self-Determination &amp; Tagore's Warning</h2>
        <table>
          <thead>
            <tr>
              <th>Concept / Thinker</th>
              <th>Core Argument</th>
              <th>Historical Lesson / Paradox</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>National Self-Determination</strong></td>
              <td>Right of a distinct nation to govern itself as an independent sovereign state</td>
              <td>Helped colonies gain freedom, yet redrawing Europe after WWI ("one culture, one state" via Treaty of Versailles) triggered mass refugee crises and minority persecution!</td>
            </tr>
            <tr>
              <td><strong>Civic vs Ethnic Nationalism</strong></td>
              <td>Civic = united by equal constitutional rights; Ethnic = united by descent, faith, or mother tongue</td>
              <td>Ethnic majoritarianism breeds exclusion; pluralist democracy protects internal sub-cultures</td>
            </tr>
            <tr>
              <td><strong>Rabindranath Tagore</strong></td>
              <td>Distinguished <em>patriotism</em> (love of people &amp; culture) from aggressive Western-style <em>nationalism</em></td>
              <td>Warned against worshipping the nation above humanity and Truth ("Patriotism cannot be our final spiritual shelter")</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why is "One Culture, One State" impossible today?</span>
          <p><strong>Question:</strong> Explain why granting an independent sovereign state to every cultural/linguistic group is neither feasible nor desirable.</p>
          <p><strong>Model Answer:</strong> Most regions worldwide contain deeply intermingled linguistic, religious, and tribal populations. Splitting states endlessly creates tiny unviable states while still leaving new minorities inside the newly carved borders (as seen in post-1919 Europe and former Yugoslavia). Instead, democratic federalism, minority rights, and regional autonomy accommodate diversity peacefully within existing states.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Tagore's Critique of Nationalism</span>
          <p><strong>Question:</strong> Summarise Rabindranath Tagore's distinction between anti-colonial freedom and aggressive nationalism.</p>
          <p><strong>Model Answer:</strong> While passionately opposing British colonial rule, Tagore rejected blind hostility toward Western civilisation or uncritical glorification of Indian traditions. He warned that militant nationalism turns nations into selfish, mechanical war machines overriding universal human sympathy.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Basque, Quebec &amp; Federal Accommodation</span>
          <p>Rather than violent secession, democracies like Canada (French-speaking Quebec) and India (linguistic federalism + Art. 371) demonstrate how granting cultural and political autonomy strengthens national unity.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Nation != Race/Language/Religion alone:</strong> Switzerland thrives with German, French, and Italian speakers; shared religion didn't prevent Bangladesh's 1971 separation from Pakistan!</li>
            <li><strong>Democracy + Shared Political Ideals</strong> remain the safest bond for multi-cultural nations like India.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which political scientist famously described nations as 'Imagined Communities'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Benedict Anderson" },
            { id: "b", text: "John Rawls" },
            { id: "c", text: "T.H. Marshall" },
            { id: "d", text: "J.S. Mill" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Benedict Anderson coined 'Imagined Communities' (1983), highlighting print culture and shared collective imagination.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Indian thinker warned that narrow nationalism could undermine universal humanism, declaring 'Patriotism cannot be our final spiritual shelter'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Jawaharlal Nehru" },
            { id: "b", text: "Rabindranath Tagore" },
            { id: "c", text: "Bal Gangadhar Tilak" },
            { id: "d", text: "Sardar Patel" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Rabindranath Tagore strongly critiqued aggressive, chauvinistic nationalism while supporting anti-colonial emancipation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Nations and National Self-Determination:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Post-WWI attempts to create 'one culture, one state' in Europe caused massive minority displacements" },
            { id: "b", text: "Shared democratic political ideals can unite culturally diverse populations more fairly than enforcing one religion or language" },
            { id: "c", text: "Every nation MUST speak exactly one language to survive, as proven by Switzerland and India" },
            { id: "d", text: "Federalism and minority protections help resolve self-determination demands peacefully inside existing states" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Both Switzerland (4 national languages) and India prove multilingual nations thrive without linguistic uniformity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: A 'Nation' and a 'State' are always identical in Political Theory.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. A State is a sovereign political-legal organisation with territory and government, while a Nation is a cultural/political community; multinational states exist.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Secularism",
      description:
        "Book 2, Ch. 18 — Meaning of Secularism (inter-religious & intra-religious domination), Western model (USA/France) vs Kemalist Turkey vs Indian Model of Secularism, Criticisms & Defences.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Two Forms of Religious Domination</h2>
        <p><strong>Secularism</strong> is fundamentally a doctrine opposing all forms of religious oppression. Contrary to careless claims that secularism is "anti-God", NCERT clarifies that secularism fights <strong>two distinct evils</strong>: (1) <strong>Inter-religious domination</strong> (a majority faith persecuting religious minorities), and (2) <strong>Intra-religious domination</strong> (oppression <em>within</em> a single religion—such as caste untouchability, gender exclusion in worship, or silencing dissenters).</p>
        <ul>
          <li>Contrast a <strong>Theocratic State</strong> (e.g., Taliban or clerical Iran) and a <strong>State with an Established Religion</strong> (e.g., Anglican England / Pakistan) with a genuinely <strong>Secular State</strong>.</li>
          <li>Compare the <strong>Western (American/French) Model</strong>, <strong>Ataturk's Turkish Model</strong>, and the <strong>Indian Model</strong>.</li>
          <li>Answer five classic criticisms levelled against Indian secularism.</li>
        </ul>

        <h2>2. Western vs Indian Model of Secularism</h2>
        <table>
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Western Model (USA / France)</th>
              <th>Indian Model</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>State-Religion Relationship</td>
              <td><strong>Strict Mutual Exclusion:</strong> State and Church occupy separate spheres; state neither aids nor intervenes in religion</td>
              <td><strong>Principled Distance:</strong> State is not aligned with any religion, yet may engage or intervene solely to promote liberty, equality &amp; reform</td>
            </tr>
            <tr>
              <td>Focus of Domination</td>
              <td>Focuses primarily on <em>inter-religious</em> church-state separation</td>
              <td>Tackles <strong>both</strong> inter-religious inequality AND <em>intra-religious</em> oppression (untouchability, dowry, temple entry)</td>
            </tr>
            <tr>
              <td>Community Rights</td>
              <td>Recognises only <em>individual</em> religious liberty (e.g., France banned religious headscarves/turbans in public schools)</td>
              <td>Protects <strong>both</strong> individual conscience (Art. 25) AND minority community rights (Art. 29–30 funding/schools)</td>
            </tr>
            <tr>
              <td>State Support</td>
              <td>Zero public funding to religious schools</td>
              <td>Non-discriminatory support for all minority/majority educational &amp; charitable institutions</td>
            </tr>
          </tbody>
        </table>

        <h3>Kemal Ataturk's Secularism (Turkey)</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Ataturk's Model Differs from Both India and the USA</span>
          <p>After WWI, <strong>Mustafa Kemal Ataturk</strong> didn't keep principled distance—he launched an aggressive, top-down state campaign to suppress traditional Islamic institutions, abolishing the Caliphate (1924), banning the <em>fez</em> cap in favour of Western hats, and replacing Arabic script with Latin script. NCERT uses Ataturk to show that aggressive anti-religious coercion differs sharply from democratic Indian secularism.</p>
        </div>

        <h2>3. Answering Five Criticisms of Indian Secularism</h2>
        <p><strong>1. "Anti-religious?"</strong> False—it opposes institutionalised religious domination, not personal faith. <strong>2. "Western import?"</strong> False—Western mutual exclusion was transformed in India to address multi-religious harmony and caste reform. <strong>3. "Minoritism / Appeasement?"</strong> Protecting minority schools or dignity against majoritarian intimidation is fairness (like wheelchair ramps), not unjust privilege—though opportunistic vote-bank politics must be condemned! <strong>4. "Interventionist?"</strong> State intervention in untouchability is guided by equality, not clerical control. <strong>5. "Impossible project?"</strong> India's 75+ years of multi-faith democracy prove secular coexistence works better than religious conflict.</p>

        <h2>4. Solved Board Questions &amp; Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Inter-Religious vs Intra-Religious Domination</span>
          <p><strong>Question:</strong> Illustrate the difference between inter-religious and intra-religious domination with Indian examples.</p>
          <p><strong>Model Answer:</strong> Communal violence targeting Sikh citizens in 1984 or minority Christians/Muslims reflects <strong>inter-religious domination</strong>. Conversely, barring Dalits from village temples or denying women inheritance/temple access inside one's own faith reflects <strong>intra-religious domination</strong>—and true secularism opposes both.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why did Nehru define Indian Secularism as Equal Protection?</span>
          <p><strong>Question:</strong> Summarise Jawaharlal Nehru's core vision of secularism for independent India.</p>
          <p><strong>Model Answer:</strong> Nehru defined secularism not as hostility to religion, but as <strong>"equal protection by the State to all religions"</strong>—warning forcefully against both majority communalism (which can pose as nationalism) and minority communalism, while safeguarding every citizen's equal standing regardless of creed.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">The 42nd Amendment &amp; Basic Structure</span>
          <p>Even before the 42nd Amendment (1976) explicitly inserted the word <em>"Secular"</em> into the Preamble, the Supreme Court in <em>Kesavananda Bharati (1973)</em> and <em>S.R. Bommai (1994)</em> declared secularism an unamendable part of the Constitution's <strong>Basic Structure</strong>.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Official Religion != Theocracy:</strong> England has an official Anglican Church without being ruled by priests; Iran/Vatican are theocracies; India is neither.</li>
            <li><strong>Vote-Bank Politics != Secularism:</strong> Politicians pandering to orthodox clerics for votes betray principled secularism rather than practising it.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which two forms of domination does Secularism fundamentally seek to eliminate?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Federal and local domination" },
            { id: "b", text: "Inter-religious domination and intra-religious domination" },
            { id: "c", text: "Agricultural and industrial domination" },
            { id: "d", text: "Linguistic and geographic domination" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Secularism opposes both oppression of one religion by another (inter-religious) and oppression within a religion such as caste or gender bias (intra-religious).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does the Indian Model of Secularism differ from the Western (American/French) Model?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "India enforces strict non-interference even if untouchability is practised in temples" },
            { id: "b", text: "India follows 'principled distance', allowing state reform of oppressive practices and recognising minority community rights" },
            { id: "c", text: "India bans religious headgear in all public schools like France" },
            { id: "d", text: "India has an official state religion" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Unlike Western mutual exclusion, Indian secularism adopts principled distance—reforming social evils and protecting community rights.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL true statements about Secularism studied in Class 11 Political Theory:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kemal Ataturk in Turkey pursued active state suppression of traditional religious symbols rather than neutral distance" },
            { id: "b", text: "Nehru defined secularism as equal protection by the state to all religions" },
            { id: "c", text: "Secularism is purely anti-religious and seeks to outlaw personal prayer" },
            { id: "d", text: "The Supreme Court declared secularism part of the Constitution's Basic Structure" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Secularism opposes religious domination and prejudice, not personal faith or worship.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: England has an established official church (Church of England), yet it is not a theocratic state ruled by religious clerics.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. A state with an established religion differs from a clerical theocracy, though full secularism removes official preference altogether.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};

export const CLASS11_GEOGRAPHY: SeedSubjectSpec = {
  name: "Geography",
  description:
    "NCERT Class 11 Geography — Complete dual-book mastery of Fundamentals of Physical Geography (15 chapters: Geomorphology, Climatology, Oceanography, and Biosphere) and India: Physical Environment (6 chapters: Location, Physiography, Drainage Systems, Monsoon Climate, Natural Vegetation, and Natural Hazards).",
  books: [
    {
      title: "Class 11 Geography — Physical Geography & Indian Environment Atlas Guide",
      author: "EduPulse Geography Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF covering Earth interior layers, Plate Tectonics, Rock Cycle, Geomorphic landforms, Atmospheric heat budget & Coriolis circulation, Koppen climate codes, Ocean currents, Indian Physiography, Himalayan vs Peninsular rivers, and Monsoon mechanisms.",
      fileName: "class11-geography-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Book 1: Fundamentals of Physical Geography (Ch. 1 – 15)",
          lines: [
            "1–4. Earth & Tectonics: Big Bang (13.7 Ga), Seismic P/S waves & Shadow Zones, Wegener's Continental Drift vs Seafloor Spreading (Hess) & Plate Tectonics.",
            "5–7. Rocks & Landforms: Igneous/Sedimentary/Metamorphic cycle; Weathering & Mass Wasting; Fluvial, Karst, Glacial, Aeolian & Coastal landforms.",
            "8–12. Climatology: Troposphere–Exosphere; Heat Budget (Albedo 35%); Pressure belts, Coriolis Force & ITCZ; Clouds & Orographic/Cyclonic rain; Koppen Classification (A–E).",
            "13–15. Oceans & Biodiversity: Continental shelf/slope/abyssal plain, Salinity (35 o/oo), Tides & Warm/Cold Currents; IUCN conservation & Biodiversity hotspots.",
          ],
        },
        {
          heading: "Book 2: India — Physical Environment (Ch. 16 – 21)",
          lines: [
            "16–17. Location & Physiography: 8 deg 4'N–37 deg 6'N, 68 deg 7'E–97 deg 25'E; IST 82 deg 30'E; Himalayas, Northern Plains, Peninsular Plateau, Desert, Coastal Plains & Islands.",
            "18–19. Drainage & Climate: Indus, Ganga, Brahmaputra vs Godavari, Krishna, Narmada, Tapi; ITCZ shift, El Nino/ENSO, SW & NE Monsoons.",
            "20–21. Vegetation & Disasters: Tropical Evergreen to Alpine forests; Earthquakes (Zones II–V), Cyclones, Floods, Droughts & Landslides.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Geography — Geomorphology, Climatology & Oceanography Exam",
      description:
        "Book 1 unit exam spanning Earth's Interior, Plate Tectonics, Rocks, Landforms, Atmosphere, Heat Balance, Winds, Water in Oceans, and Biodiversity (Chapters 1 to 15).",
      durationMinutes: 60,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Geography as a Discipline",
        "The Origin and Evolution of the Earth",
        "Interior of the Earth",
        "Distribution of Oceans and Continents",
        "Minerals and Rocks",
        "Geomorphic Processes",
        "Landforms and their Evolution",
        "Composition and Structure of Atmosphere",
        "Solar Radiation, Heat Balance and Temperature",
        "Atmospheric Circulation and Weather Systems",
        "Water in the Atmosphere",
        "World Climate and Climate Change",
        "Water (Oceans)",
        "Movements of Ocean Water",
        "Biodiversity and Conservation",
      ],
    },
    {
      title: "Class 11 Geography — India: Physical Environment Unit Exam",
      description:
        "Book 2 unit exam covering India's Location, Physiography, Himalayan & Peninsular Drainage, Monsoon Climate, Natural Vegetation, and Disasters (Chapters 16 to 21).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "India — Location",
        "Structure and Physiography",
        "Drainage System",
        "Climate",
        "Natural Vegetation",
        "Natural Hazards and Disasters",
      ],
    },
  ],
  chapters: [
    {
      title: "Geography as a Discipline",
      description:
        "Book 1, Ch. 1 — Geography as an integrating spatial discipline (What, Where, Why); Systematic vs Regional approaches, Physical vs Human Geography branches, and GIS/Remote Sensing.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Geography as an Integrating Science</h2>
        <p>First coined by Greek scholar <strong>Eratosthenes</strong> (<em>geo</em> = Earth, <em>graphos</em> = description), Geography is far more than memorising capitals and rivers. As an <strong>integrating spatial discipline</strong>, it studies the areal differentiation and dynamic interaction between physical nature and human societies—answering three foundational questions: <strong>What?</strong> (features), <strong>Where?</strong> (spatial distribution), and <strong>Why?</strong> (causal relationships across time and space).</p>
        <ul>
          <li>Distinguish <strong>Systematic Approach</strong> (Alexander von Humboldt) from <strong>Regional Approach</strong> (Karl Ritter).</li>
          <li>Map the major sub-fields of Physical Geography, Human Geography, and Biogeography.</li>
          <li>Recognise modern geospatial tools: <strong>GIS</strong>, <strong>GPS</strong>, and <strong>Remote Sensing</strong>.</li>
        </ul>

        <h2>2. Dual Approaches &amp; Interdisciplinary Synthesis</h2>
        <table>
          <thead>
            <tr>
              <th>Approach / Branch</th>
              <th>Proponent &amp; Method</th>
              <th>Core Sub-Disciplines</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Systematic Geography</strong></td>
              <td><strong>Alexander von Humboldt</strong> — studies one phenomenon globally (e.g., world vegetation belts)</td>
              <td>Geomorphology, Climatology, Hydrology, Soil Geography</td>
            </tr>
            <tr>
              <td><strong>Regional Geography</strong></td>
              <td><strong>Karl Ritter</strong> — divides world into hierarchical regions and studies all phenomena within each region</td>
              <td>Macro, Meso, Micro Regional Studies &amp; Area Planning</td>
            </tr>
            <tr>
              <td><strong>Biogeography (Interface)</strong></td>
              <td>Bridges Physical and Human Geography through living ecosystems</td>
              <td>Plant Geography, Zoo Geography, Ecology, Environmental Geography</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Spatial Synthesis vs Temporal Synthesis</span>
          <p>While History attempts <strong>temporal synthesis</strong> (events across time), Geography attempts <strong>spatial synthesis</strong> (patterns across Earth's surface), integrating insights from Geology, Meteorology, Pedology, Botany, Economics, and Sociology.</p>
        </div>

        <h2>3. Solved Board Questions &amp; Conceptual Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Geography and Technology</span>
          <p><strong>Question:</strong> Explain how human technology modifies environmental constraints without erasing geography.</p>
          <p><strong>Model Answer:</strong> Early societies lived in direct awe of nature ("determinism"). Through irrigation canals, air conditioning, mountain tunnels, and satellite weather forecasting, humans moved from necessity to freedom ("possibilism"). Yet climate change and earthquakes prove nature still sets critical limits requiring sustainable adaptation.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why study Geomorphology alongside Human Geography?</span>
          <p><strong>Question:</strong> Show how physical landforms influence human settlements and agriculture.</p>
          <p><strong>Model Answer:</strong> Fertile alluvial plains (Indo-Gangetic, Nile) support dense cities and intensive rice/wheat farming, whereas rugged mountain relief limits transport and encourages pastoralism or terrace cultivation—proving physical and human geography form an inseparable whole.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Geospatial Toolkit</span>
          <p><strong>GIS (Geographic Information System)</strong> overlays digital map layers (soil, rainfall, roads) to site hospitals or flood shelters accurately, powered by satellite imagery (<em>Remote Sensing</em>).</p>
        </div>

        <h2>4. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Three Questions Rule:</strong> <em>What</em> &amp; <em>Where</em> are descriptive; <em>Why</em> turns Geography into an analytical explanatory science!</li>
            <li><strong>Pedology</strong> = Study of Soils; <strong>Hydrology</strong> = Study of Water; <strong>Geomorphology</strong> = Study of Landforms.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who introduced the 'Systematic Approach' to Geography, studying individual phenomena globally before tracing regional patterns?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Karl Ritter" },
            { id: "b", text: "Alexander von Humboldt" },
            { id: "c", text: "Eratosthenes" },
            { id: "d", text: "Alfred Wegener" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Alexander von Humboldt pioneered Systematic Geography, whereas Karl Ritter championed Regional Geography.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which branch of Geography sits at the interface between Physical Geography and Human Geography?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Climatology" },
            { id: "b", text: "Biogeography" },
            { id: "c", text: "Geomorphology" },
            { id: "d", text: "Cartography" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Biogeography (ecology, plant and animal geography) links physical habitats directly with human-environment interaction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL questions that Geography asks as a spatial scientific discipline:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "What features exist on Earth's surface?" },
            { id: "b", text: "Where are these features distributed spatially?" },
            { id: "c", text: "Why do causal relationships produce those patterns?" },
            { id: "d", text: "Which zodiac sign governs each continent?" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Geography systematically investigates What, Where, and Why (causal spatial processes).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The term 'Geography' was first coined by the Greek scholar Eratosthenes.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Eratosthenes combined 'geo' (Earth) and 'graphos' (description).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Origin and Evolution of the Earth",
      description:
        "Book 1, Ch. 2 — Early Nebular & Planetesimal theories, Big Bang Theory (13.7 billion years ago), Star & Planet formation, Earth's Differentiation, Atmosphere degassing, and Origin of Life.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Cosmic Timeline</h2>
        <p>How did a cloud of swirling hydrogen and cosmic dust evolve into a layered, ocean-covered living planet? Modern cosmology dates the universe's birth to the <strong>Big Bang</strong> <span class="note-formula">13.7 billion years ago</span>, our Solar System to <span class="note-formula">4.6 billion years ago</span>, and the earliest microbial life on Earth to roughly <span class="note-formula">3.8 billion years ago</span>.</p>
        <ul>
          <li>Contrast early theories (<strong>Kant–Laplace Nebular Hypothesis</strong>, Chamberlain–Moulton Planetesimal) with modern <strong>Big Bang</strong> (Edwin Hubble's expanding universe).</li>
          <li>Distinguish <strong>Terrestrial (inner rocky)</strong> planets from <strong>Jovian (outer gas-giant)</strong> planets.</li>
          <li>Trace Earth's three-stage atmospheric evolution and <strong>differentiation</strong> of core, mantle, and crust.</li>
        </ul>

        <h2>2. Hypotheses &amp; Solar System Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Theory / Concept</th>
              <th>Key Scientists</th>
              <th>Core Mechanism</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Nebular Hypothesis</strong></td>
              <td>Immanuel Kant (1755), revised by Pierre-Simon Laplace (1796)</td>
              <td>Planets condensed from a slowly rotating cloud of hot gas (nebula) around a youthful Sun</td>
            </tr>
            <tr>
              <td><strong>Planetesimal / Binary</strong></td>
              <td>Chamberlain &amp; Moulton (1900); Jeans &amp; Jeffreys</td>
              <td>Passing star pulled a cigar-shaped material filament from Sun, condensing into planetesimals</td>
            </tr>
            <tr>
              <td><strong>Big Bang Theory</strong></td>
              <td>Georges Lema&icirc;tre; Edwin Hubble (1920s redshift evidence)</td>
              <td>Singularity exploded 13.7 Ga ago; space itself expands; galaxies drift apart</td>
            </tr>
            <tr>
              <td><strong>Terrestrial vs Jovian</strong></td>
              <td>Mercury, Venus, Earth, Mars vs Jupiter, Saturn, Uranus, Neptune</td>
              <td>Inner planets stayed rocky/dense (solar wind blew off light H<sub>2</sub>/He); outer planets retained thick gaseous envelopes</td>
            </tr>
          </tbody>
        </table>

        <h3>Evolution of Earth's Lithosphere, Atmosphere &amp; Hydrosphere</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Differentiation &amp; Three Stages of Atmospheric Evolution</span>
          <ul>
            <li><strong>Density Differentiation:</strong> Early molten Earth separated by gravity—heavy <strong>iron &amp; nickel</strong> sank to form the Core, while lighter silicates rose to form the Mantle and Crust (further heated during the Moon-forming "Big Splat" impact ~4.44 Ga ago).</li>
            <li><strong>Stage 1 (Primordial Loss):</strong> Solar winds stripped Earth's initial hydrogen and helium envelope.</li>
            <li><strong>Stage 2 (Degassing):</strong> Cooling volcanoes vented water vapour, N<sub>2</sub>, CO<sub>2</sub>, CH<sub>4</sub>, and NH<sub>3</sub>; torrential rains filled basins to create oceans (~4.0 Ga ago), dissolving much CO<sub>2</sub>.</li>
            <li><strong>Stage 3 (Photosynthesis Oxygenation):</strong> Blue-green algae (cyanobacteria) in oceans evolved photosynthesis (~3.8–2.5 Ga ago), flooding oceans and eventually the atmosphere with free <strong>O<sub>2</sub></strong> (~2.0 Ga ago)!</li>
          </ul>
        </div>

        <h2>3. Solved Board Questions &amp; Conceptual Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why are Terrestrial Planets smaller and denser than Jovian Planets?</span>
          <p><strong>Question:</strong> Account for the sharp compositional contrast between inner rocky planets and outer gas giants.</p>
          <p><strong>Model Answer:</strong> (1) Near the Sun, intense temperatures prevented volatile gases from condensing, leaving only high-melting-point silicates and metals; (2) Intense early solar winds blew lighter hydrogen and helium out of the inner solar system; (3) Smaller terrestrial gravities could not retain light gases anyway, whereas distant, massive Jovian planets held huge H<sub>2</sub>/He atmospheres.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — What is a "Light Year"?</span>
          <p><strong>Question:</strong> Clarify why a light year is a unit of distance, not time, and calculate its approximate value.</p>
          <p><strong>Model Answer:</strong> One light year is the distance light travels in vacuum in one Earth year at <span class="note-formula">3 &times; 10<sup>5</sup> km/s</span>, equal to roughly <span class="note-formula">9.461 &times; 10<sup>12</sup> km</span>. Light from the Sun reaches Earth in 8.311 minutes.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Geological Time Scale</span>
          <p>Earth's 4.6-billion-year history spans four major eras/eons: <strong>Pre-Cambrian</strong> (life begins), <strong>Palaeozoic</strong> (amphibians/coal), <strong>Mesozoic</strong> (dinosaurs), and <strong>Cenozoic</strong> (mammals &amp; <em>Homo sapiens</em> in the Holocene epoch).</p>
        </div>

        <h2>4. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Steady State Theory (Fred Hoyle):</strong> Proposed universe remained roughly identical at all times—rejected in favour of Big Bang after Cosmic Microwave Background discovery.</li>
            <li><strong>Pluto Status:</strong> Reclassified as a <em>Dwarf Planet</em> by the IAU in August 2006.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Approximately how long ago did the Big Bang occur according to modern cosmology?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "4.6 billion years ago" },
            { id: "b", text: "13.7 billion years ago" },
            { id: "c", text: "3.8 billion years ago" },
            { id: "d", text: "65 million years ago" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Big Bang occurred ~13.7 billion years ago; Earth formed ~4.6 billion years ago.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which process added significant free oxygen (O2) to Earth's ancient atmosphere during the third stage of atmospheric evolution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Volcanic degassing" },
            { id: "b", text: "Solar wind stripping" },
            { id: "c", text: "Photosynthesis by early aquatic organisms" },
            { id: "d", text: "Meteorite bombardment" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Photosynthetic cyanobacteria flooded oceans and later the atmosphere with free oxygen starting ~2.5–2.0 billion years ago.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL Terrestrial (inner rocky) planets in our Solar System:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Mercury and Venus" },
            { id: "b", text: "Earth and Mars" },
            { id: "c", text: "Jupiter and Saturn" },
            { id: "d", text: "Neptune" },
          ],
          correctAnswers: ["a", "b"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Mercury, Venus, Earth, and Mars lie inside the asteroid belt and are rocky terrestrial planets.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: A 'Light Year' is a measure of cosmic time rather than distance.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. A light year is the distance light travels in one year (~9.46 x 10^12 km).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Interior of the Earth",
      description:
        "Book 1, Ch. 3 — Direct vs Indirect sources of Earth's interior, Earthquakes & Seismic Waves (P, S, Surface waves & Shadow Zones), Internal Structure (Crust, Mantle, Core), Volcanoes & Intrusive landforms.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Probing Earth's Interior</h2>
        <p>With Earth's radius averaging <span class="note-formula">6,370 km</span> and the deepest human borehole (Kola Peninsula) reaching only <strong>12 km</strong>, geologists rely mostly on <strong>indirect evidence</strong>—especially <strong>seismic waves</strong> generated by earthquakes—to map the Crust, Mantle, and Core, alongside volcanic magma, meteors, gravity anomalies, and geothermal gradients.</p>
        <ul>
          <li>Compare P-waves, S-waves, and Surface waves and explain the <strong>Shadow Zone</strong> (<span class="note-formula">105&deg;–145&deg;</span>).</li>
          <li>Map Earth's compositional layers and discontinuities (<strong>Moho</strong>, <strong>Asthenosphere</strong>, Outer Liquid Core, Inner Solid Core).</li>
          <li>Classify volcanic landforms (Shield, Composite, Caldera, Flood Basalt) and intrusive plutonic bodies (Batholiths, Laccoliths, Dykes, Sills).</li>
        </ul>

        <h2>2. Seismic Waves, Shadow Zones &amp; Earth's Layers</h2>
        <table>
          <thead>
            <tr>
              <th>Layer / Wave</th>
              <th>Properties &amp; Composition</th>
              <th>Key Depth / Behaviour</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>P-Waves (Primary)</strong></td>
              <td>Longitudinal (compressional) body waves; fastest; travel through <strong>solids, liquids &amp; gases</strong></td>
              <td>Refracted through core; shadow zone only between <strong>105&deg; and 145&deg;</strong></td>
            </tr>
            <tr>
              <td><strong>S-Waves (Secondary)</strong></td>
              <td>Transverse (shear) body waves; slower; travel <strong>ONLY through solids</strong>!</td>
              <td>Disappear completely beyond <strong>105&deg;</strong>—proving the Outer Core is <strong>liquid</strong>!</td>
            </tr>
            <tr>
              <td><strong>Crust</strong></td>
              <td>Outermost brittle shell: Continental (granitic, ~30–70 km) vs Oceanic (basaltic, ~5 km)</td>
              <td>Separated from Mantle by <strong>Mohorovi&#269;i&#263; (Moho) Discontinuity</strong></td>
            </tr>
            <tr>
              <td><strong>Mantle &amp; Asthenosphere</strong></td>
              <td>Extends from Moho to <strong>2,900 km</strong>; upper weak ductile zone up to 400 km = <em>Asthenosphere</em> (magma source)</td>
              <td>Crust + uppermost solid mantle = <strong>Lithosphere</strong> (10–200 km thick)</td>
            </tr>
            <tr>
              <td><strong>Core (NIFE)</strong></td>
              <td>Nickel &amp; Iron from 2,900 km to 6,370 km</td>
              <td>Outer Core = <strong>Liquid</strong>; Inner Core = <strong>Solid</strong> (immense pressure)</td>
            </tr>
          </tbody>
        </table>

        <h3>Volcanoes &amp; Intrusive Igneous Landforms</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Surface Volcanoes &amp; Sub-Surface Plutonic Bodies</span>
          <ul>
            <li><strong>Shield Volcanoes (Hawaii):</strong> Basaltic, fluid lava &rarr; broad gentle slopes. <strong>Composite Volcanoes (Mt. Fuji):</strong> Cooler viscous lava &rarr; steep explosive layers. <strong>Caldera:</strong> Collapsed summit depression. <strong>Flood Basalt Provinces (Deccan Traps):</strong> Vast fluid lava sheets.</li>
            <li><strong>Intrusive Forms:</strong> <em>Batholiths</em> (huge granite domes), <em>Laccoliths</em> (dome-shaped mushroom connected by pipe), <em>Lopoliths</em> (saucer-shaped), <em>Phacoliths</em> (wavy lens in folds), <em>Sills</em> (horizontal sheets), and <em>Dykes</em> (vertical wall-like intrusions).</li>
          </ul>
        </div>

        <h2>3. Solved Board Questions &amp; Conceptual Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Focus vs Epicentre &amp; Richter vs Mercalli</span>
          <p><strong>Question:</strong> Distinguish between Focus and Epicentre, and between Richter Scale and Mercalli Scale.</p>
          <p><strong>Model Answer:</strong> The <strong>Focus (Hypocentre)</strong> is the underground point where rock ruptures and seismic energy radiates; the <strong>Epicentre</strong> is the point on Earth's surface vertically above the focus, first hit by waves. The <strong>Richter Scale</strong> (0–10 logarithmic) measures objective earthquake <em>magnitude</em> (energy released), whereas the <strong>Mercalli Scale</strong> (I–XII) measures subjective visible <em>intensity</em> (damage to buildings/people).</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — How S-waves prove a Liquid Outer Core</span>
          <p><strong>Question:</strong> Why does the S-wave shadow zone cover over 40% of Earth's surface?</p>
          <p><strong>Model Answer:</strong> Because transverse shear (S) waves cannot propagate through liquids lacking shear strength, any S-wave directed toward Earth's core beyond 105&deg; from the epicentre is absorbed by the molten outer core—casting a massive shadow zone from 105&deg; to 105&deg; on the opposite hemisphere.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Surface Waves (L-waves)</span>
          <p>Though slowest to arrive at seismographs, <strong>Surface waves</strong> travel along Earth's crust with intense rolling/shaking motion—causing the greatest structural collapse during earthquakes.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Lithosphere != Crust:</strong> Lithosphere includes BOTH the Crust AND the solid uppermost part of the Mantle down to the Asthenosphere!</li>
            <li><strong>Silica vs Mafic Rocks:</strong> Continental crust is lighter granitic (<em>SIAL</em>), whereas thinner oceanic crust is denser basaltic (<em>SIMA</em>).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which type of seismic body wave cannot travel through liquid materials, creating a huge shadow zone beyond 105 degrees from an earthquake epicentre?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "P-waves (Primary waves)" },
            { id: "b", text: "S-waves (Secondary waves)" },
            { id: "c", text: "Rayleigh waves" },
            { id: "d", text: "Sound waves" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "S-waves are transverse shear waves that cannot pass through the liquid Outer Core, leaving a shadow zone beyond 105 degrees.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which intrusive igneous rock body is a horizontal sheet parallel to surrounding rock strata, as opposed to a vertical wall-like 'dyke'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Batholith" },
            { id: "b", text: "Sill" },
            { id: "c", text: "Caldera" },
            { id: "d", text: "Cinder cone" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Horizontal tabular intrusions are called sills; near-vertical cross-cutting walls are called dykes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate statements about Earth's internal structure:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Lithosphere consists of the Crust plus the uppermost solid Mantle" },
            { id: "b", text: "The Asthenosphere is the mechanically weak, partially molten upper mantle zone supplying magma" },
            { id: "c", text: "The Outer Core is solid and the Inner Core is liquid" },
            { id: "d", text: "Oceanic crust is thinner (~5 km) and denser (basaltic) than continental crust" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "It is the Outer Core that is liquid (stopping S-waves) and the Inner Core that is solid due to immense overburden pressure.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Mercalli Scale measures the total energy released at the earthquake focus, whereas the Richter Scale measures visible damage intensity.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The reverse is true: Richter measures magnitude (energy released), while Mercalli measures intensity (observed damage).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Distribution of Oceans and Continents",
      description:
        "Book 1, Ch. 4 — Alfred Wegener's Continental Drift (Pangaea & Panthalassa), Arthur Holmes' Convection Currents, Harry Hess's Seafloor Spreading, Plate Tectonics (Divergent, Convergent, Transform), and India's northward drift.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; From Continental Drift to Plate Tectonics</h2>
        <p>Why do the coastlines of South America and Africa fit like jigsaw puzzle pieces? In <strong>1912</strong>, German meteorologist <strong>Alfred Wegener</strong> proposed the <strong>Continental Drift Theory</strong>—arguing all landmasses once formed one supercontinent, <strong>Pangaea</strong>, surrounded by a mega-ocean, <strong>Panthalassa</strong>. Though Wegener's forces were inadequate, post-WWII ocean-floor mapping led to <strong>Seafloor Spreading</strong> (Harry Hess, 1961) and the unified <strong>Theory of Plate Tectonics</strong> (McKenzie, Parker &amp; Morgan, 1967).</p>
        <ul>
          <li>Evaluate five evidences supporting Wegener's Continental Drift.</li>
          <li>Explain how magnetic striping and young mid-oceanic ridge rocks proved <strong>Seafloor Spreading</strong>.</li>
          <li>Classify the 7 major tectonic plates and three boundary types, and trace the <strong>Indian Plate's</strong> collision with Eurasia.</li>
        </ul>

        <h2>2. Continental Drift vs Seafloor Spreading vs Plate Tectonics</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Five Classic Evidences for Continental Drift (Wegener)</span>
          <ol>
            <li><strong>Jigsaw Fit:</strong> Matching Atlantic coastlines of Africa and South America (confirmed at 1,000-fathom depth by Bullard, 1964).</li>
            <li><strong>Identical Age &amp; Rock Belts:</strong> 2,000-Ma ancient rocks of Brazil match Western Africa.</li>
            <li><strong>Tillite (Glacial Deposits):</strong> Gondwana glacial tillites appear across India, Africa, Falklands, Madagascar, Antarctica, and Australia!</li>
            <li><strong>Placer Deposits:</strong> Gold veins in Ghana lack local source rocks and match veins in Brazil.</li>
            <li><strong>Fossil Distribution:</strong> Identical land/freshwater fossils like <em>Mesosaurus</em> and <em>Glossopteris</em> occur across separated southern oceans.</li>
          </ol>
        </div>

        <h3>Three Types of Tectonic Plate Boundaries</h3>
        <table>
          <thead>
            <tr>
              <th>Boundary Type</th>
              <th>Plate Motion</th>
              <th>Key Landforms &amp; Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Divergent (Constructive)</strong></td>
              <td>Plates pull apart; new basaltic crust wells up from mantle</td>
              <td>Mid-Atlantic Ridge, East African Rift Valley</td>
            </tr>
            <tr>
              <td><strong>Convergent (Destructive)</strong></td>
              <td>Plates collide; denser oceanic plate subducts under continental/oceanic plate, or two continents crumple</td>
              <td>Ocean-Continent: Andes; Ocean-Ocean: Mariana Trench &amp; Japan Island Arc; Continent-Continent: <strong>Himalayas</strong></td>
            </tr>
            <tr>
              <td><strong>Transform (Conservative)</strong></td>
              <td>Plates slide horizontally past each other without creating or destroying crust</td>
              <td>San Andreas Fault (California), oceanic fracture zones</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Movement of the Indian Plate</h2>
        <p>Originally part of southern Gondwanaland near <span class="note-formula">50&deg;S</span> latitude 140 Ma ago, the Indian Plate broke away and drifted rapidly northward across the <strong>Tethys Sea</strong>. Around <span class="note-formula">60 Ma ago</span>, it passed over the R&eacute;union volcanic hotspot, erupting vast basaltic lava to form the <strong>Deccan Traps</strong>. Colliding with the Eurasian Plate roughly <span class="note-formula">40–50 Ma ago</span>, it crumpled Tethys sediments into the still-rising <strong>Himalayas</strong>!</p>

        <h2>4. Solved Board Questions &amp; Conceptual Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Why did geologists initially reject Wegener?</span>
          <p><strong>Question:</strong> Identify the fatal weakness in Wegener's 1912 drift mechanism and how Plate Tectonics solved it.</p>
          <p><strong>Model Answer:</strong> Wegener proposed that lighter continents "ploughed" through solid ocean floors driven by Earth's rotation (<em>pole-fleeing force</em>) and lunar tidal drag—forces millions of times too weak! Later, <strong>Arthur Holmes</strong> (1930s) identified radioactive <strong>mantle convection currents</strong>, and Plate Tectonics showed that whole rigid <em>lithospheric plates</em> (carrying both continents and ocean floors together) glide passively over the ductile asthenosphere.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Proof of Seafloor Spreading</span>
          <p><strong>Question:</strong> State three ocean-floor discoveries that confirmed Harry Hess's Seafloor Spreading hypothesis.</p>
          <p><strong>Model Answer:</strong> (1) Oceanic crust is far younger (&le;200 Ma) than continents (&gt;3,200 Ma); (2) Symmetrical alternating normal/reversed <strong>palaeomagnetic stripes</strong> mirror each other on both sides of mid-ocean ridges; (3) Rocks grow progressively older with distance away from ridge crests.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Seven Major Plates</span>
          <p>Antarctica, North American, South American, Pacific (largest, almost wholly oceanic), India-Australia-New Zealand, Africa, and Eurasia-Atlantic plates—alongside minor plates like Cocos, Nazca, Arabian, Philippine, Caroline, and Fuji.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Laurasia vs Gondwanaland:</strong> Pangaea first split ~200 Ma ago into northern <em>Laurasia</em> and southern <em>Gondwanaland</em> (which included India!).</li>
            <li><strong>Ring of Fire:</strong> Circum-Pacific convergent subduction zones host the majority of Earth's active volcanoes and deep-focus earthquakes.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which scientist proposed the 'Seafloor Spreading' hypothesis in 1961 based on mid-oceanic ridge magma upwelling and palaeomagnetic symmetry?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Alfred Wegener" },
            { id: "b", text: "Harry Hess" },
            { id: "c", text: "Arthur Holmes" },
            { id: "d", text: "Eratosthenes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Harry Hess formulated Seafloor Spreading in 1961; Arthur Holmes proposed mantle convection earlier in the 1930s.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which tectonic plate boundary creates the Himalayas through continent-continent collision?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Divergent boundary" },
            { id: "b", text: "Transform fault boundary" },
            { id: "c", text: "Convergent boundary" },
            { id: "d", text: "Passive margin" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The convergent collision between the northward-moving Indian Plate and the Eurasian Plate uplifted the Himalayas.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid pieces of evidence cited by Alfred Wegener for Continental Drift:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Jigsaw fit of opposing Atlantic coastlines of Africa and South America" },
            { id: "b", text: "Gondwana glacial tillite deposits shared across India, Africa, Australia, and Antarctica" },
            { id: "c", text: "Identical Mesosaurus fossils found in Brazil and South Africa" },
            { id: "d", text: "Symmetrical magnetic reversals on either side of the Mid-Atlantic Ridge" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Magnetic striping on mid-ocean ridges was discovered decades after Wegener's death to prove Seafloor Spreading.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Oceanic crust is generally much younger (<200 million years old) than continental cratons (>3 billion years old) because oceanic plates are continuously recycled at subduction trenches.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. New oceanic crust forms at divergent ridges and is destroyed at convergent subduction zones.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Minerals and Rocks",
      description:
        "Book 1, Ch. 5 — Earth's 8 major crustal elements, physical properties of minerals (Mohs hardness, cleavage, lustre), Major rock-forming minerals (Feldspar, Quartz, Pyroxene, Mica), Igneous/Sedimentary/Metamorphic rocks, and the Rock Cycle.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Crustal Elements</h2>
        <p>Nearly <strong>98%</strong> of Earth's crust is built from just eight chemical elements—led by <strong>Oxygen (46.6%)</strong>, <strong>Silicon (27.7%)</strong>, Aluminium (8.1%), and Iron (5.0%). These combine into naturally occurring inorganic substances with orderly atomic structures called <strong>minerals</strong>, which aggregate into three primary rock families—<strong>Igneous</strong>, <strong>Sedimentary</strong>, and <strong>Metamorphic</strong>—linked dynamically by the <strong>Rock Cycle</strong>.</p>
        <ul>
          <li>Recall the major rock-forming silicate/oxide minerals and Mohs' 10-point hardness scale.</li>
          <li>Classify Igneous (plutonic vs volcanic), Sedimentary (mechanically, organically, chemically formed), and Metamorphic (foliated vs non-foliated) rocks.</li>
          <li>Trace transformations across the cyclic <strong>Rock Cycle</strong>.</li>
        </ul>

        <h2>2. Mineral Properties &amp; Three Rock Families</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Rock-Forming Minerals &amp; Physical Diagnostics</span>
          <ul>
            <li><strong>Feldspar (~50% of crust):</strong> Light cream/salmon pink; rich in Si, O, Na/K/Ca; widely used in ceramics and glass.</li>
            <li><strong>Quartz:</strong> Pure silica (<span class="note-formula">SiO<sub>2</sub></span>), hardness 7, glassy, virtually insoluble in water—used in radio &amp; radar oscillators.</li>
            <li><strong>Pyroxene, Amphibole &amp; Olivine:</strong> Dark greenish-black iron-magnesium silicates common in basalt and meteorites.</li>
            <li><strong>Mica (Muscovite/Biotite):</strong> Splits easily into thin elastic sheets; essential electrical insulator.</li>
            <li><strong>Mohs Hardness Scale (1–10):</strong> 1 Talc (softest) &rarr; 2 Gypsum &rarr; 3 Calcite &rarr; 4 Fluorite &rarr; 5 Apatite &rarr; 6 Feldspar &rarr; 7 Quartz &rarr; 8 Topaz &rarr; 9 Corundum &rarr; 10 Diamond (hardest).</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>Rock Family</th>
              <th>Formation Process</th>
              <th>Sub-types &amp; Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Igneous ("Primary Rocks")</strong></td>
              <td>Cooling &amp; solidification of magma/lava</td>
              <td><strong>Plutonic</strong> (slow cooling underground &rarr; large crystals): <em>Granite, Gabbro</em>; <strong>Volcanic</strong> (rapid surface cooling &rarr; fine grains): <em>Basalt, Obsidian</em></td>
            </tr>
            <tr>
              <td><strong>Sedimentary</strong></td>
              <td>Weathering, transport, deposition &amp; <strong>lithification</strong> (compaction + cementation)</td>
              <td><strong>Mechanical:</strong> Sandstone, Shale, Conglomerate; <strong>Organic:</strong> Coal, Chalk, Limestone; <strong>Chemical:</strong> Halite (rock salt), Potash, Chert</td>
            </tr>
            <tr>
              <td><strong>Metamorphic</strong></td>
              <td>Recrystallisation under intense <strong>P</strong>ressure, <strong>V</strong>olume &amp; <strong>T</strong>emperature (PVT) without full melting</td>
              <td><strong>Foliated/Banded:</strong> Slate (from shale), Schist, <em>Gneiss</em> (from granite); <strong>Non-foliated:</strong> <em>Marble</em> (from limestone), <em>Quartzite</em> (from sandstone)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved Board Questions &amp; The Rock Cycle</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Explaining the Rock Cycle</span>
          <p><strong>Question:</strong> Trace how a granite boulder can transform into sandstone, then quartzite, and eventually return to magma.</p>
          <p><strong>Model Answer:</strong> Deep plutonic <strong>Granite</strong> (igneous) is uplifted and weathered into quartz sand grains, deposited in rivers/seas, and lithified into <strong>Sandstone</strong> (sedimentary). Under deep tectonic burial heat and pressure, sandstone recrystallises into <strong>Quartzite</strong> (metamorphic). If subducted deeper into the mantle, quartzite melts back into magma—restarting the Rock Cycle!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Dynamic vs Thermal Metamorphism</span>
          <p><strong>Question:</strong> Distinguish between Dynamic Metamorphism and Thermal (Contact/Regional) Metamorphism.</p>
          <p><strong>Model Answer:</strong> <em>Dynamic metamorphism</em> alters rock texture purely through mechanical crushing and shearing along fault zones without major chemical change. <em>Thermal metamorphism</em> alters mineral composition via intense heat—either locally near hot magma intrusions (<em>contact metamorphism</em>) or across wide mountain belts under tectonic heat plus directed pressure (<em>regional metamorphism</em>).</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Foliation vs Banding</span>
          <p>Under intense directed pressure, platy minerals align in parallel layers (<strong>foliation</strong>, e.g., slate/schist), or segregate into alternating light and dark mineral ribbons (<strong>banding</strong>, characteristic of <em>Gneiss</em>).</p>
        </div>

        <h2>4. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Most Abundant Element in Crust vs Whole Earth:</strong> In Earth's <em>Crust</em>, it is <strong>Oxygen (46.6%)</strong>; in the <em>Whole Earth</em> (including Core), it is Iron!</li>
            <li><strong>Fossils exist almost exclusively in Sedimentary rocks</strong>—igneous magma destroys fossils and metamorphism usually obliterates them.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which element constitutes the highest percentage (~46.6%) by weight of the Earth's crust?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Silicon" },
            { id: "b", text: "Oxygen" },
            { id: "c", text: "Iron" },
            { id: "d", text: "Aluminium" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Oxygen makes up 46.6% of Earth's crust by weight, followed by Silicon (27.7%), Aluminium (8.1%), and Iron (5.0%).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which metamorphic rock forms when limestone undergoes recrystallisation under high temperature and pressure?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Quartzite" },
            { id: "b", text: "Marble" },
            { id: "c", text: "Slate" },
            { id: "d", text: "Basalt" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Limestone metamorphoses into Marble; Sandstone becomes Quartzite; Shale becomes Slate.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about Rocks and Minerals:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Slow cooling of magma deep underground produces coarse-grained plutonic igneous rocks like Granite" },
            { id: "b", text: "Feldspar forms roughly half of the Earth's crust" },
            { id: "c", text: "Lithification turns loose sediments into solid sedimentary rock through compaction and cementation" },
            { id: "d", text: "Talc is the hardest mineral (10) on Mohs Hardness Scale" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Talc is 1 (softest) and Diamond is 10 (hardest) on Mohs Hardness Scale.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Fossils of ancient plants and animals are most commonly preserved inside Sedimentary rocks.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Layer-by-layer deposition under ambient temperatures preserves organic shells and imprints inside sedimentary strata.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Geomorphic Processes",
      description:
        "Book 1, Ch. 6 — Endogenic (Diastrophism, Volcanism) vs Exogenic (Weathering, Mass Movements, Erosion & Deposition) forces; Chemical, Physical & Biological Weathering; Soil Formation factors.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Forces Shaping Relief</h2>
        <p>Earth's surface is a ceaseless battlefield between two opposing geomorphic forces: <strong>Endogenic forces</strong> (powered by internal geothermal/radioactive heat), which build mountains and plateaus, and <strong>Exogenic forces</strong> (powered by solar energy and gravity), which wear down highlands (<em>degradation</em>) and fill lowlands (<em>aggradation</em>) in an ongoing process called <strong>gradation</strong>.</p>
        <ul>
          <li>Distinguish <strong>Orogenic</strong> (mountain-building) and <strong>Epeirogenic</strong> (continental uplift) diastrophism.</li>
          <li>Classify Chemical, Physical (Mechanical), and Biological <strong>Weathering</strong> processes.</li>
          <li>Contrast <strong>Mass Movements</strong> (gravity-driven, no geomorphic agent) from <strong>Erosion</strong> and trace <strong>Soil Formation (Pedogenesis)</strong>.</li>
        </ul>

        <h2>2. Endogenic vs Exogenic Processes</h2>
        <table>
          <thead>
            <tr>
              <th>Process Category</th>
              <th>Sub-Processes</th>
              <th>Key Mechanism &amp; Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Endogenic: Diastrophism</strong></td>
              <td>Orogeny, Epeirogeny, Earthquakes, Plate Tectonics</td>
              <td><em>Orogeny</em> folds narrow belts into mountains; <em>Epeirogeny</em> uplifts/warps broad continental blocks gently</td>
            </tr>
            <tr>
              <td><strong>Exogenic: Chemical Weathering</strong></td>
              <td>Solution, Carbonation, Hydration, Oxidation &amp; Reduction</td>
              <td>Dissolves limestone (carbonic acid), swells minerals (hydration), rusts iron rocks (red soils via oxidation)</td>
            </tr>
            <tr>
              <td><strong>Exogenic: Physical Weathering</strong></td>
              <td>Unloading/Exfoliation, Thermal Expansion, Frost Wedging, Salt Crystallisation</td>
              <td>Onion-skin peeling (exfoliation domes); freeze-thaw wedging splits alpine rocks</td>
            </tr>
            <tr>
              <td><strong>Mass Movements</strong></td>
              <td>Slow (Soil Creep, Solifluction) vs Rapid (Earthflow, Mudflow, Debris Avalanche, Landslide/Slump)</td>
              <td>Driven <strong>purely by gravity</strong> along slopes—water lubricates soil without carrying debris like a river!</td>
            </tr>
          </tbody>
        </table>

        <h3>Soil Formation (Pedogenesis): Five Controlling Factors</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Active vs Passive Soil Factors</span>
          <ul>
            <li><strong>Passive Factors:</strong> (1) <em>Parent Material</em> (determines initial mineral texture, e.g., Deccan basalt &rarr; black cotton soil); (2) <em>Topography</em> (steep slopes stay thin, flat plains develop deep soils); (3) <em>Time</em> (mature horizons need centuries).</li>
            <li><strong>Active Factors:</strong> (4) <em>Climate</em> (rainfall drives leaching/eluviation; warmth speeds chemical decay and humus breakdown); (5) <em>Biological Activity</em> (nitrogen-fixing bacteria, earthworms, roots add humus and mix horizons).</li>
          </ul>
        </div>

        <h2>3. Solved Board Questions &amp; Conceptual Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — Weathering vs Erosion vs Mass Movement</span>
          <p><strong>Question:</strong> Clearly differentiate Weathering, Mass Movement, and Erosion.</p>
          <p><strong>Model Answer:</strong> <strong>Weathering</strong> is <em>in-situ</em> (on-site) disintegration and decomposition of rocks with virtually zero transport. <strong>Mass Movement</strong> shifts weathered rock debris downslope solely under <em>gravity</em> without a moving medium. <strong>Erosion</strong> actively picks up and transports debris via kinetic mobile agents—running water, wind, glaciers, waves, or groundwater.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Why is Weathering vital for the Economy and Biosphere?</span>
          <p><strong>Question:</strong> Explain why weathering is essential beyond just forming soil.</p>
          <p><strong>Model Answer:</strong> Besides producing fertile regolith and soil supporting forests and crops, weathering causes <strong>mineral enrichment</strong>—leaching away soluble waste while concentrating valuable ores like <strong>bauxite (aluminium), iron, manganese, and copper</strong> into economically mineable deposits!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Exfoliation Domes &amp; Tors</span>
          <p>When overlying rock erodes away (<em>unloading</em>), buried granite expands upward along curved fractures, peeling in concentric sheets to form smooth <strong>exfoliation domes</strong> (such as Stone Mountain or granite domes in South India).</p>
        </div>

        <h2>4. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Mass wasting is NOT Erosion:</strong> Neither wind, river, nor ice carries debris in landslides—gravity alone acts directly on saturated or unstable slopes!</li>
            <li><strong>Humus in Tropical vs Temperate Soils:</strong> Humid tropical forests look lush, yet intense bacterial activity breaks down dead leaves rapidly, leaving tropical soils surprisingly low in humus!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which statement accurately distinguishes 'Weathering' from 'Erosion'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Weathering transports rocks over long distances, whereas erosion breaks rocks in place" },
            { id: "b", text: "Weathering is an in-situ breakdown of rocks with little to no motion, whereas erosion involves transport by moving agents" },
            { id: "c", text: "Weathering is endogenic, whereas erosion is exogenic" },
            { id: "d", text: "Only glaciers cause weathering" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Weathering occurs in place (in-situ), while erosion uses kinetic agents (rivers, wind, glaciers, waves) to transport debris.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which chemical weathering process gives iron-rich rocks and tropical soils a characteristic reddish-brown colour?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Carbonation" },
            { id: "b", text: "Oxidation" },
            { id: "c", text: "Frost wedging" },
            { id: "d", text: "Exfoliation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Oxidation reacts atmospheric oxygen dissolved in water with iron minerals to form reddish iron oxides (rust).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements regarding Soil Formation (Pedogenesis) and Mass Movements:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Climate and biological activity are the two active factors of soil formation" },
            { id: "b", text: "Parent material, topography, and time are passive soil-forming factors" },
            { id: "c", text: "Mass movements such as landslides and soil creep are driven directly by gravity rather than wind or river transport" },
            { id: "d", text: "Orogeny refers to gentle continental warping rather than mountain-building folding" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Orogeny is intense mountain-building folding, whereas Epeirogeny is gentle continental uplift/warping.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Exfoliation domes typically form when unloading of overlying rocks allows underlying granite to expand and peel in curved sheets.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Pressure release (unloading) and thermal expansion cause curved outer rock slabs to spall off.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Landforms and their Evolution",
      description:
        "Book 1, Ch. 7 — Erosional and Depositional landforms sculpted by five geomorphic agents: Running Water (Fluvial), Groundwater (Karst), Glaciers, Waves/Currents (Coastal), and Wind (Aeolian).",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Geomorphic Sculptors</h2>
        <p>Every landscape tells a story of how a specific <strong>geomorphic agent</strong>—rivers, underground water, glaciers, ocean waves, or desert winds—carved and deposited sediments over Youth, Mature, and Old evolutionary stages. Mastering which landforms are <strong>erosional</strong> and which are <strong>depositional</strong> across all five agents is one of the highest-yield topics in Class 11 Geography.</p>
        <ul>
          <li>Trace a river's profile from V-shaped gorges and waterfalls to ox-bow lakes, floodplains, and deltas.</li>
          <li>Recognise Karst limestone features (sinkholes, stalactites/stalagmites) and Glacial topography (cirques, moraines, eskers).</li>
          <li>Differentiate Coastal cliffs/spits and Aeolian mushroom rocks/barchans.</li>
        </ul>

        <h2>2. Master Matrix: Erosional vs Depositional Landforms</h2>
        <table>
          <thead>
            <tr>
              <th>Geomorphic Agent</th>
              <th>Erosional Landforms</th>
              <th>Depositional Landforms</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Running Water (Fluvial)</strong></td>
              <td>V-shaped valleys, Gorges, Canyons, Potholes, Plunge pools, River terraces, Incised meanders</td>
              <td>Alluvial fans, Floodplains, Natural levees, Point bars, Ox-bow lakes, Braided channels, <strong>Deltas</strong></td>
            </tr>
            <tr>
              <td><strong>2. Groundwater (Karst)</strong></td>
              <td>Swallow holes, Sinkholes (Dolines), Uvalas, Lapies (limestone pavements), Caves</td>
              <td><strong>Stalactites</strong> (hang from cave ceiling), <strong>Stalagmites</strong> (grow up from floor), Pillars/Columns</td>
            </tr>
            <tr>
              <td><strong>3. Glaciers</strong></td>
              <td><strong>Cirques</strong> (armchair hollows), Horns (Matterhorn) &amp; Ar&ecirc;tes, <strong>U-shaped valleys</strong>, Hanging valleys, Fjords</td>
              <td><strong>Moraines</strong> (terminal, lateral, medial, ground), Eskers (sinuous ridges), Outwash plains, <strong>Drumlins</strong> ("basket of eggs")</td>
            </tr>
            <tr>
              <td><strong>4. Waves &amp; Currents (Coastal)</strong></td>
              <td>Wave-cut cliffs, Terraces, Sea caves, Sea arches, Sea stacks</td>
              <td>Beaches, Dunes, Offshore bars, Barrier bars, <strong>Spits</strong>, Lagoons</td>
            </tr>
            <tr>
              <td><strong>5. Wind (Aeolian — Arid)</strong></td>
              <td>Pediments &amp; Pediplains, Playas, Deflation hollows, <strong>Mushroom / Pedestal rocks</strong></td>
              <td>Sand dunes: <strong>Barchans</strong> (crescent horns pointing downwind), Seif, Parabolic, Transverse, Longitudinal</td>
            </tr>
          </tbody>
        </table>

        <h3>Stages of Fluvial Evolution</h3>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Youth &rarr; Mature &rarr; Old River Cycle (W.M. Davis)</span>
          <ul>
            <li><strong>Youth:</strong> Steep gradient, rapid downcutting, V-shaped valleys, waterfalls, narrow divides—almost no floodplains.</li>
            <li><strong>Mature:</strong> Lateral erosion widens valleys, trunk streams meander across floodplains, divides narrow.</li>
            <li><strong>Old Age:</strong> Gentle slope, vast floodplains with natural levees, ox-bow lakes, distributary deltas, and residual hills (<em>monadnocks</em>) over a flat <em>peneplain</em>.</li>
          </ul>
        </div>

        <h2>3. Solved Board Questions &amp; Conceptual Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 1 — How does an Ox-Bow Lake form?</span>
          <p><strong>Question:</strong> Explain the sequential formation of an ox-bow lake along a mature/old river.</p>
          <p><strong>Model Answer:</strong> On flat floodplains, a river develops sweeping S-shaped <strong>meanders</strong>—eroding the outer concave bank while depositing sediment (<em>point bars</em>) on the inner convex bank. As loops grow tighter, only a narrow neck separates adjacent bends. During a flood, the river cuts straight across the neck, abandoning the old curved loop, which silts up at its ends to become a crescent-shaped <strong>ox-bow lake</strong>.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Example 2 — Barchans vs Parabolic Dunes</span>
          <p><strong>Question:</strong> How can you tell a Barchan dune apart from a Parabolic dune in aerial photographs?</p>
          <p><strong>Model Answer:</strong> Both are crescent-shaped, yet opposite in orientation: in a <strong>Barchan</strong> (sparse sand, zero vegetation), the two tapered horns point <em>downwind</em>; in a <strong>Parabolic dune</strong> (partially anchored by desert shrubs), wind blows out the centre while plants hold the tips, so horns point <em>upwind</em>!</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Memory Trick — Stalactite vs Stalagmite</span>
          <p>Stalac<strong>t</strong>ite holds <strong>t</strong>ight to the <strong>c</strong>eiling (C for Ceiling); Stalag<strong>m</strong>ite grows up from the <strong>g</strong>round (G for Ground) when calcium carbonate drips evaporate!</p>
        </div>

        <h2>4. Common Misconceptions &amp; Revision Summary</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution &amp; High-Yield Facts</span>
          <ul>
            <li><strong>Gorge vs Canyon:</strong> A gorge has steep, nearly vertical walls of roughly equal top-and-bottom width; a canyon is much wider at the top than at the bottom (step-like sides in horizontal sedimentary rocks, e.g., Grand Canyon).</li>
            <li><strong>V-shaped vs U-shaped Valley:</strong> Rivers cut <strong>V</strong>-shaped valleys; Glaciers scour flat-bottomed, steep-walled <strong>U</strong>-shaped glacial troughs!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which pair correctly matches a geomorphic agent with an EROSIONAL landform it produces?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Glacier — Drumlin" },
            { id: "b", text: "Glacier — Cirque" },
            { id: "c", text: "Wind — Barchan" },
            { id: "d", text: "Groundwater — Stalagmite" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Cirques (armchair-shaped hollows at valley heads) are glacial erosional features; drumlins, barchans, and stalagmites are depositional.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What crescent-shaped sand dunes form under steady wind and limited sand supply, with horns pointing downwind?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Seif dunes" },
            { id: "b", text: "Barchans" },
            { id: "c", text: "Playas" },
            { id: "d", text: "Eskers" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Barchans are crescent dunes whose tapered wings point downwind; seifs are longitudinal ridges.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL depositional landforms from the options below:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "River Delta and Natural Levee" },
            { id: "b", text: "Glacial Moraines and Eskers" },
            { id: "c", text: "Karst Stalactites and Stalagmites" },
            { id: "d", text: "Sea Stacks and Wave-cut Cliffs" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Sea stacks and wave-cut cliffs are coastal erosional landforms, whereas deltas, moraines, eskers, and stalactites/stalagmites are depositional.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Glaciers carve steep-walled U-shaped troughs, whereas running rivers typically carve V-shaped valleys in their youthful stage.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Broad, heavy ice mass abrades valley walls and floor evenly into a U-profile.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
