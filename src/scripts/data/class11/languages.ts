import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS11_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "NCERT Class 11 English Core — Complete literary mastery of Hornbill (Prose & Poetry) and Snapshots (Supplementary Reader) along with CBSE reading comprehension, note-making, grammar, and creative writing skills.",
  books: [
    {
      title: "Class 11 English Core — Hornbill, Snapshots & Writing Skills Compendium",
      author: "EduPulse English Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "English",
      description:
        "Comprehensive downloadable PDF guide summarizing every Hornbill prose & poem, Snapshots story, poetic devices, character sketches, and CBSE writing formats (Note-Making, Classified Ads, Posters, Speech, Debate).",
      fileName: "class11-english-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Hornbill Prose (Ch. 1 - 6): Themes & Character Takeaways",
          lines: [
            "1. The Portrait of a Lady (Khushwant Singh): Silent bond between narrator and religious grandmother; evolution from village to city to university.",
            "2. We're Not Afraid to Die... (Gordon Cook & Alan East): Courage, seamanship, and family unity aboard Wavewalker during a 15-metre wave storm.",
            "3. Discovering Tut: the Saga Continues (A.R. Williams): Howard Carter (1922) to Zahi Hawass (2005 CT scan) revealing Akhenaten's Amarna mystery.",
            "4. The Ailing Planet (Nani Palkhivala): Sustainable development, Earth's four biological systems (fisheries, forests, grasslands, croplands).",
            "5. The Adventure (Jayant Narlikar): Prof. Gangadharpant Gaitonde experiences a parallel India where Marathas won the Third Battle of Panipat.",
            "6. Silk Road (Nick Middleton): Pilgrimage kora to Mount Kailash across Hor and Darchen; high-altitude sickness and Tsetan's grit.",
          ],
        },
        {
          heading: "Hornbill Poetry & Snapshots (Ch. 7 - 16): Devices & Morals",
          lines: [
            "7-11. Poems: A Photograph (transience vs sea permanence), Laburnum Top (goldfinch vitalizing silent tree), Voice of the Rain (cyclic water & song metaphor), Childhood (rationalism, hypocrisy, individuality), Father to Son (alienation & longing).",
            "12-16. Snapshots: White Horse (Garoghlanian honesty), The Address (post-war trauma & letting go), Mother's Day (women's dignity via Mrs Fitzgerald's role swap), Birth (Dr Andrew Manson's resuscitation triumph), Melon City (satire on laissez-faire absurdity).",
          ],
        },
        {
          heading: "CBSE Writing & Grammar Quick Formats",
          lines: [
            "Note-Making: Title + Numbered Headings (1, 1.1, 1.2) + Key Abbreviations box (4-5) + 50-word Summary.",
            "Classified Ads (50 words): Boxed; Situation Vacant / To-Let / For Sale / Lost & Found.",
            "Speech & Debate: Formal salutation, hook, structured arguments/rebuttal, call to action.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 English — Hornbill (Prose & Poetry) Unit Exam",
      description:
        "Comprehensive literature and poetic-device assessment covering all 11 Hornbill prose and poetry chapters.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "The Portrait of a Lady",
        "We're Not Afraid to Die... if We Can All Be Together",
        "Discovering Tut: the Saga Continues",
        "The Ailing Planet: the Green Movement's Role",
        "The Adventure",
        "Silk Road",
        "A Photograph",
        "The Laburnum Top",
        "The Voice of the Rain",
        "Childhood",
        "Father to Son",
      ],
    },
    {
      title: "Class 11 English — Snapshots Supplementary Unit Exam",
      description:
        "Comprehensive assessment covering all 5 Snapshots stories: themes, character motivations, irony, and textual analysis.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "The Summer of the Beautiful White Horse",
        "The Address",
        "Mother's Day",
        "Birth",
        "The Tale of Melon City",
      ],
    },
  ],
  chapters: [
    {
      title: "The Portrait of a Lady",
      description:
        "Hornbill Prose Ch. 1 — Khushwant Singh's tender memoir tracing three phases of relationship with his deeply spiritual grandmother.",
      htmlContent: `
        <h2>1. Author, Genre & Central Theme</h2>
        <p><strong>Author:</strong> Khushwant Singh | <strong>Genre:</strong> Biographical Memoir. The story celebrates selfless love, generational change, quiet dignity, and the unspoken harmony between human beings and nature.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Three Phases of Their Relationship</span>
          <ul>
            <li><strong>Phase 1 (Village):</strong> Constant companions; she woke him, bathed him, walked him to the temple school, and fed stale chapattis to village dogs.</li>
            <li><strong>Phase 2 (City):</strong> Turning point; they shared a room yet grew apart as he attended an English school learning science and music (which she associated with harlots and beggars).</li>
            <li><strong>Phase 3 (University):</strong> He got a room of his own; the common link snapped. She accepted seclusion calmly, spinning the wheel, reciting prayers, and feeding hundreds of sparrows in the afternoon—her "happiest half-hour".</li>
          </ul>
        </div>
        <h2>2. Character Analysis & Symbolism</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Textual Detail</th>
              <th>Literary Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Physical Appearance</td>
              <td>"Winter landscape in the mountains" — spotless white, silver locks</td>
              <td>Simile conveying serenity, purity, and timeless grace</td>
            </tr>
            <tr>
              <td>Homecoming Celebration</td>
              <td>Collected neighbourhood women, beat an old dilapidated drum</td>
              <td>Rare emotional outburst before calmly preparing for her peaceful passing</td>
            </tr>
            <tr>
              <td>Mourning Sparrows</td>
              <td>Sat silently around her corpse, ignored bread crumbs, flew off quietly</td>
              <td>Nature acknowledging pure, selfless compassion</td>
            </tr>
          </tbody>
        </table>
        <h2>3. Solved CBSE Questions & Writing Skill</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why did the grandmother dislike English school education?</span>
          <p>She felt distressed that there was no teaching about God and scriptures, could not help him with Western science, and believed music belonged to lewd associations rather than gentlefolk.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did she omit her prayers only on the evening of his return?</span>
          <p>Overjoyed after five years, she sang songs of the homecoming of warriors, straining herself—and the next morning fell ill with mild fever, declaring her end was near and returning to uninterrupted prayer.</p>
        </div>
        <div class="note-box note-box-amber">
          <span class="note-box-title">CBSE Exam Tip</span>
          <p>Quote the simile <em>"expanse of pure white serenity breathing peace and contentment"</em> in character-sketch answers for top marks.</p>
        </div>
      `,
      questions: [
        {
          text: "To what does Khushwant Singh compare his grandmother's serene white appearance?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A blooming spring garden" },
            { id: "b", text: "A winter landscape in the mountains" },
            { id: "c", text: "A calm desert at dusk" },
            { id: "d", text: "A silver river" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "He calls her 'like the winter landscape in the mountains, an expanse of pure white serenity breathing peace and contentment'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which events mark turning points in the narrator's closeness with his grandmother?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Moving to the city and attending an English school by motor bus" },
            { id: "b", text: "Going to university and receiving a separate room of his own" },
            { id: "c", text: "Going abroad for five years for higher studies" },
            { id: "d", text: "Joining the village temple school" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "In the village (d) they were closest; moving to the city, university isolation, and going abroad progressively distanced them physically.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: After the grandmother's death, the sparrows eagerly ate the bread crumbs scattered by the narrator's mother.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The sparrows sat in complete silence, took no notice of the bread crumbs, and flew away quietly when her corpse was carried off.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "We're Not Afraid to Die... if We Can All Be Together",
      description:
        "Hornbill Prose Ch. 2 — Gordon Cook and Alan East's gripping sea survival account aboard Wavewalker.",
      htmlContent: `
        <h2>1. Context & Central Theme</h2>
        <p>In July 1976, a 37-year-old businessman, his wife Mary, son Jonathan (6), and daughter Suzanne (7) set sail from Plymouth, England in their 23-metre wooden yacht <em>Wavewalker</em> to duplicate Captain James Cook's round-the-world voyage.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Themes: Resilience, Seamanship & Childlike Courage</span>
          <ul>
            <li><strong>Preparation &amp; Crew:</strong> Joined at Cape Town by American Larry Vigil and Swiss Herb Seigler to face the treacherous southern Indian Ocean.</li>
            <li><strong>The Disaster (Jan 2):</strong> A gigantic vertical wave smashed the starboard side, flooding the decks and injuring the narrator and Sue.</li>
            <li><strong>Heroic Kids:</strong> Jonathan declared, <em>"We aren't afraid of dying if we can all be together"</em>; Sue endured a swollen head injury silently and drew a cheerful card so her father wouldn't worry.</li>
          </ul>
        </div>
        <h2>2. Survival Timeline & Nautical Terms</h2>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Crisis / Action</th>
              <th>Outcome</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Dec 25</td>
              <td>3,500 km east of Cape Town; atrocious weather</td>
              <td>Celebrated Christmas peacefully</td>
            </tr>
            <tr>
              <td>Jan 2</td>
              <td>Monstrous wave hits; hull smashed; electric pumps short-circuit</td>
              <td>36 hours of continuous hand-pumping by Larry &amp; Herb</td>
            </tr>
            <tr>
              <td>Jan 4–6</td>
              <td>Narrator calculates drift toward tiny pinprick island Ile Amsterdam</td>
              <td>Anchored safely at 6 p.m., welcomed by 28 inhabitants</td>
            </tr>
          </tbody>
        </table>
        <h2>3. Solved CBSE Questions & Grammar Focus</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Difference Between Adults' and Children's Reactions</span>
          <p>Adults fought mechanically with pumps, waterproof canvas, and dead-reckoning navigation, while Mary steered for hours; children showed extraordinary emotional maturity, suppressing pain and fear to bolster their parents' resolve.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did the narrator call Ile Amsterdam "the most beautiful island in the world"?</span>
          <p>Though a bleak volcanic rock with little vegetation, it represented life, shelter, and miraculous survival for the battered crew after 36+ hours of pumping water.</p>
        </div>
      `,
      questions: [
        {
          text: "Which tiny French scientific base in the southern Indian Ocean did Wavewalker finally reach on January 6?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "St. Helena" },
            { id: "b", text: "Ile Amsterdam" },
            { id: "c", text: "Madagascar" },
            { id: "d", text: "Tasmania" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Using improvised sextant/compass calculations, the narrator located Ile Amsterdam, a 65 km-wide volcanic island.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which actions saved the Wavewalker from sinking after the giant wave struck?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Stretching canvas and securing waterproof hatch covers over gaping holes" },
            { id: "b", text: "Connecting a spare electric pump stored under the chartroom floor" },
            { id: "c", text: "Continuous hand-pumping by Larry Vigil and Herb Seigler" },
            { id: "d", text: "Abandoning the yacht in lifeboats immediately" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "The crew stayed aboard, patched the starboard holes with canvas, rigged a spare electric pump, and pumped relentlessly (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Seven-year-old Suzanne immediately demanded medical attention for her swollen head bump so her father would turn back.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Sue hid the severity of her injuries (later needing 6 minor operations) saying she didn't want to worry her father while he was saving them all.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Discovering Tut: the Saga Continues",
      description:
        "Hornbill Prose Ch. 3 — A.R. Williams on King Tutankhamun's tomb discovery (1922) and the 2005 forensic CT scan revealing Egypt's 18th Dynasty mystery.",
      htmlContent: `
        <h2>1. Historical Background & Archaeological Shift</h2>
        <p><strong>King Tutankhamun</strong> was the last heir of Egypt's powerful 18th Dynasty, dying as a teenager over 3,300 years ago. On <strong>5 January 2005</strong>, Tut became the first mummy to undergo a high-resolution <strong>CT scan</strong> (1,700 digital X-rays) led by Zahi Hawass.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Contrast: 1922 Treasure Hunt vs 2005 Forensic Science</span>
          <ul>
            <li><strong>Howard Carter (1922):</strong> Focused on gold treasures; when hardened ritual resins cemented Tut's body to the solid gold coffin bottom, Carter's men <em>chiselled away</em> the joints to free the mummy.</li>
            <li><strong>Modern Archaeology (1968 X-ray &amp; 2005 CT):</strong> Focuses less on treasure and more on forensic clues—discovering a missing breastbone/front ribs (1968), reconstructing 3D scans, and ruling out blunt-head murder while probing a broken thigh bone.</li>
          </ul>
        </div>
        <h2>2. Amarna Dynasty Timeline</h2>
        <table>
          <thead>
            <tr>
              <th>Pharaoh</th>
              <th>Key Action / Reign</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Amenhotep III</td>
              <td>Ruled peacefully at the height of 18th Dynasty wealth</td>
            </tr>
            <tr>
              <td>Amenhotep IV (Akhenaten)</td>
              <td>Shocked Egypt by worshipping sun-disk <em>Aten</em>, smashing <em>Amun</em> images, shifting capital to Akhetaten</td>
            </tr>
            <tr>
              <td>Smenkhkare</td>
              <td>Mysterious brief ruler before Tut</td>
            </tr>
            <tr>
              <td>Tutankhaten &rarr; Tutankhamun</td>
              <td>Restored old worship of Amun; died unexpectedly after ~9 years</td>
            </tr>
          </tbody>
        </table>
        <h2>3. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why did Howard Carter have to chisel Tut's mummy?</span>
          <p>The ritual burial resins had hardened over millennia, cementing Tut to the bottom of his solid gold coffin. Neither Egyptian sun heat (149&deg;F) nor solvents loosened them, leaving Carter afraid thieves would destroy the body for gold if left intact.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Significance of Botanical Clues in the Coffin</span>
          <p>Garlands of willow, olive leaves, wild celery, lotus petals, and cornflowers indicated Tut was buried in <strong>March or April</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "What startling discovery was made in 1968 when an anatomy professor X-rayed King Tut's mummy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A hidden golden dagger inside the skull" },
            { id: "b", text: "His breastbone and front ribs were missing" },
            { id: "c", text: "He was actually over 60 years old" },
            { id: "d", text: "The mummy belonged to Akhenaten" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "In 1968, an anatomy professor X-rayed the mummy and revealed that beneath the resin caking his chest, his breastbone and front ribs were missing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately describe Amenhotep IV (Akhenaten)?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "He promoted the worship of Aten, the sun disk" },
            { id: "b", text: "He attacked Amun, smashing his images and closing temples" },
            { id: "c", text: "He moved the religious capital from Thebes to Akhetaten" },
            { id: "d", text: "He discovered Tut's tomb in 1922" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Ray Johnson described Akhenaten's reign as 'wacky' for upending Amun worship, shifting to Aten, and relocating the capital (Howard Carter discovered the tomb in 1922; d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: After the 2005 CT scan, Zahi Hawass reported that no serious damage had occurred to the mummy during the scanning process.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Hawass smiled visibly relieved and remarked, 'Nothing had gone seriously wrong. I didn't sleep last night, not for a second.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Ailing Planet: the Green Movement's Role",
      description:
        "Hornbill Prose Ch. 4 — Nani Palkhivala's urgent ecological essay on sustainable development, four biological systems, and intergenerational stewardship.",
      htmlContent: `
        <h2>1. Context & Holistic Ecological Shift</h2>
        <p>Published in <em>The Indian Express</em> (1994), jurist Nani Palkhivala examines how the Green Movement (1972) shifted humanity from a mechanistic worldview to a <strong>holistic ecological view</strong>—treating Earth itself as a living, ailing patient.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Ecological Concepts & Quotations</span>
          <ul>
            <li><strong>Sustainable Development (Brundtland, 1987):</strong> Development that meets present needs without compromising future generations' ability to meet theirs.</li>
            <li><strong>Lusaka Zoo Cage Notice:</strong> Mirror labelled <em>"The world's most dangerous animal"</em>—reminding humanity of its destructive monopoly.</li>
            <li><strong>Margaret Thatcher's Principle:</strong> <em>"No generation has a freehold on this earth. All we have is a life tenancy—with a full repairing lease."</em></li>
            <li><strong>Lester Brown's Four Biological Systems:</strong> Fisheries, Forests, Grasslands, and Croplands—all currently being harvested beyond sustainable yields.</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions & Writing Focus</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why does Palkhivala say "forests precede mankind; deserts follow"?</span>
          <p>Ancient forests existed long before human civilization, yet reckless deforestation turns fertile ecosystems into barren wastelands and deserts—costing India ~3.7 million acres of forest annually at that time.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Role of Article 48A & Population Control</span>
          <p>Article 48A of the Indian Constitution mandates the State to protect and improve the environment and safeguard forests and wildlife. Palkhivala warns that rapid population growth nullifies economic gains unless checked by education, health, and rising incomes.</p>
        </div>
      `,
      questions: [
        {
          text: "Which four principal biological systems of the Earth are identified by Lester R. Brown in 'The Global Economic Prospect'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Oceans, Mountains, Rivers, Deserts" },
            { id: "b", text: "Fisheries, Forests, Grasslands, Croplands" },
            { id: "c", text: "Coal, Petroleum, Solar, Wind" },
            { id: "d", text: "Atmosphere, Hydrosphere, Lithosphere, Biosphere" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Lester Brown points out four biological systems—fisheries, forests, grasslands, and croplands—that form the foundation of the global economic system.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements reflect Nani Palkhivala's arguments in 'The Ailing Planet'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Humans are trustees/partners of Earth rather than absolute owners" },
            { id: "b", text: "Article 48A of India's Constitution mandates environmental protection" },
            { id: "c", text: "Development itself is the best contraceptive when it spreads education and health" },
            { id: "d", text: "Laws in India are strictly enforced without any gap between legislation and practice" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Palkhivala highlights trusteeship (a), Article 48A (b), and development as the best contraceptive (c), while explicitly lamenting that laws in India are rarely respected or enforced (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In the Lusaka zoo in Zambia, a cage with a mirror displays the sign 'The world's most dangerous animal'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. The mirror confronts the human visitor as the world's most dangerous animal.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Adventure",
      description:
        "Hornbill Prose Ch. 5 — Jayant Narlikar's brilliant science-fiction tale blending Maratha history, Catastrophe Theory, and quantum parallel realities.",
      htmlContent: `
        <h2>1. Genre, Author & Central Concept</h2>
        <p>Written by renowned astrophysicist <strong>Jayant Narlikar</strong>, <em>The Adventure</em> asks a tantalizing "What if?": What if the Marathas had won the <strong>Third Battle of Panipat (1761)</strong>? Historian Prof. Gangadharpant Gaitonde experiences a two-day transition into a parallel timeline after a collision with a truck.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Worlds Compared & Scientific Theories</span>
          <ul>
            <li><strong>Gaitonde's Alternate Bombay:</strong> East India Company still operated only in coastal pockets (Bombay, Calcutta, Madras); Victoria Terminus had <em>Greater Bombay Metropolitan Railway</em>; the Peshwas &amp; Mughal figurehead led an independent, democratic, technologically proud India!</li>
            <li><strong>Bhausahebanchi Bakhar (Turning Point):</strong> A bullet brushed past Vishwasrao's ear instead of killing him, rallying Bhausaheb and Maratha troops to crush Abdali!</li>
            <li><strong>Rajendra Deshpande's Two Scientific Explanations:</strong> (1) <strong>Catastrophe Theory</strong> (a tiny trigger flips a system to a wholly different state) and (2) <strong>Quantum Indeterminacy / Many-Worlds</strong> (observer's mind makes a transition between coexisting parallel realities via the torn <em>Bakhar</em> page in his pocket!).</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why did Gaitonde walk off Azad Maidan and vow never to preside again?</span>
          <p>Habitually expecting to chair the 1000th seminar in his timeline, he found an empty presidential chair on Azad Maidan. When he walked onto the stage to occupy it, the hostile crowd pelted him with tomatoes and eggs because Bombay audiences had abolished ceremonial chairpersons—prompting his later refusal to preside at Panipat.</p>
        </div>
      `,
      questions: [
        {
          text: "In the alternate history encountered by Professor Gaitonde, which crucial event altered the outcome of the Third Battle of Panipat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ahmad Shah Abdali fell ill before the battle" },
            { id: "b", text: "The bullet brushed past Vishwasrao's ear instead of killing him" },
            { id: "c", text: "The British intervened on the Maratha side" },
            { id: "d", text: "The battle was fought in Bombay instead of Panipat" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "In Bhausahebanchi Bakhar (page found in Gaitonde's pocket), Vishwasrao narrowly survived the shot, boosting Maratha morale to victory.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which two scientific ideas does Rajendra Deshpande invoke to explain Gaitonde's strange experience?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Catastrophe Theory" },
            { id: "b", text: "Lack of determinism in Quantum Theory (coexisting realities)" },
            { id: "c", text: "Archimedes' Principle" },
            { id: "d", text: "Kepler's Third Law" },
          ],
          correctAnswers: ["a", "b"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Rajendra uses Catastrophe Theory (small bifurcations causing massive divergence) and Quantum non-determinism (branching realities) to rationalize Gaitonde's transition.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In the parallel Bombay, Victoria Terminus was run by the British Imperial Railway.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Gaitonde saw 'Greater Bombay Metropolitan Railway' and Anglo-Indian/British staff alongside Union Jack flags only within the tiny Bombay lease area.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Silk Road",
      description:
        "Hornbill Prose Ch. 6 — Nick Middleton's vivid travelogue across the Tibetan plateau to Mount Kailash to complete the sacred kora.",
      htmlContent: `
        <h2>1. Journey Overview & Setting</h2>
        <p>Geographer <strong>Nick Middleton</strong> chronicles his arduous journey from <strong>Ravu</strong> across high-altitude Tibetan passes (5,210 m) via <strong>Hor</strong> and <strong>Darchen</strong> toward <strong>Mount Kailash</strong> to complete the <em>kora</em> (circumambulation).</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Characters, Contrasts & Motifs</span>
          <ul>
            <li><strong>Lhamo:</strong> Presented Middleton a warm full-sleeved sheepskin coat (<em>drokba</em> coat) for the freezing journey.</li>
            <li><strong>Tsetan:</strong> Dependable, cheerful Tibetan driver who navigates icy tracks by throwing dirt on snow and drops the author at Darchen before returning to Lhasa.</li>
            <li><strong>Hor vs Lake Manasarovar:</strong> Middleton is shocked by Hor—a grim, dusty town strewn with refuse beside the revered sacred lake, contrasting sharply with romantic accounts by Ekai Kawaguchi and Sven Hedin.</li>
            <li><strong>Norbu:</strong> A Tibetan academic from Beijing writing papers on the Kailash <em>kora</em>; equally unathletic and pragmatic, he becomes Middleton's ideal companion after Tsetan leaves.</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — High-Altitude Ordeal in Darchen</span>
          <p>Suffering from severe cold and blocked nostrils at 4,760 m, Middleton could not breathe lying down and feared he would suffocate if he fell asleep—until a Tibetan doctor at Darchen medical college diagnosed altitude-aggravated cold and gave him a five-day herbal course that cured him overnight.</p>
        </div>
      `,
      questions: [
        {
          text: "Why did Middleton feel relieved upon meeting Norbu at Darchen's cafe?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Norbu offered to drive him back to Ravu" },
            { id: "b", text: "Norbu spoke English, was an academic planning the Kailash kora, and had no illusions of fast trekking" },
            { id: "c", text: "Norbu gave him a sheepskin coat" },
            { id: "d", text: "Norbu was a Tibetan medical doctor" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Middleton dreaded doing the kora alone and disliked devout pilgrims who prostrated the whole way; Norbu was an English-speaking Beijing researcher equally keen to hire yaks and take it steadily.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately reflect Nick Middleton's travelogue 'Silk Road'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Tibetan mastiffs were fierce guard dogs bred in nomadic black tents" },
            { id: "b", text: "Hor was described as a grim, miserable, dusty place with accumulated refuse" },
            { id: "c", text: "Lhamo gifted the author a warm sheepskin coat as a farewell present" },
            { id: "d", text: "Middleton completed the kora during peak summer tourist season" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Middleton arrived in early spring BEFORE the pilgrimage season began, finding Darchen almost empty of pilgrims (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Tsetan accompanied Nick Middleton on foot all the way around Mount Kailash.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Once the author recovered in Darchen, Tsetan drove back to Lhasa (saying as a Buddhist it wouldn't matter if the author died, though bad for business!).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "A Photograph",
      description:
        "Hornbill Poem 1 — Shirley Toulson's elegy contrasting human transience with nature's permanence across three chronological stages.",
      htmlContent: `
        <h2>1. Poet, Structure & Core Theme</h2>
        <p><strong>Poet:</strong> Shirley Toulson. Looking at a cardboard snapshot of her 12-year-old mother paddling in the sea with cousins Betty and Dolly, the poet reflects on <strong>time, aging, nostalgia, and unspeakable grief</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Three Temporal Stages & Poetic Devices</span>
          <ul>
            <li><strong>Stage 1 (Childhood Snapshot):</strong> Mother (~12 yrs) stands smiling at the uncle's camera, flanked by Betty and Dolly.</li>
            <li><strong>Stage 2 (20–30 Years Later):</strong> Mother laughs fondly at the photo's beach outfits—her laughter is now the poet's past!</li>
            <li><strong>Stage 3 (Present Grief):</strong> Mother has been dead nearly as many years as she lived (~12 years); only "silence silences" remains.</li>
            <li><strong>Devices:</strong> <strong>Transferred Epithet</strong> (<em>"terribly transient feet"</em>), <strong>Oxymoron</strong> (<em>"laboured ease of loss"</em>), <strong>Alliteration</strong> (<em>"terribly transient", "silence silences"</em>).</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Explain "Both wry with the laboured ease of loss"</span>
          <p>For the mother, her carefree beach childhood was lost; for the poet, her mother's warm laughter is lost. Both bear their irreversible losses with an ironic mixture of painful effort and resigned acceptance (oxymoron: <em>laboured ease</em>).</p>
        </div>
      `,
      questions: [
        {
          text: "Which poetic device is used in the phrase 'terribly transient feet' in 'A Photograph'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Simile" },
            { id: "b", text: "Transferred Epithet and Alliteration" },
            { id: "c", text: "Onomatopoeia" },
            { id: "d", text: "Hyperbole" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "It is human life (not merely feet) that is 'transient' (Transferred Epithet), and 'terribly transient' repeats the 't' sound (Alliteration).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE about the poem 'A Photograph'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The sea appears to have changed less than the human figures" },
            { id: "b", text: "'Laboured ease' is an example of an oxymoron" },
            { id: "c", text: "The poet's mother was roughly twelve years old in the photo" },
            { id: "d", text: "The poet feels joyful relief talking extensively about her mother's death" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "The poet concludes 'There is nothing to say at all. Its silence silences'—signifying speechless grief, not joyful talk (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The camera snapshot was taken by the poet Shirley Toulson herself.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Her mother's uncle took the photograph before the poet was born.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Laburnum Top",
      description:
        "Hornbill Poem 2 — Ted Hughes' vivid nature poem on how a mother goldfinch transforms a silent autumn tree into a vibrant engine of life.",
      htmlContent: `
        <h2>1. Poet & Imagery Progression</h2>
        <p><strong>Poet:</strong> Ted Hughes. On a silent September afternoon, a yellowing Laburnum tree stands motionless until a <strong>goldfinch</strong> arrives to feed her young—igniting movement, sound, and vitality before vanishing into the infinite sky.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Poetic Devices & Symbolism</span>
          <ul>
            <li><strong>Simile:</strong> <em>"sleek as a lizard"</em> (swift, cautious movement of the bird).</li>
            <li><strong>Metaphor:</strong> <em>"engine of her family"</em> (she fuels and powers the nestlings); <em>"barred face identity mask"</em> (black-striped head hidden behind yellow leaves).</li>
            <li><strong>Personification &amp; Onomatopoeia:</strong> <em>"whole tree trembles and thrills"</em>; <em>"chitterings, trillings, whistle-chirrup"</em>.</li>
            <li><strong>Symbiosis:</strong> The Laburnum's toxic seeds deter predators, sheltering the nest, while the goldfinch brings life and song to the quiet tree.</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why does the poem begin and end in silence?</span>
          <p>The circular structure mirrors nature's brief, electric bursts of maternal activity against a backdrop of autumn stillness—<em>"And the laburnum subsides to empty."</em></p>
        </div>
      `,
      questions: [
        {
          text: "In 'The Laburnum Top', what does Ted Hughes compare the goldfinch to when she enters the thickness of the tree?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A roaring lion" },
            { id: "b", text: "A lizard (sleek, alert, and abrupt)" },
            { id: "c", text: "A falling leaf" },
            { id: "d", text: "A silver arrow" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Hughes writes: 'Then sleek as a lizard, and alert, and abrupt, / She enters the thickness...'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which poetic devices appear in 'The Laburnum Top'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Simile ('sleek as a lizard')" },
            { id: "b", text: "Metaphor ('engine of her family')" },
            { id: "c", text: "Alliteration ('September sunlight', 'tree trembles')" },
            { id: "d", text: "Strict heroic couplet rhyme scheme (AA BB CC)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "The poem uses free verse (no strict rhyming couplets; d false), enriched by simile, metaphor, personification, onomatopoeia, and alliteration.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The Laburnum tree leaves are yellowing and its seeds have fallen because it is September (autumn).",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. 'A few leaves yellowing, all its seeds fallen' describes the autumn afternoon setting.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Voice of the Rain",
      description:
        "Hornbill Poem 3 — Walt Whitman's personified dialogue with the rain, comparing the hydrological cycle to the cyclical journey of poetry and song.",
      htmlContent: `
        <h2>1. Poet & Central Parallelism</h2>
        <p><strong>Poet:</strong> Walt Whitman. Asking the falling shower <em>"And who art thou?"</em>, the poet receives a surprising reply: <em>"I am the Poem of Earth"</em>—revealing the eternal cyclic renewal of both rain and creative art.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Rain Cycle vs Song Cycle (Core Metaphor)</span>
          <ul>
            <li><strong>Origin:</strong> Rain rises unseen (impalpable) as vapour from land and bottomless sea to heaven, forms clouds, and descends to bathe droughts and nurture latent seeds.</li>
            <li><strong>Song (Parenthetical Coda):</strong> Similarly, a song rises from its birthplace (the poet's heart), wanders into the world—<em>"reck'd or unreck'd"</em> (noticed or ignored)—and returns enriched with love to its creator.</li>
            <li><strong>Devices:</strong> <strong>Personification</strong> (rain speaks), <strong>Metaphor</strong> (<em>"Poem of Earth"</em>), <strong>Hyperbole</strong> (<em>"bottomless sea"</em>).</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Explain "I give back life to my own origin"</span>
          <p>Rainwater originates from the Earth (land and oceans) and returns as rain to cleanse, nourish seeds, and sustain Earth's life—making Earth pure and beauteous.</p>
        </div>
      `,
      questions: [
        {
          text: "In Walt Whitman's 'The Voice of the Rain', what does the rain call itself?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The tears of clouds" },
            { id: "b", text: "The Poem of Earth" },
            { id: "c", text: "The breath of the wind" },
            { id: "d", text: "The jewel of the sky" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The rain answers: 'I am the Poem of Earth, said the voice of the rain.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements capture the meaning of the last two bracketed lines about 'song'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Like rain, a song originates from the poet's heart and returns with love" },
            { id: "b", text: "'Reck'd or unreck'd' means whether appreciated or ignored by listeners" },
            { id: "c", text: "Both rain and poetry perform a purifying, life-giving cycle" },
            { id: "d", text: "The song stops forever once it leaves the singer's lips" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "The song wanders and returns duly with love to its birthplace, fulfilling its cycle regardless of recognition (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The phrase 'impalpable' describes rain vapour that cannot be touched or seen clearly as it rises.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Impalpable means incapable of being felt by touch (invisible water vapour rising into the sky).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Childhood",
      description:
        "Hornbill Poem 4 — Markus Natten's reflective inquiry into when and where innocence vanishes into rationalism, awareness of hypocrisy, and individuality.",
      htmlContent: `
        <h2>1. Poet & Three Turning Points of Growing Up</h2>
        <p><strong>Poet:</strong> Markus Natten. Through a recurring refrain (<em>"When did my childhood go?"</em>), the poet traces three milestones marking the end of naive childhood—before concluding <em>where</em> it went.</p>
        <table>
          <thead>
            <tr>
              <th>Stanza</th>
              <th>Milestone Discovered</th>
              <th>Concept Highlighted</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Stanza 1</td>
              <td>Age eleven: realized Hell and Heaven cannot be found in Geography</td>
              <td><strong>Rationalism</strong></td>
            </tr>
            <tr>
              <td>Stanza 2</td>
              <td>Saw adults preached of love yet failed to act lovingly</td>
              <td><strong>Hypocrisy of adults</strong></td>
            </tr>
            <tr>
              <td>Stanza 3</td>
              <td>Discovered his mind belonged to himself alone, producing independent thoughts</td>
              <td><strong>Individuality</strong></td>
            </tr>
            <tr>
              <td>Stanza 4</td>
              <td><em>"Where did my childhood go? ... hidden in an infant's face."</em></td>
              <td>Childhood survives only in innocent infants</td>
            </tr>
          </tbody>
        </table>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Shift from "When" to "Where" in the Final Stanza</span>
          <p>After failing to pinpoint a single date, the poet accepts that childhood has passed and asks <em>where</em> it resides—finding its pure image still alive in the innocent face of an infant.</p>
        </div>
      `,
      questions: [
        {
          text: "In Markus Natten's 'Childhood', what three realizations correspond to the loss of childhood?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Hell and Heaven could not be located in Geography (Rationalism)" },
            { id: "b", text: "Adults preached love but did not act lovingly (Hypocrisy)" },
            { id: "c", text: "His mind was truly his own to think independently (Individuality)" },
            { id: "d", text: "Winning an athletic trophy at school" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Stanzas 1, 2, and 3 highlight rationalism (a), adult hypocrisy (b), and independent individuality (c).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "According to the final stanza, where did the poet conclude his childhood had gone?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To a distant foreign country" },
            { id: "b", text: "To some forgotten place, hidden in an infant's face" },
            { id: "c", text: "Into his old schoolbooks" },
            { id: "d", text: "Back to Heaven" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "He concludes: 'It went to some forgotten place, / That's hidden in an infant's face, / That's all I know.'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: The poet celebrates discovering his independent mind in Stanza 3 as a sign of developing individuality.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Realizing his mind produced thoughts not controlled by others marks intellectual independence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Father to Son",
      description:
        "Hornbill Poem 5 — Elizabeth Jennings' poignant dramatic monologue exploring the generation gap, emotional alienation, and longing for reconciliation.",
      htmlContent: `
        <h2>1. Poet & Central Theme</h2>
        <p><strong>Poet:</strong> Elizabeth Jennings. Though father and son live under the same roof for years, they speak like strangers—exposing universal parental helplessness across the <strong>generation gap</strong>.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Metaphors & Emotional Arc</span>
          <ul>
            <li><strong>"The seed I spent or sown it where / The land is his and none of mine?"</strong> — Father feels he nurtured his son, yet the son grew into an alien world the father cannot enter.</li>
            <li><strong>Prodigal Son Allusion:</strong> Father wishes the son would return home rather than build a separate world, even willing to forgive and turn sorrow into new love.</li>
            <li><strong>Final Stanza Shift:</strong> Father realizes <em>both</em> are at fault (<em>"We both must live on the same globe and the same land"</em>) and share an unspoken desire to forgive each other.</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why do father and son extend an "empty hand"?</span>
          <p>Both genuinely long for reconciliation and forgiveness, yet pride, silence, and emotional awkwardness leave them unable to communicate openly—so their longing remains unfulfilled.</p>
        </div>
      `,
      questions: [
        {
          text: "What is the central theme of Elizabeth Jennings' poem 'Father to Son'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Financial disputes over inheritance" },
            { id: "b", text: "Generation gap, lack of communication, and longing for reconciliation" },
            { id: "c", text: "Celebration of travelling abroad" },
            { id: "d", text: "Praise of childhood freedom" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The poem articulates a father's anguish over emotional estrangement from his grown son despite sharing the same house.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements accurately reflect the father's feelings in the poem?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "He knows nothing of his son despite living together for years" },
            { id: "b", text: "He regrets that anger often grows out of his grief" },
            { id: "c", text: "He desires to forgive his son and rebuild their bond" },
            { id: "d", text: "He refuses to ever speak to his son again" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "The father admits estrangement (a), notes anger rising from grief (b), and longs to forgive (c), never shutting the door permanently (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: In 'Father to Son', the silence surrounding father and son shows complete mutual indifference with no desire to reconcile.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Both feel deep sorrow and long for something to forgive, extending an 'empty hand'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Summer of the Beautiful White Horse",
      description:
        "Snapshots Ch. 1 — William Saroyan's charming Armenian-American tale of Mourad, Aram, and the Garoghlanian tribe's unshakable honour.",
      htmlContent: `
        <h2>1. Author, Characters & Core Conflict</h2>
        <p><strong>Author:</strong> William Saroyan. Nine-year-old Aram narrates how his eccentric 13-year-old cousin Mourad—considered heir to Uncle Khosrove's "crazy streak"—arrives at dawn on a magnificent stolen white horse belonging to farmer John Byro.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Characters & Ethical Dilemma</span>
          <ul>
            <li><strong>Garoghlanian Tribe:</strong> Famous for eleven centuries for extreme poverty yet absolute <strong>honesty</strong>—never stealing or taking advantage of anyone.</li>
            <li><strong>Aram's Rationalization:</strong> Stealing a horse just to ride wasn't "stealing" like stealing money—until they realized they had kept it too long!</li>
            <li><strong>Uncle Khosrove:</strong> Impatient, booming giant whose catchphrase <em>"It is no harm; pay no attention to it"</em> serves as comic relief.</li>
            <li><strong>John Byro's Wisdom:</strong> Recognizes his horse tooth-for-tooth in the boys' hands, yet refuses to accuse them out of respect for their family's reputation—calling it the <em>"twin of my horse"</em>. Shamed by his trust, the boys return it silently the next dawn!</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — What made the boys return the horse—fear or conscience?</span>
          <p><strong>Conscience!</strong> John Byro explicitly declared he wouldn't suspect Garoghlanian boys even if his own eyes recognized the horse. His trust pricked their tribal pride, leading them to return the horse healthier and better-tempered than before.</p>
        </div>
      `,
      questions: [
        {
          text: "What was the hallmark reputation of the Garoghlanian tribe for eleven centuries?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Immense wealth and palaces" },
            { id: "b", text: "Uncompromising honesty despite extreme poverty" },
            { id: "c", text: "Horse racing champions" },
            { id: "d", text: "Travelling merchants" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "First honest, then proud—no member of the Garoghlanian family could ever be a thief.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE about Mourad in 'The Summer of the Beautiful White Horse'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "He had a special understanding ('a way') with animals like horses, dogs, and injured birds" },
            { id: "b", text: "He was considered the natural descendant of Uncle Khosrove's crazy streak" },
            { id: "c", text: "He returned John Byro's horse silently at dawn after meeting Byro" },
            { id: "d", text: "He planned to sell the horse at the market for profit" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Mourad had a gift with animals (a), shared Khosrove's spirited streak (b), and returned the horse quietly (c). Selling it was never his intent (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: Farmer John Byro had the boys arrested as soon as he examined the horse's teeth.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Byro refused to call his suspicious eyes right over his faith in the family's honesty, diplomatically calling it the 'twin' of his horse.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "The Address",
      description:
        "Snapshots Ch. 2 — Marga Minco's poignant post-WWII narrative of loss, memory, and liberation from clinging to past possessions.",
      htmlContent: `
        <h2>1. Historical Setting & Narrative Arc</h2>
        <p><strong>Author:</strong> Marga Minco. Set in post-World War II Holland, a young Jewish survivor returns to <strong>46 Marconi Street</strong> to recover family heirlooms left with Mrs. Dorling during the Nazi occupation—only to discover objects lose their soul without the loved ones who once used them.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Visits to 46 Marconi Street</span>
          <ul>
            <li><strong>First Visit:</strong> Mrs. Dorling (wearing the mother's green knitted cardigan!) opens the door a crack, pretends not to recognize her, and turns her away coldly.</li>
            <li><strong>Second Visit:</strong> Admitted by Dorling's 15-year-old daughter, the narrator sits in a stuffy room cluttered with her family's silver cutlery, Hanukkah candle-holder, and burn-marked woollen tablecloth—feeling alienated in the midst of her own past.</li>
            <li><strong>Resolution:</strong> She walks out without waiting for Mrs. Dorling, deciding to <strong>forget the address</strong>—choosing emotional healing over dead possessions.</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why did the narrator decide to forget the address at the end?</span>
          <p>The familiar silver and tablecloth felt tastelessly arranged in a strange, muggy room, painfully reminding her of her dead mother while losing their true value in her cramped rented room. Letting go of the address symbolized moving forward from war trauma.</p>
        </div>
      `,
      questions: [
        {
          text: "How did the narrator confirm on her first visit to 46 Marconi Street that she had reached the right house?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She saw her family nameplate on the gate" },
            { id: "b", text: "Mrs. Dorling was wearing her mother's green knitted cardigan" },
            { id: "c", text: "Mrs. Dorling warmly welcomed her by name" },
            { id: "d", text: "Her mother accompanied her" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Her eyes fell on the green knitted cardigan with faded wooden buttons that her mother had worn—confirming Mrs. Dorling's identity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did the narrator leave 46 Marconi Street without reclaiming her family's belongings on her second visit?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The objects looked strange and oppressive in unfamiliar surroundings" },
            { id: "b", text: "The possessions evoked unbearable pain without her mother" },
            { id: "c", text: "Her small rented room had no space for heavy table-silver and antiques" },
            { id: "d", text: "Mrs. Dorling's daughter threatened to call the police" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "She realized the objects were severed from their lived memory and wouldn't fit her tiny rented room; the daughter was polite and unwitting (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The story 'The Address' is set in the aftermath of World War II.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. It portrays Holocaust survival and post-liberation displacement.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Mother's Day",
      description:
        "Snapshots Ch. 3 — J.B. Priestley's witty one-act play advocating respect, boundaries, and dignity for homemakers through magical personality exchange.",
      htmlContent: `
        <h2>1. Playwright, Genre & Satirical Purpose</h2>
        <p><strong>Playwright:</strong> J.B. Priestley. In this hilarious yet sharp one-act domestic drama, timid, overworked Mrs. Annie Pearson is treated like an unpaid servant by her husband George and children Doris and Cyril—until her bold neighbour <strong>Mrs. Fitzgerald</strong> swaps personalities with her!</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Character Transformations & Conflict</span>
          <ul>
            <li><strong>Mrs. Annie Pearson:</strong> Gentle, anxious, always apologizing and running errands—until inhabited by Fitzgerald's assertive spirit.</li>
            <li><strong>Mrs. Fitzgerald:</strong> Bold, card-reading neighbour who smokes, drinks stout, and refuses to be bossed around—teaching the Pearsons a shock lesson!</li>
            <li><strong>The Shock Treatment:</strong> "New Annie" mocks Doris's shallow boyfriend Charlie Spence, refuses to iron silk, demands an eight-hour workday &amp; weekends off, and reveals to George that his club mates mock him as <em>"Pompy-ompy Pearson"</em>!</li>
            <li><strong>Resolution:</strong> Once the family is humbled, personalities switch back—leaving Annie smilingly firm so she never relapses into servitude.</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why is Mrs. Fitzgerald's parting warning crucial?</span>
          <p>She warns Annie not to go soft or apologize when they switch back, because lasting respect in a family requires firmness and clear personal boundaries.</p>
        </div>
      `,
      questions: [
        {
          text: "What nickname did George Pearson's club acquaintances secretly use behind his back, as revealed by Mrs. Pearson (with Fitzgerald's personality)?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Gentle George" },
            { id: "b", text: "Pompy-ompy Pearson" },
            { id: "c", text: "King of the Club" },
            { id: "d", text: "Bossy Pearson" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "She jolted George's vanity by revealing they called him 'Pompy-ompy Pearson' because they thought him slow and pompous.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which messages does J.B. Priestley convey through the play 'Mother's Day'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Mothers and homemakers deserve appreciation, rest, and equal respect" },
            { id: "b", text: "Blindly indulging family members often breeds ingratitude" },
            { id: "c", text: "Assertiveness and clear boundaries can reform thoughtless behaviour" },
            { id: "d", text: "Children should never be asked to help with household chores" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "The play explicitly encourages family members to share domestic duties and treat the mother with gratitude and fairness (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: At the end of the play, the Pearson family agrees to stay home for a game of rummy and prepare supper together.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Doris and Cyril volunteer to make supper while George cheerfully joins the family rummy game.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "Birth",
      description:
        "Snapshots Ch. 4 — A.J. Cronin's moving medical drama of young Dr. Andrew Manson fighting exhaustion and despair to revive a lifeless newborn.",
      htmlContent: `
        <h2>1. Author, Setting & Dramatic Tension</h2>
        <p><strong>Author:</strong> A.J. Cronin (himself a physician). Set in the Welsh mining town of Blaenelly, newly minted doctor <strong>Andrew Manson</strong>—emotionally bruised from a quarrel with his girlfriend Christine—is summoned past midnight by driller <strong>Joe Morgan</strong> for the birth of his first child after 20 years of marriage.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Medical Dilemma & Resuscitation Breakthrough</span>
          <ul>
            <li><strong>Double Crisis:</strong> After a harrowing delivery at 3:30 a.m., Susan Morgan's pulse fails while the baby is born <strong>limp, white, and apparently stillborn</strong> (asphyxia pallida)!</li>
            <li><strong>Choice of Duty:</strong> Torn between saving the collapsing mother and reviving the limp infant, Andrew stabilizes Susan first, then refuses to accept the nurse's verdict that the baby is dead.</li>
            <li><strong>The Miracle:</strong> Remembering a case from Samaritan, he alternates plunging the infant between <strong>icy cold water and steaming hot water</strong>, then rubs its chest briskly with a rough towel until a sudden gasp—and triumphant cry—fills the room!</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Meaning of "I have done something; oh, God! I've done something real at last"</span>
          <p>Moving beyond dry textbook theory and romantic heartache, Andrew experiences the true nobility of medicine—saving two lives through sheer grit, observation, and perseverance.</p>
        </div>
      `,
      questions: [
        {
          text: "What condition afflicted the newborn baby at delivery, and how did Dr. Andrew Manson revive it?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "High fever; treated with ice packs only" },
            { id: "b", text: "Asphyxia pallida; treated via alternating hot/cold baths and towel chest massage" },
            { id: "c", text: "Broken limb; treated with a splint" },
            { id: "d", text: "Jaundice; treated with sunlight" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Diagnosing asphyxia pallida (white, limp suffocation), Andrew used alternating hot and cold basins plus chest compression with a rough towel.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which statements are TRUE about Dr. Andrew Manson in 'Birth'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "He prioritized stabilizing the collapsing mother (Susan) before tending the baby" },
            { id: "b", text: "He refused to give up even after the midwife placed the baby under the bed thinking it was dead" },
            { id: "c", text: "Joe Morgan and his wife had been married for nearly twenty years expecting their first child" },
            { id: "d", text: "Andrew left Joe Morgan's house early before dawn without checking the baby" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Andrew stayed past 5 a.m. until both mother and child were safe, walking out into the dawn feeling he had finally done something real (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: 'Birth' is an excerpt from A.J. Cronin's famous medical novel 'The Citadel'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. It is adapted from Cronin's 1937 novel 'The Citadel'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "The Tale of Melon City",
      description:
        "Snapshots Ch. 5 — Vikram Seth's mock-heroic verse satire on arbitrary bureaucracy, misplaced justice, and the crowning of a melon as king.",
      htmlContent: `
        <h2>1. Poet, Form & Satirical Target</h2>
        <p><strong>Poet:</strong> Vikram Seth (in rhyming couplets). A supposedly "just and placid" king orders a triumphal arch built—which turns out too low and knocks off his crown! What follows is a hilarious chain of blame-shifting exposing how rigid laws without common sense produce absurdity.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Chain of Blame & Irony</span>
          <ul>
            <li><strong>Blame Chain:</strong> Chief of builders &rarr; Workmen &rarr; Masons (wrong bricks) &rarr; Architect (amended plans!) &rarr; <strong>The King himself</strong> (who made the final amendments!).</li>
            <li><strong>The Noose Test:</strong> When the fickle mob demands <em>someone</em> hang immediately, the noose fits only one neck tall enough—the King's!</li>
            <li><strong>Crowning the Melon:</strong> By custom, the next person to pass the City Gate chooses the new ruler. An idiot passing by answers <em>"A melon"</em> to every question—so the ministers crown a melon and celebrate <em>laissez faire</em>!</li>
          </ul>
        </div>
        <h2>2. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why were the citizens content under a Melon King?</span>
          <p>The citizens prized <strong>Peace and Liberty</strong> above all else; as long as the ruler left them completely undisturbed (<em>laissez-faire</em>), they cared little whether their monarch was a man or a melon—satirizing public apathy toward governance.</p>
        </div>
      `,
      questions: [
        {
          text: "How did the 'just and placid' king end up being hanged by his own royal decree?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He confessed to stealing treasury gold" },
            { id: "b", text: "A tall noose was erected to fit someone, and only the king was tall enough to fit it" },
            { id: "c", text: "The architect tricked him into jumping" },
            { id: "d", text: "A foreign army captured him" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Facing a restless crowd demanding a hanging, the king ordered the noose set up; measured one by one, only the king himself fit the high noose!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which themes are satirized in Vikram Seth's 'The Tale of Melon City'?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Blind adherence to rigid, senseless customs" },
            { id: "b", text: "Passing the buck and bureaucratic cowardice" },
            { id: "c", text: "Fickle mob mentality and public apathy under laissez-faire" },
            { id: "d", text: "The glories of military conquest" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "The verse tale lampoons blind tradition, blame-shifting, mob demands, and passive citizenry (d false).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "True or False: The wise old man summoned by the king advised hanging the arch itself because it was the true culprit.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. The frail, nearly blind 'wisest man' declared the arch must hang because it banged the crown off—until a councillor protested hanging an inanimate arch!",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS11_HINDI: SeedSubjectSpec = {
  name: "Hindi",
  description:
    "NCERT कक्षा 11 हिन्दी (आरोह भाग-1 एवं वितान भाग-1) — गद्य, काव्य, पूरक पाठ्यपुस्तक, अपठित बोध एवं रचनात्मक लेखन (अभिव्यक्ति और माध्यम) का संपूर्ण पाठ्यक्रम।",
  books: [
    {
      title: "Class 11 Hindi Core — Aroh & Vitan Part 1 Complete Study Guide",
      author: "EduPulse Hindi Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "Hindi",
      description:
        "Comprehensive downloadable PDF summary (transliterated & English key notes) covering all 15 Aroh chapters (Premchand, Krishna Sobti, Satyajit Ray, Kabir, Meera, Pash) and 3 Vitan chapters plus Abhivyakti aur Madhyam writing formats.",
      fileName: "class11-hindi-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Aroh Part 1 — Gadya Khand (Ch. 1 - 7)",
          lines: [
            "1. Namak ka Daroga (Premchand): Munshi Vanshidhar's honesty vs Pandit Alopidin's wealth; victory of dharma over dhan.",
            "2. Miyan Nasiruddin (Krishna Sobti): Shabdachitra of 56-roti master nanbai; pride in hereditary craft & lament for lost patronage.",
            "3. Apu ke Saath Dhai Saal (Satyajit Ray): Memoir of Pather Panchali filming challenges—trains, dog Bhulo, rain, and child actors.",
            "4. Vidai-Sambhashan (Balmukund Gupt): Satire on Lord Curzon's farewell, exposing colonial arrogance via Shivshambhu ke Chithe.",
            "5. Galta Loha (Shekhar Joshi): Mohan vs Dhanram—dignity of labour breaking Brahmin-lohar caste barriers.",
            "6. Rajni (Mannu Bhandari): TV script exposing coaching-class corruption and parental/student activism.",
            "7. Jamun ka Ped (Krishan Chander): Dark bureaucratic satire on red-tapism crushing a living poet trapped under a fallen tree.",
          ],
        },
        {
          heading: "Aroh Kavya Khand (Ch. 8 - 15) & Vitan Part 1 (Ch. 16 - 18)",
          lines: [
            "8-9. Kabir & Meera: Nirgun monotheism & critique of ritualism; Meera's selfless Krishna-bhakti defying social norms.",
            "10-15. Ghar ki Yaad (Bhavani Prasad Mishra), Champa Kale Kale Akshar (Trilochan), Gazal (Dushyant Kumar), He Bhookh Mat Machal (Akka Mahadevi), Sabse Khatarnak (Pash), Aao Milkar Bachayen (Nirmala Putul).",
            "16-18. Vitan: Lata Mangeshkar (Kumar Gandharva: gaanpan), Rajasthan ki Rajat Boonden (Anupam Mishra: kui water harvesting), Alo Aandhari (Baby Haldar: resilience & literacy).",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Hindi — Aroh Part 1 (Gadya & Kavya) Unit Exam",
      description:
        "Comprehensive assessment covering all 15 prose and poetry chapters of NCERT Aroh Part 1.",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "नमक का दारोगा",
        "मियाँ नसीरुद्दीन",
        "अपू के साथ ढाई साल",
        "विदाई-संभाषण",
        "गलता लोहा",
        "रजनी",
        "जामुन का पेड़",
        "कबीर के पद",
        "मीरा के पद",
        "घर की याद",
        "चंपा काले-काले अच्छर नहीं चीन्हती",
        "गज़ल (साये में धूप)",
        "हे भूख! मत मचल",
        "सबसे खतरनाक",
        "आओ, मिलकर बचाएँ",
      ],
    },
    {
      title: "Class 11 Hindi — Vitan Part 1 Supplementary Unit Exam",
      description:
        "Assessment covering all 3 chapters of Vitan Part 1: Lata Mangeshkar, Rajasthan ki Rajat Boonden, and Alo Aandhari.",
      durationMinutes: 25,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "भारतीय गायिकाओं में बेजोड़ : लता मंगेशकर",
        "राजस्थान की रजत बूँदें",
        "आलो-आँधारि",
      ],
    },
  ],
  chapters: [
    {
      title: "नमक का दारोगा",
      description:
        "आरोह गद्य खंड पाठ 1 — मुंशी प्रेमचंद की प्रसिद्ध कहानी, जिसमें ईमानदारी और धर्म की धन पर विजय दिखाई गई है।",
      htmlContent: `
        <h2>1. लेखक परिचय एवं कथा-सार</h2>
        <p><strong>लेखक:</strong> मुंशी प्रेमचंद (यथार्थोन्मुख आदर्शवाद)। कहानी के नायक <strong>मुंशी वंशीधर</strong> एक कर्तव्यनिष्ठ नमक दारोगा हैं, जो यमुना पुल पर रात के सन्नाटे में दातागंज के प्रसिद्ध सेठ <strong>पंडित अलोपीदीन</strong> की नमक से लदी गाड़ियों को रोक लेते हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख चरित्र एवं संदेश</span>
          <ul>
            <li><strong>मुंशी वंशीधर:</strong> चालीस हज़ार रुपये की भारी रिश्वत ठुकराकर 'धन के ऊपर धर्म' की रक्षा करते हैं; नौकरी से बर्खास्त होने पर भी झुकते नहीं।</li>
            <li><strong>पंडित अलोपीदीन:</strong> पहले लक्ष्मी के बल पर अदालत को खरीद लेते हैं, परंतु अंततः वंशीधर की अटल ईमानदारी के समक्ष नतमस्तक होकर उन्हें अपनी संपूर्ण जायदाद का स्थायी मैनेजर नियुक्त करते हैं।</li>
          </ul>
        </div>
        <h2>2. महत्वपूर्ण प्रश्नोत्तर एवं भाषा-शैली</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — "नौकरी में ओहदे की ओर ध्यान मत देना, यह तो पीर का मजार है"</span>
          <p>वंशीधर के पिता ने यह स्वार्थी उपदेश दिया था कि ऊपरी आय (रिश्वत) बहता हुआ स्रोत है जिससे बरकत होती है। परंतु वंशीधर ने इस सलाह के विपरीत सत्यनिष्ठा का मार्ग चुना।</p>
        </div>
      `,
      questions: [
        {
          text: "'नमक का दारोगा' कहानी में पंडित अलोपीदीन ने मुंशी वंशीधर को अंत में किस पद पर नियुक्त किया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अदालत का वकील" },
            { id: "b", text: "अपनी सारी जायदाद का स्थायी मैनेजर" },
            { id: "c", text: "नमक विभाग का प्रमुख" },
            { id: "d", text: "मुनीम" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "वंशीधर की ईमानदारी से प्रभावित होकर अलोपीदीन ने उन्हें छह हजार वार्षिक वेतन पर अपनी सारी जायदाद का स्थायी मैनेजर बनाया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मुंशी वंशीधर के चरित्र की प्रमुख विशेषताएँ कौन-सी हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कर्तव्यनिष्ठा और अटल ईमानदारी" },
            { id: "b", text: "स्वाभिमान एवं धर्मप्रियता" },
            { id: "c", text: "रिश्वत के लालच में झुक जाना" },
            { id: "d", text: "निडरता" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "वंशीधर ने चालीस हजार रुपये की रिश्वत को ठुकराया और नौकरी जाने का भय भी नहीं माना।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: 'नमक का दारोगा' कहानी में अंततः धर्म पर धन की विजय होती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। इस कहानी में अंततः धन के ऊपर धर्म (ईमानदारी) की विजय दिखाई गई है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "मियाँ नसीरुद्दीन",
      description:
        "आरोह गद्य खंड पाठ 2 — कृष्णा सोबती का शब्दचित्र, जिसमें छप्पन किस्म की रोटियाँ बनाने वाले खानदानी नानबाई का कला-प्रेम झलकता है।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं चरित्र</h2>
        <p><strong>लेखिका:</strong> कृष्णा सोबती ('हम-हशमत' संग्रह से)। मटियामहल के गढ़ैया मुहल्ले में मियाँ नसीरुद्दीन <strong>नानबाइयों के मसीहा</strong> हैं, जो छप्पन किस्म की रोटियाँ बनाने की खानदानी कला पर गर्व करते हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कला-निष्ठा एवं मर्म</span>
          <ul>
            <li><strong>तलीम की तालीम:</strong> मियाँ मानते हैं कि असली हुनर केवल बातों से नहीं, बल्कि भट्ठी तपाने, बर्तन धोने और सच्ची लगन से आता है।</li>
            <li><strong>सांस्कृतिक पीड़ा:</strong> वे दुखी हैं कि आज पहले जैसे रोटियों के कद्रदान नहीं बचे; आज भारी और मोटी 'तुनकी' जैसी रोटियों का जमाना है।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — मियाँ नसीरुद्दीन को नानबाइयों का मसीहा क्यों कहा गया है?</span>
          <p>क्योंकि वे साधारण नानबाई नहीं थे; वे 56 प्रकार की रोटियाँ पकाने के उस्ताद थे और इसे एक महान कला व खानदानी विरासत के रूप में जीते थे।</p>
        </div>
      `,
      questions: [
        {
          text: "मियाँ नसीरुद्दीन कितने प्रकार की रोटियाँ बनाने के लिए मशहूर थे?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बावन" },
            { id: "b", text: "छप्पन" },
            { id: "c", text: "चौंसठ" },
            { id: "d", text: "बीस" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "वे छप्पन किस्म की रोटियाँ बनाने के इल्म के लिए प्रसिद्ध थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मियाँ नसीरुद्दीन किस प्रकार की रोटी को पापड़ से भी अधिक महीन बताते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बाकरखानी" },
            { id: "b", text: "तुनकी" },
            { id: "c", text: "शीरमाल" },
            { id: "d", text: "ताफ़तान" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मियाँ नसीरुद्दीन तुनकी रोटी की विशेषता बताते हैं कि वह पापड़ से ज्यादा महीन होती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: मियाँ नसीरुद्दीन अपने शागिर्दों को प्रतिदिन चार रुपये मन आटे और चार रुपये मन मैदे की मजदूरी देते थे।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। वे दो रुपये मन आटे की और चार रुपये मन मैदे की मजदूरी देते थे।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "अपू के साथ ढाई साल",
      description:
        "आरोह गद्य खंड पाठ 3 — सत्यजित राय का संस्मरण, जिसमें 'पथेर पांचाली' फिल्म निर्माण के रोचक एवं संघर्षपूर्ण अनुभव दर्ज हैं।",
      htmlContent: `
        <h2>1. संस्मरण का सार एवं फिल्म निर्माण की चुनौतियाँ</h2>
        <p><strong>लेखक:</strong> विश्वविख्यात फिल्मकार सत्यजित राय। कम बजट और नौकरी के साथ छुट्टियों में बनी फिल्म <em>'पथेर पांचाली'</em> की शूटिंग में पूरे ढाई साल लगे।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख घटनाएँ (निरंतरता की समस्या)</span>
          <ul>
            <li><strong>काँस फूलों का मैदान:</strong> आधे दृश्य के बाद कुत्तों ने फूल चर डाले, इसलिए अगले वर्ष की शरद ऋतु तक इंतजार करना पड़ा।</li>
            <li><strong>भूलो कुत्ता एवं श्रीनिवास:</strong> दोनों की आकस्मिक मृत्यु के कारण उनसे मिलते-जुलते दूसरे पात्र (कुत्ता व मनुष्य) ढूँढ़कर अधूरे दृश्य पूरे किए गए।</li>
            <li><strong>रेल का दृश्य:</strong> कोयला कम न पड़े और तीन रेलगाड़ियों के धुएँ का सही शॉट मिले, इसके लिए पूरा दिन इंतजार करना पड़ा।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — साउंड रिकॉर्डिस्ट भूपेन बाबू क्यों घबरा गए?</span>
          <p>बारिश के दृश्य की शूटिंग के बाद, साउंड वाले कमरे में साँप निकल आया—जिसे लोग 'वास्तुसर्प' मानकर मारने से रोक रहे थे।</p>
        </div>
      `,
      questions: [
        {
          text: "सत्यजित राय ने 'अपू के साथ ढाई साल' संस्मरण में किस फिल्म के निर्माण के अनुभव साझा किए हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अपराजितो" },
            { id: "b", text: "पथेर पांचाली" },
            { id: "c", text: "चारुलता" },
            { id: "d", text: "शतरंज के खिलाड़ी" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "यह संस्मरण उनकी पहली विश्वप्रसिद्ध बांग्ला फिल्म 'पथेर पांचाली' (1955) की शूटिंग से जुड़ा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "फिल्म निर्माण में सत्यजित राय को किन समस्याओं का सामना करना पड़ा?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आर्थिक अभाव के कारण रुक-रुक कर शूटिंग करना" },
            { id: "b", text: "भूलो कुत्ते और श्रीनिवास पात्र के अभिनेता की मृत्यु" },
            { id: "c", text: "पशुओं द्वारा काँस के फूल खा जाना" },
            { id: "d", text: "विदेशी स्टूडियो का न मिलना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "शूटिंग पूरी तरह भारत के गाँवों में प्राकृतिक परिवेश में हुई थी, विदेशी स्टूडियो की समस्या नहीं थी (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: भूलो कुत्ते की मृत्यु के बाद उसका शेष दृश्य किसी अन्य कुत्ते से पूरा नहीं किया जा सका।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। गाँव से बिल्कुल वैसा ही दिखने वाला दूसरा कुत्ता खोजकर भात फेंकने वाला दृश्य बड़ी कुशलता से पूरा किया गया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "विदाई-संभाषण",
      description:
        "आरोह गद्य खंड पाठ 4 — बालमुकुंद गुप्त का 'शिवशंभु के चिट्ठे' से लिया गया व्यंग्य निबंध, जो लॉर्ड कर्जन के शासन पर तीखा कटाक्ष करता है।",
      htmlContent: `
        <h2>1. व्यंग्य एवं ऐतिहासिक पृष्ठभूमि</h2>
        <p><strong>लेखक:</strong> बालमुकुंद गुप्त ('शिवशंभु के चिट्ठे')। यह पाठ ब्रिटिश वायसराय <strong>लॉर्ड कर्जन</strong> के भारत से विदा होने के प्रसंग पर लिखा गया तीखा राजनीतिक व्यंग्य है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख व्यंग्य बिंदु</span>
          <ul>
            <li><strong>बिछुड़न की करुणा:</strong> भारत में पशु-पक्षी तक बिछड़ते समय दुखी होते हैं (शिवशंभु की दो गायों का प्रसंग), परंतु कर्जन के जाने पर किसी की आँख में आँसू नहीं हैं।</li>
            <li><strong>ज़िद और बंग-भंग:</strong> आठ करोड़ भारतीयों की प्रार्थना ठुकराकर कर्जन ने बंगाल का विभाजन किया और एक फौजी अफसर की नियुक्ति न होने पर इस्तीफा दे दिया।</li>
            <li><strong>नादिरशाही से तुलना:</strong> नादिरशाह भी आसिफजाह के तलवार गले में डालते ही मान गया, परंतु कर्जन उससे भी अधिक जिद्दी निकला!</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — कर्जन को इस्तीफा क्यों देना पड़ा?</span>
          <p>क्योंकि वे अपनी मनपसंद का एक फौजी अफसर (किचनर विवाद में मनचाहा सदस्य) काउंसिल में नहीं रख पाए और क्रोध में इस्तीफा देकर स्वयं ही अपने जाल में फँस गए।</p>
        </div>
      `,
      questions: [
        {
          text: "'विदाई-संभाषण' किस प्रसिद्ध व्यंग्य संग्रह का अंश है और किस वायसराय को संबोधित है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शिवशंभु के चिट्ठे — लॉर्ड कर्जन" },
            { id: "b", text: "भारत दुर्दशा — लॉर्ड रिपन" },
            { id: "c", text: "रंगभूमि — लॉर्ड डलहौजी" },
            { id: "d", text: "प्रेमाश्रम — लॉर्ड माउंटबेटन" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "बालमुकुंद गुप्त ने 'शिवशंभु के चिट्ठे' के माध्यम से लॉर्ड कर्जन के अहंकारी शासन पर व्यंग्य किया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "लेखक के अनुसार लॉर्ड कर्जन के शासन की मुख्य गलतियाँ कौन-सी थीं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आठ करोड़ प्रजा की इच्छा के विरुद्ध बंगाल विभाजन करना" },
            { id: "b", text: "अंधाधुंध धन व्यय एवं दिखावटी दिल्ली दरबार" },
            { id: "c", text: "अहंकार और जिद में जनहित की उपेक्षा" },
            { id: "d", text: "भारतीय भाषाओं का पूर्ण विकास करना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "बंग-भंग, फिजूलखर्ची व हठधर्मिता कर्जन के कुशासन के प्रतीक थे (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: शिवशंभु की बलवती गाय के चले जाने पर दुर्बल गाय ने खूब चारा खाकर खुशी मनाई।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। मार खाने के बावजूद वह दुर्बल गाय भी बिछड़ने के दुख में सारा दिन सूँघा तक नहीं—भूखी खड़ी रही।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "गलता लोहा",
      description:
        "आरोह गद्य खंड पाठ 5 — शेखर जोशी की कहानी, जो जातिगत अहंकार को पिघलाकर श्रम और मानवीय संवेदना की प्रतिष्ठा करती है।",
      htmlContent: `
        <h2>1. कहानी का सार एवं प्रतीकात्मक शीर्षक</h2>
        <p><strong>लेखक:</strong> शेखर जोशी। पुरोहित वंशीधर का मेधावी पुत्र <strong>मोहन</strong> परिस्थितियोंवश शहर में रमेश के घर नौकर बनकर रह जाता है। गाँव लौटकर वह अपने बचपन के सहपाठी लोहार <strong>धनराम</strong> की भट्ठी पर पहुँचता है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">शीर्षक 'गलता लोहा' की सार्थकता</span>
          <ul>
            <li>जहाँ एक ओर भट्ठी में तपकर लोहा गलता और सही आकार लेता है, वहीं दूसरी ओर पुरोहित कुल का मोहन स्वयं घन (हथौड़ा) चलाकर लोहे की छड़ को गोल मोड़ देता है—यह दृश्य <strong>जातिगत अभिमान और झूठी श्रेष्ठता के पिघलने</strong> का प्रतीक है।</li>
            <li>मास्टर त्रिलोक सिंह का वर्ग-भेद: मोहन को मॉनिटर बनाना और धनराम को <em>"तेरे दिमाग में तो लोहा भरा है रे"</em> कहकर अपमानित करना।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — धनराम को मोहन के व्यवहार पर आश्चर्य क्यों हुआ?</span>
          <p>गाँव की जाति-व्यवस्था में ब्राह्मण पुत्र का लोहार की भाँक पर बैठकर लोहा पीटना अकल्पनीय था, परंतु मोहन की आँखों में एक कुशल कारीगर की चमक थी—जाति का संकोच नहीं।</p>
        </div>
      `,
      questions: [
        {
          text: "'गलता लोहा' कहानी में किस सामाजिक बुराई पर प्रहार किया गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दहेज प्रथा" },
            { id: "b", text: "जातिगत भेदभाव और श्रम की अवहेलना" },
            { id: "c", text: "बाल विवाह" },
            { id: "d", text: "मद्यपान" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मोहन द्वारा लोहार की धौंकनी व घन संभालना जातिगत ऊँच-नीच को पिघलाने और श्रम की गरिमा स्थापित करने का प्रतीक है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "मास्टर त्रिलोक सिंह के अनुसार, धनराम और मोहन के प्रति उनका व्यवहार कैसा था?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "वे मोहन को पूरे स्कूल का मॉनिटर मानते थे" },
            { id: "b", text: "वे धनराम को जातिगत तंज मारते हुए 'दिमाग में लोहा भरा है' कहते थे" },
            { id: "c", text: "उन्होंने मोहन से धनराम को सज़ा दिलवाने के लिए कान भी खिंचवाए थे" },
            { id: "d", text: "उन्होंने मोहन को लखनऊ पढ़ने भेजा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "मोहन को लखनऊ उनके दूर के रिश्तेदार रमेश ले गए थे, मास्टर जी नहीं (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: लखनऊ में रमेश ने मोहन का दाखिला एक बड़े इंजीनियरिंग कॉलेज में कराया।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। रमेश ने उससे घरेलू नौकर की तरह काम कराया और मामूली तकनीकी स्कूल में डाल दिया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "रजनी",
      description:
        "आरोह गद्य खंड पाठ 6 — मन्नू भंडारी की पटकथा, जो शिक्षा के व्यवसायीकरण (ट्यूशन रैकेट) के विरुद्ध जन-जागरण दिखाती है।",
      htmlContent: `
        <h2>1. पटकथा का सार एवं संदेश</h2>
        <p><strong>लेखिका:</strong> मन्नू भंडारी। पड़ोसी लीला बेन का होनहार बेटा <strong>अमित</strong> केवल इसलिए गणित में 72 अंक पाता है क्योंकि उसने अपने ही शिक्षक से ट्यूशन नहीं ली। निर्भीक <strong>रजनी</strong> इस अन्याय के विरुद्ध स्कूल हेडमास्टर, शिक्षा निदेशक, और अभिभावक संघ तक संघर्ष करती है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख कथन एवं निष्कर्ष</span>
          <ul>
            <li><em>"गलती करने वाला ही नहीं, अन्याय को सहने वाला भी उतना ही बड़ा अपराधी होता है।"</em></li>
            <li><strong>विजय:</strong> अखबार और जनसमर्थन के दबाव में बोर्ड यह नियम पारित करता है कि कोई भी शिक्षक अपने ही स्कूल के बच्चों को ट्यूशन नहीं पढ़ाएगा।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — लीला बेन के स्थान पर रजनी ने संघर्ष क्यों किया?</span>
          <p>लीला बेन झगड़े से डरती थीं, किंतु रजनी एक जागरूक नागरिक की भाँति मानती थी कि अन्याय का विरोध न करना उसे बढ़ावा देना है।</p>
        </div>
      `,
      questions: [
        {
          text: "'रजनी' पाठ साहित्य की किस विधा में रचा गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "जीवनी" },
            { id: "b", text: "पटकथा (टी.वी. धारावाहिक)" },
            { id: "c", text: "यात्रा वृत्तांत" },
            { id: "d", text: "निबंध" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मन्नू भंडारी ने इसे प्रसिद्ध टीवी धारावाहिक 'रजनी' के लिए पटकथा के रूप में लिखा था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "रजनी के आंदोलन के परिणामस्वरूप शिक्षा बोर्ड ने क्या नियम बनाया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गणित की परीक्षा समाप्त कर दी गई" },
            { id: "b", text: "कोई भी अध्यापक अपने स्कूल के छात्रों को ट्यूशन नहीं पढ़ा सकेगा" },
            { id: "c", text: "ट्यूशन फीस दोगुनी कर दी गई" },
            { id: "d", text: "अमित को दूसरे शहर भेज दिया गया" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "बोर्ड ने अपने ही स्कूल के छात्रों को ट्यूशन पढ़ाने पर सख्त प्रतिबंध लगा दिया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: रजनी के पति ने भी पहले-पहल इस विवाद से दूर रहने की सलाह दी थी, पर रजनी अपनी धुन की पक्की रही।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। रवि ने कहा कि 'हमारा बच्चा तो है नहीं', पर रजनी अंत तक डटी रही।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "जामुन का पेड़",
      description:
        "आरोह गद्य खंड पाठ 7 — कृश्न चंदर की हास्य-व्यंग्य कथा, जो सरकारी लालफीताशाही (Red-tapism) की अमानवीयता को उजागर करती है।",
      htmlContent: `
        <h2>1. कथा-सार एवं व्यंग्य</h2>
        <p><strong>लेखक:</strong> कृश्न चंदर। सचिवालय के लॉन में आँधी से गिरा जामुन का पेड़ एक जीवित व्यक्ति (जो 'ओस' उपनाम से शायर है) को दबा देता है। परंतु उसे बचाने के बजाय सरकारी विभाग फाइल को एक दफ्तर से दूसरे दफ्तर घुमाते रहते हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">विभागों की संवेदनहीन दौड़</span>
          <ul>
            <li>व्यापार विभाग &rarr; कृषि विभाग &rarr; हॉर्टिकल्चर विभाग &rarr; मेडिकल विभाग (इलाज को तैयार पर पेड़ काटने पर रोक!) &rarr; कल्चरल विभाग (साहित्य अकादमी का सदस्य बना दिया पर पेड़ नहीं काटा!) &rarr; फॉरेस्ट विभाग &rarr; विदेश विभाग (पिटोनिया राज्य से उपहार!)।</li>
            <li>जब तक प्रधानमंत्री से पेड़ काटने की अनुमति आती है, उस शायर की <strong>जीवन की फाइल ही पूर्ण हो चुकी</strong> होती है!</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — मेडिकल विभाग ने सर्जरी के लिए क्या विचित्र शर्त रखी?</span>
          <p>सर्जन ने कहा कि वे आदमी को काटकर बीच से निकाल सकते हैं, पर ऐसा करने से आदमी मर जाएगा—यह मानवीय बुद्धि पर व्यंग्य है जो पेड़ काटने की अपेक्षा आदमी काटने को तैयार है।</p>
        </div>
      `,
      questions: [
        {
          text: "'जामुन का पेड़' कहानी किस व्यवस्था पर करारा व्यंग्य करती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कृषि संकट" },
            { id: "b", text: "सरकारी कार्यालयों की लालफीताशाही और संवेदनहीनता" },
            { id: "c", text: "मौसम विभाग की भविष्यवाणी" },
            { id: "d", text: "बैंकिंग प्रणाली" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "फाइल को एक विभाग से दूसरे विभाग में घुमाने में एक जीवित मनुष्य के प्राण चले जाते हैं—यही लालफीताशाही का व्यंग्य है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "पेड़ के नीचे दबा हुआ व्यक्ति किस रूप में पहचाना गया और साहित्य अकादमी ने उसके साथ क्या किया?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "वह 'ओस' उपनाम का प्रसिद्ध कवि/शायर था" },
            { id: "b", text: "साहित्य अकादमी ने उसे अपनी केंद्रीय समिति का सदस्य चुन लिया" },
            { id: "c", text: "उसे तुरंत पेड़ काटकर बाहर निकाल लिया" },
            { id: "d", text: "उसका गद्य संग्रह 'ओस के फूल' प्रकाशित था" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "अकादमी के सचिव ने सदस्यता तो दे दी पर 'हम पेड़ नहीं काट सकते, सिर्फ कल्चर से जुड़े हैं' कहकर उसे वहीं मरने छोड़ दिया (c गलत)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: अंत में प्रधानमंत्री के आदेश से पेड़ कटवाकर दबे हुए शायर की जान बचा ली गई।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। जब तक अनुमति पत्र पहुँचा, दबे हुए शायर का हाथ ठंडा पड़ चुका था और उसके मुँह में चींटियाँ जा रही थीं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "कबीर के पद",
      description:
        "आरोह काव्य खंड पाठ 1 — निर्गुण संत कबीर के दो पद: एकेश्वरवाद (हम तो एक एक करि जाना) और बाह्याडंबरों पर तीखा प्रहार (संतो देखत जग बौराना)।",
      htmlContent: `
        <h2>1. कवि परिचय एवं दोनों पदों का भावार्थ</h2>
        <p><strong>कवि:</strong> संत कबीरदास (सधुक्कड़ी / पंचमेल खिचड़ी भाषा)।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">पद 1 व पद 2 का सार</span>
          <ul>
            <li><strong>प्रथम पद ("हम तो एक एक करि जाना"):</strong> परमात्मा एक है—जैसे एक ही पवन, एक ही जल, एक ही मिट्टी से कुम्हार विविध बर्तन गढ़ता है, और बढ़ई लकड़ी तो काट सकता है पर उसमें व्याप्त अग्नि (आत्मा) को नहीं!</li>
            <li><strong>द्वितीय पद ("संतो देखत जग बौराना"):</strong> हिंदू-मुसलमान दोनों के बाहरी आडंबरों (मूर्ति पूजा, पीपर-पाथर, टोपी-माला, क़ुरान-पुराण के अंधानुकरण) पर प्रहार करते हुए कबीर कहते हैं कि ईश्वर सहज भक्ति से मिलता है।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — कबीर ने जगत को 'बौराना' (पागल) क्यों कहा है?</span>
          <p>क्योंकि संसार के लोग सत्य की बात कहने वाले को मारने दौड़ते हैं और झूठे आडंबरों तथा सांप्रदायिक भेदभाव पर सहज विश्वास कर लेते हैं।</p>
        </div>
      `,
      questions: [
        {
          text: "कबीर ने कुम्हार के उदाहरण द्वारा किस दार्शनिक सत्य को स्पष्ट किया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ईश्वर अनेक रूपों में बँटा हुआ अलग-अलग है" },
            { id: "b", text: "एक ही मिट्टी (परमात्मा) से समस्त जीव-जगत का निर्माण हुआ है" },
            { id: "c", text: "बर्तन बनाना सबसे कठिन कला है" },
            { id: "d", text: "स्वर्ग की प्राप्ति केवल तीर्थ से होती है" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'एकै खाक गढ़े सब भांडे एकै कोंहरा साना'—सारा संसार एक ही परम तत्व से निर्मित है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कबीर के द्वितीय पद में किन धार्मिक आडंबरों की आलोचना की गई है?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "पीपल-पत्थर पूजना व तीर्थ-व्रत करना" },
            { id: "b", text: "टोपी-माला-तिलक आदि बाहरी वेशभूषा पर गर्व करना" },
            { id: "c", text: "सांप्रदायिक भेदभाव ('हिंदु कहें मोहि राम पियारा, तुर्क कहें रहिमाना')" },
            { id: "d", text: "सहज प्रेम से ईश्वर को स्मरण करना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "कबीर बाहरी पाखंड का विरोध और सहज आंतरिक भक्ति का समर्थन करते हैं (d विरोध का विषय नहीं)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: कबीर ने 'माया' को देखने वाले संसार को भ्रमित बताया है और स्वयं को 'दीवाना' कहा है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। 'माया देखि के जगत लुभाना, काहे रे नर गरबाना। निर्भय भया कछु नहिं ब्यापै, कहै कबीर दिवाना।' ",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "मीरा के पद",
      description:
        "आरोह काव्य खंड पाठ 2 — सगुण कृष्ण-भक्ति कवयित्री मीराबाई के पद: प्रेम-समर्पण एवं कुल की मर्यादा के बंधन का त्याग।",
      htmlContent: `
        <h2>1. कवयित्री परिचय एवं पदों का भावार्थ</h2>
        <p><strong>कवयित्री:</strong> मीराबाई (राजस्थानी मिश्रित ब्रजभाषा; माधुर्य भाव की कृष्ण-भक्ति)।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">दोनों पदों का सार</span>
          <ul>
            <li><strong>प्रथम पद ("मेरे तो गिरधर गोपाल, दूसरो न कोई"):</strong> सिर पर मोर-मुकुट धारी कृष्ण ही मीरा के सर्वस्व पति हैं; कुल की मान-मर्यादा (लोक-लाज) छोड़कर उन्होंने अपने आँसुओं से सींच-सींचकर प्रेम की बेल बो दी है।</li>
            <li><strong>द्वितीय पद ("पग घुँघरू बाँधि मीरा नाची"):</strong> ससुराल के लोग उन्हें 'बावरी' और 'कुलनासी' कहते हैं, राणा ने विष का प्याला भेजा, पर मीरा के प्रभु तो अविनाशी हैं—इसलिए वह अमृत बन गया!</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न — "अँसुवन जल सींचि-सींचि प्रेम बेलि बोई" में अलंकार व भाव</span>
          <p><strong>रूपक अलंकार</strong> है। जिस प्रकार पौधे को जल से सींचा जाता है, उसी प्रकार मीरा ने विरह के आँसुओं से कृष्ण-प्रेम रूपी लता को सींचा जो अब आनंद फल देने लगी है।</p>
        </div>
      `,
      questions: [
        {
          text: "मीराबाई ने अपनी प्रेम रूपी बेल को किससे सींचकर बड़ा किया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "गंगा के जल से" },
            { id: "b", text: "विरह के आँसुओं से" },
            { id: "c", text: "दूध की धार से" },
            { id: "d", text: "वर्षा के जल से" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'अँसुवन जल सींचि-सींचि, प्रेम बेलि बोई'—विरह-अश्रु से प्रेम-लता का सिंचन हुआ।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "राणा द्वारा भेजे गए विष के प्याले को मीरा ने कैसे ग्रहण किया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "डरकर फेंक दिया" },
            { id: "b", text: "हँसते हुए पी लिया और प्रभु कृपा से बच गईं" },
            { id: "c", text: "संतों को दे दिया" },
            { id: "d", text: "मना कर दिया" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'विष का प्याला राणा भेज्या, पीवत मीरा हाँसी'—अटूट श्रद्धा के कारण विष प्रभावहीन हो गया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: मीरा की भक्ति 'निर्गुण निराकार' ब्रह्म की उपासना है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। मीरा की भक्ति 'सगुण साकार' कृष्ण (मोर-मुकुटधारी गिरधर गोपाल) की भक्ति है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "घर की याद",
      description:
        "आरोह काव्य खंड पाठ 3 — भवानीप्रसाद मिश्र की कारावास-विरह कविता, जो सावन की बारिश में परिवार के स्नेह को याद करती है।",
      htmlContent: `
        <h2>1. कविता का संदर्भ एवं भावार्थ</h2>
        <p><strong>कवि:</strong> भवानीप्रसाद मिश्र (1942 के 'भारत छोड़ो आंदोलन' के दौरान जेल प्रवास में रचित)। सावन की झड़ी लग रही है और कवि को पाँचवें 'अभागे' पुत्र के रूप में घर-परिवार की मार्मिक याद आती है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">परिवार का चित्रण एवं 'सजीले हरे सावन' को संदेश</span>
          <ul>
            <li><strong>चार भाई-चार बहनें:</strong> भाई भुजा जैसे, बहनें प्यार का रूप; अनपढ़ माँ जिनके स्नेह की धारा जेल तक आती है; और वृद्ध किंतु वज्र जैसे अडिग पिता, जो आज पाँचवें बेटे के नाम पर रो पड़े होंगे!</li>
            <li><strong>सावन को दूत बनाना:</strong> कवि सावन से आग्रह करते हैं कि वह उनके माता-पिता के सामने जाकर यही कहे कि बेटा जेल में मस्त है, पढ़-लिख रहा है, काम कर रहा है—कहीं यह न कह दे कि वह उदास और रो रहा है!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'घर की याद' कविता में कवि ने किस प्राकृतिक उपादान को अपना संदेशवाहक (दूत) बनाया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पवन को" },
            { id: "b", text: "सावन (बादलों/वर्षा) को" },
            { id: "c", text: "कोयल को" },
            { id: "d", text: "चाँद को" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "कवि 'सजीले हरे सावन' से अपने माता-पिता तक कुशल-समाचार पहुँचाने की प्रार्थना करते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कवि ने अपने पिता के व्यक्तित्व की कौन-सी विशेषताएँ बताई हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "उन्हें बुढ़ापा बिल्कुल व्यापा नहीं है और वे अब भी दौड़ते-खिलखिलाते हैं" },
            { id: "b", text: "वे गीता का पाठ करते हैं और 260 दंड लगाते हैं" },
            { id: "c", text: "वे मौत और शेर से भी नहीं हिचकते" },
            { id: "d", text: "वे स्वतंत्रता आंदोलन से घृणा करते थे" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "पिता को गर्व था कि उनका बेटा देश के लिए जेल गया—वे स्वतंत्रता संग्राम के समर्थक थे (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: कवि सावन से कहता है कि वह पिताजी को सच बता दे कि बेटा जेल में अकेला होकर बहुत रोता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। कवि सावन को सख्त हिदायत देता है—'कह न देना जागता हूँ, आदमी से भागता हूँ... ऐसा न कहना' जिससे माता-पिता दुखी न हों।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "चंपा काले-काले अच्छर नहीं चीन्हती",
      description:
        "आरोह काव्य खंड पाठ 4 — त्रिलोचन की कविता, जो ग्रामीण बालिका के माध्यम से पलायन, गरीबी और स्त्री-शिक्षा के अंतर्विरोध को दर्शाती है।",
      htmlContent: `
        <h2>1. कविता का भावार्थ एवं सामाजिक यथार्थ</h2>
        <p><strong>कवि:</strong> त्रिलोचन। सुंदर की ग्वालन बेटी चंपा अनपढ़ है और कवि के पढ़ने पर हँसती है। जब कवि उसे पढ़ने और गांधीजी की शिक्षा का महत्व समझाते हैं, तो चंपा का तर्क दिल दहला देता है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">चंपा का भोला किंतु कटु तर्क</span>
          <ul>
            <li>चंपा को लगता है कि पढ़-लिखकर सारे युवक रोज़गार की तलाश में दूर <strong>कलकत्ता</strong> चले जाते हैं और घर उजड़ जाता है!</li>
            <li>वह कहती है: मैं अपने बालम को कभी कलकत्ता नहीं जाने दूँगी, चाहे कलकत्ते पर <strong>बजर गिरे</strong>!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "चंपा पढ़ाई-लिखाई का विरोध क्यों करती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उसे किताबें महँगी लगती हैं" },
            { id: "b", text: "उसे लगता है कि पढ़-लिखकर लोग रोज़गार के लिए दूर कलकत्ता चले जाते हैं" },
            { id: "c", text: "गाँव में कोई विद्यालय नहीं था" },
            { id: "d", text: "कवि ने उसे डाँटा था" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "चंपा ग्रामीण पलायन के दर्द को साक्षात् देखती है, इसलिए वह पढ़े-लिखे लोगों के कलकत्ता जाने का विरोध करती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: चंपा के पिता का नाम सुंदर था और वह गाय-भैंस चराने का काम करती थी।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। 'चंपा सुंदर की लड़की है, सुंदर ग्वाला है, गायें-भैंसें रखता है।' ",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: कवि चंपा को मनाने के लिए कहता है कि गांधी बाबा की भी यही इच्छा है कि सब पढ़ना-लिखना सीखें।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। कवि गांधीजी का उदाहरण देकर साक्षरता की आवश्यकता समझाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "गज़ल (साये में धूप)",
      description:
        "आरोह काव्य खंड पाठ 5 — दुष्यंत कुमार की क्रांतिकारी गज़ल, जो सत्ता के झूठे आश्वासनों और व्यवस्था परिवर्तन की आवश्यकता को स्वर देती है।",
      htmlContent: `
        <h2>1. गज़ल का मर्म एवं प्रमुख शेर</h2>
        <p><strong>शायर:</strong> दुष्यंत कुमार ('साये में धूप' संग्रह)। यह गज़ल राजनीतिक वादाखिलाफी, जनता की लाचारी और विद्रोह की आग को अभिव्यक्त करती है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख शेर एवं व्याख्या</span>
          <ul>
            <li><em>"कहाँ तो तय था चिराग़ाँ हर एक घर के लिए, कहाँ चिराग़ मयस्सर नहीं शहर के लिए।"</em> — आज़ादी के बाद के सपनों और यथार्थ की खाई।</li>
            <li><em>"यहाँ दरख्तों के साये में धूप लगती है, चलो यहाँ से चलें और उम्र भर के लिए।"</em> — रक्षक संस्थाएँ (दरख्त) ही जब पीड़ा (धूप) देने लगें।</li>
            <li><em>"हो गई है पीर पर्वत-सी पिघलनी चाहिए, इस हिमालय से कोई गंगा निकलनी चाहिए।"</em> — केवल हंगामा नहीं, सार्थक परिवर्तन की पुकार!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'दरख्तों के साये में धूप लगती है' शेर में 'दरख्त' और 'धूप' क्रमशः किसके प्रतीक हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्रकृति और गर्मी" },
            { id: "b", text: "रक्षक संस्थाएँ/सत्ता और उनसे मिलने वाला कष्ट" },
            { id: "c", text: "मित्र और शत्रु" },
            { id: "d", text: "गाँव और शहर" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "जहाँ छाया (सुरक्षा/न्याय) मिलनी चाहिए थी, उन्हीं संस्थाओं से जनता को कष्ट (धूप) मिल रहा है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "दुष्यंत कुमार की गज़ल के मूल स्वर क्या हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "भ्रष्ट राजनीतिक व्यवस्था के प्रति आक्रोश" },
            { id: "b", text: "अत्याचार सहने की जड़ता के विरुद्ध क्रांति और बदलाव" },
            { id: "c", text: "मंच से केवल हंगामा खड़ा करने के बजाय ठोस सुधार की चाह" },
            { id: "d", text: "सत्ता की चाटुकारिता" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "दुष्यंत कुमार जन-विरोधी सत्ता की कड़ी आलोचना और सार्थक बदलाव की बात करते हैं (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: शायर मानता है कि उसके सीने में न सही तो किसी के भी सीने में बदलाव की आग जलती रहनी चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। 'मेरे सीने में नहीं तो तेरे सीने में सही, हो कहीं भी आग, लेकिन आग जलनी चाहिए।' ",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "हे भूख! मत मचल",
      description:
        "आरोह काव्य खंड पाठ 6 — कन्नड़ शैव कवयित्री अक्क महादेवी के दो वचन: इंद्रिय-निग्रह एवं अहंकार-त्याग की भक्ति।",
      htmlContent: `
        <h2>1. कवयित्री परिचय एवं दोनों वचनों का सार</h2>
        <p><strong>कवयित्री:</strong> अक्क महादेवी (12वीं सदी, कन्नड़ वीरशैव आंदोलन; आराध्य: <strong>चन्नमल्लिकार्जुन</strong>)। अनुवाद: केदारनाथ सिंह।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">दोनों वचनों का संदेश</span>
          <ul>
            <li><strong>प्रथम वचन ("हे भूख! मत मचल"):</strong> भूख, प्यास, नींद, क्रोध, मोह, लोभ, मद, ईर्ष्या आदि इंद्रिय-विकारों से आग्रह है कि वे साधक को न सताएँ, क्योंकि शरीर शिव का संदेश-वाहक (संदेश-वाहन) है—इस अवसर से मत चूक!</li>
            <li><strong>द्वितीय वचन ("हे मेरे जूही के फूल जैसे ईश्वर"):</strong> ईश्वर से प्रार्थना है कि वे ऐसा विनम्र बना दें कि अहंकार न रहे और घर-घर भीख माँगने की नौबत भी आए तो कोई भीख न दे—ताकि संपूर्ण समर्पण बना रहे!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "अक्क महादेवी के आराध्य देव 'चन्नमल्लिकार्जुन' किस ईश्वर का नाम है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "भगवान विष्णु" },
            { id: "b", text: "भगवान शिव" },
            { id: "c", text: "भगवान ब्रह्मा" },
            { id: "d", text: "सूर्य देव" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "चन्नमल्लिकार्जुन (चमेली के समान सुंदर श्वेत मल्लिकार्जुन) भगवान शिव का नाम है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "अक्क महादेवी ने अपने प्रथम वचन में किन-किन विकारों को शांत रहने को कहा है?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "भूख और प्यास" },
            { id: "b", text: "क्रोध, मोह और लोभ" },
            { id: "c", text: "मद और ईर्ष्या" },
            { id: "d", text: "भक्ति और करुणा" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "वे भूख, प्यास, नींद, क्रोध, मोह, लोभ, मद व ईर्ष्या जैसे सांसारिक विकारों पर संयम का आह्वान करती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: अक्क महादेवी अपने द्वितीय वचन में ईश्वर से धन-वैभव और महल माँगती हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। वे अहंकार नष्ट करने के लिए भीख माँगने तक की विनम्र अवस्था माँगती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "सबसे खतरनाक",
      description:
        "आरोह काव्य खंड पाठ 7 — पंजाबी क्रांतिकारी कवि अवतार सिंह 'पाश' की कविता, जो सपनों के मरने और संवेदनहीन जड़ता को सबसे खतरनाक बताती है।",
      htmlContent: `
        <h2>1. कवि परिचय एवं केंद्रीय विचार</h2>
        <p><strong>कवि:</strong> अवतार सिंह 'पाश' (अनुवाद: चमनलाल)। कवि तुलना करते हैं कि मेहनत की लूट, पुलिस की मार, या ग़द्दारी का लोभ भी उतना खतरनाक नहीं जितना <strong>मनुष्य की संवेदनहीनता, मुर्दा शांति और सपनों का मर जाना</strong> है!</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">खतरनाक स्थितियाँ बनाम सबसे खतरनाक स्थिति</span>
          <ul>
            <li><strong>साधारण खतरनाक:</strong> गरीबी, मेहनत की लूट, अन्याय पर चुप रहने वाली झूठी शराफ़त।</li>
            <li><strong>सबसे खतरनाक:</strong> <em>"मुर्दा शांति से भर जाना"</em>, <em>"हमारे सपनों का मर जाना"</em>, वह घड़ी जो दीवार पर रुक जाए (समय के साथ न चलना), और वह चाँद जो हर हत्याकांड के बाद आँखों में मिर्च की तरह नहीं गड़ता!</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "पाश की कविता के अनुसार, संसार में 'सबसे खतरनाक' क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवल मेहनत की लूट" },
            { id: "b", text: "मुर्दा शांति से भर जाना और हमारे सपनों का मर जाना" },
            { id: "c", text: "पुलिस की मार" },
            { id: "d", text: "जुगनू की लौ में पढ़ना" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "कवि बार-बार दोहराते हैं कि प्रतिरोध-हीन मुर्दा शांति और सपनों की मृत्यु ही सबसे खतरनाक अवस्था है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: 'जुगनू की लौ में पढ़ना' और 'मुट्ठियाँ भींचकर वक्त निकाल लेना' सकारात्मक संघर्षशील जीवन के प्रतीक हैं, न कि सबसे खतरनाक।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। अभाव में भी संघर्ष और आशा जारी रहना बुरा नहीं; प्रतिरोध छोड़ देना सबसे खतरनाक है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'सबसे खतरनाक' कविता मूल रूप से मराठी भाषा में लिखी गई थी।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। पाश पंजाबी के सुप्रसिद्ध कवि थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "आओ, मिलकर बचाएँ",
      description:
        "आरोह काव्य खंड पाठ 8 — संथाली कवयित्री निर्मला पुतुल की कविता, जो आदिवासी संस्कृति, प्रकृति और मानवीय विश्वास को शहरीकरण से बचाने का आह्वान करती है।",
      htmlContent: `
        <h2>1. कवयित्री परिचय एवं कविता का आह्वान</h2>
        <p><strong>कवयित्री:</strong> निर्मला पुतुल (संथाली समाज; हिंदी रूपांतरण: अशोक सिंह)। शहरी जीवन के कृत्रिम तनाव और शराबखोरी के बीच कवयित्री संथाल परगना की बस्तियों, नदियों, पहाड़ों, तीर-धनुष, कुल्हाड़ी, और सरल गीतों को बचाने की गुहार लगाती हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">क्यों बचाना ज़रूरी है?</span>
          <ul>
            <li>बस्तियों को शहर की 'आबोहवा' (असंवेदनशीलता व प्रदूषण) से बचाना है।</li>
            <li>चेहरों की संथाली ताज़गी, जंगल की हरीतिमा, ढोल की थाप और नाचने के लिए खुला आँगन—ये सब मिलकर संस्कृति को जीवित रखते हैं।</li>
            <li><em>"इस अविश्वास के दौर में थोड़ा-सा विश्वास, थोड़ी-सी उम्मीद, थोड़े-से सपने"</em> बचाकर ही मानवता बचेगी।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "कवयित्री निर्मला पुतुल अपनी बस्तियों को किससे बचाने का आह्वान करती हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बाढ़ और भूकंप से" },
            { id: "b", text: "शहर की नंगी होती आबोहवा (अनैतिक एवं कृत्रिम शहरी प्रभाव) से" },
            { id: "c", text: "विदेशी पर्यटकों से" },
            { id: "d", text: "खेती-बाड़ी से" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "वे अपनी आदिवासी बस्तियों की प्राकृतिक सादगी को शहर के यांत्रिक व दूषित प्रभाव से बचाना चाहती हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कवयित्री इस 'अविश्वास भरे दौर' में क्या-क्या बचाए रखने की बात करती हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "थोड़ा-सा विश्वास" },
            { id: "b", text: "थोड़ी-सी उम्मीद" },
            { id: "c", text: "थोड़े-से सपने" },
            { id: "d", text: "कंक्रीट की ऊँची इमारतें" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "कविता के अंत में वे कहती हैं—'थोड़ा-सा विश्वास, थोड़ी-सी उम्मीद, थोड़े-से सपने, आओ मिलकर बचाएँ!'",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: 'आओ, मिलकर बचाएँ' कविता संथाली आदिवासी समाज की सांस्कृतिक पहचान के संरक्षण पर केंद्रित है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। इसमें संथाल परगना की मिट्टी, जंगल, भाषा व गीतों को बचाने की मार्मिक पुकार है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "भारतीय गायिकाओं में बेजोड़ : लता मंगेशकर",
      description:
        "वितान भाग-1 पाठ 1 — सुप्रसिद्ध शास्त्रीय गायक कुमार गंधर्व का निबंध, जिसमें लता जी के 'गानपन' और चित्रपट संगीत के प्रभाव का विश्लेषण है।",
      htmlContent: `
        <h2>1. पाठ परिचय एवं 'गानपन' की अवधारणा</h2>
        <p><strong>लेखक:</strong> कुमार गंधर्व। लेखक ने बीमार अवस्था में रेडियो पर एक अद्वितीय स्वर सुना—जो सुप्रसिद्ध गायिका <strong>लता मंगेशकर</strong> का था।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">लता मंगेशकर के गायन की मुख्य विशेषताएँ</span>
          <ul>
            <li><strong>गानपन (Gaanpan):</strong> गायन की वह मिठास और मस्ती जो श्रोता के मन को तन्मय कर दे—जैसे मनुष्यता का होना आवश्यक है, वैसे ही संगीत में 'गानपन' होना।</li>
            <li><strong>स्वरों की निर्मलता व नादमय उच्चार:</strong> लता के दो शब्दों के बीच का अंतर स्वरों के आलाप से सुंदर ढंग से भरा होता है।</li>
            <li><strong>शास्त्रीय बनाम चित्रपट संगीत:</strong> शास्त्रीय में गंभीरता व ताल-बद्धता स्थायी भाव हैं, जबकि चित्रपट संगीत में <em>'जलद लय'</em> और रंजकता की प्रधानता होती है।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "कुमार गंधर्व के अनुसार लता मंगेशकर के गायन की सबसे बड़ी विशेषता क्या है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "केवल ऊँची तार सप्तक की तान" },
            { id: "b", text: "उनका अद्वितीय 'गानपन' (स्वर की निर्मलता और कोमलता)" },
            { id: "c", text: "केवल ध्रुपद गायकी" },
            { id: "d", text: "पाश्चात्य वाद्ययंत्रों का प्रयोग" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "लेखक ने 'गानपन' (मन को मोहित करने वाली मिठास व निर्मल स्वर) को लता की लोकप्रियता का मर्म बताया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "लेखक के अनुसार चित्रपट संगीत ने जनसामान्य पर क्या प्रभाव डाला?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सामान्य लोगों की संगीत-रुचि और लय-समझ को परिष्कृत किया" },
            { id: "b", text: "घर-घर में सुरीले गायन का संस्कार फैलाया" },
            { id: "c", text: "शास्त्रीय रागों व लोकगीतों का सुगम प्रयोग किया" },
            { id: "d", text: "संगीत के प्रति लोगों की रुचि समाप्त कर दी" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "लता और चित्रपट संगीत ने आम श्रोताओं के कान सँवारे और संगीत की अभिरुचि विकसित की (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: कुमार गंधर्व मानते हैं कि लता ने करुण रस के गीतों के बजाय शृंगारपरक 'मुग्ध शृंगार' के गीत अधिक उत्कृष्ट गाए हैं।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। लेखक के मतानुसार लता ने करुण रस के साथ उतना न्याय नहीं किया जितना मुग्ध शृंगार के मधुर गीतों के साथ।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "राजस्थान की रजत बूँदें",
      description:
        "वितान भाग-1 पाठ 2 — अनुपम मिश्र का पर्यावरण-लेख, जो राजस्थान के मरुस्थल में 'कुई' निर्माण द्वारा रेजाणी पानी सहेजने की अद्भुत तकनीक समझाता है।",
      htmlContent: `
        <h2>1. जल संरक्षण की पारंपरिक तकनीक — कुई (कुँई)</h2>
        <p><strong>लेखक:</strong> अनुपम मिश्र। मरुभूमि (जैसलमेर, बाड़मेर, बीकानेर) में खड़िया पट्टी के ऊपर रेत में समाई नमी को बूँद-बूँद सहेजने के लिए <strong>चेलवांजी (चेजारो)</strong> संकरी <strong>'कुई'</strong> खोदते हैं।</p>
        <table>
          <thead>
            <tr>
              <th>जल का रूप</th>
              <th>स्रोत एवं विशेषता</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>पालर पानी</td>
              <td>सीधे बरसात से मिलने वाला पानी (तालाबों, टांकों में जमा)</td>
            </tr>
            <tr>
              <td>पाताल पानी</td>
              <td>भूजल (जो कुओं से मिलता है; मरुस्थल में प्रायः खारा)</td>
            </tr>
            <tr>
              <td><strong>रेजाणी पानी</strong></td>
              <td>धरातल के नीचे रेत में समाया वर्षा-जल जिसे <strong>खड़िया पट्टी</strong> पाताल में मिलने से रोकती है—यही मीठा जल 'कुई' में जमा होता है!</td>
            </tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "राजस्थान में कुई से प्राप्त होने वाला मीठा जल, जिसे खड़िया पट्टी पाताल में जाने से रोकती है, क्या कहलाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पालर पानी" },
            { id: "b", text: "पाताल पानी" },
            { id: "c", text: "रेजाणी पानी" },
            { id: "d", text: "खारा पानी" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "रेजा (वर्षा मापने की इकाई) से निकला 'रेजाणी पानी' खड़िया पट्टी के ऊपर नमी के रूप में रहता है और कुई से निकाला जाता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "कुई का निर्माण करने वाले दक्ष कारीगर क्या कहलाते हैं और वे किसका प्रयोग चिनाई के लिए करते हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "चेलवांजी (चेजारो); खींप घास की रस्सी से बनी चिनाई" },
            { id: "b", text: "जुलाहे; सीमेंट की ईंटें" },
            { id: "c", text: "लुहार; लोहे की चादर" },
            { id: "d", text: "बढ़ई; सागौन की लकड़ी" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "चेलवांजी सिर पर काँसे या तांबे का बर्तन (बचाव हेतु) रखकर खुदाई करते हैं और रेतीली दीवारों को थामने हेतु खींप की रस्सी की कुंडली बनाते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: कुई को एक बड़े कुएँ की तरह बहुत चौड़ा बनाया जाता है ताकि पानी तेजी से भाप बनकर उड़े।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। कुई का व्यास बहुत संकरा रखा जाता है ताकि जल वाष्पीकरण न हो और बूँद-बूँद पानी ऊँचाई तक चढ़ सके।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "आलो-आँधारि",
      description:
        "वितान भाग-1 पाठ 3 — बेबी हालदार की आत्मकथा (बांग्ला से अनूदित), जो एक घरेलू सहायिका के लेखिका बनने के प्रेरणादायक संघर्ष को दर्शाती है।",
      htmlContent: `
        <h2>1. आत्मकथा का सार ('अँधेरे का उजाला')</h2>
        <p><strong>लेखिका:</strong> बेबी हालदार (मूल बांग्ला; अनुवाद: प्रबोध कुमार)। कम उम्र में विवाह, पति की प्रताड़ना और तीन बच्चों की जिम्मेदारी उठाते हुए बेबी दिल्ली-गुड़गाँव में घरेलू काम करती हैं—जहाँ तातुश (प्रबोध कुमार) उनके भीतर की लेखनी को जगाते हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख जीवन-मोड़</span>
          <ul>
            <li><strong>आत्मनिर्भरता:</strong> बच्चों को पढ़ाने और सुरक्षित छत पाने के लिए कठिन परिश्रम व समाज के तानों का सामना।</li>
            <li><strong>तातुश का प्रोत्साहन:</strong> तातुश ने उन्हें पढ़ने के लिए किताबें, लिखने के लिए डायरी-कलम दी और उनकी रचनाओं को साहित्यिक मित्रों (शर्मिला दी, जेठू) तक पहुँचाया—जिससे 'आलो-आँधारि' विश्वप्रसिद्ध हुई।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'आलो-आँधारि' शब्द का अर्थ क्या है और यह किसकी आत्मकथा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'अँधेरे का उजाला'; बेबी हालदार की आत्मकथा" },
            { id: "b", text: "'समुद्र की लहर'; महादेवी वर्मा की आत्मकथा" },
            { id: "c", text: "'सुबह का तारा'; कृष्णा सोबती की जीवनी" },
            { id: "d", text: "'धूप-छाँव'; मन्नू भंडारी का उपन्यास" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "बांग्ला शीर्षक 'आलो-आँधारि' का अर्थ 'अँधेरे का उजाला' है, जो बेबी हालदार के जीवन-संघर्ष की आत्मकथा है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "बेबी हालदार को लेखन और पठन-पाठन की प्रेरणा किससे मिली?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उनके पति से" },
            { id: "b", text: "तातुश (प्रबोध कुमार) से" },
            { id: "c", text: "भोला दा से" },
            { id: "d", text: "उनके मकान मालिक से" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "तातुश ने बेबी को अपनी बेटी जैसा सम्मान देकर पुस्तकालय की किताबें और लिखने के लिए कॉपी-कलम प्रदान किए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: बेबी हालदार के लेखन कार्य की उनके पड़ोसियों व सहकर्मियों ने शुरुआत में ईर्ष्यावश आलोचना की, परंतु उन्होंने लिखना नहीं छोड़ा।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। समाज के तानों और काम के बोझ के बावजूद बेबी ने रात में जागकर लेखन जारी रखा।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS11_SANSKRIT: SeedSubjectSpec = {
  name: "Sanskrit",
  description:
    "NCERT कक्षा 11 संस्कृत (भास्वती भाग-1) — उपनिषद्, रामायण, महाभारत, कालिदास, बाणभट्ट व नीति-कथाओं के माध्यम से संस्कृत साहित्य, व्याकरण (सन्धि, समास, प्रत्यय) तथा भावार्थ का गहन अध्ययन।",
  books: [
    {
      title: "Class 11 Sanskrit — Bhaswati Part 1 Grammar & Chapter Compendium",
      author: "EduPulse Sanskrit Faculty",
      publisher: "EduPulse NCERT Senior Secondary Series",
      language: "Sanskrit",
      description:
        "Comprehensive downloadable PDF summary (transliterated Sanskrit terms + English explanations) covering all 8 chapters of NCERT Bhaswati Part 1 along with Sandhi, Samas, Karaka, and Pratyaya grammar tables.",
      fileName: "class11-sanskrit-bhaswati-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Bhaswati Part 1 — Chapters 1 to 8 Overview",
          lines: [
            "1. Kushalaprashasanam (Valmiki Ramayana): Rama questions Bharata at Chitrakuta on ideal statecraft, ministers, treasury, army & justice.",
            "2. Sauvarnanakulah (Mahabharata): Mongoose story showing how a poor Brahmin's selfless charity (saktu) outweighed a grand Ashvamedha Yajna.",
            "3. Suktisudha (Subhashita): Ethical verses on learning, company of the wise (satsanga), effort, and charity.",
            "4. Rituchitranam (Kalidasa's Ritusamhara): Vivid poetic portraits of Grishma, Varsha, and Sharad seasons.",
            "5. Prajanuranjako Nripah (Raghuvamsham): King Dilipa serving Nandini cow for lineage and people's welfare.",
            "6. Dauvarikasya Nishtha (Shivrajvijayam): Loyal doorkeeper refuses Sannyasi's bribe at Shivaji's fort.",
            "7. Santatiprabodhanam / Ishavasyopanishad: Spiritual wisdom on selfless action (nishkama karma) and non-covetousness.",
            "8. Pratiksha (Modern Sanskrit Story): Human compassion, patience, and social empathy.",
          ],
        },
        {
          heading: "Class 11 Core Sanskrit Grammar (Vyakarana)",
          lines: [
            "Sandhi: Svara (Dirgha, Guna, Vriddhi, Yan, Ayadi), Vyanjana (Jashatva, Schutva), Visarga (Utva, Rutva, Satva).",
            "Samasa: Avyayibhava, Tatpurusha, Karmadharaya, Dvigu, Dvandva, Bahuvrihi.",
            "Pratyaya: Ktva, Lyap, Tumun, Shatri, Shanach, Kta, Ktavatu, Tavya, Aniyar.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 11 Sanskrit — Bhaswati Part 1 Comprehensive Exam",
      description:
        "Complete literature and grammar exam covering all 8 chapters of NCERT Bhaswati Part 1.",
      durationMinutes: 40,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "कुशलप्रशासनम्",
        "सौवर्णनकुलः",
        "सूक्तिसुधा",
        "ऋतुचित्रणम्",
        "प्रजानुरञ्जको नृपः",
        "दौवारिकस्य निष्ठा",
        "ईशावास्योपनिषद्",
        "प्रतीक्षा",
      ],
    },
  ],
  chapters: [
    {
      title: "कुशलप्रशासनम्",
      description:
        "भास्वती भाग-1 पाठ 1 — वाल्मीकिरामायणस्य अयोध्याकाण्डात् संगृहीतः, यत्र श्रीरामः भरतं राजधर्मं पृच्छति।",
      htmlContent: `
        <h2>1. पाठ-परिचयः एवं मुख्य-शिक्षा</h2>
        <p><strong>स्रोत:</strong> महर्षि वाल्मीकि विरचित रामायण (अयोध्याकाण्ड, सर्ग 100)। चित्रकूट में मिलन के समय श्रीराम अपने छोटे भाई भरत से आदर्श राज्य-शासन (कच्चित्-सर्ग) के विषय में प्रश्न पूछते हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">आदर्श राजधर्म के सूत्र</span>
          <ul>
            <li>बुद्धिमान, शूरवीर एवं जितेंद्रिय मंत्रियों का चयन तथा मंत्रणा (गुप्त योजना) की रक्षा।</li>
            <li><em>"कच्चित् सहस्रैर्मूर्खाणां एकमिच्छसि पण्डितम्"</em> — हजारों मूर्खों की अपेक्षा एक विद्वान् से परामर्श करना श्रेष्ठ है।</li>
            <li>आय अधिक और व्यय कम हो; सैनिकों को समय पर वेतन-भोजन मिले; निर्धन व निर्दोष को अन्याय से दंड न मिले।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">व्याकरण-बोधः (सन्धि एवं प्रत्यय)</span>
          <p><strong>रामायणम्</strong> = राम + अयनम् (दीर्घ सन्धिः); <strong>कच्चिदेकः</strong> = कच्चित् + एकः (जश्त्व सन्धिः); <strong>आगतः</strong> = आ + गम् + क्त।</p>
        </div>
      `,
      questions: [
        {
          text: "'कुशलप्रशासनम्' पाठः कस्मात् ग्रन्थात् संकलितः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "महाभारतात्" },
            { id: "b", text: "वाल्मीकिरामायणस्य अयोध्याकाण्डात्" },
            { id: "c", text: "रघुवंशात्" },
            { id: "d", text: "कादम्बर्याः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "यह पाठ वाल्मीकि रामायण के अयोध्याकाण्ड (कच्चित् सर्ग) से लिया गया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "श्रीरामः भरताय सहस्राणां मूर्खाणाम् अपेक्षया कं वरं मन्यते?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "एकं धनिकम्" },
            { id: "b", text: "एकं पण्डितम् (विद्वांसम्)" },
            { id: "c", text: "एकं शत्रुम्" },
            { id: "d", text: "एकं चारणम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "एक विद्वान व्यक्ति कठिन संकट में राजा के लिए अत्यंत कल्याणकारी सिद्ध होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: राजकोष की रक्षा के लिए राजा का व्यय आय से अधिक होना चाहिए।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। आय अधिक (विपुला आयः) और व्यय अपेक्षाकृत कम (अल्पः व्ययः) होना चाहिए।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "सौवर्णनकुलः",
      description:
        "भास्वती भाग-1 पाठ 2 — महाभारत के आश्वमेधिक पर्व की कथा, जो निष्काम दान की महिमा का प्रतिपादन करती है।",
      htmlContent: `
        <h2>1. कथा-सार एवं नैतिक संदेश</h2>
        <p><strong>स्रोत:</strong> महाभारत (आश्वमेधिक पर्व)। महाराज युधिष्ठिर के भव्य अश्वमेध यज्ञ के बाद एक <strong>अर्ध-सुवर्ण नेवला (सौवर्णनकुलः)</strong> आकर यज्ञ की भस्म में लोटता है और घोषणा करता है कि यह महायज्ञ एक गरीब उञ्छवृत्ति ब्राह्मण के <strong>एक प्रस्थ सत्तू के दान</strong> के बराबर भी नहीं है!</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">दान का मर्म</span>
          <p>कुरुक्षेत्र के उस निर्धन ब्राह्मण परिवार ने कई दिनों की भूख सहने के बाद भी प्राप्त एक मुट्ठी सत्तू के चार हिस्से करके अतिथि को अर्पित कर दिए—उसी पवित्र जल-दान से नेवले का आधा शरीर सोने का हो गया था।</p>
        </div>
      `,
      questions: [
        {
          text: "यज्ञशालायां प्रविष्टः नकुलः (नेवला) कीदृशः आसीत्?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पूर्णतः कृष्णः" },
            { id: "b", text: "अर्ध-सौवर्णः (आधा सोने का)" },
            { id: "c", text: "पूर्णतः श्वेतः" },
            { id: "d", text: "अर्ध-लोहमयः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "सत्तू के दान के पवित्र स्पर्श से नेवले का आधा शरीर स्वर्णमय (सौवर्ण) हो गया था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: धन-संपत्ति से किया गया विशाल यज्ञ, भूखे और त्यागी व्यक्ति के निष्काम छोटे दान से सदैव श्रेष्ठ होता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। नेवले के अनुसार श्रद्धा और त्याग से दिया गया एक प्रस्थ सत्तू बड़े अश्वमेध यज्ञ से कहीं अधिक पुण्यदायी था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "उञ्छवृत्ति ब्राह्मण का परिवार कहाँ निवास करता था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "काशी में" },
            { id: "b", text: "कुरुक्षेत्र में" },
            { id: "c", text: "उज्जयिनी में" },
            { id: "d", text: "मिथिला में" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "कथा के अनुसार वे उञ्छवृत्ति तपस्वी ब्राह्मण कुरुक्षेत्र में रहते थे।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
      ],
    },
    {
      title: "सूक्तिसुधा",
      description:
        "भास्वती भाग-1 पाठ 3 — विद्या, सत्सङ्गति, उद्यम, धैर्य और परोपकार से युक्त जीवनोपयोगी सुभाषित श्लोक।",
      htmlContent: `
        <h2>1. प्रमुख सूक्तियाँ एवं भावार्थ</h2>
        <p>संस्कृत साहित्य के विभिन्न नीतिग्रंथों से संकलित ये श्लोक मानव जीवन को सन्मार्ग पर ले जाने वाले अमूल्य मोती हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख श्लोक-सार</span>
          <ul>
            <li><strong>सत्संगति का प्रभाव:</strong> सज्जनों की संगति बुद्धि की जड़ता हरती है, वाणी में सत्य भरती है और मान-सम्मान बढ़ाती है (भर्तृहरि नीतिशतक)।</li>
            <li><strong>परोपकाराय सतां विभूतयः:</strong> नदियाँ स्वयं जल नहीं पीतीं, वृक्ष स्वयं फल नहीं खाते, सज्जनों की संपत्ति सदैव दूसरों के हित के लिए होती है।</li>
            <li><strong>धैर्य एवं गुण:</strong> संकट के समय भी महापुरुष अपना धैर्य नहीं त्यागते; गुणों की पूजा सर्वत्र होती है, स्थान या आभूषण की नहीं।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'परोपकाराय सतां विभूतयः' इति सूक्त्याः कः भावः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सज्जनानां सम्पत्तयः परोपकाराय एव भवन्ति" },
            { id: "b", text: "सज्जनाः धनं संगृह्णन्ति" },
            { id: "c", text: "नद्यः स्वकीयं जलं पिबन्ति" },
            { id: "d", text: "वृक्षाः स्वफलानि खादन्ति" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "नदियों और वृक्षों की भाँति सज्जनों का ऐश्वर्य सदैव परोपकार हेतु ही होता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सत्संगति से मनुष्य में कौन-से गुण विकसित होते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "बुद्धि की जड़ता दूर होना" },
            { id: "b", text: "वाणी में सत्य का संचार" },
            { id: "c", text: "पाप का नाश व चित्त की प्रसन्नता" },
            { id: "d", text: "अहंकार की वृद्धि" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "'जाड्यं धियो हरति सिञ्चति वाचि सत्यम्...'—सत्संगति अहंकार नहीं बल्कि सद्गुण बढ़ाती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: 'सत्संगतिः' शब्द में 'सत् + संगतिः' (जश्त्व/अनुस्वार) सन्धि है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। सत् + संगतिः = सत्संगतिः (तत्पुरुष समास एवं व्यंजन संधि)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "ऋतुचित्रणम्",
      description:
        "भास्वती भाग-1 पाठ 4 — महाकवि कालिदास के 'ऋतुसंहारम्' से ग्रीष्म, वर्षा और शरद ऋतु का मनोरम प्राकृतिक वर्णन।",
      htmlContent: `
        <h2>1. कवि परिचय एवं ऋतु वर्णन</h2>
        <p><strong>कवि:</strong> महाकवि कालिदास (प्रथम गीतिकाव्य 'ऋतुसंहारम्')। इसमें भारत की तीन प्रमुख ऋतुओं—ग्रीष्म, वर्षा और शरद—का जीवंत चित्रण है।</p>
        <table>
          <thead>
            <tr>
              <th>ऋतु</th>
              <th>कालिदास का प्राकृतिक चित्रण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>ग्रीष्म</td>
              <td>तीक्ष्ण सूर्य किरणों से व्याकुल साँप मोर की छाया में आश्रय लेता है—वैर भूल जाता है!</td>
            </tr>
            <tr>
              <td>वर्षा</td>
              <td>मतवाले हाथियों जैसे जल से भरे मेघ गर्जना करते हैं; मयूर अपने पंख फैलाकर नृत्य करते हैं।</td>
            </tr>
            <tr>
              <td>शरद</td>
              <td>खिली हुई काश (काँस) के वस्त्र पहने नववधू-सी शरद ऋतु; निर्मल चंद्रमा और खिले कमल सरोवर।</td>
            </tr>
          </tbody>
        </table>
      `,
      questions: [
        {
          text: "'ऋतुसंहारम्' इति काव्यस्य रचयिता कः महाकविः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "भारविः" },
            { id: "b", text: "कालिदासः" },
            { id: "c", text: "माघः" },
            { id: "d", text: "भवभूतिः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'ऋतुसंहारम्' महाकवि कालिदास की प्रसिद्ध प्रारंभिक कृति है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ग्रीष्म ऋतु के प्रचंड ताप से बचने के लिए सर्प किसकी छाया के नीचे आकर बैठ जाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सिंह की" },
            { id: "b", text: "मयूर (मोर) के पंखों की छाया में" },
            { id: "c", text: "हाथी के" },
            { id: "d", text: "हिरण के" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "प्रचंड गर्मी में स्वाभाविक शत्रुता भूलकर सर्प मोर के पंखों की छाया में बैठा रहता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: कालिदास ने वर्षा ऋतु के बादलों की उपमा मतवाले हाथियों (मत्तगजेन्द्राः) से की है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। 'ससीकराम्भोधरमत्तकुञ्जरः'—जलकणों से भरे मेघ मत्त गजराज के समान आते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "प्रजानुरञ्जको नृपः",
      description:
        "भास्वती भाग-1 पाठ 5 — कालिदास के 'रघुवंशम्' महाकाव्य से राजा दिलीप की गो-सेवा एवं प्रजा-पालन की आदर्श कथा।",
      htmlContent: `
        <h2>1. पाठ-परिचय एवं प्रसंग</h2>
        <p><strong>स्रोत:</strong> महाकवि कालिदास रचित 'रघुवंशम्' (प्रथम व द्वितीय सर्ग)। सूर्यवंशी राजा <strong>दिलीप</strong> की एक ही विशेषता थी—वे अपनी प्रजा से कर (tax) केवल प्रजा के कल्याण के लिए ही ग्रहण करते थे, जैसे सूर्य पृथ्वी से जल खींचकर सहस्र गुना वर्षा के रूप में लौटाता है!</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">नन्दिनी गो-सेवा एवं सिंह-प्रसंग</span>
          <p>संतान प्राप्ति हेतु गुरु वसिष्ठ के आश्रम में दिलीप व सुदक्षिणा ने कामधेनु-पुत्री <strong>नन्दिनी गाय</strong> की छाया की भाँति सेवा की। जब मायावी सिंह <em>कुम्भोदर</em> ने नन्दिनी पर आक्रमण किया, तो राजा ने गाय की रक्षा हेतु अपना शरीर अर्पित कर दिया—फलस्वरूप प्रसन्न होकर नन्दिनी ने उन्हें तेजस्वी पुत्र 'रघु' का वरदान दिया।</p>
        </div>
      `,
      questions: [
        {
          text: "राजा दिलीपः प्रजाभ्यः करं किमर्थम् आदत्ते स्म?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "स्वकीय-विलासाय" },
            { id: "b", text: "प्रजानां भूतये (सहस्रगुणं कल्याणाय)" },
            { id: "c", text: "शत्रु-मित्रतायै" },
            { id: "d", text: "स्वर्ण-सञ्चयाय" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'प्रजानामेव भूत्यर्थं स ताभ्यो बलिमग्रहीत्'—सूर्य की भाँति सहस्रगुना लौटाने के लिए ही वे कर लेते थे।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "राजा दिलीप ने गुरु वसिष्ठ के आश्रम में किस गाय की सेवा की?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सुरभि" },
            { id: "b", text: "नन्दिनी" },
            { id: "c", text: "कपिला" },
            { id: "d", text: "श्यामा" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "दिलीप और उनकी पत्नी सुदक्षिणा ने कामधेनु की पुत्री नन्दिनी गाय की निष्ठापूर्वक सेवा की।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: राजा दिलीप ने मायावी सिंह कुम्भोदर से नन्दिनी को बचाने के लिए धन-दौलत देने का प्रस्ताव रखा।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। उन्होंने गाय के बदले स्वयं का मांसपिंड रूपी शरीर सिंह के समक्ष अर्पित कर दिया था।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "दौवारिकस्य निष्ठा",
      description:
        "भास्वती भाग-1 पाठ 6 — पण्डित अम्बिकादत्तव्यास के 'शिवराजविजयम्' से उद्घृत, कर्तव्यनिष्ठ द्वारपाल (गौरसिंह) की अद्भुत देशभक्ति।",
      htmlContent: `
        <h2>1. पाठ-सार एवं कर्तव्य-बोध</h2>
        <p><strong>रचयिता:</strong> पण्डित अम्बिकादत्त व्यास (आधुनिक संस्कृत का प्रथम ऐतिहासिक उपन्यास 'शिवराजविजयम्')। रात्रि में शिवाजी के दुर्ग पर पहरा देते हुए द्वारपाल बिना परिचय-पत्र के एक तेजस्वी संन्यासी को अंदर जाने से रोक देता है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रलोभन पर कर्तव्य की विजय</span>
          <p>संन्यासी उसे अद्भुत रसायन द्वारा तांबे को सोना बनाने का लालच देता है, पर निर्धन द्वारपाल <em>"कदापि न, भवान् न गन्तुं शक्नोति"</em> कहकर अटल रहता है—तब संन्यासी अपना छद्म वेश उतारता है और वे स्वयं <strong>दुर्गपति (अफज़ल/गौरसिंह का स्वामी)</strong> निकलते हैं जो उसकी निष्ठा की परीक्षा ले रहे थे!</p>
        </div>
      `,
      questions: [
        {
          text: "'दौवारिकस्य निष्ठा' पाठः कस्मात् प्रसिद्ध-संस्कृत-उपन्यासात् संगृहीतः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कादम्बरी" },
            { id: "b", text: "शिवराजविजयम्" },
            { id: "c", text: "दशकुमारचरितम्" },
            { id: "d", text: "हर्षचरितम्" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अम्बिकादत्त व्यास रचित 'शिवराजविजयम्' से यह प्रसंग लिया गया है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "संन्यासी ने द्वारपाल को रिश्वत/प्रलोभन के रूप में क्या देने का प्रस्ताव दिया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "एक बड़ा राज्य" },
            { id: "b", text: "तांबे को सोना बनाने वाला रसायन" },
            { id: "c", text: "विदेशी घोड़े" },
            { id: "d", text: "राजमुकुट" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "संन्यासी ने स्वर्ण-निर्माण की रसायन-विद्या देने का लोभ दिया जिसे द्वारपाल ने ठुकरा दिया।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: द्वारपाल की परीक्षा लेने वाला संन्यासी वास्तव में शत्रु पक्ष का गुप्तचर था।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। वे स्वयं ही उसके दुर्ग के अध्यक्ष/स्वामी (दुर्गाध्यक्षः) थे, जिन्होंने निष्ठा की परीक्षा ली।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "ईशावास्योपनिषद्",
      description:
        "भास्वती भाग-1 पाठ 7 — शुक्ल यजुर्वेद का 40वाँ अध्याय: त्यागपूर्वक उपभोग, निष्काम कर्म और आत्मैक्य का वैदिक दर्शन।",
      htmlContent: `
        <h2>1. वैदिक दर्शन एवं प्रमुख मंत्र</h2>
        <p><strong>स्रोत:</strong> ईशावास्योपनिषद् (18 मंत्रों का अत्यंत संक्षिप्त किंतु गूढ़ उपनिषद्)।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख वैदिक सिद्धांत</span>
          <ul>
            <li><strong>प्रथम मंत्र:</strong> <em>"ईशावास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्। तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्॥"</em> — सारा संसार ईश्वर से व्याप्त है; अतः त्यागभाव से उपभोग करो, किसी के धन का लोभ मत करो।</li>
            <li><strong>निष्काम कर्म:</strong> शास्त्रविहित कर्म करते हुए सौ वर्ष जीने की इच्छा करनी चाहिए (<em>कुर्वन्नेवेह कर्माणि जिजीविषेच्छतं समाः</em>)।</li>
            <li><strong>समान दृष्टि:</strong> जो सभी प्राणियों को आत्मा में और आत्मा को सभी प्राणियों में देखता है, वह किसी से घृणा नहीं करता।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्' — इस मंत्र में क्या उपदेश दिया गया है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "त्यागपूर्वक उपभोग करो और किसी के धन का लोभ मत करो" },
            { id: "b", text: "अधिक से अधिक धन संचय करो" },
            { id: "c", text: "कर्म त्यागकर आलस्य करो" },
            { id: "d", text: "केवल उपवास करो" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "उपनिषद् सिखाता है कि इस सृष्टि का स्वामी ईश्वर है, इसलिए अनासक्त भाव से उपभोग करें और लोभ न करें।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "ईशावास्योपनिषद् किस वेद का भाग है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "ऋग्वेद" },
            { id: "b", text: "शुक्ल यजुर्वेद (40वाँ अध्याय)" },
            { id: "c", text: "सामवेद" },
            { id: "d", text: "अथर्ववेद" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "ईशावास्योपनिषद् शुक्ल यजुर्वेद संहिता का चालीसवाँ और अंतिम अध्याय है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: सभी भूतों (प्राणियों) को अपनी आत्मा में देखने वाला व्यक्ति किसी से घृणा (विजुगुप्सते) नहीं करता।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। 'यस्तु सर्वाणि भूतान्यात्मन्येवानुपश्यति... ततो न विजुगुप्सते।' ",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
    {
      title: "प्रतीक्षा",
      description:
        "भास्वती भाग-1 पाठ 8 — आधुनिक संस्कृत कथा, जिसमें मानवीय संवेदना, धैर्य, परोपकार और कर्तव्य-निष्ठा का मार्मिक चित्रण है।",
      htmlContent: `
        <h2>1. पाठ का सार एवं जीवन-मूल्य</h2>
        <p><strong>प्रतीक्षा</strong> आधुनिक संस्कृत साहित्य की एक हृदयस्पर्शी कथा है, जो बताती है कि मानव जीवन में धैर्य, करुणा और किसी के लौट आने की निष्कपट प्रतीक्षा संबंधों को जीवंत बनाए रखती है।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">प्रमुख संदेश एवं व्याकरण</span>
          <ul>
            <li>सामाजिक दायित्व और पारिवारिक स्नेह के बीच संतुलन बनाए रखना।</li>
            <li>विपरीत परिस्थितियों में भी आशा और संवेदनशीलता न खोना।</li>
            <li><strong>व्याकरण-अभ्यास:</strong> <em>प्रतीक्षा</em> = प्रति + ईक्षा (दीर्घ सन्धिः); <em>गन्तुम्</em> = गम् + तुमुन्।</li>
          </ul>
        </div>
      `,
      questions: [
        {
          text: "'प्रतीक्षा' इति पदे कः सन्धि-विच्छेदः शुद्धः अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "प्र + तीक्षा" },
            { id: "b", text: "प्रति + ईक्षा (दीर्घ सन्धिः)" },
            { id: "c", text: "प्रति + इक्षा" },
            { id: "d", text: "प्रती + क्षा" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "प्रति + ईक्षा में इ + ई = ई होकर दीर्घ सन्धि द्वारा 'प्रतीक्षा' बनता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'गन्तुम्' पद में कौन-सा प्रत्यय प्रयुक्त हुआ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "क्त्वा" },
            { id: "b", text: "ल्यप्" },
            { id: "c", text: "तुमुन्" },
            { id: "d", text: "शतृ" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "गम् + तुमुन् = गन्तुम् ('जाने के लिए')।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: 'प्रतीक्षा' पाठ आधुनिक संस्कृत कथा-साहित्य के अंतर्गत संकलित है जो मानवीय संवेदना और धैर्य की शिक्षा देता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। यह आधुनिक संस्कृत कथा-परंपरा का सुंदर उदाहरण है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
