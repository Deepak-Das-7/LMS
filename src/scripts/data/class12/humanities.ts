import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS12_HISTORY: SeedSubjectSpec = {
  name: "History",
  description:
    "NCERT Class 12 History (2026–27) — Complete coverage of Themes in Indian History Parts I, II & III: Harappan Archaeology, Mauryan & Gupta Polity, Mahabharata Social History, Buddhism & Stupas, Al-Biruni/Ibn Battuta/Bernier, Bhakti-Sufi Traditions, Vijayanagara, Mughal Agrarian Society, Colonialism & 1857, Gandhian Era, and Framing of the Constitution.",
  books: [
    {
      title: "Class 12 History — Themes in Indian History Chronology, Sources & Map Compendium",
      author: "EduPulse Humanities Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Downloadable revision handbook covering all 12 chapters of Themes in Indian History (Parts I, II & III) with archaeological sites, epigraphic sources, traveller accounts, Bhakti-Sufi saints, 1857 centres, Gandhian Satyagrahas, and Constituent Assembly debates.",
      fileName: "class12-history-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Part I: Ancient India (Themes 1 to 4)",
          lines: [
            "1. Bricks, Beads and Bones: Mature Harappan (c. 2600-1900 BCE); Mohenjodaro (Great Bath, Citadel/Lower Town), Lothal/Chanhudaro (bead-making), Shortughai (lapis lazuli), Cunningham vs Marshall vs Wheeler, weights (binary/decimal 16).",
            "2. Kings, Farmers and Towns: 16 Mahajanapadas (Magadha supreme), James Prinsep deciphered Brahmi & Kharosthi (1838), Asokan Dhamma, Prayaga Prashasti (Harishena on Samudragupta), Agrahara & Prabhavati Gupta grants, Punch-marked coins & Kushana/Gupta gold.",
            "3. Kinship, Caste and Class: V.S. Sukthankar critical edition of Mahabharata (1919-1966), Patriliny, 8 forms of marriage, Gotra rules (Satavahana matronymics), Varna vs Jati, Chandalas (Manusmriti vs Fa Xian/Xuan Zang).",
            "4. Thinkers, Beliefs and Buildings: Sanchi Stupa (Bhopal Begums: Shahjehan & Sultan Jehan Begum), 24 Tirthankaras (Mahavira, Ahimsa), Buddha (Four Noble Truths, Eightfold Path, Sangha, Therigatha), Hinayana vs Mahayana, Kailashnatha temple.",
          ],
        },
        {
          heading: "Part II: Medieval India (Themes 5 to 8)",
          lines: [
            "5. Through the Eyes of Travellers: Al-Biruni (Kitab-ul-Hind, 11th c., Sanskritic tradition, Varna comparison), Ibn Battuta (Rihla, 14th c., Muhammad bin Tughlaq, coconut & paan, uluq/dawa postal system), Francois Bernier (17th c., Crown ownership of land thesis).",
            "6. Bhakti-Sufi Traditions: Saguna vs Nirguna, Alvars (Nalayira Divyaprabandham, Andal) & Nayanars (Tevaram, Karaikkal Ammaiyar), Virashaivas (Basavanna, Vachanas), Sufis (Chishti silsila, Shaikh Nizamuddin Auliya, Khanqah, Sama), Kabir, Baba Guru Nanak, Mirabai.",
            "7. An Imperial Capital: Vijayanagara: Founded 1336 (Harihara & Bukka), Colin Mackenzie (1800), Krishnadeva Raya (Amuktamalyada, Tuluva dynasty), Battle of Talikota (1565), Mahanavami Dibba, Lotus Mahal, Virupaksha & Vitthala temples.",
            "8. Peasants, Zamindars and the State: Ain-i-Akbari (Abu'l Fazl), Khud-kashta vs Pahi-kashta, Jins-i-Kamil, Panchayats & Muqaddam, Milkiyat of Zamindars, Jama vs Hasil, Dahsala system (Todar Mal).",
          ],
        },
        {
          heading: "Part III: Modern India & Constitution (Themes 9 to 12)",
          lines: [
            "9. Colonialism and the Countryside: Permanent Settlement (1793, Cornwallis, Sunset Law, Jotedars of North Bengal), Fifth Report (1813), Paharias (hoe) vs Santhals (plough, Damin-i-Koh, Sidhu Manjhi 1855-56), Deccan Riots (1875, Ryotwari, American Civil War cotton boom).",
            "10. Rebels and the Raj (1857): Meerut (10 May 1857), Delhi (Bahadur Shah Zafar), Kanpur (Nana Sahib), Jhansi (Rani Lakshmi Bai), Lucknow (Begum Hazrat Mahal, Awadh Subsidiary Alliance 1801 & Summary Settlement 1856), Azamgarh Proclamation.",
            "11. Mahatma Gandhi & Nationalist Movement: Champaran (1917), Kheda & Ahmedabad (1918), Non-Cooperation & Khilafat (1920-22, Chauri Chaura), Civil Disobedience & Dandi March (12 Mar-6 Apr 1930), Gandhi-Irwin Pact, Quit India (Aug 1942).",
            "12. Framing the Constitution: Constituent Assembly (Dec 1946-Nov 1949, adopted 26 Nov 1949, enforced 26 Jan 1950), Objectives Resolution (Nehru, 13 Dec 1946), Drafting Committee (Dr. B.R. Ambedkar), Federal Lists, Language debates.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 History — Themes in Indian History Part I (Ancient India) Unit Exam",
      description:
        "Covers Themes 1 to 4: Harappan Civilisation, Early States & Epigraphy, Mahabharata Social History, and Buddhism/Jainism/Stupa Architecture.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Bricks, Beads and Bones: The Harappan Civilisation",
        "Kings, Farmers and Towns: Early States and Economies",
        "Kinship, Caste and Class: Early Societies",
        "Thinkers, Beliefs and Buildings: Cultural Developments",
      ],
    },
    {
      title: "Class 12 History — Themes in Indian History Part II (Medieval India) Unit Exam",
      description:
        "Covers Themes 5 to 8: Foreign Travellers, Bhakti-Sufi Traditions, Vijayanagara Empire, and Mughal Agrarian Society.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Through the Eyes of Travellers: Perceptions of Society",
        "Bhakti-Sufi Traditions: Changes in Religious Beliefs and Devotional Texts",
        "An Imperial Capital: Vijayanagara",
        "Peasants, Zamindars and the State: Agrarian Society and the Mughal Empire",
      ],
    },
    {
      title: "Class 12 History — Themes in Indian History Part III (Modern India) Unit Exam",
      description:
        "Covers Themes 9 to 12: Colonial Land Revenue & Tribal Revolts, Revolt of 1857, Gandhian Mass Movements, and Framing of the Constitution.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Colonialism and the Countryside: Exploring Official Archives",
        "Rebels and the Raj: The Revolt of 1857 and Its Representations",
        "Mahatma Gandhi and the Nationalist Movement: Civil Disobedience and Beyond",
        "Framing the Constitution: The Beginning of a New Era",
      ],
    },
  ],
  chapters: [
    {
      title: "Bricks, Beads and Bones: The Harappan Civilisation",
      description:
        "Theme 1 — Mature Harappan (c. 2600–1900 BCE): Urban planning at Mohenjodaro, subsistence & craft production, long-distance trade, seals/script, political authority, and archaeological discovery.",
      htmlContent: `
        <h2>1. Learning Objectives & Chronological Framework</h2>
        <p>The <strong>Harappan (Indus Valley) Civilisation</strong> is the earliest known urban culture of the Indian subcontinent. Archaeologists divide it into Early Harappan (before 2600 BCE), <strong>Mature Harappan (c. 2600–1900 BCE)</strong>—characterised by uniform standardised bricks, weights, seals, and planned cities—and Late Harappan (after 1900 BCE).</p>
        <ul>
          <li>Distinguish urban town-planning features of <strong>Mohenjodaro</strong> (Citadel vs Lower Town) and <strong>Dholavira/Lothal</strong>.</li>
          <li>Trace craft centres, raw material procurement strategies, and trade ties with Oman (Magan), Bahrain (Dilmun), and Mesopotamia (Meluhha).</li>
          <li>Evaluate archaeological debates regarding Harappan political authority, script, religion, and decline.</li>
        </ul>

        <h2>2. Urban Town Planning, Subsistence & Craft Centres</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Mohenjodaro: Citadel, Lower Town & Drainage System</span>
          <ul>
            <li><strong>Two-Part City Plan:</strong> The smaller, elevated <strong>Citadel</strong> (built on mud-brick platforms, walled) housed public structures like the <strong>Warehouse</strong> and <strong>The Great Bath</strong> (watertight gypsum mortar tank, steps on north/south, surrounded by rooms—likely ritual bathing). The larger <strong>Lower Town</strong> featured residential houses built on grid-pattern streets intersecting at right angles.</li>
            <li><strong>Domestic Architecture & Privacy:</strong> Courtyards for cooking/weaving, zero ground-level windows facing main streets, private brick-paved bathrooms connected via wall drains to covered street drains with removable inspection slabs.</li>
            <li><strong>Standardised Brick Ratio:</strong> Length : Breadth : Height = <span class="note-formula">4 : 2 : 1</span> across all settlements from Jammu to Gujarat!</li>
          </ul>
        </div>

        <table>
          <thead><tr><th>Domain / Site</th><th>Key Archaeological Evidence</th><th>Significance</th></tr></thead>
          <tbody>
            <tr><td><strong>Agriculture &amp; Irrigation</strong></td><td>Terracotta plough models (Cholistan, Banawali); ploughed field with two-way furrows (<strong>Kalibangan</strong>); canals (<strong>Shortughai</strong>, Afghanistan); water reservoirs (<strong>Dholavira</strong>)</td><td>Multi-cropping (wheat, barley, lentil, chickpea, sesame, millets in Gujarat)</td></tr>
            <tr><td><strong>Craft Production</strong></td><td><strong>Chanhudaro</strong> (exclusively craft: carnelian beads, shell, seals); <strong>Nageshwar &amp; Balakot</strong> (coastal shell bangles/ladles); <strong>Lothal</strong> (bead workshop &amp; brick dockyard)</td><td>Specialised drills, red carnelian firing, standardised chert cubical weights (binary 1,2,4...12,800; decimal higher)</td></tr>
            <tr><td><strong>Raw Material Procurement</strong></td><td><strong>Khetri</strong> (Rajasthan: copper); <strong>South India</strong> (gold); <strong>Shortughai</strong> (lapis lazuli); <strong>Lothal/Bharuch</strong> (carnelian); <strong>Magan/Oman</strong> (copper with nickel traces)</td><td>Mesopotamian texts mention <strong>Meluhha</strong> (Harappa) exporting carnelian, lapis lazuli, copper, and wood</td></tr>
            <tr><td><strong>Seals &amp; Script</strong></td><td>Steatite seals with animal motifs (unicorn, humped bull) &amp; short inscriptions (~375–400 signs, written right-to-left)</td><td>Still <strong>undeciphered</strong>; used to stamp wet clay sealings on goods bags to verify identity &amp; tamper-proof transit</td></tr>
          </tbody>
        </table>

        <h2>3. Discovery, Authority & Solved NCERT Source Analysis</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Source Q&A — Cunningham's Confusion vs Marshall & Wheeler</span>
          <p><strong>Question:</strong> Why did Alexander Cunningham (first Director-General of ASI, 1875) miss the antiquity of the Harappan seal, and how did John Marshall and R.E.M. Wheeler transform archaeology?</p>
          <p><strong>Model Answer:</strong> Cunningham relied on Chinese Buddhist pilgrims' accounts (4th–7th c. CE) and placed a Harappan seal given by an Englishman within the Ganga Valley historical framework, failing to realise its Bronze Age antiquity. Later, Daya Ram Sahni (Harappa, 1921) and Rakhal Das Banerji (Mohenjodaro) found similar seals in older strata, allowing <strong>John Marshall</strong> to announce the Indus Civilisation to the world in <strong>1924</strong>. However, Marshall dug along horizontal lines ignoring stratigraphy. <strong>R.E.M. Wheeler (1944)</strong> introduced military-precision <strong>stratigraphy</strong> (digging along natural soil layers) to establish exact relative chronology.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Problem — Debating Political Authority & Religion</span>
          <p><strong>Debate:</strong> Did Harappa have kings? Archaeologists found no unambiguous palaces or royal tombs (unlike Egypt/Mesopotamia), yet noticed extraordinary uniformity in bricks, weights, and planned towns. Three hypotheses exist: (1) Single state, (2) Separate rulers for Mohenjodaro/Harappa, (3) No rulers—equal status society. Similarly, the "Priest-King" statue, terracotta Mother Goddess figurines, Kalibangan/Lothal fire altars, and the "Proto-Shiva" yogic seal show archaeologists reconstruct religion cautiously from <em>later known traditions</em>.</p>
        </div>

        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution & Quick Revision</span>
          <p>Do NOT confuse <strong>Chanhudaro</strong> (tiny 7-hectare craft town, no citadel) with <strong>Dholavira</strong> (three-part division—Citadel, Middle Town, Lower Town—with massive stone water reservoirs) or <strong>Kalibangan</strong> (ploughed field + fire altars). Decline (post-1900 BCE) reflects climate change, river shifts (Ghaggar-Hakra drying), floods, and collapse of uniform urban trade—not a single violent "Aryan massacre" (Marshall/Wheeler's skeleton theory at Deadman Lane was refuted by G.F. Dales).</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Theme 1 — Key Harappan Sites & Raw Material Sources Sheet",
          description:
            "Rapid board revision table mapping Harappan sites, modern locations, excavators, and distinctive archaeological finds.",
          htmlContent: `
            <h2>Harappan Sites & Excavations Master Matrix</h2>
            <table>
              <thead><tr><th>Site</th><th>River / Region</th><th>Distinctive Archaeological Finds</th></tr></thead>
              <tbody>
                <tr><td><strong>Harappa</strong></td><td>Ravi (Punjab, Pak)</td><td>First discovered site (Daya Ram Sahni, 1921); granaries, cemetery R37</td></tr>
                <tr><td><strong>Mohenjodaro</strong></td><td>Indus (Sindh, Pak)</td><td>Great Bath, Great Granary, Dancing Girl (bronze), Priest-King (steatite), Pashupati seal</td></tr>
                <tr><td><strong>Chanhudaro</strong></td><td>Sindh (Pak)</td><td>Bead-making, shell/metal crafts, inkpot, NO citadel</td></tr>
                <tr><td><strong>Kalibangan</strong></td><td>Ghaggar (Rajasthan)</td><td>Ploughed field (two crops at right angles), fire altars, camel bones</td></tr>
                <tr><td><strong>Lothal</strong></td><td>Bhogava (Gujarat)</td><td>Brick dockyard, bead factory, terracotta ship model, fire altars</td></tr>
                <tr><td><strong>Dholavira</strong></td><td>Kutch (Gujarat)</td><td>Tripartite city plan (Citadel-Middle-Lower), 10-sign signboard, stone water reservoirs</td></tr>
                <tr><td><strong>Banawali</strong></td><td>Haryana</td><td>Terracotta plough model, radial streets</td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Which Harappan site in Gujarat is famous for its tripartite division (Citadel, Middle Town, Lower Town) and massive stone-cut water reservoirs?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Chanhudaro" },
            { id: "b", text: "Dholavira" },
            { id: "c", text: "Kalibangan" },
            { id: "d", text: "Shortughai" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Dholavira in Rann of Kutch had three distinct walled sectors and elaborate stone-lined water reservoirs to store monsoon runoff.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which archaeological evidence supports long-distance trade links between the Harappan Civilisation (Meluhha) and Mesopotamia/Oman (Magan)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Harappan-type steatite seals, weights, and carnelian beads unearthed in Mesopotamian cities" },
            { id: "b", text: "Presence of nickel traces in both Omani (Magan) copper ores and Harappan copper artefacts" },
            { id: "c", text: "A distinctive thick-black-slip Harappan jar found at Omani sites" },
            { id: "d", text: "Paper manuscripts written in Harappan script found in Rome" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Paper did not exist in the Bronze Age and Harappans did not trade directly with Rome; Omani copper nickel traces, Harappan jars, and Mesopotamian records of Meluhha confirm Gulf maritime trade.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: R.E.M. Wheeler corrected John Marshall's excavation flaw by introducing stratigraphic digging along natural soil layers rather than uniform horizontal units.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Marshall excavated along horizontal lines regardless of mound stratigraphy, mixing artefacts from different eras; Wheeler introduced scientific stratigraphy in 1944.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where have archaeologists discovered evidence of a ploughed field with two sets of furrows at right angles, suggesting two crops grown simultaneously?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mohenjodaro" },
            { id: "b", text: "Kalibangan (Rajasthan)" },
            { id: "c", text: "Nageshwar" },
            { id: "d", text: "Harappa" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "At Early Harappan levels in Kalibangan (Rajasthan), perpendicular furrow marks indicate mixed cropping.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Kings, Farmers and Towns: Early States and Economies",
      description:
        "Theme 2 — c. 600 BCE–600 CE: 16 Mahajanapadas, Rise of Magadha, Mauryan Empire & Asokan Dhamma, Kushana & Gupta kingship, Land Grants (Prabhavati Gupta), Urbanisation & Epigraphy.",
      htmlContent: `
        <h2>1. Turning Point (c. 600 BCE) & Deciphering the Past</h2>
        <p>The sixth century BCE witnessed the emergence of early states, iron tools, coinage, and heterodox philosophies (Buddhism, Jainism). A decisive breakthrough occurred in <strong>1838</strong> when East India Company officer <strong>James Prinsep</strong> deciphered <strong>Brahmi</strong> and <strong>Kharosthi</strong> scripts used in earliest inscriptions and coins, identifying king <strong>Piyadassi</strong> ("pleasant to behold") as <strong>Asoka</strong>.</p>

        <h2>2. Sixteen Mahajanapadas, Magadha & Mauryan Empire</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Magadha Became Supreme (6th–4th c. BCE)</span>
          <ul>
            <li><strong>Fertile Ganga Plains:</strong> Productive agriculture supported large populations and taxes.</li>
            <li><strong>Iron Mines (Jharkhand) & Elephants:</strong> Supplied superior weapons, tools, and war elephants from forests.</li>
            <li><strong>River Transport & Capitals:</strong> Ganga and tributaries enabled cheap trade; fortified capitals <strong>Rajagaha</strong> (hills) and <strong>Pataliputra</strong> (river confluence).</li>
            <li><strong>Ambitious Rulers:</strong> Bimbisara, Ajatasattu, and Mahapadma Nanda.</li>
          </ul>
        </div>

        <table>
          <thead><tr><th>Empire / Era</th><th>Key Sources &amp; Administration</th><th>Distinctive Feature</th></tr></thead>
          <tbody>
            <tr><td><strong>Mauryan Empire (c. 321–185 BCE)</strong></td><td>Kautilya's <em>Arthashastra</em>, Megasthenes' <em>Indica</em> (6 military subcommittees), Asokan Rock &amp; Pillar Edicts</td><td>5 major political centres: <strong>Pataliputra</strong> (capital) + provincial centres <strong>Taxila, Ujjayini, Tosali, Suvarnagiri</strong>; <strong>Dhamma Mahamattas</strong></td></tr>
            <tr><td><strong>Post-Mauryan &amp; Sangam (200 BCE–300 CE)</strong></td><td>Cholas, Cheras, Pandyas (Tamil Sangam texts); <strong>Satavahanas</strong>; <strong>Kushanas</strong> (Mathura &amp; Mat statues)</td><td>Kushanas adopted <strong>"Devaputra"</strong> ("Son of God") title inspired by Chinese emperors; issued earliest large-scale gold coins</td></tr>
            <tr><td><strong>Gupta Empire (4th–6th c. CE)</strong></td><td><strong>Prayaga Prashasti</strong> (Allahabad Pillar) composed in Sanskrit by <strong>Harishena</strong> for <strong>Samudragupta</strong></td><td><strong>Samantas</strong> (local tribute-paying chiefs); <strong>Agrahara</strong> (tax-free land grant to Brahmanas); <strong>Prabhavati Gupta</strong> (Vakataka queen) granted Danguna village despite Dharmashastra bans on women owning land!</td></tr>
          </tbody>
        </table>

        <h2>3. Trade, Guilds (Shrenis), Coins & Epigraphy Limits</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Source Q&A — Sudarshana Lake & Numismatics</span>
          <p><strong>Question:</strong> What does the Junagadh (Girnar) Sanskrit inscription of Rudradaman (c. 150 CE) tell us about early Indian states and irrigation?</p>
          <p><strong>Model Answer:</strong> The artificial <strong>Sudarshana Lake</strong> in Gujarat was originally built by a Mauryan local governor (Pushyagupta) under Chandragupta Maurya, fitted with conduits under Asoka, repaired at personal expense without extra taxes by Shaka ruler <strong>Rudradaman</strong> in 150 CE, and repaired again under Gupta ruler Skandagupta (5th c. CE). It proves royal patronage of hydraulic infrastructure and early Sanskrit epigraphy.</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Limitations of Inscriptions (High-Frequency Board Question!)</span>
          <p>Epigraphists face four major limits: (1) <strong>Technical limits</strong> (faint/damaged letters, missing pieces); (2) <strong>Interpretation issues</strong> (exact contextual meaning uncertain); (3) <strong>Survival bias</strong> (many texts on perishable materials vanished); (4) <strong>Elite bias</strong>—inscriptions record royal triumphs and land grants, rarely voices of ordinary peasants or artisans! Meanwhile, declining Gupta gold coins (~6th c. CE) may reflect trade shifts OR simply hoarding/coin circulation rather than total economic collapse.</p>
        </div>
      `,
      questions: [
        {
          text: "Which East India Company scholar deciphered the Brahmi and Kharosthi scripts in 1838, unlocking Asokan inscriptions mentioning 'Piyadassi'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Alexander Cunningham" },
            { id: "b", text: "James Prinsep" },
            { id: "c", text: "John Marshall" },
            { id: "d", text: "Colin Mackenzie" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "James Prinsep deciphered Brahmi and Kharosthi in 1838, enabling scholars to reconstruct Mauryan political history.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE regarding Land Grants and Numismatics between 200 BCE and 600 CE?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Prabhavati Gupta, daughter of Chandragupta II, defied Dharmashastra norms by holding and granting land (Danguna village)" },
            { id: "b", text: "An 'Agrahara' was land granted to a Brahmana, generally exempted from land revenue and local dues" },
            { id: "c", text: "The Kushanas issued the earliest large-scale gold coins in India and assumed the title 'Devaputra'" },
            { id: "d", text: "Indo-Greeks were the first rulers to issue coins bearing portraits and names of kings" },
          ],
          correctAnswers: ["a", "b", "c", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "All four statements are landmark NCERT facts from Theme 2 on early economies, Prabhavati Gupta's inscription, and coinage.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Asoka's 'Dhamma' was a new sectarian religion requiring conversion to monastic Buddhism and animal worship.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Asokan Dhamma was a universal ethical code—respect for elders, generosity to Brahmanas and renouncers, kindness to slaves/servants, and religious tolerance—NOT a sectarian cult.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Mauryan provincial administrative centre was located in present-day Karnataka near important gold mines?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Taxila" },
            { id: "b", text: "Ujjayini" },
            { id: "c", text: "Tosali" },
            { id: "d", text: "Suvarnagiri" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Suvarnagiri ('Golden Mountain') in Karnataka tapped rich South Indian gold fields, connected by long-distance Mauryan routes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Kinship, Caste and Class: Early Societies",
      description:
        "Theme 3 — c. 600 BCE–600 CE: Critical Edition of Mahabharata (V.S. Sukthankar), Patriliny & Marriage Rules (Gotra, Satavahanas), Varna vs Jati, Chandalas, and Textual Criticism.",
      htmlContent: `
        <h2>1. The Critical Edition of the Mahabharata (1919–1966)</h2>
        <p>Led by Sanskritist <strong>V.S. Sukthankar</strong> at the Bhandarkar Oriental Research Institute (Pune), scholars collated Sanskrit manuscripts across India in different scripts over <strong>47 years</strong> to publish a 13,000-page Critical Edition. Two revelations emerged: (1) core stories shared common Sanskrit verses across Kashmir to Kerala, yet (2) massive regional variations existed—kept in extensive footnotes and appendices!</p>

        <h2>2. Kinship, Marriage Rules & Gotra Norms</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Patriliny, Exogamy & Satavahana Counter-Evidence</span>
          <ul>
            <li><strong>Patriliny:</strong> Tracing descent from father to son; reinforced by Mahabharata succession conflict (Kauravas vs Pandavas) and Dharmasutras. When sons lacked, brothers or <em>putrika</em> (daughter's son) inherited; <em>Prabhavati Gupta</em> shows elite women broke normative bans.</li>
            <li><strong>Marriage Types:</strong> <em>Endogamy</em> (within unit), <em>Exogamy</em> (outside gotra/kin), <em>Polygyny</em> (man has multiple wives), <em>Polyandry</em> (woman has multiple husbands—Draupadi!). Dharmashastras listed <strong>8 forms of marriage</strong> (first 4 condemned-free/approved; last 4 condemned, though practiced).</li>
            <li><strong>Brahmanical Gotra Rules (from c. 1000 BCE):</strong> (1) Women adopt husband's gotra upon marriage; (2) Members of same gotra cannot marry. <strong>Satavahana Exception:</strong> Kings used <em>metronymics</em> (e.g., Gotami-puta Siri-Satakani) and several Satavahana queens retained their father's gotra (Gotama, Vasistha) and practiced endogamy!</li>
          </ul>
        </div>

        <h2>3. Social Stratification: Varna, Jati & Beyond the Four Varnas</h2>
        <table>
          <thead><tr><th>Concept</th><th>Normative Prescription (Dharmasutras / Manusmriti)</th><th>Historical Reality / Counter-Evidence</th></tr></thead>
          <tbody>
            <tr><td><strong>Varna Order</strong></td><td>Four-fold divine hierarchy (Brahmana, Kshatriya, Vaishya, Shudra)</td><td>Non-Kshatriya kings ruled: <strong>Mauryas</strong> (Buddhist texts: Kshatriya; Brahmanical: low origin), <strong>Shungas &amp; Kanvas</strong> (Brahmanas), <strong>Shakas</strong> (<em>mlechchhas</em>—barbarians from Central Asia), <strong>Satavahanas</strong> (claimed to be "unique Brahmana" destroyers of Kshatriya pride)</td></tr>
            <tr><td><strong>Jati &amp; Shrenis</strong></td><td>Birth-based occupation groups; unlimited in number</td><td><strong>Mandasor Silk Weavers' Inscription (c. 5th c. CE)</strong>: silk weavers migrated from Lata (Gujarat) to Dashapura, joined guilds (<em>shrenis</em>), and diversified into archery, astronomy, and literature!</td></tr>
            <tr><td><strong>Chandalas ("Untouchables")</strong></td><td>Manusmriti: live outside village, use discarded bowls, wear iron ornaments &amp; dead's clothes, cannot walk at night</td><td><strong>Matanga Jataka</strong> (Bodhisattva born as Chandala teaches moral virtue over birth); <strong>Fa Xian (5th c. CE)</strong> &amp; <strong>Xuan Zang (7th c. CE)</strong> observed Chandalas sounding clappers in streets</td></tr>
          </tbody>
        </table>

        <h2>4. Solved Textual Analysis & Mahabharata Layering</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Source Q&A — Narrative vs Didactic Sections & B.B. Lal's Hastinapura</span>
          <p><strong>Question:</strong> How do historians analyse the Mahabharata as a dynamic text, and what did archaeologist B.B. Lal find at Hastinapura (1951–52)?</p>
          <p><strong>Model Answer:</strong> Historians classify Mahabharata verses into <strong>Narrative</strong> (stories, originally composed by charioteer-bards <em>sutas</em>) and <strong>Didactic</strong> (social/moral prescriptions like the Bhagavad Gita added later by Brahmanas between c. 500 BCE and 400 CE, expanding 10,000 verses to 100,000, traditionally attributed to sage <em>Vyasa</em>). At <strong>Hastinapura</strong> (Meerut), B.B. Lal excavated 5 occupational levels: Phase II (c. 12th–7th c. BCE) showed mud-brick walls, soakage jars, and terracotta ring-wells—confirming a modest early settlement rather than the epic's grand palace descriptions (poetic exaggeration added later).</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Tip — Gender & Property</span>
          <p>Manusmriti denied women independent property rights except <strong>Stridhana</strong> (gifts received at marriage, inherited by children without husband's claim). Yet epigraphy and Buddhist texts (<em>Sutta Pitaka</em>) prove rich women like Prabhavati Gupta and queens of Kuntala controlled vast wealth and donated liberally.</p>
        </div>
      `,
      questions: [
        {
          text: "Under whose leadership was the 47-year project to prepare the Critical Edition of the Mahabharata initiated in 1919 at Pune?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "B.B. Lal" },
            { id: "b", text: "V.S. Sukthankar" },
            { id: "c", text: "R.S. Sharma" },
            { id: "d", text: "Irawati Karve" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "V.S. Sukthankar spearheaded the Critical Edition of the Mahabharata, comparing Sanskrit manuscripts from across India.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which facts from the Satavahana inscriptions contradict standard Brahmanical Dharmashastra norms regarding Gotra and marriage?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Satavahana rulers identified themselves using metronymics (names derived from the mother, e.g., Gotami-puta)" },
            { id: "b", text: "Several Satavahana queens retained their father's gotra names (Gotama, Vasistha) after marriage" },
            { id: "c", text: "Some women married within the same gotra (endogamy), violating strict Brahmanical gotra exogamy" },
            { id: "d", text: "Satavahanas banned all women from appearing in royal inscriptions" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Satavahana inscriptions prominently honour queens and reveal retention of paternal gotras alongside metronymic royal titles.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Mandasor Stone Inscription records how a guild (shreni) of silk weavers migrated from Lata (Gujarat) to Dashapura and remained strictly confined to weaving without taking up any other craft.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The Mandasor inscription explicitly records that several members diversified into music, archery, storytelling, astrology, and asceticism—showing occupational mobility beyond rigid Dharmashastra rules.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the Mahabharata, what does the Sanskrit term 'Kula' refer to, as distinguished from 'Jnati' and 'Vamsha'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Family (whereas Jnati = larger network of kinfolk, and Vamsha = lineage)" },
            { id: "b", text: "A royal tax on silk" },
            { id: "c", text: "A Buddhist monastic council" },
            { id: "d", text: "A bronze weapon" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Sanskrit texts distinguish Kula (immediate family), Jnati (extended network of kinsfolk), and Vamsha (ancestral lineage).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Thinkers, Beliefs and Buildings: Cultural Developments",
      description:
        "Theme 4 — c. 600 BCE–600 CE: Sanchi Stupa preservation, Sacrificial Vedic vs Upanishadic debates, Mahavira & Jainism, Buddha's Teachings & Sangha, Stupa Architecture, Hinayana vs Mahayana, and Early Temples.",
      htmlContent: `
        <h2>1. Preservation of Sanchi Stupa & The Intellectual Ferment</h2>
        <p>Located near Bhopal, the Great Stupa at <strong>Sanchi</strong> survived intact (unlike Amaravati, whose sculptures were carted away to London/Madras) thanks to the enlightened patronage of the <strong>Begums of Bhopal—Shahjehan Begum and her successor Sultan Jehan Begum</strong>—who refused French and British requests to remove the original eastern gateway, providing plaster-cast copies and funding John Marshall's conservation and volumes!</p>

        <h2>2. Jainism & Buddhism: Core Doctrines</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Mahavira (Jainism) vs Gautama Buddha (Buddhism)</span>
          <ul>
            <li><strong>Jainism:</strong> 24th Tirthankara <strong>Vardhamana Mahavira</strong> (6th c. BCE). Core premise: the entire world is <strong>animated</strong> (even stones, rocks, water have life). Central vow: <strong>Ahimsa</strong> (non-injury); Karma drives cycle of rebirth; monastic asceticism + 5 vows (no killing, stealing, lying, celibacy, non-possession).</li>
            <li><strong>Buddhism:</strong> Siddhartha Gautama's enlightenment at Bodh Gaya. World is <strong>transient (anicca)</strong> and <strong>soulless (anatta)</strong>; sorrow (<em>dukkha</em>) is intrinsic. Follow the <strong>Middle Path</strong> (avoiding severe penance &amp; self-indulgence) to reach <strong>Nibbana</strong> (extinguishing ego and desire).</li>
            <li><strong>The Sangha:</strong> Initially men-only; <strong>Ananda</strong> persuaded Buddha to admit women. Buddha's foster mother <strong>Mahapajapati Gotami</strong> became the first <em>bhikkhuni</em>. Songs of liberated nuns are preserved in the <strong>Therigatha</strong> (part of <em>Sutta Pitaka</em>).</li>
          </ul>
        </div>

        <h2>3. Stupa Architecture, Symbolism & Mahayana Transition</h2>
        <table>
          <thead><tr><th>Feature / Tradition</th><th>Key Architectural / Doctrinal Element</th><th>Meaning / Significance</th></tr></thead>
          <tbody>
            <tr><td><strong>Tri-Pitaka (Pali)</strong></td><td><em>Vinaya Pitaka</em> (monastic rules), <em>Sutta Pitaka</em> (Buddha's teachings), <em>Abhidhamma Pitaka</em> (philosophy)</td><td>Compiled after Buddha's death at Vesali council</td></tr>
            <tr><td><strong>Stupa Anatomy</strong></td><td><strong>Anda</strong> (hemispherical mound) &rarr; <strong>Harmika</strong> (balcony/abode of gods) &rarr; <strong>Yashti</strong> (mast) &amp; <strong>Chhatri</strong> (umbrella) + <em>Vedika</em> (railing) &amp; <em>Toranas</em> (gateways)</td><td>Built over bodily relics (<em>sarira</em>) or objects used by Buddha; circumambulated clockwise</td></tr>
            <tr><td><strong>Early Buddhist Symbols</strong></td><td>Empty Seat (meditation), Stupa (Mahaparinibbana), Wheel (First Sermon at Sarnath), Shalabhanjika (auspicious tree-woman fertility motif from folk tradition)</td><td>Early artists avoided depicting Buddha in human form!</td></tr>
            <tr><td><strong>Hinayana vs Mahayana</strong></td><td><strong>Hinayana/Theravada</strong> (elders' path, self-effort, human teacher) vs <strong>Mahayana</strong> ("Great Vehicle", 1st c. CE: Buddha as saviour, <strong>Bodhisattvas</strong> delaying Nibbana to help others, image worship)</td><td>Paralleled rise of Puranic Hinduism (Vaishnavism/Avatars &amp; Shaivism/Linga)</td></tr>
            <tr><td><strong>Early Temples</strong></td><td><strong>Garbhagriha</strong> (square sanctum) &rarr; <strong>Shikhara</strong> (tall tower) + <strong>Mandapa</strong>; rock-cut caves like Barabar (Asoka for Ajivikas) &amp; <strong>Kailashnatha Temple (Ellora)</strong></td><td>Monolithic Ellora temple carved from single cliff top-downwards (8th c. CE)</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Question — Why Amaravati Perished While Sanchi Survived</span>
          <p><strong>Analysis:</strong> Amaravati (Andhra) was discovered in 1796 before archaeology valued <em>in-situ</em> preservation; British officials like Colin Mackenzie, Walter Elliot, and local rajas removed marble slabs to Calcutta, Madras, and London ("Elliot Marbles"), ignoring H.H. Cole's plea ("plunder of original works is suicidal"). Sanchi, discovered in 1818 with three gateways still standing, was protected by Bhopal's Begums and curated on-site into a museum.</p>
        </div>
      `,
      questions: [
        {
          text: "Which enlightened rulers of Bhopal financed the preservation of the Sanchi Stupa and refused to let European museums carry away its original gateways?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Noor Jahan and Mumtaz Mahal" },
            { id: "b", text: "Shahjehan Begum and Sultan Jehan Begum" },
            { id: "c", text: "Razia Sultan and Chand Bibi" },
            { id: "d", text: "Rani Durgavati and Ahilyabai Holkar" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Shahjehan Begum and Sultan Jehan Begum funded the conservation, museum, and John Marshall's publications while providing plaster casts instead of originals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which early Buddhist sculptural symbols at Sanchi represent episodes in the Buddha's life without depicting him in human form?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Empty seat — symbolising meditation of the Buddha" },
            { id: "b", text: "Stupa — symbolising Mahaparinibbana (passing away)" },
            { id: "c", text: "Wheel (Dharmachakra) — symbolising the First Sermon at Sarnath" },
            { id: "d", text: "Ten-headed Ravana — symbolising Bodhisattva compassion" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Early hagiographies and Sanchi sculptures used aniconic symbols—empty seat, tree, stupa, wheel—before Mahayana Buddhism introduced Buddha statues.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The 'Therigatha' is a unique collection of verses composed by Buddhist nuns (bhikkhunis), preserved in the Vinaya Pitaka.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! The Therigatha is part of the SUTTA PITAKA (not Vinaya Pitaka), though it was indeed composed by Buddhist bhikkhunis.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In Stupa architecture, what is the square railing atop the hemispherical dome (anda) representing the abode of the gods?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Torana" },
            { id: "b", text: "Harmika" },
            { id: "c", text: "Garbhagriha" },
            { id: "d", text: "Mandapa" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Above the Anda rests the Harmika (balcony-like square railing), from which rises the central mast (Yashti) topped by umbrellas (Chhatri).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Through the Eyes of Travellers: Perceptions of Society",
      description:
        "Theme 5 — 10th to 17th Century: Al-Biruni (Kitab-ul-Hind), Ibn Battuta (Rihla), and Francois Bernier (Travels in the Mughal Empire) — observations on Caste, Towns, Postal System, Slavery, Land Ownership & Sati.",
      htmlContent: `
        <h2>1. Three Travellers, Three Centuries, Three Lenses</h2>
        <p>Medieval travellers viewed India through the cultural lens of their homelands—bringing unique insights and blind spots:</p>
        <table>
          <thead><tr><th>Traveller &amp; Origin</th><th>Century &amp; Key Text</th><th>Focus &amp; Analytical Lens</th></tr></thead>
          <tbody>
            <tr><td><strong>Al-Biruni</strong> (Khwarizm, Uzbekistan)</td><td>11th c. (1017 CE); <em>Kitab-ul-Hind</em> (Arabic, 80 chapters)</td><td>Systematic geometric structure per chapter (question &rarr; Sanskritic comparison &rarr; conclusion). Overcame 3 barriers: Sanskrit language, religious differences, insular pride.</td></tr>
            <tr><td><strong>Ibn Battuta</strong> (Tangier, Morocco)</td><td>14th c. (arrived 1333 CE); <em>Rihla</em> (Arabic)</td><td>Served as <em>Qazi</em> of Delhi under <strong>Muhammad bin Tughlaq</strong>. Celebrated unfamiliar wonders: <strong>coconut</strong> ("resembles a man's head"), <strong>paan</strong> (betel), bustling Delhi/Daulatabad bazaars, <strong>uluq</strong> (horse post, every 4 miles) &amp; <strong>dawa</strong> (foot post, 3 stations/mile—faster!).</td></tr>
            <tr><td><strong>Francois Bernier</strong> (France, physician)</td><td>17th c. (1656–1668); dedicated to King Louis XIV</td><td>Employed by Mughal prince Dara Shukoh &amp; noble Danishmand Khan. Constant <strong>East-West binary</strong> comparing Mughal India unfavourably to Europe!</td></tr>
          </tbody>
        </table>

        <h2>2. Key Analytical Themes: Caste, Crown Land & Gender</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Al-Biruni on Caste vs Bernier on "Crown Ownership of Land"</span>
          <ul>
            <li><strong>Al-Biruni on Varna:</strong> Noted caste wasn't unique to India (Persia had 4 social ranks too), but rejected the Brahmanical notion of <strong>pollution</strong> as contrary to nature's laws (everything impure strives to regain purity like salt in sea or sun cleansing air!). Blind spot: relied exclusively on normative Sanskrit texts (Vedas, Manusmriti), missing lived flexibility.</li>
            <li><strong>Bernier's "Crown Ownership" Thesis:</strong> Claimed the Mughal emperor owned ALL land and distributed temporary <em>jagirs</em>, so nobles lacked incentive to invest long-term—causing ruined agriculture, oppressed peasants, and "no middle state in India" (only rich lords and impoverished masses!). This deeply misled Western thinkers like <strong>Montesquieu</strong> ("Oriental Despotism") and <strong>Karl Marx</strong> ("Asiatic Mode of Production")—though Abu'l Fazl's <em>Ain-i-Akbari</em> disproves it (land revenue was a tax on crops, not rent on royal land!).</li>
          </ul>
        </div>

        <h2>3. Solved Source Analysis — Women, Slaves & Sati</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Source Q&A — Ibn Battuta on Slavery & Bernier on Sati</span>
          <p><strong>Question:</strong> Compare how Ibn Battuta and Francois Bernier documented slavery and the condition of women in India.</p>
          <p><strong>Model Answer:</strong> <strong>Ibn Battuta</strong> observed slaves openly bought/sold as gifts (Tughlaq gave horses, camels, and slaves; female slaves acted as spies on nobles and skilled musicians/domestic workers—cheaper than hired labour). <strong>Bernier</strong> focused on <strong>Sati</strong> as a symbol of Eastern oppression (describing a 12-year-old widow forced onto a pyre at Lahore, while noting some women embraced it willingly). Crucially, travellers also revealed women's agency—<em>female agricultural workers, merchants participating in commercial disputes, and women slaves</em> played vital economic roles beyond domestic seclusion.</p>
        </div>
      `,
      questions: [
        {
          text: "Which 17th-century French traveller claimed that the absence of private property in land ('Crown Ownership') prevented long-term agricultural improvement in Mughal India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Al-Biruni" },
            { id: "b", text: "Ibn Battuta" },
            { id: "c", text: "Francois Bernier" },
            { id: "d", text: "Jean-Baptiste Tavernier" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Francois Bernier's thesis of Mughal 'crown ownership of land' influenced Montesquieu's Oriental Despotism and Karl Marx's Asiatic Mode of Production.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which observations appear in Ibn Battuta's 14th-century travelogue 'Rihla'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The foot-post ('dawa', three stations per mile) was even faster than the horse-post ('uluq')" },
            { id: "b", text: "Detailed descriptions of unfamiliar Indian crops like coconut and betel leaf (paan)" },
            { id: "c", text: "Delhi and Daulatabad were densely populated, cosmopolitan cities with huge bazaars" },
            { id: "d", text: "A 80-chapter geometric analysis of Sanskrit astronomical treatises" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The 80-chapter geometric Sanskrit analysis describes Al-Biruni's Kitab-ul-Hind (11th c.), not Ibn Battuta's Rihla.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Al-Biruni accepted the Brahmanical concept of social 'pollution' as scientifically valid and natural.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Al-Biruni explicitly disapproved of the notion of pollution, arguing that everything impure naturally strives to recover purity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Sultan of Delhi appointed Ibn Battuta as the Qazi (judge) of Delhi in the 14th century?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Alauddin Khalji" },
            { id: "b", text: "Muhammad bin Tughlaq" },
            { id: "c", text: "Balban" },
            { id: "d", text: "Akbar" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Impressed by Ibn Battuta's Islamic legal scholarship, Muhammad bin Tughlaq appointed him Qazi of Delhi and later sent him as envoy to China (1342).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Bhakti-Sufi Traditions: Changes in Religious Beliefs and Devotional Texts",
      description:
        "Theme 6 — 8th to 18th Century: Alvars & Nayanars, Virashaivas (Basavanna), Islamic Integration & Sufism (Chishti Khanqahs, Ziyarat, Qawwali), Kabir, Baba Guru Nanak, and Mirabai.",
      htmlContent: `
        <h2>1. Integration of Cults & Early Tamil Bhakti (6th–9th c.)</h2>
        <p>Historians trace a "Great" and "Little" tradition dialogue (Robert Redfield), visible in <strong>Jagannatha at Puri</strong> (tribal wooden deity integrated into Vishnu) and Goddess cults. In Tamil Nadu, poet-saints challenged Brahmana caste orthodoxy:</p>
        <table>
          <thead><tr><th>Tradition</th><th>Deity &amp; Key Saints</th><th>Texts &amp; Social Message</th></tr></thead>
          <tbody>
            <tr><td><strong>Alvars (12 saints)</strong></td><td>Vishnu; <strong>Andal</strong> (woman mystic viewing herself as beloved of Vishnu), Tondaradippodi</td><td><em>Nalayira Divyaprabandham</em> ("Tamil Veda"); Chola kings built temples &amp; consecrated metal images</td></tr>
            <tr><td><strong>Nayanars (63 saints)</strong></td><td>Shiva; <strong>Appar, Sambandar, Sundarar</strong> &amp; <strong>Karaikkal Ammaiyar</strong> (extreme ascetic woman)</td><td><em>Tevaram</em>; Chola king Parantaka I installed their bronze images in Shiva temples</td></tr>
            <tr><td><strong>Virashaivas / Lingayats (12th c. Karnataka)</strong></td><td><strong>Basavanna</strong> (minister to Kalachuri king); wear <em>ishta-linga</em> on left shoulder</td><td><em>Vachanas</em> (Kannada); rejected caste pollution, rebirth, post-puberty marriage bans &amp; cremation (bury their dead!)</td></tr>
          </tbody>
        </table>

        <h2>2. Sufism & The Chishti Silsila in India</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Sufi Vocabulary, Khanqahs & State Relations</span>
          <ul>
            <li><strong>Khanqah:</strong> Hospice led by a <strong>Shaikh/Pir/Murshid</strong> guiding disciples (<em>murids</em>) and naming a successor (<em>khalifa</em>). <strong>Shaikh Nizamuddin Auliya</strong>'s hospice at Ghiyaspur (Delhi) served an open kitchen (<em>langar</em>) running on unsolicited donations (<em>futuh</em>) and welcomed yogis, Hindus, and nobles alike!</li>
            <li><strong>Five Great Chishtis:</strong> Khwaja Muinuddin (Ajmer—<em>Gharib Nawaz</em>; Akbar walked there barefoot/visited 14 times!), Qutbuddin Bakhtiyar Kaki (Delhi), Baba Farid (Ajodhan), Nizamuddin Auliya (Delhi), Nasiruddin Chiragh-i-Delhi.</li>
            <li><strong>Devotion &amp; Language:</strong> <em>Ziyarat</em> (pilgrimage to tomb/<em>dargah</em>, especially on <em>Urs</em>—death anniversary), <em>Sama/Qawwali</em> (Amir Khusrau's <em>qaul</em>), and Hindavi/Dakhani folk verses (<em>charkhanama</em>, Padmavat of Malik Muhammad Jayasi). Chishtis kept distance from royal power yet accepted unasked charity.</li>
          </ul>
        </div>

        <h2>3. Nirguna & Saguna Saints: Kabir, Guru Nanak & Mirabai</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Comparison — Kabir, Guru Nanak & Mirabai</span>
          <ul>
            <li><strong>Kabir (14th–15th c., Varanasi weaver?):</strong> <em>Nirguna</em> (formless supreme reality—using Allah/Khuda/Alakh/Nirakar/Shunya). Poems compiled in <em>Kabir Bijak</em> (Kabirpanth), <em>Kabir Granthavali</em> (Dadupanth), and <strong>Adi Granth Sahib</strong>. Used paradoxical <em>ulatbansi</em> ("upside-down sayings") mocking both temple rituals and mosque formalism.</li>
            <li><strong>Baba Guru Nanak (1469–1539, Nankana Sahib):</strong> <em>Nirguna</em> devotion via hymns (<em>shabad</em>) set to ragas by Mardana on rabab; rejected scriptures, idol worship, caste; advocated <em>sangat</em> (congregation) &amp; <em>langar</em>. Guru Arjan Dev compiled <strong>Adi Granth (1604)</strong> including Kabir, Farid, Ravidas; Guru Gobind Singh added Guru Tegh Bahadur's hymns &amp; founded <strong>Khalsa Panth</strong> (5 Ks).</li>
            <li><strong>Mirabai (15th–16th c., Marwar Rajput princess):</strong> <em>Saguna</em> devotee of Krishna (<em>Giridhara Gopala</em>); defied Mewar royal husband/caste norms through bhajans sung across Gujarat &amp; Rajasthan; inspired by Guru Raidas (leather-worker saint!).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which compilation of 4,000 Tamil devotional verses by the 12 Alvar saints is often reverently called the 'Tamil Veda'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Tevaram" },
            { id: "b", text: "Nalayira Divyaprabandham" },
            { id: "c", text: "Vachanas" },
            { id: "d", text: "Kabir Bijak" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Nalayira Divyaprabandham preserves the hymns of the 12 Alvars (Vishnu devotees), while Tevaram preserves Nayanar hymns.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which practices and beliefs characterised the Virashaiva (Lingayat) movement led by Basavanna in 12th-century Karnataka?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Worship of Shiva as a small linga worn in a silver case over the left shoulder" },
            { id: "b", text: "Rejection of the caste system, notion of pollution, and the theory of rebirth" },
            { id: "c", text: "Ceremonially burying their dead instead of following Dharmashastra cremation rites" },
            { id: "d", text: "Composing Kannada devotional verses exclusively inside Sanskrit Vedic academies" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Basavanna and his followers composed Kannada 'vachanas' accessible to ordinary men and women, rejecting Sanskrit orthodoxy and supporting widow remarriage.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In Sufi tradition, 'Be-sharia' mystics strictly observed Islamic law (sharia), whereas 'Ba-sharia' mystics rejected sharia and wandered as radical ascetics.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! It is the exact opposite: 'Ba-sharia' (with sharia) observed Islamic law, while 'Be-sharia' (without sharia, like Qalandars/Madaris) defied it.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Sikh Guru compiled the Adi Granth Sahib in 1604, including hymns of Baba Guru Nanak alongside Baba Farid, Kabir, and Ravidas?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Guru Angad Dev" },
            { id: "b", text: "Guru Arjan Dev" },
            { id: "c", text: "Guru Tegh Bahadur" },
            { id: "d", text: "Guru Gobind Singh" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Guru Arjan Dev (fifth Guru) compiled the Adi Granth in 1604, uniting Gurbani with Bhagat Bani (Kabir, Farid, Ravidas).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "An Imperial Capital: Vijayanagara",
      description:
        "Theme 7 — c. 14th–16th Century: Discovery by Colin Mackenzie, Four Dynasties & Krishnadeva Raya, Water Management, Fortifications, Amara-Nayaka System, Royal Centre & Sacred Centre.",
      htmlContent: `
        <h2>1. Rediscovery of Hampi & Four Dynasties</h2>
        <p>Founded in <strong>1336</strong> by brothers <strong>Harihara and Bukka</strong>, Vijayanagara ("City of Victory") stretched from the Krishna river to the extreme south. Its ruins at <strong>Hampi</strong> (named after local goddess <em>Pampadevi</em>) were surveyed in <strong>1800</strong> by East India Company engineer <strong>Colin Mackenzie</strong> (first Surveyor General of India, 1815), aided by priests of the Virupaksha temple.</p>
        <ul>
          <li><strong>Four Dynasties:</strong> Sangama (till 1485) &rarr; Saluva (military commanders, till 1503) &rarr; <strong>Tuluva</strong> (greatest ruler: <strong>Krishnadeva Raya</strong>, 1509–29, author of Telugu treatise <em>Amuktamalyada</em>) &rarr; Aravidu.</li>
          <li><strong>Decline:</strong> At the <strong>Battle of Talikota (Rakshasi-Tangadi, 1565)</strong>, Rama Raya's army was routed by the combined Deccan Sultanates (Bijapur, Ahmadnagar, Golconda), sacking the capital.</li>
        </ul>

        <h2>2. Water Works, Seven Walls & Amara-Nayaka System</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Abdur Razzaq's Seven Fortification Lines & Hydraulic Engineering</span>
          <ul>
            <li><strong>Seven Concentric Walls:</strong> Persian envoy <strong>Abdur Razzaq</strong> (15th c.) marvelled that fortifications enclosed not just the city and royal centre, but also <strong>agricultural tracts and forests</strong>! Why? To prevent starvation during months-long medieval sieges.</li>
            <li><strong>Water Infrastructure:</strong> Situated in an arid basin along the <strong>Tungabhadra</strong> river, engineers built the <strong>Kamalapuram Tank</strong> (for fields &amp; royal centre) and the <strong>Hiriya Canal</strong> (fed by a dam across Tungabhadra).</li>
            <li><strong>Amara-Nayaka System:</strong> Inspired by the Delhi Sultanate's <em>Iqta</em> system. Military commanders (<em>Nayakas</em>) received territories (<em>amara</em>) to govern, collect taxes, maintain troops/horses/elephants, and render annual tribute personally to the Raya—though unruly Nayakas later carved independent kingdoms.</li>
          </ul>
        </div>

        <h2>3. Royal Centre vs Sacred Centre (Architectural Masterpieces)</h2>
        <table>
          <thead><tr><th>Zone</th><th>Key Monument</th><th>Function &amp; Architectural Highlight</th></tr></thead>
          <tbody>
            <tr><td><strong>Royal Centre</strong></td><td><strong>Mahanavami Dibba</strong> &amp; Audience Hall</td><td>Massive 11,000 sq. ft, 40-ft high stepped platform for 10-day <strong>Mahanavami (Dussehra)</strong> rituals, animal sacrifices, Nayaka parades, and tribute display</td></tr>
            <tr><td><strong>Royal Centre</strong></td><td><strong>Lotus Mahal</strong> &amp; <strong>Hazara Rama Temple</strong></td><td>Lotus Mahal (named by British; Indo-Islamic arches, likely king's council chamber); Hazara Rama (used only by king &amp; family; Ramayana wall panels)</td></tr>
            <tr><td><strong>Sacred Centre</strong></td><td><strong>Virupaksha Temple</strong> &amp; <strong>Vitthala Temple</strong></td><td>Virupaksha (Shiva, Pampadevi consort; Krishnadeva Raya added eastern <strong>Raya Gopuram</strong> &amp; main hall); Vitthala (Vishnu; famous <strong>Stone Chariot</strong> &amp; musical pillars); rulers signed decrees as <strong>"Shri Virupaksha"</strong> in Kannada!</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Source Q&A — Why Vijayanagara Kings Built Huge Raya Gopurams</span>
          <p><strong>Analysis:</strong> Monumental gateways (<em>Raya Gopurams</em>) dwarfed the inner central shrines, projecting royal imperial power across miles, commemorating military victories, and integrating local regional traditions (Shiva-Virupaksha and Vishnu-Vitthala) with Indo-Islamic architectural elements like domed gates and arches—symbolising Vijayanagara's cosmopolitan trade with Arab/Portuguese horse merchants (<em>kudirai chettis</em>).</p>
        </div>
      `,
      questions: [
        {
          text: "Why did Vijayanagara's massive outer fortification walls enclose huge tracts of agricultural land and forests alongside the urban core?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To ensure self-sufficient food supplies inside the capital and defeat prolonged enemy sieges aimed at starving the city" },
            { id: "b", text: "Because the emperors prohibited stone construction inside the city" },
            { id: "c", text: "To keep Portuguese horse traders out of the markets" },
            { id: "d", text: "To divert the Kaveri river directly to Hampi" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Medieval sieges sought to starve defenders; enclosing fields and granaries within seven fortification rings allowed Vijayanagara to withstand long blockades.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe the 'Amara-Nayaka' system of the Vijayanagara Empire?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It shared strong structural similarities with the Iqta system of the Delhi Sultanate" },
            { id: "b", text: "Amara-nayakas collected taxes from peasants and artisans, keeping part for personal use and maintaining troops/elephants" },
            { id: "c", text: "Kings periodically transferred nayakas from one territory to another to assert royal supremacy" },
            { id: "d", text: "Amara-nayakas were exclusively European Jesuit missionaries" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Amara-nayakas were indigenous military commanders granted territories by the Raya, rendering annual tribute and military service.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Vijayanagara emperors signed all royal orders in Sanskrit using the name of Krishna.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! They claimed to rule on behalf of Lord Virupaksha and signed royal orders as 'Shri Virupaksha', usually in the Kannada script.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Who surveyed the ruins of Hampi in 1800 and prepared its first map while serving as an engineer and antiquarian for the East India Company?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Colin Mackenzie" },
            { id: "b", text: "Alexander Greenlaw" },
            { id: "c", text: "John Marshall" },
            { id: "d", text: "Domingo Paes" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Colonel Colin Mackenzie compiled Hampi's first survey map in 1800 and collected oral memories from Virupaksha temple priests.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Peasants, Zamindars and the State: Agrarian Society and the Mughal Empire",
      description:
        "Theme 8 — 16th–17th Century: Ain-i-Akbari (Abu'l Fazl), Khud-kashta vs Pahi-kashta, Village Panchayats, Role of Women, Zamindars & Milkiyat, Land Revenue (Jama vs Hasil), and Silver Flow.",
      htmlContent: `
        <h2>1. The Primary Source: Ain-i-Akbari (1598)</h2>
        <p>Completed in 1598 after 5 revisions as the third volume of the <em>Akbar Nama</em> by court historian <strong>Abu'l Fazl</strong>, the <strong>Ain-i-Akbari</strong> is divided into <strong>five books (daftars)</strong>: (1) <em>Manzil-abadi</em> (imperial household), (2) <em>Sipah-abadi</em> (military &amp; civil admin), (3) <em>Mulk-abadi</em> (fiscal/revenue data &amp; 12 subas), (4–5) cultural traditions &amp; Akbar's sayings. Limitations: compiled from the centre/top-down with minor arithmetic slips and sparse data from eastern India (Assam/Odisha).</p>

        <h2>2. Peasants, Village Panchayats & Gender Roles</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Rural Hierarchy & Agrarian Dynamism</span>
          <ul>
            <li><strong>Two Categories of Peasants (Raiyat/Muzarian):</strong> <em>Khud-kashta</em> (residents cultivating their own village land) vs <em>Pahi-kashta</em> (non-resident cultivators working another village on contract—voluntarily for lower taxes or driven by famine).</li>
            <li><strong>Crops &amp; Cash Agriculture:</strong> Two major harvests—<em>Kharif</em> (autumn) &amp; <em>Rabi</em> (spring); Agra grew 39 varieties, Delhi 43! Mughal state promoted <strong>Jins-i-Kamil</strong> ("perfect crops" like cotton &amp; sugarcane) for higher tax revenue alongside New World crops (maize, tomatoes, potatoes, chillies, tobacco).</li>
            <li><strong>Panchayat &amp; Headman (Muqaddam / Mandal):</strong> Council of elders (excluded menials/<em>halalkhoran</em>) funded via common pool; maintained caste boundaries, dug canals, and levied fines. <em>Jajmani</em> system paid village artisans via fixed harvest shares or Miras/Watan land in Maharashtra.</li>
            <li><strong>Women in Agrarian Society:</strong> Laboured shoulder-to-shoulder in sowing/weeding/spinning (no strict home seclusion for peasants, though menstruating women faced taboos on plough/potter's wheel). Inherited zamindaris (e.g., <em>Rajshahi</em> in Bengal) and petitioned Panchayats against marital infidelity!</li>
          </ul>
        </div>

        <h2>3. Zamindars, Land Revenue & The Silver Influx</h2>
        <table>
          <thead><tr><th>Concept</th><th>Meaning &amp; Historical Significance</th></tr></thead>
          <tbody>
            <tr><td><strong>Zamindars &amp; Milkiyat</strong></td><td>Landed aristocracy holding <strong>Milkiyat</strong> (extensive personal lands tilled by hired/servile labour); collected state revenue &amp; maintained forts (<em>qilachas</em>) and cavalry. Not mere exploiters—often gave loans to peasants and settled new lands!</td></tr>
            <tr><td><strong>Land Classification (Ain)</strong></td><td><em>Polaj</em> (annually cultivated), <em>Parauti</em> (left fallow briefly), <em>Chachar</em> (3–4 yrs fallow), <em>Banjar</em> (uncultivated 5+ yrs)</td></tr>
            <tr><td><strong>Jama vs Hasil</strong></td><td><strong>Jama</strong> = assessed revenue; <strong>Hasil</strong> = actual collected amount (two-step process: assessment then collection, paid mostly in cash, though kind allowed)</td></tr>
            <tr><td><strong>Global Silver Flow</strong></td><td>Expanding trade with Ming China &amp; Europe brought New World <strong>silver bullion</strong> into India—stabilising the Mughal <strong>Silver Rupya</strong> and deepening rural monetisation (noted by Giovanni Careri, 1690)!</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Source Q&A — Why Forests Were "Mawas" (Refuge) Not Wasteland</span>
          <p><strong>Analysis:</strong> Nearly 40% of Mughal India was forested (<em>jangal/kharbandi</em>). Forests were NOT untouched wilderness: forest dwellers (e.g., Bhils, Gonds, Ahom elephant-hunters) supplied elephants for Mughal armies, honey, wax, and lac, traded with plains merchants, and served as rebellious refuges (<em>mawas</em>) against tax collectors—until advancing cultivation and state armies gradually pushed into forest zones.</p>
        </div>
      `,
      questions: [
        {
          text: "In Mughal agrarian records, who were 'Khud-kashta' peasants as distinct from 'Pahi-kashta'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Resident cultivators who owned and tilled land in the same village where they lived" },
            { id: "b", text: "Migratory landless labourers working exclusively in royal mines" },
            { id: "c", text: "Imperial revenue auditors appointed by Akbar" },
            { id: "d", text: "European indigo planters in Bengal" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Khud-kashta were resident villagers cultivating local holdings, whereas Pahi-kashta were non-resident cultivators farming land elsewhere on contractual terms.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE regarding the 'Ain-i-Akbari' and Mughal Land Revenue administration?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Abu'l Fazl compiled it in five books (daftars), with Mulk-abadi covering fiscal and agrarian statistics" },
            { id: "b", text: "The Mughal state encouraged 'Jins-i-Kamil' (cash crops like cotton and sugarcane) because they yielded higher cash taxes" },
            { id: "c", text: "'Jama' referred to the assessed revenue while 'Hasil' referred to the amount actually collected" },
            { id: "d", text: "New World crops like maize, tobacco, and chillies never reached Mughal India" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "New World crops (maize, chillies, potatoes, tomatoes, tobacco) arrived via European maritime trade and spread rapidly across Mughal India.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Under Mughal agrarian rules, 'Polaj' referred to land that lay uncultivated for five years or more.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Polaj was the best land cultivated annually for every crop without lying fallow; land uncultivated for 5+ years was called 'Banjar'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What was 'Milkiyat' in the context of Mughal Zamindars?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Extensive personal hereditary lands held by zamindars for their private use, cultivated using hired or servile labour" },
            { id: "b", text: "A religious tax collected only from pilgrims" },
            { id: "c", text: "The imperial silver coin minted at Surat" },
            { id: "d", text: "A village irrigation canal built by panchayats" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Zamindars held Milkiyat (personal property lands they could sell, bequeath, or mortgage) in addition to collecting state revenue for a fee (nankar).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Colonialism and the Countryside: Exploring Official Archives",
      description:
        "Theme 9 — Permanent Settlement (1793) & Jotedars, Fifth Report (1813), Paharias vs Santhals (Damin-i-Koh, 1855–56), and Deccan Riots (1875, Ryotwari & Cotton Boom).",
      htmlContent: `
        <h2>1. Bengal & The Zamindars: Permanent Settlement (1793)</h2>
        <p>Introduced by <strong>Lord Cornwallis in 1793</strong>, the <strong>Permanent Settlement</strong> fixed land revenue permanently with Zamindars (converted into revenue collectors, not hereditary lords—if they missed payment by sunset on the due date under the <strong>Sunset Law</strong>, estates were auctioned, as seen in the famous <strong>Burdwan auction of 1797</strong> where many buyers were actually the Raja's own agents—<em>benami</em>!). Why did Zamindars default? High initial demand (1790s depressed farm prices), inflexible Sunset Law, stripped police powers, and sabotage by rich village peasants called <strong>Jotedars</strong> (dominant in North Bengal: controlled local trade, moneylending, and sharecroppers/<em>adhiyars</em>).</p>

        <h2>2. The Fifth Report (1813) & Tribal Resistance in Rajmahal Hills</h2>
        <table>
          <thead><tr><th>Group / Document</th><th>Key Features &amp; Conflict</th></tr></thead>
          <tbody>
            <tr><td><strong>The Fifth Report (1813)</strong></td><td>1,002-page report submitted to British Parliament criticising Company misrule and highlighting zamindari auctions—used cautiously by historians because it exaggerated zamindar collapse to attack Company monopoly!</td></tr>
            <tr><td><strong>Paharias (Symbol: Hoe)</strong></td><td>Hill shifting cultivators in Rajmahal Hills; raided plains during scarcity; British first tried brutal extermination (1770s), then pacification allowance (1780s via Augustus Cleveland) before favouring settled Santhals</td></tr>
            <tr><td><strong>Santhals (Symbol: Plough)</strong></td><td>Invited c. 1800s to clear forests and settled in <strong>Damin-i-Koh</strong> (demarcated 1832). Soon crushed by heavy state taxes, <em>diku</em> moneylenders, and zamindars &rarr; <strong>Santhal Rebellion (1855–56)</strong> under <strong>Sidhu and Kanhu Manjhi</strong> (led to creation of <em>Santhal Pargana</em>!)</td></tr>
          </tbody>
        </table>

        <h2>3. The Deccan Riots (1875) & Ryotwari System</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Bombay Deccan Peasants Burned Debt Bonds at Supa (12 May 1875)</span>
          <ul>
            <li><strong>Ryotwari System:</strong> Direct settlement with peasant (<em>ryot</em>), reassessed every 30 years—initial 1820s rates were cripplingly high (Ricardian theory of rent misapplied).</li>
            <li><strong>Cotton Boom &amp; Crash:</strong> When the <strong>American Civil War (1861–65)</strong> cut off US cotton to Lancashire, Britain turned to Bombay Deccan; merchants extended easy credit. After 1865, US cotton returned, prices crashed, credit dried up, YET the government raised revenue demand by 50–100%!</li>
            <li><strong>Exploitation &amp; Limitation Law (1859):</strong> Sahukars bypassed the 3-year bond validity rule by forcing peasants to sign fresh inflated debt bonds every 3 years and refusing receipts. Peasants attacked only <em>bahi-khatas</em> (account books), rarely harming people. Result: <strong>Deccan Riots Commission (1878)</strong>.</li>
          </ul>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Historian's Caution on Official Archives</span>
          <p>Always ask WHO wrote an archive! The <em>Fifth Report</em> reflected British parliamentary critics of the EIC, Francis Buchanan's survey reflected Company commercial priorities (mining/timber), and the <em>Deccan Riots Report</em> focused on moneylenders rather than admitting crushing British revenue rates!</p>
        </div>
      `,
      questions: [
        {
          text: "Under the Permanent Settlement (1793) in Bengal, why did rich village peasants called 'Jotedars' become more powerful locally than many Zamindars?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Jotedars lived directly in the villages and exercised direct control over poor cultivators and sharecroppers (adhiyars)" },
            { id: "b", text: "They controlled local trade and moneylending, deliberately delaying rent payments so Zamindars defaulted under the Sunset Law" },
            { id: "c", text: "Jotedars often bought up auctioned Zamindari estates themselves" },
            { id: "d", text: "The British East India Company abolished Zamindars everywhere in 1794 and handed permanent titles exclusively to Jotedars" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Zamindars lived in distant towns and lost local policing power, whereas village-based Jotedars rallied ryots against rent collection and bought auctioned estates.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the Rajmahal Hills, the struggle between the Paharias and the Santhals is famously symbolised by which pair of implements?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sword vs Musket" },
            { id: "b", text: "The Hoe (Paharias: shifting cultivation) vs The Plough (Santhals: settled agriculture)" },
            { id: "c", text: "The Loom vs The Steam Engine" },
            { id: "d", text: "The Bow vs The Sickle" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Paharia shifting cultivators used the hoe, while settled Santhal farmers cleared forests with the plough in Damin-i-Koh.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: During the Deccan Riots of 1875 (starting at Supa village, Poona), peasants primarily targeted and burned the account books (bahi-khatas) and debt bonds held by sahukars.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Peasants believed burning written debt bonds freed them from fraudulent compound interest and legal confiscation of cattle/land.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which global event caused a massive temporary cotton boom in the Bombay Deccan between 1861 and 1865, followed by a severe credit crash?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The American Civil War" },
            { id: "b", text: "The French Revolution" },
            { id: "c", text: "World War I" },
            { id: "d", text: "The Opening of the Panama Canal" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "When the American Civil War cut raw cotton supplies from the US South to Britain, Lancashire turned to India—until 1865 when prices collapsed.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Rebels and the Raj: The Revolt of 1857 and Its Representations",
      description:
        "Theme 10 — Pattern of the Mutiny (Meerut to Delhi), Key Leaders, Rumours & Prophecies, Annexation of Awadh (1856), Azamgarh Proclamation, Repression, and British vs Nationalist Visual Representations.",
      htmlContent: `
        <h2>1. Outbreak (10 May 1857) & Key Rebel Centres</h2>
        <p>Beginning in <strong>Meerut</strong> on <strong>10 May 1857</strong>, sepoys marched overnight to Delhi, persuading reluctant Mughal emperor <strong>Bahadur Shah Zafar</strong> to bless the uprising—turning a mutiny into a legitimate pan-Indian rebellion. Signals included firing evening guns, seizing bells of arms, and burning official records/jails.</p>
        <table>
          <thead><tr><th>Centre</th><th>Key Leader(s)</th><th>Popular / Local Mobilisation</th></tr></thead>
          <tbody>
            <tr><td><strong>Delhi</strong></td><td>Bahadur Shah Zafar (symbolic) &amp; Bakht Khan</td><td>Court/administrative council restoring Mughal legitimacy</td></tr>
            <tr><td><strong>Kanpur</strong></td><td>Nana Sahib (adopted son of Peshwa Baji Rao II) &amp; Tantia Tope</td><td>Supported by sepoys &amp; townspeople</td></tr>
            <tr><td><strong>Jhansi &amp; Arrah</strong></td><td>Rani Lakshmi Bai (Jhansi); Kunwar Singh (80-year-old zamindar, Arrah, Bihar)</td><td>Resisted Doctrine of Lapse &amp; revenue dispossession</td></tr>
            <tr><td><strong>Lucknow (Awadh)</strong></td><td>Begum Hazrat Mahal &amp; son Birjis Qadr; Maulvi Ahmadullah Shah (Faizabad)</td><td>Mass popular uprising uniting taluqdars, peasants &amp; sepoys!</td></tr>
            <tr><td><strong>Rural Mobilisers</strong></td><td><strong>Shah Mal</strong> (Barout, UP: organised 84 <em>des</em> villages, destroyed bridges, set up Hall of Justice); <strong>Gonoo</strong> (tribal Kol leader, Singhbhum)</td><td>Proves 1857 was a broad agrarian &amp; tribal revolt, not just sepoys</td></tr>
          </tbody>
        </table>

        <h2>2. Why Awadh Was "The Nursery of the Bengal Army" & Rumours</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Lord Dalhousie's Annexation & Grievances</span>
          <ul>
            <li><strong>"A Cherry That Will Drop Into Our Mouth":</strong> Dalhousie's 1851 prophecy fulfilled when Awadh was annexed in <strong>1856</strong> on grounds of "misgovernance" (after 1801 Subsidiary Alliance) and Nawab <strong>Wajid Ali Shah</strong> exiled to Calcutta—causing deep grief ("<em>The life was gone out of the body</em>").</li>
            <li><strong>Summary Settlement (1856):</strong> Dispossessed <strong>Taluqdars</strong> (armed forts demolished; share of villages dropped from 67% to 38%), leaving peasants exposed to rigid British revenue extraction instead of paternalistic taluqdar flexibility.</li>
            <li><strong>Rumours &amp; Prophecies:</strong> Enfield rifle cartridges greased with cow/pig fat; bone-dust mixed in market flour; chapatis distributed village-to-village; prophecy that British rule would end on the centenary of Plassey (<strong>23 June 1857</strong>). People believed them because post-1829 British reforms (abolishing Sati, widow remarriage, missionary schools, annexations) created genuine fear of forced conversion!</li>
          </ul>
        </div>

        <h2>3. Rebel Vision (Azamgarh Proclamation) & Visual Representations</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Source Q&A — Azamgarh Proclamation (25 Aug 1857) vs British Art</span>
          <p><strong>Rebel Vision:</strong> Proclamations (<em>ishtahars</em>) in Hindi, Urdu, and Persian appealed across <strong>Hindu-Muslim unity</strong>, calling upon zamindars, merchants, public servants, artisans, and pandits/maulvis to unite against the <em>firangi raj</em>.</p>
          <p><strong>British Paintings vs Nationalist Imagery:</strong> British art sought to justify ruthless retaliation (Martial Law, hangings, blowing rebels from cannons): <strong>Thomas Jones Barker's</strong> <em>"Relief of Lucknow"</em> (1859) celebrated British military heroism (Campbell, Outram, Havelock); <strong>Joseph Noel Paton's</strong> <em>"In Memoriam"</em> showed helpless English women/children—while <em>Punch</em> cartoons portrayed justice as a ruthless goddess trampling sepoys (Governor-General <strong>Canning's</strong> call for clemency was mocked as "Clemency Canning"!). In contrast, Indian nationalism remembered <strong>Subhadra Kumari Chauhan's</strong> immortal poem: <em>"Khoob lari mardani woh toh Jhansi wali rani thi"</em>.</p>
        </div>
      `,
      questions: [
        {
          text: "Which Mughal province was famously described by Lord Dalhousie in 1851 as 'a cherry that will drop into our mouth one day' before being annexed in 1856?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Jhansi" },
            { id: "b", text: "Satara" },
            { id: "c", text: "Awadh" },
            { id: "d", text: "Punjab" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Awadh had been bound by the Subsidiary Alliance since 1801 and was formally annexed in 1856 on charges of misgovernance, exiling Wajid Ali Shah.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which historical figures correctly pair with their 1857 leadership centres?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Shah Mal -> Barout (Baghpat, UP), rallying cultivators across 84 villages" },
            { id: "b", text: "Kunwar Singh -> Arrah (Bihar)" },
            { id: "c", text: "Begum Hazrat Mahal & Birjis Qadr -> Lucknow (Awadh)" },
            { id: "d", text: "Nana Sahib -> Delhi imperial throne" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Nana Sahib led the revolt in Kanpur, while Bahadur Shah Zafar was the symbolic leader in Delhi.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Joseph Noel Paton's painting 'In Memoriam' depicted British soldiers triumphantly recapturing Lucknow alongside Colin Campbell.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. 'Relief of Lucknow' was painted by Thomas Jones Barker (1859); Joseph Noel Paton's 'In Memoriam' depicted huddled, anxious English women and children awaiting rescue/fate.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "What was the primary aim of the British 'Summary Settlement of 1856' in Awadh?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To remove middlemen Taluqdars (viewed as interlopers) and settle revenue directly with actual soil-holders, though it ended up over-assessing peasants" },
            { id: "b", text: "To grant complete tax exemption to Awadh for 50 years" },
            { id: "c", text: "To restore Wajid Ali Shah to the throne" },
            { id: "d", text: "To abolish land revenue entirely" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "By stripping Taluqdars of villages and forts, the 1856 Summary Settlement alienated both taluqdars and peasants whose revenue demands soared.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Mahatma Gandhi and the Nationalist Movement: Civil Disobedience and Beyond",
      description:
        "Theme 11 — 1915–1948: South Africa & BHU Speech (1916), Champaran/Kheda/Ahmedabad, Rowlatt & Non-Cooperation (1920–22), Salt March (1930), Quit India (1942), Independence & Partition.",
      htmlContent: `
        <h2>1. The Making of a Mass Leader (1915–1922)</h2>
        <p>Returning from South Africa in <strong>January 1915</strong> (on Gopal Krishna Gokhale's advice to tour India first), Gandhi shocked elites at the <strong>Banaras Hindu University (BHU) opening in Feb 1916</strong> by rebuking Indian princes and lawyers for ignoring the <em>peasantry</em>—declaring nationalism must speak for India's poor! Three early local victories sealed his fame: <strong>Champaran (1917)</strong> (indigo peasants, Bihar), <strong>Ahmedabad Mill Strike (1918)</strong> (textile workers), and <strong>Kheda (1918)</strong> (tax remission after crop failure).</p>

        <h2>2. Three Pan-Indian Gandhian Mass Movements</h2>
        <table>
          <thead><tr><th>Movement &amp; Dates</th><th>Trigger / Core Strategy</th><th>Turning Point / Outcome</th></tr></thead>
          <tbody>
            <tr><td><strong>Non-Cooperation &amp; Khilafat (1920–22)</strong></td><td>Rowlatt Act (1919), Jallianwala Bagh Massacre (13 Apr 1919), Khilafat issue (Ali brothers). Boycott of courts, colleges, foreign cloth; <em>Charkha</em> &amp; Khadi</td><td>Called off in <strong>Feb 1922</strong> after <strong>Chauri Chaura</strong> (Gorakhpur) police station burning; Gandhi jailed 6 years (Judge Broomfield praised him!)</td></tr>
            <tr><td><strong>Civil Disobedience &amp; Dandi Salt March (1930–34)</strong></td><td>Simon Commission (1928, all-white), <strong>Lahore Congress (Dec 1929, Purna Swaraj)</strong>, <strong>26 Jan 1930 Independence Day</strong>. Gandhi marched 240 miles from Sabarmati to <strong>Dandi (12 Mar–6 Apr 1930)</strong> to break the despised Salt Monopoly!</td><td>Huge participation by women (<strong>Kamaladevi Chattopadhyay</strong> persuaded Gandhi not to restrict protests to men!); <strong>Gandhi-Irwin Pact (Mar 1931)</strong>; 2nd Round Table Conference (London); Poona Pact (1932)</td></tr>
            <tr><td><strong>Quit India Movement (Aug 1942)</strong></td><td>Failure of <strong>Cripps Mission (1942)</strong>; "<em>Do or Die</em>" call (8 Aug 1942)</td><td>Leaders jailed overnight; mass youth/underground resistance (<strong>Jayaprakash Narayan</strong>) &amp; parallel independent <em>prati sarkars</em> in Satara (Maharashtra) and Medinipur (Bengal)</td></tr>
          </tbody>
        </table>

        <h2>3. Last Years (1945–1948) & Historical Sources</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Toward Independence, Partition & "Finest Hour"</span>
          <ul>
            <li><strong>1946 Deadlock:</strong> 1945–46 provincial elections saw Congress sweep general seats and Muslim League sweep Muslim seats; <strong>Cabinet Mission (1946)</strong> failed to preserve a loose federation; League called <strong>Direct Action Day (16 Aug 1946)</strong> sparking Calcutta killings &amp; Noakhali riots.</li>
            <li><strong>15 August 1947:</strong> While Delhi celebrated, Gandhi was in <strong>Calcutta</strong> fasting to stop communal slaughter, later touring Noakhali and Delhi shelters—his "finest hour"—until assassinated on <strong>30 January 1948</strong>.</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Source Q&A — Reconstructing Gandhi from Four Types of Records</span>
          <p><strong>Public Voice vs Private Letters:</strong> Gandhi's <em>Harijan</em> articles and speeches reflect public strategy, whereas Nehru's compiled letters (<em>A Bunch of Old Letters</em>) reveal private political tensions. <strong>Autobiographies</strong> are retrospective memory; <strong>Fortnightly Home Department Reports</strong> expose British fear and surveillance ("seditious" labels); and <strong>Newspapers</strong> (English &amp; vernacular) tracked real-time popular rumours and massive crowds in towns and villages.</p>
        </div>
      `,
      extraNotes: [
        {
          title: "Theme 11 — Complete Gandhian Chronology & Sources Sheet",
          description:
            "Year-by-year timeline of events from 1915 to 1948 for board chronology & source-based questions.",
          htmlContent: `
            <h2>Essential Modern History Timeline (1915–1948)</h2>
            <ul>
              <li><strong>Jan 1915:</strong> Gandhi returns from South Africa; <strong>Feb 1916:</strong> BHU speech.</li>
              <li><strong>1917–18:</strong> Champaran, Ahmedabad Mill Strike, Kheda Satyagraha.</li>
              <li><strong>1919:</strong> Rowlatt Act, Jallianwala Bagh Massacre (13 April).</li>
              <li><strong>1920–22:</strong> Non-Cooperation &amp; Khilafat Movement; Chauri Chaura (Feb 1922).</li>
              <li><strong>1928–29:</strong> Simon Commission boycott; Lahore Congress Purna Swaraj (Dec 1929).</li>
              <li><strong>1930–31:</strong> Dandi Salt March (12 Mar–6 Apr 1930); Gandhi-Irwin Pact (Mar 1931); 2nd RTC.</li>
              <li><strong>1935–39:</strong> Govt of India Act 1935; Congress Ministries (1937–39).</li>
              <li><strong>1940–42:</strong> Lahore Resolution (Mar 1940); Cripps Mission; Quit India ("Do or Die", Aug 1942).</li>
              <li><strong>1946–48:</strong> Cabinet Mission; Direct Action Day; Independence (15 Aug 1947); Assassination (30 Jan 1948).</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "At which historic event in February 1916 did Mahatma Gandhi make his first major public appearance in India, criticising elite indifference toward India's peasants?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Lahore Congress Session" },
            { id: "b", text: "Opening of the Banaras Hindu University (BHU)" },
            { id: "c", text: "Second Round Table Conference" },
            { id: "d", text: "Calcutta Special Congress" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "At BHU (Feb 1916), Gandhi told richly decked princes and lawyers that India's salvation lay with the working poor and peasants.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which facts are TRUE regarding the Salt Satyagraha (Dandi March, 1930)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Gandhi marched 240 miles from Sabarmati Ashram to Dandi (12 March to 6 April 1930) to manufacture salt illegally" },
            { id: "b", text: "Socialist activist Kamaladevi Chattopadhyay persuaded Gandhi not to restrict the protest to men alone" },
            { id: "c", text: "Salt was chosen because it was an indispensable household necessity taxed as a state monopoly" },
            { id: "d", text: "American magazine Time praised Gandhi's physical strength from Day 1 without scepticism" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Time magazine initially mocked Gandhi's frail frame ('spindly') before acknowledging his massive global moral stature within weeks!",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: During the Quit India Movement (1942), independent parallel governments ('prati sarkars') were established in regions such as Satara (Maharashtra) and Medinipur (Bengal).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Parallel people's governments ran courts, libraries, and administration in Satara, Medinipur, and Ballia.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Mahatma Gandhi abruptly call off the Non-Cooperation Movement in February 1922?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because the British granted immediate Dominion Status" },
            { id: "b", text: "Because a violent mob burned a police station killing 22 policemen at Chauri Chaura (Gorakhpur)" },
            { id: "c", text: "Because the Muslim League withdrew support in 1920" },
            { id: "d", text: "Because foreign cloth imports doubled" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Committed to strict non-violence (ahimsa), Gandhi suspended the movement immediately after the Chauri Chaura incident.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Framing the Constitution: The Beginning of a New Era",
      description:
        "Theme 12 — 1946–1950: Constituent Assembly Composition, Objectives Resolution (Nehru), Separate Electorates Debate (Pocker vs Patel/Pant), Depressed Castes Rights (Ambedkar/Nagappa), Federal Powers, and National Language.",
      htmlContent: `
        <h2>1. Making of the Constituent Assembly (1946–1949)</h2>
        <p>Formed under the <strong>Cabinet Mission Plan (1946)</strong> via indirect election by Provincial Legislatures, the Constituent Assembly sat for <strong>165 days across 11 sessions</strong> (adopted <strong>26 Nov 1949</strong>; enforced <strong>26 Jan 1950</strong>). Key six leaders: <strong>Jawaharlal Nehru</strong> (Objectives Resolution &amp; Flag), <strong>Vallabhbhai Patel</strong> (reconciling minorities/princely states), <strong>Rajendra Prasad</strong> (President), <strong>Dr. B.R. Ambedkar</strong> (Law Minister &amp; Drafting Committee Chair), <strong>K.M. Munshi</strong>, and <strong>Alladi Krishnaswami Aiyar</strong>, assisted by Constitutional Advisor <strong>B.N. Rau</strong> and Chief Draughtsman <strong>S.N. Mukherjee</strong>.</p>

        <h2>2. Four Great Debates Inside the Constituent Assembly</h2>
        <table>
          <thead><tr><th>Debate Theme</th><th>Key Speakers &amp; Arguments</th><th>Constitutional Resolution</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Vision &amp; Sovereignty</strong></td><td><strong>Jawaharlal Nehru</strong> moved the <strong>Objectives Resolution (13 Dec 1946)</strong> proclaiming India an <em>Independent Sovereign Republic</em> guaranteeing justice, equality, freedom, and safeguards for minorities/backward classes; <strong>Somnath Lahiri</strong> warned of British shadow until full independence</td><td>Foundation of the <strong>Preamble</strong>; power derived directly from "We, the People of India"</td></tr>
            <tr><td><strong>2. Separate Electorates vs Minorities</strong></td><td><strong>B. Pocker Bahadur (Madras)</strong> demanded separate electorates for true minority representation. Opposed fiercely by <strong>Sardar Patel</strong> (called it "poison" causing Partition), <strong>Govind Ballabh Pant</strong> (suicidal, locks minorities permanently out of power), and <strong>Begum Aizaas Rasul</strong>!</td><td>Separate electorates abolished; <strong>N.G. Ranga</strong> urged defining minorities economically (poor peasants/tribals like Jaipal Singh's Adivasis!)</td></tr>
            <tr><td><strong>3. Depressed Castes &amp; Untouchability</strong></td><td><strong>Dr. B.R. Ambedkar</strong> dropped separate electorates post-Partition; <strong>J. Nagappa</strong> reminded that Dalits were 20–25% of population, oppressed socially not numerically; <strong>K.J. Khanderkar</strong> ("suppressed for thousands of years")</td><td>Abolition of Untouchability (Art. 17), temples thrown open, legislative/job reservations</td></tr>
            <tr><td><strong>4. Centre vs States &amp; Language</strong></td><td><strong>K. Santhanam</strong> warned overly weak provinces would collapse under fiscal strain; <strong>Ambedkar &amp; Gopalaswami Ayyangar</strong> argued Partition/riots proved India needed a <strong>strong Centre</strong>. On language: <strong>R.V. Dhulekar</strong> demanded Hindi aggressively; <strong>T.A. Ramalingam Chettiar &amp; G. Durgabai</strong> feared Hindi imposition!</td><td><strong>3 Lists</strong> (Union, State, Concurrent + Article 356); <strong>Munshi-Ayyangar Formula:</strong> Hindi in Devanagari = <em>Official Language</em> (NOT National Language), English retained for 15+ years!</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Source Q&A — Why "Official Language" Rather Than "National Language"?</span>
          <p><strong>Analysis:</strong> Mahatma Gandhi had championed <strong>Hindustani</strong> (a blend of Hindi and Urdu written in Nagari or Persian scripts) to unite North, South, Hindus, and Muslims—yet Partition communalised language debates, pushing Sanskritised Hindi against Persianised Urdu. When aggressive pro-Hindi speeches alarmed South Indian members (Durgabai, Chettiar), the Language Committee crafted a wise compromise: Hindi in Devanagari became the <em>Official Language</em> of the Union while English continued for official work for 15 years (and beyond) alongside recognised regional languages.</p>
        </div>
      `,
      questions: [
        {
          text: "Who moved the historic 'Objectives Resolution' on 13 December 1946, outlining the foundational ideals that later shaped the Preamble of the Indian Constitution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dr. Rajendra Prasad" },
            { id: "b", text: "Jawaharlal Nehru" },
            { id: "c", text: "Sardar Vallabhbhai Patel" },
            { id: "d", text: "K.M. Munshi" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Jawaharlal Nehru moved the Objectives Resolution on 13 December 1946 (adopted 22 January 1947).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which arguments were raised against continuing 'Separate Electorates' during the Constituent Assembly debates?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sardar Patel argued separate electorates had turned communities against one another and caused the Partition tragedy" },
            { id: "b", text: "Govind Ballabh Pant warned separate electorates were 'suicidal' for minorities because they permanently isolated them from the majority" },
            { id: "c", text: "Begum Aizaas Rasul argued separate electorates were self-destructive and prevented minorities from integrating into the national mainstream" },
            { id: "d", text: "Dr. B.R. Ambedkar insisted on retaining separate electorates even after Independence" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Post-Partition, even Dr. B.R. Ambedkar relinquished separate electorates, supporting reservation in general constituencies and strong constitutional rights.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Constituent Assembly declared Hindi in the Devanagari script as the sole 'National Language' of India, immediately banning English from 1950.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Hindi was designated the 'Official Language' (not National Language), and English was retained for official purposes for at least 15 years to avoid alienating non-Hindi states.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who served as the Constitutional Advisor to the Government of India who prepared the initial background papers by studying global political systems for the Constituent Assembly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "B.N. Rau" },
            { id: "b", text: "S.N. Mukherjee" },
            { id: "c", text: "Somnath Lahiri" },
            { id: "d", text: "Jaipal Singh" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "B.N. Rau served as Constitutional Advisor, while S.N. Mukherjee served as Chief Draughtsman under Drafting Committee Chair Dr. B.R. Ambedkar.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
  ],
};


export const CLASS12_POLITICAL_SCIENCE: SeedSubjectSpec = {
  name: "Political Science",
  description:
    "NCERT Class 12 Political Science (2026–27) — Complete mastery of Book 1: Contemporary World Politics (End of Bipolarity, Centres of Power, South Asia, UN & International Organisations, Security, Environment, Globalisation) and Book 2: Politics in India Since Independence (Nation Building, One-Party Dominance, Planned Development, External Relations, Congress System, Emergency, Regional Aspirations, Recent Developments).",
  books: [
    {
      title: "Class 12 Political Science — Contemporary World & Indian Politics Compendium",
      author: "EduPulse Humanities Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Complete downloadable study handbook covering all 15 NCERT Political Science chapters across Contemporary World Politics and Politics in India Since Independence with timelines, treaties, commissions, and constitutional milestones.",
      fileName: "class12-political-science-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Book 1: Contemporary World Politics (Ch. 1 - 7)",
          lines: [
            "1. End of Bipolarity: USSR (1917 Revolution), Mikhail Gorbachev (Glasnost & Perestroika), Berlin Wall (Nov 1989), Soviet Collapse (Dec 1991), Shock Therapy, India-Russia ties.",
            "2. Contemporary Centres of Power: EU (Maastricht 1992, Euro, Schengen), ASEAN (1967 Bangkok Declaration, 3 Pillars, ASEAN Way), China (1978 Open Door, SEZs, WTO 2001), Japan & South Korea.",
            "3. Contemporary South Asia: Pakistan (military-democracy cycle), Bangladesh (1971 Liberation, Sheikh Mujibur Rahman), Nepal (2008 Republic), Sri Lanka (LTTE ethnic conflict), India-Pakistan/Bhutan/Maldives & SAARC (1985).",
            "4-5. International Organisations & Security: UN (1945, UNSC reform criteria, India's claim), IMF/WB/WTO/IAEA; Traditional (arms control: BWC 1972, CWC 1992, NPT/CTBT) vs Non-Traditional Security (human security, migration, epidemics, terrorism).",
            "6-7. Environment & Globalisation: Rio Earth Summit (1992, Agenda 21), Common but Differentiated Responsibilities (CBDR), Kyoto Protocol (1997), Paris Agreement (2015), Resource Geopolitics; Globalisation (flows, political/economic/cultural dimensions, resistance movements like WSF).",
          ],
        },
        {
          heading: "Book 2: Politics in India Since Independence (Ch. 8 - 15)",
          lines: [
            "8-10. Nation Building & Early Era: Partition (2-Nation Theory), Princely States (565, Patel, Hyderabad/Junagadh/Manipur/Kashmir), SRC 1953 & States Reorganisation Act 1956; Congress Dominance (1952-62, Kothari's Congress System), Swatantra/CPI/BJS; Planning Commission (1950), 1st Plan (Agriculture, K.N. Raj) vs 2nd Plan (Mahalanobis), Green Revolution.",
            "11-13. Foreign Policy & Democratic Crisis: Panchsheel (1954), NAM (Bandung 1955, Belgrade 1961), 1962 China War, 1965/1971 Pak Wars, Shimla Agreement (1972), Pokhran I (1974) & II (1998); 1967 Election ('Political Earthquake', SVD/Aya Ram Gaya Ram), 1969 Congress Split (Syndicate vs Indira), 1971 Garibi Hatao; Emergency (25 June 1975, Shah Commission), 1977 Janata Govt.",
            "14-15. Regional Aspirations & Coalition Era: Kashmir (Art. 370), Punjab (Anandpur Sahib 1973, Operation Blue Star 1984, Rajiv-Longowal 1985), North-East (Assam Accord 1985, Mizoram 1986); 1989 Coalition Era, Mandal Commission (27% OBC, Indra Sawhney 1992), Ayodhya/Babri (1992), LPG 1991, UPA & NDA eras.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Political Science — Book 1: Contemporary World Politics Unit Exam",
      description:
        "Comprehensive unit test covering Bipolarity Collapse, EU/ASEAN/China, South Asia, UN Reform, Security, Environment, and Globalisation.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "The End of Bipolarity",
        "Contemporary Centres of Power",
        "Contemporary South Asia",
        "International Organisations",
        "Security in the Contemporary World",
        "Environment and Natural Resources",
        "Globalisation",
      ],
    },
    {
      title: "Class 12 Political Science — Book 2: Politics in India Since Independence Unit Exam",
      description:
        "Comprehensive unit test covering Nation Building, Congress System, Planned Development, Foreign Policy, 1975 Emergency, Regional Aspirations, and Coalition Politics.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Challenges of Nation Building",
        "Era of One-Party Dominance",
        "Politics of Planned Development",
        "India's External Relations",
        "Challenges to and Restoration of the Congress System",
        "The Crisis of Democratic Order",
        "Regional Aspirations",
        "Recent Developments in Indian Politics",
      ],
    },
  ],
  chapters: [
    {
      title: "The End of Bipolarity",
      description:
        "Book 1 Ch. 1 — Soviet System features, Mikhail Gorbachev's reforms (Glasnost & Perestroika), Disintegration of USSR (1991), Shock Therapy & its consequences, and India-Russia relations.",
      htmlContent: `
        <h2>1. The Soviet System & Causes of Disintegration (1991)</h2>
        <p>Born after the <strong>1917 Socialist Revolution</strong>, the USSR abolished private property, prioritised state-controlled planned economy, and became a superpower after WWII—yet grew bureaucratic, authoritarian (one-party CPSU rule), and technologically stagnant while spending heavily on the arms race and Eastern European satellites.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Gorbachev's Reforms & The 1991 Collapse</span>
          <ul>
            <li><strong>Mikhail Gorbachev (1985):</strong> Launched <strong>Perestroika</strong> (economic restructuring) and <strong>Glasnost</strong> (political openness)—unleashing demands for democracy that outran his control.</li>
            <li><strong>Berlin Wall Fall (9 Nov 1989):</strong> Symbolised the end of the Cold War division of Europe.</li>
            <li><strong>December 1991 Disintegration:</strong> Following a failed August 1991 hardliner coup, <strong>Boris Yeltsin</strong> (Russia), Ukraine, and Belarus declared the USSR disbanded, forming the <strong>CIS (Commonwealth of Independent States)</strong>. Russia became the USSR's successor state in the UN Security Council.</li>
          </ul>
        </div>

        <h2>2. Shock Therapy & Its Consequences</h2>
        <table>
          <thead><tr><th>Aspect</th><th>Shock Therapy Model (IMF/World Bank)</th><th>Actual Outcome in Post-Communist States</th></tr></thead>
          <tbody>
            <tr><td><strong>Economic Shift</strong></td><td>Rapid total switch from state socialism to free-market capitalism</td><td>90% of state industries sold at throwaway prices ("Largest Garage Sale in History") to oligarchs</td></tr>
            <tr><td><strong>Currency &amp; Social Welfare</strong></td><td>Abolition of price subsidies &amp; state welfare</td><td>Russian Ruble collapsed; hyperinflation wiped savings; collective farms broke down; <strong>Mafia</strong> captured sectors; severe inequality &amp; drop in life expectancy</td></tr>
            <tr><td><strong>Democratic Institutions</strong></td><td>Expected rapid liberal democracy</td><td>Strong executive presidencies emerged in Central Asia (Turkmenistan, Uzbekistan)</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Board Analysis — India and Post-Communist Russia</span>
          <p><strong>Multipolar Vision:</strong> Both India and Russia share a vision of a multipolar world order, co-existing peacefully via collective security and UN centrality. Through the <strong>Indo-Russian Strategic Agreement of 2001</strong> (80+ bilateral pacts), Russia supplies India with defence hardware (BrahMos, Sukhoi, nuclear submarine tech), space cooperation (cryogenic rockets), energy security, and diplomatic backing on Kashmir—while India remains Russia's top arms buyer.</p>
        </div>
      `,
      questions: [
        {
          text: "Which policies introduced by Mikhail Gorbachev in the mid-1980s inadvertently accelerated demands for independence across Soviet republics?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shock Therapy and Marshall Plan" },
            { id: "b", text: "Perestroika (restructuring) and Glasnost (openness)" },
            { id: "c", text: "Great Leap Forward and Cultural Revolution" },
            { id: "d", text: "Monroe Doctrine and Truman Doctrine" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Gorbachev's Perestroika (economic restructuring) and Glasnost (political openness) loosened CPSU control, enabling nationalist upsurges.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe the consequences of 'Shock Therapy' in post-Soviet Russia and Eastern Europe?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Nearly 90% of state industries were undervalued and sold to private individuals ('the largest garage sale in history')" },
            { id: "b", text: "Hyperinflation eroded citizens' savings and the Russian Ruble plummeted" },
            { id: "c", text: "Withdrawal of state subsidies pushed huge populations into poverty and fuelled mafia control" },
            { id: "d", text: "Russia's GDP immediately doubled within two years without any social disruption" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Shock Therapy devastated post-Soviet economies in the 1990s; recovery only began after 2000 via oil/gas exports.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: After the USSR disintegrated in December 1991, Ukraine inherited the Soviet Union's permanent seat on the UN Security Council.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Russia was recognised as the legal successor state to the USSR and inherited its permanent UNSC seat and nuclear treaties.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What event on 9 November 1989 became the most iconic visual symbol of the end of the Cold War and European division?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Signing of the Maastricht Treaty" },
            { id: "b", text: "The fall of the Berlin Wall" },
            { id: "c", text: "Creation of ASEAN" },
            { id: "d", text: "The Cuban Missile Crisis" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Built in 1961 to separate East and West Berlin, the Berlin Wall was toppled by citizens on 9 November 1989, leading to German reunification.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Contemporary Centres of Power",
      description:
        "Book 1 Ch. 2 — Rise of alternative global poles: European Union (Maastricht, Euro, Brexit), ASEAN (1967, 3 Pillars, ASEAN Way), China's Post-1978 Economic Ascent, Japan & South Korea.",
      htmlContent: `
        <h2>1. European Union (EU) & ASEAN</h2>
        <p>Following the end of US-USSR bipolarity, regional blocs and Asian giants emerged as major centres of economic, diplomatic, and strategic influence:</p>
        <table>
          <thead><tr><th>Organisation / Power</th><th>Origins &amp; Milestones</th><th>Pillars, Strengths &amp; Limits</th></tr></thead>
          <tbody>
            <tr><td><strong>European Union (EU)</strong></td><td>Marshall Plan (1948) &rarr; OEEC &rarr; EEC (1957) &rarr; <strong>Maastricht Treaty (1992)</strong> creating EU</td><td>Common currency (<strong>Euro</strong>), Schengen visa-free zone, world's largest economy/trade bloc, France's UNSC seat &amp; nuclear power. <em>Limits:</em> Members diverge on Iraq/foreign policy; UK exited (<strong>Brexit</strong>, 2020)</td></tr>
            <tr><td><strong>ASEAN</strong> (10 members)</td><td><strong>Bangkok Declaration (1967)</strong> by 5 founders (Indonesia, Malaysia, Philippines, Singapore, Thailand) + Brunei, Vietnam, Laos, Myanmar, Cambodia</td><td><strong>"ASEAN Way"</strong> (informal, non-confrontationist, sovereign equality). <strong>3 Pillars (2003):</strong> Security Community, Economic Community, Socio-Cultural Community. <strong>ARF (1994)</strong> coordinates security; India has FTAs with ASEAN, Singapore &amp; Thailand</td></tr>
            <tr><td><strong>China</strong></td><td>1972 Nixon visit; Zhou Enlai's <strong>Four Modernisations (1973)</strong>; Deng Xiaoping's <strong>Open Door Policy (1978)</strong>; SEZs; joined <strong>WTO (2001)</strong></td><td>Privatised agriculture (1982) before industry (1998)—avoiding Soviet Shock Therapy! Rising global investor/manufacturer, yet faces inequality, environmental stress, and border friction with India (1962 war, LAC)</td></tr>
          </tbody>
        </table>

        <h2>2. Emerging Asian Poles: Japan & South Korea</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Technological & Cultural Powerhouses</span>
          <ul>
            <li><strong>Japan:</strong> Despite lacking natural resources and post-WWII devastation (Hiroshima/Nagasaki), Japan became Asia's sole G-7 member, 2nd largest UN budget contributor, and global leader in robotics/automobiles (Sony, Toyota)—under US security alliance (Article 9 renouncing war).</li>
            <li><strong>South Korea:</strong> Transformed from war-torn peninsula (1950–53) into the <strong>"Miracle on the Han River"</strong>—OECD member, tech/shipbuilding titan (Samsung, Hyundai, LG), and global soft power (K-Pop/Hallyu).</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Board Analysis — ASEAN Vision 2020 & India's Act East Policy</span>
          <p><strong>Analysis:</strong> Unlike the EU's supranational parliament and shared currency, ASEAN emphasises national sovereignty and consensus diplomacy (<strong>ASEAN Way</strong>). India shifted from its 1991 <em>Look East</em> to <strong>Act East Policy (2014)</strong>, signing trade pacts and deepening strategic connectivity (India-Myanmar-Thailand highway) with ASEAN as a central Indo-Pacific pillar.</p>
        </div>
      `,
      questions: [
        {
          text: "Which treaty signed in February 1992 formally established the European Union (EU) with a common foreign/security policy and monetary union path?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Bangkok Declaration" },
            { id: "b", text: "Treaty of Maastricht" },
            { id: "c", text: "Shimla Agreement" },
            { id: "d", text: "Kyoto Protocol" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Maastricht Treaty (1992) transformed the European Community into the European Union and paved the way for the Euro.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe ASEAN and its functioning?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It was founded in 1967 via the Bangkok Declaration by five Southeast Asian nations" },
            { id: "b", text: "The 'ASEAN Way' emphasises informal, non-confrontationist, consensus-based diplomacy respecting national sovereignty" },
            { id: "c", text: "The ASEAN Community (2003) comprises three pillars: Security, Economic, and Socio-Cultural" },
            { id: "d", text: "All 10 ASEAN members share a single common currency called the Asian Euro" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "ASEAN has no single common currency and rejects EU-style supranational sovereignty pooling.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: China adopted Deng Xiaoping's 'Open Door Policy' in 1978 and dismantled its entire state-controlled economy overnight through Soviet-style Shock Therapy.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. China explicitly avoided Shock Therapy, opening step-by-step: privatising agriculture (1982) first, then industry (1998) and establishing Special Economic Zones (SEZs).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "South Korea's rapid transformation between the 1960s and 1980s into an industrial and high-tech powerhouse is popularly known as:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Miracle on the Han River" },
            { id: "b", text: "The Great Leap Forward" },
            { id: "c", text: "Perestroika" },
            { id: "d", text: "Agenda 21" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "South Korea achieved extraordinary export-led industrial growth centred around Seoul's Han River, joining the OECD in 1996.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Contemporary South Asia",
      description:
        "Book 1 Ch. 3 — Political trajectories of Pakistan, Bangladesh, Nepal, Sri Lanka & Maldives; India-Pakistan disputes & Indus Waters Treaty (1960); SAARC & SAFTA.",
      htmlContent: `
        <h2>1. Domestic Politics Across South Asian Neighbours</h2>
        <p>Despite shared geographic and cultural heritage, South Asian nations experienced varied democratic struggles—yet public surveys consistently show strong popular aspiration for <strong>democracy</strong> across the entire region:</p>
        <table>
          <thead><tr><th>Country</th><th>Political Trajectory &amp; Key Milestones</th></tr></thead>
          <tbody>
            <tr><td><strong>Pakistan</strong></td><td>Alternating military coups (Ayub Khan, Yahya Khan, Zia-ul-Haq, Pervez Musharraf) &amp; elected civilian rule (Bhutto, Benazir, Nawaz Sharif). Military dominance aided by clergy, landowning aristocracy, &amp; Cold War Western backing.</td></tr>
            <tr><td><strong>Bangladesh</strong></td><td>East Pakistan protested West Pakistani Urdu imposition &amp; Bengali marginalisation under <strong>Sheikh Mujibur Rahman</strong> (Awami League won 1970 election). 1971 Liberation War with India's support birthed Bangladesh; later military coups (Ziaur Rahman, Ershad) before restoring multi-party parliamentary democracy (1991).</td></tr>
            <tr><td><strong>Nepal</strong></td><td>Constitutional monarchy &rarr; Maoist insurgency &amp; Seven Party Alliance pro-democracy protests (2006) &rarr; Monarchy abolished in <strong>2008</strong>, becoming a Federal Democratic Republic (Constitution 2015).</td></tr>
            <tr><td><strong>Sri Lanka</strong></td><td>Retained uninterrupted democracy since 1948 and achieved high HDI, yet suffered prolonged civil war (1983–2009) between Sinhala-majority state and Tamil militants (<strong>LTTE</strong>) demanding Tamil Eelam; India sent IPKF (1987, withdrawn 1989).</td></tr>
            <tr><td><strong>Maldives &amp; Bhutan</strong></td><td>Maldives shifted from Sultanate to Republic (1968), multi-party system (2005); Bhutan became constitutional monarchy (2008).</td></tr>
          </tbody>
        </table>

        <h2>2. India & Its Neighbours: Cooperation vs Conflict</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Bilateral Ties & SAARC (1985)</span>
          <ul>
            <li><strong>India–Pakistan:</strong> Kashmir dispute, 1947–48, 1965, 1971, 1999 (Kargil) wars; 1998 nuclear tests; cross-border terrorism &amp; Sir Creek/Siachen issues. Yet the <strong>Indus Waters Treaty (1960)</strong> (brokered by World Bank) has survived wars!</li>
            <li><strong>India–Bangladesh:</strong> Cooperates on connectivity &amp; Look/Act East, 2015 Land Boundary Agreement; friction over Ganga/Teesta river-water sharing and illegal migration.</li>
            <li><strong>India–Nepal:</strong> Open border treaty allowing visa-free work/travel; tensions over trade transit &amp; China factor.</li>
            <li><strong>SAARC (est. 1985, Dhaka; HQ Kathmandu):</strong> 8 members (Afghanistan joined 2007). Signed <strong>SAFTA (2004, active 2006)</strong> to lower regional tariffs, though India-Pakistan tensions limit progress.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which landmark 1960 river-sharing agreement between India and Pakistan—brokered by the World Bank—has remarkably survived multiple wars between the two countries?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Farakka Barrage Treaty" },
            { id: "b", text: "Indus Waters Treaty" },
            { id: "c", text: "Shimla Agreement" },
            { id: "d", text: "SAFTA Accord" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Signed by Jawaharlal Nehru and Ayub Khan in September 1960, the Indus Waters Treaty allocated eastern rivers to India and western rivers to Pakistan.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately reflect events in Sri Lanka and Nepal?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sri Lanka maintained uninterrupted democracy since independence in 1948 despite a prolonged ethnic conflict involving the LTTE" },
            { id: "b", text: "India signed an accord and sent the Indian Peace Keeping Force (IPKF) to Sri Lanka in 1987" },
            { id: "c", text: "Nepal abolished its centuries-old monarchy in 2008 to become a democratic republic" },
            { id: "d", text: "Sri Lanka banned all democratic elections between 1950 and 2009" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Sri Lanka never experienced military rule and maintained strong economic/HDI growth even during the LTTE civil war (ended 2009).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The South Asian Free Trade Area (SAFTA) agreement came into force in 2006 aiming to gradually lower trade tariffs across SAARC member states.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Signed at the 12th SAARC Summit in Islamabad (2004), SAFTA took effect on 1 January 2006.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Who led the Awami League in the 1970 elections and spearheaded East Pakistan's struggle for autonomy that culminated in the creation of Bangladesh in 1971?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Zulfikar Ali Bhutto" },
            { id: "b", text: "Sheikh Mujibur Rahman" },
            { id: "c", text: "General Yahya Khan" },
            { id: "d", text: "Ziaur Rahman" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Sheikh Mujibur Rahman ('Bangabandhu') led the Awami League to a clear majority in Pakistan's 1970 national polls before West Pakistan's military crackdown triggered the 1971 war.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "International Organisations",
      description:
        "Book 1 Ch. 4 — Founding of the UN (1945), Principal Organs, Security Council Reform & India's Claim, Jurisdiction of UN, and Bretton Woods / Global Agencies (IMF, World Bank, WTO, IAEA).",
      htmlContent: `
        <h2>1. Evolution & Organs of the United Nations (Est. 24 Oct 1945)</h2>
        <p>Founded by 51 states signing the UN Charter after WWII (now <strong>193 members</strong>) to prevent war and promote socio-economic development, the UN's core organs include the <strong>General Assembly</strong> (1 state = 1 vote), <strong>Security Council</strong> (5 Permanent veto-wielding members: USA, Russia, UK, France, China + 10 elected 2-year members), <strong>ICJ</strong> (Hague), <strong>ECOSOC</strong>, and <strong>Secretariat</strong> (headed by Secretary-General).</p>

        <h2>2. UNSC Reform Criteria & India's Case for Permanent Seat</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">1992 UNGA Resolution & Proposed Criteria for New Permanent Members</span>
          <ul>
            <li><strong>Three Complaints (1992):</strong> UNSC no longer reflects contemporary global power realities; decisions overly favour Western interests; lacks equitable geographic representation (zero permanent members from Africa, Latin America, or South Asia!).</li>
            <li><strong>Proposed Criteria:</strong> Major economic power, major military power, substantial UN budget contributor, big population, democracy/human rights record, and cultural/geographic diversity.</li>
            <li><strong>India's Strong Claim:</strong> World's largest democracy &amp; most populous nation (~1/5th of humanity), major growing economy, unwavering UN budget contributor, and among the largest troop contributors to UN Peacekeeping missions—though critics cite India-Pakistan friction and nuclear non-NPT status.</li>
          </ul>
        </div>

        <h2>3. Major Global Agencies & Unipolar Reality</h2>
        <table>
          <thead><tr><th>Agency</th><th>Headquarters / Mandate</th></tr></thead>
          <tbody>
            <tr><td><strong>IMF</strong></td><td>Oversees international financial system &amp; BoP bailouts (weighted voting: G-7 + USA ~16.5% holds effective veto!)</td></tr>
            <tr><td><strong>World Bank</strong></td><td>Est. 1944; grants loans &amp; grants for human development, infrastructure, and poverty reduction in developing nations</td></tr>
            <tr><td><strong>WTO (1995)</strong></td><td>Replaced GATT; sets global trade rules (often criticised as dominated by US/EU/Japan)</td></tr>
            <tr><td><strong>IAEA (1957)</strong></td><td>Promotes peaceful nuclear energy and inspects facilities to prevent nuclear weapons proliferation</td></tr>
            <tr><td><strong>Amnesty &amp; HRW</strong></td><td>Global human-rights NGOs documenting abuses and pressuring governments</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Board Q&A — Why the UN Matters Even in a Unipolar World</span>
          <p><strong>Analysis:</strong> Though the UN cannot veto US military action alone (since the US is its largest funder and hosts UN HQ in New York), Dag Hammarskjold noted the UN wasn't created "to take humanity to heaven, but to save it from hell." It remains indispensable for climate treaties, refugee relief (UNHCR), peacekeeping, pandemic response (WHO), and giving 190+ nations a diplomatic forum to restrain unilateralism.</p>
        </div>
      `,
      questions: [
        {
          text: "Which five countries hold permanent seats with Veto Power in the United Nations Security Council (P-5)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "USA, Russia, UK, France, and China" },
            { id: "b", text: "USA, Germany, Japan, India, and Brazil" },
            { id: "c", text: "USA, UK, Canada, Italy, and China" },
            { id: "d", text: "Russia, China, India, France, and South Africa" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The P-5 reflects the victorious WWII powers of 1945: USA, USSR (succeeded by Russia), UK, France, and China.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which arguments support India's claim for a Permanent Seat in a reformed UN Security Council?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "India is the world's most populous nation and largest functional democracy" },
            { id: "b", text: "India has consistently participated in and contributed massive troops to UN Peacekeeping operations" },
            { id: "c", text: "India is a major emerging global economy and regular UN budget contributor" },
            { id: "d", text: "India has signed both the NPT and CTBT treaties" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "India has NOT signed the NPT or CTBT (viewing them as discriminatory), which some critics raise against its bid, while its democracy, population, economy, and peacekeeping strongly bolster its claim.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In the International Monetary Fund (IMF), every member country enjoys an equal one-country-one-vote right regardless of financial contribution.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. IMF voting power is weighted according to financial quota subscriptions—giving the US (~16.5%) and G-7 disproportionate influence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which international organisation created in 1957 monitors nuclear facilities worldwide to ensure nuclear technology is used peacefully and not diverted to weapons?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "WTO" },
            { id: "b", text: "IAEA (International Atomic Energy Agency)" },
            { id: "c", text: "UNESCO" },
            { id: "d", text: "UNEP" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The International Atomic Energy Agency (IAEA) enforces safeguards under 'Atoms for Peace' to prevent military nuclear proliferation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Security in the Contemporary World",
      description:
        "Book 1 Ch. 5 — Traditional Security (External & Internal, Deterrence, Balance of Power, Arms Control) vs Non-Traditional Security (Human & Global Security, Terrorism, Migration, Epidemics) & India's Security Strategy.",
      htmlContent: `
        <h2>1. Traditional vs Non-Traditional Notions of Security</h2>
        <p>At its core, <strong>Security</strong> implies freedom from threats to <strong>core values</strong>. Scholars divide security paradigms into two broad frameworks:</p>
        <table>
          <thead><tr><th>Dimension</th><th>Traditional Security</th><th>Non-Traditional Security (Post-1990s)</th></tr></thead>
          <tbody>
            <tr><td><strong>Primary Referent</strong></td><td>The <strong>State</strong> (territorial integrity &amp; sovereignty)</td><td><strong>Human Security</strong> (individuals/communities) &amp; <strong>Global Security</strong> (planet)</td></tr>
            <tr><td><strong>Main Threats</strong></td><td>Military attack from another state; internal armed rebellion/secession</td><td>Global warming, pandemics (COVID-19, HIV-AIDS), terrorism, forced migration/refugees, poverty</td></tr>
            <tr><td><strong>Key Responses</strong></td><td><strong>Deterrence</strong> (raising war cost), <strong>Defence</strong>, <strong>Balance of Power</strong>, <strong>Alliances</strong>, Arms Control &amp; Disarmament, Confidence Building Measures (CBMs)</td><td><strong>Cooperative Security</strong> involving states, UN agencies, WHO, NGOs (Red Cross, Amnesty)</td></tr>
          </tbody>
        </table>

        <h2>2. Arms Control Treaties & Human Security</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Disarmament vs Arms Control Treaties</span>
          <ul>
            <li><strong>Disarmament</strong> bans specific classes of weapons altogether: <strong>BWC (1972)</strong> (Biological Weapons Convention) and <strong>CWC (1992)</strong> (Chemical Weapons Convention).</li>
            <li><strong>Arms Control</strong> regulates acquisition/deployment: <strong>ABM Treaty (1972)</strong>, <strong>SALT II</strong>, <strong>START</strong>, and <strong>NPT (1968)</strong> (Nuclear Non-Proliferation Treaty—froze nuclear club to states testing before 1967, rejected by India as "nuclear apartheid").</li>
            <li><strong>Human Security ("Freedom from Want" + "Freedom from Fear"):</strong> Narrow view protects people from violent conflict; broad view adds hunger, disease, and natural disasters—since hunger/epidemics kill far more people than wars!</li>
          </ul>
        </div>

        <h2>3. India's Four-Pillar Security Strategy</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Board Q&A — India's Four-Component Security Architecture</span>
          <ol>
            <li><strong>Strengthening Military Capabilities:</strong> Conventional readiness + nuclear deterrence (tests in 1974 and 1998) to counter threats from neighbours.</li>
            <li><strong>Strengthening International Norms &amp; Institutions:</strong> Supporting UN peacekeeping, NAM, CBMs, Kyoto Protocol, and equitable global disarmament.</li>
            <li><strong>Meeting Internal Security Challenges:</strong> Using constitutional democracy and dialogue (Nagaland, Mizoram, Punjab, Kashmir) to resolve insurgencies within Indian unity.</li>
            <li><strong>Inclusive Economic Development:</strong> Lifting millions out of poverty and inequality so citizens enjoy true human security!</li>
          </ol>
        </div>
      `,
      questions: [
        {
          text: "Which distinction accurately separates 'Disarmament' from 'Arms Control' in traditional security?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Disarmament requires eliminating certain categories of weapons altogether (e.g., BWC 1972, CWC 1992), whereas Arms Control regulates acquisition or limits arsenals (e.g., START, NPT)" },
            { id: "b", text: "Disarmament increases nuclear stockpiles while Arms Control bans only conventional rifles" },
            { id: "c", text: "Both terms mean forming military alliances like NATO" },
            { id: "d", text: "Arms Control applies only to climate change treaties" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "BWC and CWC abolished biological and chemical weapons globally (disarmament), whereas NPT/START capped or regulated strategic weapons (arms control).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which threats fall under 'Non-Traditional' notions of Human and Global Security?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Global pandemics like COVID-19 and HIV-AIDS" },
            { id: "b", text: "Climate-change-induced sea-level rise threatening island states like Maldives" },
            { id: "c", text: "Transnational terrorism and mass forced refugee displacement" },
            { id: "d", text: "Maintaining a traditional Balance of Power between two rival tank divisions" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Balance of Power between armies is classic Traditional state-centric security; epidemics, climate change, terrorism, and forced migration are Non-Traditional threats.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In international law, 'Migrants' are people forced to flee war, natural disaster, or persecution across borders, whereas 'Refugees' move voluntarily seeking better jobs.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! It is the reverse: Migrants move voluntarily for better economic opportunities, whereas Refugees are forced to flee war, persecution, or disasters (with states legally obligated to accept refugees under international conventions, though not IDPs).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which of the following is NOT one of the four pillars of India's security strategy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Strengthening military capabilities (including nuclear deterrence)" },
            { id: "b", text: "Preserving national unity democratically against internal insurgencies" },
            { id: "c", text: "Developing the economy to eradicate poverty and inequality" },
            { id: "d", text: "Annexing neighbouring countries to create buffer states" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "India's 4-pillar security strategy combines military readiness, multilateral international norms, internal democratic integration, and inclusive economic development.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Environment and Natural Resources",
      description:
        "Book 1 Ch. 6 — Rio Earth Summit (1992), Global Commons, Common but Differentiated Responsibilities (CBDR), Kyoto & Paris Accords, India's Stand, Resource Geopolitics (Oil/Water), and Indigenous Rights.",
      htmlContent: `
        <h2>1. Environmental Politics & Global Commons</h2>
        <p>Since the 1960s—accelerated by the Club of Rome's <em>Limits to Growth</em> (1972) and the <strong>1992 UNCED Rio Earth Summit</strong> (attended by 170 states, issuing <strong>Agenda 21</strong>)—environmental degradation entered world politics. Disputes split the industrialised <strong>Global North</strong> (focused on ozone &amp; global warming) and developing <strong>Global South</strong> (focused on poverty alleviation alongside sustainable growth).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Global Commons & Common but Differentiated Responsibilities (CBDR)</span>
          <ul>
            <li><strong>Global Commons (Res Communis Humanitatis):</strong> Areas outside sovereign jurisdiction of any single state requiring shared governance: <strong>Earth's Atmosphere, Antarctica, the Ocean Floor, and Outer Space</strong>.</li>
            <li><strong>CBDR (Rio Principle):</strong> While all nations share responsibility to protect the Earth, <em>developed countries</em> caused most historical cumulative emissions and possess superior financial/tech capacity—so they must take binding emission cuts first, while developing countries like India/China receive flexibility &amp; tech/finance transfers!</li>
            <li><strong>Kyoto Protocol (1997) &rarr; Paris Agreement (2015):</strong> Kyoto exempted India and China from mandatory targets; India ratified Kyoto (2002) and Paris (2016) with ambitious solar/renewable pledges (<strong>National Auto-Fuel Policy</strong>, <strong>Energy Conservation Act 2001</strong>, <strong>Electricity Act 2003</strong>, and <strong>International Solar Alliance</strong>).</li>
          </ul>
        </div>

        <h2>2. Resource Geopolitics & Indigenous Peoples' Struggles</h2>
        <table>
          <thead><tr><th>Issue / Resource</th><th>Global &amp; Indian Political Dimension</th></tr></thead>
          <tbody>
            <tr><td><strong>Sacred Groves &amp; Anti-Dam Movements</strong></td><td>Community forest conservation (<em>Sacred Groves</em>); <strong>Narmada Bachao Andolan</strong>, Chipko Movement, anti-dam struggles in Australia (Franklin River) &amp; Philippines against ecological displacement</td></tr>
            <tr><td><strong>Oil ("Liquid Gold")</strong></td><td>West Asia/Gulf holds ~64% of global reserves—driving geopolitical interventions, sanctions, and sea-lane security</td></tr>
            <tr><td><strong>Water Wars</strong></td><td>Upstream vs downstream riparian disputes (Jordan/Yarmuk: Israel-Syria-Jordan; Euphrates: Turkey-Syria-Iraq)</td></tr>
            <tr><td><strong>Indigenous Peoples (UN 1982)</strong></td><td>~30 crore people (~8% of India's population = <strong>Scheduled Tribes / Adivasis</strong>); World Council of Indigenous Peoples (1975) demands land-rights recognition ("Since time immemorial")</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which four regions are classified as 'Global Commons' lying outside the sovereign jurisdiction of any individual nation-state?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Earth's Atmosphere" },
            { id: "b", text: "Antarctica" },
            { id: "c", text: "The Ocean Floor and Outer Space" },
            { id: "d", text: "The Amazon Rainforest and Himalayan Glaciers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The Amazon lies within Brazil/South American states and Himalayan glaciers lie within national borders; Atmosphere, Antarctica, Ocean Floor, and Outer Space are Global Commons.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does the Rio Summit principle of 'Common but Differentiated Responsibilities' (CBDR) assert?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Developing countries must cut emissions faster than industrialised nations" },
            { id: "b", text: "All states share the duty to protect Earth, yet developed countries bear greater historical responsibility and must lead emission reductions and tech transfers" },
            { id: "c", text: "Only island nations are responsible for ocean conservation" },
            { id: "d", text: "Industrial pollution should be deregulated globally" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "CBDR recognises that industrialised nations produced most historical greenhouse gases and hold superior capital/technology to mitigate climate change first.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Under the 1997 Kyoto Protocol, developing nations like India and China were exempted from mandatory binding emission-reduction caps.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Because historical per capita emissions of India and China were tiny compared to developed Annex-I states, Kyoto exempted them from binding targets.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The 1992 UN Conference on Environment and Development (Earth Summit) at Rio de Janeiro adopted which famous blueprint for sustainable development?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Agenda 21" },
            { id: "b", text: "Maastricht Charter" },
            { id: "c", text: "Tashkent Declaration" },
            { id: "d", text: "Club of Rome Treaty" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Rio's Agenda 21 linked economic growth with ecological responsibility—though critics debated whether it favoured growth over ecology.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Globalisation",
      description:
        "Book 1 Ch. 7 — Concept of Flows, Political/Economic/Cultural Consequences (Homogenisation vs Heterogenisation), India's 1991 Globalisation, and Resistance Movements (World Social Forum).",
      htmlContent: `
        <h2>1. Concept of Globalisation & Its Drivers</h2>
        <p><strong>Globalisation</strong> is a multi-dimensional concept defined by rapid worldwide <strong>flows</strong> of ideas, capital, commodities, and people across national borders—accelerated decisively by modern <strong>technology</strong> (telegraph, internet, container shipping, satellites) and the recognition of global interconnectedness.</p>

        <h2>2. Three Consequences of Globalisation</h2>
        <table>
          <thead><tr><th>Dimension</th><th>Arguments of Proponents</th><th>Arguments of Critics</th></tr></thead>
          <tbody>
            <tr><td><strong>Political</strong></td><td>States remain sovereign &amp; gain enhanced digital surveillance/administrative capacity</td><td>Erosion of state welfare role ("minimalist state" focused only on law &amp; order) as MNCs constrain domestic policy</td></tr>
            <tr><td><strong>Economic</strong></td><td>Trade/FDI spur efficiency, consumer choice, and growth (e.g., India's IT/services boom)</td><td>Benefits concentrate among wealthy elites; lack of <strong>social safety nets</strong> hurts farmers &amp; small producers; visa walls limit labour mobility!</td></tr>
            <tr><td><strong>Cultural</strong></td><td><strong>Cultural Heterogenisation</strong>: blending creates rich hybrids (Masala dosa-burger, kurta + blue jeans!)</td><td><strong>Cultural Homogenisation</strong> ("McDonaldisation"): Western/US consumer culture erodes diverse local traditions</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">India & Resistance to Globalisation (WSF)</span>
          <ul>
            <li><strong>India (1991):</strong> Shifted from post-1947 protectionism (which caused sluggish ~3.5% growth and some inefficiency) to deregulated trade &amp; FDI after the 1991 fiscal crisis.</li>
            <li><strong>Resistance:</strong> Global left &amp; right critics protest via the <strong>World Social Forum (WSF)</strong> (first held in Porto Alegre, Brazil, 2001; 4th in Mumbai, 2004) opposing neo-liberal WTO dominance; in India, protests target patenting of traditional plants like <strong>Neem</strong>, MNC retail entry, and Western cultural TV/Valentine's Day norms.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "What does 'Cultural Heterogenisation' argue regarding the cultural impact of Globalisation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Every local culture disappears into a uniform American monoculture" },
            { id: "b", text: "External cultural influences blend with local traditions to produce unique, distinct hybrid forms rather than erasing diversity" },
            { id: "c", text: "Globalisation bans international travel and media" },
            { id: "d", text: "Only political boundaries change without cultural exchange" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Unlike Cultural Homogenisation (McDonaldisation), Heterogenisation highlights creative fusion—such as khadi kurtas paired with denim jeans or Masala-spiced burgers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately capture debates around the political and economic consequences of Globalisation?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Critics warn it pushes governments toward a 'minimalist state' that retreats from social welfare while prioritising market ease" },
            { id: "b", text: "Defenders note that modern digital surveillance and communication technologies actually strengthen state administrative capacity" },
            { id: "c", text: "Capital and commodities flow much more freely across borders than poor workers facing strict visa restrictions" },
            { id: "d", text: "The World Social Forum (WSF) was founded to promote unconditional corporate deregulation" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The World Social Forum (WSF) is an anti-neoliberal platform uniting labour, environmental, and farmer movements against corporate-driven globalisation.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The fourth World Social Forum (WSF) meeting in 2004 was hosted in Mumbai, India.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. After Porto Alegre (2001–03), the 2004 WSF took place in Mumbai.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which factor is highlighted in NCERT as the single most crucial catalyst enabling rapid modern globalisation?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Advances in communication, transport, and information technology" },
            { id: "b", text: "Abolition of all national borders worldwide" },
            { id: "c", text: "Elimination of the United Nations" },
            { id: "d", text: "Return to barter trade" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "While ideas and trade existed earlier, modern printing, internet, satellites, and jet/container transport triggered unprecedented speed and scale of global flows.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Challenges of Nation Building",
      description:
        "Book 2 Ch. 1 — Nehru's 'Tryst with Destiny' & Three Challenges, Partition & Displacement, Integration of 565 Princely States (Patel, Hyderabad, Manipur, Kashmir), and Linguistic Reorganisation (SRC 1953/1956).",
      htmlContent: `
        <h2>1. Three Immediate Challenges at Independence (14–15 Aug 1947)</h2>
        <p>Following Jawaharlal Nehru's famous <em>"Tryst with Destiny"</em> speech, independent India confronted three existential tasks: (1) <strong>Shaping a united nation</strong> accommodating vast diversity, (2) <strong>Establishing parliamentary democracy</strong> with universal adult franchise, and (3) <strong>Ensuring equitable economic development</strong> for all rather than a privileged minority.</p>

        <h2>2. Partition Tragedy & Integration of 565 Princely States</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Partition Complexities & Sardar Patel's Diplomacy</span>
          <ul>
            <li><strong>Two-Nation Theory &amp; Borders:</strong> No single contiguous Muslim-majority belt existed (two separated wings: West &amp; East Pakistan); NWFP leader <strong>Khan Abdul Ghaffar Khan ("Frontier Gandhi")</strong> fiercely opposed Partition; Punjab and Bengal were split along religious majorities—triggering ~80 lakh displacements and 5–10 lakh deaths!</li>
            <li><strong>Princely States (565):</strong> British Paramountcy lapsed, leaving princes free to join India, Pakistan, or stay independent. <strong>Sardar Vallabhbhai Patel</strong> &amp; V.P. Menon secured <strong>Instruments of Accession</strong> from almost all before 15 August 1947.</li>
            <li><strong>Four Tricky Integrations:</strong> <em>Junagadh</em> (plebiscite confirmed merger with India); <em>Hyderabad</em> (Nizam's brutal <em>Razakars</em> suppressed by <strong>Operation Polo</strong>, Sept 1948); <em>Manipur</em> (Maharaja Bodhachandra Singh held India's first universal adult franchise election in June 1948; signed Merger Agreement Sept 1949 without consulting elected Assembly); <em>Kashmir</em> (Pakistani tribal invasion Oct 1947 &rarr; Maharaja Hari Singh signed Accession).</li>
          </ul>
        </div>

        <h2>3. Linguistic Reorganisation of States (1953–1966)</h2>
        <table>
          <thead><tr><th>Milestone</th><th>Significance</th></tr></thead>
          <tbody>
            <tr><td><strong>Vishalandhra Movement (1952)</strong></td><td>Veteran Gandhian <strong>Potti Sriramulu</strong> died after a 56-day fast demanding separate Telugu-speaking Andhra State &rarr; Nehru announced <strong>Andhra Pradesh (Dec 1952)</strong></td></tr>
            <tr><td><strong>States Reorganisation Commission (1953) &amp; Act (1956)</strong></td><td>Headed by Fazl Ali; accepted linguistic principle &rarr; created <strong>14 States and 6 Union Territories</strong>. Far from balkanising India, linguistic states <strong>strengthened</strong> unity and democratised politics!</td></tr>
            <tr><td><strong>Later Reorganisations</strong></td><td>Bombay split into <strong>Maharashtra &amp; Gujarat (1960)</strong>; <strong>Nagaland (1963)</strong>; Punjab split into <strong>Punjab, Haryana &amp; Himachal (1966)</strong>; Meghalaya (1972); <strong>Chhattisgarh, Uttarakhand, Jharkhand (2000)</strong>; <strong>Telangana (2014)</strong></td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which princely state became the FIRST part of India to hold an election based on universal adult franchise in June 1948?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Hyderabad" },
            { id: "b", text: "Manipur" },
            { id: "c", text: "Junagadh" },
            { id: "d", text: "Travancore" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Under public pressure, Maharaja Bodhachandra Singh turned Manipur into a constitutional monarchy via universal adult franchise elections in June 1948.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which facts are TRUE regarding the Linguistic Reorganisation of Indian states in the 1950s?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Potti Sriramulu's 56-day fast and death led to the creation of separate Andhra state in December 1952" },
            { id: "b", text: "The States Reorganisation Act of 1956 created 14 States and 6 Union Territories" },
            { id: "c", text: "Linguistic reorganisation ultimately strengthened national unity rather than breaking India apart" },
            { id: "d", text: "Gujarat and Maharashtra were separated immediately under the 1956 Act" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Gujarat and Maharashtra were carved out of bilingual Bombay State later in 1960 (not 1956).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Khan Abdul Ghaffar Khan ('Frontier Gandhi') of the North-West Frontier Province strongly supported the Muslim League's Two-Nation Theory.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. Frontier Gandhi staunchly opposed the Two-Nation Theory and Partition, though NWFP was eventually merged into Pakistan.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How did the Princely State of Hyderabad integrate into the Indian Union in September 1948?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Through a peaceful royal wedding" },
            { id: "b", text: "After Indian troops intervened to halt brutal atrocities by the Nizam's paramilitary force (Razakars), leading to the Nizam's surrender" },
            { id: "c", text: "Via a UN-supervised referendum in 1955" },
            { id: "d", text: "By merging with Goa" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "After Telangana peasants revolted and the Nizam's Razakars unleashed violence, Indian troops moved in (Sept 1948), securing Hyderabad's accession.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Era of One-Party Dominance",
      description:
        "Book 2 Ch. 2 — Establishing Free & Fair Elections (Sukumar Sen, 1951–52), Congress Dominance (1952, 1957, 1962), Kerala 1957 Communist Ministry, Rajni Kothari's 'Congress System', and Early Opposition Parties.",
      htmlContent: `
        <h2>1. Launching the World's Largest Democracy (1951–52)</h2>
        <p>Many sceptics predicted democracy would fail in a poor, ~85% illiterate nation. Led by first Chief Election Commissioner <strong>Sukumar Sen</strong> (1950), India conducted its first General Election (Oct 1951–Feb 1952) with 17 crore voters—switching from separate boxes per candidate (1952) to a single ballot paper with symbols by the 3rd election (1962) and EVMs nationwide by 2004!</p>

        <h2>2. Nature of Congress Dominance & Early Opposition</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Indian One-Party Dominance Differed from Authoritarian States</span>
          <ul>
            <li><strong>Democratic Contest:</strong> Unlike China (one-party constitution) or Mexico's PRI (electoral rigging), Congress won fairly (~45% vote share translating into ~74% Lok Sabha seats via First-Past-The-Post!).</li>
            <li><strong>"Coalition of Ideologies" (Congress System):</strong> Political scientist <strong>Rajni Kothari</strong> explained how Congress acted as an <em>umbrella coalition</em> housing radicals, conservatives, capitalists, socialists, and diverse castes/religions—making opposition factions operate <em>inside</em> Congress as a built-in pressure valve!</li>
            <li><strong>Kerala Exception (1957):</strong> The <strong>CPI</strong> formed the world's first democratically elected Communist state government under <strong>E.M.S. Namboodiripad</strong>—later controversially dismissed in 1959 under <strong>Article 356</strong> after a "Liberation Struggle".</li>
          </ul>
        </div>

        <table>
          <thead><tr><th>Early Party</th><th>Key Founders / Leaders</th><th>Core Ideology</th></tr></thead>
          <tbody>
            <tr><td><strong>Socialist Party (1948)</strong></td><td>Acharya Narendra Dev, Jayaprakash Narayan, Ram Manohar Lohia</td><td>Democratic socialism; criticised Congress pro-capitalist tilt (later split into PSP, SSP)</td></tr>
            <tr><td><strong>CPI (Communist Party)</strong></td><td>A.K. Gopalan, S.A. Dange, E.M.S. Namboodiripad, P.C. Joshi</td><td>Marxism-Leninism; main opposition in 1952 (16 seats); split in <strong>1964</strong> (CPI vs CPI-M)</td></tr>
            <tr><td><strong>Bharatiya Jana Sangh (1951)</strong></td><td><strong>Shyama Prasad Mukherjee</strong>, Deendayal Upadhyaya (<em>Integral Humanism</em>)</td><td>"One country, one culture, one nation"; Hindi official language, nuclear deterrence, precursor to BJP</td></tr>
            <tr><td><strong>Swatantra Party (1959)</strong></td><td><strong>C. Rajagopalachari</strong>, Minoo Masani, N.G. Ranga</td><td>Free-market capitalism; opposed state licensing, nationalisation, and Soviet-style planning</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Who served as India's first Chief Election Commissioner, organising the historic 1951–52 General Elections across 17 crore largely non-literate voters?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "T.N. Seshan" },
            { id: "b", text: "Sukumar Sen" },
            { id: "c", text: "B.N. Rau" },
            { id: "d", text: "V.S. Rama Devi" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Sukumar Sen oversaw the 1951–52 and 1957 elections, designing picture symbols and indelible ink to ensure fair universal franchise.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately explain the 'Congress System' (1952–1967) in India?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Congress won huge parliamentary majorities (~74% of seats) despite polling ~45% of votes due to the First-Past-The-Post system" },
            { id: "b", text: "Congress functioned as an inclusive ideological and social coalition welcoming diverse factions" },
            { id: "c", text: "Opposition parties existed freely and pressured Congress factions externally" },
            { id: "d", text: "Other political parties were constitutionally banned from contesting Lok Sabha elections until 1967" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "India always had free multi-party competition (e.g., CPI ruled Kerala in 1957), unlike China's legal one-party monopoly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Swatantra Party founded in 1959 under C. Rajagopalachari advocated Soviet-style heavy-industry state planning and nationalisation of banks.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Swatantra Party was India's classical free-market party opposing state control, license-permit raj, and cooperative farming.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which state created history in 1957 by electing the world's first Communist government through democratic ballot?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "West Bengal" },
            { id: "b", text: "Kerala (under E.M.S. Namboodiripad)" },
            { id: "c", text: "Tripura" },
            { id: "d", text: "Andhra Pradesh" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In March 1957, the CPI won 60 of 126 seats in Kerala, forming a government led by E.M.S. Namboodiripad.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Politics of Planned Development",
      description:
        "Book 2 Ch. 3 — Left vs Right Debates, Bombay Plan (1944) & Planning Commission (1950), First Plan (K.N. Raj) vs Second Plan (P.C. Mahalanobis), Food Crisis, Green Revolution & White Revolution.",
      htmlContent: `
        <h2>1. Development Ideologies & Early Five-Year Plans</h2>
        <p>Rejecting pure Western laissez-faire, Indian planners drew inspiration from the USSR and the <strong>Bombay Plan (1944)</strong> (big industrialists backing state infrastructure) to establish the <strong>Planning Commission (March 1950)</strong>—later replaced by <strong>NITI Aayog (2015)</strong>. Budgets split into <em>Plan</em> and <em>Non-Plan</em> expenditure.</p>
        <table>
          <thead><tr><th>Plan</th><th>Chief Architect &amp; Focus</th><th>Key Controversies</th></tr></thead>
          <tbody>
            <tr><td><strong>First Plan (1951–56)</strong></td><td><strong>K.N. Raj</strong> ("hasten slowly"); focused on <strong>Agriculture, irrigation &amp; dams</strong> (Bhakra Nangal) + land reforms</td><td>Warned rushing heavy industry might destabilise poor agrarian economy</td></tr>
            <tr><td><strong>Second Plan (1956–61)</strong></td><td><strong>P.C. Mahalanobis</strong>; thrust on <strong>Heavy Industry</strong> (steel, power, railways) &amp; import tariffs</td><td>Critics (<em>J.C. Kumarappa</em>'s rural blueprint, <em>Chaudhary Charan Singh</em>) argued agriculture was starved, sparking food shortages!</td></tr>
          </tbody>
        </table>

        <h2>2. Food Crisis, Green Revolution & White Revolution</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Turning Food Deficit Into Self-Sufficiency</span>
          <ul>
            <li><strong>1960s Food Crisis (Bihar Famine):</strong> Severe droughts &amp; 1962/1965 wars forced US PL-480 wheat imports ("ship-to-mouth" dependence).</li>
            <li><strong>Green Revolution:</strong> Govt concentrated HYV seeds, fertilisers, pesticides, and irrigation in well-endowed regions (<strong>Punjab, Haryana, Western UP</strong>). Ended foreign food dependence and birthed a prosperous middle peasantry—though initially widened regional and rich-farmer vs landless gaps.</li>
            <li><strong>White Revolution (1970):</strong> <strong>Verghese Kurien</strong> ("Milkman of India") scaled Gujarat's <strong>Amul</strong> dairy cooperative into <em>Operation Flood</em>, empowering millions of rural women &amp; small farmers.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Compare the primary focus and chief economists of India's First and Second Five-Year Plans:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "First Plan (K.N. Raj) prioritised agriculture & irrigation; Second Plan (P.C. Mahalanobis) prioritised rapid heavy industrialisation" },
            { id: "b", text: "First Plan focused on IT exports; Second Plan abolished all public sector factories" },
            { id: "c", text: "Both plans rejected steel plants in favour of imports" },
            { id: "d", text: "Second Plan was drafted by C. Rajagopalachari to promote free-market deregulation" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Young economist K.N. Raj advised 'hastening slowly' on agriculture in Plan 1 (1951–56), while statistician P.C. Mahalanobis led Plan 2's heavy-industry push (1956–61).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which facts are TRUE regarding the 'Bombay Plan' (1944) and early Planning debates?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It was drafted by leading Indian industrialists proposing joint state intervention in industrial and economic development" },
            { id: "b", text: "Gandhian economist J.C. Kumarappa advocated an alternative blueprint prioritising rural industrialisation" },
            { id: "c", text: "Chaudhary Charan Singh criticised the urban-industrial bias of planning at the expense of Indian farmers" },
            { id: "d", text: "The Planning Commission was established as a constitutional body under Article 280 in 1950" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The Planning Commission was an extra-constitutional executive body set up by Cabinet resolution in March 1950 (Article 280 is the Finance Commission).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: 'Operation Flood' (White Revolution), spearheaded by Verghese Kurien from Anand (Gujarat), transformed India into a major milk producer through a nationwide cooperative network.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Started in 1970 on the Amul cooperative model, Operation Flood linked rural dairy producers directly with urban consumers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In 2015, the Government of India replaced the Planning Commission with which policy think tank?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "NITI Aayog" },
            { id: "b", text: "Finance Commission" },
            { id: "c", text: "NABARD" },
            { id: "d", text: "SEBI" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "NITI Aayog (National Institution for Transforming India) replaced the Planning Commission on 1 January 2015.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "India's External Relations",
      description:
        "Book 2 Ch. 4 — Nehru's Non-Alignment (NAM, Bandung 1955), Panchsheel & 1962 China War, 1965 & 1971 Wars with Pakistan (Tashkent & Shimla), and India's Nuclear Policy (No First Use).",
      htmlContent: `
        <h2>1. Non-Alignment (NAM) & Afro-Asian Unity</h2>
        <p>Guided by <strong>Article 51</strong> (Directive Principles: promote international peace), Nehru's foreign policy sought to preserve hard-won sovereignty, protect territorial integrity, and accelerate rapid economic growth via <strong>Non-Alignment</strong>—refusing to join either US-led NATO or Soviet-led Warsaw Pact while engaging both. Co-founded with Yugoslavia's Tito, Egypt's Nasser, Indonesia's Sukarno, and Ghana's Nkrumah after the <strong>Bandung Conference (1955)</strong> and <strong>First NAM Summit (Belgrade, 1961)</strong>.</p>

        <h2>2. Wars with China & Pakistan</h2>
        <table>
          <thead><tr><th>Conflict</th><th>Causes &amp; Key Turning Points</th><th>Aftermath / Treaty</th></tr></thead>
          <tbody>
            <tr><td><strong>India–China (Oct 1962)</strong></td><td>1954 <em>Panchsheel</em> optimism faded over Tibet uprising (Dalai Lama refuge 1959), Aksai Chin road, &amp; NEFA border disputes; China launched swift offensive</td><td>Military humiliation; Defence Minister V.K. Krishna Menon resigned; CPI split (1964); India pivoted to military modernisation &amp; 1971 Soviet Treaty</td></tr>
            <tr><td><strong>India–Pakistan (1965)</strong></td><td>Pakistan invaded Rann of Kutch (Apr) &amp; J&amp;K (Aug–Sept); Shastri's "<em>Jai Jawan Jai Kisan</em>"; Indian army reached Lahore outskirts</td><td><strong>Tashkent Agreement (Jan 1966)</strong> (Shastri &amp; Ayub Khan)</td></tr>
            <tr><td><strong>Bangladesh War (Dec 1971)</strong></td><td>80 lakh East Pakistani refugees entered India; India signed <strong>20-year Treaty of Peace &amp; Friendship with USSR (Aug 1971)</strong>; decisive 13-day victory liberating Bangladesh!</td><td><strong>Shimla Agreement (July 1972)</strong> (Indira Gandhi &amp; Z.A. Bhutto); LoC &amp; bilateral peaceful resolution</td></tr>
          </tbody>
        </table>

        <h2>3. India's Nuclear Policy Evolution</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">From Homi Bhabha to Pokhran I (1974) & II (1998)</span>
          <p>Initiated in the late 1940s under <strong>Homi J. Bhabha</strong>, India conducted its first "peaceful nuclear explosion" at <strong>Pokhran (May 1974)</strong> and five nuclear tests in <strong>May 1998</strong> (Pokhran II under Atal Bihari Vajpayee). India refused to sign the discriminatory <strong>NPT (1968)</strong> and <strong>CTBT (1996)</strong>, yet committed to a credible minimum deterrent and a strict <strong>"No First Use" (NFU)</strong> doctrine alongside universal nuclear disarmament.</p>
        </div>
      `,
      questions: [
        {
          text: "Which landmark 20-year bilateral treaty did India sign in August 1971 to counter the emerging US-Pakistan-China diplomatic axis prior to the Bangladesh Liberation War?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Panchsheel Agreement" },
            { id: "b", text: "Indo-Soviet Treaty of Peace, Friendship and Cooperation" },
            { id: "c", text: "Tashkent Declaration" },
            { id: "d", text: "Indus Waters Treaty" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Signed in August 1971, the Indo-Soviet Treaty assured Soviet diplomatic and military support if India faced outside attack during the 1971 crisis.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately reflect India's Nuclear Policy?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "India conducted its first nuclear explosion at Pokhran in May 1974 and five tests in May 1998" },
            { id: "b", text: "India refused to sign the NPT and CTBT because they legitimised the monopoly of the five nuclear-weapon powers" },
            { id: "c", text: "India's nuclear doctrine commits to 'Credible Minimum Deterrence' and 'No First Use'" },
            { id: "d", text: "India became a founding member of NATO's nuclear umbrella in 1962" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "India consistently rejected military alliances and discriminatory non-proliferation regimes while maintaining strict 'No First Use'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Panchsheel (Five Principles of Peaceful Coexistence) agreement was signed between Jawaharlal Nehru and Chinese Premier Zhou Enlai in 1954.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Signed on 29 April 1954, Panchsheel later shaped the Bandung Conference and NAM.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which Directive Principle of State Policy in the Indian Constitution explicitly guides India's commitment to international peace, just relations, and arbitration of disputes?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Article 356" },
            { id: "b", text: "Article 51" },
            { id: "c", text: "Article 370" },
            { id: "d", text: "Article 32" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Article 51 directs the State to promote international peace and security and encourage settlement of international disputes by arbitration.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "Challenges to and Restoration of the Congress System",
      description:
        "Book 2 Ch. 5 — 1960s 'Dangerous Decade', Shastri to Indira Gandhi, 1967 'Political Earthquake' & Coalition SVD Era ('Aya Ram, Gaya Ram'), 1969 Congress Split (Syndicate vs Indira), and 1971 'Garibi Hatao' Mandate.",
      htmlContent: `
        <h2>1. Succession Crisis & The 1967 "Political Earthquake"</h2>
        <p>After Nehru (May 1964) and Lal Bahadur Shastri's sudden death at Tashkent (Jan 1966), the powerful Congress <strong>"Syndicate"</strong> (K. Kamaraj, S.K. Patil, Nijalingappa) backed <strong>Indira Gandhi</strong> over Morarji Desai expecting her to rely on them. Meanwhile, economic distress, rupee devaluation, and food shortages sparked the <strong>1967 Fourth General Election</strong>—branded a <strong>"Political Earthquake"</strong>: Congress scraped a slim Lok Sabha majority (283 seats) while losing <strong>9 states</strong> (including DMK sweeping Madras on anti-Hindi wave) and ushering in non-Congress <strong>SVD (Samyukt Vidhayak Dal)</strong> coalitions and rampant defections (<em>"Aya Ram, Gaya Ram"</em>—Gaya Lal switched thrice in a fortnight in Haryana!).</p>

        <h2>2. The 1969 Congress Split & 1971 Restoration</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Ten-Point Programme to "Garibi Hatao"</span>
          <ul>
            <li><strong>Ideological Turn Left:</strong> Indira Gandhi bypassed the Syndicate by nationalising <strong>14 major private banks (July 1969)</strong> and moving to abolish <strong>Privy Purses</strong> of former princes (completed via 26th Amendment, 1971).</li>
            <li><strong>1969 Presidential Election Flashpoint:</strong> Syndicate fielded <em>N. Sanjiva Reddy</em>; Indira backed independent <em>V.V. Giri</em> calling for a "conscience vote". Giri won &rarr; Congress split into <strong>Congress (O)</strong> (Organisation/Syndicate) and <strong>Congress (R)</strong> (Requisitionists/Indira).</li>
            <li><strong>1971 Landslide (352 Seats):</strong> Facing the conservative "<em>Grand Alliance</em>" (SSP, PSP, BJS, Swatantra, Congress-O) whose slogan was <em>"Indira Hatao"</em>, Indira countered with <strong>"Garibi Hatao"</strong>—building a direct nationwide coalition of the poor, Dalits, minorities, women, and youth, followed by the 1971 Bangladesh war victory!</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Board Q&A — Was the 1971 Congress "Restored" or Reinvented?</span>
          <p><strong>Analysis:</strong> While Congress (R) reclaimed Nehru-era seat dominance (352/518 in 1971, plus 1972 state sweeps), it was a <strong>new, centralised party</strong> rather than Kothari's old federal umbrella: it relied overwhelmingly on Indira Gandhi's personal charisma and direct welfare appeals rather than deep local organisational networks.</p>
        </div>
      `,
      questions: [
        {
          text: "Which political phenomenon gave birth to the famous Indian phrase 'Aya Ram, Gaya Ram' after the 1967 elections?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Frequent floor-crossing and political defections by MLAs (originating with Haryana MLA Gaya Lal switching parties thrice in a fortnight)" },
            { id: "b", text: "Green Revolution wheat shipments" },
            { id: "c", text: "Non-Aligned Movement summits" },
            { id: "d", text: "Bank nationalisation ordinances" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Post-1967 hung assemblies saw rampant defections to topple or join SVD coalition governments until the 52nd Amendment (Anti-Defection Law, 1985).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which key events triggered the formal split of the Indian National Congress into Congress (O) and Congress (R) in 1969?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Indira Gandhi's nationalisation of 14 private banks and move to abolish Privy Purses, clashing with Finance Minister Morarji Desai" },
            { id: "b", text: "The 1969 Presidential Election where Indira Gandhi backed V.V. Giri for a 'conscience vote' defeating the Syndicate's nominee N. Sanjiva Reddy" },
            { id: "c", text: "The Syndicate expelling Indira Gandhi for indiscipline, prompting her supporters to rally as Congress (Requisitionists)" },
            { id: "d", text: "The 1975 declaration of National Emergency" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The 1969 split arose from the ideological and power struggle between Indira Gandhi and the old Congress Syndicate over banks, Privy Purses, and the Presidency.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In 1967, the DMK became the first regional party to win a clear single-party majority in a state assembly (Madras/Tamil Nadu), riding partly on anti-Hindi agitation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. DMK swept Madras State in 1967 under C.N. Annadurai, ending Congress rule permanently in Tamil Nadu.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was the winning slogan with which Indira Gandhi countered the opposition 'Grand Alliance's' call of 'Indira Hatao' in the 1971 Lok Sabha election?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Jai Jawan Jai Kisan" },
            { id: "b", text: "Garibi Hatao (Remove Poverty)" },
            { id: "c", text: "Total Revolution" },
            { id: "d", text: "Aaram Haraam Hai" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "'Garibi Hatao' projected a positive pro-poor welfare programme appealing directly to landless labourers, Dalits, minorities, and women.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Crisis of Democratic Order",
      description:
        "Book 2 Ch. 6 — Pre-1975 Economic/Student Unrest (Gujarat Navnirman & Bihar JP Movement), 1974 Railway Strike, Judiciary Clash (Kesavananda Bharati 1973), 25 June 1975 Emergency, Shah Commission, and 1977 Janata Victory.",
      htmlContent: `
        <h2>1. Road to the 1975 Emergency</h2>
        <p>Despite 1971's euphoria, 1973–74 brought soaring inflation (23–30%), oil shock, monsoon failure, and student agitations: <strong>Gujarat's Navnirman movement (Jan 1974)</strong> forced President's Rule, while the <strong>Bihar movement (Mar 1974)</strong> invited Gandhian socialist <strong>Jayaprakash Narayan (JP)</strong> to lead a non-violent <strong>"Total Revolution" (Sampoorna Kranti)</strong>. Simultaneously, <strong>George Fernandes</strong> led the massive May 1974 All-India Railway Strike, and executive-judiciary friction spiked after <strong>Kesavananda Bharati (1973)</strong> (<em>Basic Structure Doctrine</em>) and superseding 3 senior judges to appoint A.N. Ray as CJI.</p>

        <h2>2. Declaration (25 June 1975), Excesses & 1977 Election</h2>
        <table>
          <thead><tr><th>Milestone</th><th>Constitutional &amp; Political Impact</th></tr></thead>
          <tbody>
            <tr><td><strong>Allahabad HC Verdict (12 June 1975)</strong></td><td>Justice Jagmohan Lal Sinha invalidated Indira Gandhi's 1971 Rae Bareli election over minor use of govt staff; Supreme Court granted partial stay (24 June)</td></tr>
            <tr><td><strong>National Emergency (25 June 1975, Art. 352)</strong></td><td>Invoked on grounds of <strong>"internal disturbance"</strong>. Fundamental Rights suspended; press censorship (Indian Express/Statesman blank editorials); ~1.11 lakh arrested under <strong>MISA</strong> (preventive detention); <strong>42nd Amendment</strong> curtailed judicial review &amp; extended Lok Sabha term to 6 yrs</td></tr>
            <tr><td><strong>Shah Commission (1977)</strong></td><td>Confirmed vast extra-constitutional power wielded by Sanjay Gandhi (forced sterilisations &amp; Turkman Gate demolitions), custodial torture, and media silencing</td></tr>
            <tr><td><strong>1977 Election &amp; Lessons</strong></td><td>Opposition united into the <strong>Janata Party</strong> ("Save Democracy"), routing Congress in North India (330 seats; Indira lost Rae Bareli!) while Congress swept South India. <strong>44th Amendment (1978)</strong> replaced "internal disturbance" with <strong>"armed rebellion"</strong> and required written Cabinet advice!</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which landmark 1973 Supreme Court judgment established the 'Basic Structure Doctrine', ruling that Parliament cannot amend the fundamental foundational features of the Constitution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Indra Sawhney Case" },
            { id: "b", text: "Kesavananda Bharati Case" },
            { id: "c", text: "Shah Bano Case" },
            { id: "d", text: "Minerva Mills Case" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In Kesavananda Bharati v. State of Kerala (1973), a 13-judge bench upheld Parliament's amending power except over the Constitution's 'Basic Structure'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which constitutional safeguards were later introduced by the 44th Amendment Act (1978) as direct lessons from the 1975–77 Emergency?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "'Internal disturbance' was replaced with 'Armed rebellion' as the ground for National Emergency under Article 352" },
            { id: "b", text: "Emergency can only be proclaimed by the President on the written recommendation of the Union Cabinet" },
            { id: "c", text: "Right to Life and Personal Liberty (Article 21) cannot be suspended even during an Emergency" },
            { id: "d", text: "Lok Sabha terms were permanently extended from 5 years to 7 years" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The 44th Amendment restored Lok Sabha's term back to 5 years (reversing the 42nd Amendment's 6-year extension) and fortified civil liberties.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In the March 1977 Lok Sabha elections, the Janata Party swept both Northern and Southern states uniformly, leaving Congress with fewer than 50 seats nationwide.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! While Janata routed Congress across North India (winning 330 seats total), Congress swept almost all seats in Andhra Pradesh, Karnataka, Kerala, and Tamil Nadu, winning 154 seats overall.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which Inquiry Commission appointed by the Janata Government in May 1977 investigated the excesses, preventive detentions, and press censorship of the 1975–77 Emergency?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mandal Commission" },
            { id: "b", text: "Shah Commission (headed by Justice J.C. Shah)" },
            { id: "c", text: "Sarkaria Commission" },
            { id: "d", text: "Fazl Ali Commission" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Shah Commission examined thousands of witnesses and documented illegal detentions under MISA, Turkman Gate demolitions, and media censorship.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Regional Aspirations",
      description:
        "Book 2 Ch. 7 — Indian Democratic Accommodation, Jammu & Kashmir (Art. 370 to 2019 Reorganisation), Punjab (Anandpur Sahib 1973, Operation Blue Star 1984, Rajiv-Longowal 1985), North-East (Nagaland, Mizoram, Assam AASU), and Dravidian Movement.",
      htmlContent: `
        <h2>1. Regional Aspirations Within India's Democratic Framework</h2>
        <p>Unlike European nations that viewed regionalism as treason, India treats regional demands as legitimate parts of democratic federalism—resolving conflicts via dialogue, asymmetrical federalism, and statehood rather than permanent repression.</p>
        <table>
          <thead><tr><th>Region</th><th>Grievances &amp; Milestones</th><th>Resolution / Accord</th></tr></thead>
          <tbody>
            <tr><td><strong>Jammu &amp; Kashmir</strong></td><td>3 regions (Jammu, Kashmir Valley, Ladakh); Sheikh Abdullah led secular <em>National Conference</em>; <strong>Article 370</strong> autonomy eroded over decades; 1987 disputed election sparked militancy &amp; Kashmiri Pandit exodus (1990)</td><td>In August 2019, Parliament abrogated Art. 370 special status and reorganised J&amp;K into two UTs: <strong>Jammu &amp; Kashmir</strong> and <strong>Ladakh</strong></td></tr>
            <tr><td><strong>Punjab</strong></td><td>Punjabi Suba (1966); Akali Dal's <strong>Anandpur Sahib Resolution (1973)</strong> seeking federal autonomy; militancy inside Golden Temple &rarr; <strong>Operation Blue Star (June 1984)</strong> &rarr; Indira Gandhi assassination &amp; anti-Sikh pogrom (Oct–Nov 1984)</td><td><strong>Rajiv Gandhi–Longowal Accord (Punjab Accord, July 1985)</strong>; democracy restored peacefully by mid-1990s</td></tr>
            <tr><td><strong>North-East</strong></td><td>Seven Sisters; isolation, tribal autonomy, anti-outsider anger: <strong>Mizo National Front</strong> (Laldenga's 20-yr insurgency); <strong>Assam Movement (1979–85, AASU)</strong> against illegal immigrants; Naga movement (Phizo); Sikkim merged (1975, 22nd state)</td><td><strong>Mizoram Accord (1986)</strong> (Rajiv Gandhi &amp; Laldenga &rarr; peace!); <strong>Assam Accord (1985)</strong> (1971 cut-off; AGP won elections!)</td></tr>
            <tr><td><strong>Dravidian Movement</strong></td><td>E.V. Ramasami <strong>"Periyar"</strong> (Self-Respect Movement, DK) &rarr; DMK's 3-prong 1957–65 agitation against Kallakudi renaming, Hindi imposition &amp; Brahminism</td><td>Gave up secessionism; embraced electoral power (1967) &amp; federal autonomy!</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which 1986 peace agreement—signed between Prime Minister Rajiv Gandhi and Mizo National Front leader Laldenga—remains one of India's most successful conflict resolutions?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Shillong Accord" },
            { id: "b", text: "Mizoram Peace Accord" },
            { id: "c", text: "Anandpur Sahib Resolution" },
            { id: "d", text: "Shimla Agreement" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The 1986 Mizoram Accord granted full statehood and special protections under Article 371G, with Laldenga becoming Chief Minister.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately trace the Assam Movement (1979–1985) and the Assam Accord?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Led by the All Assam Students' Union (AASU), the movement protested large-scale illegal migration from Bangladesh and faulty voter rolls" },
            { id: "b", text: "The 1985 Assam Accord set 1971 (during the Bangladesh War) as the cut-off for identifying and deporting illegal foreigners" },
            { id: "c", text: "Following the accord, AASU and Assam Gana Sangram Parishad formed the Asom Gana Parishad (AGP) and won the 1985 state election" },
            { id: "d", text: "The Assam Movement was led exclusively by armed Naga separatists demanding union with Myanmar" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "AASU led a broad cultural-economic agitation rooted in fears that outsiders threatened indigenous Assamese identity and oil/tea resources.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Anandpur Sahib Resolution of 1973 passed by the Akali Dal demanded the immediate secession of Punjab to create an independent state outside India.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False. The 1973 Anandpur Sahib Resolution called for redefining Centre-State relations to strengthen federalism and regional autonomy—though later extremists misinterpreted it for separatism.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which social reformer founded the Self-Respect Movement and led the Dravidian agitation against caste hierarchy and North Indian political dominance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "E.V. Ramasami Naicker ('Periyar')" },
            { id: "b", text: "Potti Sriramulu" },
            { id: "c", text: "Master Tara Singh" },
            { id: "d", text: "Sheikh Abdullah" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Periyar championed rationalism, anti-caste equality, and Dravidian cultural pride, laying the foundation for DK and DMK.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Recent Developments in Indian Politics",
      description:
        "Book 2 Ch. 8 — Post-1989 Coalition Era, Mandal Commission (OBC 27%, Indra Sawhney 1992), Ayodhya/Babri Demolition (1992) & Gujarat 2002, UPA/NDA Eras, and Emerging Four-Point Consensus.",
      htmlContent: `
        <h2>1. Five Structural Transformations Since 1989</h2>
        <p>The 1989 Lok Sabha defeat of Congress ended single-party majorities for 25 years (until BJP's 2014/2019 single-party majorities within the NDA), ushering in five seismic shifts:</p>
        <table>
          <thead><tr><th>Development</th><th>Key Milestones &amp; Political Impact</th></tr></thead>
          <tbody>
            <tr><td><strong>1. End of Congress System &amp; Coalition Era</strong></td><td>Multi-party alliances: National Front (1989), United Front (1996), <strong>NDA</strong> (1998–2004, 2014+), <strong>UPA</strong> (2004–2014). Regional parties became indispensable kingmakers in New Delhi!</td></tr>
            <tr><td><strong>2. Mandal Politics (OBC Rise)</strong></td><td>1990: PM V.P. Singh implemented the <strong>B.P. Mandal Commission (1978)</strong> recommendation of <strong>27% reservation for OBCs</strong> in central jobs; upheld in <strong>Indra Sawhney Case (1992)</strong> (with "creamy layer" exclusion). Parallel rise of Dalit politics via <strong>BAMCEF &amp; BSP (Kanshi Ram)</strong>.</td></tr>
            <tr><td><strong>3. Communalism &amp; Secularism Debates</strong></td><td>Shah Bano controversy (1985), Ayodhya Ram Janmabhoomi Rath Yatra, <strong>Babri Masjid demolition (6 Dec 1992)</strong>, and <strong>Gujarat Riots (Feb–Mar 2002)</strong> intensified debates on secularism &amp; minority security (resolved legally by Supreme Court Ayodhya verdict, Nov 2019).</td></tr>
            <tr><td><strong>4. 1991 Economic Reforms</strong></td><td>Structural Adjustment &amp; LPG initiated by Narasimha Rao &amp; Manmohan Singh—sustained by every successive coalition regardless of ideology!</td></tr>
            <tr><td><strong>5. Pragmatic Governance &amp; 2014+</strong></td><td>Shift from ideology-driven conflict to pragmatic alliances; 2014 &amp; 2019 saw BJP win solo majorities under Narendra Modi ("Sabka Saath, Sabka Vikas") while retaining NDA coalition partners.</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Board Q&A — The Four-Point Emerging Consensus</span>
          <p>Despite fierce party rivalries since 1989, most major Indian parties converged on four pillars: (1) <strong>Agreement on New Economic Policies (LPG)</strong>, (2) <strong>Acceptance of OBC/backward-caste claims</strong> in politics &amp; education, (3) <strong>Acceptance of state/regional parties' role</strong> in national governance, and (4) <strong>Emphasis on pragmatic considerations</strong> over rigid ideological orthodoxy in coalition-building.</p>
        </div>
      `,
      questions: [
        {
          text: "In which 1992 landmark judgment did the Supreme Court uphold the 27% OBC reservation recommended by the Mandal Commission while excluding the 'creamy layer'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Kesavananda Bharati Case" },
            { id: "b", text: "Indra Sawhney Case" },
            { id: "c", text: "Shah Bano Case" },
            { id: "d", text: "Bommai Case" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In November 1992, the Supreme Court's 9-judge bench in Indra Sawhney v. Union of India upheld the 27% OBC quota with a 50% total ceiling and creamy-layer exclusion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which four points constitute the 'Emerging Consensus' across most major political parties in India since the 1990s?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Broad agreement on the post-1991 market-oriented New Economic Policies" },
            { id: "b", text: "Acceptance of the political and social claims of backward castes (OBCs)" },
            { id: "c", text: "Recognition of state-level regional parties as vital partners in national governance" },
            { id: "d", text: "Unanimous agreement to abolish all state-level elections in favour of presidential rule" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The fourth pillar of the consensus is prioritising pragmatic power-sharing over rigid ideological barriers—not abolishing federalism.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Kanshi Ram founded BAMCEF and later the Bahujan Samaj Party (BSP) to mobilise Dalits and marginalised 'Bahujan' communities into independent political power.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Kanshi Ram founded BAMCEF (1978), DS4, and BSP (1984), turning Uttar Pradesh into a historic bastion of Dalit political assertion.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which political milestone did the 1989 Lok Sabha election mark in post-Independence Indian history?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The end of the Congress Party's dominant era and the start of a multi-party coalition era at the Centre" },
            { id: "b", text: "The first election ever won by Congress" },
            { id: "c", text: "The abolition of the Rajya Sabha" },
            { id: "d", text: "India's switch to a two-party system like the USA" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Although Congress remained the single largest party in 1989, its defeat ushered in 25 years of coalition governments (National Front, United Front, NDA, UPA).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};


export const CLASS12_GEOGRAPHY: SeedSubjectSpec = {
  name: "Geography",
  description:
    "NCERT Class 12 Geography (2026–27) — Complete mastery of Book 1: Fundamentals of Human Geography (9 chapters including Population Composition & World Trade) and Book 2: India: People and Economy (9 chapters covering Indian Demographics, Agriculture, Water, Minerals, Planning, Transport, Trade & Environmental Issues).",
  books: [
    {
      title: "Class 12 Geography — Human Geography & India: People and Economy Compendium",
      author: "EduPulse Humanities Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Downloadable study handbook covering all 18 chapters across Fundamentals of Human Geography and India: People and Economy with formulas, demographic transitions, global canals/railways, Indian crops, mineral belts, and map-work pointers.",
      fileName: "class12-geography-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Book 1: Fundamentals of Human Geography (Ch. 1 - 9)",
          lines: [
            "1. Human Geography: Determinism (Ratzel), Possibilism (Vidal de la Blache), Neo-determinism ('Stop and Go', Griffith Taylor), Welfare/Radical/Behavioural schools.",
            "2-4. World Population & Human Development: Arithmetic/Physiological Density, Crude Birth/Death Rates, Demographic Transition (3 Stages), Age-Sex Pyramids (Expanding, Constant, Declining), HDI (Mahbub-ul-Haq & Amartya Sen: Health, Education, Access to Resources) vs Gross National Happiness (Bhutan).",
            "5-7. Economic Activities: Primary (Hunting, Pastoralism, Shifting vs Intensive Subsistence, Plantation, Truck/Co-op/Collective Farming, Mining), Secondary (Footloose, Weber/Ruhr, Iron & Steel, Cotton), Tertiary & Quaternary (Tourism, Outsourcing BPO/KPO, Quinary 'Gold Collar').",
            "8-9. Transport & Trade: Trans-Siberian, Canadian Pacific, Orient Express, Suez vs Panama Canals, Rhine Waterway, Big Inch pipeline; Comparative Advantage, WTO, Bilateral/Multilateral Trade, Port classifications (Entrepot, Outport, Oil/Packet ports).",
          ],
        },
        {
          heading: "Book 2: India: People and Economy (Ch. 10 - 18)",
          lines: [
            "10-11. Indian Population & Settlements: Census 2011 (1210 million, Bihar highest density 1102/sq km, Arunachal 17, Kerala highest literacy/sex ratio), 4 Growth Phases, Adolescent share; Rural (Clustered, Semi-clustered, Hamleted, Dispersed) & Urban (Garrison, Administrative, Industrial, Smart Cities).",
            "12-14. Resources & Agriculture: 9 Land-Use Categories, Kharif/Rabi/Zaid, Rice/Wheat/Cotton/Sugarcane/Tea/Coffee; Water (Lagoons, Rainwater Harvesting, Watershed Neeru-Meeru/Arvary Pani Sansad, Jal Kranti); Minerals (Chota Nagpur/Gondwana Coal, Bombay High, Kudremukh, Solar/Wind/Nuclear).",
            "15-18. Planning, Transport, Trade & Issues: Hill Area & Drought Prone Programmes, Indira Gandhi Canal (Command Area), Bharmaur ITDP (Gaddi); Golden Quadrilateral/N-S/E-W Corridors, Konkan Railway, National Waterways (NW-1 Ganga, NW-2 Brahmaputra); Kandla/JNPT/Marmagao/Cochin/Vishakhapatnam ports; Dharavi slums, Namami Gange, Land Degradation.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 12 Geography — Book 1: Fundamentals of Human Geography Unit Exam",
      description:
        "Comprehensive unit exam covering Human Geography schools, World Population, Population Composition, HDI, Economic Activities, Transport, and International Trade.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Human Geography: Nature and Scope",
        "The World Population: Distribution, Density and Growth",
        "Population Composition",
        "Human Development",
        "Primary Activities",
        "Secondary Activities",
        "Tertiary and Quaternary Activities",
        "Transport and Communication",
        "International Trade",
      ],
    },
    {
      title: "Class 12 Geography — Book 2: India: People and Economy Unit Exam",
      description:
        "Comprehensive unit exam covering Indian Population, Settlements, Land & Water Resources, Minerals & Energy, Planning, Indian Transport/Trade, and Environmental Problems.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "Population: Distribution, Density, Growth and Composition",
        "Human Settlements",
        "Land Resources and Agriculture",
        "Water Resources",
        "Mineral and Energy Resources",
        "Planning and Sustainable Development in Indian Context",
        "Transport and Communication (India)",
        "International Trade (India)",
        "Geographical Perspective on Selected Issues and Problems",
      ],
    },
  ],
  chapters: [
    {
      title: "Human Geography: Nature and Scope",
      description:
        "Book 1 Ch. 1 — Naturalisation of Humans (Environmental Determinism) vs Humanisation of Nature (Possibilism), Griffith Taylor's Neo-Determinism, and Post-1970s Schools (Welfare, Radical, Behavioural).",
      htmlContent: `
        <h2>1. Core Nature of Human Geography</h2>
        <p><strong>Human Geography</strong> studies the dynamic inter-relationship between the <em>physical environment</em> and the <em>socio-cultural environment</em> created by humans through mutual interaction. As <strong>Ellen C. Semple</strong> defined it: <em>"Human geography is the study of the changing relationship between the unresting man and the unstable earth."</em> (<strong>Ratzel</strong>: synthetic study of relationship between human societies and earth's surface; <strong>Vidal de la Blache</strong>: relationship between earth and human beings).</p>

        <h2>2. Three Core Paradigms: Determinism, Possibilism & Neo-Determinism</h2>
        <table>
          <thead><tr><th>Concept</th><th>Proponent(s)</th><th>Core Idea &amp; Example</th></tr></thead>
          <tbody>
            <tr><td><strong>Environmental Determinism</strong> (<em>Naturalisation of Humans</em>)</td><td>Friedrich Ratzel, Ellen C. Semple</td><td>Nature is an active dominant force; primitive technology forces humans to fear, worship, and obey nature (e.g., Benda's forest-dwelling tribe in Abujhmad)</td></tr>
            <tr><td><strong>Possibilism</strong> (<em>Humanisation of Nature</em>)</td><td>Paul Vidal de la Blache, Lucien Febvre</td><td>Nature offers <em>possibilities</em>; humans use technology to modify surroundings (e.g., Kari's heated winter town Trondheim with orchards &amp; glass domes)</td></tr>
            <tr><td><strong>Neo-Determinism</strong> (<em>Stop-and-Go Determinism</em>)</td><td><strong>Griffith Taylor</strong></td><td>Middle path like a <strong>traffic signal</strong>: humans can accelerate, slow, or redirect development, yet MUST obey nature's red lights (no limitless damage without greenhouse/ozone backlash!)</td></tr>
          </tbody>
        </table>

        <h2>3. Temporal Evolution & Three Schools (1970s)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">From Exploration to Post-Modernism</span>
          <ul>
            <li><strong>1950s–60s Quantitative Revolution:</strong> Used computers &amp; statistical models to find spatial laws—criticised as sterile and overly mathematical.</li>
            <li><strong>1970s Three Humanistic Schools:</strong> (1) <strong>Welfare/Humanistic</strong> (housing, health, education); (2) <strong>Radical</strong> (Marxian theory explaining poverty/inequality); (3) <strong>Behavioural</strong> (lived spatial perception across race/religion/ethnicity).</li>
            <li><strong>1990s Post-Modernism:</strong> Emphasises local uniqueness over universal grand theories.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Who introduced the concept of 'Neo-determinism' (also known as 'Stop and Go Determinism'), comparing human interaction with nature to a traffic controller?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Friedrich Ratzel" },
            { id: "b", text: "Griffith Taylor" },
            { id: "c", text: "Ellen C. Semple" },
            { id: "d", text: "Paul Vidal de la Blache" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Australian geographer Griffith Taylor proposed Neo-determinism as a middle path between absolute environmental determinism and unchecked possibilism.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which three schools of thought emerged in the 1970s in response to dissatisfaction with the purely statistical 'Quantitative Revolution' in Human Geography?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Welfare (Humanistic) School" },
            { id: "b", text: "Radical School (employing Marxian theory)" },
            { id: "c", text: "Behavioural School" },
            { id: "d", text: "Imperial Exploration School" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "The 1970s humanistic turn introduced Welfare, Radical, and Behavioural perspectives to study real human well-being and inequality.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: 'Naturalisation of Humans' corresponds to Possibilism, where advanced technology allows societies to conquer harsh climates.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! 'Naturalisation of Humans' corresponds to Environmental Determinism (early humans adapting passively to nature); 'Humanisation of Nature' corresponds to Possibilism.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sub-field of Human Geography interfaces directly with Political Science to study elections and military geography?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Cultural Geography" },
            { id: "b", text: "Political Geography (Electoral & Military Geography)" },
            { id: "c", text: "Medical Geography" },
            { id: "d", text: "Agricultural Geography" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Political Geography bridges Human Geography and Political Science through Electoral Geography and Military Geography.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The World Population: Distribution, Density and Growth",
      description:
        "Book 1 Ch. 2 — Uneven Spatial Distribution (90% on 10% land), Population Density Formula, Geographical/Economic/Social Factors, Natural & Actual Growth, Push/Pull Migration, Demographic Transition & Malthus.",
      htmlContent: `
        <h2>1. Distribution, Density & Influencing Factors</h2>
        <p>George B. Cressey remarked: <em>"Asia has many places where people are few and few places where people are very many."</em> About <strong>90% of world population lives in 10% of land area</strong>, and the 10 most populous nations hold ~60% of humanity. <span class="note-formula">Density of Population = Total Population / Total Area (persons per sq. km)</span>.</p>
        <ul>
          <li><strong>Geographical Factors:</strong> Availability of water (river valleys), Flat landforms (Ganga Plains vs Himalayas), Moderate climate (Mediterranean vs polar/deserts), Fertile loamy soils.</li>
          <li><strong>Economic &amp; Cultural Factors:</strong> Minerals (<strong>Katanga copper belt</strong>, Zambia), Urbanisation (megacities), Industrialisation (<strong>Kobe-Osaka belt</strong>, Japan), Religious/cultural hubs.</li>
        </ul>

        <h2>2. Population Change, Migration & Demographic Transition</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Demographic Formulas</span>
          <ul>
            <li><span class="note-formula">CBR = (Live Births in Year / Mid-Year Population) &times; 1,000</span></li>
            <li><span class="note-formula">CDR = (Deaths in Year / Mid-Year Population) &times; 1,000</span></li>
            <li><span class="note-formula">Natural Growth = Births &minus; Deaths</span> | <span class="note-formula">Actual Growth = (Births &minus; Deaths) + (In-Migration &minus; Out-Migration)</span></li>
          </ul>
        </div>
        <table>
          <thead><tr><th>Stage (Demographic Transition)</th><th>Birth &amp; Death Rates</th><th>Society Type &amp; Example</th></tr></thead>
          <tbody>
            <tr><td><strong>Stage I (High Fluctuating)</strong></td><td>High CBR &amp; High CDR &rarr; slow/fluctuating growth</td><td>Agrarian, low literacy, epidemics (e.g., 200 yrs ago, remote tribes)</td></tr>
            <tr><td><strong>Stage II (Expanding)</strong></td><td>High CBR initially, sharp drop in CDR (sanitation/vaccines) &rarr; <strong>Population Explosion</strong></td><td>Developing nations (Peru, Sri Lanka, Kenya)</td></tr>
            <tr><td><strong>Stage III (Low Fluctuating)</strong></td><td>Low CBR &amp; Low CDR &rarr; stable or declining population</td><td>Urbanised, literate, high-tech societies (Canada, Japan, USA)</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Thomas Malthus (1798) & Migration Factors</span>
          <p><strong>Malthus's Theory:</strong> Population grows faster (geometric) than food supply (arithmetic), warning of famine/disease ("positive checks") unless preventive checks curb growth. <strong>Migration:</strong> Driven by <strong>Push Factors</strong> (unemployment, war, poor living conditions at origin) and <strong>Pull Factors</strong> (better jobs, security, pleasant climate at destination).</p>
        </div>
      `,
      questions: [
        {
          text: "Which demographic formula correctly represents 'Actual Growth of Population'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Births - Deaths" },
            { id: "b", text: "(Births - Deaths) + (In-Migration - Out-Migration)" },
            { id: "c", text: "Population / Area" },
            { id: "d", text: "Births + In-Migration only" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Natural Growth is (Births - Deaths); Actual Growth adds Net Migration (In-Migration minus Out-Migration).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe Stage II of the Demographic Transition Model?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Fertility remains high initially while mortality drops sharply due to improved sanitation and healthcare" },
            { id: "b", text: "The widening gap between high birth rates and falling death rates produces rapid net population growth" },
            { id: "c", text: "Examples include developing nations like Kenya and Sri Lanka during rapid transition" },
            { id: "d", text: "Both birth and death rates fall below replacement level causing shrinking populations" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Shrinking or zero-growth populations with low CBR and low CDR belong to Stage III (e.g., Japan, Europe), not Stage II.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Kobe-Osaka region of Japan is densely populated primarily due to intense industrial concentration creating abundant jobs and transport links.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Kobe-Osaka (Japan) and Katanga (Zambia) illustrate economic/industrial pull factors overriding harsh terrain or small land area.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Unpleasant conditions such as civil conflict, unemployment, and natural disasters that compel people to leave their place of origin are called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pull Factors" },
            { id: "b", text: "Push Factors" },
            { id: "c", text: "Malthusian Checks" },
            { id: "d", text: "Physiological Density" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Push factors drive migrants out of the Place of Origin, whereas Pull factors attract them to the Place of Destination.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Population Composition",
      description:
        "Book 1 Ch. 3 — Sex Ratio Formulas & Imbalances, Age Structure & Dependency Ratio, Three Types of Age-Sex Pyramids (Expanding, Constant, Declining), Rural-Urban Composition, Literacy & Occupational Structure.",
      htmlContent: `
        <h2>1. Sex Composition & Age Structure</h2>
        <p>Population composition examines biological and socio-economic attributes—age, sex, literacy, residence, and occupation:</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Sex Ratio Formulas (India vs World!)</span>
          <ul>
            <li><strong>World / UN Formula:</strong> <span class="note-formula">(Male Population / Female Population) &times; 1,000</span></li>
            <li><strong>Indian Census Formula:</strong> <span class="note-formula">(Female Population / Male Population) &times; 1,000</span> (females per 1,000 males).</li>
            <li><strong>Global Pattern:</strong> Average is ~102 males per 100 females (~990 females/1000 males). Highest female ratio: <strong>Latvia</strong> (85 males/100 females); lowest: <strong>Qatar</strong> (311 males/100 females due to male migrant labour).</li>
            <li><strong>Working-Age Cohort:</strong> <strong>15–59 years</strong>; &gt;60 years = <strong>Ageing Population</strong> (high healthcare &amp; pension demand).</li>
          </ul>
        </div>

        <h2>2. Three Classic Age-Sex Pyramids</h2>
        <table>
          <thead><tr><th>Pyramid Shape</th><th>Birth &amp; Death Profile</th><th>Example Countries</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Expanding Population</strong> (Triangular, wide base)</td><td>High birth rate + high youth dependency</td><td>Nigeria, Bangladesh, Mexico</td></tr>
            <tr><td><strong>2. Constant Population</strong> (Bell-shaped, tapered top)</td><td>Nearly equal birth &amp; death rates</td><td>Australia</td></tr>
            <tr><td><strong>3. Declining Population</strong> (Narrow base, bulging middle/top)</td><td>Low birth &amp; death rates &rarr; ageing workforce</td><td>Japan, Germany</td></tr>
          </tbody>
        </table>

        <h2>3. Rural-Urban, Literacy & Occupational Structure</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Key Global Contrasts (Exam Favourite!)</span>
          <ul>
            <li><strong>Rural-Urban Sex Ratio Contrast:</strong> In <em>Western Europe/North America</em>, urban areas have MORE females (service jobs) while rural areas have more males (mechanised farming). In <em>Asia/India</em>, cities are male-dominated (male labour migration, housing scarcity) while women handle intensive rural agriculture!</li>
            <li><strong>Literacy (India):</strong> % of population aged <strong>7+ years</strong> able to read, write, and perform simple arithmetic with understanding.</li>
            <li><strong>Occupations:</strong> Developing nations have high Primary share; developed nations concentrate in Secondary, Tertiary &amp; Quaternary sectors.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which type of Age-Sex Pyramid exhibits a narrow base and a tapered top, reflecting low birth rates, low death rates, and an ageing population (e.g., Japan)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Triangular Expanding Pyramid" },
            { id: "b", text: "Bell-shaped Constant Pyramid" },
            { id: "c", text: "Declining Population Pyramid" },
            { id: "d", text: "Inverted Dependency Pyramid" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Japan's pyramid has a narrow base (low fertility) and wide upper bars (long life expectancy), characteristic of Declining Populations.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately contrast Rural-Urban Sex Ratios across the world?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "In Western European and North American cities, females outnumber males due to urban service employment" },
            { id: "b", text: "In Asian countries like India, urban centres are often male-dominated because men migrate alone for jobs leaving families in villages" },
            { id: "c", text: "Mechanised farming in Western countries remains largely male-dominated in rural areas" },
            { id: "d", text: "Qatar has the world's highest proportion of females per 1,000 males" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Latvia has the highest female-to-male ratio, whereas Qatar has the lowest female ratio due to male construction/oil migrant workers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In India, the Sex Ratio is calculated as the number of females per 1,000 males.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. India uses (Females / Males) × 1,000, whereas the UN standard is (Males / Females) × 100 or × 1,000.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "According to the Indian Census definition, Literacy Rate measures the percentage of people who can read and write with understanding aged:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Above 5 years" },
            { id: "b", text: "Above 7 years (7 years and above)" },
            { id: "c", text: "Above 15 years" },
            { id: "d", text: "Between 18 and 60 years" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Since the 1991 Census, India measures literacy for the population aged 7 years and above.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Human Development",
      description:
        "Book 1 Ch. 4 — Growth vs Development, Dr. Mahbub-ul-Haq & Amartya Sen, Four Pillars of Human Development, Four Approaches, Measuring HDI (Health/Education/Income) & Bhutan's GNH.",
      htmlContent: `
        <h2>1. Growth vs Development & Concept Pioneers</h2>
        <p><strong>Growth</strong> is quantitative and value-neutral (positive or negative change in city size or GDP), whereas <strong>Development</strong> is strictly <em>qualitative and value-positive</em>—meaningful improvement in human quality of life. Pioneered in 1990 by Pakistani economist <strong>Dr. Mahbub-ul-Haq</strong> (who launched UNDP's first Human Development Report) and Nobel Laureate <strong>Prof. Amartya Sen</strong> (who defined development as <strong>"increasing human freedoms"</strong> and building capabilities).</p>

        <h2>2. Four Pillars & Four Approaches</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Pillars of Human Development</span>
          <ul>
            <li><strong>1. Equity:</strong> Equal access to opportunities regardless of gender, race, income, or caste.</li>
            <li><strong>2. Sustainability:</strong> Continuity in availability of environmental, financial, and human resources for future generations.</li>
            <li><strong>3. Productivity:</strong> Enhancing human labour efficiency through health and education.</li>
            <li><strong>4. Empowerment:</strong> Power to make choices through good governance and people-oriented policies.</li>
          </ul>
        </div>

        <table>
          <thead><tr><th>Approach</th><th>Core Focus</th></tr></thead>
          <tbody>
            <tr><td><strong>Income Approach</strong></td><td>Oldest; links development directly to income level</td></tr>
            <tr><td><strong>Welfare Approach</strong></td><td>People are passive recipients; govt maximises spending on health, education &amp; amenities</td></tr>
            <tr><td><strong>Basic Needs Approach</strong></td><td>Proposed by <strong>ILO</strong>; guarantees 6 essentials: Health, Education, Food, Water Supply, Sanitation, Housing</td></tr>
            <tr><td><strong>Capability Approach</strong></td><td><strong>Amartya Sen</strong>; building human capabilities in health, education &amp; resource access</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">HDI Indicators & Bhutan's Gross National Happiness (GNH)</span>
          <p><strong>UNDP HDI (0 to 1):</strong> Equal <strong>1/3rd weight</strong> each to (1) <strong>Health</strong> (Life Expectancy at Birth), (2) <strong>Education</strong> (Adult Literacy + Gross Enrolment), and (3) <strong>Access to Resources</strong> (Purchasing Power in PPP US$). <em>Human Poverty Index (HPI)</em> measures shortfalls. <strong>Bhutan</strong> uniquely uses <strong>GNH</strong>—refusing material progress that harms spiritual/ecological culture. Note: Size/wealth of country does NOT guarantee top HDI (Sri Lanka &amp; Trinidad outrank richer peers; Kerala outranks richer Indian states!).</p>
        </div>
      `,
      questions: [
        {
          text: "Which economist introduced the Human Development Index (HDI) in 1990 for the UNDP, alongside Nobel Laureate Amartya Sen's capability framework?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dr. Mahbub-ul-Haq" },
            { id: "b", text: "Thomas Malthus" },
            { id: "c", text: "Griffith Taylor" },
            { id: "d", text: "J.M. Keynes" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Pakistani economist Dr. Mahbub-ul-Haq created the HDI and led the first UNDP Human Development Report in 1990.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which four concepts constitute the 'Four Pillars of Human Development'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Equity" },
            { id: "b", text: "Sustainability" },
            { id: "c", text: "Productivity and Empowerment" },
            { id: "d", text: "Military Deterrence" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Equity, Sustainability, Productivity, and Empowerment are the four pillars sustaining human development.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Quantitative Growth is always value-positive and automatically guarantees qualitative Human Development.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! Growth is quantitative and value-neutral (can be positive or negative) and may occur without improving citizens' health, equity, or freedoms.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which country is the ONLY nation in the world to officially proclaim Gross National Happiness (GNH) as the prime measure of its progress?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Norway" },
            { id: "b", text: "Bhutan" },
            { id: "c", text: "Switzerland" },
            { id: "d", text: "Sri Lanka" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Bhutan prioritises spiritual, cultural, and environmental well-being alongside material welfare through GNH.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Primary Activities",
      description:
        "Book 1 Ch. 5 — Red-Collar Workers: Hunting/Gathering, Nomadic Herding vs Commercial Livestock Rearing, Subsistence (Shifting & Intensive), Plantation, Extensive Commercial Grain, Dairy, Mediterranean, Market Gardening, Cooperative/Collective Farming & Mining.",
      htmlContent: `
        <h2>1. Primary Activities & Pastoral Systems</h2>
        <p><strong>Primary activities</strong> directly utilise Earth's land, water, vegetation, and minerals (workers = <strong>"Red-collar"</strong>). Compare two pastoral modes:</p>
        <table>
          <thead><tr><th>Pastoral Type</th><th>Regions &amp; Animals</th><th>Key Characteristics</th></tr></thead>
          <tbody>
            <tr><td><strong>Nomadic Herding</strong> (Subsistence)</td><td>Sahara/Arabia (camels), Central Asia (horses/sheep), Tundra (reindeer), Himalayas (<strong>Gujjars, Bakarwals, Gaddis, Bhotiyas</strong> practicing <strong>Transhumance</strong>!)</td><td>Seasonal movement for pastures &amp; water; shrinking due to political borders &amp; new settlements</td></tr>
            <tr><td><strong>Commercial Livestock Rearing</strong></td><td>New Zealand, Australia, Argentina, Uruguay, USA (Prairies)</td><td>Permanent fenced <strong>ranches</strong>, single specialised animal, scientific breeding, frozen meat/wool export</td></tr>
          </tbody>
        </table>

        <h2>2. Agricultural Systems of the World</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Major Crop Systems & Regional Names</span>
          <ul>
            <li><strong>Primitive Subsistence (Slash &amp; Burn / Shifting):</strong> <em>Jhuming</em> (NE India), <em>Milpa</em> (Central America/Mexico), <em>Ladang</em> (Indonesia/Malaysia).</li>
            <li><strong>Intensive Subsistence:</strong> Monsoon Asia—(a) <strong>Wet Paddy</strong> (tiny plots, high manual labour, high yield/acre, low yield/person); (b) <strong>Other crops</strong> (wheat/soybean/sorghum in N. China, N. India).</li>
            <li><strong>Plantation Agriculture:</strong> Introduced by Europeans in tropics (large estates, single cash crop, cheap local labour, heavy capital): French cocoa/coffee (W. Africa), British tea (India/Sri Lanka) &amp; rubber (Malaysia), Dutch sugarcane (Indonesia), Brazil's coffee <strong>Fazendas</strong>!</li>
            <li><strong>Extensive Commercial Grain:</strong> Mid-latitude steppes/prairies/pampas/downs/velds/Canterbury Plains; huge mechanised wheat farms; <em>low yield per acre, VERY HIGH yield per person</em>!</li>
            <li><strong>Mediterranean Agriculture:</strong> Viticulture (grapes &rarr; wine/raisins), olives, figs, citrus; supplies Europe/US winter market.</li>
            <li><strong>Market Gardening &amp; Horticulture (Truck Farming):</strong> High-value vegetables, fruits, flowers near cities; <em>Factory Farming</em> (poultry/cattle stalls).</li>
            <li><strong>Co-operative vs Collective Farming:</strong> <em>Co-op</em> (farmers pool inputs/marketing voluntarily, keeping land ownership—huge success in <strong>Denmark</strong>); <em>Collective (Kolkhoz)</em> (USSR model—forced pooling of land &amp; labour!).</li>
          </ul>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Mining Methods</span>
          <p><strong>Surface (Open-cast) Mining</strong> is cheapest and safest for shallow ores; <strong>Underground (Shaft) Mining</strong> uses vertical lifts/galleries for deep seams—far riskier due to toxic gases, floods, and cave-ins.</p>
        </div>
      `,
      questions: [
        {
          text: "Which feature sharply distinguishes Extensive Commercial Grain Cultivation (e.g., Canadian Prairies, Eurasian Steppes) from Intensive Subsistence Paddy Farming?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Extensive farming has huge mechanised farms yielding low output per acre but very high output per person" },
            { id: "b", text: "Extensive farming uses tiny fragmented plots and high manual labour" },
            { id: "c", text: "Extensive farming occurs exclusively in tropical rainforests" },
            { id: "d", text: "Intensive paddy farming has the lowest yield per acre globally" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Because sparse populations cultivate huge tracts using combine harvesters, yield per acre is modest while yield per worker is extraordinarily high.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which pairs correctly match regional names for Shifting Cultivation (Slash-and-Burn) or Plantation Estates?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Jhuming -> North-Eastern India" },
            { id: "b", text: "Milpa -> Central America and Mexico" },
            { id: "c", text: "Ladang -> Indonesia and Malaysia" },
            { id: "d", text: "Fazendas -> Wheat ranches in Antarctica" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Fazendas are large commercial COFFEE plantations in Brazil (not wheat ranches in Antarctica).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In 'Co-operative Farming' (highly successful in Denmark), farmers must surrender private ownership of their land to the state, exactly like the Soviet 'Kolkhoz' model.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation: "False! In Co-operative Farming, farmers voluntarily pool buying, processing, and selling while keeping private land intact; Collective Farming (Kolkhoz) pooled all resources under state control.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Seasonal vertical migration of mountain pastoral communities like the Gujjars, Bakarwals, and Gaddis between summer alpine pastures and winter valleys is called:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Truck Farming" },
            { id: "b", text: "Transhumance" },
            { id: "c", text: "Viticulture" },
            { id: "d", text: "Factory Farming" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Transhumance is seasonal livestock migration from valleys to high mountain pastures in summer and back down in winter.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Secondary Activities",
      description:
        "Book 1 Ch. 6 — Manufacturing & Value Addition, Factors of Industrial Location, Footloose Industries, Classification (Size, Inputs, Output, Ownership), High-Tech Technopolies (Silicon Valley), Iron & Steel ('Basic Industry'), and Cotton Textiles.",
      htmlContent: `
        <h2>1. Manufacturing, Location Factors & Footloose Industries</h2>
        <p><strong>Secondary activities</strong> add value to natural resources by transforming raw materials into finished goods. Modern manufacturing emphasises <strong>mechanisation</strong>, <strong>technological innovation</strong>, <strong>organisational division of labour</strong>, and <strong>geographic concentration</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Locational Drivers & Footloose Industries</span>
          <ul>
            <li><strong>Key Factors:</strong> Access to Market, Raw Materials (weight-losing industries like sugar/steel locate near raw materials!), Labour, Power, Transport &amp; Communication, Govt Policy, and <strong>Agglomeration Economies</strong> (savings from clustering near linked firms).</li>
            <li><strong>Footloose Industries:</strong> Independent of specific weight-losing raw materials; rely on component parts, clean non-polluting environment, and <strong>road accessibility</strong> (e.g., watches, electronics, software hardware assembly).</li>
          </ul>
        </div>

        <h2>2. Industrial Classifications & Global Hubs</h2>
        <table>
          <thead><tr><th>Classification Criterion</th><th>Categories &amp; Examples</th></tr></thead>
          <tbody>
            <tr><td><strong>By Size</strong></td><td><em>Household/Cottage</em> (bamboo baskets, pottery—family labour, local market) &rarr; <em>Small-Scale</em> (power machines, semi-skilled local labour) &rarr; <em>Large-Scale</em> (mass production, global markets, assembly line)</td></tr>
            <tr><td><strong>By Output &amp; Ownership</strong></td><td><em>Basic/Key Industries</em> (Iron &amp; Steel supplies machines to others) vs <em>Consumer Goods</em> (biscuits, TVs); <em>Public</em> vs <em>Private</em> vs <em>Joint Sector</em></td></tr>
            <tr><td><strong>High-Tech &amp; Technopolies</strong></td><td>White-collar R&amp;D professionals outnumber blue-collar assembly workers; neat landscaped business parks like <strong>Silicon Valley (San Francisco)</strong> and <strong>Silicon Forest (Seattle)</strong></td></tr>
            <tr><td><strong>Ruhr Coal Field (Germany)</strong></td><td>Classic coal-iron hub ("80% of Germany's steel")—now transitioned to "New Ruhr" (Opel cars, chemicals, universities)</td></tr>
            <tr><td><strong>Iron &amp; Steel &amp; Cotton Textiles</strong></td><td>Integrated steel hubs: Great Lakes (Pittsburgh/Chicago), Ruhr, Jamshedpur/Bokaro/Rourkela; Cotton textiles (Handloom &rarr; Powerloom &rarr; Mills) shifting to developing nations with cheaper labour</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which statement best defines a 'Footloose Industry'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "An industry tied strictly to coalfields due to heavy weight-losing raw materials" },
            { id: "b", text: "An industry not dependent on any specific raw material, relying on small component parts, clean sites, and good road access (e.g., electronics)" },
            { id: "c", text: "An exclusively state-owned steel furnace" },
            { id: "d", text: "Cottage basket-weaving using forest bamboo" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Footloose industries produce light, high-value goods in small quantities, causing minimal pollution and enjoying wide locational freedom.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which characteristics define modern High-Technology Industries ('Technopolies')?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Intensive Research & Development (R&D) producing robotics, CAD/CAM, and pharmaceuticals" },
            { id: "b", text: "Professional white-collar specialists vastly outnumber traditional blue-collar factory workers" },
            { id: "c", text: "Neatly spaced, modern office-lab parks rather than smoky brick factories (e.g., Silicon Valley)" },
            { id: "d", text: "Dependence on proximity to heavy iron-ore mines and blast furnaces" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "High-tech parks prioritise university talent, clean planned campuses, and high-speed data/transport links rather than coal or iron mines.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Iron and Steel Industry is termed a 'Basic Industry' because its output provides raw materials and machinery for almost all other manufacturing industries.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Steel serves as the backbone for machine tools, ships, automobiles, railways, and construction.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why do weight-losing agro-based industries like Sugar Mills and Pulp/Paper factories locate close to their raw material farms or forests?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because raw sugarcane loses sucrose and weight rapidly after harvest, making long-distance transport of raw cane uneconomical" },
            { id: "b", text: "Because cities ban sugar consumption" },
            { id: "c", text: "Because sugar weighs more than sugarcane" },
            { id: "d", text: "To avoid road connectivity" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In weight-losing industries, processing raw materials near the source slashes transport costs.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Tertiary and Quaternary Activities",
      description:
        "Book 1 Ch. 7 — Service Sector: Retail/Wholesale (Chain vs Departmental Stores), Transport/Isochrone Lines, Tourism & Medical Tourism, Quaternary (Knowledge) vs Quinary ('Gold Collar') Activities, Outsourcing (BPO/KPO), and Digital Divide.",
      htmlContent: `
        <h2>1. Tertiary Services: Trade, Transport & Tourism</h2>
        <p><strong>Tertiary activities</strong> provide commercial exchange and professional services rather than tangible manufacturing goods. Key nodes include <strong>Periodic/Rural Mandis</strong>, <strong>Urban Departmental Stores</strong> vs <strong>Chain Stores</strong>, and <strong>Isochrone Lines</strong> (lines joining places equal in travel time!).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Tourism & Medical Tourism</span>
          <ul>
            <li><strong>World's Largest Tertiary Activity:</strong> Tourism thrives in <strong>Mediterranean Coast</strong>, India's Himalayan/Goan/heritage hubs, driven by higher disposable income, paid holidays, and transport.</li>
            <li><strong>Medical Tourism:</strong> When international patients combine medical treatment with leisure tourism—<strong>India</strong> leads globally (alongside Thailand, Singapore, Malaysia) due to world-class cardiac/orthopaedic hospitals at a fraction of US/European costs!</li>
          </ul>
        </div>

        <h2>2. Quaternary, Quinary ('Gold Collar') & Outsourcing</h2>
        <table>
          <thead><tr><th>Tier</th><th>Core Nature</th><th>Examples</th></tr></thead>
          <tbody>
            <tr><td><strong>Quaternary Activities</strong></td><td>Collection, production &amp; dissemination of <strong>Information / R&amp;D</strong></td><td>Software developers, tax consultants, university researchers, mutual-fund managers</td></tr>
            <tr><td><strong>Quinary Activities ("Gold Collar")</strong></td><td>Highest-level <strong>decision-makers &amp; policy creators</strong></td><td>CEOs, senior govt bureaucrats, research scientists, financial/legal advisors</td></tr>
            <tr><td><strong>Outsourcing (Offshoring)</strong></td><td>Assigning work to external agencies to cut costs &amp; raise quality</td><td><strong>BPO</strong> (call centres, customer support) vs <strong>KPO</strong> (high-skill R&amp;D, e-learning, IP/legal analytics—requires specialised talent!)</td></tr>
          </tbody>
        </table>
        <div class="note-box note-box-amber">
          <span class="note-box-title">The Digital Divide</span>
          <p>Uneven global and domestic access to ICT (internet, broadband, computers) creates a <strong>Digital Divide</strong> between developed and developing countries—and between metro hubs and remote villages inside India.</p>
        </div>
      `,
      questions: [
        {
          text: "Which high-level decision-making professionals—such as corporate CEOs, top government policymakers, and senior research scientists—are referred to as 'Gold Collar' workers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Primary workers" },
            { id: "b", text: "Quinary sector professionals" },
            { id: "c", text: "Blue-collar assembly workers" },
            { id: "d", text: "Wholesale traders" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Quinary activities represent the highest tier of executive and knowledge-creation decision makers ('Gold Collar' professions).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately distinguish Knowledge Process Outsourcing (KPO) from Business Process Outsourcing (BPO)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "KPO is information-driven and requires highly skilled domain specialists (e.g., R&D, legal research, biotech, IP analytics)" },
            { id: "b", text: "BPO typically handles standardised operational processes like customer support and back-office billing" },
            { id: "c", text: "KPO creates higher value-addition and business opportunity than routine BPO" },
            { id: "d", text: "KPO requires zero formal education or technical expertise" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "KPO relies on advanced intellectual and analytical talent, delivering higher value than standard voice/data BPO.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: 'Isochrone lines' drawn on a transport map connect places that are equal in terms of the time taken to reach them.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. 'Iso' means equal and 'chrone' means time—isochrone contours measure travel-time distance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What does 'Medical Tourism' refer to?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "When medical treatment is combined with international tourism activity, as in India, Thailand, and Singapore" },
            { id: "b", text: "Selling hospital beds inside railway stations" },
            { id: "c", text: "Prohibiting foreign patients from entering domestic hospitals" },
            { id: "d", text: "Transporting medicines by pipeline" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Patients travel abroad for high-quality affordable surgeries/treatments combined with recuperative tourism.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Transport and Communication",
      description:
        "Book 1 Ch. 8 — Four Modes & Network Metrics, Trans-Continental Railways (Trans-Siberian, Canadian Pacific, Australian), Suez vs Panama Canals, Rhine Waterway, Pipelines (Big Inch), and Satellite/Internet Networks.",
      htmlContent: `
        <h2>1. Trans-Continental Railways & Highway Networks</h2>
        <p>Transport networks combine <strong>Nodes</strong> (junctions) and <strong>Links</strong> (roads/rails). Major trans-continental railways bind continents economically and politically:</p>
        <table>
          <thead><tr><th>Route / Waterway</th><th>Endpoints &amp; Key Stops</th><th>Strategic / Economic Importance</th></tr></thead>
          <tbody>
            <tr><td><strong>Trans-Siberian Railway</strong></td><td><strong>St. Petersburg to Vladivostok</strong> (9,332 km—world's longest double-tracked electrified route!)</td><td>Connects European Russia across Ural Mts, Novosibirsk, Lake Baikal to Pacific coast</td></tr>
            <tr><td><strong>Trans-Canadian Railway</strong></td><td><strong>Halifax to Vancouver</strong> (7,050 km; via Montreal, Ottawa, Winnipeg, Calgary)</td><td>"Economic artery of Canada": links Quebec-Montreal industrial belt, Prairie wheat, &amp; coniferous timber</td></tr>
            <tr><td><strong>Australian Trans-Continental</strong></td><td><strong>Perth to Sydney</strong> (via Kalgoorlie, Broken Hill, Port Augusta)</td><td>Runs west–east across southern Australia</td></tr>
            <tr><td><strong>Orient Express</strong></td><td><strong>Paris to Istanbul</strong> (via Strasbourg, Munich, Vienna, Budapest, Belgrade)</td><td>Slashed London–Istanbul journey from 10 days to 96 hours</td></tr>
            <tr><td><strong>Rhine Waterway</strong></td><td><strong>Basel (Switzerland) to Rotterdam (North Sea)</strong> (700 km navigable)</td><td>World's busiest inland waterway serving Ruhr industrial heartland (20,000+ ocean ships/yr)</td></tr>
          </tbody>
        </table>

        <h2>2. Suez vs Panama Canals & Pipelines</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Greatest Maritime Shortcuts</span>
          <ul>
            <li><strong>Suez Canal (1869, Egypt):</strong> Sea-level lock-free canal (~160 km) linking <strong>Port Said (Mediterranean)</strong> to <strong>Port Suez (Red Sea)</strong>—bypassing Africa's Cape of Good Hope!</li>
            <li><strong>Panama Canal (1914):</strong> 72 km canal with <strong>six lock systems</strong> (raising ships 26 m over Gatun Lake) linking <strong>Colon (Atlantic)</strong> to <strong>Panama City (Pacific)</strong>—saving ~13,000 km between New York and San Francisco!</li>
            <li><strong>Pipelines:</strong> Uninterrupted, weather-proof transport of petroleum, natural gas, &amp; liquid coal slurry (famous US <strong>Big Inch</strong> pipeline from Gulf of Mexico to NE States).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which railway line is the world's longest double-tracked and electrified trans-continental route, connecting St. Petersburg to Vladivostok?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Trans-Canadian Railway" },
            { id: "b", text: "Trans-Siberian Railway" },
            { id: "c", text: "Orient Express" },
            { id: "d", text: "Union and Pacific Railway" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Spanning 9,332 km across Eurasia, the Trans-Siberian Railway links European Russia to the Pacific port of Vladivostok.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately compare the Suez Canal and the Panama Canal?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The Suez Canal (1869) is a sea-level canal without locks connecting the Mediterranean and Red Seas" },
            { id: "b", text: "The Panama Canal connects the Atlantic and Pacific Oceans using a six-lock system" },
            { id: "c", text: "The Panama Canal drastically shortens the sea voyage between New York and San Francisco by ~13,000 km" },
            { id: "d", text: "The Suez Canal connects Lake Superior directly to the Pacific Ocean" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Lake Superior belongs to the Great Lakes–St. Lawrence Seaway in North America; Suez links Port Said to Port Suez.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Rhine Waterway flowing from Basel (Switzerland) to Rotterdam (Netherlands) is the world's most heavily used inland waterway.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Flowing through Germany's Ruhr coalfield and industrial belt, the Rhine carries vast coal, iron, and manufactured cargo.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What was the historic 'Big Inch' pipeline in the United States built to transport?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Petroleum from Gulf of Mexico oil wells to the North-Eastern states" },
            { id: "b", text: "Fresh milk across Denmark" },
            { id: "c", text: "Wheat from Canadian Prairies" },
            { id: "d", text: "Drinking water across the Sahara" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Big Inch became the prototype for long-distance continental oil and gas pipeline transport.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "International Trade",
      description:
        "Book 1 Ch. 9 — Barter to Silk Route & Slave Trade, Basis of International Trade, Balance of Trade, Bilateral vs Multilateral, WTO & Dumping, Regional Trade Blocs, and Port Classifications.",
      htmlContent: `
        <h2>1. Evolution, Basis & Types of International Trade</h2>
        <p>From the ancient <strong>Silk Route</strong> (Rome to China, 6,000 km) and <em>Jon Beel Mela</em> (Assam—still practices traditional barter!) to the tragic 15th–19th century Atlantic Slave Trade, modern trade rests on five foundations: <strong>(1) Difference in National Resources</strong> (geology, climate, minerals), <strong>(2) Population Factors</strong> (cultural crafts like Chinese porcelain/Iranian carpets + domestic consumption size), <strong>(3) Stage of Economic Development</strong>, <strong>(4) Foreign Investment</strong>, and <strong>(5) Transport</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Trade Concepts, Dumping & WTO</span>
          <ul>
            <li><strong>Balance of Trade (BoT):</strong> Difference between Exports and Imports of goods. <em>Favourable</em> if Exports &gt; Imports; <em>Unfavourable/Negative</em> if Imports &gt; Exports.</li>
            <li><strong>Bilateral vs Multilateral:</strong> Two countries (specific commodities) vs many trading partners (including <strong>MFN — Most Favoured Nation</strong> status).</li>
            <li><strong>Dumping:</strong> Selling a commodity in two countries at different prices unrelated to cost—often below cost abroad to crush domestic rivals!</li>
            <li><strong>WTO (est. 1 Jan 1995, HQ Geneva):</strong> Transformed GATT (1948) into a permanent rule-setting &amp; dispute-resolution body; criticised by developing nations for protecting Western agricultural subsidies while pushing open industrial markets.</li>
          </ul>
        </div>

        <h2>2. Gateways of International Trade: Types of Ports</h2>
        <table>
          <thead><tr><th>Port Type</th><th>Function &amp; Classic NCERT Examples</th></tr></thead>
          <tbody>
            <tr><td><strong>By Cargo</strong></td><td><em>Industrial Ports</em> (bulk grain/ore/chemicals); <em>Commercial Ports</em> (packaged/manufactured goods); <em>Comprehensive Ports</em> (most great world ports!)</td></tr>
            <tr><td><strong>Outports</strong></td><td>Deep-water ports built away from parent ports to serve giant ships: <strong>Piraeus</strong> for Athens</td></tr>
            <tr><td><strong>Entrepot Ports</strong></td><td>Collection centres where goods are imported from different countries and re-exported: <strong>Singapore</strong> (Asia), <strong>Rotterdam</strong> (Europe), <strong>Copenhagen</strong> (Baltic)</td></tr>
            <tr><td><strong>Packet Stations / Ferry Ports</strong></td><td>Short-distance passenger/mail crossings: <strong>Dover–Calais</strong> across English Channel</td></tr>
            <tr><td><strong>Naval &amp; Oil Ports</strong></td><td><em>Naval</em> (strategic warships: <strong>Kochi, Karwar</strong>); <em>Oil/Tanker</em> (<strong>Maracaibo</strong> Venezuela, <strong>Abadan</strong> Gulf, <strong>Es-Skhira</strong> Tunisia)</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which category of ports functions primarily as international collection and re-export hubs—such as Singapore in Asia and Rotterdam in Europe?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Packet Stations" },
            { id: "b", text: "Entrepot Ports" },
            { id: "c", text: "Naval Ports" },
            { id: "d", text: "Outports" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Entrepot ports receive imports from multiple countries specifically for sorting, storage, and re-export across a region.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pairs correctly match specialised ports with their NCERT classifications?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Kochi and Karwar -> Naval Ports" },
            { id: "b", text: "Dover and Calais -> Packet Stations (Ferry Ports)" },
            { id: "c", text: "Piraeus (for Athens) -> Outport" },
            { id: "d", text: "Abadan and Maracaibo -> Passenger Cruise-only Ports" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Abadan (Persian Gulf) and Maracaibo (Venezuela) are classic Oil Ports handling crude tankers and refineries.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: 'Dumping' refers to selling a product in a foreign market at a price much lower than in the home market (or below cost) for reasons unrelated to production cost.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. WTO allows countries to impose anti-dumping duties against predatory foreign pricing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which international body, headquartered in Geneva, replaced GATT on 1 January 1995 to regulate global trade in goods, services, and intellectual property?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "IMF" },
            { id: "b", text: "World Trade Organization (WTO)" },
            { id: "c", text: "OPEC" },
            { id: "d", text: "ASEAN" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The WTO succeeded the 1948 GATT regime in 1995 as a permanent global trade organisation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Population: Distribution, Density, Growth and Composition",
      description:
        "Book 2 Ch. 1 — India Census 2011 (1,210M), Spatial Distribution & Density (Bihar 1,102 vs Arunachal 17), Physiological/Agricultural Density, Four Growth Phases (1901–present), Adolescent Population, Linguistic & Occupational Composition.",
      htmlContent: `
        <h2>1. Spatial Distribution & Density (Census 2011)</h2>
        <p>With <strong>1,210 million (121 crore)</strong> people in 2011, India exhibits sharp regional concentration: <strong>Uttar Pradesh, Maharashtra, Bihar, West Bengal, Andhra Pradesh</strong> (with Telangana), Tamil Nadu, MP, Rajasthan, Karnataka, and Gujarat hold ~76% of total population. India's overall density (2011): <strong>382 persons/sq km</strong> (highest state: <strong>Bihar 1,102</strong>, West Bengal 1,028; lowest: <strong>Arunachal Pradesh 17</strong>; highest UT: Delhi 11,320).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Physiological vs Agricultural Density (Exam Formulas!)</span>
          <ul>
            <li><span class="note-formula">Physiological Density = Total Population / Net Cultivated Area</span></li>
            <li><span class="note-formula">Agricultural Density = Total Agricultural Population / Net Cultivable Area</span> (includes cultivators + agricultural labourers + family members!).</li>
          </ul>
        </div>

        <h2>2. Four Distinct Phases of Population Growth (1901–Present)</h2>
        <table>
          <thead><tr><th>Phase</th><th>Period</th><th>Trend &amp; Causes</th></tr></thead>
          <tbody>
            <tr><td><strong>Phase I (Stagnant)</strong></td><td>1901–1921</td><td>Negative growth in 1911–21 due to high birth AND high death rates (epidemics, famine, poor medical care)</td></tr>
            <tr><td><strong>Phase II (Steady Growth)</strong></td><td>1921–1951</td><td>Mortality fell via sanitation/transport while CBR stayed high (<strong>1921 = Demographic Divide</strong>)</td></tr>
            <tr><td><strong>Phase III (Population Explosion)</strong></td><td>1951–1981</td><td>Rapid mortality fall + high fertility (2.2% annual growth) + Tibetan/Bangladeshi/Pakistani immigration</td></tr>
            <tr><td><strong>Phase IV (Slowing Down)</strong></td><td>1981–Present</td><td>Growth rate gradually declining due to delayed female marriage, literacy &amp; family planning</td></tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Population Composition Highlights (2011)</span>
          <p><strong>Rural-Urban:</strong> 68.8% rural vs 31.2% urban (Goa 62.2% urban; Himachal 10% urban). <strong>Adolescents (10–19 yrs):</strong> ~20.9% (targeted by <em>National Youth Policy 2014</em> &amp; <em>Beti Bachao–Beti Padhao</em>). <strong>Linguistic Families (Grierson):</strong> Indo-European/Aryan (~73%), Dravidian (~20%), Austric (~1.38%), Sino-Tibetan (~0.85%). <strong>Workers (2011):</strong> 39.8% total workers (Main + Marginal); <strong>54.6%</strong> engaged in agriculture (Cultivators + Ag. Labourers), ~3.8% Household Industries, ~41.6% Other Workers.</p>
        </div>
      `,
      questions: [
        {
          text: "According to the 2011 Census of India, which two states recorded the HIGHEST and LOWEST population densities respectively?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Highest: Uttar Pradesh; Lowest: Sikkim" },
            { id: "b", text: "Highest: Bihar (1,102/sq km); Lowest: Arunachal Pradesh (17/sq km)" },
            { id: "c", text: "Highest: Kerala; Lowest: Rajasthan" },
            { id: "d", text: "Highest: West Bengal; Lowest: Goa" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Among Indian states in Census 2011, Bihar had the highest density (1,102 persons/sq km) and Arunachal Pradesh the lowest (17 persons/sq km), against the national average of 382.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which periods accurately match India's four demographic growth phases from 1901 onwards?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Phase I (1901–1921): Stagnant/stationary growth, even recording negative growth in 1911–21" },
            { id: "b", text: "Phase II (1921–1951): Steady growth as sanitation and transport lowered death rates" },
            { id: "c", text: "Phase III (1951–1981): Population explosion driven by sharp mortality decline alongside high fertility" },
            { id: "d", text: "Phase IV (1981–present): Sudden return to negative population growth nationwide" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Phase IV (post-1981) shows a gradual DOWNWARD trend in growth rate, NOT negative population growth.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Agricultural Density is calculated by dividing Total Agricultural Population (cultivators, agricultural labourers, and their family members) by Net Cultivable Area.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Physiological Density uses Total Population / Net Cultivated Area, whereas Agricultural Density uses Total Agricultural Population / Net Cultivable Area.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which linguistic family accounts for the largest share (~73%) of speakers in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dravidian" },
            { id: "b", text: "Indo-European (Aryan)" },
            { id: "c", text: "Austric (Nishada)" },
            { id: "d", text: "Sino-Tibetan (Kirata)" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Indo-European languages dominate ~73%, followed by Dravidian (~20%), Austric (~1.38%), and Sino-Tibetan (~0.85%).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Human Settlements",
      description:
        "Book 2 Ch. 2 — Four Rural Settlement Types (Clustered, Semi-clustered, Hamleted, Dispersed), Evolution of Indian Towns (Ancient, Medieval, Modern), Urbanisation & Smart Cities Mission, and Functional Classification of Towns.",
      htmlContent: `
        <h2>1. Four Types of Rural Settlements in India</h2>
        <p>Rural settlement patterns reflect physical terrain, water availability, security, and social structure:</p>
        <table>
          <thead><tr><th>Rural Type</th><th>Characteristics &amp; Regions</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Clustered / Compact</strong></td><td>Closely built houses distinct from surrounding farms (often geometric/linear); found in fertile alluvial plains &amp; NE India, plus security-driven Bundelkhand &amp; Rajasthan water-points</td></tr>
            <tr><td><strong>2. Semi-Clustered / Fragmented</strong></td><td>Main landowning community occupies central core while marginalised/artisan groups live on outer flanks (Gujarat plains, Rajasthan)</td></tr>
            <tr><td><strong>3. Hamleted</strong></td><td>Fragmented into physically separated units bearing a common name—locally called <strong>panna, para, palli, nagla, dhani</strong> (middle/lower Ganga plain, Chhattisgarh, lower Himalayas)</td></tr>
            <tr><td><strong>4. Dispersed / Isolated</strong></td><td>Isolated huts on remote jungles/hills due to fragmented terrain &amp; pasture land (Meghalaya, Uttarakhand, Himachal Pradesh, Kerala)</td></tr>
          </tbody>
        </table>

        <h2>2. Urban Evolution, Census Tiers & Functional Towns</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Historical Eras, Metros & Functional Types</span>
          <ul>
            <li><strong>Three Historical Eras:</strong> <em>Ancient</em> (2,000+ yrs: Varanasi, Prayag, Pataliputra, Madurai); <em>Medieval</em> (fort/headquarter towns: Delhi, Hyderabad, Jaipur, Lucknow, Agra, Nagpur); <em>Modern</em> (British ports &amp; hill stations: Mumbai, Chennai, Kolkata, Shimla, Darjeeling; post-1947 planned: Chandigarh, Bhilai, Durgapur).</li>
            <li><strong>Urban Hierarchy (2011):</strong> Over 60% of urban population lives in <strong>Class I Towns (1 lakh+)</strong>; 468 Class I cities include 53 Million-Plus cities led by Greater Mumbai, Delhi, Kolkata.</li>
            <li><strong>Functional Classification:</strong> <em>Administrative</em> (Chandigarh, Bhopal), <em>Industrial</em> (Jamshedpur, Bhilai, Modinagar), <em>Transport</em> (Kandla, Itarsi, Mughal Sarai), <em>Mining</em> (Raniganj, Jharia, Digboi), <em>Garrison/Cantonment</em> (Ambala, Jalandhar, Babina, Udhampur), <em>Educational</em> (Roorkee, Pilani, Aligarh), <em>Religious</em> (Varanasi, Tirupati, Amritsar), <em>Tourist</em> (Nainital, Ooty).</li>
            <li><strong>Smart Cities Mission:</strong> Core urban infrastructure, sustainable clean environment, and digital governance solutions.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Rural settlements split into several physically separated units sharing a common village name—locally known as 'panna', 'para', 'palli', 'nagla', or 'dhani'—are classified as:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Clustered Settlements" },
            { id: "b", text: "Hamleted Settlements" },
            { id: "c", text: "Dispersed Settlements" },
            { id: "d", text: "Garrison Towns" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Social and ethnic segmentation commonly splits villages into hamleted clusters in the middle/lower Ganga plains and Chhattisgarh.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pairs correctly match Indian cities with their primary Functional Classification?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ambala, Jalandhar, Mhow, Udhampur -> Garrison / Cantonment Towns" },
            { id: "b", text: "Raniganj, Jharia, Digboi, Singrauli -> Mining Towns" },
            { id: "c", text: "Roorkee, Pilani, Aligarh, Varanasi -> Educational Towns" },
            { id: "d", text: "Jamshedpur, Bhilai, Rourkela -> Ancient Religious Pilgrim Capitals" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Jamshedpur, Bhilai, and Rourkela are classic modern Industrial Towns (steel plants), not ancient religious centres.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In Semi-Clustered settlements (common in Gujarat plains and Rajasthan), socially dominant groups typically occupy the village core while lower-status sections settle on the outer margins.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Semi-clustered settlements often arise either from clustering in a restricted area or forced spatial segregation within a village.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which of the following is NOT one of the three historical periods of Indian urban evolution?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ancient Towns (e.g., Varanasi, Madurai)" },
            { id: "b", text: "Medieval Towns (e.g., Jaipur, Lucknow)" },
            { id: "c", text: "Modern Towns (e.g., Mumbai, Chandigarh)" },
            { id: "d", text: "Glacial Megacities (e.g., Ladakh)" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "NCERT classifies Indian towns chronologically into Ancient, Medieval, and Modern towns.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Land Resources and Agriculture",
      description:
        "Book 2 Ch. 3 — 9 Land-Use Categories, Common Property Resources (CPRs), Three Cropping Seasons (Kharif, Rabi, Zaid), Major Food/Fibre/Beverage Crops, Green Revolution & Agricultural Problems.",
      htmlContent: `
        <h2>1. Land-Use Categories & Cropping Seasons</h2>
        <p>India's Revenue Department tracks <strong>9 Land-Use Categories</strong> (Forest, Non-agricultural uses, Barren/wasteland, Permanent pastures, Tree crops, Culturable wasteland [uncultivated &gt;5 yrs], Fallow other than current [1–5 yrs], Current fallow [&le;1 yr], and Net Sown Area). <strong>Cropping Intensity</strong> = <span class="note-formula">(Gross Cropped Area / Net Sown Area) &times; 100</span>. <strong>Common Property Resources (CPRs)</strong> sustain landless rural livelihoods with fodder and fuelwood.</p>

        <table>
          <thead><tr><th>Season</th><th>Months</th><th>Major Northern Crops</th></tr></thead>
          <tbody>
            <tr><td><strong>Kharif</strong> (SW Monsoon)</td><td>June – September</td><td>Rice, Cotton, Jute, Maize, Bajra, Tur</td></tr>
            <tr><td><strong>Rabi</strong> (Cool Winter)</td><td>October – March</td><td>Wheat, Gram, Rapeseed &amp; Mustard, Barley</td></tr>
            <tr><td><strong>Zaid</strong> (Short Summer)</td><td>April – June</td><td>Watermelon, Cucumber, Vegetables, Fodder</td></tr>
          </tbody>
        </table>

        <h2>2. Major Crops & Agricultural Challenges</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Crop Geography Highlights (Map & MCQ Essentials!)</span>
          <ul>
            <li><strong>Rice:</strong> Tropical/humid; West Bengal grows 3 crops/year (<strong>Aus, Aman, Boro</strong>); Punjab &amp; Haryana record highest yields via irrigation.</li>
            <li><strong>Wheat:</strong> Temperate Rabi crop; UP, MP, Punjab, Haryana, Rajasthan (top Indo-Gangetic &amp; Malwa belt).</li>
            <li><strong>Coarse Grains &amp; Pulses:</strong> Jowar (Maharashtra = &gt;50%!), Bajra (Rajasthan/Maharashtra), Tur/Gram (MP/Maharashtra/Rajasthan).</li>
            <li><strong>Cash &amp; Plantation Crops:</strong> <strong>Cotton</strong> (Maharashtra, Gujarat, Telangana; short-staple Indian &amp; long-staple <em>Narma</em>); <strong>Jute</strong> (West Bengal = 3/4th!); <strong>Sugarcane</strong> (UP largest, Maharashtra); <strong>Tea</strong> (Assam >50%, Darjeeling, Nilgiris); <strong>Coffee</strong> (Karnataka >2/3rd—Arabica focus!).</li>
            <li><strong>Challenges:</strong> Monsoon dependence, small fragmented holdings (~60% marginal), indebtedness, land degradation (alkalisation/waterlogging in Green Revolution belt), &amp; seasonal underemployment.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "In India's land-use classification, what is 'Culturable Wasteland'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Land left fallow (uncultivated) for more than five consecutive years, though reclaimable for agriculture" },
            { id: "b", text: "Barren rocky deserts and ravines impossible to cultivate at any cost" },
            { id: "c", text: "Land left uncultivated for less than one agricultural year (Current Fallow)" },
            { id: "d", text: "Land occupied by highways and factories" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Current Fallow is <=1 year; Fallow other than Current is 1–5 years; Culturable Wasteland is >5 years uncultivated.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which pairs correctly match Indian crops with their leading producing state(s) in NCERT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Jute -> West Bengal (over three-fourths of India's output)" },
            { id: "b", text: "Coffee -> Karnataka (over two-thirds of total production)" },
            { id: "c", text: "Tea -> Assam (over half of India's cropped tea area)" },
            { id: "d", text: "Jowar -> Arunachal Pradesh" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Maharashtra alone produces more than half of India's Jowar (sorghum), whereas West Bengal (Jute), Karnataka (Coffee), and Assam (Tea) lead in their respective crops.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In West Bengal, farmers grow three distinct paddy crops in a single agricultural year—locally named 'Aus', 'Aman', and 'Boro'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Favourable humid climate and alluvial delta water enable three annual rice harvests in West Bengal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What is the formula for 'Cropping Intensity (CI)' in percentage?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "(Net Sown Area / Total Forest Area) × 100" },
            { id: "b", text: "(Gross Cropped Area / Net Sown Area) × 100" },
            { id: "c", text: "(Fallow Land / Gross Cropped Area) × 100" },
            { id: "d", text: "(Irrigated Area / Total Population) × 100" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Higher Cropping Intensity indicates raising multiple crops on the same Net Sown Area within a single agricultural year.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Water Resources",
      description:
        "Book 2 Ch. 4 — Surface & Groundwater Potential (1,869 BCM vs 1,122 BCM utilisable), Lagoons & Backwaters, Irrigation Dominance (89% Surface), Water Deterioration, Watershed Management (Haryali, Neeru-Meeru, Ralegan Siddhi), Rainwater Harvesting & Jal Kranti.",
      htmlContent: `
        <h2>1. India's Water Budget & Sectoral Demand</h2>
        <p>India holds ~4% of global water resources for ~16–17% of world population. Total precipitation = <strong>4,000 BCM</strong>; surface + replenishable groundwater = <strong>1,869 BCM</strong>, yet only <strong>60% (1,122 BCM)</strong> is utilisable (690 BCM surface + 432 BCM groundwater). <strong>Agriculture consumes ~89% of surface water and ~92% of groundwater</strong> (Punjab, Haryana, TN, Rajasthan face acute over-extraction raising <em>fluoride</em> &amp; <em>arsenic</em> contamination in Bihar/WB!). <strong>Lagoons &amp; Backwaters</strong> (Kerala <em>Kayals</em>, Odisha <em>Chilika</em>, AP <em>Pulicat</em>) support fishing &amp; paddy.</p>

        <h2>2. Conservation: Watershed Management & Rainwater Harvesting</h2>
        <table>
          <thead><tr><th>Initiative / Programme</th><th>Region &amp; Impact</th></tr></thead>
          <tbody>
            <tr><td><strong>Haryali</strong> (Central Govt)</td><td>Executed by Gram Panchayats for drinking water, irrigation, fisheries &amp; afforestation</td></tr>
            <tr><td><strong>Neeru-Meeru</strong> ("Water and You")</td><td>Andhra Pradesh community check-dams, percolation tanks &amp; dug-out ponds</td></tr>
            <tr><td><strong>Arvary Pani Sansad</strong></td><td>Alwar (Rajasthan) community earthen check-dams (<em>johads</em>) &amp; tanks</td></tr>
            <tr><td><strong>Ralegan Siddhi (Maharashtra)</strong></td><td>Anna Hazare's classic watershed transformation (<em>shramdan</em>, stall-fed grazing, tree-felling ban) turning a drought village prosperous!</td></tr>
            <tr><td><strong>Rainwater Harvesting &amp; Policies</strong></td><td>Mandatory in <strong>Tamil Nadu</strong> for every building; Rajasthan's traditional <strong>Kunds / Tankas</strong>; <strong>National Water Policy (2002/2012)</strong>; <strong>Jal Kranti Abhiyan (2015–16)</strong> (Jal Grams)</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which Indian state was the FIRST to make rooftop Rainwater Harvesting structures compulsory for all new residential and commercial buildings?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rajasthan" },
            { id: "b", text: "Tamil Nadu" },
            { id: "c", text: "Punjab" },
            { id: "d", text: "Kerala" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Tamil Nadu enacted mandatory rainwater harvesting statewide, dramatically recharging urban aquifers like Chennai.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pairs correctly match Indian community watershed programmes with their states?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Neeru-Meeru ('Water and You') -> Andhra Pradesh" },
            { id: "b", text: "Arvary Pani Sansad -> Alwar, Rajasthan" },
            { id: "c", text: "Ralegan Siddhi watershed model -> Ahmednagar, Maharashtra" },
            { id: "d", text: "Haryali -> Exclusively for Ladakh glaciers" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Haryali is a nationwide Central Government watershed development project implemented by Gram Panchayats across India.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Over-exploitation of groundwater has increased arsenic contamination in West Bengal and Bihar, and fluoride contamination in Rajasthan and Maharashtra.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Excessive pumping lowers water tables and concentrates toxic geogenic arsenic and fluoride in remaining aquifers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sector accounts for the overwhelming majority (~89% of surface water and ~92% of groundwater) of water utilisation in India?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Domestic Urban Supply" },
            { id: "b", text: "Agriculture (Irrigation)" },
            { id: "c", text: "Thermal Power Industry" },
            { id: "d", text: "Inland Navigation" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Agriculture dominates water use due to water-intensive rice and sugarcane crops, underscoring the need for drip/sprinkler micro-irrigation.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Mineral and Energy Resources",
      description:
        "Book 2 Ch. 5 — Three Mineral Belts of India, Ferrous (Iron Ore, Manganese) & Non-Ferrous (Bauxite, Copper, Mica), Conventional Energy (Gondwana Coal, Petroleum, Natural Gas, Nuclear) & Non-Conventional (Solar, Wind, Geothermal, Tidal, Bio-energy).",
      htmlContent: `
        <h2>1. Three Mineral Belts & Metallic/Non-Metallic Minerals</h2>
        <p>India's minerals cluster in three broad belts: (1) <strong>North-Eastern Plateau</strong> (Chota Nagpur, Odisha, WB, Chhattisgarh—iron, coal, manganese, mica), (2) <strong>South-Western Plateau</strong> (Karnataka, Goa, TN, Kerala—high-grade iron, bauxite, monazite), and (3) <strong>North-Western Region</strong> (Aravallis/Rajasthan &amp; Gujarat—copper, zinc, gypsum, petroleum).</p>
        <table>
          <thead><tr><th>Mineral</th><th>Key Mines / Regions (Board Map Essentials!)</th></tr></thead>
          <tbody>
            <tr><td><strong>Iron Ore</strong> (Haematite &amp; Magnetite)</td><td>Odisha (<strong>Mayurbhanj, Sundergarh, Kendujhar</strong>), Jharkhand (<strong>Noamundi, Gua</strong>), Chhattisgarh (<strong>Dalli-Rajhara, Bailadila</strong>), Karnataka (<strong>Kudremukh, Ballari-Hospet</strong>), Goa</td></tr>
            <tr><td><strong>Manganese &amp; Bauxite</strong></td><td>Manganese: <strong>Odisha (Bonai, Koraput)</strong>, Karnataka, MP (Balaghat); Bauxite (Aluminium ore): <strong>Odisha (Kalahandi, Sambalpur, Koraput)</strong>, Amarkantak, Gujarat</td></tr>
            <tr><td><strong>Copper &amp; Mica</strong></td><td>Copper: <strong>Singhbhum</strong> (Jharkhand), <strong>Balaghat</strong> (MP), <strong>Jhunjhunu/Alwar (Khetri)</strong> (Rajasthan); Mica: Hazaribagh (Jharkhand), Nellore (AP), Ajmer</td></tr>
          </tbody>
        </table>

        <h2>2. Conventional vs Non-Conventional Energy Resources</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Coal, Petroleum, Nuclear & Renewables</span>
          <ul>
            <li><strong>Coal:</strong> ~80% bituminous non-coking; <strong>Gondwana Coalfields</strong> (98% reserves: <strong>Jharia</strong> [largest], <strong>Raniganj</strong> [oldest], Bokaro, Talcher, Singrauli, Korba) vs <em>Tertiary Coal</em> (Assam/Meghalaya/Neyveli lignite).</li>
            <li><strong>Petroleum &amp; Gas:</strong> Assam (<strong>Digboi, Naharkatiya, Moran</strong>), Gujarat (<strong>Ankaleshwar, Kalol</strong>), Offshore (<strong>Mumbai High</strong>, Bassein); Gas Authority (GAIL) operates <strong>HVJ Pipeline</strong> (Hazira–Vijaipur–Jagdishpur).</li>
            <li><strong>Nuclear Energy:</strong> Uranium (Singhbhum/Jaduguda, Rajasthan) &amp; Thorium (<strong>Kerala Monazite sands</strong>!). Major plants: <strong>Tarapur</strong> (MH), <strong>Rawatbhata</strong> (RJ), <strong>Kalpakkam &amp; Kudankulam</strong> (TN), <strong>Narora</strong> (UP), <strong>Kaiga</strong> (KA), <strong>Kakrapar</strong> (GJ).</li>
            <li><strong>Renewables:</strong> Solar (Gujarat/Rajasthan), Wind (TN, Gujarat, MH), Geothermal (<strong>Manikaran</strong> HP &amp; Puga Valley Ladakh), Tidal (Kutch/Sundarbans), Bio-energy (Okhla waste-to-energy).</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which coalfield in Jharkhand is India's largest coal-producing field, while Raniganj in West Bengal is the oldest?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Neyveli" },
            { id: "b", text: "Jharia" },
            { id: "c", text: "Digboi" },
            { id: "d", text: "Khetri" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Jharia (Jharkhand) is India's largest Gondwana coalfield and prime source of coking coal, followed by Raniganj (oldest).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pairs correctly match Nuclear Power Stations in India with their respective states?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tarapur -> Maharashtra" },
            { id: "b", text: "Rawatbhata (Kota) -> Rajasthan" },
            { id: "c", text: "Kalpakkam & Kudankulam -> Tamil Nadu" },
            { id: "d", text: "Narora -> Kerala" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Narora Atomic Power Station is in Uttar Pradesh (Kaiga is in Karnataka; Kakrapar is in Gujarat).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Kerala's coastal beach sands are rich in Monazite and Ilmenite containing Thorium, a crucial future nuclear fuel.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Palakkad and Kollam districts in Kerala hold among the world's richest thorium-bearing monazite sands.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Where is India's famous Geothermal Energy plant located?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Manikaran in Himachal Pradesh" },
            { id: "b", text: "Bailadila in Chhattisgarh" },
            { id: "c", text: "Ankaleshwar in Gujarat" },
            { id: "d", text: "Noamundi in Jharkhand" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Manikaran (Kullu, Himachal Pradesh) harnesses hot-spring geothermal steam for power and cold storage.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Planning and Sustainable Development in Indian Context",
      description:
        "Book 2 Ch. 6 — Sectoral vs Regional Planning, Target Area Programmes (Hill Area, Drought Prone), Case Study 1: Bharmaur ITDP (Gaddi Tribes), Sustainable Development & Case Study 2: Indira Gandhi Canal Command Area.",
      htmlContent: `
        <h2>1. Target Area Planning & Case Study: Bharmaur (ITDP)</h2>
        <p>India shifted from pure <em>Sectoral Planning</em> toward <strong>Target Area &amp; Target Group Planning</strong> (Hill Area Development, Drought Prone Area, SFDA/MFDA) to fix regional imbalances. Under the 5th Plan (1974), the <strong>Integrated Tribal Development Project (ITDP)</strong> in <strong>Bharmaur (Chamba district, Himachal Pradesh)</strong> targeted the transhumant <strong>Gaddi</strong> community (speaking <em>Gaddiali</em>): investing in roads, schools, health, and cash crops (apples/pulses) dramatically raised female literacy from 1.88% (1971) to 65%+ (2011) and reduced child marriage!</p>

        <h2>2. Case Study: Indira Gandhi Canal (Nahar) Command Area</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Ecological Boon vs Waterlogging Crisis in Thar Desert</span>
          <ul>
            <li><strong>Scale:</strong> Conceived by Kanwar Sain (1948), starting at <strong>Harike Barrage (Punjab)</strong>, running 9,060 km across Thar Desert (Ganganagar, Bikaner, Jaisalmer, Barmer); Stage I (1960s) &amp; Stage II (1980s).</li>
            <li><strong>Positive Gains:</strong> Transformed barren desert into green fields, checked wind erosion, shifted cropping from bajra/jowar to wheat, cotton, groundnut &amp; rice!</li>
            <li><strong>Negative Ecological Impact:</strong> Intensive flood irrigation caused severe <strong>waterlogging and soil salinity</strong>!</li>
            <li><strong>Seven Measures for Sustainable Development:</strong> (1) Strict water-management policy (protective vs intensive irrigation); (2) Exclude water-intensive crops (grow citrus); (3) Equal water allocation (<em>Warabandi</em>); (4) Command-area lining of watercourses &amp; land levelling; (5) Reclaim waterlogged soils; (6) Shelterbelt plantations &amp; pasture development; (7) Financial support to poor allottees!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which tribal community inhabiting the Bharmaur region of Himachal Pradesh benefited remarkably from the Integrated Tribal Development Project (ITDP) initiated in the Fifth Five-Year Plan?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Santhals" },
            { id: "b", text: "Gaddis" },
            { id: "c", text: "Gonds" },
            { id: "d", text: "Todas" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The Gaddis of Bharmaur (Chamba, HP) saw massive gains in road connectivity, literacy, and horticultural income under ITDP.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which measures were recommended to restore ecological sustainability in the Indira Gandhi Canal Command Area?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Replacing water-intensive crops like paddy/sugarcane with citrus and drought-tolerant crops in Stage II" },
            { id: "b", text: "Lining water channels, land levelling, and enforcing Warabandi (equitable water distribution)" },
            { id: "c", text: "Planting shelterbelts and developing pastures to stabilise shifting sand dunes" },
            { id: "d", text: "Expanding unlined flood irrigation indefinitely to increase waterlogging" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Unchecked flood irrigation caused severe waterlogging and soil salinity—lining canals, Warabandi, and shelterbelts restore balance.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Indira Gandhi Canal originates at the Harike Barrage in Punjab at the confluence of the Satluj and Beas rivers.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Originating at Harike Barrage, the canal parallels the Pakistan border across western Rajasthan.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What distinguishes 'Target Area Planning' from 'Sectoral Planning'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Target Area Planning directs special investment to economically backward geographical regions (e.g., Drought Prone or Hill Areas) rather than uniform national sectors" },
            { id: "b", text: "Target Area Planning bans agriculture completely" },
            { id: "c", text: "Sectoral Planning ignores industries and transport" },
            { id: "d", text: "Target Area Planning applies only to metropolitan airports" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Because economic growth alone widens regional gaps, Target Area Programmes specifically uplift hill, arid, and tribal regions.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Transport and Communication (India)",
      description:
        "Book 2 Ch. 7 — Roadways (NHAI, Golden Quadrilateral, N-S & E-W Corridors, Bharatmala, BRO), Railways (3 Gauges & Konkan Railway), National Waterways (NW-1 to NW-5), Pipelines (HVJ), and Mass/Personal Communication (INSAT/IRS).",
      htmlContent: `
        <h2>1. Roadways, Express Corridors & Railways</h2>
        <p>India boasts one of the world's largest road networks (NHs carry ~40% of road traffic despite only ~2% length!). <strong>NHAI (1995)</strong> builds mega-corridors: <strong>Golden Quadrilateral</strong> (5,846 km linking Delhi–Mumbai–Chennai–Kolkata), <strong>North–South Corridor</strong> (Srinagar–Kanyakumari), and <strong>East–West Corridor</strong> (Silchar–Porbandar), alongside <strong>BRO</strong> (Border Roads Organisation, est. 1960, building high-altitude Leh–Manali roads &amp; Atal Tunnel).</p>
        <table>
          <thead><tr><th>Mode</th><th>Key Indian Facts &amp; Milestones</th></tr></thead>
          <tbody>
            <tr><td><strong>Indian Railways</strong> (1853 Mumbai–Thane)</td><td>17 Zones; 3 Gauges: <strong>Broad</strong> (1.676 m), <strong>Metre</strong> (1 m), <strong>Narrow</strong> (0.762/0.610 m—hill lines); <strong>Konkan Railway (1998)</strong> (760 km Roha–Mangaluru across 146 rivers &amp; 91 tunnels!)</td></tr>
            <tr><td><strong>Inland Waterways (IWAI 1986)</strong></td><td><strong>NW-1</strong>: Allahabad–Haldia (Ganga, 1,620 km); <strong>NW-2</strong>: Sadiya–Dhubri (Brahmaputra, 891 km); <strong>NW-3</strong>: Kottapuram–Kollam (Kerala West Coast Canal, 205 km); <strong>NW-4</strong> (Godavari–Krishna); <strong>NW-5</strong> (Brahmani–Mahanadi)</td></tr>
            <tr><td><strong>Oil &amp; Gas Pipelines</strong></td><td>First 1,157 km Naharkatiya–Nunmati–Barauni; <strong>HVJ Gas Pipeline</strong> (1,700+ km); Salaya–Mathura</td></tr>
            <tr><td><strong>Satellites &amp; Air</strong></td><td><strong>INSAT</strong> (telecommunication/weather) &amp; <strong>IRS</strong> (remote sensing resources via NRSC Hyderabad); Pawan Hans helicopters</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which two cities mark the western and eastern terminals of India's East–West Highway Corridor?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Mumbai and Kolkata" },
            { id: "b", text: "Porbandar (Gujarat) and Silchar (Assam)" },
            { id: "c", text: "Kandla and Paradip" },
            { id: "d", text: "Srinagar and Kanyakumari" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "The East–West Corridor connects Silchar (Assam) to Porbandar (Gujarat), intersecting the Srinagar–Kanyakumari North–South Corridor at Jhansi.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which National Waterways (NWs) of India are correctly matched with their river/canal stretches?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "NW-1 -> Allahabad (Prayagraj) to Haldia on the Ganga-Bhagirathi-Hooghly system" },
            { id: "b", text: "NW-2 -> Sadiya to Dhubri on the Brahmaputra River" },
            { id: "c", text: "NW-3 -> Kottapuram to Kollam West Coast Canal in Kerala" },
            { id: "d", text: "NW-1 -> Srinagar to Leh on the Indus" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "NW-1 (Ganga, 1,620 km), NW-2 (Brahmaputra, 891 km), and NW-3 (Kerala West Coast Canal, 205 km) are India's flagship inland waterways.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The Konkan Railway (completed in 1998) connects Roha in Maharashtra to Mangaluru in Karnataka across difficult Western Ghats terrain.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. The 760-km Konkan Railway is an engineering marvel crossing 146 rivers/streams and 91 tunnels.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which satellite system launched by India specifically supports natural resource mapping, crop monitoring, and remote sensing (with NRSC Hyderabad)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "IRS (Indian Remote Sensing Satellite System)" },
            { id: "b", text: "GPS only" },
            { id: "c", text: "GLONASS" },
            { id: "d", text: "Konkan Rail Link" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "INSAT handles telecommunications and meteorology, whereas IRS handles remote sensing of Earth resources.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "International Trade (India)",
      description:
        "Book 2 Ch. 8 — Changing Composition of India's Exports & Imports, Direction of Trade, and 12 Major Sea Ports & Hinterlands (Kandla, Mumbai/JNPT, Marmagao, New Mangalore, Kochi, Kolkata/Haldia, Paradip, Vishakhapatnam, Chennai/Ennore, Tuticorin).",
      htmlContent: `
        <h2>1. Composition & Direction of India's Foreign Trade</h2>
        <p>Since 1951, India's external trade grew dramatically, yet imports (crude petroleum, gold, capital machinery, electronics) consistently outpace exports—creating a <strong>negative Balance of Trade</strong> offset partly by <strong>IT/software services and remittances</strong>! Export composition shifted away from raw jute/tea toward <strong>manufactured goods (~70%+)</strong>, engineering goods, gems/jewellery, chemicals, and refined petroleum.</p>

        <h2>2. India's Major Sea Ports ("Gateways of Trade")</h2>
        <table>
          <thead><tr><th>Coast &amp; Port</th><th>Speciality / Hinterland</th></tr></thead>
          <tbody>
            <tr><td><strong>Kandla (Deendayal Port, Gujarat)</strong></td><td>Tidal port developed after Partition (loss of Karachi) to ease Mumbai congestion; handles crude oil &amp; fertilisers for NW India; <strong>Vadinar</strong> offshore terminal</td></tr>
            <tr><td><strong>Mumbai &amp; Jawaharlal Nehru Port (JNPT/Nhava Sheva)</strong></td><td>Mumbai = India's largest natural harbour (handles ~20% trade); <strong>JNPT</strong> = satellite port &amp; India's <strong>largest container port</strong>!</td></tr>
            <tr><td><strong>Marmagao (Goa) &amp; New Mangalore (KA)</strong></td><td>Marmagao (Zuari estuary) exports iron ore to Japan; New Mangalore exports <strong>Kudremukh iron ore</strong> &amp; coffee</td></tr>
            <tr><td><strong>Kochi (Kerala)</strong></td><td>Natural harbour at Vembanad Kayal ("Queen of the Arabian Sea") near Suez–Colombo route</td></tr>
            <tr><td><strong>Kolkata &amp; Haldia (WB)</strong></td><td>Kolkata = riverine port on <strong>Hooghly</strong> (128 km inland, siltation problem); <strong>Haldia</strong> built downstream to relieve it</td></tr>
            <tr><td><strong>Paradip (Odisha) &amp; Vishakhapatnam (AP)</strong></td><td>Paradip = deepest harbour for large bulk iron/coal ships; <strong>Vishakhapatnam</strong> = land-locked natural harbour carved in rock (serves Bailadila ore!)</td></tr>
            <tr><td><strong>Chennai, Ennore &amp; Tuticorin (TN)</strong></td><td>Chennai = oldest artificial east-coast port (shallow coast); <strong>Ennore (Kamarajar)</strong> &amp; <strong>Tuticorin (V.O. Chidambaranar)</strong> relieve Chennai &amp; handle coal/salt/cotton</td></tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "Which port on India's west coast was developed immediately after Independence in the Gulf of Kutch to compensate for the loss of Karachi Port to Pakistan?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Marmagao" },
            { id: "b", text: "Kandla (Deendayal Port)" },
            { id: "c", text: "Kochi" },
            { id: "d", text: "New Mangalore" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Kandla Port in Gujarat absorbs vast petroleum, fertiliser, and grain traffic for North-Western India.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which pairs correctly match Indian Major Ports with their key geographical or functional traits?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Jawaharlal Nehru Port (Nhava Sheva) -> Satellite port to Mumbai & India's largest container port" },
            { id: "b", text: "Vishakhapatnam -> Land-locked harbour connected to the sea via a channel cut through solid rock" },
            { id: "c", text: "Kolkata -> Inland riverine port on the Hooghly facing continuous siltation" },
            { id: "d", text: "Chennai -> World's deepest natural glacier fjord" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "Chennai is an ARTIFICIAL harbour (built in 1859) unsuitable for giant ships due to shallow coastal waters.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Kochi Port, nicknamed 'Queen of the Arabian Sea', is a natural harbour situated at the head of Vembanad Kayal close to the Suez–Colombo sea route.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Kochi's strategic location serves Kerala, southern Karnataka, and western Tamil Nadu.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which single import commodity consistently accounts for the largest share of India's import bill, contributing heavily to a negative Balance of Trade?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Raw Jute" },
            { id: "b", text: "Crude Petroleum and Petroleum Products" },
            { id: "c", text: "Tea leaves" },
            { id: "d", text: "Iron ore" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Rapid industrialisation and rising transport demand make crude oil India's dominant import expenditure.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Geographical Perspective on Selected Issues and Problems",
      description:
        "Book 2 Ch. 9 — Environmental Pollution (Water/Ganga & Yamuna, Air, Noise), Urban Waste & Slums (Dharavi Case Study), Rural-Urban Migration (Ramesh Case), and Land Degradation (Jhabua Case Study).",
      htmlContent: `
        <h2>1. Pollution Types & River Restoration (Namami Gange)</h2>
        <p>Environmental pollution reflects uncontrolled release of industrial, agricultural, and urban waste:</p>
        <table>
          <thead><tr><th>Type</th><th>Major Indian Sources &amp; Hotspots</th><th>Solutions / Programmes</th></tr></thead>
          <tbody>
            <tr><td><strong>Water Pollution</strong></td><td>Tanneries (Kanpur), textiles, chemical plants, sewage &amp; farm runoff: <strong>Yamuna</strong> (Delhi–Etawah) &amp; <strong>Ganga</strong> (Kanpur, Varanasi)</td><td><strong>Namami Gange Programme (2014)</strong>: sewage treatment plants (STPs), river-surface cleaning, industrial effluent checks, afforestation</td></tr>
            <tr><td><strong>Air &amp; Noise Pollution</strong></td><td>Fossil fuel combustion, vehicular exhaust, mining dust (smog, acid rain); factories, traffic, loudspeakers (measured in dB)</td><td>CNG/EV shift, catalytic converters, green belts, strict industrial zoning</td></tr>
            <tr><td><strong>Urban Solid Waste</strong></td><td>Untreated garbage landfills (~30–50% left uncollected in smaller towns)</td><td>Composting, waste-to-energy, segregation at source</td></tr>
          </tbody>
        </table>

        <h2>2. Three NCERT Case Studies: Dharavi, Ramesh & Jhabua</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Urban Slums, Migration & Community Land Restoration</span>
          <ul>
            <li><strong>Slums (Dharavi, Mumbai):</strong> Asia's largest slum—cramped, unventilated huts lacking clean water/toilets, high tuberculosis/asthma rates, zero tenure security. Yet paradoxically a vibrant recycling/leather/pottery hub! Solution: <em>Swachh Bharat Mission</em> &amp; in-situ upgradation.</li>
            <li><strong>Rural-Urban Migration (Ramesh Case):</strong> Semi-skilled/unskilled poor migrate to megacities for erratic construction/informal wages, sending remittances home while enduring solitary slum life—leaving elderly &amp; women behind.</li>
            <li><strong>Land Degradation (Jhabua, MP):</strong> Deforestation and overgrazing ruined Bhil tribal lands; through the <strong>Watershed Management Programme (Petlawad block)</strong>, each household planted and protected one tree on <em>Common Property Resources (CPRs)</em>, restoring pastures, livelihoods, and ecological health!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "Which tribal-majority district in Madhya Pradesh became a celebrated NCERT case study of reversing severe land degradation by letting Bhil villagers protect Common Property Resources (CPRs) under Watershed Management?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Jhabua" },
            { id: "b", text: "Kalahandi" },
            { id: "c", text: "Dharavi" },
            { id: "d", text: "Alwar" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "In Petlawad block of Jhabua district (MP), community watershed management regenerated degraded forest/pasture CPRs and halted distress migration.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe the socio-economic and environmental reality of Dharavi (Mumbai) in NCERT?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Residents suffer extreme overcrowding, poor sanitation, polluted air/water, and lack of secure housing tenure" },
            { id: "b", text: "Despite acute poverty, Dharavi operates as an industrious informal hub of plastic recycling, leather goods, pottery, and embroidery" },
            { id: "c", text: "Children face elevated risks of malnutrition, respiratory diseases, and school drop-out" },
            { id: "d", text: "Dharavi enjoys zero air pollution and spacious low-density bungalows" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation: "NCERT highlights both the severe environmental/health deprivation of slums AND the overlooked economic productivity of residents.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: Under India's Namami Gange Programme, core interventions include building sewage treatment infrastructure, monitoring industrial effluents, and developing river-front biodiversity.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation: "True. Integrated Ganga conservation combines municipal STP capacity, industrial monitoring, and public participation ('Ganga Gram').",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which two rivers are cited in NCERT as India's most severely polluted river stretches due to urban municipal sewage and industrial tanneries/textiles?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Narmada and Tapi" },
            { id: "b", text: "Ganga (Kanpur–Varanasi) and Yamuna (Delhi–Etawah)" },
            { id: "c", text: "Indus and Jhelum" },
            { id: "d", text: "Brahmaputra and Subansiri" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation: "Yamuna between Delhi and Etawah and Ganga downstream of Kannauj/Kanpur/Varanasi experience acute biological and chemical contamination.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
