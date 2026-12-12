import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS11_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "NCERT Class 11 English Core — Complete literary mastery of Hornbill (Prose & Poetry) and Snapshots (Supplementary Reader) along with CBSE reading comprehension, note-making, integrated grammar, and creative writing skills.",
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
    {
      title: "Class 11 English — Grammar, Note-Making & Creative Writing Unit Exam",
      description:
        "CBSE skills assessment covering Note-Making, Summarization, Tenses, Clauses, Classified Ads, Posters, Speech, and Debate writing.",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "Integrated CBSE Grammar, Note-Making & Creative Writing Skills",
      ],
    },
  ],
  chapters: [
    {
      title: "The Portrait of a Lady",
      description:
        "Hornbill Prose Ch. 1 — Khushwant Singh's tender biographical memoir tracing three evolving phases of his bond with his deeply spiritual grandmother.",
      htmlContent: `
        <h2>1. Author, Genre &amp; Central Theme</h2>
        <p><strong>Author:</strong> Khushwant Singh | <strong>Genre:</strong> Biographical Memoir. This poignant pen-portrait celebrates selfless intergenerational love, spiritual grace, quiet dignity in the face of change, and the unspoken bond between pure human souls and nature.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Three Evolving Phases of Their Relationship</span>
          <ul>
            <li><strong>Phase 1 — Village Childhood (Complete Companionship):</strong> Left behind by his parents, Khushwant and his grandmother are inseparable. She wakes him, bathes him while chanting monotonous morning prayers, prepares his wooden slate with yellow chalk, feeds him thick stale chapatti with butter and sugar, and walks him to the village temple school where the priest teaches the alphabet. On the way back, she throws stale chapattis to village dogs.</li>
            <li><strong>Phase 2 — City Life (The Turning Point):</strong> When his parents settle in the city, they still share a bedroom, yet distance grows. He attends an English school by motor bus—there are no stray dogs in the streets, so she feeds sparrows in the courtyard. She is distressed by Western science (Archimedes' principle, gravity) and deeply shocked by music lessons, which she regards as the monopoly of harlots and beggars, not gentlefolk.</li>
            <li><strong>Phase 3 — University &amp; Abroad (Seclusion Accepted Calmly):</strong> Moving to university brings a separate room—<em>"the common link of friendship was snapped."</em> She accepts seclusion with resignation, rarely leaving her spinning wheel (charkha), reciting prayers continuously, and reserving one afternoon half-hour to feed hundreds of chirping sparrows—her <em>"happiest half-hour of the day"</em>.</li>
          </ul>
        </div>

        <h2>2. Character Analysis, Imagery &amp; Symbolism</h2>
        <table>
          <thead>
            <tr>
              <th>Character / Motif</th>
              <th>Textual Evidence</th>
              <th>Literary Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Grandmother's Appearance</td>
              <td><em>"Like the winter landscape in the mountains, an expanse of pure white serenity"</em></td>
              <td>Simile portraying timeless purity, calmness, and inner peace despite wrinkles</td>
            </tr>
            <tr>
              <td>Grandfather's Portrait</td>
              <td>Big turban, loose-fitting clothes, long white beard covering chest; looked a hundred years old</td>
              <td>Contrasts grand, patriarchal permanence with grandmother's gentle humility</td>
            </tr>
            <tr>
              <td>Homecoming Celebration</td>
              <td>Collected neighbourhood women, thumped an old dilapidated drum, sang of homecoming of warriors</td>
              <td>Rare emotional outburst breaking her strict prayer routine—strain leads to her peaceful final fever</td>
            </tr>
            <tr>
              <td>Mourning Sparrows</td>
              <td>Sat silently scattered around her shroud, ignored bread crumbs, flew away noiselessly when body was carried</td>
              <td>Symbolic tribute by nature recognizing selfless compassion</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Extract-Based &amp; Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why was it hard for the author to believe his grandmother had once been young and pretty?</span>
          <p>For twenty years he had seen her only as an unchangingly old, short, fat, slightly bent lady hobbling in spotless white with silver locks scattered over her pale puckered face. The idea of her ever playing childhood games seemed <em>"quite absurd and undignified"</em>, like fables of prophets she used to tell.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did she omit her prayers only on the evening of his return?</span>
          <p>After five years abroad, she met him at the railway station without showing outward emotion, yet overwhelmed with joy at home she gathered neighbourhood women and sang homecoming songs on a sagging drum. The next morning a mild fever set in; knowing her end was near, she refused to waste any more time talking and lay peacefully telling her beads until the rosary fell from her lifeless fingers.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Q3 — Contrast Between Village and City Education</span>
          <p>Village education paired the alphabet with morning prayers and scriptures taught by a priest—making the grandmother feel involved. City English education introduced abstract science and music with zero scripture teaching, leaving her silently disapproving and helpless to assist his studies.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">CBSE Exam Tip</span>
          <ul>
            <li><strong>Never say she cried or protested aloud:</strong> Her reaction to English education and his five-year departure abroad was <em>dignified silence</em>—she kissed his forehead calmly at the station.</li>
            <li><strong>Quote High-Yield Phrases:</strong> Use <em>"winter landscape in the mountains"</em>, <em>"common link of friendship was snapped"</em>, and <em>"peaceful pallor"</em> in long answers.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "The Portrait of a Lady — Character & Quotes Revision Card",
          description: "Three phases summary, character adjectives, and key textual quotes for quick revision.",
          htmlContent: `
            <h2>Rapid Revision Card — The Portrait of a Lady</h2>
            <ul>
              <li><strong>Three Phases:</strong> Village (temples, stray dogs, wooden slate) &rarr; City (motor bus, English science &amp; music) &rarr; University (separate room, spinning wheel, sparrows).</li>
              <li><strong>Grandmother's Traits:</strong> Devout, stoic, affectionate, deeply religious, animal-loving, serene.</li>
              <li><strong>Key Simile:</strong> <em>"Winter landscape in the mountains"</em> (serenity &amp; purity).</li>
            </ul>
          `,
        },
      ],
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
          text: "Why did the grandmother feel distressed about the author's city English school lessons?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The school was too far from their house" },
            { id: "b", text: "There was no teaching about God and scriptures, and music was taught" },
            { id: "c", text: "The teachers were unkind to her grandson" },
            { id: "d", text: "They did not teach English grammar" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "She disapproved of Western science she couldn't help with, was hurt by the absence of religious scripture, and believed music had lewd associations.",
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
        "Hornbill Prose Ch. 2 — Gordon Cook and Alan East's gripping maritime survival narrative aboard Wavewalker.",
      htmlContent: `
        <h2>1. Context, Voyage &amp; Central Themes</h2>
        <p><strong>Authors:</strong> Gordon Cook &amp; Alan East | <strong>Theme:</strong> Courage under extreme adversity, scientific preparation, teamwork, and childlike resilience. In July 1976, a 37-year-old businessman, his wife Mary, son Jonathan (6), and daughter Suzanne (7) set sail from Plymouth, England in their professionally built 23-metre, 30-ton wooden-hulled yacht <em>Wavewalker</em> to duplicate Captain James Cook's 200-year-old round-the-world voyage.</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Stages of the Ordeal &amp; Crew Solidarity</span>
          <ul>
            <li><strong>Preparation &amp; Crew:</strong> Joined in Cape Town by two experienced crewmen—American <strong>Larry Vigil</strong> and Swiss <strong>Herb Seigler</strong>—to tackle the notoriously treacherous southern Indian Ocean.</li>
            <li><strong>The Disaster (January 2, 6 p.m.):</strong> After an eerie drop in wind, a colossal vertical wave nearly twice the height of previous waves smashed onto the starboard deck, shattering timbers, breaking the narrator's left ribs, cracking his teeth, and flooding the cabin.</li>
            <li><strong>Damage Control:</strong> Half-drowned, the narrator grabbed the wheel, stretched canvas and secured waterproof hatch covers over gaping starboard holes, rigged a spare electric pump from under the chartroom floor after debris clogged the hand pumps, and steered relentlessly through 36 hours of pumping.</li>
            <li><strong>Unshakable Children:</strong> Six-year-old Jonathan asked if they were going to die, then consoled his father: <em>"We aren't afraid of dying if we can all be together—you and Mummy, Sue and I."</em> Seven-year-old Sue hid a terrifying head bump and deep arm cut (later needing 6 minor operations) and made a humorous thank-you card so her parents wouldn't lose focus!</li>
          </ul>
        </div>

        <h2>2. Survival Timeline &amp; Nautical Details</h2>
        <table>
          <thead>
            <tr>
              <th>Date / Time</th>
              <th>Crisis / Action</th>
              <th>Outcome</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Dec 25</td>
              <td>3,500 km east of Cape Town; atrocious gales</td>
              <td>Celebrated Christmas peacefully with a Christmas tree</td>
            </tr>
            <tr>
              <td>Jan 2 (Dawn &rarr; 6 p.m.)</td>
              <td>Slowed yacht with storm jib &amp; heavy mooring rope; monstrous wave strikes</td>
              <td>Starboard hull bashed in; electric pumps short-circuit; 36 hrs hand-pumping</td>
            </tr>
            <tr>
              <td>Jan 4–5</td>
              <td>Water nearly cleared; first meal in 2 days (corned beef &amp; crackers); new storm hits</td>
              <td>Desperate calculation for tiny pinprick volcanic base <strong>Ile Amsterdam</strong></td>
            </tr>
            <tr>
              <td>Jan 6 (5–6 p.m.)</td>
              <td>Exhausted narrator dozes; Jon awakens him with <em>"Can I have a hug?"</em></td>
              <td>Sighted Ile Amsterdam right ahead; anchored safely with 28 inhabitants cheering</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Contrast Between Adults' and Children's Reactions</span>
          <p>Adults reacted with gritty technical endurance: Mary took the wheel for hours shouting that the decks were smashed; Larry and Herb pumped like madmen; the narrator patched leaks and recalculated drift using a spare compass without magnetic variation adjustment. The children displayed extraordinary emotional maturity—Jonathan's fearless unity inspired renewed fighting spirit, while Sue endured severe head pain silently so as not to burden her father.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did the narrator call Ile Amsterdam "the most beautiful island in the world"?</span>
          <p>Geographically, Ile Amsterdam was only a bleak chunk of volcanic rock with sparse vegetation, yet to the battered, dehydrated family after 36+ hours of fighting death, it symbolized shelter, solid earth, and miraculous survival.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Q3 — What lesson does the title convey?</span>
          <p>Spoken spontaneously by six-year-old Jonathan, the title transforms sheer physical terror into moral triumph: fear dissolves when love, unity, and collective courage bind a family together.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Mayday Calls:</strong> Explain why their Mayday distress calls went unanswered—they were in the most remote corner of the southern Indian Ocean!</li>
            <li><strong>Sextant Lost?</strong> The narrator could NOT use his sextant cleanly without accurate horizon readings, so he relied on wind speed, drift estimates, and an uncalibrated spare compass (guessing a 185° course).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "We're Not Afraid to Die — Timeline, Crew & Quotes Card",
          description: "Quick revision sheet of characters, nautical dates, survival actions, and key quotes.",
          htmlContent: `
            <h2>Rapid Revision Card — Wavewalker Voyage</h2>
            <ul>
              <li><strong>Yacht:</strong> <em>Wavewalker</em> (23m, 30-ton wooden hull); departed Plymouth July 1976.</li>
              <li><strong>Crew:</strong> Narrator, Mary, Jonathan (6), Suzanne (7) + Larry Vigil (USA) &amp; Herb Seigler (Swiss) from Cape Town.</li>
              <li><strong>Rescue Island:</strong> <em>Ile Amsterdam</em> (65 km wide volcanic rock, French scientific base, 28 inhabitants).</li>
              <li><strong>Key Quote:</strong> Jon — <em>"You're the best daddy in the whole world—and the best captain."</em></li>
            </ul>
          `,
        },
      ],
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
            "Using improvised compass/drift calculations, the narrator located Ile Amsterdam, a 65 km-wide volcanic island.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did the narrator's Mayday distress signals fail to bring rescue ships on January 2–3?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "They forgot to turn on the radio" },
            { id: "b", text: "They were in one of the most remote corners of the southern Indian Ocean out of range" },
            { id: "c", text: "The crew decided not to ask for help" },
            { id: "d", text: "The radio antenna remained intact but nobody spoke English" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "He notes there were no replies to their Mayday calls—not surprising in that remote corner of the world.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "Hornbill Prose Ch. 3 — A.R. Williams' investigative report on King Tutankhamun's 1922 tomb discovery, 1968 X-ray, and 2005 forensic CT scan.",
      htmlContent: `
        <h2>1. Historical Background &amp; Paradigm Shift in Archaeology</h2>
        <p><strong>Author:</strong> A.R. Williams | <strong>Genre:</strong> Historical / Scientific Investigative Report. <strong>King Tutankhamun</strong> was the final heir of a mighty royal family that ruled Egypt for centuries, dying mysteriously as a teenager over 3,300 years ago. On <strong>5 January 2005 at 6:00 p.m.</strong>, Tut became the first mummy scanned by a portable CT scanner—generating 1,700 digital X-ray slices in a bid to solve both <em>how</em> he died and <em>how old</em> he was.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">1922 Treasure Hunt vs 21st-Century Forensic Archaeology</span>
          <ul>
            <li><strong>Howard Carter (1922):</strong> British archaeologist who discovered Tut's intact tomb in the Valley of the Kings filled with gilded boards, games, bronze razors, linen undergarments, wine cases, and three nested coffins. When hardened ritual resins cemented Tut's body to the solid gold inner coffin, Carter had the mummy <em>chiselled out limb by limb</em> and reassembled on sand!</li>
            <li><strong>1968 Anatomy Professor's X-Ray:</strong> Revealed a startling clue beneath the hardened chest resin—Tut's <strong>breastbone and front ribs were missing</strong>!</li>
            <li><strong>2005 CT Scan (Dr. Zahi Hawass):</strong> Moved archaeology away from treasure-hunting toward medical forensics (0.62 mm head slices; full 3D virtual body reconstruction). Even though sand stalled cooling fans temporarily (the guard joked about the <em>"curse of the Pharaoh"</em>), backup fans completed the scan without damaging the mummy!</li>
          </ul>
        </div>

        <h2>2. The Amarna Dynasty Chronology</h2>
        <table>
          <thead>
            <tr>
              <th>Pharaoh</th>
              <th>Key Reign &amp; Historical Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Amenhotep III</td>
              <td>Tut's father or grandfather; ruled ~40 years at the golden peak of the 18th Dynasty</td>
            </tr>
            <tr>
              <td>Amenhotep IV (Akhenaten)</td>
              <td>Initiated Egypt's strangest ("wacky") era—promoted sun-disk <em>Aten</em>, smashed <em>Amun</em> images, closed temples, moved capital from Thebes to Akhetaten (Amarna)</td>
            </tr>
            <tr>
              <td>Smenkhkare</td>
              <td>Mysterious short-lived ruler who vanished almost without trace</td>
            </tr>
            <tr>
              <td>Tutankhaten &rarr; Tutankhamun</td>
              <td>Boy king ("Living Image of Amun"); restored old Amun worship; reigned ~9 years and died unexpectedly</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — How did Howard Carter defend chiselling King Tut's mummy?</span>
          <p>Carter noted that ritual ointments poured at burial had hardened over millennia, cementing Tut firmly to the solid gold coffin bottom. Leaving the coffin outside in 149&deg;F Egyptian sun failed to loosen the resin. Carter argued he had no practical choice: had he left the mummy stuck to gold, thieves would inevitably have circumvented guards and ripped the body apart to steal the gold.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Significance of the Floral Wreaths &amp; Everyday Objects</span>
          <p>Grave goods like board games, bronze razors, food, and wine reflect the ancient Egyptian belief in physical afterlife resurrection. Meanwhile, garlands of willow, olive leaves, wild celery, lotus petals, and cornflowers helped botanists pinpoint Tut's burial month as <strong>March or April</strong>.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Q3 — Atmosphere at the Valley of the Kings on Jan 5, 2005</span>
          <p>Angry winds stirred ghostly dust devils as dark-bellied clouds scudded across the desert sky, shrouding the stars—dramatizing ancient reverence when Tut was lifted from his tomb box for less than three hours to be scanned, and finally returned to rest under Orion (watcher of Osiris).</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Who brought the scanner?</strong> Donated by National Geographic Society and Siemens!</li>
            <li><strong>Did the 2005 scan prove murder?</strong> No—it did not confirm a blow-to-the-head murder; modern forensics noted an unhealed leg fracture alongside genetic frailty, leaving mystery alive.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Discovering Tut — Dates, Dynasty & Archaeology Revision Card",
          description: "Key dates (1922, 1968, 2005), 18th Dynasty rulers, and Carter vs Hawass contrast.",
          htmlContent: `
            <h2>Rapid Revision Card — Discovering Tut</h2>
            <ul>
              <li><strong>Key Dates:</strong> 1922 (Howard Carter discovery) &rarr; 1968 (X-ray finds missing ribs) &rarr; 5 Jan 2005 (Zahi Hawass CT Scan).</li>
              <li><strong>Burial Month Clues:</strong> Olive/willow leaves, lotus petals, cornflowers &rarr; <strong>March–April</strong>.</li>
              <li><strong>Akhenaten's Shift:</strong> Worshipped <em>Aten</em> (sun disk), destroyed <em>Amun</em>, shifted capital to <em>Akhetaten</em>.</li>
            </ul>
          `,
        },
      ],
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
          text: "The garlands of olive leaves, wild celery, lotus petals, and cornflowers found inside Tut's first coffin indicated that he was buried in:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "December or January" },
            { id: "b", text: "March or April" },
            { id: "c", text: "July or August" },
            { id: "d", text: "October or November" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Those spring flowers bloom in Egypt during March and April, revealing the seasonal timing of his funeral.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "Hornbill Prose Ch. 4 — Nani Palkhivala's urgent ecological essay on sustainable development, four biological systems, population crisis, and intergenerational stewardship.",
      htmlContent: `
        <h2>1. Author, Context &amp; The Holistic Worldview</h2>
        <p><strong>Author:</strong> Nani Palkhivala (published in <em>The Indian Express</em>, 24 November 1994). Tracing the rise of the <strong>Green Movement</strong> (launched in New Zealand in 1972), Palkhivala highlights humanity's paradigm shift—akin to Copernicus's revolution—from a mechanistic view of Earth as dead property to a <strong>holistic ecological worldview</strong> treating the planet as a living organism in declining health.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Concepts, Reports &amp; Quotations</span>
          <ul>
            <li><strong>Sustainable Development (Brundtland Report, 1987):</strong> Development that meets the needs of the present without compromising the ability of future generations to meet their own needs.</li>
            <li><strong>Lusaka Zoo Mirror (Zambia):</strong> An empty cage bearing the notice <em>"The world's most dangerous animal"</em> inside which stands a mirror—forcing humans to confront their own ecological destructiveness.</li>
            <li><strong>Lester R. Brown's Four Biological Systems:</strong> <strong>Fisheries, Forests, Grasslands, and Croplands</strong>—the foundation of the global economy, supplying food and nearly all raw materials for industry (except minerals/synthetics). All four are collapsing under unsustainable exploitation!</li>
            <li><strong>Margaret Thatcher's Stewardship Principle:</strong> <em>"No generation has a freehold on this earth. All we have is a life tenancy—with a full repairing lease."</em></li>
            <li><strong>Lester Brown's Intergenerational Debt:</strong> <em>"We have not inherited this earth from our forefathers; we have borrowed it from our children."</em></li>
          </ul>
        </div>

        <h2>2. India's Environmental Crisis &amp; Population Challenge</h2>
        <table>
          <thead>
            <tr>
              <th>Crisis Area</th>
              <th>Alarming Evidence Cited by Palkhivala</th>
              <th>Policy / Structural Insight</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Deforestation</td>
              <td><em>"Forests precede mankind; deserts follow."</em> India lost ~3.7 million acres/year (official ~1.5 million hectares!)</td>
              <td>World Bank estimated 5-fold jump in tree planting needed to meet fuelwood demand</td>
            </tr>
            <tr>
              <td>Constitutional Failure</td>
              <td><strong>Article 48A</strong> directs State to protect environment, forests &amp; wildlife</td>
              <td><em>"Laws are never respected nor enforced in India"</em> (e.g., casteism, untouchability, bonded labour)</td>
            </tr>
            <tr>
              <td>Population Explosion</td>
              <td>World population ~5.7 billion (1994); India ~920 million—more than Africa + South America combined</td>
              <td><strong>"Development is the best contraceptive"</strong>—education, health, and rising incomes naturally lower fertility!</td>
            </tr>
            <tr>
              <td>Era of Responsibility</td>
              <td>Shift toward corporate environmentalism (e.g., Edgar Woolard of DuPont as Chief Environmental Officer)</td>
              <td>Industry must lead transformation, not resist green compliance</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — What happens when the four biological systems exceed sustainable yields?</span>
          <p>When pushed past biological regeneration capacity, fisheries collapse, forests disappear, grasslands turn into barren wastelands, and croplands deteriorate. In protein-poor nations, firewood grows costlier than what goes inside the cooking pot—forcing people to burn precious dung that should fertilise the soil!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why does Palkhivala say "development is the best contraceptive"?</span>
          <p>Coercive population control backfires without social upliftment. When people gain education, basic healthcare, and rising incomes, fertility falls voluntarily. Otherwise, the rich grow richer while the poor beget children—condemning families to remain unemployed and impoverished.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Two Key Reports:</strong> Distinguish <em>Brandt Commission (1980, First Report)</em> asking <em>"Are we to leave our successors a scorched planet?"</em> from <em>Brundtland Commission (1987)</em> defining <strong>Sustainable Development</strong>!</li>
            <li><strong>Quote Accurately:</strong> Cite <em>"life tenancy—with a full repairing lease"</em> (Thatcher) and <em>"borrowed from our children"</em> (Lester Brown) cleanly.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "The Ailing Planet — Quotes, Biological Systems & Policy Card",
          description: "High-yield revision sheet for quotes, 4 biological systems, Article 48A, and population view.",
          htmlContent: `
            <h2>Rapid Revision Card — The Ailing Planet</h2>
            <ul>
              <li><strong>4 Biological Systems (Lester Brown):</strong> Fisheries, Forests, Grasslands, Croplands.</li>
              <li><strong>Article 48A:</strong> Constitutional mandate for State to protect forests &amp; wildlife.</li>
              <li><strong>Key Quotes:</strong> <em>"Forests precede mankind; deserts follow."</em> | <em>"Development is the best contraceptive."</em> | <em>"Life tenancy with a full repairing lease."</em></li>
            </ul>
          `,
        },
      ],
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
          text: "What did Margaret Thatcher compare humanity's relationship with the Earth to?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Absolute freehold ownership" },
            { id: "b", text: "A life tenancy with a full repairing lease" },
            { id: "c", text: "An unlimited mining license" },
            { id: "d", text: "A temporary tourist visa" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "She famously stated: 'No generation has a freehold on this earth. All we have is a life tenancy—with a full repairing lease.'",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        <h2>1. Author, Genre &amp; Alternate-History Premise</h2>
        <p><strong>Author:</strong> Prof. Jayant Narlikar (renowned Indian astrophysicist) | <strong>Genre:</strong> Speculative Science Fiction. What if the Marathas had won the <strong>Third Battle of Panipat (1761)</strong>? Historian <strong>Prof. Gangadharpant Gaitonde</strong>, travelling from Pune to Bombay, is stunned to find himself in a parallel India that was never fully colonised by the British!</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Gaitonde's Journey Through the Alternate Bombay</span>
          <ul>
            <li><strong>Jijamata Express &amp; Victoria Terminus:</strong> Passing Sarhad station, Gaitonde sees British-style blue carriages stamped <em>GBMR (Greater Bombay Metropolitan Railway)</em> and Anglo-Indians/British officers inside a tiny Bombay lease—while Hornby Road features modern Indian banks (Forbes Building, where his son Vinay works—except no Vinay Gaitonde exists on the receptionist's roll!).</li>
            <li><strong>Town Hall Library &amp; <em>Bhausahebanchi Bakhar</em>:</strong> Reading his own 5th volume of history, Gaitonde discovers the bifurcation point: at Panipat, a bullet brushed past <strong>Vishwasrao's ear</strong> instead of killing him! Inspired by his survival and Bhausaheb's leadership, the Marathas crushed Abdali, confining East India Company to Bombay, Calcutta, and Madras, and steering India toward a confident scientific democracy by the 20th century!</li>
            <li><strong>Azad Maidan Incident:</strong> Seeing a lecture without a speaker on the dais (only an empty presidential chair!), Gaitonde climbs the stage to chair it out of habit—only to be pelted with tomatoes and eggs by an audience that long ago abolished ceremonial chairpersons, and swept off the platform—waking up in his own world after two days!</li>
          </ul>
        </div>

        <h2>2. Two Worlds &amp; Rajendra Deshpande's Scientific Explanations</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Our Historical World</th>
              <th>Parallel World (Gaitonde's Experience)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Panipat (1761)</td>
              <td>Vishwasrao killed; Marathas defeated; British expanded across India</td>
              <td>Bullet missed Vishwasrao; Marathas victorious; India modernized independently</td>
            </tr>
            <tr>
              <td>Azad Maidan Seminars</td>
              <td>Presidential chair &amp; formal introductory speeches</td>
              <td>No chairperson allowed; speaker speaks directly to audience</td>
            </tr>
            <tr>
              <td>Scientific Bridges</td>
              <td colspan="2"><strong>1. Catastrophe Theory (René Thom):</strong> Tiny trigger at a critical cusp causes sudden jump between states.<br><strong>2. Quantum Non-Determinism:</strong> Electron/macroscopic realities coexist; Gaitonde's colliding mind transitioned at the moment of the truck crash while clutching the torn <em>Bakhar</em> page!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — What physical proof convinced Rajendra Deshpande that Gaitonde's experience wasn't a hallucination?</span>
          <p>At Town Hall, Gaitonde had inadvertently slipped the torn page of <em>Bhausahebanchi Bakhar</em> describing Vishwasrao's narrow escape into his coat pocket—while the remaining book lay open on the table! That physical page remained in his pocket in our real world, proving an actual crossover between parallel worlds had occurred.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did Gaitonde cancel his 1000th seminar presidential address at Panipat?</span>
          <p>Bruised by the hostile crowd at Azad Maidan shouting <em>"Keep to the platform, empty chair!"</em>, Gaitonde realized ceremonial chairs distracted from the speaker's substance—and felt he had already delivered his thousandth speech on that chaotic stage!</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Was he hit by a train or truck?</strong> Gaitonde was walking and collided with a <strong>truck</strong> right before transitioning—he did not die on the railway!</li>
            <li><strong>Link History + Physics:</strong> Always mention <em>both</em> Catastrophe Theory AND Quantum Mechanics (observer transition) in 5-mark answers.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "The Adventure — Panipat Turning Point & Science Theory Card",
          description: "Comparison of both realities, Catastrophe Theory, Quantum Theory, and Azad Maidan incident.",
          htmlContent: `
            <h2>Rapid Revision Card — The Adventure</h2>
            <ul>
              <li><strong>Turning Point:</strong> Bullet missed Vishwasrao at Panipat (1761) &rarr; Maratha victory &amp; sovereign India.</li>
              <li><strong>Proof:</strong> Torn page of <em>Bhausahebanchi Bakhar</em> found in Gaitonde's real-world pocket.</li>
              <li><strong>2 Theories (Rajendra Deshpande):</strong> Catastrophe Theory (small trigger, huge shift) + Quantum Indeterminacy (coexisting parallel worlds).</li>
            </ul>
          `,
        },
      ],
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
          text: "What tangible physical evidence proved to Rajendra Deshpande that Professor Gaitonde had not merely imagined his parallel-world journey?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A GBMR train ticket from Victoria Terminus" },
            { id: "b", text: "The torn page of Bhausahebanchi Bakhar still inside his coat pocket" },
            { id: "c", text: "A photograph of Vishwasrao" },
            { id: "d", text: "His son Vinay's office badge" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Gaitonde had absentmindedly slipped the torn Bakhar page recording the alternate Panipat outcome into his pocket in Town Hall Library.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "Hornbill Prose Ch. 6 — Nick Middleton's vivid high-altitude travelogue across the Tibetan plateau from Ravu to Darchen to complete the Mount Kailash kora.",
      htmlContent: `
        <h2>1. Author, Genre &amp; Geographical Journey</h2>
        <p><strong>Author:</strong> Nick Middleton (Oxford geographer &amp; travel writer) | <strong>Genre:</strong> Travelogue. Following the ancient trade artery connecting China and the West, Middleton sets out from <strong>Ravu</strong> across the high Tibetan Changtang plateau (5,210 m passes) via <strong>Hor</strong> and <strong>Darchen</strong> to complete the sacred <strong>Mount Kailash <em>kora</em></strong> (circumambulation).</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Route, Companions &amp; Cultural Observations</span>
          <ul>
            <li><strong>Departure from Ravu (Lhamo's Gift):</strong> Lhamo gives Middleton a long-sleeved sheepskin coat (<em>drokba</em> coat) worn by Tibetan nomads against freezing mountain winds.</li>
            <li><strong>Tsetan &amp; Daniel:</strong> Skillful Tibetan driver <strong>Tsetan</strong> drives them through icy tracks by scattering handfuls of dirt over frozen snow so the wheels grip. Seeing wild asses (<em>kyang</em>), nomadic black tents guarded by huge shaggy <strong>Tibetan mastiffs</strong> (once prized in China's imperial courts as hunting dogs!), and salt flats, they cross the 5,210 m pass, tie white prayer scarves around cairns, and drop to <strong>Hor</strong> (4,760 m).</li>
            <li><strong>Hor vs Romantic Accounts:</strong> Beside the sacred turquoise <strong>Lake Manasarovar</strong> (source of Indus, Ganges, Sutlej, Brahmaputra), Middleton is disillusioned by Hor—a grim, miserable, dusty town devoid of vegetation with accumulated refuse, utterly unlike the ecstatic reverence recorded by Japanese monk Ekai Kawaguchi (1900) and Swedish explorer Sven Hedin (1902)!</li>
            <li><strong>Darchen &amp; Meeting Norbu:</strong> Suffering blocked nostrils and altitude sickness, Middleton barely sleeps in Darchen until treated by a Tibetan herbal doctor. Left alone when Tsetan drives back to Lhasa, he meets <strong>Norbu</strong>—an English-speaking Tibetan academic from Beijing's Institute of Ethnic Literature writing papers on the Kailash <em>kora</em>.</li>
          </ul>
        </div>

        <h2>2. Character Sketches &amp; Literary Contrasts</h2>
        <table>
          <thead>
            <tr>
              <th>Character / Place</th>
              <th>Key Details</th>
              <th>Role in Travelogue</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tsetan</td>
              <td>Calm, practical, observant Buddhist driver; knows shortcuts &amp; snow-driving tricks</td>
              <td>Ensures physical safety and leaves only after Middleton recovers at Darchen</td>
            </tr>
            <tr>
              <td>Norbu</td>
              <td>Overweight, academic, wears windcheater &amp; metal-rimmed glasses; carries heavy luggage</td>
              <td>Humorous, realistic companion who prefers hiring yaks over fanatical prostration</td>
            </tr>
            <tr>
              <td>Hor vs Manasarovar</td>
              <td>Filthy, dusty settlement sitting right on the shore of Asia's holiest lake</td>
              <td>Highlights sharp irony between spiritual myth and modern neglect</td>
            </tr>
            <tr>
              <td>Tibetan Mastiffs</td>
              <td>Coal-black, massive, fearless guard dogs chasing the jeep relentlessly</td>
              <td>Illustrates fierce nomadic survival &amp; historical Silk Road prestige</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Describe Middleton's miserable sleepless night in Darchen and his recovery</span>
          <p>At 4,760 m, Middleton's cold-blocked nostrils forced mouth-breathing; each time he lay down, his sinuses filled completely and his chest felt strangely heavy, terrifying him that if he fell asleep he might never wake up. Next morning, Tsetan took him to Darchen Medical College where a Tibetan doctor in a thick pullover diagnosed cold aggravated by altitude and prescribed a five-day herbal kit of brown powder pellets and little spheres—giving him his first sound sleep that very night!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why was Norbu an ideal companion for the author?</span>
          <p>Middleton arrived before the pilgrimage season and dreaded trekking around Kailash entirely alone, yet feared zealous pilgrims who prostrated full-length along the icy path. Norbu—equally unathletic, humorous (<em>"My tummy is too big!"</em>), English-speaking, and keen to hire yaks to carry luggage—matched Middleton's pace and sensibility perfectly.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Why did Tsetan say he didn't care if Middleton died?</strong> As a devout Buddhist, Tsetan believed death wasn't tragic spiritually—he only joked it would be <em>bad for business</em> if a tourist died in his care!</li>
            <li><strong>Darchen's Timing:</strong> The town felt deserted because Middleton came in <em>early spring</em> before peak pilgrim season.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Silk Road — Route, Characters & Hor-Darchen Revision Card",
          description: "Travel route map, Lhamo/Tsetan/Norbu roles, Tibetan mastiffs, and Darchen cure.",
          htmlContent: `
            <h2>Rapid Revision Card — Silk Road</h2>
            <ul>
              <li><strong>Route:</strong> Ravu &rarr; 5,210 m Pass &rarr; Hor (Lake Manasarovar) &rarr; Darchen (4,760 m) &rarr; Mt. Kailash <em>kora</em>.</li>
              <li><strong>Characters:</strong> Lhamo (sheepskin coat), Daniel (returned from Hor to Lhasa), Tsetan (driver), Norbu (Beijing academic).</li>
              <li><strong>Treatment:</strong> 5-day Tibetan herbal course cured altitude-cold insomnia overnight.</li>
            </ul>
          `,
        },
      ],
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
          text: "How did Tsetan safely navigate the jeep over snow-covered icy stretches near the 5,210 m pass?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He waited three days for the snow to melt" },
            { id: "b", text: "He scooped handfuls of dirt onto the frozen surface to give tyres traction" },
            { id: "c", text: "He attached metal chains around the axle" },
            { id: "d", text: "He drove off the cliff edge to avoid ice" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Tsetan and Daniel flung handfuls of dirt across the slippery frozen snow so the vehicle could cross without skidding into the drop.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "Hornbill Poem 1 — Shirley Toulson's poignant elegy contrasting human mortality and fleeting time with nature's enduring permanence across three stages.",
      htmlContent: `
        <h2>1. Poet, Genre &amp; Three Chronological Stages</h2>
        <p><strong>Poet:</strong> Shirley Toulson | <strong>Genre:</strong> Elegiac Lyric Poem. Gazing at a cardboard-mounted photograph of her twelve-year-old mother paddling in the sea with cousins Betty and Dolly, the poet meditates on <strong>time, aging, nostalgia, nature's timelessness, and speechless grief</strong>.</p>

        <table>
          <thead>
            <tr>
              <th>Phase / Time</th>
              <th>Poetic Scene</th>
              <th>Emotional Tone</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Stage 1: Past (~12-year-old Mother)</td>
              <td>Three girls paddling at the beach holding her hands; smiling through wet hair at the uncle's camera</td>
              <td>Carefree childhood innocence &amp; joy</td>
            </tr>
            <tr>
              <td>Stage 2: 20–30 Years Later</td>
              <td>Mother laughs fondly looking at the snapshot: <em>"See Betty and Dolly, and look how they dressed us for the beach!"</em></td>
              <td>Bittersweet nostalgia—<em>"The sea holiday was her past, mine is her laughter"</em></td>
            </tr>
            <tr>
              <td>Stage 3: Present (~12 Years After Death)</td>
              <td>Mother has been dead nearly as many years as that girl lived; poet stands before silent absence</td>
              <td>Resigned, mute sorrow—<em>"Its silence silences"</em></td>
            </tr>
          </tbody>
        </table>

        <h2>2. Poetic Devices &amp; Deep Symbolism</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">High-Yield Literary Devices</span>
          <ul>
            <li><strong>Alliteration:</strong> <em>"stood still to smile"</em> (s), <em>"terribly transient"</em> (t), <em>"silence silences"</em> (s).</li>
            <li><strong>Transferred Epithet:</strong> <em>"terribly transient feet"</em>—human life itself (not just feet) is fleeting and mortal!</li>
            <li><strong>Oxymoron:</strong> <em>"laboured ease of loss"</em>—contrasting words combined to express how both mother and daughter strive to bear permanent loss with outward calm.</li>
            <li><strong>Contrast (Permanence vs Transience):</strong> The sea <em>"appears to have changed less"</em> while washing away the <em>"terribly transient feet"</em>—nature endures while human life passes swiftly.</li>
            <li><strong>Personification:</strong> <em>"Its silence silences"</em>—the photograph's overwhelming silence stills the poet's voice completely.</li>
          </ul>
        </div>

        <h2>3. Extract-Based &amp; Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Explain "The sea holiday was her past, mine is her laughter"</span>
          <p>For the mother, the joyous childhood beach outing became an unreachable memory after growing up; decades later, for the grieving daughter, even her mother's warm laughter at that snapshot has become a vanished past.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Explain "Both wry with the laboured ease of loss"</span>
          <p>Both mother (losing youth) and poet (losing mother) wear a crooked, wry smile—struggling with painful effort (<em>laboured</em>) to pretend easy acceptance (<em>ease</em>) of an irreversible loss.</p>
        </div>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Solved Q3 — Why does the poem end with "Its silence silences"?</span>
          <p>Deep bereavement cannot be captured by ordinary words. The deafening silence of the mother's absence (the stillness of that lifeless cardboard frame) leaves the poet utterly mute.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>What does "Cardboard" signify?</strong> Unlike digital frames, "cardboard" evokes an old, fragile, faded pre-digital photograph—emphasizing the passage of decades!</li>
            <li><strong>Who took the photo?</strong> The mother's <strong>uncle</strong> (not Shirley Toulson, who wasn't even born yet!).</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "A Photograph — Poetic Devices & 3-Stage Summary Card",
          description: "Quick revision of Transferred Epithet, Oxymoron, Alliteration, and stanza themes.",
          htmlContent: `
            <h2>Rapid Revision Card — A Photograph</h2>
            <ul>
              <li><strong>Devices:</strong> Transferred Epithet (<em>terribly transient feet</em>), Oxymoron (<em>laboured ease</em>), Alliteration (<em>stood still to smile, silence silences</em>).</li>
              <li><strong>Three Stages:</strong> Beach Childhood &rarr; Mother's Nostalgic Laughter &rarr; Poet's Silent Grief.</li>
              <li><strong>Central Contrast:</strong> Immortal Sea vs Transient Human Life.</li>
            </ul>
          `,
        },
      ],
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
          text: "What does the phrase 'Both wry with the laboured ease of loss' convey?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both cousins forgot their beach trip" },
            { id: "b", text: "Both mother and poet struggle painfully to accept their irreversible losses" },
            { id: "c", text: "The photograph was lost in the sea" },
            { id: "d", text: "The uncle lost his camera" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Mother lost her childhood holiday while the poet lost her mother's laughter; both accept loss with ironic, effortful calm (oxymoron).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "Hornbill Poem 2 — Ted Hughes' vivid nature poem on how a mother goldfinch vitalizes a silent autumn Laburnum tree into a buzzing engine of life.",
      htmlContent: `
        <h2>1. Poet, Setting &amp; Circular Structure</h2>
        <p><strong>Poet:</strong> Ted Hughes | <strong>Theme:</strong> Symbiotic vitality in nature and maternal energy. On a quiet, sunlit September afternoon, a Laburnum tree stands motionless—its leaves yellowing and toxic seeds fallen—until a yellow <strong>goldfinch</strong> darts into the branches to feed her chicks, transforming the silent tree into a vibrant musical machine before launching back into the infinite sky.</p>

        <h2>2. Poetic Devices &amp; Imagery Analysis</h2>
        <table>
          <thead>
            <tr>
              <th>Line / Phrase</th>
              <th>Poetic Device</th>
              <th>Sensory / Thematic Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><em>"sleek as a lizard, and alert, and abrupt"</em></td>
              <td><strong>Simile</strong> &amp; Alliteration</td>
              <td>Captures the swift, darting, cautious precision of the mother bird</td>
            </tr>
            <tr>
              <td><em>"It is the engine of her family"</em></td>
              <td><strong>Metaphor</strong></td>
              <td>Just as an engine drives a machine, the goldfinch fuels and energizes her brood</td>
            </tr>
            <tr>
              <td><em>"chitterings, and a tremor of wings, and trillings"</em></td>
              <td><strong>Onomatopoeia</strong></td>
              <td>Floods the poem with sudden acoustic burst of nestling excitement</td>
            </tr>
            <tr>
              <td><em>"the whole tree trembles and thrills"</em></td>
              <td><strong>Personification</strong> &amp; Alliteration</td>
              <td>Tree becomes alive, quivering with maternal joy alongside the chicks</td>
            </tr>
            <tr>
              <td><em>"her barred face identity mask"</em></td>
              <td><strong>Metaphor</strong> (Transferred/Visual)</td>
              <td>Black-striped face contrasts with yellow plumage, camouflaged in yellow leaves</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Symbiosis &amp; The Colour Yellow</span>
          <p>Both the autumn Laburnum (yellowing leaves, yellow sunlight) and the yellow-feathered goldfinch blend seamlessly—camouflage protects the nestlings from predators, while the Laburnum's poisonous seeds further deter threats. In return, the bird fills the lonely tree with temporary warmth and song.</p>
        </div>

        <h2>3. Extract-Based &amp; Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Compare the Laburnum tree before, during, and after the goldfinch's visit</span>
          <p><strong>Before:</strong> Dead-still, silent, yellowing September stillness. <strong>During:</strong> Alive like a roaring machine—trembling branches, chitterings, wing-flutters as she feeds each chick ("stokes it full"). <strong>After:</strong> She launches with eerie delicate whistle-chirrups into the infinite sky, and the Laburnum <em>"subsides to empty"</em>—returning to silence.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why is the goldfinch's movement compared to a lizard?</span>
          <p>A lizard glides smoothly yet turns abruptly and stays hyper-alert for danger. Similarly, the mother goldfinch slips cautiously into the dense foliage to avoid revealing her hidden nest to hawks.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Rhyme Scheme:</strong> Free verse—do NOT mark it as rhyming couplets!</li>
            <li><strong>"Barred face identity mask":</strong> The black bars across the goldfinch's face make it look like a mask that distinguishes her identity yet blends into shadowed twigs.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "The Laburnum Top — Devices, Symbiosis & Arc Card",
          description: "Quick revision of Simile, Metaphor, Personification, Onomatopoeia, and 3-part narrative arc.",
          htmlContent: `
            <h2>Rapid Revision Card — The Laburnum Top</h2>
            <ul>
              <li><strong>Arc:</strong> Silence (autumn stillness) &rarr; Explosion of Life (feeding chicks) &rarr; Empty Silence.</li>
              <li><strong>Key Metaphors:</strong> <em>"engine of her family"</em>; <em>"barred face identity mask"</em>.</li>
              <li><strong>Key Simile:</strong> <em>"sleek as a lizard"</em>.</li>
              <li><strong>Visual Motif:</strong> Yellow September sunlight + yellowing leaves + yellow goldfinch = camouflage!</li>
            </ul>
          `,
        },
      ],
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
          text: "What does the metaphor 'It is the engine of her family' mean in 'The Laburnum Top'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A noisy tractor is parked under the tree" },
            { id: "b", text: "The mother goldfinch feeds and powers the life and energy of her nestlings" },
            { id: "c", text: "The wind blows hard through the branches" },
            { id: "d", text: "The tree roots pump water rapidly" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "She 'stokes it full' with food and activity, acting as the vital driving force for her young chicks.",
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
        "Hornbill Poem 3 — Walt Whitman's lyrical dialogue personifying the rain and comparing the hydrological cycle to the eternal cycle of poetry and song.",
      htmlContent: `
        <h2>1. Poet, Dialogue Structure &amp; Central Parallelism</h2>
        <p><strong>Poet:</strong> Walt Whitman (American transcendentalist poet, free verse). Looking up at a gentle falling shower, the poet asks, <em>"And who art thou?"</em>—and astonishingly, the rain replies in a resonant voice: <em>"I am the Poem of Earth."</em> Through this dialogue, Whitman draws a profound parallel between the <strong>water cycle</strong> and the <strong>creative cycle of art/poetry</strong>.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Rain Cycle vs Song Cycle (Two Parallel Arcs)</span>
          <ul>
            <li><strong>The Rain's Cycle:</strong> Rises eternally, unseen and untouched (<em>"impalpable"</em>), as water vapour out of land and the <em>"bottomless sea"</em> upward to heaven; condenses into vaguely formed clouds (changed in form, yet identical in essence); descends to bathe droughts, wash away dust layers, and awaken latent, unborn seeds—giving back life and purity to its own origin!</li>
            <li><strong>The Song's Cycle (Parenthetical Final Two Lines):</strong> Just like rain, a song originates in the poet's heart (<em>"birth-place"</em>), wanders outward into the world—<em>"reck'd or unreck'd"</em> (noticed or ignored by listeners)—and after fulfilling its purpose, returns <em>"duly with love"</em> to its creator.</li>
          </ul>
        </div>

        <h2>2. Poetic Devices &amp; Key Vocabulary</h2>
        <table>
          <thead>
            <tr>
              <th>Expression / Line</th>
              <th>Poetic Device / Meaning</th>
              <th>Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><em>"said the voice of the rain"</em></td>
              <td><strong>Personification</strong></td>
              <td>Rain is given a sentient, articulate human voice</td>
            </tr>
            <tr>
              <td><em>"I am the Poem of Earth"</em></td>
              <td><strong>Metaphor</strong></td>
              <td>Rain brings rhythm, beauty, and renewal to Earth just as poetry elevates the soul</td>
            </tr>
            <tr>
              <td><em>"bottomless sea"</em></td>
              <td><strong>Hyperbole</strong></td>
              <td>Exaggerates the vast, mysterious depths of oceans</td>
            </tr>
            <tr>
              <td><em>"Impalpable"</em></td>
              <td>Cannot be felt by touch</td>
              <td>Invisible rising evaporation vapour</td>
            </tr>
            <tr>
              <td><em>"Reck'd or unreck'd"</em></td>
              <td>Heeded/appreciated or ignored</td>
              <td>True art continues blessing the world regardless of applause</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Extract-Based &amp; Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Explain "Altogether changed, and yet the same"</span>
          <p>When water evaporates from earth and sea, rises as invisible vapour, condenses into clouds, and falls as liquid rain, its physical state and shape change completely—yet its chemical essence (H<sub>2</sub>O) remains unchanged, symbolizing unity beneath transformation.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why are the last two lines placed within parentheses (brackets)?</span>
          <p>The brackets signal a reflective aside in the poet's own voice (no longer the rain speaking). Stepping back from the dialogue, Whitman quietly observes that the song/poem behaves identically to rain—completing a loving cycle back to its origin.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Two Voices in the Poem:</strong> Lines 1–2 = Poet asks; Lines 3–9 = Rain answers; Lines 10–11 (in brackets) = Poet's own reflection on Song!</li>
            <li><strong>"Latent, unborn":</strong> Seeds buried in dry soil cannot sprout without rain; rain does not create them from nothing, it awakens hidden potential!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "The Voice of the Rain — Parallel Cycle & Devices Card",
          description: "Comparison of Rain cycle vs Song cycle, vocabulary, and poetic devices.",
          htmlContent: `
            <h2>Rapid Revision Card — The Voice of the Rain</h2>
            <ul>
              <li><strong>Speaker Shift:</strong> Poet (Q) &rarr; Rain (<em>"Poem of Earth"</em>) &rarr; Poet's bracketed reflection on Song.</li>
              <li><strong>Devices:</strong> Personification, Metaphor (<em>Poem of Earth</em>), Hyperbole (<em>bottomless sea</em>), Antithesis (<em>day and night, reck'd or unreck'd</em>).</li>
              <li><strong>Core Theme:</strong> Cyclic regeneration—nature and poetry purify and return love to their source.</li>
            </ul>
          `,
        },
      ],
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
          text: "What does the rain mean by saying 'I give back life to my own origin'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Rain dries up oceans permanently" },
            { id: "b", text: "Originating from Earth as vapour, rain returns to nourish seeds and purify Earth" },
            { id: "c", text: "Rain only falls over deserts" },
            { id: "d", text: "Rain destroys mountains" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Rising from Earth's land and sea, rain descends to quench droughts, awaken latent seeds, and make Earth pure and beauteous.",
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
        "Hornbill Poem 4 — Markus Natten's philosophical inquiry into when and where childhood innocence vanishes into rationalism, awareness of adult hypocrisy, and individuality.",
      htmlContent: `
        <h2>1. Poet, Structure &amp; Central Question</h2>
        <p><strong>Poet:</strong> Markus Natten | <strong>Genre:</strong> Reflective Philosophical Lyric. Childhood does not vanish on a single birthday; rather, it slips away silently as a young mind awakens to logic, disillusionment, and independent selfhood. Across four stanzas, the poet asks <em>"When did my childhood go?"</em> three times—before shifting in the finale to ask <em>"Where did my childhood go?"</em></p>

        <h2>2. Stanza-by-Stanza Milestones &amp; Psychological Shifts</h2>
        <table>
          <thead>
            <tr>
              <th>Stanza</th>
              <th>Textual Milestone</th>
              <th>Psychological / Philosophical Stage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Stanza 1</td>
              <td>Ceased to be eleven; realized <em>"Hell and Heaven could not be found in Geography"</em></td>
              <td><strong>Rationalism &amp; Empirical Skepticism:</strong> Rejecting blind fairy-tale beliefs for scientific reason</td>
            </tr>
            <tr>
              <td>Stanza 2</td>
              <td>Noticed adults <em>"talked of love and preached of love, but did not act so lovingly"</em></td>
              <td><strong>Awareness of Adult Hypocrisy:</strong> Loss of blind idealization of elders</td>
            </tr>
            <tr>
              <td>Stanza 3</td>
              <td>Discovered <em>"my mind was really mine, to use whichever way I choose"</em></td>
              <td><strong>Individuality &amp; Self-Reliance:</strong> Independent thought free from others' dictation</td>
            </tr>
            <tr>
              <td>Stanza 4</td>
              <td><em>"Where did my childhood go? ... It went to some forgotten place, that's hidden in an infant's face."</em></td>
              <td><strong>Acceptance &amp; Nostalgia:</strong> Innocence cannot be recovered in adults; it survives purely in infants</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Poetic Devices &amp; Solved CBSE Questions</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Poetic Devices in 'Childhood'</span>
          <ul>
            <li><strong>Refrain:</strong> Repeated questioning lines <em>"When did my childhood go?"</em> and <em>"Was that the day!"</em> create haunting musical introspection.</li>
            <li><strong>Antithesis:</strong> <em>"Hell and Heaven"</em>, <em>"talked/preached vs did not act"</em>—contrasting ideals against reality.</li>
            <li><strong>Alliteration:</strong> <em>"The time", "my mind", "whichever way", "forgotten place"</em>.</li>
            <li><strong>Inversion:</strong> <em>"To use whichever way I choose"</em> (poetic word-order emphasis).</li>
          </ul>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why does Stanza 4 shift from "When" to "Where"?</span>
          <p>In Stanzas 1–3, the poet tests three plausible moments—crossing age eleven, spotting adult hypocrisy, and claiming mental independence—yet realizes growing up is gradual, not pinned to a calendar date. Accepting that childhood is irrevocably gone, he shifts from <em>when</em> to <em>where</em>, concluding its pure essence now lives only in an infant's guileless face.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Is losing childhood portrayed as purely tragic?</span>
          <p>No! While losing naive innocence and discovering adult double-standards is bittersweet, Stanza 3 celebrates a proud intellectual triumph: discovering that his mind belongs solely to himself, capable of original thoughts (<em>"not those of other people"</em>).</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Three Buzzwords for CBSE Answers:</strong> Always write the exact conceptual triad—<strong>Rationalism</strong> (Stanza 1), <strong>Hypocrisy</strong> (Stanza 2), and <strong>Individuality</strong> (Stanza 3)!</li>
            <li><strong>"Ceased to be eleven":</strong> Means turning twelve/entering adolescence—NOT staying eleven!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Childhood — Triad (Rationalism, Hypocrisy, Individuality) Card",
          description: "Stanza-by-stanza summary, poetic devices, and When-to-Where shift.",
          htmlContent: `
            <h2>Rapid Revision Card — Childhood (Markus Natten)</h2>
            <ul>
              <li><strong>Stanza 1:</strong> Rationalism (no Hell/Heaven on map; passed age 11).</li>
              <li><strong>Stanza 2:</strong> Hypocrisy (adults preach love, act unlovingly).</li>
              <li><strong>Stanza 3:</strong> Individuality (<em>"my mind was really mine"</em>).</li>
              <li><strong>Stanza 4:</strong> <em>"Where?"</em> &rarr; Hidden in an infant's face (innocence preserved).</li>
            </ul>
          `,
        },
      ],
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
          text: "Why does the poet shift his question from 'When did my childhood go?' in the first three stanzas to 'Where did my childhood go?' in the final stanza?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He forgot his own date of birth" },
            { id: "b", text: "He realizes childhood ends gradually rather than on a single date and wonders where its innocence survives" },
            { id: "c", text: "He lost his childhood photographs while travelling" },
            { id: "d", text: "He wants to blame his Geography teacher" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Accepting that childhood's disappearance cannot be pinned to one moment, he reflects on where pure innocence still resides—finding it in an infant's face.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "Hornbill Poem 5 — Elizabeth Jennings' deeply moving dramatic monologue on the generation gap, breakdown of communication, and mutual longing for reconciliation.",
      htmlContent: `
        <h2>1. Poet, Genre &amp; Universal Conflict</h2>
        <p><strong>Poet:</strong> Elizabeth Jennings | <strong>Genre:</strong> Dramatic Monologue (Autobiographical/Confessional tone). Speaking straight from a broken heart, a father laments that although he and his grown son have lived in the same house for years, he knows nothing of his child—exposing the painful <strong>generation gap</strong> and emotional silence inside modern families.</p>

        <h2>2. Stanza-by-Stanza Emotional Arc &amp; Metaphors</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Four Stanzas of Estrangement &amp; Yearning</span>
          <ul>
            <li><strong>Stanza 1 (Strangers Under One Roof):</strong> <em>"I do not understand this child / Though we have lived together now / In the same house for years."</em> Trying to rebuild a relationship from how the son was when small, the father admits helplessness.</li>
            <li><strong>Stanza 2 (Farming Metaphor &amp; Alienation):</strong> <em>"The seed I spent or sown it where / The land is his and none of mine?"</em>—Though the father nurtured him, the son grew into an independent mind/world the father cannot access. They speak like strangers, finding <em>"no sign of understanding in the air."</em> Though the son resembles his father physically (<em>"built to my design"</em>), he shares none of his father's loves!</li>
            <li><strong>Stanza 3 (Prodigal Son Allusion):</strong> <em>"Silence surrounds us."</em> Rather than see his son move away to build his own world, the father wishes he would return home like the <strong>prodigal son</strong>—ready to forgive and turn past sorrow into a <em>"new love"</em>.</li>
            <li><strong>Stanza 4 (Mutual Fault &amp; "Empty Hand"):</strong> Shifting from <em>"I"</em> to <em>"We"</em>—<em>"We both must live on the same globe and the same land"</em>—the father hears his son confess he too cannot understand himself or why anger grows from grief. Both extend an <strong>"empty hand"</strong>, yearning for something to forgive!</li>
          </ul>
        </div>

        <h2>3. Poetic Devices &amp; Solved CBSE Questions</h2>
        <table>
          <thead>
            <tr>
              <th>Device / Phrase</th>
              <th>Example from Poem</th>
              <th>Meaning &amp; Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Extended Metaphor</td>
              <td><em>"The seed I spent or sown it where / The land is his..."</em></td>
              <td>Parenting compared to sowing a seed in soil that became foreign</td>
            </tr>
            <tr>
              <td>Biblical Allusion</td>
              <td><em>"I would have him prodigal, returning to his father's house"</em></td>
              <td>Refers to the Parable of the Prodigal Son welcomed back with unconditional forgiveness</td>
            </tr>
            <tr>
              <td>Symbolism</td>
              <td><em>"Silence surrounds us"</em> &amp; <em>"putting out an empty hand"</em></td>
              <td>Silence = communication wall; Empty hand = mutual vulnerability &amp; plea for reconciliation</td>
            </tr>
            <tr>
              <td>Alliteration</td>
              <td><em>"Silence surrounds", "seed I spent", "same globe... same land"</em></td>
              <td>Lends lyrical cadence to aching vulnerability</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why is the father willing to forgive his "prodigal" son?</span>
          <p>Love outweighs wounded pride. Seeing his son drift emotionally, the father longs for closeness so deeply that he prefers welcoming back an errant child rather than losing him to a separate world—eager to reshape grief into fresh affection.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Explain "We each put out an empty hand, longing for something to forgive."</span>
          <p>Both father and son silently ache for reconciliation, yet shyness, bruised egos, and habitual silence prevent them from taking the first concrete step—leaving their outstretched hands empty and waiting for a bridge of forgiveness.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Is the poem purely about physical separation?</strong> No—they literally live <em>"in the same house for years"</em>; the chasm is <strong>emotional and ideological</strong>!</li>
            <li><strong>Stanza 4 Shift:</strong> Highlight how the father finally drops his blame and accepts shared responsibility (<em>"We both must live..."</em>) when writing 5-mark theme answers.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Father to Son — Metaphors, Allusion & Reconciliation Card",
          description: "Quick revision of Seed metaphor, Prodigal allusion, Empty Hand symbol, and theme.",
          htmlContent: `
            <h2>Rapid Revision Card — Father to Son</h2>
            <ul>
              <li><strong>Central Conflict:</strong> Physical proximity (same house) vs emotional estrangement.</li>
              <li><strong>Key Metaphor:</strong> Father sowed the <em>seed</em>, yet the <em>land</em> belongs solely to the son.</li>
              <li><strong>Allusion:</strong> <em>Prodigal Son</em> (unconditional parental forgiveness).</li>
              <li><strong>Turning Point:</strong> Shift from <em>"I"</em> to <em>"We"</em>—both extend an <em>empty hand</em> seeking forgiveness.</li>
            </ul>
          `,
        },
      ],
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
          text: "In the lines 'The seed I spent or sown it where / The land is his and none of mine?', what does the metaphor signify?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The son sold the family farm" },
            { id: "b", text: "The father raised the son, yet the son has developed an independent mind the father cannot enter" },
            { id: "c", text: "They are arguing over crop harvests" },
            { id: "d", text: "The father wants to move to another country" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "The father invested his love and upbringing ('seed'), but the son's emotional and mental world ('land') feels entirely foreign to him.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "Snapshots Ch. 1 — William Saroyan's heartwarming Armenian-American tale of Mourad, Aram, and the Garoghlanian tribe's unshakable code of honesty.",
      htmlContent: `
        <h2>1. Author, Setting &amp; Tribal Honour</h2>
        <p><strong>Author:</strong> William Saroyan | <strong>Narrator:</strong> Nine-year-old Aram. Set in the fertile San Joaquin Valley of California, this gentle story explores childhood innocence, yearning, and the conflict between temptation and an eleven-century family code of integrity.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Plot Progression &amp; Ethical Awakening</span>
          <ul>
            <li><strong>Dawn Surprise (4 a.m.):</strong> Aram wakes to find his eccentric 13-year-old cousin <strong>Mourad</strong> sitting astride a magnificent white horse outside the window! Aram is torn between delight (his greatest dream is riding!) and disbelief—the poverty-stricken <strong>Garoghlanian tribe</strong> is famous worldwide for absolute honesty; no Garoghlanian could ever afford OR steal a horse!</li>
            <li><strong>Aram's Rationalization:</strong> Persuading himself that borrowing a horse just to ride isn't "stealing" unless they try to sell it, Aram hops on—only to get thrown into a vineyard ditch while Mourad rides effortlessly with a natural gift (<em>"I have a way with a horse"</em>).</li>
            <li><strong>Hiding in Fetvajian's Barn:</strong> For weeks, they ride secretly at dawn and hide the horse in a deserted barn, even as Aram discovers Mourad also mended an injured robin's wing.</li>
            <li><strong>John Byro's Moral Mirror:</strong> Assyrian farmer <strong>John Byro</strong> visits Uncle Khosrove lamenting his stolen white horse. Days later, meeting the boys walking the horse on the road, Byro inspects the horse tooth-for-tooth—yet refuses to call them thieves out of profound respect for their family name, calling it the <em>"twin of my horse"</em>! Pricked by conscience, the boys silently return the horse at dawn—stronger and better-tempered than ever!</li>
          </ul>
        </div>

        <h2>2. Character Sketches</h2>
        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>Key Traits &amp; Textual Evidence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mourad (13 yrs)</td>
              <td>Spirited, bold, intuitive <em>"way with animals"</em> (horses, dogs, robins); heir to Khosrove's crazy streak yet basically tender-hearted &amp; honourable</td>
            </tr>
            <tr>
              <td>Aram (9 yrs)</td>
              <td>Observant, imaginative, deeply loyal to tribal pride; learns to ride through trial and conscience</td>
            </tr>
            <tr>
              <td>Uncle Khosrove</td>
              <td>Enormous man with furious temper &amp; roaring catchphrase: <em>"It is no harm; pay no attention to it"</em> (even when his own house is on fire!)</td>
            </tr>
            <tr>
              <td>John Byro</td>
              <td>Gentle, wise farmer whose quiet trust—<em>"A suspicious man would believe his eyes instead of his heart"</em>—reforms the boys without harsh accusation</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Did the boys return the horse out of fear of police or conscience?</span>
          <p><strong>Conscience!</strong> John Byro explicitly declared he could never swear it was his horse because he trusted the Garoghlanian reputation for honesty more than his own eyes. His magnanimity awakened the boys' dormant sense of family honour, prompting them to return the horse quietly before sunrise.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Role of Uncle Khosrove in the Story</span>
          <p>Khosrove provides comic relief and symbolizes the passionate, eccentric streak in the Garoghlanian bloodline—explaining Mourad's wildness while reminding readers how fiercely proud and unconventional the displaced Armenian clan was.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>How did the dogs behave when the boys returned the horse?</strong> The dogs followed silently without barking—Mourad remarked, <em>"I have a way with dogs"</em>!</li>
            <li><strong>Two hallmarks of Garoghlanian tribe:</strong> First <em>proud</em>, next <em>honest</em>, and then they believed in right and wrong.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Beautiful White Horse — Characters & Moral Revision Card",
          description: "Quick revision of Mourad, Aram, Khosrove, John Byro, and Garoghlanian values.",
          htmlContent: `
            <h2>Rapid Revision Card — White Horse</h2>
            <ul>
              <li><strong>Tribe Values:</strong> Poverty-stricken yet fiercely <strong>honest &amp; proud</strong> for 11 centuries.</li>
              <li><strong>Khosrove's Catchphrase:</strong> <em>"It is no harm; pay no attention to it."</em></li>
              <li><strong>John Byro's Line:</strong> <em>"A suspicious man would believe his eyes instead of his heart."</em></li>
              <li><strong>Outcome:</strong> Horse returned healthier &amp; better-tempered out of conscience, not fear.</li>
            </ul>
          `,
        },
      ],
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
            "First proud, then honest—no member of the Garoghlanian family could ever be a thief.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did John Byro call the white horse he saw with Mourad and Aram the 'twin' of his stolen horse?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He suffered from poor eyesight" },
            { id: "b", text: "He refused to accuse Garoghlanian boys of theft out of respect for their family's famed honesty" },
            { id: "c", text: "Mourad showed him fake purchase papers" },
            { id: "d", text: "His horse had died a week earlier" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Though he recognized his horse tooth-for-tooth, Byro trusted the family's honour over his own eyes—subtly shaming the boys' conscience.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "Snapshots Ch. 2 — Marga Minco's poignant post-WWII narrative of loss, displacement, memory, and liberation from material possessions.",
      htmlContent: `
        <h2>1. Author, Historical Context &amp; Central Theme</h2>
        <p><strong>Author:</strong> Marga Minco (Dutch Holocaust survivor) | <strong>Genre:</strong> Post-War Psychological Narrative. Divided into pre-war and post-war memories, the story follows a young Jewish woman returning to <strong>46 Marconi Street</strong> after the Liberation of Holland to reclaim family heirlooms entrusted to an acquaintance, <strong>Mrs. Dorling</strong>—only to realize that objects cannot replace lost loved ones and true healing lies in letting go.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Two Contrasting Visits to 46 Marconi Street</span>
          <ul>
            <li><strong>Pre-War Backstory:</strong> During the Nazi occupation, Mrs. S (narrator's trusting mother) let Mrs. Dorling carry away suitcases full of silver cutlery, antique plates, woollen tablecloths, and vases so they might survive if the family had to flee.</li>
            <li><strong>First Post-War Visit (Cold Rejection):</strong> Opening the door just a chink, Mrs. Dorling—actually wearing the narrator's mother's <strong>green knitted cardigan</strong> with pale wooden buttons!—feigns total ignorance and shuts the door coldly: <em>"Have you come back? I thought that no one had come back."</em></li>
            <li><strong>Second Visit (Cluttered Room &amp; Epiphany):</strong> Admitted by Dorling's 15-year-old daughter while Dorling is out, the narrator sits in a stuffy, muggy living room crammed tastelessly with her own family's silverware, Hanukkah pewter candle-holder, and tablecloth (recognizing the small unmended burn mark!). Ironically, Dorling's daughter eats off silver plates without even knowing they are solid silver!</li>
            <li><strong>Final Liberation:</strong> Suddenly terrified of her own familiar objects standing out of context, the narrator walks out before Mrs. Dorling returns—resolving to <strong>forget the address</strong> forever!</li>
          </ul>
        </div>

        <h2>2. Character &amp; Symbolism Table</h2>
        <table>
          <thead>
            <tr>
              <th>Element</th>
              <th>Textual Detail</th>
              <th>Thematic Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>The Narrator (Daughter)</td>
              <td>Initially hesitated to visit out of fear of facing painful memories; finally walks away empty-handed</td>
              <td>Emotional courage—choosing the future over clinging to dead past objects</td>
            </tr>
            <tr>
              <td>Mrs. Dorling</td>
              <td>Opportunistic, greedy, inhospitable; took heavy suitcases yet slammed the door on the orphan survivor</td>
              <td>Satirizes how war exposes selfishness behind polite neighbourly pretense</td>
            </tr>
            <tr>
              <td>Green Knitted Cardigan</td>
              <td>Worn by Mrs. Dorling; wooden buttons faded pale from washing</td>
              <td>Immediate proof of identity and Mrs. Dorling's shameless appropriation</td>
            </tr>
            <tr>
              <td>Burn Mark on Tablecloth</td>
              <td>Unrepaired burn mark the narrator fondly traces with her fingers</td>
              <td>Intimate domestic memory that makes the alien room unbearable</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why did the narrator say "The objects that are linked in your memory with the familiar life of former times instantly lose their value"?</span>
          <p>Severed from the warm home and loving mother who once used them, those antiques looked vulgar, oppressive, and lifeless in Mrs. Dorling's cramped, muggy room. Moreover, the narrator now lived in a tiny rented room with blackout-paper shreds where heavy table-silver had no practical place.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why was forgetting 46 Marconi Street the easiest address to forget?</span>
          <p>For years she had clung to the address as the sole surviving anchor to her pre-war life. Seeing her mother's heirlooms reduced to strangers' mundane clutter broke that spell, freeing her from traumatic nostalgia so she could finally move forward.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Did Dorling's daughter behave rudely?</strong> No—she was polite, hospitable, and totally unaware that the silver and furniture were taken from a Holocaust victim!</li>
            <li><strong>Why did the narrator wait so long after Liberation?</strong> Because she felt both afraid of confronting painful ghosts and intimidated by the cramped reality of her new post-war life.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "The Address — Visits, Clues & Letting Go Card",
          description: "Quick revision of Visit 1 vs Visit 2, Green Cardigan, Burn Mark, and resolution.",
          htmlContent: `
            <h2>Rapid Revision Card — The Address (Marga Minco)</h2>
            <ul>
              <li><strong>Address:</strong> 46, Marconi Street (Mrs. Dorling's house).</li>
              <li><strong>Proof 1:</strong> Green knitted cardigan worn by Dorling. <strong>Proof 2:</strong> Burn mark on woollen tablecloth, Hanukkah holder, silver cutlery.</li>
              <li><strong>Resolution:</strong> Objects lose value without lost loved ones &rarr; she decides to <strong>forget the address</strong>.</li>
            </ul>
          `,
        },
      ],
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
          text: "Which specific flaw helped the narrator instantly recognize her family's woollen tablecloth in Mrs. Dorling's living room?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Her mother's embroidered initials" },
            { id: "b", text: "A small unmended burn mark on the edge" },
            { id: "c", text: "A torn lace border" },
            { id: "d", text: "An ink stain from school" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "She rubbed the woollen tablecloth and traced the familiar burn mark that had never been repaired.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "Snapshots Ch. 3 — J.B. Priestley's witty one-act domestic drama advocating respect, boundaries, and equality for mothers and homemakers.",
      htmlContent: `
        <h2>1. Playwright, Genre &amp; Social Satire</h2>
        <p><strong>Playwright:</strong> J.B. Priestley | <strong>Genre:</strong> One-Act Satirical Domestic Drama (1950s Britain). Mild-mannered, devoted homemaker <strong>Mrs. Annie Pearson</strong> is treated as an unpaid domestic servant by her selfish daughter Doris, pampered son Cyril, and pompous husband George—until her forthright, card-reading neighbour <strong>Mrs. Fitzgerald</strong> steps in with a magical personality swap!</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Dramatic Turning Points &amp; Shock Therapy</span>
          <ul>
            <li><strong>The Role Swap:</strong> Using a spell learned in the East (<em>"Arshtatta dum..."</em>), Mrs. Fitzgerald swaps bodies with Annie so she can confront the Pearson family directly without Annie losing nerve.</li>
            <li><strong>Confronting Doris:</strong> Returning home expecting her yellow silk dress ironed and tea ready before meeting her "buck-toothed and half-witted" boyfriend <strong>Charlie Spence</strong>, Doris is stunned to find her mother smoking, playing patience, and calmly refusing to iron or cook!</li>
            <li><strong>Confronting Cyril:</strong> Cyril demands tea and mended clothes—only to be told that mothers too deserve a <strong>40-hour workweek and two days off on weekends</strong>!</li>
            <li><strong>Humbled George:</strong> Entering pompously expecting tea before heading to the club, George is jolted out of his complacency when "Annie" exposes that his club friends secretly laugh behind his back calling him <strong>"Pompy-ompy Pearson"</strong>!</li>
            <li><strong>Resolution:</strong> Seeing the family genuinely chastened (and Annie begging to stop before hearts break!), Fitzgerald switches them back—giving strict parting orders that Annie remain firm and never apologize!</li>
          </ul>
        </div>

        <h2>2. Character Contrast Table</h2>
        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>Initial Behaviour</th>
              <th>Transformation / Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mrs. Annie Pearson</td>
              <td>Timid, fluttering, apologetic; slaves day &amp; night without thanks</td>
              <td>Learns polite firmness; stops apologizing and wins equal dignity</td>
            </tr>
            <tr>
              <td>Mrs. Fitzgerald</td>
              <td>Heavy, commanding, smokes, drinks stout, fortune-teller</td>
              <td>Catalyst of empowerment; teaches Annie <em>"putting your foot down"</em></td>
            </tr>
            <tr>
              <td>Doris &amp; Cyril</td>
              <td>Thoughtless, self-centered, treat home as a free hotel</td>
              <td>Shocked into volunteering to cook supper and respect mother's weekends</td>
            </tr>
            <tr>
              <td>George Pearson</td>
              <td>Solemn, self-important, neglects wife for club snooker</td>
              <td>Deflated by "Pompy-ompy" truth; agrees to stay home for family rummy</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why was Mrs. Pearson partly responsible for her own plight?</span>
          <p>As Mrs. Fitzgerald shrewdly points out, husbands and children are not naturally cruel—they grow thoughtless because Annie spoilt them by running errands meekly, apologizing when they were rude, and never asserting her right to rest and leisure.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did Mrs. Fitzgerald warn Annie "Don't go soft again"?</span>
          <p>Old habits die hard. Once personalities returned to normal, if Annie immediately apologized for shouting or fetched tea submissively, her family's fear would evaporate and she would slip right back into servitude. One firm look keeps the reform permanent!</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Humour + Serious Message:</strong> Note how Priestley uses comedy (personality swap, stout bottle, Charlie Spence joke) to deliver a timeless feminist critique of unpaid domestic labour.</li>
            <li><strong>Ending Activity:</strong> Doris &amp; Cyril prepare supper while the family plays <strong>rummy</strong> together!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Mother's Day — Characters, Quotes & Reform Card",
          description: "Quick revision of Annie vs Fitzgerald, George's club nickname, and core message.",
          htmlContent: `
            <h2>Rapid Revision Card — Mother's Day (J.B. Priestley)</h2>
            <ul>
              <li><strong>George's Club Nickname:</strong> <em>"Pompy-ompy Pearson"</em> (slow &amp; pompous).</li>
              <li><strong>Doris's Boyfriend:</strong> Charlie Spence (mocked for buck teeth).</li>
              <li><strong>Key Demand:</strong> 8-hour workday &amp; weekends off—shared chores + mutual respect.</li>
              <li><strong>Final Scene:</strong> Family stays home for <strong>rummy</strong> while kids cook supper.</li>
            </ul>
          `,
        },
      ],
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
          text: "Why did Mrs. Fitzgerald insist on swapping personalities with Mrs. Annie Pearson instead of merely giving her advice?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She wanted to steal Annie's yellow silk dress" },
            { id: "b", text: "Annie was too timid and soft-hearted to stand up firmly to her family herself" },
            { id: "c", text: "She wanted to go to George's snooker club" },
            { id: "d", text: "Cyril invited her to stay for supper" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Fitzgerald knew Annie's nervous, apologetic habit would make her back down immediately; she needed Fitzgerald's bold personality to administer the shock lesson.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "Snapshots Ch. 4 — A.J. Cronin's gripping medical drama of young Dr. Andrew Manson fighting exhaustion and despair to revive a lifeless newborn.",
      htmlContent: `
        <h2>1. Author, Setting &amp; Psychological Conflict</h2>
        <p><strong>Author:</strong> Dr. A.J. Cronin (excerpt from his celebrated novel <em>The Citadel</em>) | <strong>Setting:</strong> Blaenelly, a dreary Welsh mining town. Returning near midnight after a disappointing evening and quarrel with his girlfriend <strong>Christine</strong>, young assistant doctor <strong>Andrew Manson</strong> finds anxious driller <strong>Joe Morgan</strong> pacing outside his surgery—waiting for the birth of his first child after twenty years of marriage.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">The Night-Long Medical Ordeal at Number 12 Blaina Terrace</span>
          <ul>
            <li><strong>The Waiting Hour:</strong> Upstairs, Susan Morgan lies in difficult labour beside a stout, elderly midwife and Joe's anxious 70-year-old mother (who fears chloroform might harm the baby, yet refuses to let Susan suffer). Andrew stays alert through the night despite inner disillusionment over failed love and cynical thoughts of trapped marriages.</li>
            <li><strong>Double Crisis at 3:30 a.m.:</strong> After a gruelling delivery, Andrew faces a horrifying dilemma: Susan's pulse drops critically toward collapse, while the newborn lies <strong>limp, white, and apparently stillborn</strong>!</li>
            <li><strong>Duty Over Despair:</strong> Instinctively stabilizing the mother first with frantic injections and restoring her pulse, Andrew reaches beneath the bed where the midwife has already placed the "dead" baby on damp newspapers!</li>
            <li><strong>Resuscitation Miracle:</strong> Diagnosing <strong>asphyxia pallida</strong> (lack of oxygen, pale flaccid body) and recalling a medical case from the Samaritan hospital, Andrew orders two basins—one of <strong>icy cold water</strong> and one of <strong>steaming hot water</strong>—and plunges the infant alternately fifteen times, followed by rubbing its fragile chest with a rough towel! Just as the nurse cries <em>"Oh, don't, Doctor, you'll hurt the child"</em>, the tiny chest heaves, a bubble of mucus pops, and a triumphant cry echoes through the room!</li>
          </ul>
        </div>

        <h2>2. Character &amp; Theme Matrix</h2>
        <table>
          <thead>
            <tr>
              <th>Character / Theme</th>
              <th>Textual Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Dr. Andrew Manson</td>
              <td>Young, idealistic yet emotionally exhausted; triumphs by uniting textbook science with stubborn perseverance and compassion</td>
            </tr>
            <tr>
              <td>Joe Morgan &amp; Old Mother</td>
              <td>Deep working-class devotion; Joe paces outside <em>"because he wouldn't go in"</em> out of tender anxiety; mother offers Andrew calm tea and silent faith</td>
            </tr>
            <tr>
              <td>Theme: Book Knowledge vs Practical Grit</td>
              <td>Textbooks give medical principles (asphyxia pallida), yet only courage and refusal to quit turn knowledge into life-saving miracles</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Explain the significance of Andrew's final exclamation: "I have done something; oh, God! I've done something real at last."</span>
          <p>Before that night, Andrew felt adrift—trapped in a mediocre assistantship, torn by doubts about marriage, and depressed by his quarrel with Christine. By snatching both a mother and her long-awaited baby from death through sheer persistence after everyone else gave up, he discovers the profound spiritual dignity of his calling as a healer.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why did Andrew plunge the infant alternately in hot and cold water?</span>
          <p>Unlike normal suffocation, the baby suffered from <em>asphyxia pallida</em>—extreme respiratory shock leaving its body limp and blanched white. Sudden alternating thermal shocks (hot and cold water) stimulate the nervous and respiratory centres, followed by rhythmic chest compression to expel mucus and trigger breathing.</p>
        </div>

        <h2>4. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Order of Rescue:</strong> Always state clearly that Andrew <strong>saved Susan (the mother) FIRST</strong> before turning to the newborn under the bed!</li>
            <li><strong>Novel Source:</strong> Mention <em>The Citadel</em> (1937) by A.J. Cronin for extra polish in introductions.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Birth — Medical Steps, Characters & Quote Card",
          description: "Quick revision of asphyxia pallida treatment, Joe Morgan's family, and closing epiphany.",
          htmlContent: `
            <h2>Rapid Revision Card — Birth (A.J. Cronin)</h2>
            <ul>
              <li><strong>Setting:</strong> Blaenelly (Welsh mining town); 12 Blaina Terrace; 3:30 a.m. crisis.</li>
              <li><strong>Double Crisis:</strong> Stabilized Susan Morgan first &rarr; revived stillborn baby suffering from <strong>asphyxia pallida</strong>.</li>
              <li><strong>Technique:</strong> 15 alternating plunges in hot &amp; icy water + rough towel chest massage.</li>
              <li><strong>Closing Epiphany:</strong> <em>"I've done something real at last."</em></li>
            </ul>
          `,
        },
      ],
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
          text: "When both Susan Morgan and her newborn faced life-threatening danger at 3:30 a.m., whom did Dr. Andrew treat first?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "He left the house to call a senior surgeon" },
            { id: "b", text: "He attended to Susan Morgan first to stop her collapse, then immediately turned to the baby" },
            { id: "c", text: "He tended the baby first while leaving Susan unattended" },
            { id: "d", text: "He relied solely on the midwife to save both" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "He frantically injected Susan with restorative medicine and stabilized her pulse before rescuing the limp newborn from beneath the bed.",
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
        "Snapshots Ch. 5 — Vikram Seth's mock-heroic verse satire on bureaucratic buck-passing, arbitrary justice, fickle mobs, and the crowning of a melon as king.",
      htmlContent: `
        <h2>1. Poet, Form &amp; Satirical Target</h2>
        <p><strong>Poet:</strong> Vikram Seth (from <em>Mappings</em>) | <strong>Form:</strong> Narrative Poem in brisk rhyming couplets (mock-heroic satire). Set in a mythical kingdom ruled by a supposedly <em>"just and placid"</em> king, this hilarious fable exposes how mindless adherence to rigid customs, bureaucratic cowardice, and public apathy produce utter political absurdity.</p>

        <h2>2. The Comic Chain of Blame &amp; Irony</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">How a Low Arch Crowned a Melon!</span>
          <ol>
            <li><strong>The Crown Knocked Off:</strong> The king proclaims a triumphal arch across the thoroughfare to <em>"edify spectators"</em>—but it is built so low that his crown hits it and falls off! The "placid" king turns furious and orders the <strong>Chief of Builders</strong> hanged.</li>
            <li><strong>Passing the Buck:</strong> Chief of Builders blames <strong>Workmen</strong> &rarr; Workmen blame <strong>Masons</strong> (wrong brick sizes!) &rarr; Masons blame the <strong>Architect</strong> &rarr; Architect calmly reminds the king that <strong>the King himself made amendments</strong> to his plans!</li>
            <li><strong>The "Wisest Man" Verdict:</strong> Stumped, the king summons the oldest, blindest, frailest "wisest man" in the realm—who quavers that the <strong>Arch itself</strong> is the real culprit and must hang! A councillor objects to hanging an inanimate object that touched the royal head!</li>
            <li><strong>The Fatal Noose Test:</strong> By now the restless mob demands <em>someone</em> hang immediately. The king sets up a high noose: every citizen is measured—only ONE man is tall enough to fit the noose: <strong>His Majesty himself!</strong> He is promptly hanged by royal decree!</li>
            <li><strong>Crowning the Melon:</strong> Terrified ministers invoke ancient custom: the next person to pass the City Gate chooses the new monarch. An idiot walks through—and since his standard reply to every question is <em>"A melon"</em>, a melon is solemnly crowned King!</li>
          </ol>
        </div>

        <h2>3. Satirical Elements &amp; Poetic Devices</h2>
        <table>
          <thead>
            <tr>
              <th>Element</th>
              <th>Example in Poem</th>
              <th>What Vikram Seth Satirizes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Verbal Irony</td>
              <td>Calling the ruler <em>"just and placid"</em> even as he orders instant hangings over a bruised ego</td>
              <td>Hypocrisy of autocrats pretending to be benevolent</td>
            </tr>
            <tr>
              <td>Dramatic Irony</td>
              <td>The king traps himself by demanding a hanging and fitting the noose alone</td>
              <td>Arbitrary, irrational law backfiring on its maker</td>
            </tr>
            <tr>
              <td>Bureaucratic Buck-Passing</td>
              <td>Builders &rarr; Workmen &rarr; Masons &rarr; Architect &rarr; King</td>
              <td>Spineless accountability evasion in governance</td>
            </tr>
            <tr>
              <td><em>Laissez-Faire</em> Apathy</td>
              <td>Citizens happily accept a Melon King because he leaves them in <em>"Peace and Liberty"</em></td>
              <td>Citizen indifference so long as personal comfort is untouched</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Solved CBSE Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why did the citizens rejoice under a Melon King?</span>
          <p>Years later, when asked why their ruler is a melon, the citizens reply cheerfully that as long as their sovereign leaves them completely free (<em>laissez-faire</em>) to pursue trade in <strong>Peace and Liberty</strong>, they couldn't care less if their king is a man or a vegetable—satirizing public cynicism toward political leadership.</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Comment on the irony of the "wisest man" in the poem</span>
          <p>The kingdom equates extreme physical age and frailty with wisdom. Nearly blind and deaf, the "wisest man" delivers the absurd verdict of hanging an inanimate stone arch—satirizing blind reverence for empty seniority over genuine common sense.</p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li><strong>Define <em>Laissez-Faire</em>:</strong> Literally "let do / leave alone"—non-interference by the ruler in citizens' private lives!</li>
            <li><strong>Rhyme &amp; Tone:</strong> Always note the breezy <strong>AA BB CC rhyming couplets</strong>, which sharpen the contrast between playful nursery-rhyme rhythm and grim execution!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "The Tale of Melon City — Blame Chain & Satire Card",
          description: "Quick revision of the blame sequence, irony, wisest man verdict, and laissez-faire ending.",
          htmlContent: `
            <h2>Rapid Revision Card — Melon City (Vikram Seth)</h2>
            <ul>
              <li><strong>Blame Chain:</strong> Chief of Builders &rarr; Workmen &rarr; Masons &rarr; Architect &rarr; King himself.</li>
              <li><strong>Wisest Man's Verdict:</strong> Hang the Arch (later rejected as inanimate).</li>
              <li><strong>Idiot's Choice:</strong> Standard answer <em>"A melon"</em> &rarr; Melon crowned King!</li>
              <li><strong>Satire Target:</strong> Blind custom, arbitrary power, mob fickleness, and <em>laissez-faire</em> apathy.</li>
            </ul>
          `,
        },
      ],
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
          text: "Why did the ministers decide to crown a melon as the new King of the city?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Melons were sacred symbols of their dynasty" },
            { id: "b", text: "By custom, the next passerby at the City Gate chose the king—and an idiot answered 'A melon'" },
            { id: "c", text: "The citizens voted in a democratic election for a melon" },
            { id: "d", text: "The wisest man ordered them to worship melons" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Custom dictated the first person passing the City Gate would name the monarch; an idiot who loved melons replied 'A melon' to every question.",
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
    {
      title: "Integrated CBSE Grammar, Note-Making & Creative Writing Skills",
      description:
        "CBSE Reading, Grammar & Writing Mastery — Note-Making & Summarization, Tenses, Clauses, Reordering/Transformation, Classified Ads, Posters, Speech, and Debate writing.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; CBSE Paper Blueprint</h2>
        <p>Beyond Hornbill and Snapshots, Class 11 CBSE English Core tests real-world communication across three high-scoring sections: <strong>Note-Making &amp; Summarization</strong>, <strong>Integrated Grammar</strong> (Gap-filling, Clauses, Reordering/Transformation), and <strong>Creative Writing Skills</strong> (Classified Advertisements, Posters, Speeches, and Debates).</p>

        <h2>2. Note-Making &amp; Summarization Mastery</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Golden Rules of CBSE Note-Making (5 + 3 = 8 Marks)</span>
          <ol>
            <li><strong>Suitable Title:</strong> Crisp, central noun phrase in Title Case (no full sentence!).</li>
            <li><strong>Decimal Indentation Format:</strong> Use consistent numbering: <span class="note-formula">1. Main Heading</span> &rarr; <span class="note-formula">1.1 Sub-point</span> &rarr; <span class="note-formula">1.1.1 Sub-sub-point</span> (3–4 main headings, NO complete sentences—use short phrases only!).</li>
            <li><strong>Recognisable Abbreviations (4–6) + Key Box:</strong> Use standard contractions (<em>govt., edu., dev., imp., info., &amp;</em>) and list them inside a neat <strong>Key to Abbreviations</strong> table!</li>
            <li><strong>Summary (~50 words):</strong> Written in <strong>one concise paragraph</strong> in complete, third-person sentences covering only key notes—give it the heading <em>Summary</em>!</li>
          </ol>
        </div>

        <h2>3. Integrated Grammar: Tenses, Clauses &amp; Transformation</h2>
        <table>
          <thead>
            <tr>
              <th>Grammar Area</th>
              <th>Core Rule &amp; Identification Test</th>
              <th>Solved Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tenses &amp; Time Markers</td>
              <td><em>Since/For + time</em> &rarr; Perfect Continuous; <em>Before/After</em> past sequence &rarr; Past Perfect + Simple Past</td>
              <td>The train <strong>had left</strong> before we <strong>reached</strong> the station.</td>
            </tr>
            <tr>
              <td>Noun Clause</td>
              <td>Answers <em>"What?"</em> (acts as Subject/Object of verb)</td>
              <td>Tell me <strong>where you kept the keys</strong>.</td>
            </tr>
            <tr>
              <td>Adjective (Relative) Clause</td>
              <td>Modifies a noun; begins with <em>who, which, that, whose</em></td>
              <td>The girl <strong>who won the debate</strong> is my classmate.</td>
            </tr>
            <tr>
              <td>Adverb Clause</td>
              <td>Shows time, reason, condition, contrast, purpose (<em>although, because, unless, if</em>)</td>
              <td><strong>Unless you revise daily</strong>, you cannot master formulas.</td>
            </tr>
            <tr>
              <td>Sentence Reordering</td>
              <td>Look for Subject + Helping Verb + Main Verb + Object + Modifier</td>
              <td><em>vital / is / water / conservation / future / for</em> &rarr; Water conservation is vital for the future.</td>
            </tr>
          </tbody>
        </table>

        <h2>4. Creative Writing Formats &amp; Solved Models</h2>
        <table>
          <thead>
            <tr>
              <th>Writing Task</th>
              <th>Word Limit &amp; Box Rule</th>
              <th>Mandatory Format Elements</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Classified Advertisement</td>
              <td><strong>50 words</strong> (Inside Box!)</td>
              <td>Heading (SITUATION VACANT / TO-LET / FOR SALE / LOST &amp; FOUND) + key details in telegraphic phrases + Contact email/phone</td>
            </tr>
            <tr>
              <td>Poster Designing</td>
              <td><strong>50 words</strong> (Inside Box!)</td>
              <td>Catchy Slogan + Bold Title + Visual/Bullet impact + Date/Venue (if event) + <em>Issued by: [Authority]</em></td>
            </tr>
            <tr>
              <td>Speech Writing</td>
              <td><strong>120–150 words</strong></td>
              <td>Formal Salutation &rarr; Hook/Quote &rarr; 2–3 structured body paragraphs &rarr; Call to action + <em>Thank you!</em></td>
            </tr>
            <tr>
              <td>Debate Writing</td>
              <td><strong>120–150 words</strong></td>
              <td>Salutation + Clear stance (<em>"I strongly speak FOR / AGAINST the motion..."</em>) + Counter-rebuttal + Persuasive conclusion</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Model 1 — Classified Advertisement (SITUATION VACANT — 48 Words)</span>
          <p><strong>SITUATION VACANT</strong><br>
          Wanted a dynamic, fluent English-speaking Receptionist for Meridian Public School, Pune. Candidate must be a graduate with 2+ years' experience and strong MS-Office skills. Attractive salary commensurate with merit. Send detailed CV within 7 days to <em>hr@meridianpune.org</em> or contact Principal at 98XXXXXXXX.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Model 2 — Debate Opening &amp; Rebuttal (Motion: "AI Will Replace Classroom Teachers")</span>
          <p><em>"Respected Chairperson, judges, and worthy opponents—I stand firmly AGAINST the motion that Artificial Intelligence will replace classroom teachers. While my worthy opponent praises algorithmic speed, can an algorithm sense a silent tear, inspire moral courage, or mentor a struggling teenager like a human teacher? AI is a brilliant tool, never a substitute for empathy. Thank you."</em></p>
        </div>

        <h2>5. Common Misconceptions &amp; Exam Tips</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">CBSE Exam Caution</span>
          <ul>
            <li><strong>Never omit the Box:</strong> Classified Ads and Posters MUST be enclosed in a neat rectangular border—missing the box costs format marks!</li>
            <li><strong>Note-Making Don'ts:</strong> Never write full paragraphs inside notes, never use abbreviations in the Title or Summary, and never exceed ~50–60 words in the Summary!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Grammar & Writing Skills — CBSE Format & Clauses Cheat Sheet",
          description: "Quick format checklist for Note-Making, Ads, Posters, Speech, Debate, and Clause tests.",
          htmlContent: `
            <h2>Rapid Revision Card — Grammar &amp; Writing</h2>
            <ul>
              <li><strong>Note-Making:</strong> Title + Indented Phrases (1, 1.1, 1.1.1) + 4–6 Abbreviations Key + 50-word Summary.</li>
              <li><strong>50-Word Boxed Tasks:</strong> Classified Ads (no full sentences, contact info) &amp; Posters (slogan + <em>Issued by</em>).</li>
              <li><strong>Debate Must-Haves:</strong> State clearly <em>FOR / AGAINST the motion</em> + rebut opponent's point!</li>
              <li><strong>Clause Test:</strong> Noun = "What?"; Adjective = modifies preceding noun; Adverb = "When/Why/How/If?".</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Which of the following should be AVOIDED when writing the main bulleted notes in a CBSE Note-Making question?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Decimal numbering like 1, 1.1, 1.2" },
            { id: "b", text: "Standard recognisable abbreviations listed in a Key" },
            { id: "c", text: "Full, lengthy grammatical sentences and paragraphs" },
            { id: "d", text: "A crisp, relevant Title at the top" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "Notes must use brief, telegraphic phrases—never complete lengthy sentences or paragraphs (complete sentences belong only in the 50-word Summary).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Identify the type of subordinate clause in bold: 'The student **who prepared the Note-Making key neatly** scored full marks.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Noun Clause" },
            { id: "b", text: "Adjective (Relative) Clause" },
            { id: "c", text: "Adverb Clause of Condition" },
            { id: "d", text: "Principal Clause" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'who prepared the Note-Making key neatly' describes/modifies the noun 'student', functioning as an Adjective (Relative) Clause.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which mandatory elements must be included when drafting a Classified Advertisement ('Situation Vacant' or 'To-Let')?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A clear, uppercase category heading at the top" },
            { id: "b", text: "A neat rectangular box enclosing the entire advertisement" },
            { id: "c", text: "Concise telegraphic details (~50 words) plus contact email/phone" },
            { id: "d", text: "A 150-word personal essay about your childhood" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "Classified ads are strictly ~50 words, boxed, telegraphic, and include a clear heading and contact details (d false).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "True or False: In a CBSE Debate writing task, the speaker must explicitly declare whether they are speaking FOR or AGAINST the motion.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Taking a clear stand (FOR or AGAINST) and addressing/rebutting the opposing side distinguishes Debate from a general Speech.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS11_HINDI: SeedSubjectSpec = {
  name: "Hindi",
  description:
    "NCERT कक्षा 11 हिन्दी (आरोह भाग-1 एवं वितान भाग-1) — गद्य, काव्य, पूरक पाठ्यपुस्तक, अपठित बोध, व्याकरण एवं रचनात्मक लेखन (अभिव्यक्ति और माध्यम) का संपूर्ण पाठ्यक्रम।",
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
    {
      title: "Class 11 Hindi — अभिव्यक्ति, माध्यम एवं व्याकरण Unit Exam",
      description:
        "जनसंचार माध्यम, पत्रकारिता, डायरी-पटकथा लेखन, औपचारिक पत्र, स्ववृत्त और अपठित बोध पर आधारित परीक्षा।",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "हिन्दी व्याकरण, अपठित बोध एवं अभिव्यक्ति और माध्यम",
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
        <p><strong>लेखक:</strong> मुंशी प्रेमचंद (यथार्थोन्मुख आदर्शवाद के कथा-सम्राट)। कहानी का आरंभ नए बने नमक विभाग के प्रति लोगों के आकर्षण से होता है। वृद्ध मुंशीजी अपने बेटे <strong>वंशीधर</strong> को <em>"मासिक वेतन तो पूर्णमासी का चाँद है"</em> और <em>"ऊपरी आय बहता हुआ स्रोत है"</em> कहकर रिश्वतखोरी की सीख देते हैं, किंतु सत्यनिष्ठ वंशीधर अपनी <strong>कर्तव्यनिष्ठा और ईमानदारी</strong> के बल पर नमक विभाग में दारोगा बनते हैं।</p>
        <p>जाड़े की एक सर्द रात को यमुना के पुल पर गाड़ियों की गड़गड़ाहट सुनकर वंशीधर दातागंज के प्रसिद्ध रईस <strong>पंडित अलोपीदीन</strong> की नमक से लदी गैरकानूनी गाड़ियाँ रोक लेते हैं। अलोपीदीन एक हजार से लेकर <strong>चालीस हज़ार रुपये</strong> तक की रिश्वत का प्रलोभन देते हैं, पर वंशीधर अडिग रहकर उन्हें गिरफ्तार कर लेते हैं। अगले दिन कचहरी में लक्ष्मी के आगे न्याय झुक जाता है—अलोपीदीन बरी हो जाते हैं और एक सप्ताह बाद वंशीधर को मुअत्तली (बर्खास्तगी) का परवाना मिल जाता है। परंतु अंत में पंडित अलोपीदीन स्वयं वंशीधर के घर आकर उनकी ईमानदारी के समक्ष नतमस्तक होते हैं और उन्हें अपनी संपूर्ण जायदाद का <strong>स्थायी मैनेजर</strong> नियुक्त करते हैं।</p>

        <h2>2. प्रमुख पात्र एवं तुलनात्मक विश्लेषण</h2>
        <table>
          <thead>
            <tr>
              <th>पात्र</th>
              <th>चारित्रिक विशेषताएँ</th>
              <th>कथा में प्रतीकात्मक भूमिका</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>मुंशी वंशीधर</td>
              <td>अटल ईमानदारी, कर्तव्यपरायण, स्वाभिमानी, निर्भीक, लोभ से परे</td>
              <td>'धर्म' (नैतिक आदर्श) के प्रतिनिधि—अस्थायी पराजय के बाद स्थायी सम्मान पाते हैं</td>
            </tr>
            <tr>
              <td>पंडित अलोपीदीन</td>
              <td>धन-बल के पुजारी, वाक्पटु, किंतु अंत में सद्गुणों के सच्चे पारखी</td>
              <td>'धन' एवं सत्ता के प्रतीक, जो अंततः सत्यनिष्ठा के सामने झुकते हैं</td>
            </tr>
            <tr>
              <td>वृद्ध मुंशीजी</td>
              <td>व्यावहारिक, स्वार्थी, रिश्वत ('पीर का मज़ार') के समर्थक</td>
              <td>तत्कालीन भ्रष्ट सामाजिक मानसिकता के प्रतिनिधि</td>
            </tr>
          </tbody>
        </table>

        <h2>3. महत्वपूर्ण हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कहानी का संदेश एवं भाषा-शैली</span>
          <ul>
            <li><strong>केंद्रीय संदेश:</strong> यद्यपि समाज व न्याय-व्यवस्था में धन का दबदबा दिखता है, पर अंततः <em>धन के ऊपर धर्म (सत्य और ईमानदारी)</em> की ही विजय होती है।</li>
            <li><strong>भाषा-शैली:</strong> मुहावरेदार, सहज उर्दू-हिंदी मिश्रित खड़ीबोली (जैसे—<em>फूले न समाना, ईमान को बलिदान करना, न्याय और नीति सब लक्ष्मी के खिलौने हैं</em>)।</li>
          </ul>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — "नौकरी में ओहदे की ओर ध्यान मत देना, यह तो पीर का मज़ार है" का आशय स्पष्ट कीजिए।</span>
          <p><strong>उत्तर:</strong> वंशीधर के पिता ने यह बात स्वार्थवश कही थी। जैसे पीर की मजार पर चढ़ावे से आमदनी होती है, वैसे ही नौकरी में पद (वेतन) के बजाय ऊपरी आय (रिश्वत) पर नजर रखनी चाहिए। वंशीधर ने पिता के इस अनैतिक उपदेश के विपरीत ईमानदारी का कठिन मार्ग चुना।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — पंडित अलोपीदीन ने वंशीधर को अपना स्थायी मैनेजर क्यों बनाया?</span>
          <p><strong>उत्तर:</strong> अलोपीदीन स्वयं भले ही भ्रष्ट तरीके अपनाते थे, परंतु उन्हें अपनी विशाल संपत्ति की रक्षा के लिए एक ऐसे निष्कलंक, निर्भीक और अडिग ईमानदार व्यक्ति की तलाश थी जिसे कोई खरीद न सके—और वह गुण उन्हें केवल वंशीधर में मिला।</p>
        </div>

        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>प्रमुख आंकड़े याद रखें:</strong> रिश्वत की अंतिम पेशकश = <strong>40,000 रुपये</strong>; मैनेजर का वार्षिक वेतन = <strong>6,000 रुपये</strong> + रोजाना खर्च, सवारी, बंगला।</li>
            <li><strong>कहानी का अंत:</strong> अदालत की जीत अस्थायी थी, असली नैतिक विजय वंशीधर की हुई!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "नमक का दारोगा — त्वरित पुनरावृत्ति कार्ड",
          description: "पात्र परिचय, प्रमुख कथन, मुहावरे और मुख्य परीक्षा बिंदु।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — नमक का दारोगा (प्रेमचंद)</h2>
            <ul>
              <li><strong>प्रमुख पात्र:</strong> मुंशी वंशीधर (धर्मनिष्ठ), पंडित अलोपीदीन (दातागंज का सेठ), बदलूसिंह (जमादार)।</li>
              <li><strong>प्रमुख सूक्ति:</strong> <em>"मासिक वेतन तो पूर्णमासी का चाँद है जो एक दिन दिखाई देता है..."</em></li>
              <li><strong>अंतिम नियुक्ति:</strong> 6,000 रुपये वार्षिक वेतन पर अलोपीदीन की जायदाद के स्थायी मैनेजर।</li>
            </ul>
          `,
        },
      ],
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
          text: "मुंशी वंशीधर ने पंडित अलोपीदीन द्वारा दी गई अधिकतम कितनी रिश्वत को ठुकरा दिया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "दस हजार रुपये" },
            { id: "b", text: "बीस हजार रुपये" },
            { id: "c", text: "चालीस हजार रुपये" },
            { id: "d", text: "एक लाख रुपये" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "अलोपीदीन एक हजार से बढ़ाते-बढ़ाते चालीस हजार रुपये तक पहुँचे, पर वंशीधर ने कह दिया—'चालीस हजार नहीं, चालीस लाख पर भी असंभव है।' ",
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
        "आरोह गद्य खंड पाठ 2 — कृष्णा सोबती का शब्दचित्र, जिसमें छप्पन किस्म की रोटियाँ बनाने वाले खानदानी नानबाई के कला-प्रेम व कारीगरी का मर्म झलकता है।",
      htmlContent: `
        <h2>1. लेखिका परिचय एवं पाठ का सार</h2>
        <p><strong>लेखिका:</strong> कृष्णा सोबती ('हम-हशमत' संस्मरण संग्रह से)। दिल्ली के जामा मस्जिद के निकट मटियामहल के गढ़ैया मुहल्ले में लेखिका की भेंट <strong>मियाँ नसीरुद्दीन</strong> से होती है—जो साधारण नानबाई नहीं, बल्कि <strong>नानबाइयों के मसीहा</strong> हैं और <strong>छप्पन किस्म की रोटियाँ</strong> बनाने के खानदानी इल्म पर गर्व करते हैं।</p>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मियाँ नसीरुद्दीन के व्यक्तित्व एवं शिल्प-दृष्टि के मुख्य बिंदु</span>
          <ul>
            <li><strong>खानदानी गौरव:</strong> उनके दादा 'साहिब मियाँ कल्लन' आला नानबाई थे और पिता 'मियाँ बरकत शाही नानबाई' गढ़ैया वाले थे—जिन्होंने दिल्ली के बादशाह सलामत (हालाँकि मियाँ बादशाह का सही नाम नहीं बता पाए!) के बावर्चीखाने में काम किया था।</li>
            <li><strong>तालीम की तालीम:</strong> मियाँ मानते हैं कि असली हुनर केवल नकल या किताबी बातों से नहीं, बल्कि भट्ठी तपाने, बर्तन माँजने और गुरु-शिष्य परंपरा में पसीना बहाने से आता है—<em>"तालीम की तालीम भी बड़ी चीज़ होती है।"</em></li>
            <li><strong>कारीगरों के प्रति सम्मान:</strong> वे बब्बन मियाँ को रोटी पकाने की भट्ठी संभालते देखते हुए दो रुपये मन आटे की और चार रुपये मन मैदे की मजदूरी देते हैं।</li>
            <li><strong>बदलते समय की पीड़ा:</strong> वे दुखी हैं कि आज पहले जैसे रोटियों के कद्रदान और स्वाद के पारखी नहीं रहे; आज तो तंदूर से निकली और हज़म हो गई—लोग भारी व मोटी <em>'तुनकी'</em> (नोट: तुनकी पापड़ से भी महीन होती थी, आज खाने-पकाने का शौक गायब हो रहा है!) भूलते जा रहे हैं।</li>
          </ul>
        </div>

        <h2>2. खानदानी रोटियाँ एवं भाषा-शैली</h2>
        <table>
          <thead>
            <tr>
              <th>विषय</th>
              <th>पाठ में उल्लेख</th>
              <th>साहित्यिक महत्व</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>विविध रोटियाँ</td>
              <td>बाकरखानी, शीरमाल, ताफ़तान, बेसनी, खमीरी, रुमाली, गाव-दीदा, गाज़ेबान, <strong>तुनकी</strong></td>
              <td>भारतीय पाक-कला की समृद्ध परंपरा का दस्तावेज़</td>
            </tr>
            <tr>
              <td>लेखिका की दृष्टि</td>
              <td>अखबारनवीसों पर मियाँ का व्यंग्य (<em>"अखबार बनाने वाले और पढ़ने वाले दोनों निठल्ले!"</em>)</td>
              <td>सजीव संवादों एवं उर्दू-फ़ारसी शब्दों से सधी हुई शब्दचित्र विधा</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — मियाँ नसीरुद्दीन को नानबाइयों का मसीहा क्यों कहा गया है?</span>
          <p><strong>उत्तर:</strong> साधारण नानबाई केवल पेट भरने के लिए मोटी रोटियाँ बनाते हैं, परंतु मियाँ नसीरुद्दीन रोटियाँ पकाने को ललित कला मानते थे। वे 56 प्रकार की विशिष्ट रोटियाँ बनाने के उस्ताद थे और इस पारिवारिक विरासत को गर्व, अनुशासन तथा पूर्ण समर्पण के साथ जीते थे।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — बादशाह के प्रसंग में मियाँ नसीरुद्दीन की बातों का क्या अर्थ है?</span>
          <p><strong>उत्तर:</strong> जब लेखिका ने पूछा कि उनके पूर्वजों ने किस बादशाह के यहाँ काम किया और क्या उन्होंने सचमुच कोई ऐसी चीज़ बनाई जो न आग से पके न पानी से—तो मियाँ झुँझलाकर अस्पष्ट-सा टाल गए। इससे उनके खानदानी बड़बोलेपन और सुनी-सुनाई गौरव-गाथा की झलक मिलती है।</p>
        </div>

        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>मजदूरी के आँकड़े:</strong> आटे की मजदूरी = <strong>2 रुपये मन</strong>; मैदे की मजदूरी = <strong>4 रुपये मन</strong>।</li>
            <li><strong>सबसे महीन रोटी:</strong> <strong>तुनकी</strong>—मियाँ के अनुसार यह <em>पापड़ से भी ज़्यादा महीन</em> होती है।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "मियाँ नसीरुद्दीन — शब्दचित्र एवं शिल्प-सौंदर्य कार्ड",
          description: "56 रोटियाँ, खानदानी परंपरा, मजदूरी, और 'तालीम की तालीम' का मर्म।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — मियाँ नसीरुद्दीन (कृष्णा सोबती)</h2>
            <ul>
              <li><strong>विधा:</strong> शब्दचित्र / संस्मरण ('हम-हशमत' संग्रह)।</li>
              <li><strong>स्थान:</strong> मटियामहल का गढ़ैया मुहल्ला (दिल्ली)।</li>
              <li><strong>रोटियाँ:</strong> 56 किस्में; 'तुनकी' पापड़ से भी महीन।</li>
              <li><strong>संदेश:</strong> सच्चा कौशल अभ्यास, लगन और कद्रदानों के सम्मान से जीवित रहता है।</li>
            </ul>
          `,
        },
      ],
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
          text: "मियाँ नसीरुद्दीन के चरित्र और विचारों की कौन-सी बातें पाठ में उभरकर आती हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अपनी खानदानी नानबाई कला पर अत्यधिक गर्व" },
            { id: "b", text: "अभ्यास व तजुर्बे ('तालीम की तालीम') को असली गुरु मानना" },
            { id: "c", text: "रोटियों के पुराने कद्रदानों के कम होने पर दुख" },
            { id: "d", text: "अखबारनवीसों की बड़ी प्रशंसा करना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "मियाँ अखबार बनाने और पढ़ने वालों दोनों को निठल्ला समझते थे (d गलत)।",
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
        <h2>1. लेखक परिचय एवं संस्मरण का संदर्भ</h2>
        <p><strong>लेखक:</strong> विश्वविख्यात फिल्मकार सत्यजित राय। यह संस्मरण उनकी पहली और कालजयी बांग्ला फिल्म <strong>'पथेर पांचाली' (1955)</strong> की शूटिंग के ढाई वर्षों (1952–1955) के संघर्ष, जुगाड़, धैर्य और कला-साधना का सजीव दस्तावेज़ है। उस समय वे एक विज्ञापन कंपनी में नौकरी करते थे—कम पैसे और छुट्टियों के सीमित दिनों में उन्हें फिल्म पूरी करनी थी।</p>

        <h2>2. शूटिंग की प्रमुख चुनौतियाँ एवं रोचक प्रसंग</h2>
        <table>
          <thead>
            <tr>
              <th>प्रसंग</th>
              <th>अचानक आई बाधा</th>
              <th>सत्यजित राय का समाधान</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>काँस के फूलों का मैदान (पालसिट)</td>
              <td>आधा शॉट लेने के बाद एक हफ्ते में <strong>जानवरों ने सारे काँस फूल खा डाले</strong>!</td>
              <td>फिल्म की निरंतरता (Continuity) बचाने के लिए <strong>पूरे एक साल</strong> अगली शरद ऋतु तक प्रतीक्षा की!</td>
            </tr>
            <tr>
              <td>रेलगाड़ी का दृश्य</td>
              <td>काला धुआँ व सही रोशनी के लिए तीन अलग रेलगाड़ियों के शॉट जोड़े; कोयला कम पड़ने का संकट</td>
              <td>सफेद काँस के बीच से गुजरती ट्रेन का अद्वितीय दृश्य धैर्य से फिल्माया</td>
            </tr>
            <tr>
              <td>भूलो कुत्ता एवं श्रीनिवास (मिठाई वाला)</td>
              <td>शूटिंग के बीच में <strong>भूलो कुत्ते</strong> और श्रीनिवास की भूमिका निभाने वाले सज्जन दोनों का निधन!</td>
              <td>गाँव से हूबहू वैसा दिखने वाला दूसरा कुत्ता तथा कद-काठी से मिलता नया व्यक्ति खोजकर (पीठ दिखाकर) दृश्य पूरे किए!</td>
            </tr>
            <tr>
              <td>बारिश एवं साउंड</td>
              <td>अक्टूबर में पैसे खत्म, फिर बारिश न होने से अपू-दुर्गा ठिठुर गए; रिकॉर्डिस्ट भूपेन बाबू के कमरे में साँप!</td>
              <td>ठंड में काँपते बच्चों को गरम दूध पिलाया; 'वास्तुसर्प' जानकर साँप को सुरक्षित छोड़ दिया</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">फिल्म-कला की निरंतरता (Continuity) एवं मानवीय संवेदना</span>
          <p>इस पाठ से स्पष्ट होता है कि सिनेमा केवल धन या महँगे स्टूडियो से नहीं, बल्कि सूक्ष्म निरीक्षण, निरंतरता के प्रति ईमानदारी और टीम की निष्ठा से बनता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — भूलो कुत्ते की जगह दूसरे कुत्ते के चयन के लिए क्या सावधानी बरती गई?</span>
          <p><strong>उत्तर:</strong> भात फेंकने वाले पहले आधे दृश्य में भूलो कुत्ता आ चुका था। अतः छह महीने बाद बोड़ाल गाँव से हूबहू वैसी ही कद-काठी, सफेद-भूरे रंग और दुम की बनावट वाला कुत्ता खोजा गया ताकि दर्शकों को दोनों दृश्यों में कोई अंतर न दिखे।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — साउंड रिकॉर्डिस्ट भूपेन बाबू क्यों घबरा गए और गाँव वालों ने क्या कहा?</span>
          <p><strong>उत्तर:</strong> एक पुराने घर के कमरे में साउंड रिकॉर्डिंग करते समय अचानक छत से नीचे एक साँप उतर आया। जब उसे मारने की तैयारी हुई, तो गाँव वालों ने रोकते हुए कहा कि यह 'वास्तुसर्प' (घर की रक्षा करने वाला देवता) है, इसे मारना अशुभ होगा।</p>
        </div>

        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>मुख्य पात्र एवं स्थान:</strong> अपू (सुबीर बनर्जी), दुर्गा, गाँव = बोड़ाल, काँस मैदान = पालसिट।</li>
            <li><strong>चुनीदा उदाहरण अवश्य लिखें:</strong> 6 महीने की उम्र की इंदिरा ठाकुरुन / 80 वर्षीय चुन्नीबाला देवी व तीन ट्रेनों वाला प्रसंग उत्तर को प्रभावशाली बनाता है।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "अपू के साथ ढाई साल — फिल्म-निर्माण घटनाक्रम कार्ड",
          description: "पथेर पांचाली की शूटिंग बाधाएँ, बोड़ाल गाँव, भूलो कुत्ता व काँस-फूल प्रसंग।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — अपू के साथ ढाई साल</h2>
            <ul>
              <li><strong>फिल्म:</strong> पथेर पांचाली (बांग्ला, 1955), निर्देशक सत्यजित राय।</li>
              <li><strong>प्रमुख बाधाएँ:</strong> आर्थिक तंगी, काँस फूल चर जाना (1 वर्ष प्रतीक्षा), भूलो कुत्ता व श्रीनिवास की मृत्यु, ठंड में वर्षा-शूट।</li>
              <li><strong>सीख:</strong> कलात्मक निष्ठा और निरंतरता से सीमित संसाधनों में भी विश्वस्तरीय सृजन संभव है।</li>
            </ul>
          `,
        },
      ],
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
          text: "पालसिट गाँव में काँस के फूलों के आधे दृश्य के बाद अगले भाग की शूटिंग एक साल के लिए क्यों टालनी पड़ी?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कैमरा टूट गया था" },
            { id: "b", text: "जानवरों ने मैदान के सारे काँस फूल खा लिए थे" },
            { id: "c", text: "रेलगाड़ी बंद हो गई थी" },
            { id: "d", text: "अपू परीक्षा देने चला गया था" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "एक हफ्ते बाद लौटने पर देखा कि जानवरों ने सारे काँस के फूल चर डाले, इसलिए अगले वर्ष की शरद ऋतु तक इंतजार करना पड़ा।",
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
        "आरोह गद्य खंड पाठ 4 — बालमुकुंद गुप्त का 'शिवशंभु के चिट्ठे' से लिया गया व्यंग्य निबंध, जो लॉर्ड कर्जन की निरंकुशता और विदाई पर तीखा कटाक्ष करता है।",
      htmlContent: `
        <h2>1. लेखक परिचय एवं ऐतिहासिक पृष्ठभूमि</h2>
        <p><strong>लेखक:</strong> बाबू बालमुकुंद गुप्त ('भारत मित्र' संपादक; संग्रह: <strong>शिवशंभु के चिट्ठे</strong>)। यह पाठ ब्रिटिश वायसराय <strong>लॉर्ड कर्जन</strong> (1899–1905) के भारत से अपमानजनक प्रस्थान के अवसर पर लिखा गया भारतीय पत्रकारिता का प्रथम तेजस्वी राजनीतिक व्यंग्य है।</p>

        <h2>2. प्रमुख व्यंग्य बिंदु एवं तुलनाएँ</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">करुणा, अहंकार और बंग-भंग पर तीखे प्रहार</span>
          <ul>
            <li><strong>बिछुड़न की करुण परंपरा:</strong> भारत में तो पशु तक बिछड़ने पर रोते हैं—<em>शिवशंभु की बलशाली गाय</em> के चले जाने पर दुर्बल गाय ने सारा दिन चारा नहीं सूँघा! परंतु लॉर्ड कर्जन के जाने पर किसी भारतीय की आँख में आँसू नहीं हैं।</li>
            <li><strong>कर्जन का मोहभंग:</strong> वे दूसरी बार भारत आकर सोने के सिंहासन और दिखावटी दिल्ली दरबार से चकाचौंध पैदा करना चाहते थे, पर एक फौजी अफसर (किचनर विवाद) को काउंसिल में मनचाहे पद पर न रख पाने के गुस्से में दिए गए इस्तीफ़े को ब्रिटिश सरकार ने तुरंत स्वीकार कर लिया—और उनका खेल समाप्त हो गया!</li>
            <li><strong>बंग-भंग का हठ एवं नादिरशाही से तुलना:</strong> आठ करोड़ भारतीयों की करुण पुकार अनसुनी कर कर्जन ने बंगाल विभाजन (1905) थोपा। लेखक व्यंग्य करते हैं कि क्रूर <strong>नादिरशाह</strong> भी आसिफजाह द्वारा गले में तलवार डालने पर पसीजकर कत्लेआम रोक बैठा, पर कर्जन उससे भी अधिक पत्थरदिल और जिद्दी साबित हुए!</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>व्यंग्य प्रसंग</th>
              <th>लॉर्ड कर्जन का आचरण</th>
              <th>लेखक की टिप्पणी</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>बुलबुलों का स्वप्न</td>
              <td>स्वयं को सर्वेसर्वा मानकर मनमानी नीतियाँ चलाईं</td>
              <td>सत्ता का नशा क्षणभंगुर स्वप्न जैसा टूट गया</td>
            </tr>
            <tr>
              <td>जर्मन सम्राट कैसर व नादिरशाह</td>
              <td>प्रजा की आकांक्षाओं की पूर्ण उपेक्षा</td>
              <td>निरंकुशता के मामले में कैसर और नादिरशाह से भी आगे</td>
            </tr>
            <tr>
              <td>भारत की भोली प्रजा</td>
              <td>गरीबी और दमन के बावजूद आतिथ्य-प्रेम</td>
              <td>यदि कर्जन ने थोड़ा भी स्नेह दिया होता तो भारतवासी उन्हें सिर पर बिठाते</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — "तीसरे दर्जे में आकर भी तीसरी शक्ति का आभास" से क्या तात्पर्य है?</span>
          <p><strong>उत्तर:</strong> कर्जन समझते थे कि भारत में उनके और ईश्वर के अलावा कोई शक्ति नहीं, किंतु जब ब्रिटिश सम्राट व मंत्रिमंडल ने उनकी ज़िद ठुकरा दी, तब उन्हें एक बड़ी शक्ति (जन-आक्रोश और उच्च राजसत्ता) के सामने हार माननी पड़ी।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — शिवशंभु की दो गायों के प्रसंग का क्या उद्देश्य है?</span>
          <p><strong>उत्तर:</strong> वह दिखाना कि भारत में शत्रुता या मारपीट करने वाले साथी के बिछड़ने पर भी करुणा उमड़ती है; किंतु कर्जन का शासन इतना संवेदनहीन था कि उनके विदा होने पर कहीं भी दुख नहीं, केवल राहत है।</p>
        </div>

        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>बंग-भंग संख्या:</strong> <strong>आठ करोड़</strong> प्रजा की प्रार्थना ठुकराने का उल्लेख जरूर करें।</li>
            <li><strong>भाषिक विशेषता:</strong> ओजपूर्ण खड़ीबोली, मुहावरे, और 'तीसरे दर्जे' व 'शिवशंभु' का काल्पनिक भंग-नशे वाला व्यंग्य-शिल्प।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "विदाई-संभाषण — व्यंग्य एवं ऐतिहासिक संदर्भ कार्ड",
          description: "शिवशंभु के चिट्ठे, बंग-भंग, दो गायों का प्रसंग, नादिरशाह व किचनर इस्तीफ़ा।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — विदाई-संभाषण (बालमुकुंद गुप्त)</h2>
            <ul>
              <li><strong>लक्ष्य:</strong> लॉर्ड कर्जन (बंगाल विभाजन, दिल्ली दरबार, तानाशाही)।</li>
              <li><strong>प्रमुख उदाहरण:</strong> शिवशंभु की दो गायें, नादिरशाह–आसिफजाह प्रसंग, अलीफ लैला का बुलबुल स्वप्न।</li>
              <li><strong>मूल संदेश:</strong> अहंकारी सत्ता अस्थायी होती है; सच्चा शासन जनहित से चलता है।</li>
            </ul>
          `,
        },
      ],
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
          text: "लेखक के अनुसार, क्रूर नादिरशाह ने किसके गले में तलवार डालकर प्रार्थना करने पर दिल्ली का कत्लेआम रोक दिया था?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "शिवशंभु के" },
            { id: "b", text: "आसिफजाह के" },
            { id: "c", text: "अलोपीदीन के" },
            { id: "d", text: "जॉर्ज पंचम के" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "नादिरशाह भी आसिफजाह की करुण प्रार्थना पर पिघल गया था, किंतु लॉर्ड कर्जन आठ करोड़ भारतीयों की पुकार पर भी न पसीजे।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "आरोह गद्य खंड पाठ 5 — शेखर जोशी की कहानी, जो जातिगत अहंकार को पिघलाकर श्रम की गरिमा और मानवीय संवेदना की प्रतिष्ठा करती है।",
      htmlContent: `
        <h2>1. लेखक परिचय एवं कथा-विकास</h2>
        <p><strong>लेखक:</strong> शेखर जोशी। उत्तराखंड के पहाड़ी परिवेश में रची यह संवेदनशील कहानी दो बाल-सहपाठियों—पुरोहित वंशीधर के मेधावी पुत्र <strong>मोहन</strong> और शिल्पकार लोहार गंगाराम के पुत्र <strong>धनराम</strong>—के माध्यम से जातिगत भेदभाव के खोखलेपन को उजागर करती है।</p>
        <p>मास्टर <strong>त्रिलोक सिंह</strong> मोहन को कक्षा का मॉनिटर बनाकर उज्ज्वल भविष्य के सपने देखते हैं, जबकि धनराम को <em>"तेरे दिमाग में तो लोहा भरा है रे, विद्या का ताप कहाँ लगेगा इसमें!"</em> कहकर हतोत्साहित करते हैं। दुर्भाग्य से गाँव से नदी पार के स्कूल जाने की कठिनाई और फिर पिता के आत्मीय बिरादरी के रिश्तेदार <strong>रमेश</strong> के झाँसे में आकर मोहन लखनऊ पहुँच जाता है—जहाँ उसे बड़े कॉलेज के बजाय घरेलू नौकर बनाकर मामूली तकनीकी स्कूल में डाल दिया जाता है।</p>

        <h2>2. प्रतीकात्मक शीर्षक 'गलता लोहा' एवं पात्र तुलना</h2>
        <table>
          <thead>
            <tr>
              <th>पात्र / प्रतीक</th>
              <th>सामाजिक स्थिति एवं आचरण</th>
              <th>कहानी में संदेश</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>मोहन</td>
              <td>ब्राह्मण पुरोहित-कुल का मेधावी छात्र; लखनऊ से लौटने के बाद धनराम की भाँक पर बैठकर <strong>हथौड़ा चलाता है</strong></td>
              <td>ब्राह्मण-पुत्र द्वारा लोहार-कर्म अपनाना झूठे जातिगत अहंकार के गलने का प्रतीक!</td>
            </tr>
            <tr>
              <td>धनराम</td>
              <td>मेहनती, विनम्र शिल्पकार-पुत्र; बचपन के आदर से मोहन को 'लल्ला' व ब्राह्मण मानता है पर उसकी कारीगरी देख अवाक रह जाता है</td>
              <td>परिश्रमशील मानवीय मैत्री जो वर्ग-भेद से ऊपर है</td>
            </tr>
            <tr>
              <td>रमेश &amp; मास्टर त्रिलोक सिंह</td>
              <td>रमेश का शोषक शहरी स्वार्थ और मास्टर जी का जातिगत पूर्वाग्रह</td>
              <td>समाज की दोहरी व्यवस्था जो प्रतिभा को कुचलती है</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">शीर्षक की सार्थकता</span>
          <p>जैसे भट्ठी की आग में तपकर कठोर लोहा गलता और सुडौल आकार लेता है, वैसे ही परिस्थितियों की मार खाकर और श्रम की गरिमा पहचानकर मोहन के भीतर का <strong>जातीय अभिमान रूपी लोहा गल जाता है</strong>—और वह सुघड़ गोलाई में मोड़ी गई छड़ के साथ एक नए मानवीय मूल्य को गढ़ता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — धनराम को मोहन के व्यवहार पर आश्चर्य क्यों हुआ?</span>
          <p><strong>उत्तर:</strong> गाँव की रूढ़िवादी जाति-व्यवस्था में पुरोहित वंश का व्यक्ति लोहार के आफर (भट्ठी) पर बैठना तक अपमानजनक मानता था। परंतु मोहन ने न केवल धौंकनी फूँकी, बल्कि संसी से गरम छड़ पकड़कर सधे हुए कारीगर की भाँति नपी-तुली चोटों से गोलाई भी दे दी—मोहन की आँखों में जाति का संकोच नहीं, एक कुशल <strong>सर्जक की चमक</strong> थी!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — वंशीधर ने अपने बेटे मोहन के भविष्य को लेकर क्या सपने देखे थे और वे कैसे टूटे?</span>
          <p><strong>उत्तर:</strong> वृद्ध वंशीधर स्वयं पुरोहिती से घर नहीं चला पाते थे, इसलिए चाहते थे कि मोहन पढ़-लिखकर बड़ा अफ़सर बने। लखनऊ में रमेश द्वारा नौकर बना दिए जाने और बेरोज़गार लौटने से उनके सपने चकनाचूर हो गए।</p>
        </div>

        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>दो संवाद रटें:</strong> मास्टर जी का तंज <em>"तेरे दिमाग में तो लोहा भरा है"</em> और धनराम का कहना <em>"मास्टर जी की बात ठीक थी, गरीब का बेटा..."</em>।</li>
            <li><strong>अंतिम दृश्य:</strong> मोहन की आँखों की <em>सर्जक की चमक</em> को श्रम की प्रतिष्ठा से जोड़ें।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "गलता लोहा — पात्र, प्रतीक एवं संदेश कार्ड",
          description: "मोहन-धनराम मैत्री, मास्टर त्रिलोक सिंह, रमेश, और शीर्षक की सार्थकता।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — गलता लोहा (शेखर जोशी)</h2>
            <ul>
              <li><strong>प्रमुख पात्र:</strong> मोहन (पुरोहित पुत्र), धनराम (लोहार), मास्टर त्रिलोक सिंह, रमेश (लखनऊ)।</li>
              <li><strong>प्रतीक:</strong> लोहे के साथ-साथ <strong>जातीय अभिमान व रूढ़ियों का गलना</strong>।</li>
              <li><strong>अंतिम दृश्य:</strong> मोहन द्वारा लोहे की छड़ को सुघड़ गोलाई में मोड़ना (श्रम की गरिमा)।</li>
            </ul>
          `,
        },
      ],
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
          text: "कहानी के अंत में धनराम की भट्ठी पर मोहन किस कार्य में अपनी कुशलता दिखाता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "संस्कृत के श्लोक सुनाकर" },
            { id: "b", text: "लोहे की छड़ को तपने के बाद सधे हुए हथौड़े से सुघड़ गोलाई में मोड़कर" },
            { id: "c", text: "बहीखाते का हिसाब जोड़कर" },
            { id: "d", text: "नए जूते सिलकर" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "मोहन अपनी तकनीकी स्कूल की शिक्षा और श्रमनिष्ठा से भट्ठी पर लोहे की मोटी छड़ को सुंदर गोल घेरे में मोड़ देता है।",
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
        "आरोह गद्य खंड पाठ 6 — मन्नू भंडारी की पटकथा, जो शिक्षा के व्यवसायीकरण (ट्यूशन रैकेट) के विरुद्ध एक जागरूक नागरिक के संघर्ष को दर्शाती है।",
      htmlContent: `
        <h2>1. लेखिका परिचय, विधा एवं कथा-सार</h2>
        <p><strong>लेखिका:</strong> मन्नू भंडारी | <strong>विधा:</strong> टी.वी. धारावाहिक पटकथा (1980 के दशक में प्रसिद्ध 'रजनी' धारावाहिक हेतु)। पड़ोसी लीला बेन का होनहार बेटा <strong>अमित</strong> गणित में पूरे प्रश्न हल करने के बावजूद केवल <strong>72 अंक</strong> पाता है—क्योंकि उसने अपने ही गणित शिक्षक मिस्टर पाठक से 50 रुपये की ट्यूशन लेने से मना कर दिया था! अन्याय सहने की आदत को तोड़ते हुए निर्भीक <strong>रजनी</strong> इस ट्यूशन-रैकेट के विरुद्ध मोर्चा खोलती है।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">रजनी के संघर्ष के पाँच पड़ाव</span>
          <ol>
            <li><strong>लीला बेन को जागरूक करना:</strong> डरपोक लीला बेन के पीछे हटने पर भी रजनी खुद अमित के हक में खड़ा होने का निश्चय करती है।</li>
            <li><strong>स्कूल हेडमास्टर से टकराव:</strong> हेडमास्टर ट्यूशन को शिक्षकों व अभिभावकों का 'आपसी मामला' बताकर पल्ला झाड़ लेते हैं।</li>
            <li><strong>शिक्षा निदेशक (Director of Education):</strong> अफसर नियम-पुस्तकों और अनुदान-कार्रवाई का हवाला देकर टालमटोल करते हैं, तब रजनी दृढ़ता से उनकी निष्क्रियता पर प्रश्न उठाती है।</li>
            <li><strong>जन-जागरण एवं मीडिया:</strong> पति रवि की झिझक के बावजूद, रजनी अखबार के संपादक से मिलकर अभिभावक-बैठक बुलाती है, जहाँ प्रेस और सैकड़ों माता-पिता एकजुट होते हैं।</li>
            <li><strong>ऐतिहासिक विजय:</strong> जनदबाव के आगे शिक्षा बोर्ड नया नियम पारित करता है कि <strong>कोई भी शिक्षक अपने ही स्कूल के छात्रों को ट्यूशन नहीं पढ़ाएगा</strong>—और अमित के असली 95+ अंकों के साथ आत्मविश्वास लौटता है!</li>
          </ol>
        </div>

        <h2>2. पात्र एवं संदेश तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>पात्र</th>
              <th>प्रमुख भूमिका एवं दृष्टिकोण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>रजनी</td>
              <td>सचेत, निडर, तार्किक, सामाजिक अन्याय के विरुद्ध आवाज़ उठाने वाली कर्मठ महिला</td>
            </tr>
            <tr>
              <td>लीला बेन व रवि</td>
              <td>मध्यमवर्गीय संकोच और 'अपने काम से काम रखो' की पलायनवादी मानसिकता के प्रतीक</td>
            </tr>
            <tr>
              <td>हेडमास्टर व शिक्षा निदेशक</td>
              <td>प्रशासनिक उदासीनता एवं भ्रष्टाचार को अनदेखा करने वाली व्यवस्था के प्रतिनिधि</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — "गलती करने वाले से भी बड़ा अपराधी वह है जो उसे चुपचाप सह लेता है" — व्याख्या कीजिए।</span>
          <p><strong>उत्तर:</strong> रजनी मानती है कि जब अभिभावक और नागरिक भयवश या झंझट से बचने के लिए ट्यूशन जैसे अन्याय को सह लेते हैं, तो वे शोषणकर्ताओं का मनोबल बढ़ाते हैं। अन्याय का सामूहिक प्रतिरोध ही लोकतंत्र को स्वस्थ रखता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — पटकथा लेखन की दृष्टि से 'रजनी' की क्या विशेषताएँ हैं?</span>
          <p><strong>उत्तर:</strong> छोटे-छोटे दृश्य (सीन), सटीक कैमरे की दिशा-निर्देश (जैसे—<em>कट टू, क्लोज़-अप</em>), चुस्त संवादात्मक भाषा, और आम जीवन के मुद्दों का नाटकीय किंतु यथार्थवादी समाधान इस पटकथा को अत्यंत रोचक बनाते हैं।</p>
        </div>

        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>सटीक विवरण:</strong> अमित को 72 अंक मिले थे (जबकि उसे 95+ की उम्मीद थी); स्कूल में पब्लिक स्कूलों और शिक्षकों की कम तनख्वाह का मुद्दा भी संवादों में आया है!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "रजनी — पटकथा, संवाद एवं शिक्षा-सुधार कार्ड",
          description: "अमित-ट्यूशन विवाद, हेडमास्टर/निदेशक दृश्य, मीडिया व बोर्ड का निर्णय।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — रजनी (मन्नू भंडारी)</h2>
            <ul>
              <li><strong>विधा:</strong> टी.वी. पटकथा। <strong>समस्या:</strong> शिक्षकों द्वारा अपने ही विद्यार्थियों को जबरन ट्यूशन पढ़ाना।</li>
              <li><strong>प्रमुख सूत्र-वाक्य:</strong> <em>"गलती सहने वाला भी उतना ही बड़ा अपराधी होता है।"</em></li>
              <li><strong>निर्णय:</strong> बोर्ड ने अपने स्कूल के छात्रों को ट्यूशन पढ़ाने पर रोक लगाई।</li>
            </ul>
          `,
        },
      ],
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
          text: "ट्यूशन-रैकेट के विरुद्ध संघर्ष में रजनी ने किन-किन स्तरों पर प्रयास किए?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "स्कूल के हेडमास्टर से मिलकर विरोध दर्ज कराया" },
            { id: "b", text: "शिक्षा निदेशक के कार्यालय जाकर नियमों की माँग की" },
            { id: "c", text: "अखबार के संपादक और अभिभावक संघ की सहायता से जनमत तैयार किया" },
            { id: "d", text: "अमित का स्कूल छुड़वाकर उसे घर पर बैठा दिया" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "रजनी ने हेडमास्टर, शिक्षा निदेशक और मीडिया-अभिभावकों को जोड़कर नियम बदलवाया (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "आरोह गद्य खंड पाठ 7 — कृश्न चंदर की मार्मिक हास्य-व्यंग्य कथा, जो सरकारी लालफीताशाही (Red-tapism) की अमानवीयता को उजागर करती है।",
      htmlContent: `
        <h2>1. लेखक परिचय एवं कथा-विकास</h2>
        <p><strong>लेखक:</strong> कृश्न चंदर | <strong>विधा:</strong> व्यंग्य कथा। रात की तेज़ आँधी में सेक्रेटेरिएट (सचिवालय) के लॉन में खड़ा फलदार जामुन का पेड़ गिर पड़ता है और उसके नीचे एक जीवित व्यक्ति दब जाता है। सुबह माली, चपरासी और क्लर्क पेड़ के जामुन याद करते हैं और आदमी को निकालने के बजाय <strong>सुपरिटेंडेंट &rarr; अंडर सेक्रेटरी &rarr; डिप्टी सेक्रेटरी &rarr; जॉइंट सेक्रेटरी &rarr; चीफ सेक्रेटरी &rarr; मंत्री</strong> तक फाइल दौड़ाने में लग जाते हैं!</p>

        <h2>2. लालफीताशाही की शर्मनाक विभाग-यात्रा</h2>
        <table>
          <thead>
            <tr>
              <th>सरकारी विभाग</th>
              <th>फाइल पर तर्क / बहाना</th>
              <th>व्यंग्य का मर्म</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>व्यापार &rarr; कृषि विभाग</td>
              <td>"मामला फलदार पेड़ का है, इसलिए एग्रीकल्चर विभाग काटेगा!"</td>
              <td>जीवन बचाने के बजाय अधिकार-क्षेत्र की संकीर्ण खींचतान</td>
            </tr>
            <tr>
              <td>हॉर्टिकल्चर विभाग</td>
              <td>"हम 'पेड़ लगाओ' योजना चलाते हैं, फलदार पेड़ काटने की अनुमति नहीं!"</td>
              <td>कागज़ी नियमों को मनुष्य के प्राण से बड़ा मान लेना</td>
            </tr>
            <tr>
              <td>मेडिकल विभाग</td>
              <td>"आदमी को बीच से काटकर निकाल सकते हैं, पर वह मर जाएगा—पेड़ नहीं काट सकते!"</td>
              <td>संवेदनहीन तकनीकी बुद्धि पर करारा तमाचा</td>
            </tr>
            <tr>
              <td>कल्चरल विभाग (साहित्य अकादमी)</td>
              <td>जब पता चला कि वह <strong>'ओस'</strong> उपनाम का शायर है (गद्य संग्रह: <em>'ओस के फूल'</em>), तो उसे अकादमी का सदस्य चुन लिया, पर पेड़ काटने से फिर मना कर दिया!</td>
              <td>जीते-जी उपेक्षा और झूठी औपचारिक प्रतिष्ठा का पाखंड</td>
            </tr>
            <tr>
              <td>फ़ॉरेस्ट &rarr; विदेश विभाग</td>
              <td>पेड़ को <strong>पिटोनिया राज्य</strong> के प्रधानमंत्री का उपहार बताकर राजनयिक संबंधों का डर दिखाया!</td>
              <td>नौकरशाही की हास्यास्पद कायरता</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">करुण अंत एवं शीर्षक की व्यंजना</span>
          <p>जब मनचले लोग खुद पेड़ काटने आगे बढ़ते हैं तो सुपरिटेंडेंट उन्हें रोकता है; रात को माली दबे हुए शायर को दाल-भात खिलाता है और वह ग़ालिब का शेर सुनाता है: <em>"ये तो माना कि तगाफुल न करोगे लेकिन, खाक हो जाएँगे हम तुमको खबर होने तक!"</em> अंततः जब प्रधानमंत्री विदेश दौरे से लौटकर पेड़ काटने की अनुमति देते हैं, तब तक <strong>उस शायर के जीवन की फाइल ही पूर्ण हो चुकी होती है</strong>—उसका हाथ ठंडा था और उसके मुँह में चींटियों की कतार जा रही थी!</p>
        </div>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — "आदमी को काटा जा सकता है, पेड़ नहीं"—मेडिकल रिपोर्ट का व्यंग्य स्पष्ट करें।</span>
          <p><strong>उत्तर:</strong> प्लास्टिक सर्जन ने जाँच कर कहा कि ऑपरेशन सफल हो सकता है—आदमी को काटकर बाहर निकाला जा सकता है, पर आदमी मर जाएगा! यह व्यंग्य दिखाता है कि नौकरशाही में औपचारिक प्रक्रिया की रक्षा के लिए जीवित मानव की बलि भी स्वीकार्य हो गई है, जबकि एक पेड़ हटाने का निर्णय कोई विभाग नहीं लेना चाहता।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — 'ओस' उपनाम के शायर के चरित्र से क्या संदेश मिलता है?</span>
          <p><strong>उत्तर:</strong> वह दबे रहने पर भी शांत, संवेदनशील और ग़ालिब के शेर गुनगुनाने वाला रचनाकार है। अकादमी के सचिव उसे सदस्य बनाकर बधाई देते हैं—मानो मृत्यु-शैया पर पड़े कलाकार को सम्मान का झुनझुना थमाकर अपना कर्तव्य पूरा कर रहे हों।</p>
        </div>

        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>मुख्य तथ्य:</strong> शायर का उपनाम = <strong>'ओस'</strong>; गद्य संग्रह = <strong>'ओस के फूल'</strong>; विदेशी राज्य = <strong>पिटोनिया</strong>।</li>
            <li><strong>अंतिम वाक्य उद्धृत करें:</strong> <em>"उसके जीवन की फाइल भी पूर्ण हो चुकी थी।"</em></li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "जामुन का पेड़ — विभाग क्रम एवं व्यंग्य कार्ड",
          description: "सरकारी विभागों की दौड़, 'ओस' शायर, पिटोनिया राज्य, और लालफीताशाही।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — जामुन का पेड़ (कृश्न चंदर)</h2>
            <ul>
              <li><strong>विभाग क्रम:</strong> व्यापार &rarr; कृषि &rarr; हॉर्टिकल्चर &rarr; मेडिकल &rarr; कल्चरल &rarr; फ़ॉरेस्ट &rarr; विदेश &rarr; प्रधानमंत्री।</li>
              <li><strong>शायर:</strong> उपनाम 'ओस', पुस्तक 'ओस के फूल'।</li>
              <li><strong>निष्कर्ष:</strong> फाइलों के बोझ और संवेदनहीन प्रशासन में मानवीयता की मृत्यु।</li>
            </ul>
          `,
        },
      ],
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
          text: "विदेश विभाग ने जामुन का पेड़ काटने की अनुमति देने से क्यों मना किया?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "पेड़ की लकड़ी बहुत कीमती थी" },
            { id: "b", text: "पेड़ दस साल पहले पिटोनिया राज्य के प्रधानमंत्री ने लगाया था और काटने से संबंध बिगड़ सकते थे" },
            { id: "c", text: "पेड़ सरकारी खजाने के ऊपर लगा था" },
            { id: "d", text: "आरी उपलब्ध नहीं थी" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "विदेश विभाग ने पिटोनिया राज्य के साथ मैत्री संबंध बिगड़ने का हास्यास्पद बहाना बना दिया।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "आरोह काव्य खंड पाठ 1 — निर्गुण संत कबीर के दो पद: एकेश्वरवाद ('हम तो एक एक करि जाना') और बाह्याडंबरों का खंडन ('संतो देखत जग बौराना')।",
      htmlContent: `
        <h2>1. कवि परिचय एवं भक्ति-धारा</h2>
        <p><strong>कवि:</strong> संत कबीरदास (भक्तिकाल की निर्गुण ज्ञानाश्रयी शाखा के प्रवर्तक; 'बीजक' जिसमें साखी, सबद, रमैनी संकलित हैं)। भाषा: <strong>सधुक्कड़ी / पंचमेल खिचड़ी</strong>। पाठ्यपुस्तक के दोनों पद एक ओर अद्वैत परम तत्व की एकता सिद्ध करते हैं, तो दूसरी ओर हिंदू-मुस्लिम दोनों के पाखंड पर तीखा प्रहार करते हैं।</p>

        <h2>2. दोनों पदों का भावार्थ एवं उदाहरण</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">पद 1: "हम तो एक एक करि जाना" (एकेश्वरवाद)</span>
          <ul>
            <li><strong>ईश्वर की अद्वैतता:</strong> कबीर कहते हैं कि हमने तो एक ही परम तत्व को एक रूप में जाना है; जो लोग आत्मा और परमात्मा को दो अलग सत्ताएँ मानते हैं, उन्हें नरक (दोज़ख) के समान भटकना पड़ता है क्योंकि उन्होंने सत्य नहीं पहचाना।</li>
            <li><strong>प्रकृति के प्रमाण:</strong> पूरे संसार में <em>एक ही पवन</em> और <em>एक ही जल</em> है, तथा एक ही प्रकाश (ज्योति) सर्वत्र व्याप्त है।</li>
            <li><strong>कुम्हार व बढ़ई का दृष्टांत:</strong> जैसे एक ही मिट्टी (<em>एकै खाक</em>) को सानकर कुम्हार अनेक आकार के बर्तन गढ़ता है, और जैसे बढ़ई लकड़ी (शरीर) तो काट सकता है पर उसमें छिपी अग्नि (आत्मा) को नहीं काट सकता—वैसे ही हर घट में एक ही अविनाशी ईश्वर समाया है!</li>
            <li><strong>माया से मुक्ति:</strong> हे मनुष्य! तू माया देखकर क्यों फूलता है और झूठा गर्व करता है? जो माया से निर्भय हो गया, वही सच्चा दीवाना (भक्त) है।</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">पद 2: "संतो देखत जग बौराना" (बाह्याडंबर विरोध)</span>
          <ul>
            <li><strong>पाखंड पर प्रहार:</strong> कबीर कहते हैं कि संसार पागल हो गया है—सच कहो तो मारने दौड़ता है और झूठे आडंबरों पर तुरंत विश्वास कर लेता है।</li>
            <li><strong>दोनों धर्मों की रूढ़ियाँ:</strong> हिंदू प्रातः स्नान-नियम कर पत्थर व पीपल पूजते हैं, टोपी-तिलक-छाप लगाकर आसन मारते हैं; तो तुर्क (मुसलमान) क़ुरान की आयतें पढ़कर मुर्गे-बकरे की बलि को जायज़ ठहराते हैं और मुरीद बनाते हैं—पर दोनों ही अपने भीतर बसे <strong>साहब (आत्मज्ञान)</strong> से अनजान हैं!</li>
            <li><strong>आत्म-बोध:</strong> ईश्वर न मस्जिद-काबा में बंद है न तीर्थ-व्रत में; वह तो सहज प्रेम और सच्ची अंतर्दृष्टि से हृदय में ही प्राप्त होता है।</li>
          </ul>
        </div>

        <h2>3. शिल्प-सौंदर्य एवं हल CBSE प्रश्नोत्तर</h2>
        <table>
          <thead>
            <tr>
              <th>काव्य-अंग</th>
              <th>पदों में प्रयोग एवं उदाहरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>अलंकार</td>
              <td><strong>यमक:</strong> <em>"एक एक करि जाना"</em> (पहला 'एक' = परमात्मा, दूसरा = एक ही संख्या); <strong>रूपक:</strong> <em>आतम मारि पखानहि पूजै</em>; <strong>दृष्टांत व उदाहरण:</strong> कुम्हार-मिट्टी, बढ़ई-अग्नि; <strong>अनुप्रास:</strong> <em>खाक गढ़े, काहे रे गरबाना</em></td>
            </tr>
            <tr>
              <td>भाषा एवं छंद</td>
              <td>जनसामान्य की सधुक्कड़ी खड़ीबोली-अवधी-राजस्थानी मिश्रित; गेय पद शैली</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — कबीर की दृष्टि में ईश्वर एक है—उदाहरण सहित स्पष्ट कीजिए।</span>
          <p><strong>उत्तर:</strong> कबीर एक ही हवा, एक ही पानी, एक ही मिट्टी से कुम्हार द्वारा बनाए विविध बर्तन, तथा बढ़ई द्वारा काटी जाने वाली काठ के भीतर अविनाशी अग्नि के उदाहरण देकर सिद्ध करते हैं कि रूप अनेक होते हुए भी मूल परम सत्ता एक ही है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — कबीर ने अपने को 'दीवाना' क्यों कहा है?</span>
          <p><strong>उत्तर:</strong> माया, लोभ और अहंकार से मुक्त होकर निर्भय हो जाने के कारण कबीर सांसारिक पाखंडों की परवाह नहीं करते; इसी अलमस्त, सत्यनिष्ठ अवस्था को उन्होंने 'दीवाना' कहा है।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "कबीर के पद — भावार्थ, अलंकार एवं उदाहरण कार्ड",
          description: "यमक अलंकार, कुम्हार/बढ़ई दृष्टांत, तथा बाह्याडंबर-विरोधी बिंदुओं का सार।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — कबीर के पद</h2>
            <ul>
              <li><strong>प्रथम पद:</strong> अद्वैतवाद (आत्मा-परमात्मा की एकता); उदाहरण = कुम्हार-मिट्टी, काठ-अग्नि।</li>
              <li><strong>द्वितीय पद:</strong> पीपर-पाथर, टोपी-माला, बलि व पाखंडी गुरुओं पर प्रहार।</li>
              <li><strong>प्रमुख अलंकार:</strong> <em>एक एक</em> (यमक), <em>संतो देखत</em> (संबोधन व अनुप्रास)।</li>
            </ul>
          `,
        },
      ],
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
          text: "'हम तो एक एक करि जाना' पंक्ति में प्रयुक्त 'एक एक' शब्दों में कौन-सा अलंकार है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "उपमा अलंकार" },
            { id: "b", text: "यमक अलंकार" },
            { id: "c", text: "अतिशयोक्ति अलंकार" },
            { id: "d", text: "उत्प्रेक्षा अलंकार" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "एक शब्द की आवृत्ति दो भिन्न अर्थों (प्रथम = परमात्मा, द्वितीय = संख्या एक) में होने से यमक अलंकार है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "आरोह काव्य खंड पाठ 2 — सगुण कृष्ण-भक्ति कवयित्री मीराबाई के पद: प्रेम-समर्पण एवं कुल की मर्यादा तथा सांसारिक बंधनों का निर्भीक त्याग।",
      htmlContent: `
        <h2>1. कवयित्री परिचय एवं सगुण भक्ति-भाव</h2>
        <p><strong>कवयित्री:</strong> मीराबाई (सगुण कृष्ण-भक्ति शाखा; माधुर्य भाव से कृष्ण को अपना आराध्य व पति मानती हैं)। भाषा: <strong>राजस्थानी मिश्रित ब्रजभाषा</strong>। मीरा के ये दोनों पद राजसी सुख-वैभव, ससुराल की धमकियों और लोक-लाज की बेड़ियों को तोड़कर अनन्य प्रेम की विजय गाते हैं।</p>

        <h2>2. दोनों पदों की व्याख्या एवं शिल्प-सौंदर्य</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">पद 1 ("मेरे तो गिरधर गोपाल, दूसरो न कोई") &amp; पद 2 ("पग घुँघरू बाँधि मीरा नाची")</span>
          <ul>
            <li><strong>अनन्य समर्पण (पद 1):</strong> जिनके सिर पर मोर-मुकुट शोभित है, वही गिरधर गोपाल मीरा के एकमात्र स्वामी हैं—माता, पिता, भाई, बंधु अब कोई अपना नहीं। संतों के पास बैठ-बैठकर उन्होंने 'लोक-लाज' (सामाजिक मर्यादा) खो दी और विरह के आँसुओं से सींच-सींचकर <strong>प्रेम रूपी बेल</strong> बोई—जिस पर अब <em>आनंद का फल</em> लगने लगा है!</li>
            <li><strong>सांसारिक त्याग (पद 1):</strong> दही मथकर प्रेम रूपी घी निकाल लिया और सारहीन छाछ (जगत का भौतिक मोह) संसार के लिए छोड़ दिया—<em>"भगत देखि राजी हुई, जगत देखि रोई"</em>!</li>
            <li><strong>निर्भीकता व परीक्षा (पद 2):</strong> पैरों में घुँघरू बाँधकर नारायण के सामने नाचने पर लोग मीरा को 'बावरी' और ससुराल वाले 'कुलनासी' (कुल का नाश करने वाली) कहते हैं। राणा ने मारने के लिए <strong>विष का प्याला</strong> भेजा, पर मीरा हँसते-हँसते पी गईं—प्रभु की कृपा से वह विष भी अमृत बन गया!</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr>
              <th>काव्य-पंक्ति</th>
              <th>अलंकार एवं प्रतीकार्थ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><em>"अँसुवन जल सींचि-सींचि, प्रेम बेलि बोई"</em></td>
              <td><strong>रूपक अलंकार</strong> एवं पुनरुक्तिप्रकाश ('सींचि-सींचि')—विरह-अश्रुओं से भक्ति-प्रेम को पल्लवित करना</td>
            </tr>
            <tr>
              <td><em>"दधि मथि घृत काढ़ि लियो, डारि दई छोई"</em></td>
              <td><strong>रूपकातिशयोक्ति / अन्योक्ति</strong>—घृत (भक्ति का सार तत्व) ग्रहण कर छोई (सारहीन संसार) त्यागना</td>
            </tr>
            <tr>
              <td><em>"गिरधर गोपाल", "मोर मुकुट", "मात-तात-भ्रात"</em></td>
              <td><strong>अनुप्रास अलंकार</strong> एवं गेय संगीतात्मकता</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — "भगत देखि राजी हुई, जगत देखि रोई" से मीरा का क्या अभिप्राय है?</span>
          <p><strong>उत्तर:</strong> मीरा सच्चे ईश्वर-भक्तों को देखकर अत्यंत प्रसन्न होती हैं क्योंकि वे जीवन का वास्तविक आनंद पा रहे हैं; इसके विपरीत माया-मोह, ईर्ष्या और दिखावे में उलझे संसार की दुर्दशा देखकर उन्हें करुणा व दुख (रोना) आता है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — लोग मीरा को 'बावरी' और न्यात वाले 'कुलनासी' क्यों कहते हैं?</span>
          <p><strong>उत्तर:</strong> राजघराने की वधू होकर भी मीरा पर्दा-प्रथा छोड़कर साधु-संतों की संगति में बैठती हैं और मंदिर में घुँघरू बाँधकर नाचती हैं। रूढ़िवादी समाज इसे पागलपन ('बावरी') और कुल की मर्यादा भंग ('कुलनासी') मानता है।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "मीरा के पद — रूपक अलंकार एवं भक्ति-भाव कार्ड",
          description: "सगुण माधुर्य भक्ति, प्रेम-बेलि व दधि-घृत प्रतीक, और विष का प्याला प्रसंग।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — मीरा के पद</h2>
            <ul>
              <li><strong>भक्ति रूप:</strong> सगुण साकार कृष्ण-भक्ति (माधुर्य भाव)।</li>
              <li><strong>भाषा:</strong> राजस्थानी मिश्रित ब्रजभाषा।</li>
              <li><strong>प्रमुख रूपक:</strong> <em>प्रेम बेलि</em>, <em>आनंद फल</em>, <em>अँसुवन जल</em>, <em>दधि-घृत</em>।</li>
            </ul>
          `,
        },
      ],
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
          text: "मीराबाई के पदों के संदर्भ में कौन-से कथन सत्य हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "मीरा ने लोक-लाज और कुल की रूढ़ मर्यादा को त्यागकर कृष्ण-भक्ति चुनी" },
            { id: "b", text: "उन्होंने दूध-मलाई के सार रूप में भक्ति रूपी घी निकालकर सारहीन छाछ संसार को छोड़ दी" },
            { id: "c", text: "वे भक्तों को देखकर प्रसन्न होती हैं और संसार की मोह-माया देखकर रोती हैं" },
            { id: "d", text: "उन्होंने राजमहल में छिपकर बिना घुँघरू के पूजा की" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "मीरा सरेआम पैरों में घुँघरू बाँधकर प्रभु के समक्ष नाचीं और लोक-लाज की परवाह नहीं की (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "आरोह काव्य खंड पाठ 3 — भवानीप्रसाद मिश्र की कारावास-विरह कविता, जो सावन की झड़ी में परिवार के असीम स्नेह को याद करती है।",
      htmlContent: `
        <h2>1. कवि परिचय, ऐतिहासिक संदर्भ एवं भावार्थ</h2>
        <p><strong>कवि:</strong> भवानीप्रसाद मिश्र (गांधीवादी कवि; सरल, सहज आत्मीय काव्य-भाषा)। यह कविता सन् <strong>1942 के 'भारत छोड़ो आंदोलन'</strong> के दौरान कारावास प्रवास में लिखी गई। जेल के बाहर रात भर मूसलाधार सावन बरस रहा है, जिससे कवि का मन अपने <em>'प्राण में, मन में घिरा घर'</em> की याद में तड़प उठता है।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">परिवार का स्नेहिल चित्रण एवं सावन को दूत बनाना</span>
          <ul>
            <li><strong>चार भाई-चार बहनें:</strong> भाई मजबूत भुजाओं (कर्म के साथी) जैसे और बहनें प्यार का सजीव रूप हैं—जो सावन में मायके आई होंगी, पर पाँचवें 'अभागे' भाई (कवि) के जेल में होने से घर <em>परिताप का घर</em> बन गया होगा।</li>
            <li><strong>स्नेहमयी अनपढ़ माँ:</strong> माँ पढ़ी-लिखी न होने के कारण पत्र नहीं लिख पातीं, पर उनकी स्नेह-धारा जेल में भी बेटे को भीगने से बचाती-सी प्रतीत होती है।</li>
            <li><strong>अडिग, कर्मठ पिताजी:</strong> बुढ़ापा उन्हें छू भी नहीं पाया—आज भी दौड़ते-खिलखिलाते हैं, रोज़ गीता पाठ करते हैं, 260 दंड लगाते हैं, मौत और शेर से नहीं डरते—पर आज पाँचवें बेटे के वियोग में उस वज्र-से पिता की आँखें भी नम हो आई होंगी! वे कहते होंगे कि <em>सोने के बेटे</em> देश-सेवा के लिए ही जन्मे हैं—पर स्वर्ण-बेटे को खोने के दर्द में आँसू छलक ही पड़ते हैं।</li>
            <li><strong>सजीले हरे सावन से आग्रह:</strong> कवि बादलों को दूत बनाकर भेजते हैं कि माता-पिता के सामने मेरी असली उदासी (अकेलेपन, मौन, जागने) को छिपा लेना—बस यही कहना कि बेटा मज़े में है, पढ़-लिख रहा है, सूत कात रहा है और मस्त है!</li>
          </ul>
        </div>

        <h2>2. काव्य-सौंदर्य एवं हल CBSE प्रश्नोत्तर</h2>
        <table>
          <thead>
            <tr>
              <th>काव्य-विशेषता</th>
              <th>उदाहरण</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>मानवीकरण</td>
              <td><strong>सजीले हरे सावन</strong> को संदेशवाहक मित्र बना देना</td>
            </tr>
            <tr>
              <td>अनुप्रास एवं पुनरुक्ति</td>
              <td><em>"पानी गिर रहा है"</em> की आवृत्ति से निरंतर वर्षा व विरह-प्रवाह; <em>"कप के काँपते हों"</em></td>
            </tr>
            <tr>
              <td>गांधीवादी मूल्य</td>
              <td>कारावास में <strong>सूत कातना</strong> (गांधीजी का स्वावलंबन मंत्र)</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — कवि ने स्वयं को 'पाँचवाँ अभागा' क्यों कहा है?</span>
          <p><strong>उत्तर:</strong> उनके चार भाई-चार बहनें घर पर माता-पिता के साथ हैं, जबकि कवि स्वतंत्रता संग्राम के कारण जेल में बंद रहकर परिजनों की सेवा और मिलन से वंचित हैं—इसलिए वे खुद को 'पाँचवाँ अभागा' कहते हैं।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — कवि सावन को यह क्यों कहते हैं कि 'मैं मौन हूँ, आदमी से भागता हूँ—ऐसा न कहना'?</span>
          <p><strong>उत्तर:</strong> कवि नहीं चाहते कि उनकी कारावास-पीड़ा सुनकर उनके वृद्ध माता-पिता अत्यंत व्यथित हों। वे चाहते हैं कि माता-पिता को केवल यही लगे कि उनका बेटा देशभक्ति के पथ पर स्वस्थ और प्रसन्न है।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "घर की याद — परिवार चित्रण एवं संदेश कार्ड",
          description: "1942 जेल प्रवास, चार भाई-बहन, पिता की 260 दंड, और सावन का संदेश।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — घर की याद (भवानीप्रसाद मिश्र)</h2>
            <ul>
              <li><strong>प्रसंग:</strong> 1942 भारत छोड़ो आंदोलन कारावास में सावन की बरसात।</li>
              <li><strong>परिवार:</strong> 4 भाई (भुजा), 4 बहनें (प्यार), अनपढ़ स्नेही माँ, गीता-पाठी व 260 दंड लगाने वाले पिता।</li>
              <li><strong>संदेश:</strong> सावन माता-पिता को केवल कुशलता बताए, विरह-वेदना छिपा ले।</li>
            </ul>
          `,
        },
      ],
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
          text: "कवि ने 'घर की याद' कविता में 'भवानी' को जेल में किस रूप में मस्त बताने को कहा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "वह बहुत रो रहा है" },
            { id: "b", text: "वह मज़े में है, लिख-पढ़ रहा है और सूत कात रहा है" },
            { id: "c", text: "वह जेल से भागने की योजना बना रहा है" },
            { id: "d", text: "वह किसी से बात नहीं करता" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "माता-पिता को चिंता से बचाने के लिए कवि सावन से कहता है—'कहना वह मस्त है, कातने में व्यस्त है, लिखने-पढ़ने में रत है।' ",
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
        "आरोह काव्य खंड पाठ 4 — त्रिलोचन की कविता, जो ग्रामीण बालिका के माध्यम से पलायन, बेरोजगारी और साक्षरता के सामाजिक अंतर्विरोध को दर्शाती है।",
      htmlContent: `
        <h2>1. कवि परिचय एवं कविता का कथ्य</h2>
        <p><strong>कवि:</strong> त्रिलोचन शास्त्री (प्रगतिशील काव्यधारा; 'धरती' काव्य संग्रह)। यह कविता गाँव की एक निरक्षर ग्वालिन लड़की <strong>चंपा</strong> के माध्यम से ग्रामीण जीवन के यथार्थ, <strong>पलायन की त्रासदी</strong> और स्त्री-मन की पीड़ा को सहज देशज बोलचाल में प्रस्तुत करती है।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">चंपा का सरल स्वभाव एवं चौंकाने वाला तर्क</span>
          <ul>
            <li><strong>नटखट व कर्मठ बालिका:</strong> चंपा सुंदर ग्वाले की बेटी है जो गाय-भैंस चराती है। जब कवि पढ़ने बैठते हैं, तो चुपचाप आकर खड़ी हो जाती है और कभी कलम या कागज़ छिपा देती है—क्योंकि काले-काले अक्षर उसके लिए रहस्यमयी ध्वनियाँ ही हैं!</li>
            <li><strong>गांधी बाबा की शिक्षा:</strong> जब कवि उसे समझाते हैं कि <em>"पढ़ लेना अच्छा है—गांधी बाबा की इच्छा है सब जन पढ़ना-लिखना सीखें"</em>, तो चंपा तपाक से कहती है: <strong>"तुम तो बड़े झूठे हो! गांधी बाबा अच्छे हैं, तो वे पढ़ने की बात कैसे कहेंगे? मैं तो कभी न पढूँगी!"</strong></li>
            <li><strong>पलायन का गहरा दर्द:</strong> चंपा के विरोध का कारण आलस्य नहीं, बल्कि उसका कटु अनुभव है! उसने देखा है कि गाँव का जो भी लड़का पढ़-लिख जाता है, वह नौकरी की तलाश में दूर <strong>कलकत्ता</strong> चला जाता है और घर की स्त्री विरह में तड़पती रहती है!</li>
            <li><strong>बजर गिरे कलकत्ते पर:</strong> वह मासूम किंतु दृढ़ शब्दों में कहती है—ब्याह के बाद भी वह अपने बालम को कभी कलकत्ता नहीं जाने देगी, <em>"कलकत्ते पर बजर गिरे!"</em></li>
          </ul>
        </div>

        <h2>2. शिल्प-सौंदर्य एवं हल CBSE प्रश्नोत्तर</h2>
        <table>
          <thead>
            <tr>
              <th>तत्व</th>
              <th>विशेषता</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>भाषा-शैली</td>
              <td>आंचलिक व देशज शब्दों से युक्त सरल खड़ीबोली (<em>चीन्हती, अच्छर, ग्वाला, बालम, बजर</em>)</td>
            </tr>
            <tr>
              <td>अलंकार व बिंब</td>
              <td><strong>पुनरुक्तिप्रकाश:</strong> <em>काले-काले</em>; <strong>अनुप्रास:</strong> <em>गांधी बाबा, हार-हार</em>; सजीव दृश्य व संवाद बिंब</td>
            </tr>
            <tr>
              <td>व्यंग्य</td>
              <td>ऐसी शिक्षा-व्यवस्था पर प्रश्न, जो गाँव में रोज़गार देने के बजाय परिवारों को तोड़ने वाला पलायन सिखाती है</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — चंपा ने ऐसा क्यों कहा कि "कलकत्ते पर बजर गिरे"?</span>
          <p><strong>उत्तर:</strong> चंपा की दृष्टि में कलकत्ता (महानगर) वह शोषक प्रतीक है जो पढ़े-लिखे ग्रामीण युवकों को अपनी ओर खींचकर उनके गाँव-घर और परिवार को उजाड़ देता है। अपने वैवाहिक सुख व परिवार को बिखरने से बचाने की स्वाभाविक इच्छा के कारण वह कलकत्ता पर वज्रपात की कामना करती है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — कवि ने चंपा की किस विशेषता को उजागर किया है?</span>
          <p><strong>उत्तर:</strong> चंपा निरक्षर होते हुए भी संवेदनशील, स्पष्टवादी, स्वावलंबी और परिवार-प्रेमी है—उसका तर्क अनपढ़ जिद नहीं बल्कि आर्थिक मजबूरियों से उपजे वियोग का यथार्थवादी प्रतिरोध है।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "चंपा काले-काले अच्छर नहीं चीन्हती — पलायन एवं तर्क कार्ड",
          description: "चंपा का चरित्र, गांधीजी का उल्लेख, और 'कलकत्ते पर बजर गिरे' का मर्म।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — चंपा (त्रिलोचन)</h2>
            <ul>
              <li><strong>पात्र:</strong> चंपा (सुंदर ग्वाले की बेटी), कवि।</li>
              <li><strong>पढ़ाई का विरोध:</strong> पढ़कर लोग गाँव छोड़ कलकत्ता चले जाते हैं (पलायन की पीड़ा)।</li>
              <li><strong>प्रमुख पंक्ति:</strong> <em>"मैं तो ब्याह न करूँगी... पर बालम को संग साथ रखूँगी, कलकत्ते पर बजर गिरे!"</em></li>
            </ul>
          `,
        },
      ],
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
          text: "'कलकत्ते पर बजर गिरे' कथन के माध्यम से चंपा किस भावना को व्यक्त करती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "महानगरों के कारण परिवार उजड़ने और अपनों से बिछड़ने के प्रति आक्रोश" },
            { id: "b", text: "बंगाल की जलवायु के प्रति डर" },
            { id: "c", text: "अधिक बारिश होने की प्रार्थना" },
            { id: "d", text: "यात्रा करने का शौक" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "वह अपने प्रियजन से अलग नहीं होना चाहती, इसलिए पलायन के केंद्र कलकत्ता के विरुद्ध आक्रोश प्रकट करती है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "आरोह काव्य खंड पाठ 5 — दुष्यंत कुमार की क्रांतिकारी गज़ल, जो सत्ता की वादाखिलाफी, जन-विरोधी तंत्र और बदलाव की आवश्यकता को स्वर देती है।",
      htmlContent: `
        <h2>1. शायर परिचय एवं गज़ल का ऐतिहासिक स्वर</h2>
        <p><strong>शायर:</strong> दुष्यंत कुमार (हिंदी गज़ल के शिखर पुरुष; संग्रह: <strong>'साये में धूप'</strong>)। आज़ादी के बाद आम जनता ने जो सुनहरे सपने देखे थे, जब वे भ्रष्ट राजनीति में बिखरने लगे, तब दुष्यंत कुमार ने गज़ल को महफ़िल की शृंगारिकता से निकालकर जन-क्रांति और सामाजिक चेतना का हथियार बना दिया!</p>

        <h2>2. प्रमुख शेर एवं गहरा अर्थ-विश्लेषण</h2>
        <table>
          <thead>
            <tr>
              <th>प्रमुख शेर</th>
              <th>प्रतीक एवं गूढ़ भावार्थ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><em>"कहाँ तो तय था चिराग़ाँ हर एक घर के लिए,<br>कहाँ चिराग़ मयस्सर नहीं शहर के लिए।"</em></td>
              <td><strong>चिराग़ाँ:</strong> सुख-सुविधा व खुशहाली। आज़ादी के समय हर घर में रोशनी का वादा था, आज पूरे शहर में एक दीया भी नसीब नहीं—राजनीतिक वादाखिलाफी पर व्यंग्य!</td>
            </tr>
            <tr>
              <td><em>"यहाँ दरख्तों के साये में धूप लगती है,<br>चलो यहाँ से चलें और उम्र भर के लिए।"</em></td>
              <td><strong>दरख्त</strong> (पेड़) = न्याय-व्यवस्था व रक्षक संस्थाएँ; <strong>धूप</strong> = कष्ट व शोषण। जब रक्षक ही भक्षक बन जाएँ, तो विरक्ति जन्म लेती है।</td>
            </tr>
            <tr>
              <td><em>"न हो कमीज़ तो पाँवों से पेट ढँक लेंगे,<br>ये लोग कितने मुनासिब हैं इस सफ़र के लिए।"</em></td>
              <td>अत्यंत गरीबी में भी विरोध न कर पाने वाली भारतीय जनता की सहनशील व लाचार मानसिकता पर कटाक्ष!</td>
            </tr>
            <tr>
              <td><em>"हो गई है पीर पर्वत-सी पिघलनी चाहिए,<br>इस हिमालय से कोई गंगा निकलनी चाहिए।"</em></td>
              <td><strong>पर्वत-सी पीर:</strong> अन्याय का असह्य बोझ; <strong>गंगा:</strong> जन-कल्याणकारी क्रांति! केवल शोर-हंगामा नहीं, सूरत बदलनी चाहिए!</td>
            </tr>
            <tr>
              <td><em>"मेरे सीने में नहीं तो तेरे सीने में सही,<br>हो कहीं भी आग, लेकिन आग जलनी चाहिए।"</em></td>
              <td>व्यक्तिगत अहं से ऊपर उठकर क्रांति-चेतना की मशाल हर हाल में प्रज्वलित रखने का आह्वान!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. शिल्प-सौंदर्य एवं हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — "सिर्फ़ हंगामा खड़ा करना मेरा मकसद नहीं, मेरी कोशिश है कि ये सूरत बदलनी चाहिए" का भाव लिखें।</span>
          <p><strong>उत्तर:</strong> कवि सस्ती लोकप्रियता या शोर-शराबे वाले विरोध के पक्ष में नहीं हैं। उनका उद्देश्य व्यवस्था के ऊपरी दिखावे के बजाय मूलभूत सामाजिक व राजनीतिक संरचना में ठोस, सकारात्मक परिवर्तन लाना है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — "जिएँ तो अपने बग़ीचे में गुलमोहर के तले, मरें तो ग़ैर की गलियों में गुलमोहर के लिए" से क्या आशय है?</span>
          <p><strong>उत्तर:</strong> यहाँ <strong>'गुलमोहर'</strong> मानवीय स्वाभिमान, सौंदर्य और आज़ादी के आदर्श का प्रतीक है—सच्चा संघर्षशील व्यक्ति अपने घर में भी आदर्शों की छाया में जीता है और बाहर भी उन्हीं मूल्यों की रक्षा में प्राण न्योछावर करता है।</p>
        </div>
        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>शिल्प-सौंदर्य:</strong> उर्दू-हिंदी के सहज शब्दों का मेल, विरोधाभास अलंकार (<em>"साये में धूप"</em>), तथा आम आदमी की पीड़ा को मुखर करने वाली गज़ल-छंद की गेयता का उल्लेख अवश्य करें।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "गज़ल (साये में धूप) — शेर, प्रतीक एवं क्रांति कार्ड",
          description: "चिराग़ाँ, दरख्तों में धूप, पर्वत-गंगा, आग और गुलमोहर प्रतीकों का सारांश।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — गज़ल (दुष्यंत कुमार)</h2>
            <ul>
              <li><strong>विरोधाभास अलंकार:</strong> <em>"साये में धूप"</em>, <em>"दरख्तों के साये में धूप लगती है"</em>।</li>
              <li><strong>उपमा:</strong> <em>"पीर पर्वत-सी"</em>।</li>
              <li><strong>प्रतीक:</strong> चिराग़ (समृद्धि), दरख्त (संस्थाएँ), गंगा (क्रांति), गुलमोहर (स्वाभिमान)।</li>
            </ul>
          `,
        },
      ],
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
          text: "'न हो कमीज़ तो पाँवों से पेट ढँक लेंगे' पंक्ति के माध्यम से शायर किस प्रवृत्ति पर व्यंग्य करता है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "कपड़ों के नए फ़ैशन पर" },
            { id: "b", text: "अन्याय व अभाव को चुपचाप सह लेने वाली जनता की विवश उदासीनता पर" },
            { id: "c", text: "सर्दियों की ठंड पर" },
            { id: "d", text: "यात्रा करने के आराम पर" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "जनता अधिकार माँगने की बजाय अपनी ही आवश्यकताएँ सीमित कर लेती है, जिससे शासकों को मनमानी की छूट मिलती है।",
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
        "आरोह काव्य खंड पाठ 6 — कन्नड़ शैव कवयित्री अक्क महादेवी के दो वचन: इंद्रिय-निग्रह एवं अहंकार-त्याग की अनन्य शिव-भक्ति।",
      htmlContent: `
        <h2>1. कवयित्री परिचय एवं वीरशैव परंपरा</h2>
        <p><strong>कवयित्री:</strong> अक्क महादेवी (12वीं सदी, कर्नाटक के वीरशैव आंदोलन की प्रमुख संत कवयित्री; 'अक्क' = बड़ी बहन)। उनके आराध्य देव <strong>चन्नमल्लिकार्जुन</strong> (भगवान शिव) हैं। उन्होंने राजसी विवाह व वैभव त्यागकर दिगंबर संत परंपरा में आध्यात्मिक मुक्ति पाई। हिंदी अनुवाद: केदारनाथ सिंह।</p>

        <h2>2. दोनों वचनों का विस्तृत भावार्थ</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">वचन 1 ("हे भूख! मत मचल") — इंद्रिय-संयम</span>
          <ul>
            <li>कवयित्री मानवीय शरीर के आठ प्रमुख विकारों/इंद्रियों को संबोधित करती हैं: <strong>हे भूख!</strong> मत मचल, <strong>हे प्यास!</strong> मत तड़प, <strong>हे नींद!</strong> मत सता, <strong>हे क्रोध!</strong> उथल-पुथल मत मचा, <strong>हे मोह!</strong> अपने पाश ढीले कर, <strong>हे लोभ!</strong> मत ललचा, <strong>हे मद!</strong> मदहोश मत कर, और <strong>हे ईर्ष्या!</strong> मत जला!</li>
            <li><strong>हे चराचर (जड़-चेतन)!</strong> इस अमूल्य अवसर से मत चूक क्योंकि यह मानव शरीर <em>"मैं लेकर आई हूँ संदेश चन्नमल्लिकार्जुन का"</em>—ईश्वर-मिलन का दुर्लभ माध्यम है!</li>
          </ul>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">वचन 2 ("हे मेरे जूही के फूल जैसे ईश्वर") — अहंकार-शून्य समर्पण</span>
          <ul>
            <li>कोमलता व पवित्रता के लिए वे शिव को <strong>"जूही के फूल जैसे ईश्वर"</strong> कहकर संबोधित करती हैं (<strong>उपमा अलंकार</strong>)।</li>
            <li>वे प्रार्थना करती हैं कि ईश्वर मुझसे भीख मँगवाएँ और ऐसा करें कि मेरे पास कुछ न रहे—यहाँ तक कि यदि झोली फैलाऊँ तो किसी घर से भीख न मिले, और यदि कोई कुछ दे भी तो वह झोली से नीचे गिर जाए तथा मुझसे पहले उसे कोई कुत्ता झपट ले जाए!</li>
            <li><strong>गूढ़ भाव:</strong> इस कठिन याचना के पीछे कोई दरिद्रता-प्रेम नहीं, बल्कि <strong>'मैं' और 'मेरा' (अहंकार व संग्रह वृत्ति) को जड़ से नष्ट</strong> करने की चरम आध्यात्मिक कामना है!</li>
          </ul>
        </div>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — अक्क महादेवी ने स्वयं को ईश्वर का 'संदेश-वाहक' क्यों कहा है?</span>
          <p><strong>उत्तर:</strong> वे सांसारिक सुख-भोग के बजाय भगवान शिव के प्रेम, वैराग्य और आत्म-संयम का संदेश जन-जन तक पहुँचाने के लिए जीवन समर्पित कर चुकी हैं—इसलिए इंद्रियों को बाधा बनने से रोकती हैं।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — दूसरे वचन में वे भीख तक न मिलने की कामना क्यों करती हैं?</span>
          <p><strong>उत्तर:</strong> जब मनुष्य के पास धन, वैभव और यहाँ तक कि भोजन-संचय भी न रहेगा, तब उसका 'स्वामित्व और अहंकार' स्वतः गल जाएगा और वह पूरी तरह परमात्मा पर आश्रित होकर निश्छल भक्ति कर सकेगा।</p>
        </div>
        <h2>4. काव्य-सौंदर्य एवं परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">काव्य-सौंदर्य एवं सावधानी</span>
          <ul>
            <li><strong>अलंकार व शैली:</strong> मानवीकरण (भूख, प्यास, क्रोध को सजीव रूप में संबोधित करना), उपमा (<em>"जूही के फूल जैसे ईश्वर"</em>), और संबोधन शैली।</li>
            <li><strong>भक्ति-तत्व:</strong> अक्क महादेवी की यह आध्यात्मिक याचना मीरा की भाँति सांसारिक बंधनों के प्रति निर्भीक विरक्ति दिखाती है।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "हे भूख! मत मचल — आठ विकार एवं वचन सार कार्ड",
          description: "अक्क महादेवी, चन्नमल्लिकार्जुन, इंद्रिय संयम और जूही के फूल की उपमा।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — अक्क महादेवी के वचन</h2>
            <ul>
              <li><strong>आराध्य:</strong> चन्नमल्लिकार्जुन (भगवान शिव); हिंदी अनुवाद: केदारनाथ सिंह।</li>
              <li><strong>संयमित 8 विकार:</strong> भूख, प्यास, नींद, क्रोध, मोह, लोभ, मद, ईर्ष्या।</li>
              <li><strong>दूसरा वचन:</strong> अहंकार-विनाश और पूर्ण समर्पण (<em>"जूही के फूल जैसे ईश्वर"</em> — उपमा अलंकार)।</li>
            </ul>
          `,
        },
      ],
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
          text: "अक्क महादेवी ने अपने द्वितीय वचन में ईश्वर की तुलना किससे की है और उनसे क्या माँगा है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सूर्य से तुलना करके अपार धन माँगा है" },
            { id: "b", text: "'जूही के फूल' से तुलना करके अहंकार मिटाने हेतु अकिंचनता (भीख तक न मिलना) माँगी है" },
            { id: "c", text: "समुद्र से तुलना करके महल माँगा है" },
            { id: "d", text: "हिमालय से तुलना करके अमरता माँगी है" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "वे 'हे मेरे जूही के फूल जैसे ईश्वर' कहकर सांसारिक आसक्ति व अहंकार नष्ट करने के लिए पूर्ण त्याग की अवस्था माँगती हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        <h2>1. कवि परिचय एवं क्रांतिकारी स्वर</h2>
        <p><strong>कवि:</strong> अवतार सिंह 'पाश' (पंजाबी के प्रसिद्ध जनकवि; हिंदी अनुवाद: चमनलाल)। यह कविता हमारे सामने खतरों का एक नया पैमाना रखती है—कि बाहरी शारीरिक कष्ट, गरीबी, पुलिस की मार या गद्दारी भी उतने विनाशकारी नहीं होते जितना मनुष्य के भीतर की <strong>संवेदनहीनता, मुर्दा शांति और सपनों का मर जाना</strong>!</p>

        <h2>2. तुलनात्मक विश्लेषण: 'खतरनाक' बनाम 'सबसे खतरनाक'</h2>
        <table>
          <thead>
            <tr>
              <th>जो स्थितियाँ 'सबसे खतरनाक' नहीं हैं (क्योंकि इनमें संघर्ष संभव है)</th>
              <th>जो स्थितियाँ 'सबसे खतरनाक' हैं (क्योंकि आत्मा मर जाती है)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>मेहनत की लूट, पुलिस की मार, ग़द्दारी-लोभ की मुट्ठी</td>
              <td><strong>मुर्दा शांति से भर जाना</strong> और अन्याय के विरुद्ध कोई तड़प न उठना!</td>
            </tr>
            <tr>
              <td>बैठे-बिठाए पकड़े जाना या कपट के शोर में सही होते हुए भी दब जाना</td>
              <td>सब कुछ चुपचाप सहते हुए <strong>"सही होते हुए भी दब जाना" नहीं</strong>, बल्कि <em>घर से निकलना दफ्तर और दफ्तर से घर लौट आना</em>—यानी यंत्रवत, विरोध-शून्य दिनचर्या!</td>
            </tr>
            <tr>
              <td>जुगनू की लौ में पढ़ना या मुट्ठियाँ भींचकर वक्त निकाल लेना</td>
              <td><strong>"हमारे सपनों का मर जाना"</strong>—जब बेहतर समाज की कल्पना ही खत्म हो जाए!</td>
            </tr>
            <tr>
              <td>—</td>
              <td><strong>रुकी हुई घड़ी</strong> (समय के साथ न चलना), <strong>बेनज़र आँख</strong> (सब देख कर भी ठंडी जमी नज़र), और वह <strong>चाँद</strong> जो हत्याकांड के बाद भी आँखों में मिर्च की तरह न गड़े!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. प्रतीकात्मकता एवं हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — "मेहनत की लूट सबसे खतरनाक नहीं होती" से पाश का क्या आशय है?</span>
          <p><strong>उत्तर:</strong> कवि आर्थिक शोषण को छोटा नहीं मानते, परंतु उनका कहना है कि जब तक शोषित व्यक्ति में गुस्सा, प्रतिरोध और सुधार के सपने ज़िंदा हैं, तब तक वह लड़ाई जीत सकता है। खतरा तब चरम पर पहुँचता है जब अत्याचार को ही नियति मानकर आत्मा जड़ और खामोश हो जाए।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — 'सपनों के मर जाने' को कवि ने सबसे खतरनाक क्यों कहा है?</span>
          <p><strong>उत्तर:</strong> सपने ही मनुष्य को अन्याय से लड़ने और बेहतर भविष्य रचने की ऊर्जा देते हैं। सपनों के मरने का अर्थ है आशा, संवेदना, रचनात्मकता और जीवंतता की मृत्यु—जिसके बाद मनुष्य चलते-फिरते शव जैसा रह जाता है।</p>
        </div>

        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>प्रतीक स्पष्ट लिखें:</strong> 'जुगनू की लौ में पढ़ना' = अभावों में संघर्ष व आशा; 'रुक गई घड़ी' = जड़ता/विकासहीनता; 'मर्सिया पढ़ना' = कायरों जैसा शोक मनाते रहना।</li>
            <li><strong>मर्सिया का अर्थ:</strong> किसी मृत व्यक्ति पर गाया जाने वाला शोकगीत—कवि उस बेजान संवेदना का विरोध करते हैं जो अन्याय पर केवल रोती है, लड़ती नहीं!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "सबसे खतरनाक — प्रतीक एवं विरोध-चेतना कार्ड",
          description: "मुर्दा शांति, सपनों की मृत्यु, जुगनू की लौ, रुकी घड़ी और चाँद प्रतीकों का सार।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — सबसे खतरनाक (पाश)</h2>
            <ul>
              <li><strong>सबसे खतरनाक क्या?:</strong> मुर्दा शांति, संवेदनहीनता, सपनों का मर जाना, जड़ समय-घड़ी।</li>
              <li><strong>बुरा किंतु सजीव:</strong> जुगनू की लौ में पढ़ना, मेहनत की लूट (जब तक प्रतिरोध जिंदा है)।</li>
              <li><strong>प्रमुख संदेश:</strong> अन्याय के प्रति क्रोध, आशा और सपने जीवित रखना ही सच्चा जीवन है।</li>
            </ul>
          `,
        },
      ],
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
          text: "कविता में 'वह घड़ी जो आपकी कलाई पर चलती हुई भी निगाह में रुक जाती है' किसका प्रतीक है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "खराब घड़ी की मरम्मत का" },
            { id: "b", text: "समय व परिवर्तन के साथ न चलने वाली जड़ता और ठहराव का" },
            { id: "c", text: "रात के बारह बजने का" },
            { id: "d", text: "समय पर स्कूल पहुँचने का" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "चलती हुई घड़ी का निगाह में रुक जाना प्रगतिहीन, संवेदनशून्य और गतिहीन मानसिकता का प्रतीक है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        <h2>1. कवयित्री परिचय एवं पारिस्थितिक-सांस्कृतिक चिंता</h2>
        <p><strong>कवयित्री:</strong> निर्मला पुतुल (संथाल समाज; हिंदी रूपांतरण: अशोक सिंह)। यह कविता आधुनिकता और अंधाधुंध शहरीकरण की आँधी में मिटती जा रही आदिवासी अस्मिता, पर्यावरण और सरल मानवीय गुणों को बचाने का एक मार्मिक सामूहिक आह्वान है।</p>

        <h2>2. किसे बचाना है और किससे बचाना है?</h2>
        <table>
          <thead>
            <tr>
              <th>बचाने योग्य सांस्कृतिक/प्राकृतिक धरोहर</th>
              <th>खतरा (शहरी आबोहवा का दुष्प्रभाव)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>अपनी बस्तियों की सादगी व चेहरों की संथाली ताज़गी</td>
              <td>शहर की नंगी होती आबोहवा (स्वार्थ, दिखावा व अनैतिकता)</td>
            </tr>
            <tr>
              <td>माटी का सोंधापन, जंगल की ताज़ी हवा, नदियों की निर्मलता, पहाड़ों का मौन</td>
              <td>प्रदूषण, वनों की कटाई एवं कंक्रीट का अतिक्रमण</td>
            </tr>
            <tr>
              <td>गीतों की धुन, मिट्टी का सोंधापन, फसलें, नाचने के लिए खुला आँगन, हँसने के लिए थोड़ी खिलखिलाहट, रोने के लिए मुट्ठी भर एकांत</td>
              <td>यांत्रिक तनाव, भागदौड़, नशाखोरी और निजता का लोप</td>
            </tr>
            <tr>
              <td>बच्चों के लिए मैदान, पशुओं के लिए हरी घास, बूढ़ों के लिए पहाड़ों की शांति</td>
              <td>संवेदनहीन आधुनिक विकास जिसमें केवल मुनाफ़ा है</td>
            </tr>
            <tr>
              <td><strong>संथाली हथियार व वाद्य:</strong> धनुष की डोरी, तीर का नुकीलापन, कुल्हाड़ी की धार, तथा ढोल की थाप</td>
              <td>सांस्कृतिक जड़ों से कटकर आत्मरक्षा व स्वाभिमान खो देना</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कविता का केंद्रीय आह्वान</span>
          <p>कविता केवल आदिवासी समाज की नहीं, बल्कि संपूर्ण मानवता की चिंता करती है: <em>"इस अविश्वास भरे दौर में थोड़ा-सा विश्वास, थोड़ी-सी उम्मीद, थोड़े-से सपने—आओ, मिलकर बचाएँ!"</em></p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — कवयित्री अपनी बस्तियों को 'शहर की आबोहवा' से क्यों बचाना चाहती हैं?</span>
          <p><strong>उत्तर:</strong> शहरी संस्कृति में भौतिकवाद, स्वार्थ, कृत्रिमता, शराबखोरी और पर्यावरण प्रदूषण हावी हैं। कवयित्री चाहती हैं कि संथाल परगना के सीधे-सादे लोग इस बनावटी व दूषित प्रभाव में आकर अपनी प्राकृतिक भोली जीवनशैली, आपसी भाईचारा और मातृभाषा न खो बैठें।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — "बचाने को बहुत कुछ बचा है अब भी हमारे पास"—इस कथन का आशावादी महत्व लिखें।</span>
          <p><strong>उत्तर:</strong> कवयित्री निराश नहीं हैं। उनका मानना है कि यदि हम अभी भी जागरूक हो जाएँ और सामूहिक प्रयास करें, तो प्रकृति, लोकसंस्कृति, आपसी विश्वास और संवेदनशीलता को पूरी तरह नष्ट होने से बचाया जा सकता है।</p>
        </div>
        <h2>4. काव्य-सौंदर्य एवं परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>भाषा व स्वर:</strong> संथाली परिवेश के सजीव बिंब (माटी का सोंधापन, ढोल की थाप, खुला आँगन) तथा अविश्वास भरे दौर में मानवीय विश्वास जगाने वाला सामूहिक स्वर।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "आओ, मिलकर बचाएँ — सांस्कृतिक संरक्षण कार्ड",
          description: "संथाल समाज, शहरी आबोहवा का विरोध, और विश्वास-उम्मीद-सपने बचाने का संदेश।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — आओ, मिलकर बचाएँ (निर्मला पुतुल)</h2>
            <ul>
              <li><strong>संरक्षण के विषय:</strong> माटी, जंगल, नदियाँ, खुला आँगन, संथाली भाषा, तीर-धनुष, ढोल, खिलखिलाहट।</li>
              <li><strong>अंतिम आह्वान:</strong> थोड़ा विश्वास, थोड़ी उम्मीद, थोड़े सपने बचाना।</li>
              <li><strong>शैली:</strong> मुक्तछंद, आह्वानपरक और संवेदनशील बिंबात्मक भाषा।</li>
            </ul>
          `,
        },
      ],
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
          text: "कविता के अनुसार, आदिवासी समाज में 'नाचने के लिए खुला आँगन' और 'तीर-धनुष व कुल्हाड़ी' किसके प्रतीक हैं?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "हथियार बेचकर अमीर बनने के" },
            { id: "b", text: "उनकी जीवंत सांस्कृतिक परंपरा, उल्लास और श्रम-स्वाभिमान के" },
            { id: "c", text: "शहर की ऊँची इमारतों के" },
            { id: "d", text: "केवल शिकार खेलने की आदत के" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "खुला आँगन सामूहिक उत्सवशीलता और तीर-धनुष/कुल्हाड़ी उनकी पारंपरिक आजीविका, आत्मरक्षा व पहचान के प्रतीक हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "वितान भाग-1 पाठ 1 — सुप्रसिद्ध शास्त्रीय गायक कुमार गंधर्व का निबंध, जिसमें लता जी के 'गानपन' और चित्रपट संगीत के योगदान का विवेचन है।",
      htmlContent: `
        <h2>1. लेखक परिचय एवं निबंध की पृष्ठभूमि</h2>
        <p><strong>लेखक:</strong> सुप्रसिद्ध शास्त्रीय गायक कुमार गंधर्व। वर्षों पहले बीमार अवस्था में रेडियो पर एक अद्वितीय स्वर सुनकर लेखक मंत्रमुग्ध हो गए—अंत में उद्घोषणा हुई कि वह स्वर प्रसिद्ध गायिका दीनानाथ मंगेशकर की सुपुत्री <strong>लता मंगेशकर</strong> का था। इस अनुभव ने उन्हें शास्त्रीय और चित्रपट (फिल्मी) संगीत के संबंधों पर गहरा चिंतन करने को प्रेरित किया।</p>

        <h2>2. 'गानपन' तथा शास्त्रीय बनाम चित्रपट संगीत</h2>
        <table>
          <thead>
            <tr>
              <th>तुलना बिंदु</th>
              <th>शास्त्रीय संगीत</th>
              <th>चित्रपट (फिल्मी) संगीत</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>स्थायी भाव व प्रकृति</td>
              <td>गंभीरता, राग-ताल की कठोर शास्त्रीयता; लंबा समय (3–4 घंटे की महफ़िल)</td>
              <td><strong>जलद लय</strong> (चपलता), रंजकता व सुगमता; 3–4 मिनट में संपूर्ण प्रभाव!</td>
            </tr>
            <tr>
              <td>श्रोता वर्ग</td>
              <td>प्रशिक्षित व सीमित रसिक वर्ग</td>
              <td>करोड़ों सामान्य जन—बच्चों से वृद्धों तक संगीत संस्कार जगाया!</td>
            </tr>
            <tr>
              <td>लता का योगदान</td>
              <td colspan="2">नूरजहाँ के बाद लता ने <strong>'गानपन'</strong> (स्वर की कोमल निर्मलता, मस्ती व मिठास), <strong>नादमय उच्चार</strong> (दो शब्दों के बीच का अंतर स्वरों के आलाप से सहज भरना), और त्रुटिहीन स्वर-शुद्धता से चित्रपट संगीत को शास्त्रीय स्तर की प्रतिष्ठा दिलाई!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">गानपन (Gaanpan) क्या है?</span>
          <p>जैसे मनुष्य में 'मनुष्यता' होती है, वैसे ही संगीत में <strong>'गानपन'</strong> होता है—अर्थात् गायन का वह सहज माधुर्य, लोच और आकर्षण जो श्रोता को सीधे भावविभोर कर दे। केवल कठिन तानें या ऊँचा-नीचा गला लगाने से गानपन नहीं आता।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — लेखक ने लता के गायन की किन सीमाओं (कमियों) की ओर भी संकेत किया है?</span>
          <p><strong>उत्तर:</strong> निष्पक्ष समीक्षक की भाँति कुमार गंधर्व मानते हैं कि लता ने <strong>करुण रस</strong> के गीतों के साथ उतना न्याय नहीं किया जितना <strong>मुग्ध शृंगार</strong> (चपल, कोमल प्रेम गीतों) के साथ किया; साथ ही कई बार संगीत निर्देशकों ने उनसे अनावश्यक रूप से अत्यंत ऊँचे स्वर (तार सप्तक में चीख़ने जैसा) गवाया है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — शास्त्रीय संगीत की महफ़िल में लता के बराबर लोकप्रियता क्यों नहीं?</span>
          <p><strong>उत्तर:</strong> लेखक स्पष्ट कहते हैं कि शास्त्रीय और चित्रपट संगीत की कसौटी अलग है—शास्त्रीय संगीत में तीन-साढ़े तीन घंटे की गंभीर साधना लगती है, जबकि चित्रपट के 3 मिनट में रंजकता व सुरों का सघन चमत्कार चाहिए। इसलिए दोनों की तुलना के बजाय, लता द्वारा आम लोगों के कान सँवारने के सांस्कृतिक योगदान को सराहना चाहिए।</p>
        </div>
        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>मुख्य पारिभाषिक शब्द:</strong> उत्तरों में <strong>गानपन</strong>, <strong>नादमय उच्चार</strong>, <strong>जलद लय</strong>, तथा <strong>मुग्ध शृंगार</strong> शब्दों का सटीक प्रयोग अवश्य करें।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "लता मंगेशकर — 'गानपन' एवं चित्रपट संगीत कार्ड",
          description: "कुमार गंधर्व की समीक्षा, गानपन, नादमय उच्चार, और शास्त्रीय बनाम फिल्मी संगीत।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — बेजोड़ लता मंगेशकर (कुमार गंधर्व)</h2>
            <ul>
              <li><strong>मुख्य गुण:</strong> गानपन (मिठास व मस्ती), स्वर की निर्मलता, नादमय उच्चार।</li>
              <li><strong>विशेष रस:</strong> मुग्ध शृंगार (सर्वश्रेष्ठ); करुण रस (अपेक्षाकृत कम प्रभावी)।</li>
              <li><strong>चित्रपट योगदान:</strong> सामान्य जन के कान सँवारे; 'जलद लय' और लोकगीत-शास्त्रीय रागों का सुंदर समन्वय।</li>
            </ul>
          `,
        },
      ],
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
          text: "लता के गायन में 'नादमय उच्चार' का क्या अर्थ है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "बहुत तेज़ आवाज़ में गाना" },
            { id: "b", text: "गीत के दो शब्दों के बीच के अंतर को स्वरों के आलाप से सुमधुर ढंग से भर देना" },
            { id: "c", text: "बिना शब्दों के केवल वाद्ययंत्र बजाना" },
            { id: "d", text: "केवल विदेशी भाषाओं में गाना" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "दो शब्दों के मध्य का खालीपन स्वरों के सहज आलाप से जुड़कर एक अनूठा नाद सौंदर्य रचता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "वितान भाग-1 पाठ 2 — अनुपम मिश्र का पर्यावरणीय पाठ, जो राजस्थान की मरुभूमि में 'कुई' निर्माण द्वारा रेजाणी पानी सहेजने की अद्भुत देशज तकनीक समझाता है।",
      htmlContent: `
        <h2>1. लेखक परिचय एवं मरुभूमि का जल-दर्शन</h2>
        <p><strong>लेखक:</strong> अनुपम मिश्र (प्रसिद्ध गांधीवादी पर्यावरणविद्; 'आज भी खरे हैं तालाब' के रचयिता)। पश्चिमी राजस्थान (जैसलमेर, बाड़मेर, बीकानेर, चुरू) की तपती रेत में जहाँ नदियाँ नहीं हैं और भूजल खारा है, वहाँ के समाज ने वर्षा की एक-एक बूँद को सहेजने की अद्वितीय <strong>कुई (कुँई)</strong> तकनीक विकसित की है।</p>

        <h2>2. जल के तीन रूप एवं खड़िया पट्टी की भूमिका</h2>
        <table>
          <thead>
            <tr>
              <th>जल का रूप</th>
              <th>स्रोत एवं विशेषता</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>पालर पानी</strong></td>
              <td>सीधे बरसात से मिलने वाला जल, जिसे तालाबों, नाड़ी और टांकों में संचित किया जाता है</td>
            </tr>
            <tr>
              <td><strong>पाताल पानी</strong></td>
              <td>गहरा भूजल जो बड़े कुओं (150–200 हाथ) से निकलता है—मरुस्थल में यह प्रायः <strong>खारा</strong> होता है</td>
            </tr>
            <tr>
              <td><strong>रेजाणी पानी</strong></td>
              <td>धरातल से नीचे रेत में समाया वर्षा-जल, जिसे नीचे बिछी <strong>खड़िया पत्थर की पट्टी (जिप्सम/खड़िया)</strong> पाताल के खारे पानी में मिलने से रोकती है! यही मीठा जल बूँद-बूँद कर 'कुई' में जमा होता है! ('रेजा' = वर्षा को धरातल में नापने की इकाई)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. कुई निर्माण की वैज्ञानिक प्रक्रिया (चेलवांजी / चेजारो)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कुई और कुएँ में अंतर तथा निर्माण-विधि</span>
          <ul>
            <li><strong>संकरा व्यास (4–5 हाथ):</strong> कुआँ बहुत चौड़ा होता है, जबकि <strong>कुई का मुँह अत्यंत संकरा</strong> रखा जाता है ताकि जल वाष्पीकरण (उड़ने) से बचे, गहराई कम रहे और थोड़ी सी नमी भी बाल्टी भरने लायक ऊँचाई ले सके!</li>
            <li><strong>चेलवांजी (चेजारो):</strong> दक्ष कारीगर सिर पर काँसे/तांबे/पीतल का बर्तन (ओट/टोपी) पहनकर अंदर बसौली से खुदाई करते हैं; ऊपर से रेत फिसलने का खतरा न रहे, इसलिए <strong>खींप (या चने की) घास की रस्सी (बटकर)</strong> या लकड़ी के लट्ठों (अरणी, बण, बावल, कुंबट) से गोलाकार चिनाई (चिनाई का 'चेजा') की जाती है!</li>
            <li><strong>सामाजिक अनुशासन:</strong> कुई की सुरक्षा के लिए मुँह पर लकड़ी का ढक्कन (ढकनी) और ताला लगाया जाता है; काम पूरा होने पर चेलवांजी को विशेष भोज व तीज-त्योहारों पर नेग देकर सम्मानित किया जाता था।</li>
          </ul>
        </div>

        <h2>4. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — खड़िया पट्टी की खोज कैसे की जाती है और कुई में इसकी क्या भूमिका है?</span>
          <p><strong>उत्तर:</strong> जहाँ बारिश का पानी एकदम नीचे न जाकर रेत में रुकता है या कुएँ खोदते समय खड़िया पत्थर (चॉक जैसा सफेद पत्थर) मिलता है, वहाँ खड़िया पट्टी मानी जाती है। यह पट्टी वर्षा के मीठे जल को नीचे के खारे पाताल-जल से अलग रखकर कुई में बूँद-बूँद जमा होने देती है।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — कुई की चिनाई में ईंट-सीमेंट के बजाय खींप की रस्सी या लकड़ी क्यों काम आती है?</span>
          <p><strong>उत्तर:</strong> रेत में सीमेंट-चूने की पक्की चिनाई टिक नहीं पाती और वह पानी को रिसने भी नहीं देगी; जबकि खींप की रस्सी की कुंडली रेतीली दीवारों को थामे रखती है तथा छिद्रों से नमी को कुई के भीतर रिसकर आने देती है!</p>
        </div>
      `,
      extraNotes: [
        {
          title: "राजस्थान की रजत बूँदें — जल-त्रय एवं कुई तकनीक कार्ड",
          description: "पालर-पाताल-रेजाणी पानी, खड़िया पट्टी, चेलवांजी, और खींप की रस्सी का सार।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — राजस्थान की रजत बूँदें</h2>
            <ul>
              <li><strong>तीन जल रूप:</strong> पालर (वर्षा), पाताल (भूजल/खारा), रेजाणी (खड़िया पट्टी के ऊपर संचित मीठा जल)।</li>
              <li><strong>कारीगर:</strong> चेलवांजी / चेजारो (बसौली व काँसे का टोप)।</li>
              <li><strong>चिनाई:</strong> खींप घास की रस्सी या अरणी/कुंबट की लकड़ी; मुँह संकरा (वाष्पीकरण रोकने हेतु)।</li>
            </ul>
          `,
        },
      ],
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
          text: "कुई निर्माण और जल संरक्षण से जुड़े कौन-से तथ्य सही हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "कुई का व्यास कुएँ की तुलना में बहुत संकरा (4–5 हाथ) रखा जाता है" },
            { id: "b", text: "संकरा मुँह होने से वाष्पीकरण द्वारा पानी उड़ने से बचता है" },
            { id: "c", text: "कुई से केवल दो-तीन घड़े मीठा जल प्रतिदिन धीरे-धीरे रिसकर जमा होता है" },
            { id: "d", text: "चेलवांजी को काम पूरा होने पर समाज से बहिष्कृत कर दिया जाता था" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "पहले के समय में चेलवांजी को कार्य पूर्ण होने पर विशेष भोज, भेंट और तीज-त्योहारों पर सम्मान दिया जाता था (d गलत)।",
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
        <h2>1. लेखिका परिचय एवं शीर्षक का अर्थ</h2>
        <p><strong>लेखिका:</strong> बेबी हालदार (मूल बांग्ला में लिखित आत्मकथा; हिंदी अनुवाद: प्रबोध कुमार)। बांग्ला भाषा में <strong>'आलो-आँधारि'</strong> का अर्थ है <strong>'अँधेरे का उजाला'</strong>। यह रचना एक गरीब, कम पढ़ी-लिखी और पति द्वारा प्रताड़ित घरेलू कामकाजी महिला के आत्मसम्मान, बच्चों के प्रति संघर्ष और एक प्रसिद्ध लेखिका बन जाने की सच्ची जीवन-यात्रा है।</p>

        <h2>2. जीवन-संघर्ष एवं तातुश का संबल</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">कठिन परिस्थितियों से साहित्य-सृजन तक</span>
          <ul>
            <li><strong>बचपन एवं विषम विवाह:</strong> माँ के घर छोड़कर चले जाने और पिता की उपेक्षा के बाद सातवीं कक्षा में ही बेबी का विवाह दुगुनी उम्र के कठोर व्यक्ति से कर दिया गया। मारपीट व अपमान से तंग आकर वे अपने तीनों बच्चों को लेकर अलग रहने लगीं और दिल्ली-गुड़गाँव में घरेलू काम करने लगीं।</li>
            <li><strong>तातुश (प्रबोध कुमार) से भेंट:</strong> पिछले मकान मालिक व साहब के व्यवहार के विपरीत, नए मालिक <strong>तातुश</strong> (जो स्वयं साहित्यिक रुचि वाले सेवानिवृत्त अधिकारी थे) ने बेबी को नौकरानी नहीं बल्कि <strong>अपनी बेटी</strong> जैसा स्नेह व सम्मान दिया।</li>
            <li><strong>लेखन का अंकुरण:</strong> अलमारी की धूल झाड़ते समय बेबी को किताबें उलटते देख तातुश ने उन्हें तसलीमा नसरीन की <em>'आमार मेयेबेला'</em>, आशापूर्णा देवी व महाश्वेता देवी की पुस्तकें पढ़ने को दीं—फिर एक दिन <strong>डायरी और कलम</strong> थमाकर कहा: <em>"जो मन में आए, अपनी ज़िंदगी के बारे में लिखो!"</em></li>
            <li><strong>सामाजिक विरोध व सफलता:</strong> आस-पड़ोस के लोग और सहकर्मी ईर्ष्यावश ताने मारते, पर बेबी दिन भर काम व बच्चों की देखभाल के बाद रात के सन्नाटे में लिखती रहीं। तातुश ने उनके पन्नों को दिल्ली के साहित्यिक मित्रों (<strong>शर्मिला दी, जेठू</strong> आदि) को पढ़ाया—और देखते-ही-देखते बेबी की आत्मकथा विश्व की कई भाषाओं में अनूदित होकर चर्चित हो गई!</li>
          </ul>
        </div>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — बेबी हालदार के जीवन में 'तातुश' के घर को 'अँधेरे में उजाला' क्यों कहा जा सकता है?</span>
          <p><strong>उत्तर:</strong> तातुश के घर पहुँचने से पहले बेबी का जीवन गरीबी, अशिक्षा, असुरक्षा और अपमान के गहन अँधेरे में डूबा था। तातुश ने न केवल उन्हें और उनके बच्चों को सुरक्षित आश्रय व शिक्षा दी, बल्कि उनके भीतर छिपी लेखन-प्रतिभा को जगाकर उन्हें आत्मनिर्भर एवं सम्मानित लेखिका बना दिया।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — बेबी के बड़े बेटे को काम से छुड़ाकर तातुश ने क्या किया?</span>
          <p><strong>उत्तर:</strong> गरीबी के कारण बेबी का बड़ा बेटा दूसरों के घर व दुकान पर काम करने को मजबूर था। तातुश ने यह जानकर उसे काम से हटवाया और पास के अच्छे स्कूल में उसका दाखिला कराकर पढ़ाई का सारा खर्च उठाया।</p>
        </div>

        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>महत्वपूर्ण नाम:</strong> तातुश (प्रबोध कुमार, अनुवादक), शर्मिला दी, जेठू, भोला दा (तातुश के बड़े बेटे का दोस्त/परिचित जो बेबी के बेटे को लाने-ले जाने व कामों में मदद करता था)।</li>
            <li><strong>संदेश:</strong> शिक्षा और अवसर मिलने पर समाज के सबसे वंचित व्यक्ति भी इतिहास रच सकते हैं!</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "आलो-आँधारि — जीवन-संघर्ष एवं तातुश कार्ड",
          description: "शीर्षक अर्थ, बेबी हालदार का संघर्ष, तातुश की प्रेरणा, और साहित्यिक उदय।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — आलो-आँधारि (बेबी हालदार)</h2>
            <ul>
              <li><strong>शीर्षक अर्थ:</strong> 'अँधेरे का उजाला' (मूल बांग्ला; अनुवाद: प्रबोध कुमार / तातुश)।</li>
              <li><strong>प्रेरणा:</strong> तातुश ने किताबें (तसलीमा नसरीन, आशापूर्णा देवी) व डायरी-कलम देकर लेखिका बनाया।</li>
              <li><strong>संदेश:</strong> स्त्री-सशक्तिकरण, शिक्षा, आत्मसम्मान और मानवीय संवेदना की विजय।</li>
            </ul>
          `,
        },
      ],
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
          text: "बेबी हालदार की आत्मकथा 'आलो-आँधारि' से कौन-से जीवन-मूल्य उभरते हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "विषम परिस्थितियों में भी स्वाभिमान और श्रम से आत्मनिर्भर बनना" },
            { id: "b", text: "पठन-पाठन और लेखन के माध्यम से मानसिक मुक्ति पाना" },
            { id: "c", text: "संवेदनशील मानवीय सहयोग (तातुश जैसा) से किसी का जीवन बदल सकता है" },
            { id: "d", text: "गरीब व्यक्तियों को कभी लिखना-पढ़ना नहीं सीखना चाहिए" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "यह आत्मकथा शिक्षा, संघर्ष और संवेदनशील सहयोग से किसी भी वंचित जीवन के रूपांतरण का जीवंत उदाहरण है (d गलत)।",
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
    {
      title: "हिन्दी व्याकरण, अपठित बोध एवं अभिव्यक्ति और माध्यम",
      description:
        "CBSE कक्षा 11 हिन्दी — जनसंचार माध्यम, पत्रकारिता के विविध आयाम, डायरी-कथा-पटकथा लेखन, औपचारिक पत्र, स्ववृत्त (Bio-data), कार्यसूची-कार्यवृत्त तथा शब्दकोश परिचय।",
      htmlContent: `
        <h2>1. जनसंचार माध्यम एवं पत्रकारिता के विविध आयाम ('अभिव्यक्ति और माध्यम')</h2>
        <p><strong>संचार</strong> (चर् धातु से व्युत्पन्न = चलना/फैलना) दो या अधिक व्यक्तियों के बीच सूचनाओं, विचारों और भावनाओं का आदान-प्रदान है। जब हम किसी तकनीकी माध्यम (समाचार-पत्र, रेडियो, टीवी, इंटरनेट) द्वारा विशाल जनसमूह से संवाद करते हैं, तो उसे <strong>जनसंचार (Mass Communication)</strong> कहते हैं।</p>
        <table>
          <thead>
            <tr>
              <th>माध्यम</th>
              <th>प्रमुख विशेषताएँ एवं सीमाएँ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>प्रिंट माध्यम (समाचार-पत्र / पत्रिका)</td>
              <td>स्थायित्व, चिंतन-मनन की सुविधा; सीमा—साक्षर होना अनिवार्य, तुरंत ब्रेकिंग न्यूज़ की कमी</td>
            </tr>
            <tr>
              <td>रेडियो (श्रव्य माध्यम)</td>
              <td>निरक्षर के लिए भी सुलभ, सस्ता, उल्टा पिरामिड शैली में स्पष्ट शब्द; सीमा—दृश्य का अभाव</td>
            </tr>
            <tr>
              <td>टेलीविजन (दृश्य-श्रव्य माध्यम)</td>
              <td>जीवंत दृश्य+ध्वनि प्रभाव, बाइट (कथन) व एंकर; सीमा—तुरंत लिखने-पढ़ने की छूट कम</td>
            </tr>
            <tr>
              <td>इंटरनेट / न्यू मीडिया</td>
              <td>प्रिंट + रेडियो + टीवी तीनों का संगम, 24&times;7 अंतःक्रियात्मक (Interactive) एवं हाइपरलिंक सुविधा</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">पत्रकारिता के आधारभूत सिद्धांत एवं 'छह ककार' (6 W's)</span>
          <ul>
            <li><strong>चार स्तंभ:</strong> <em>सत्यता (तथ्यपरकता), वस्तुपरकता, निष्पक्षता, और संतुलन</em>।</li>
            <li><strong>समाचार की 'उल्टा पिरामिड शैली' (Inverted Pyramid):</strong> सबसे महत्वपूर्ण तथ्य (क्लाइमैक्स) सबसे ऊपर <strong>इंट्रो/मुखड़े</strong> में, फिर <strong>बॉडी</strong> (विवरण), और अंत में <strong>समापन</strong>।</li>
            <li><strong>छह ककार:</strong> प्रारंभिक मुखड़े में चार ककार (<em>क्या, कौन, कहाँ, कब</em>) तथा बॉडी में शेष दो व्याख्यात्मक ककार (<em>क्यों, कैसे</em>) आते हैं!</li>
          </ul>
        </div>

        <h2>2. व्यावहारिक लेखन: डायरी, पटकथा, औपचारिक पत्र, स्ववृत्त, कार्यसूची व कार्यवृत्त</h2>
        <table>
          <thead>
            <tr>
              <th>लेखन विधा</th>
              <th>अनिवार्य प्रारूप एवं नियम</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>डायरी लेखन</strong></td>
              <td>तिथि, वार, समय, स्थान; नितांत निजी अनुभूतियों व घटनाओं की बेबाक, ईमानदार और सरल अभिव्यक्ति</td>
            </tr>
            <tr>
              <td><strong>कथा-पटकथा</strong></td>
              <td>दृश्य-संख्या + स्थान + समय (जैसे <em>दृश्य-1 : स्कूल का बरामदा : सुबह</em>) + पात्रों के संवाद एवं कैमरा/भाव संकेत</td>
            </tr>
            <tr>
              <td><strong>औपचारिक पत्र</strong></td>
              <td>प्रेषक का पता &rarr; दिनांक &rarr; प्राप्तकर्ता का पद व पता &rarr; <strong>विषय (स्पष्ट 1 पंक्ति)</strong> &rarr; संबोधन (महोदय) &rarr; मुख्य विषय (2–3 अनुच्छेद) &rarr; भवदीय/प्रार्थी</td>
            </tr>
            <tr>
              <td><strong>स्ववृत्त (Resume/Bio-data)</strong></td>
              <td>आवेदन पत्र के साथ संलग्न: व्यक्तिगत विवरण (नाम, पता, ईमेल) + शैक्षणिक योग्यता (तालिका) + कार्य-अनुभव + अभिरुचियाँ + 2 संदर्भ</td>
            </tr>
            <tr>
              <td><strong>कार्यसूची (Agenda) व कार्यवृत्त (Minutes)</strong></td>
              <td>बैठक से <em>पूर्व</em> निर्धारित मुद्दों की क्रमबद्ध सूची = <strong>कार्यसूची</strong>; बैठक के <em>बाद</em> लिए गए निर्णयों व उपस्थिति का लिखित ब्यौरा = <strong>कार्यवृत्त</strong>!</td>
            </tr>
          </tbody>
        </table>

        <h2>3. शब्दकोश परिचय एवं हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — हिंदी शब्दकोश में शब्दों का क्रम कैसे निर्धारित होता है?</span>
          <p><strong>उत्तर:</strong> हिंदी शब्दकोश में वर्णमाला का क्रम सामान्य से भिन्न होता है: सबसे पहले <strong>अनुस्वार (अं)</strong> और <strong>चंद्रबिंदु (अँ)</strong> वाले शब्द आते हैं, फिर स्वर (अ से औ) और उसके बाद व्यंजन (क से ह)। ध्यान दें कि संयुक्ताक्षर अपने प्रथम वर्ण के अंत में आते हैं—जैसे <strong>क्ष (क्+ष)</strong> 'क' के बाद, <strong>त्र (त्+र)</strong> 'त' के बाद, <strong>ज्ञ (ज्+ञ)</strong> 'ज' के बाद, और <strong>श्र (श्+र)</strong> 'श' के बाद खोजे जाते हैं!</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — औपचारिक पत्र का संक्षिप्त आदर्श प्रारूप (संपादक के नाम पत्र)</span>
          <p><strong>सेवा में, संपादक महोदय, दैनिक जागरण, नई दिल्ली।</strong><br>
          <strong>विषय:</strong> मुहल्ले में बढ़ते जल-जमाव और डेंगू के खतरे की ओर ध्यान आकृष्ट करने हेतु।<br>
          <em>महोदय, आपके प्रतिष्ठित समाचार-पत्र के 'जनवाणी' स्तंभ के माध्यम से मैं नगर निगम का ध्यान... (समस्या व सुझाव 2 अनुच्छेदों में)... धन्यवाद! भवदीय, क.ख.ग.।</em></p>
        </div>

        <h2>4. परीक्षा-उपयोगी सावधानियाँ</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा टिप</span>
          <ul>
            <li><strong>स्ववृत्त में गलती न करें:</strong> आवेदन-पत्र व स्ववृत्त हमेशा साफ़, संक्षिप्त और तथ्यपरक हों; स्ववृत्त में जन्मतिथि व शैक्षणिक तालिका अवरोही या आरोही क्रम में क्रमबद्ध लिखें।</li>
            <li><strong>फ़ीचर बनाम समाचार:</strong> समाचार तथ्यात्मक व उल्टा पिरामिड में होता है, जबकि फ़ीचर सुव्यवस्थित, सृजनात्मक व आत्मनिष्ठ लेख होता है।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "अभिव्यक्ति और माध्यम एवं व्याकरण — 6 ककार व शब्दकोश कार्ड",
          description: "उल्टा पिरामिड, 6 ककार, कार्यसूची/कार्यवृत्त, तथा संयुक्ताक्षर शब्दकोश क्रम।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — अभिव्यक्ति और माध्यम</h2>
            <ul>
              <li><strong>उल्टा पिरामिड:</strong> मुखड़ा (इंट्रो) &rarr; बॉडी &rarr; समापन।</li>
              <li><strong>6 ककार:</strong> क्या, कौन, कहाँ, कब (तथ्यात्मक) + क्यों, कैसे (व्याख्यात्मक)।</li>
              <li><strong>शब्दकोश संयुक्ताक्षर:</strong> क्ष = क्+ष; त्र = त्+र; ज्ञ = ज्+ञ; श्र = श्+र।</li>
              <li><strong>बैठक दस्तावेज़:</strong> बैठक पूर्व = कार्यसूची (Agenda); बैठक पश्चात् = कार्यवृत्त (Minutes)।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "समाचार लेखन की सबसे प्रचलित 'उल्टा पिरामिड शैली' में सबसे महत्वपूर्ण सूचना कहाँ रखी जाती है?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "सबसे अंत में समापन के अंदर" },
            { id: "b", text: "सबसे ऊपर प्रारंभ (इंट्रो / मुखड़े) में" },
            { id: "c", text: "मध्य के तीसरे अनुच्छेद में" },
            { id: "d", text: "केवल शीर्षक के नीचे चित्र में" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "उल्टा पिरामिड शैली में सर्वाधिक महत्वपूर्ण तथ्य सबसे पहले इंट्रो (मुखड़े) में दिए जाते हैं, फिर घटते महत्व के क्रम में बॉडी व समापन आता है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "हिंदी शब्दकोश में 'क्षमा' शब्द किस वर्ण के क्रम के अंतर्गत खोजा जाएगा?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "'ह' वर्ण के बिल्कुल अंत में" },
            { id: "b", text: "'क' वर्ण की श्रृंखला के बाद (क् + ष)" },
            { id: "c", text: "'ष' वर्ण के प्रारंभ में" },
            { id: "d", text: "'ख' वर्ण के पहले" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "चूँकि 'क्ष' संयुक्ताक्षर क् + ष के योग से बनता है, इसलिए शब्दकोश में यह 'क' वर्ग के अंतिम भाग में मिलता है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "एक आदर्श 'स्ववृत्त' (Bio-data / Resume) में किन मुख्य भागों का समावेश होना चाहिए?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "व्यक्तिगत परिचय (नाम, संपर्क सूत्र, जन्मतिथि)" },
            { id: "b", text: "शैक्षणिक योग्यता की क्रमबद्ध तालिका" },
            { id: "c", text: "कार्य-अनुभव, उपलब्धियाँ और संदर्भ" },
            { id: "d", text: "काल्पनिक कहानियाँ और लंबी कविताएँ" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "स्ववृत्त संक्षिप्त, तथ्यात्मक और व्यावसायिक दस्तावेज़ है जिसमें व्यक्तिगत परिचय, योग्यता, अनुभव व संदर्भ शामिल होते हैं (d गलत)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "सही या गलत: बैठक शुरू होने से पहले चर्चा किए जाने वाले विषयों की तैयार सूची को 'कार्यवृत्त (Minutes)' कहा जाता है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "गलत। बैठक से पूर्व तैयार विषयों की सूची 'कार्यसूची (Agenda)' कहलाती है, जबकि बैठक के बाद निर्णयों के विवरण को 'कार्यवृत्त (Minutes)' कहते हैं।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};

export const CLASS11_SANSKRIT: SeedSubjectSpec = {
  name: "Sanskrit",
  description:
    "NCERT कक्षा 11 संस्कृत (भास्वती भाग-1) — उपनिषद्, रामायण, महाभारत, कालिदास, अम्बिकादत्तव्यास व नीति-कथाओं के माध्यम से संस्कृत साहित्य, अन्वय-भावार्थ तथा संपूर्ण व्याकरण (सन्धि, समास, प्रत्यय, कारक, छन्द) का गहन अध्ययन।",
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
            "7. Ishavasyopanishad: Spiritual wisdom on selfless action (nishkama karma) and non-covetousness.",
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
    {
      title: "Class 11 Sanskrit — संस्कृत व्याकरणम् एवं भाषिक-कार्यम् Unit Exam",
      description:
        "सन्धि, समास, कृदन्त-तद्धित-स्त्री प्रत्यय, कारक (उपपद-विभक्ति) तथा छन्द-अलंकार पर आधारित व्याकरण परीक्षा।",
      durationMinutes: 30,
      maxAttempts: 3,
      enableNegativeMarking: false,
      chapterTitles: [
        "संस्कृत-व्याकरणम् : सन्धि-समास-प्रत्यय-कारक-छन्दः परिचयः",
      ],
    },
  ],
  chapters: [
    {
      title: "कुशलप्रशासनम्",
      description:
        "भास्वती भाग-1 पाठ 1 — वाल्मीकिरामायणस्य अयोध्याकाण्डात् संगृहीतः, यत्र श्रीरामः भरतं राजधर्मं पृच्छति।",
      htmlContent: `
        <h2>1. पाठ-परिचयः एवं स्रोत-सन्दर्भः</h2>
        <p><strong>मूल ग्रन्थः</strong> महर्षि वाल्मीकि विरचित 'रामायण' (अयोध्याकाण्ड, सर्ग 100 — 'कच्चित् सर्गः')। चित्रकूट पर्वत पर भरत से भेंट के समय श्रीराम छोटे भाई भरत से आदर्श लोक-कल्याणकारी राज्य-शासन के विषय में प्रश्न पूछते हैं। 'कच्चित्' अव्यय का अर्थ है—<em>'क्या कुशलपूर्वक ऐसा हो रहा है?'</em></p>

        <h2>2. प्रमुख श्लोकः, अन्वयः तथा भावार्थः</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">मुख्य-श्लोकाः एवं राजधर्म-सूत्राणि</span>
          <p><strong>श्लोक 1:</strong> <em>"कच्चिदात्मसमाः शूराः श्रुतवन्तो जितेन्द्रियाः। कुलीनाश्चेङ्गितज्ञाश्च कृतास्ते तात मन्त्रिणः॥"</em><br>
          <strong>अन्वयः:</strong> तात! कच्चित् आत्मसमाः शूराः श्रुतवन्तः जितेन्द्रियाः कुलीनाः इङ्गितज्ञाः च ते मन्त्रिणः कृताः?<br>
          <strong>भावार्थः:</strong> हे भाई! क्या तुमने अपने समान योग्य, शूरवीर, शास्त्रज्ञ, जितेन्द्रिय, उच्चकुलोद्भव और संकेत-समझने वाले लोगों को मंत्री बनाया है?</p>
          <p><strong>श्लोक 2:</strong> <em>"कच्चित् सहस्रैर्मूर्खाणामेकमिच्छसि पण्डितम्। पण्डितो ह्यर्थकृच्छ्रेषु कुर्यान्निःश्रेयसं महत्॥"</em><br>
          <strong>अन्वयः:</strong> कच्चित् मूर्खाणां सहस्रैः एकं पण्डितम् इच्छसि? हि अर्थकृच्छ्रेषु पण्डितः महत् निःश्रेयसं कुर्यात्।<br>
          <strong>भावार्थः:</strong> क्या तुम हजारों मूर्खों की अपेक्षा एक विद्वान् से परामर्श चाहते हो? क्योंकि कठिन संकट में एक विद्वान् ही महान कल्याण कर सकता है।</p>
          <ul>
            <li><strong>मन्त्रगुप्तिः:</strong> राजा की गुप्त योजना ही राज्य की विजय का मूल है।</li>
            <li><strong>अर्थ-प्रबन्धनम्:</strong> आय अधिक (<em>आयस्ते विपुलः कच्चित्</em>) और व्यय अपेक्षाकृत कम (<em>कच्चिदल्पतरो व्ययः</em>) हो; सैनिकों को समय पर वेतन व भोजन मिले तथा निर्दोष व्यक्ति को लोभवश दंड न मिले।</li>
          </ul>
        </div>

        <h2>3. व्याकरण-तालिका (सन्धि, समास, प्रत्यय, पर्यायः)</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>सन्धि / समास / प्रत्यय विश्लेषणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>कुशलप्रशासनम्</td>
              <td>कुशलं च तत् प्रशासनम् (कर्मधारय समासः)</td>
            </tr>
            <tr>
              <td>रामायणम्</td>
              <td>राम + अयनम् (दीर्घ स्वर सन्धिः; णत्व विधानम्)</td>
            </tr>
            <tr>
              <td>कच्चिदेकः</td>
              <td>कच्चित् + एकः (जश्त्व व्यञ्जन सन्धिः)</td>
            </tr>
            <tr>
              <td>जितेन्द्रियाः</td>
              <td>जितानि इन्द्रियाणि येन सः / ये तैः (बहुव्रीहि समासः)</td>
            </tr>
            <tr>
              <td>श्रुतवन्तः / आगतः</td>
              <td>श्रु + क्तवतु (पुं. बहुवचनम्); आ + गम् + क्त (आगतः)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल CBSE प्रश्नोत्तर (एकपदेन / पूर्णवाक्येन / भाषिककार्यम्)</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — भरतस्य राज्ये कस्य रक्षणम् अत्यन्तं महत्त्वपूर्णं कथितम्?</span>
          <p><strong>उत्तर (पूर्णवाक्येन):</strong> भरतस्य राज्ये मन्त्रस्य (गुप्त-योजनायाः) रक्षणम्, राजकोषस्य वृद्धिः, सेनायाः समयोचितं भक्त-वेतनं, तथा धर्मशील-न्यायव्यवस्थायाः पालनम् अत्यन्तं महत्त्वपूर्णं कथितम्।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — 'मूर्खाणां' पदस्य विलोमपदं तथा 'नृपः' पदस्य पर्यायपदं लिखत।</span>
          <p><strong>उत्तर:</strong> 'मूर्खाणां' विलोमपदम् = <strong>पण्डितानाम् / विदुषाम्</strong>; 'नृपः' पर्यायपदम् = <strong>राजा / भूपतिः / महीपः</strong>।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "कुशलप्रशासनम् — अन्वय एवं व्याकरण कार्ड",
          description: "कच्चित् सर्ग के श्लोक, राजधर्म सूत्र, और प्रमुख सन्धि-समास तालिका।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — कुशलप्रशासनम्</h2>
            <ul>
              <li><strong>ग्रन्थः:</strong> वाल्मीकिरामायणम् (अयोध्याकाण्डः, सर्ग १००); वक्ता = श्रीरामः, श्रोता = भरतः।</li>
              <li><strong>प्रमुख सूक्तिः:</strong> <em>"कच्चित् सहस्रैर्मूर्खाणामेकमिच्छसि पण्डितम्।"</em></li>
              <li><strong>व्याकरणम्:</strong> जितेन्द्रियाः (बहुव्रीहि), कच्चिदेकः (कच्चित् + एकः), श्रुतवन्तः (क्तवतु)।</li>
            </ul>
          `,
        },
      ],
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
            "यह पाठ वाल्मीकि रामायण के अयोध्याकाण्ड (कच्चित् सर्ग 100) से लिया गया है।",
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
          text: "'कुशलप्रशासनम्' पाठाधारेण आदर्श-मन्त्रिणां के के गुणाः स्युः?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "शूराः एवं श्रुतवन्तः (विद्वांसः)" },
            { id: "b", text: "जितेन्द्रियाः एवं कुलीनाः" },
            { id: "c", text: "इङ्गितज्ञाः (भाव-संकेतज्ञाः)" },
            { id: "d", text: "केवलम् आलस्यपरायणाः मूर्खाः" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "श्लोकानुसार मंत्री शूर, शास्त्रज्ञ, जितेन्द्रिय, कुलीन और इङ्गितज्ञ होने चाहिए (d असत्य)।",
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
        "भास्वती भाग-1 पाठ 2 — महाभारत के आश्वमेधिक पर्व की कथा, जो आडंबरपूर्ण यज्ञ से श्रेष्ठ निष्काम, निस्वार्थ दान की महिमा का प्रतिपादन करती है।",
      htmlContent: `
        <h2>1. पाठ-परिचयः एवं कथा-सारः</h2>
        <p><strong>मूल ग्रन्थः</strong> महर्षि वेदव्यास विरचित 'महाभारतम्' (आश्वमेधिक पर्व, अध्याय 90)। कुरुक्षेत्र युद्ध के पश्चात् धर्मराज <strong>युधिष्ठिर</strong> ने अत्यन्त वैभवशाली <strong>अश्वमेध महायज्ञ</strong> का आयोजन किया और अपार स्वर्ण-दक्षिणा बाँटी। यज्ञ की समाप्ति पर जब चारों ओर प्रशंसा हो रही थी, तभी एक विचित्र <strong>अर्ध-सुवर्ण नेवला (सौवर्णनकुलः)</strong> बिल से निकलकर यज्ञ की भस्म में लोटा और मानवीय वाणी में बोला—<em>"हे राजन्! आपका यह विशाल यज्ञ एक निर्धन उञ्छवृत्ति ब्राह्मण के एक प्रस्थ सत्तू के दान के बराबर भी नहीं है!"</em></p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कुरुक्षेत्र के निर्धन ब्राह्मण की निष्काम दान-कथा</span>
          <ul>
            <li><strong>उञ्छवृत्ति तपस्वी:</strong> कुरुक्षेत्र में एक गरीब ब्राह्मण, उनकी पत्नी, पुत्र और पुत्रवधू केवल खेतों में गिरे अन्न के दाने चुनकर (<em>उञ्छवृत्ति</em>) निर्वाह करते थे।</li>
            <li><strong>भीषण अकाल व भूख:</strong> कई दिनों के उपवास के बाद उन्हें मुश्किल से <strong>एक प्रस्थ जौ का सत्तू</strong> मिला। चारों ने उसके चार समान हिस्से किए और खाने ही वाले थे कि एक अतिथि (स्वयं धर्मदेव!) आकर भोजन माँग बैठे।</li>
            <li><strong>सर्वस्व समर्पण:</strong> पहले ब्राह्मण ने, फिर पत्नी ने, फिर पुत्र ने और अंततः सती पुत्रवधू ने भी अपने-अपने हिस्से का सत्तू अतिथि को अर्पित कर दिया!</li>
            <li><strong>स्वर्ण-चमत्कार:</strong> अतिथि के हाथ धोने के पवित्र जल के स्पर्श से बिल में सोए इस नेवले का <strong>आधा शरीर सोने का</strong> हो गया था—तभी से वह शेष आधे शरीर को भी स्वर्णमय करने के लिए बड़े-बड़े यज्ञों की धूल में लोटता है, पर युधिष्ठिर के यज्ञ में भी वैसा निस्वार्थ त्याग न मिल सका!</li>
          </ul>
        </div>

        <h2>2. व्याकरण-तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>विश्लेषणम् (सन्धि / समास / प्रत्यय)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>सौवर्णनकुलः</td>
              <td>सुवर्णस्य विकारः सौवर्णः, सौवर्णः असौ नकुलः (कर्मधारयः)</td>
            </tr>
            <tr>
              <td>प्रविष्टः / दत्त्वा</td>
              <td>प्र + विश् + क्त; दा + क्त्वा ('देकर')</td>
            </tr>
            <tr>
              <td>सक्तुप्रस्थेन</td>
              <td>सक्तूनां प्रस्थः (षष्ठी तत्पुरुषः, तृतीया एकवचनम्)</td>
            </tr>
            <tr>
              <td>उञ्छवृत्तिः</td>
              <td>उञ्छेन वृत्तिः यस्य सः (बहुव्रीहिः—गिरे दाने चुनकर जीने वाला)</td>
            </tr>
            <tr>
              <td>नायं यज्ञः</td>
              <td>न + अयम् (दीर्घ स्वर सन्धिः)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — नकुलस्य अर्धं शरीरं कथं सौवर्णं जातम्?</span>
          <p><strong>उत्तर:</strong> कुरुक्षेत्रनिवासिनः निर्धनस्य उञ्छवृत्ति-ब्राह्मणस्य सपरिवारं स्वप्राणान् उपेक्ष्य अतिथये दत्तस्य सक्तुप्रस्थस्य पुण्य-स्पर्शेन पादप्रक्षालन-जलेन च तस्य नकुलस्य अर्धं शरीरं सौवर्णं जातम्।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — पाठ से क्या नैतिक शिक्षा प्राप्त होती है?</span>
          <p><strong>उत्तर:</strong> दान की महत्ता धन की मात्रा से नहीं, बल्कि दाता की श्रद्धा, त्याग, निस्वार्थ भावना और स्वयं भूखे रहकर भी अतिथि की सेवा करने के आत्म-समर्पण से निर्धारित होती है।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "सौवर्णनकुलः — कथा-संदेश एवं व्याकरण कार्ड",
          description: "महाभारत आश्वमेधिक पर्व, उञ्छवृत्ति ब्राह्मण का त्याग, तथा सन्धि-प्रत्यय सार।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — सौवर्णनकुलः</h2>
            <ul>
              <li><strong>स्रोत:</strong> महाभारत (आश्वमेधिक पर्व); मुख्य पात्र = युधिष्ठिर, अर्ध-सौवर्ण नेवला, कुरुक्षेत्र का उञ्छवृत्ति ब्राह्मण।</li>
              <li><strong>दान सामग्री:</strong> एक प्रस्थ सत्तू (चार भागों में विभक्त कर अतिथि को अर्पित)।</li>
              <li><strong>प्रत्यय-सन्धि:</strong> प्रविष्टः (प्र+विश्+क्त), दत्त्वा (दा+क्त्वा), नायम् (न+अयम्)।</li>
            </ul>
          `,
        },
      ],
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
        {
          text: "सौवर्णनकुलस्य कया दृष्ट्या युधिष्ठिरस्य अश्वमेधयज्ञः न्यूनः कथितः?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "ब्राह्मण-परिवारः बहुदिन-क्षुधितः सन् अपि स्वकीयं एकमात्रं सक्तुप्रस्थम् अतिथये अददात्" },
            { id: "b", text: "निष्काम-श्रद्धया दत्तं स्वल्पमपि दानं राजसी-आडम्बरात् श्रेष्ठं भवति" },
            { id: "c", text: "युधिष्ठिरस्य यज्ञे अहिंसा, त्यागः, अहङ्कार-शून्यता च तत्तुल्या नासीत्" },
            { id: "d", text: "युधिष्ठिरः दानं किमपि न अददात्" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "युधिष्ठिर ने अपार दान दिया था, पर वह स्व-प्राण संकट वाले निस्वार्थ सत्तू-दान के समतुल्य त्याग नहीं था (d असत्य)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
      ],
    },
    {
      title: "सूक्तिसुधा",
      description:
        "भास्वती भाग-1 पाठ 3 — भर्तृहरि आदि नीति-ग्रन्थों से संकलित विद्या, सत्संगति, धैर्य, उद्यम और परोपकार विषयक अमृत सूक्तियाँ (अन्वय व व्याकरण सहित)।",
      htmlContent: `
        <h2>1. पाठ-परिचयः (सुभाषित-संग्रहः)</h2>
        <p>'सूक्तिसुधा' का अर्थ है <strong>सुंदर वचनों का अमृत</strong>। संस्कृत के नीतिग्रंथों (भर्तृहरि कृत नीतिशतक, चाणक्य नीति आदि) से चुने गए ये श्लोक मानव को सज्जनता, सत्संगति, गुणग्राहकता, धैर्य और निस्वार्थ परोपकार की शिक्षा देते हैं।</p>

        <h2>2. प्रमुख श्लोकाः — पदच्छेदः, अन्वयः एवं भावार्थः</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">श्लोक 1 (सत्सङ्गतेः महिमा — भर्तृहरिः)</span>
          <p><em>"जाड्यं धियो हरति सिञ्चति वाचि सत्यं, मानोन्नतिं दिशति पापमपाकरोति।<br>
          चेतः प्रसादयति दिक्षु तनोति कीर्तिं, सत्सङ्गतिः कथय किं न करोति पुंसाम्॥"</em></p>
          <p><strong>अन्वयः:</strong> सत्सङ्गतिः धियः जाड्यं हरति, वाचि सत्यं सिञ्चति, मानोन्नतिं दिशति, पापम् अपाकरोति, चेतः प्रसादयति, दिक्षु कीर्तिं तनोति। कथय, सत्सङ्गतिः पुंसां किं न करोति?<br>
          <strong>भावार्थः:</strong> सज्जनों की संगति बुद्धि की जड़ता (मूर्खता) हरती है, वाणी में सत्य का संचार करती है, सम्मान व उन्नति देती है, पाप दूर करती है, चित्त को प्रसन्न करती है और चारों दिशाओं में यश फैलाती है—कहो, सत्संगति मनुष्यों का क्या-क्या भला नहीं करती!</p>
        </div>

        <div class="note-box note-box-violet">
          <span class="note-box-title">श्लोक 2 एवं 3 (परोपकारः तथा धैर्य-गुणाः)</span>
          <p><strong>श्लोक 2:</strong> <em>"पिबन्ति नद्यः स्वयमेव नाम्भः, स्वयं न खादन्ति फलानि वृक्षाः। नादन्ति सस्यं खलु वारिवाहाः, परोपकाराय सतां विभूतयः॥"</em><br>
          <strong>भावार्थः:</strong> नदियाँ अपना जल स्वयं नहीं पीतीं, वृक्ष अपने फल स्वयं नहीं खाते, बादल स्वयं अन्न नहीं खाते—निश्चय ही सज्जनों की संपत्ति सदैव <strong>परोपकार</strong> के लिए ही होती है!</p>
          <p><strong>श्लोक 3:</strong> महापुरुष आपत्ति में भी धैर्य नहीं त्यागते; जैसे गुणी जन अपने सद्गुणों से पूजे जाते हैं, बाहरी पद या स्थान से नहीं!</p>
        </div>

        <h2>3. व्याकरण-तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>सन्धि / समास / प्रत्यय विश्लेषणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>मानोन्नतिम्</td>
              <td>मान + उन्नतिम् (गुण स्वर सन्धिः); मानस्य उन्नतिः (षष्ठी तत्पुरुषः)</td>
            </tr>
            <tr>
              <td>सत्सङ्गतिः</td>
              <td>सत् + सङ्गतिः (व्यञ्जन सन्धिः); सतां सङ्गतिः (तत्पुरुष समासः)</td>
            </tr>
            <tr>
              <td>परोपकाराय</td>
              <td>पर + उपकाराय (गुण सन्धिः); परेषाम् उपकारः (षष्ठी तत्पुरुषः, चतुर्थी विभक्तिः)</td>
            </tr>
            <tr>
              <td>नादन्ति / नाम्भः</td>
              <td>न + अदन्ति / न + अम्भः (दीर्घ स्वर सन्धिः)</td>
            </tr>
            <tr>
              <td>वारिवाहाः</td>
              <td>वारि वहन्ति इति (उपपद तत्पुरुषः—मेघाः / बादल)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — सत्सङ्गतिः धियः किं हरति, वाचि च किं सिञ्चति?</span>
          <p><strong>उत्तर:</strong> सत्सङ्गतिः धियः (बुद्धेः) जाड्यं (मूर्खतां/जड़ताम्) हरति, वाचि च सत्यं सिञ्चति।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — 'वारिवाहाः' तथा 'अम्भः' पदयोः पर्यायपदानि लिखत।</span>
          <p><strong>उत्तर:</strong> वारिवाहाः = <strong>मेघाः / जलदाः / पयोदाः</strong>; अम्भः = <strong>जलम् / वारि / नीरम्</strong>।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "सूक्तिसुधा — अन्वय, गुण एवं व्याकरण कार्ड",
          description: "सत्संगति के 6 लाभ, परोपकाराय सतां विभूतयः श्लोक तथा गुण सन्धि उदाहरण।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — सूक्तिसुधा</h2>
            <ul>
              <li><strong>सत्संगति लाभ:</strong> बुद्धि की जड़ता हरना, वाणी में सत्य, मानोन्नति, पाप-नाश, चित्त-प्रसाद, कीर्ति-विस्तार।</li>
              <li><strong>परोपकार उदाहरण:</strong> नदियाँ (जल), वृक्ष (फल), वारिवाहाः/मेघ (अन्न/वर्षा)।</li>
              <li><strong>सन्धि:</strong> मानोन्नतिः (मान+उन्नतिः — गुण), परोपकारः (पर+उपकारः — गुण)।</li>
            </ul>
          `,
        },
      ],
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
          text: "'नादन्ति सस्यं खलु वारिवाहाः' अत्र 'वारिवाहाः' पदस्य कः अर्थः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "समुद्राः" },
            { id: "b", text: "मेघाः (बादल)" },
            { id: "c", text: "पर्वताः" },
            { id: "d", text: "पक्षिणः" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "वारि (जल) को वहन करने वाले अर्थात् मेघ (बादल) स्वयं फसल नहीं खाते, दूसरों के लिए बरसते हैं।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "भास्वती भाग-1 पाठ 4 — महाकवि कालिदास के प्रथम गीतिकाव्य 'ऋतुसंहारम्' से ग्रीष्म, वर्षा और शरद ऋतु का मनोरम प्राकृतिक वर्णन।",
      htmlContent: `
        <h2>1. महाकवि कालिदास परिचय एवं 'ऋतुसंहारम्'</h2>
        <p><strong>कवि:</strong> कविकुलगुरु महाकवि कालिदास (छह ऋतुओं का प्रथम गीतात्मक वर्णन—<strong>'ऋतुसंहारम्'</strong>)। पाठ्यपुस्तक में ग्रीष्म, वर्षा और शरद ऋतु के सरस उपमा-अलंकारयुक्त श्लोक संकलित हैं, जिनमें प्रकृति और जीव-जगत के अद्भुत समन्वय का चित्रण है।</p>

        <h2>2. तीनों ऋतुओं का श्लोक-भावार्थ एवं अलंकार</h2>
        <table>
          <thead>
            <tr>
              <th>ऋतु</th>
              <th>प्राकृतिक चित्रण एवं प्रमुख श्लोक-आशय</th>
              <th>प्रमुख उपमा / अलंकार</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>ग्रीष्म ऋतु</strong></td>
              <td>प्रचंड सूर्य-किरणों से तप्त धरती पर प्यासा और व्याकुल <strong>साँप</strong> अपनी स्वाभाविक शत्रुता भूलकर <strong>मयूर (मोर) के पंखों की छाया</strong> के नीचे आश्रय लेता है! धूल भरी आंधी से सरोवर सूख रहे हैं।</td>
              <td>स्वभावोक्ति एवं उत्प्रेक्षा—तपिश में वैर-भाव का शमन</td>
            </tr>
            <tr>
              <td><strong>वर्षा ऋतु</strong></td>
              <td>जलकणों से भरे काले मेघ <strong>मतवाले हाथियों (मत्तगजेन्द्राः)</strong> की भाँति गर्जना करते हुए राजसी ठाट से आते हैं—बिजली उनकी पताका और इंद्रधनुष आभूषण है! हर्षित मयूर पंख फैलाकर नृत्य करते हैं।</td>
              <td><strong>साङ्ग-रूपक / उपमा:</strong> वर्षा ऋतु का आगमन राजा की सवारी समान (<em>राजेव</em>)</td>
            </tr>
            <tr>
              <td><strong>शरद ऋतु</strong></td>
              <td>खिली हुई श्वेत <strong>काश (काँस) के वस्त्र</strong> पहने, खिले <strong>कमल-सरोवर जैसे मुख</strong> वाली, और मयूरों के शब्द रूपी नूपुर वाली <strong>नववधू-सी शरद ऋतु</strong> आकाश व नदियों को निर्मल बनाती है!</td>
              <td><strong>रूपक एवं मानवीकरण:</strong> शरद ऋतु की तुलना सुंदर नववधू से</td>
            </tr>
          </tbody>
        </table>

        <h2>3. व्याकरण-तालिका</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">महत्त्वपूर्ण सन्धि-समास-प्रत्यय पदानि</span>
          <ul>
            <li><strong>रवेर्मयूखैः</strong> = रवेः + मयूखैः (विसर्ग रुत्व सन्धिः — सूर्य की किरणों से)</li>
            <li><strong>निदाघतापाकुलः</strong> = निदाघस्य तापेन आकुलः (तत्पुरुष समासः)</li>
            <li><strong>मत्तगजेन्द्राः</strong> = मत्ताः गजेन्द्राः (कर्मधारयः); गजानाम् इन्द्रः = गजेन्द्रः (गुण सन्धिः)</li>
            <li><strong>काशांशुका</strong> = काशः एव अंशुकं (वस्त्रं) यस्याः सा (बहुव्रीहि समासः — शरद ऋतु)</li>
            <li><strong>नृत्यन्तः</strong> = नृत् + शतृ (पुं. प्रथमा बहुवचनम् — नाचते हुए)</li>
          </ul>
        </div>

        <h2>4. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — ग्रीष्मे रवेः मयूखैः अभिहताः सर्पाः कुत्र विश्रान्तिं लभन्ते?</span>
          <p><strong>उत्तर:</strong> ग्रीष्मे रवेः तीक्ष्णैः मयूखैः तप्ताः सर्पाः स्वाभाविकं वैरं विहाय बर्हिणां (मयूराणां) कलाप-च्छायायां (पंखों की छाया में) विश्रान्तिं लभन्ते।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — कालिदासेन शरदः तुलना कया सह कृता अस्ति?</span>
          <p><strong>उत्तर:</strong> महाकविना कालिदासेन काश-पुष्प-वस्त्रधारिण्याः शरदः तुलना शोभन-वध्वा (नववध्वा) सह कृता अस्ति।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "ऋतुचित्रणम् — ऋतु, उपमा एवं व्याकरण कार्ड",
          description: "ग्रीष्म (सर्प-मयूर), वर्षा (मत्तगजेन्द्राः), शरद (नववधू-काशांशुका) तथा शतृ प्रत्यय।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — ऋतुचित्रणम् (कालिदासः)</h2>
            <ul>
              <li><strong>ग्रन्थः:</strong> ऋतुसंहारम् (महाकवि कालिदासस्य प्रथमं गीतिकाव्यम्)।</li>
              <li><strong>ग्रीष्मः:</strong> तप्तः सर्पः मयूर-पिच्छ-च्छायायाम् आश्रयति।</li>
              <li><strong>वर्षा:</strong> मेघाः = मत्तगजेन्द्राः, विद्युत् = ध्वजा, गर्जनम् = दुन्दुभिः।</li>
              <li><strong>शरद्:</strong> काशांशुका नववधू-समा।</li>
            </ul>
          `,
        },
      ],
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
          text: "कालिदास के 'ऋतुचित्रणम्' पाठ के आधार पर कौन-से कथन सत्य हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "शरद ऋतु का चित्रण काँस के सफेद फूल रूपी वस्त्र पहने नववधू के समान किया गया है" },
            { id: "b", text: "वर्षा काल का आगमन मतवाले हाथियों, बिजली की पताका और बादलों की गर्जना वाले राजा जैसा होता है" },
            { id: "c", text: "रवेः मयूखैः पद में 'मयूखैः' का अर्थ सूर्य की किरणों से है" },
            { id: "d", text: "ग्रीष्म ऋतु में मोर और सर्प में भयंकर युद्ध होता दिखाया गया है" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "ग्रीष्म में सर्प और मोर शत्रुता भूलकर एक साथ छाया में आश्रय लेते हैं, युद्ध नहीं करते (d असत्य)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
        "भास्वती भाग-1 पाठ 5 — कालिदास के 'रघुवंशम्' महाकाव्य से सूर्यवंशी राजा दिलीप के प्रजापालन एवं नन्दिनी गो-सेवा की आदर्श कथा।",
      htmlContent: `
        <h2>1. पाठ-परिचयः एवं रघुवंश-प्रसंगः</h2>
        <p><strong>मूल ग्रन्थः</strong> महाकवि कालिदास प्रणीत 'रघुवंशम्' महाकाव्य (प्रथम एवं द्वितीय सर्ग)। सूर्यवंश के प्रतापी राजा <strong>दिलीप</strong> अत्यंत धर्मपरायण, विद्वान् और प्रजा-वत्सल थे। महाकवि ने उनके आदर्श कर-शासन और कामधेनु-पुत्री <strong>नन्दिनी गाय</strong> की निष्काम सेवा का अनुपम चित्रण किया है।</p>

        <h2>2. प्रमुख श्लोकाः, अन्वयः एवं कथा-सारः</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">सूर्य-समान कर-ग्रहण एवं नन्दिनी गो-सेवा</span>
          <p><strong>श्लोक 1:</strong> <em>"प्रजानामेव भूत्यर्थं स ताभ्यो बलिमग्रहीत्। सहस्रगुणमुत्स्रष्टुमादत्ते हि रसं रविः॥"</em><br>
          <strong>अन्वयः:</strong> सः प्रजानां भूत्यर्थम् एव ताभ्यः बलिम् अग्रहीत्, हि रविः सहस्रगुणम् उत्स्रष्टुं रसम् आदत्ते।<br>
          <strong>भावार्थः:</strong> राजा दिलीप केवल प्रजा के कल्याण (भलाई) के लिए ही उनसे कर (बलि/टैक्स) ग्रहण करते थे—ठीक वैसे ही जैसे सूर्य पृथ्वी से जल भाप के रूप में खींचकर वर्षा के रूप में हजार गुना करके लौटाता है!</p>
          <ul>
            <li><strong>प्रजा का सच्चा पिता:</strong> वे शिक्षा, रक्षा और पालन से प्रजा के वास्तविक पिता थे—जन्म देने वाले पिता तो केवल जन्म के हेतु थे!</li>
            <li><strong>नन्दिनी की सेवा-परीक्षा:</strong> संतान-प्राप्ति हेतु गुरु वसिष्ठ के आश्रम में दिलीप व रानी सुदक्षिणा ने कामधेनु-पुत्री <strong>नन्दिनी</strong> की छाया की भाँति सेवा की—जब नन्दिनी चलती तो चलते, रुकती तो रुकते, बैठती तो बैठते, पानी पीती तो पीते!</li>
            <li><strong>कुम्भोदर सिंह की परीक्षा:</strong> 22वें दिन हिमालय की गुफा के पास मायावी सिंह <em>कुम्भोदर</em> (शिवजी का सेवक) ने नन्दिनी को दबोच लिया। अस्त्र अचल हो जाने पर दिलीप ने सिंह के आगे स्वयं अपना शरीर अर्पित कर दिया—प्रसन्न होकर नन्दिनी ने उन्हें तेजस्वी पुत्र <strong>'रघु'</strong> का वरदान दिया!</li>
          </ul>
        </div>

        <h2>3. व्याकरण-तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>विश्लेषणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>प्रजानुरञ्जकः</td>
              <td>प्रजाः अनुरञ्जयति इति (उपपद तत्पुरुषः); प्रजा + अनुरञ्जकः (दीर्घ सन्धिः)</td>
            </tr>
            <tr>
              <td>भूत्यर्थम्</td>
              <td>भूत्यै इदम् (चतुर्थी तत्पुरुषः — कल्याण के लिए)</td>
            </tr>
            <tr>
              <td>उत्स्रष्टुम्</td>
              <td>उत् + सृज् + तुमुन् ('छोड़ने/बरसाने के लिए')</td>
            </tr>
            <tr>
              <td>छायेव</td>
              <td>छाया + इव (गुण स्वर सन्धिः)</td>
            </tr>
            <tr>
              <td>बलिम्</td>
              <td>करम् / राजकरम् (यहाँ 'बलि' का अर्थ प्रजा द्वारा दिया गया कर है!)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — दिलीपः प्रजानां कः आसीत् तेषां पितरश्च के आसन्?</span>
          <p><strong>उत्तर:</strong> सः प्रजानां विनयाधान-रक्षण-भरणात् वास्तविकः <strong>पिता</strong> आसीत्, तेषां स्वकीयाः पितरस्तु केवलं जन्महेतवः आसन्।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — कालिदास ने राजा दिलीप के कर-ग्रहण की तुलना सूर्य से क्यों की है?</span>
          <p><strong>उत्तर:</strong> जिस प्रकार सूर्य पृथ्वी से थोड़ा जल ग्रहण कर वर्षा द्वारा सहस्र गुना लौटा देता है, उसी प्रकार दिलीप प्रजा से लिया कर सुरक्षा, सिंचाई, न्याय व जनकल्याण में कई गुना बढ़ाकर लौटाते थे—स्वयं के विलास पर खर्च नहीं करते थे।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "प्रजानुरञ्जको नृपः — रघुवंशम् श्लोक एवं व्याकरण कार्ड",
          description: "राजा दिलीप की सूर्य-उपमा, नन्दिनी सेवा, कुम्भोदर सिंह प्रसंग, और 'बलिम्' पद का अर्थ।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — प्रजानुरञ्जको नृपः</h2>
            <ul>
              <li><strong>ग्रन्थः:</strong> रघुवंशम् (महाकवि कालिदासः); नायक = राजा दिलीपः, पत्नी = सुदक्षिणा।</li>
              <li><strong>गुरु एवं धेनुः:</strong> महर्षि वसिष्ठः, नन्दिनी (कामधेनु-पुत्री)।</li>
              <li><strong>प्रमुख शब्दार्थ:</strong> <em>बलिः</em> = कर (Tax); <em>अन्वागच्छत्</em> = अनुसरण किया।</li>
            </ul>
          `,
        },
      ],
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
          text: "राजा दिलीप के चरित्र और राजधर्म की कौन-सी विशेषताएँ पाठ में वर्णित हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "सूर्य की भाँति प्रजा के कल्याण के लिए ही कर लेना" },
            { id: "b", text: "प्रजा का पालन, रक्षण और विनय-शिक्षण करके सच्चे पिता बनना" },
            { id: "c", text: "नन्दिनी गाय की रक्षा हेतु अपना शरीर तक अर्पित करने को तत्पर होना" },
            { id: "d", text: "केवल अपने राजकोष में सोना भरकर प्रजा की उपेक्षा करना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "दिलीप आदर्श लोक-कल्याणकारी राजा थे, वे कभी राजकोष का स्वार्थी संचय नहीं करते थे (d गलत)।",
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
        "भास्वती भाग-1 पाठ 6 — पण्डित अम्बिकादत्तव्यास रचित 'शिवराजविजयम्' से संगृहीत, कर्तव्यनिष्ठ द्वारपाल गौरसिंह की अटल ईमानदारी एवं देशभक्ति।",
      htmlContent: `
        <h2>1. पाठ-परिचयः एवं ऐतिहासिक सन्दर्भः</h2>
        <p><strong>रचयिता:</strong> पण्डित अम्बिकादत्त व्यास | <strong>मूल ग्रन्थः</strong> आधुनिक संस्कृत गद्य का प्रथम ऐतिहासिक उपन्यास <strong>'शिवराजविजयम्'</strong>। प्रस्तुत गद्यांश में छत्रपति शिवाजी के दुर्ग पर रात्रि-पहरे पर तैनात एक निर्धन किंतु अत्यंत स्वाभिमानी द्वारपाल (दौवारिक) की कर्तव्य-निष्ठा और प्रलोभन-त्याग की अद्भुत परीक्षा का वर्णन है।</p>

        <h2>2. कथा-प्रसंगः — संन्यासी बनाम कर्तव्यनिष्ठ द्वारपाल</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">नाटकीय संवाद एवं परीक्षा का मर्म</span>
          <ul>
            <li><strong>रात्रि का पहरा:</strong> सन्ध्या के बाद दुर्ग में प्रवेश करने की अनुमति केवल विशिष्ट पास (परिचय-पत्र) धारक को थी। तभी एक गौरवर्ण, तेजस्वी और जटाधारी संन्यासी दुर्ग के द्वार पर पहुँचते हैं।</li>
            <li><strong>कठोर कर्तव्य-पालन:</strong> द्वारपाल विनम्रता से प्रणाम करते हुए भी बिना अनुमति अंदर जाने से रोक देता है। संन्यासी पहले क्रोध और फिर करुणा दिखाते हैं—<em>"मैं संन्यासी हूँ, भिक्षा न सही केवल विश्राम करना चाहता हूँ।"</em></li>
            <li><strong>स्वर्ण-रसायन का प्रलोभन:</strong> जब द्वारपाल नहीं पिघलता, तब संन्यासी उसे एकांत में फुसलाते हैं—<em>"तुम अत्यंत दरिद्र हो; मैं तुम्हें एक अद्भुत औषधि/रसायन दूँगा जिससे तांबे के पचास तोले को तुरंत <strong>सोने</strong> में बदलकर तुम धनाढ्य बन जाओगे—बस मुझे अंदर जाने दो!"</em></li>
            <li><strong>अटल उत्तर एवं रहस्योद्घाटन:</strong> द्वारपाल गरजकर उत्तर देता है: <em>"हे कपटी संन्यासी! क्या तुम मुझे ऐसा प्रलोभित करते हो? <strong>कदापि न, कदापि न!</strong> जाइए वरना मैं आपको राजभट मानकर दंड दूँगा!"</em> तभी वह संन्यासी अपना कृत्रिम वेश उतारकर हँसते हुए कहता है—<em>"साधु दौवारिक! साधु!"</em> वे स्वयं <strong>दुर्गपति (दुर्गाध्यक्षः)</strong> थे, जो अपने रक्षक की निष्ठा की परीक्षा ले रहे थे!</li>
          </ul>
        </div>

        <h2>3. व्याकरण-तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>सन्धि / समास / प्रत्यय विश्लेषणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>दौवारिकस्य</td>
              <td>द्वारे नियुक्तः दौवारिकः (तद्धितः 'ठञ्/इक' प्रत्ययः)</td>
            </tr>
            <tr>
              <td>नानुमन्यते</td>
              <td>न + अनुमन्यते (दीर्घ स्वर सन्धिः)</td>
            </tr>
            <tr>
              <td>गन्तुम् / प्रवेष्टुम्</td>
              <td>गम् + तुमुन्; प्र + विश् + तुमुन्</td>
            </tr>
            <tr>
              <td>दुर्गाध्यक्षः</td>
              <td>दुर्गस्य अध्यक्षः (षष्ठी तत्पुरुषः)</td>
            </tr>
            <tr>
              <td>गौरसिंहः / सन्नद्धः</td>
              <td>सम् + नह् + क्त (तैयार/तत्पर)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — संन्यासी द्वारपालाय किम् लोभं प्रदर्शितवान्?</span>
          <p><strong>उत्तर:</strong> संन्यासी द्वारपालाय ताम्रस्य स्वर्ण-परिवर्तन-रसायनम् (तांबे को सोना बनाने की रसायन-विद्या) दातुं लोभं प्रदर्शितवान्।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — अन्ततः द्वारपाल ने संन्यासी के किस रूप को पहचाना और इससे क्या शिक्षा मिलती है?</span>
          <p><strong>उत्तर:</strong> संन्यासी वास्तव में स्वयं दुर्ग के अध्यक्ष (गौरसिंह/दुर्गाध्यक्ष) थे जो सेवकों की ईमानदारी परखने निकले थे। शिक्षा: सच्चे देशभक्त व कर्तव्यनिष्ठ सेवक गरीबी में भी रिश्वत के आगे नहीं झुकते।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "दौवारिकस्य निष्ठा — शिवराजविजयम् एवं व्याकरण कार्ड",
          description: "अम्बिकादत्त व्यास, तांबा-सोना रसायन प्रलोभन, दुर्गाध्यक्ष परीक्षा, तथा तुमुन् प्रत्यय।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — दौवारिकस्य निष्ठा</h2>
            <ul>
              <li><strong>उपन्यासः:</strong> शिवराजविजयम् (पण्डित अम्बिकादत्तव्यासः — प्रथम ऐतिहासिक संस्कृत उपन्यास)।</li>
              <li><strong>प्रलोभनम्:</strong> ताम्रं सुवर्णीकर्तुं रसायनम् (द्वारपाल ने ठुकरा दिया)।</li>
              <li><strong>परिणामः:</strong> छद्मवेशधारी संन्यासी स्वयं <strong>दुर्गाध्यक्षः</strong> निकले व प्रसन्न हुए।</li>
            </ul>
          `,
        },
      ],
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
          text: "'दौवारिकस्य निष्ठा' पाठाधारेण द्वारपालस्य चारित्रिक-गुणाः के सन्ति?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "अटल कर्तव्यनिष्ठा और स्वामिभक्ति" },
            { id: "b", text: "निःस्पृहता (धन-लोभ का पूर्ण त्याग)" },
            { id: "c", text: "निर्भीकता और नियम-पालन" },
            { id: "d", text: "धन देखकर दुर्ग का द्वार खोल देना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "निर्धन होने पर भी द्वारपाल ने किसी भी कीमत पर नियम तोड़ने से मना कर दिया (d असत्य)।",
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
        "भास्वती भाग-1 पाठ 7 — शुक्ल यजुर्वेद का 40वाँ अध्याय: त्यागपूर्वक उपभोग, निष्काम कर्म और सर्वत्र आत्मैक्य का वैदिक दर्शन।",
      htmlContent: `
        <h2>1. वैदिक स्रोत एवं दर्शन-परिचयः</h2>
        <p><strong>मूल ग्रन्थः</strong> <strong>शुक्ल यजुर्वेद</strong> का 40वाँ एवं अंतिम अध्याय <strong>ईशावास्योपनिषद्</strong> (मात्र 18 मंत्रों का अत्यंत सारगर्भित उपनिषद्; महात्मा गांधी ने इसके प्रथम मंत्र को समस्त धर्मशास्त्रों का सार कहा था!)। यह पाठ त्यागपूर्वक उपभोग, कर्मयोग और आत्म-एकता की शिक्षा देता है।</p>

        <h2>2. प्रमुख मन्त्राः, अन्वयः एवं भावार्थः</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">तीन अमर वैदिक मन्त्राः</span>
          <p><strong>मंत्र 1:</strong> <em>"ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्। तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्॥"</em><br>
          <strong>अन्वयः:</strong> जगत्यां यत् किञ्च जगत् (तत्) इदं सर्वम् ईशा वास्यम्। तेन त्यक्तेन भुञ्जीथाः, मा गृधः; धनं कस्य स्वित्?<br>
          <strong>भावार्थः:</strong> इस गतिशील संसार में जो कुछ भी जड़-चेतन है, वह सब ईश्वर से व्याप्त है। अतः त्याग-भाव (अनासक्ति) से उसका उपभोग करो, किसी के धन का लोभ मत करो—क्योंकि धन भला किसका स्थायी है?</p>

          <p><strong>मंत्र 2:</strong> <em>"कुर्वन्नेवेह कर्माणि जिजीविषेच्छतं समाः। एवं त्वयि नान्यथेतोऽस्ति न कर्म लिप्यते नरे॥"</em><br>
          <strong>भावार्थः:</strong> इस संसार में शास्त्रविहित श्रेष्ठ कर्म करते हुए ही सौ वर्ष जीने की इच्छा करनी चाहिए। निष्काम भाव से कर्म करने पर कर्मफल का बंधन मनुष्य को लिप्त (दोषयुक्त) नहीं करता!</p>

          <p><strong>मंत्र 6:</strong> <em>"यस्तु सर्वाणि भूतान्यात्मन्येवानुपश्यति। सर्वभूतेषु चात्मानं ततो न विजुगुप्सते॥"</em><br>
          <strong>भावार्थः:</strong> जो ज्ञानी सभी प्राणियों को अपनी ही आत्मा में और अपनी आत्मा को सभी प्राणियों में देखता है, वह फिर कभी किसी से <strong>घृणा (विजुगुप्सा) नहीं करता</strong>!</p>
        </div>

        <h2>3. व्याकरण-तालिका</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>सन्धि / प्रत्यय / अर्थ विश्लेषणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>ईशावास्यम्</td>
              <td>ईशा (ईश्वरेण) वास्यम् (वस् + ण्यत् — व्याप्त करने योग्य)</td>
            </tr>
            <tr>
              <td>कस्यस्विद्धनम्</td>
              <td>कस्य + स्वित् + धनम् (जश्त्व व्यञ्जन सन्धिः)</td>
            </tr>
            <tr>
              <td>जिजीविषेच्छतं</td>
              <td>जिजीविषेत् + शतम् (छुत्व/श्चुत्व सन्धिः; जीव् + सन् इच्छायाम्)</td>
            </tr>
            <tr>
              <td>नान्यथेतोऽस्ति</td>
              <td>न + अन्यथा + इतः + अस्ति</td>
            </tr>
            <tr>
              <td>त्यक्तेन / भूतानि</td>
              <td>त्यज् + क्त ('त्यागपूर्वक'); भू + क्त (नपुं. बहुवचनम् — प्राणी)</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — अस्मिन् संसारे कियत् वर्षाणि जीवितुं कामयेत, कथं च?</span>
          <p><strong>उत्तर:</strong> अस्मिन् संसारे निष्काम-कर्माणि कुर्वन् एव <strong>शतं समाः (100 वर्षाणि)</strong> जीवितुं कामयेत।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — "तेन त्यक्तेन भुञ्जीथाः" — इस उपनिषद्-वाक्य की आधुनिक प्रासंगिकता लिखें।</span>
          <p><strong>उत्तर:</strong> आज के उपभोक्तावादी युग में जहाँ लोभ व अति-दोहन से पर्यावरण संकट बढ़ रहा है, यह मंत्र सिखाता है कि प्रकृति और संसाधनों का प्रयोग केवल आवश्यकता भर, त्याग और सह-अस्तित्व के भाव से करें, लोभ से नहीं।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "ईशावास्योपनिषद् — तीन प्रमुख मंत्र एवं सन्धि कार्ड",
          description: "शुक्ल यजुर्वेद 40वाँ अध्याय, त्यागपूर्वक उपभोग, 100 वर्ष कर्मयोग, व अद्वैत समदृष्टि।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — ईशावास्योपनिषद्</h2>
            <ul>
              <li><strong>स्रोत:</strong> शुक्ल यजुर्वेद (40वाँ अध्याय, 18 मंत्र)।</li>
              <li><strong>प्रथम मंत्र:</strong> सर्वं ईशा वास्यम् &rarr; त्यक्तेन भुञ्जीथाः &rarr; मा गृधः।</li>
              <li><strong>द्वितीय मंत्र:</strong> कुर्वन् कर्माणि जिजीविषेत् शतं समाः।</li>
              <li><strong>षष्ठ मंत्र:</strong> सर्वभूत-आत्मैक्य-दर्शनात् न विजुगुप्सते (घृणा-रहित दृष्टि)।</li>
            </ul>
          `,
        },
      ],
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
          text: "ईशावास्योपनिषद् के अनुसार, मानव जीवन के कौन-से आदर्श सिद्धांत हैं?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "संसार के कण-कण में ईश्वर की व्याप्ति मानना" },
            { id: "b", text: "निष्काम कर्म करते हुए सौ वर्ष जीने की इच्छा करना" },
            { id: "c", text: "सभी प्राणियों में अपनी आत्मा का दर्शन कर घृणा का त्याग करना" },
            { id: "d", text: "दूसरों का धन छीनकर भोग विलास करना" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "'मा गृधः कस्यस्विद्धनम्'—किसी के धन का लोभ न करने का स्पष्ट आदेश है (d असत्य)।",
          difficulty: DIFFICULTY_LEVELS.EASY,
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
        "भास्वती भाग-1 पाठ 8 — आधुनिक संस्कृत कथा, जिसमें वृद्धावस्था की करुणा, धैर्य, संवेदनशीलता और निःस्वार्थ प्रतीक्षा का मार्मिक चित्रण है।",
      htmlContent: `
        <h2>1. पाठ-परिचयः एवं कथा-संवेदना</h2>
        <p><strong>विधा:</strong> आधुनिक संस्कृत कथा-साहित्य। 'प्रतीक्षा' एक अत्यंत मर्मस्पर्शी सामाजिक कहानी है जो दर्शाती है कि कैसे वृद्धावस्था में अकेलापन झेलते माता-पिता अपने बच्चों की एक झलक व स्नेह के लिए टकटकी लगाए रहते हैं, और कैसे मानवीय धैर्य, परोपकार व संवेदना रिश्तों की डोर को टूटने से बचाते हैं।</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">कथा के मुख्य भाव-बिन्दु एवं जीवन-मूल्य</span>
          <ul>
            <li><strong>निष्कपट प्रतीक्षा:</strong> आधुनिक भागदौड़ व शहरी व्यस्तता के बीच दूर बसे परिजनों के आगमन की आस लगाए वृद्ध या आत्मीय पात्र की मनोदशा का सजीव वर्णन।</li>
            <li><strong>संवेदनशील संवाद:</strong> कठिन व प्रतिकूल परिस्थितियों में भी आशा, धैर्य और करुणा न खोना तथा अपनों के प्रति कर्तव्य-बोध जाग्रत रखना।</li>
            <li><strong>सामाजिक संदेश:</strong> भौतिक सफलता से कहीं बढ़कर पारिवारिक सान्निध्य, वृद्धजनों की सेवा और आपसी विश्वास का मूल्य है।</li>
          </ul>
        </div>

        <h2>2. व्याकरण-तालिका (सन्धि, समास, प्रत्यय, पर्यायः)</h2>
        <table>
          <thead>
            <tr>
              <th>पदम्</th>
              <th>विश्लेषणम्</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>प्रतीक्षा</td>
              <td>प्रति + ईक्षा (दीर्घ स्वर सन्धिः — इ + ई = ई)</td>
            </tr>
            <tr>
              <td>गन्तुम् / द्रष्टुम्</td>
              <td>गम् + तुमुन्; दृश् + तुमुन्</td>
            </tr>
            <tr>
              <td>दृष्ट्वा / आगत्य</td>
              <td>दृश् + क्त्वा; आ + गम् + ल्यप् (उपसर्ग युक्त होने से 'ल्यप्')</td>
            </tr>
            <tr>
              <td>परोपकारः</td>
              <td>परस्य उपकारः (षष्ठी तत्पुरुषः; गुण सन्धिः पर + उपकारः)</td>
            </tr>
            <tr>
              <td>प्रसन्नता</td>
              <td>प्रसन्न + तल् (भाववाचक तद्धित प्रत्ययः; 'ता' अन्तम्)</td>
            </tr>
          </tbody>
        </table>

        <h2>3. हल CBSE प्रश्नोत्तर</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — 'प्रतीक्षा' पाठ से वर्तमान युवा पीढ़ी को क्या प्रेरणा मिलती है?</span>
          <p><strong>उत्तर:</strong> युवा पीढ़ी को यह प्रेरणा मिलती है कि वे अपनी आजीविका व व्यस्तताओं के बावजूद अपने माता-पिता और बुजुर्गों के साथ संवाद, सेवा और समय साझा करना न भूलें, क्योंकि वृद्धजन धन से अधिक अपनों के स्नेह व उपस्थिति की प्रतीक्षा करते हैं।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — 'आगत्य' तथा 'प्रतीक्षा' पदयोः प्रकृति-प्रत्यय-सन्धिविभागं लिखत।</span>
          <p><strong>उत्तर:</strong> आगत्य = <strong>आ + गम् + ल्यप्</strong>; प्रतीक्षा = <strong>प्रति + ईक्षा</strong> (दीर्घ सन्धिः)।</p>
        </div>
        <h2>4. भाषिक-कार्यम् एवं परीक्षा टिप</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">परीक्षा-टिप्पणी</span>
          <ul>
            <li><strong>विभक्ति एवं वचन अभ्यासः:</strong> 'प्रतीक्षायाम्' (सप्तमी एकवचनम्), 'धैर्येण' (तृतीया एकवचनम्), 'परोपकाराय' (चतुर्थी एकवचनम्)।</li>
            <li><strong>विलोमपदानि:</strong> धैर्यम् &times; अधैर्यम्; आशा &times; निराशा; प्रसन्नता &times; खिन्नता।</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "प्रतीक्षा — संवेदना एवं व्याकरण अभ्यास कार्ड",
          description: "आधुनिक संस्कृत कथा का संदेश तथा दीर्घ सन्धि, तुमुन् व ल्यप् प्रत्यय अभ्यास।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — प्रतीक्षा</h2>
            <ul>
              <li><strong>प्रमुख मूल्य:</strong> धैर्य, संवेदना, पारिवारिक कर्तव्यनिष्ठा और वृद्ध-सम्मान।</li>
              <li><strong>व्याकरण:</strong> प्रतीक्षा = प्रति + ईक्षा (दीर्घ); गन्तुम् = गम् + तुमुन्; आगत्य = आ + गम् + ल्यप्।</li>
              <li><strong>तल् प्रत्यय:</strong> प्रसन्न + तल् = प्रसन्नता (स्त्रीलिंग)।</li>
            </ul>
          `,
        },
      ],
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
          text: "'आगत्य' तथा 'दृष्ट्वा' पदयोः विषये कानि वाक्यानि शुद्धानि सन्ति?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "आगत्य = आ + गम् + ल्यप् (उपसर्गपूर्वकत्वात् ल्यप्)" },
            { id: "b", text: "दृष्ट्वा = दृश् + क्त्वा ('देखकर')" },
            { id: "c", text: "उभौ अपि अव्ययपदे स्तः" },
            { id: "d", text: "आगत्य पदे तुमुन् प्रत्ययः अस्ति" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "क्त्वा और ल्यप् दोनों पूर्वकालिक क्रिया के अव्यय बनाते हैं; 'आगत्य' में ल्यप् है, तुमुन् नहीं (d असत्य)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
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
    {
      title: "संस्कृत-व्याकरणम् : सन्धि-समास-प्रत्यय-कारक-छन्दः परिचयः",
      description:
        "भास्वती भाग-1 सम्पूर्ण व्याकरण खण्ड — स्वर/व्यञ्जन/विसर्ग सन्धि, षड् समासाः, कृदन्त-तद्धित-स्त्री प्रत्ययाः, कारक-उपपद-विभक्तयः तथा छन्दो-ज्ञानम्।",
      htmlContent: `
        <h2>1. सन्धि-प्रकरणम् (स्वर, व्यञ्जन एवं विसर्ग सन्धयः)</h2>
        <table>
          <thead>
            <tr>
              <th>सन्धि-भेदः</th>
              <th>नियम-सूत्रम्</th>
              <th>उदाहरणानि</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>दीर्घ (अकः सवर्णे दीर्घः)</td>
              <td>अ/आ + अ/आ = आ; इ/ई + इ/ई = ई; उ/ऊ + उ/ऊ = ऊ</td>
              <td>राम + अयनम् = रामायणम्; प्रति + ईक्षा = प्रतीक्षा</td>
            </tr>
            <tr>
              <td>गुण (आद् गुणः)</td>
              <td>अ/आ + इ/ई = ए; + उ/ऊ = ओ; + ऋ = अर्</td>
              <td>पर + उपकारः = परोपकारः; महा + ऋषिः = महर्षिः</td>
            </tr>
            <tr>
              <td>वृद्धि (वृद्धिरेचि)</td>
              <td>अ/आ + ए/ऐ = ऐ; + ओ/औ = औ</td>
              <td>सदा + एव = सदैव; जल + ओघः = जलौघः</td>
            </tr>
            <tr>
              <td>यण् (इको यणचि)</td>
              <td>इ/ई &rarr; य्; उ/ऊ &rarr; व्; ऋ &rarr; र् (असमान स्वर परतः)</td>
              <td>यदि + अपि = यद्यपि; सु + आगतम् = स्वागतम्</td>
            </tr>
            <tr>
              <td>व्यञ्जन (जश्त्व / श्चुत्व)</td>
              <td>वर्गप्रथम &rarr; तृतीय (जश्त्व); स्/त-वर्ग &rarr; श्/च-वर्ग (श्चुत्व)</td>
              <td>वाक् + ईशः = वागीशः; सत् + चित् = सच्चित्</td>
            </tr>
            <tr>
              <td>विसर्ग (उत्व / रुत्व / सत्व)</td>
              <td>अः + अ/हश् &rarr; ओ; स्/र् परतः विसर्गस्य परिवर्तनम्</td>
              <td>कः + अपि = कोऽपि; रवेः + मयूखैः = रवेर्मयूखैः; नमः + ते = नमस्ते</td>
            </tr>
          </tbody>
        </table>

        <h2>2. समास-प्रकरणम् (षड् मुख्य समासाः)</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">समास पहचानने के सरल सूत्र</span>
          <ul>
            <li><strong>अव्ययीभावः (पूर्वपदप्रधानः):</strong> प्रथम पद अव्यय/उपसर्ग (<em>यथा, उप, अनु, प्रति, निर्</em>) &rarr; <em>यथाशक्ति</em> (शक्तिम् अनतिक्रम्य), <em>प्रत्येकम्</em> (एकम् एकं प्रति)।</li>
            <li><strong>तत्पुरुषः (उत्तरपदप्रधानः):</strong> विभक्ति चिह्न (द्वितीया से सप्तमी) का लोप &rarr; <em>राजपुरुषः</em> (राज्ञः पुरुषः), <em>दुर्गाध्यक्षः</em> (दुर्गस्य अध्यक्षः)।</li>
            <li><strong>कर्मधारयः:</strong> विशेषण-विशेष्य या उपमान-उपमेय &rarr; <em>नीलकमलम्</em> (नीलं कमलम्), <em>घनश्यामः</em> (घन इव श्यामः)।</li>
            <li><strong>द्विगुः:</strong> प्रथम पद संख्यावाचक (समूह अर्थ) &rarr; <em>पञ्चवटी</em> (पञ्चानां वटानां समाहारः), <em>त्रिलोकम्</em>।</li>
            <li><strong>द्वन्द्वः (उभयपदप्रधानः):</strong> 'च' का लोप &rarr; <em>रामलक्ष्मणौ</em> (रामः च लक्ष्मणः च), <em>मातापितरौ</em>।</li>
            <li><strong>बहुव्रीहिः (अन्यपदप्रधानः):</strong> दोनों पद मिलकर तीसरे का बोध कराएँ &rarr; <em>पीताम्बरः</em> (पीतम् अम्बरं यस्य सः — विष्णुः), <em>जितेन्द्रियः</em>।</li>
          </ul>
        </div>

        <h2>3. प्रत्यय, उपपद-विभक्ति (कारक) एवं छन्दः</h2>
        <table>
          <thead>
            <tr>
              <th>व्याकरण विषयः</th>
              <th>प्रमुख नियमाः एवं उदाहरणानि</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>कृदन्त प्रत्ययाः</strong></td>
              <td><strong>क्त्वा / ल्यप्</strong> ('कर'): <em>पठित्वा, आगत्य</em>; <strong>तुमुन्</strong> ('के लिए'): <em>गन्तुम्, दातुम्</em>; <strong>क्त / क्तवतु</strong> (भूतकालः): <em>गतः, श्रुतवान्</em>; <strong>शतृ / शानच्</strong> ('हुआ'): <em>पठन्, सेवमानः</em>; <strong>तव्यत् / अनीयर्</strong> ('चाहिए'): <em>पठितव्यम्, करणीयम्</em>।</td>
            </tr>
            <tr>
              <td><strong>तद्धित व स्त्री प्रत्ययाः</strong></td>
              <td><strong>मतुप्</strong> (<em>धनवान्, बुद्धिमान्</em>); <strong>त्व / तल्</strong> (<em>महत्त्वम्, प्रसन्नता</em>); <strong>टाप् / ङीप्</strong> (<em>अजा, नदी, कुमारी</em>)।</td>
            </tr>
            <tr>
              <td><strong>उपपद-विभक्तयः</strong></td>
              <td><strong>द्वितीया:</strong> अभिः/परितः/समया/निकषा/प्रति/विना; <strong>तृतीया:</strong> सह/साकम्/अलम्/हीने/अङ्गविकारः (अक्ष्णा काणः); <strong>चतुर्थी:</strong> नमः/स्वस्ति/स्वाहा/दा-रुच्/क्रुध्; <strong>पञ्चमी:</strong> बहिः/भी-रक्ष्/ऋते; <strong>षष्ठी:</strong> उपरि/अधः/पुरतः/पृष्ठतः; <strong>सप्तमी:</strong> स्निह्/विश्वस्/कुशलः/निर्धारणे।</td>
            </tr>
            <tr>
              <td><strong>प्रमुख छन्दांसि</strong></td>
              <td><strong>अनुष्टुप्</strong> (8 अक्षर प्रति पाद, 32 कुल); <strong>इन्द्रवज्रा / उपेन्द्रवज्रा / उपजाति</strong> (11 अक्षर); <strong>वसन्ततिलका</strong> (14 अक्षर); <strong>मालिनी</strong> (15 अक्षर); <strong>शार्दूलविक्रीडितम्</strong> (19 अक्षर)।</td>
            </tr>
          </tbody>
        </table>

        <h2>4. हल व्याकरण अभ्यासः</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 1 — उपपद-विभक्ति-शुद्धिः</span>
          <p>(क) <em>गणेशं नमः</em> (अशुद्धम्) &rarr; <strong>गणेशाय नमः</strong> ('नमः' योगे चतुर्थी विभक्तिः)।<br>
          (ख) <em>ग्रामस्य परितः वृक्षाः सन्ति</em> (अशुद्धम्) &rarr; <strong>ग्रामं परितः वृक्षाः सन्ति</strong> ('परितः' योगे द्वितीया)।<br>
          (ग) <em>रामेण सह सीता गच्छति</em> &rarr; शुद्धम् ('सह' योगे तृतीया)।</p>
        </div>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">हल प्रश्न 2 — 'यथाशक्ति' तथा 'नीलकण्ठः' पदयोः समास-विग्रहः</span>
          <p><strong>यथाशक्ति:</strong> शक्तिम् अनतिक्रम्य (अव्ययीभावः)।<br>
          <strong>नीलकण्ठः:</strong> नीलः कण्ठः यस्य सः — शिवः (बहुव्रीहिः)।</p>
        </div>
      `,
      extraNotes: [
        {
          title: "संस्कृत-व्याकरणम् — सन्धि, समास एवं उपपद-विभक्ति कार्ड",
          description: "तुरंत पुनरावृत्ति हेतु सन्धि सूत्र, 6 समास भेद, प्रत्यय तथा कारक-उपपद विभक्तियाँ।",
          htmlContent: `
            <h2>त्वरित पुनरावृत्ति — संस्कृत व्याकरणम्</h2>
            <ul>
              <li><strong>उपपद-विभक्ति:</strong> प्रति/परितः = 2; सह/अलम्(रोकना) = 3; नमः/स्वाहा/रुच् = 4; बहिः/भी = 5; स्निह्/विश्वस् = 7।</li>
              <li><strong>समास:</strong> पूर्व-अव्यय (अव्ययीभाव), संख्या-समूह (द्विगु), अन्य-अर्थ (बहुव्रीहि), 'च' (द्वन्द्व)।</li>
              <li><strong>छन्द अक्षर:</strong> अनुष्टुप् (8), इन्द्रवज्रा (11), वसन्ततिलका (14), मालिनी (15), शार्दूलविक्रीडितम् (19)।</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "'गणेशाय नमः' अत्र 'नमः' इति पदस्य योगे का विभक्तिः प्रयुक्ता अस्ति?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "द्वितीया विभक्तिः" },
            { id: "b", text: "तृतीया विभक्तिः" },
            { id: "c", text: "चतुर्थी विभक्तिः" },
            { id: "d", text: "सप्तमी विभक्तिः" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'नमःस्वस्तिस्वाहास्वधालंवषड्योगाच्च' सूत्रानुसार 'नमः' के योग में चतुर्थी विभक्ति होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "'यथाशक्ति' तथा 'पीताम्बरः (विष्णुः)' पदेषु क्रमशः कौ समासौ स्तः?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "अव्ययीभावः तथा बहुव्रीहिः" },
            { id: "b", text: "द्विगुः तथा द्वन्द्वः" },
            { id: "c", text: "तत्पुरुषः तथा कर्मधारयः" },
            { id: "d", text: "द्वन्द्वः तथा तत्पुरुषः" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0,
          explanation:
            "'यथाशक्ति' (शक्तिम् अनतिक्रम्य) पूर्वपद अव्यय होने से अव्ययीभाव समास है, और 'पीताम्बरः' (पीतम् अम्बरं यस्य सः — विष्णुः) अन्यपदप्रधान होने से बहुव्रीहि समास है।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "निम्नलिखितेषु कानि सन्धि-पदानि शुद्धानि सन्ति?",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "यदि + अपि = यद्यपि (यण् सन्धिः)" },
            { id: "b", text: "पर + उपकारः = परोपकारः (गुण सन्धिः)" },
            { id: "c", text: "नमः + ते = नमस्ते (विसर्ग सत्व सन्धिः)" },
            { id: "d", text: "सदा + एव = सदेव (गुण सन्धिः)" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0,
          explanation:
            "सदा + एव = सदैव (आ + ए = ऐ — वृद्धि सन्धिः होती है; 'सदेव' अशुद्ध है, अतः d असत्य)।",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "सही या गलत: 'सह' (साथ) अव्यय के योग में सदैव तृतीया विभक्ति (जैसे—रामेण सह) प्रयुक्त होती है।",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "सही" },
            { id: "false", text: "गलत" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "सही। 'सहयुक्तेऽप्रधाने' सूत्र से सह, साकम्, सार्धम्, समम् के योग में तृतीया विभक्ति होती है।",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
      ],
    },
  ],
};
