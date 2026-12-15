import type { SeedSubjectSpec } from "../../lib/seed-runner";
import { DIFFICULTY_LEVELS, QUESTION_TYPES } from "@/constants/roles";

export const CLASS9_ENGLISH: SeedSubjectSpec = {
  name: "English",
  description:
    "Kaveri (NCERT 2026–27, NCF-SE) — 8 thematic units comprising 8 prose lessons and 8 poems exploring lifelong learning, heritage, craft, ecology, family bonds, empathy, music, language, and perseverance, integrated with Class 9 grammar and writing skills.",
  books: [
    {
      title: "Class 9 Kaveri — Literature Analysis, Poetic Devices & Grammar Handbook",
      author: "EduPulse English Faculty",
      publisher: "EduPulse NCERT Study Series",
      language: "English",
      description:
        "Complete downloadable reference covering plot summaries, stanza explanations, character sketches, poetic devices, vocabulary, and CBSE Class 9 integrated grammar & writing formats across all 16 chapters of Kaveri.",
      fileName: "class9-kaveri-english-handbook.pdf",
      allowDownload: true,
      isRestricted: false,
      sections: [
        {
          heading: "Term I: Units 1–4 (Ch. 1 - 8 — Learning, Craft, Ecology & Family)",
          lines: [
            "1. How I Taught My Grandmother to Read (Sudha Murty): Determination of Krishtakka (Avva) at age 62; Kashi Yatre parallel; guru-shishya respect.",
            "2. Bharat Our Land (Subramania Bharati): Patriotic celebration of Himalayas, Ganga, Upanishads, unity and resilience.",
            "3. The Pot Maker (Temsula Ao): Sentila's apprenticeship in Naga pottery; dignity of labour, tradition vs modernity.",
            "4. Gifts of Grace (Poem): Honouring artisans, farmers, teachers, builders—every honest vocation sustains society.",
            "5. Winds of Change (Prose): Ecological awareness, climate shifts, and community resilience.",
            "6. Canvas of Soil (Poem): Earth as a living artwork painted by roots, rain, and farmers' hands.",
            "7. Vitamin-M (Asha Nehemiah): Humorous tale on family warmth, money-obsession satire, and true emotional wealth.",
            "8. I Cannot Remember My Mother (Rabindranath Tagore): Sensory nostalgia—music, shiuli flower scent, and serene evening sky.",
          ],
        },
        {
          heading: "Term II: Units 5–8 (Ch. 9 - 16 — Inclusion, Music, Words & Dreams)",
          lines: [
            "9. The World of Limitless Possibilities (Prose): Overcoming physical or social barriers through inclusive innovation and grit.",
            "10. Nine Gold Medals (David Roth): Special Olympics race where eight athletes halt to lift a fallen runner—true sportsmanship.",
            "11. Twin Melodies (Prose): Harmony across diverse musical traditions, discipline, and shared cultural expression.",
            "12. A Friend Found in Music (Poem): Music as steadfast solace and bridge across loneliness.",
            "13. Carrier of Words (Prose): Power of letters, postal/storytelling bridges, and preserving human memory.",
            "14. Words (Poem): Words as sharp blades or healing balm—choosing speech with empathy and precision.",
            "15. Follow That Dream (Prose): Vision, discipline, overcoming setbacks, and purposeful ambition.",
            "16. Believe in Yourself (Poem): Self-confidence, quiet courage, and resilience against doubt.",
          ],
        },
        {
          heading: "Class 9 Integrated Grammar & Writing Skills Summary",
          lines: [
            "Grammar: Subject-Verb Concord, Tenses, Modals, Determiners, Passive Voice, Reported Speech, Clauses.",
            "Writing: Formal Letter (Editor/Complaint), Diary Entry, Descriptive & Analytical Paragraph, Story Writing.",
          ],
        },
      ],
    },
  ],
  unitTests: [
    {
      title: "Class 9 English — Kaveri Term I Assessment (Ch. 1–8)",
      description:
        "Comprehensive literature, poetic devices, and grammar evaluation covering Units 1 to 4 (Ch. 1–8).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "How I Taught My Grandmother to Read",
        "Bharat Our Land",
        "The Pot Maker",
        "Gifts of Grace: Honouring Our Vocations",
        "Winds of Change",
        "Canvas of Soil",
        "Vitamin-M",
        "I Cannot Remember My Mother",
      ],
    },
    {
      title: "Class 9 English — Kaveri Term II Assessment (Ch. 9–16)",
      description:
        "Comprehensive literature, poetic devices, and grammar evaluation covering Units 5 to 8 (Ch. 9–16).",
      durationMinutes: 45,
      maxAttempts: 3,
      enableNegativeMarking: true,
      chapterTitles: [
        "The World of Limitless Possibilities",
        "Nine Gold Medals",
        "Twin Melodies",
        "A Friend Found in Music",
        "Carrier of Words",
        "Words",
        "Follow That Dream",
        "Believe in Yourself",
        "Integrated Grammar & Creative Writing",
      ],
    },
  ],
  chapters: [
    {
      title: "How I Taught My Grandmother to Read",
      description:
        "Unit 1, Prose (Sudha Murty) — Lifelong learning, determination of Krishtakka (Avva), independence through literacy, and teacher-student respect.",
      htmlContent: `
        <h2>1. Author Context & Narrative Summary</h2>
        <p>Written in warm, autobiographical prose by <strong>Sudha Murty</strong>, this story recounts how a twelve-year-old girl in rural Karnataka becomes the teacher of her 62-year-old grandmother, <strong>Krishtakka (Avva)</strong>. Every Wednesday, the young narrator read aloud the serialised Kannada novel <em>Kashi Yatre</em> by Triveni—about an elderly woman who sacrifices her savings for an orphan girl's wedding instead of visiting Kashi. When the narrator leaves for a wedding and misses a week, Avva weeps at her helplessness in not being able to read the magazine herself, sets a strict deadline of <strong>Saraswati Pooja during Dassara</strong>, and masters the Kannada alphabet through tireless discipline.</p>

        <h2>2. Themes, Character Analysis & Literary Values</h2>
        <table>
          <thead>
            <tr>
              <th>Character / Element</th>
              <th>Key Traits &amp; Evidence</th>
              <th>Thematic Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Krishtakka (Avva)</strong></td>
              <td>62 years old, unlettered due to early marriage, intelligent, proud yet humble, fiercely determined</td>
              <td>Proves <strong>age is never a barrier</strong> to education; refuses dependency ("I felt so dependent and helpless").</td>
            </tr>
            <tr>
              <td><strong>The Narrator (Sudha)</strong></td>
              <td>Compassionate, observant, patient tutor; initially teases Avva gently, then honours her resolve</td>
              <td>Illustrates mutual joy of teaching; learns humility when Avva touches her feet.</td>
            </tr>
            <tr>
              <td><strong><em>Kashi Yatre</em> Parallel</strong></td>
              <td>Protagonist values serving a living orphan above ritual pilgrimage</td>
              <td>Mirrors real-world ethics and connects literature to personal empowerment.</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">The Turning Point — Role Reversal & Guru-Shishya Tradition</span>
          <p>On Saraswati Pooja day, Sudha gifts Avva a copy of <em>Kashi Yatre</em>. Avva reads the title independently and immediately bends down to <strong>touch the feet of her 12-year-old granddaughter</strong>—explaining that she is honouring not her grandchild, but her <em>Guru</em> who gave her the gift of literacy. Sudha returns the namaskara in mutual reverence.</p>
        </div>

        <h2>3. Integrated Grammar & Vocabulary Box</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Grammar Focus: Reported Speech & Past Perfect Tense</span>
          <ul>
            <li><strong>Direct:</strong> Grandmother said, "I have decided to learn the Kannada alphabet from tomorrow."</li>
            <li><strong>Reported:</strong> Grandmother said that she <strong>had decided</strong> to learn the Kannada alphabet from the <strong>next day</strong>.</li>
            <li><strong>Key Vocabulary:</strong> <em>ardent</em> (passionate), <em>protagonist</em> (central character), <em>salvation</em> (spiritual liberation), <em>illiterate</em> (unable to read or write).</li>
          </ul>
        </div>

        <h2>4. Solved Extract & Exam Questions</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 (Extract Analysis) — Why Did Avva Cry When Sudha Returned?</span>
          <p><strong>Question:</strong> "For a good cause if you are determined, you can overcome any obstacle." Explain the emotional crisis that triggered Avva's resolve.</p>
          <p><strong>Answer:</strong> During Sudha's week-long absence at a neighbouring village wedding, the weekly <em>Karamaveera</em> magazine arrived. Though Avva rubbed her hands lovingly over the printed pages, she could not decipher a single letter and felt ashamed to ask village strangers to read it aloud. That painful sense of helplessness ignited her iron resolve to become literate before Dassara.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why Did Avva Never Go to School as a Child?</span>
          <p><strong>Answer:</strong> Avva lost her mother young, and her busy father remarried. In her era, formal schooling for rural girls was considered unnecessary; she was married off early and spent decades raising children and grandchildren—only realising late in life that literacy equals dignity and independence.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Diary Entry Writing Practice</span>
          <p><strong>Prompt:</strong> Write a short diary entry as Sudha on Saraswati Pooja evening. <em>Key Points:</em> Express initial surprise when Avva touched your feet, pride at her reading <em>Kashi Yatre</em> fluently in a few months, and the lifelong lesson that genuine willpower conquers age.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <ul>
            <li>Do NOT confuse <strong>Triveni</strong> (the author of <em>Kashi Yatre</em>) with <strong>Sudha Murty</strong> (the author of the chapter) or <strong>Krishtakka</strong> (the grandmother)!</li>
            <li>Always emphasise that touching Sudha's feet broke conventional age hierarchy strictly to honour the <em>teacher (Guru)</em>, not to diminish elders.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "How I Taught My Grandmother to Read — Revision & Writing Guide",
          description: "Quick character traits, quotes, and diary/letter exam tips.",
          htmlContent: `
            <h2>Quick Revision Notes</h2>
            <ul>
              <li><strong>Magazine &amp; Novel:</strong> <em>Karamaveera</em> weekly; <em>Kashi Yatre</em> by Triveni.</li>
              <li><strong>Deadline:</strong> Saraswati Pooja day during Dassara.</li>
              <li><strong>Core Message:</strong> Literacy is freedom; true respect belongs to knowledge and perseverance.</li>
            </ul>
          `,
        },
      ],
      questions: [
        {
          text: "Why did Krishtakka feel helpless while her granddaughter was away at a wedding?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She lost her spectacles" },
            { id: "b", text: "The weekly magazine Karamaveera arrived, and she could not read the next episode of Kashi Yatre herself" },
            { id: "c", text: "She forgot how to cook for the family" },
            { id: "d", text: "The postal service stopped delivering newspapers" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Avva eagerly awaited each Wednesday's episode of Kashi Yatre, and her inability to read the printed Kannada text alone during Sudha's absence made her weep at her dependency.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why did Avva touch twelve-year-old Sudha's feet on Saraswati Pooja day?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "To ask for pocket money" },
            { id: "b", text: "To honour Sudha as her Guru who taught her to read independently" },
            { id: "c", text: "Because she slipped on the floor" },
            { id: "d", text: "As part of a wedding ritual" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Avva explained that Indian scriptures teach us to respect our teacher regardless of age or gender, so she bowed to her young Guru.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the novel Kashi Yatre, the old lady spent all her savings on her own pilgrimage to Kashi and refused to help the orphan girl.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The protagonist sacrificed her lifelong dream of visiting Kashi to fund the orphan girl's marriage, believing helping a person in need brings greater merit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL themes strongly highlighted in Sudha Murty's story:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Education and literacy know no age barrier" },
            { id: "b", text: "Self-reliance brings confidence and dignity" },
            { id: "c", text: "Reverence for the teacher transcends age" },
            { id: "d", text: "Modern technology makes printed books obsolete" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Lifelong learning, independence through literacy, and gratitude toward one's teacher are the core themes of the story.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Who authored the serialised Kannada novel 'Kashi Yatre' that Krishtakka eagerly listened to in the weekly magazine Karamaveera?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Subramania Bharati" },
            { id: "b", text: "Asha Nehemiah" },
            { id: "c", text: "Triveni" },
            { id: "d", text: "Temsula Ao" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Triveni wrote the popular Kannada novel Kashi Yatre; Sudha Murty authored this autobiographical chapter about her grandmother Krishtakka (Avva).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the accurate Reported Speech conversion of: Grandmother said, 'I have decided to learn the Kannada alphabet from tomorrow.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Grandmother said that she had decided to learn the Kannada alphabet from the next day." },
            { id: "b", text: "Grandmother said that she has decided to learn the Kannada alphabet from tomorrow." },
            { id: "c", text: "Grandmother told that I had decided to learn the Kannada alphabet from the previous day." },
            { id: "d", text: "Grandmother asked whether she had decided to learn the Kannada alphabet from the next day." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "With a past reporting verb ('said'), 'I' shifts to 'she', Present Perfect ('have decided') backshifts to Past Perfect ('had decided'), and 'tomorrow' becomes 'the next day'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Avva set herself a firm deadline of Saraswati Pooja during Dassara to master the Kannada alphabet. Reason (R): She wanted to end her embarrassing helplessness of relying on strangers when her granddaughter was away and celebrate literacy on a day honouring learning.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Feeling helpless when Karamaveera arrived during Sudha's absence sparked Avva's determination to become an independent reader by Saraswati Pooja.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Krishtakka had missed formal schooling in her childhood mainly because she lost her mother young and rural girls' education was not prioritised then.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. After losing her mother early and her busy father remarrying, she was married off young without formal schooling.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate story details and character actions from 'How I Taught My Grandmother to Read':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "While Sudha was away, Avva rubbed her hands lovingly over Karamaveera in silent frustration" },
            { id: "b", text: "In Kashi Yatre, the protagonist donated her pilgrimage savings so an orphan girl could marry" },
            { id: "c", text: "Sudha harshly mocked Avva and refused to teach her unless paid fees" },
            { id: "d", text: "Sudha returned Avva's namaskara with deep respect on Saraswati Pooja day" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and d accurately capture Sudha Murty's narrative; Sudha only teased Avva gently at first and tutored her patiently with affection.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Bharat Our Land",
      description:
        "Unit 1, Poem (Subramania Bharati) — Patriotic lyric celebrating India's towering Himalayas, sacred rivers, spiritual wisdom, unity, and national pride.",
      htmlContent: `
        <h2>1. Poet & Context: Mahakavi Subramania Bharati</h2>
        <p><strong>Subramania Bharati</strong> (1882–1921), the fiery Tamil nationalist poet and freedom visionary, composed <em>Engal Bharatham</em> (translated as <em>Bharat Our Land</em>) to awaken pride, courage, and unity during India's freedom struggle. Rather than glorifying conquest, Bharati praises India's natural majesty, intellectual heritage, and spiritual resilience.</p>

        <h2>2. Stanza-Wise Literary Analysis</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Central Imagery & Progression</span>
          <ul>
            <li><strong>Nature's Crown &amp; Lifeblood:</strong> The poem opens with the snowy, peerless <strong>Himalayas</strong> guarding the north and the generous, fertile <strong>Ganga</strong> nourishing millions—symbolising purity, abundance, and timeless endurance.</li>
            <li><strong>Wisdom &amp; Scriptures:</strong> Celebrates the sacred <strong>Upanishads</strong> and sages who meditated on truth, placing philosophical inquiry above mere material greed.</li>
            <li><strong>Heroic Resolve &amp; Fraternity:</strong> Calls Bharat an ancient yet ever-renewing motherland whose diverse sons and daughters stand peerless when united beyond narrow divisions.</li>
          </ul>
        </div>

        <h2>3. Poetic Devices & Grammar Integration</h2>
        <table>
          <thead>
            <tr>
              <th>Poetic Device</th>
              <th>Example / Pattern in Poem</th>
              <th>Literary Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Personification</strong></td>
              <td>Treating Bharat as a nurturing mother; mighty Himalayas as sentinel</td>
              <td>Creates deep emotional intimacy and filial devotion toward the nation</td>
            </tr>
            <tr>
              <td><strong>Refrain / Repetition</strong></td>
              <td>Repeated celebration of "peerless / none to match her"</td>
              <td>Builds musical cadence and patriotic conviction</td>
            </tr>
            <tr>
              <td><strong>Imagery (Visual &amp; Tactile)</strong></td>
              <td>Snow-crowned peaks, flowing sacred rivers, golden sunlit plains</td>
              <td>Paints a vivid panorama from north to south</td>
            </tr>
            <tr>
              <td><strong>Rhetorical Question</strong></td>
              <td>"Is there another land on earth to equal ours?"</td>
              <td>Emphasises uniqueness far stronger than a plain statement</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-violet">
          <span class="note-box-title">Grammar Focus: Superlative Degree & Rhetorical Transformation</span>
          <p>Notice how patriotic poetry uses superlatives and rhetorical questions: <em>"Can any mountain rival the Himalayas?"</em> transforms in assertive prose to <em>"No mountain can rival the Himalayas."</em> Watch subject-verb agreement with collective/proper geography nouns (<em>"The Himalayas stand..."</em> plural vs <em>"India is..."</em> singular).</p>
        </div>

        <h2>4. Solved Comprehension & Literary Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Dual Heritage Highlighted by Bharati</span>
          <p><strong>Question:</strong> How does Bharati balance India's physical geography with its cultural/spiritual achievements?</p>
          <p><strong>Answer:</strong> He pairs natural landmarks—the lofty snow-clad Himalayas and generous rivers like the Ganga—with intellectual treasures like the Upanishads, fearless sages, and noble heroes, showing that a nation's greatness rests on both nature's bounty and ethical wisdom.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Message for Modern Youth</span>
          <p><strong>Answer:</strong> Bharati urges young citizens not to rest passively on past glory, but to shed fear, cultivate knowledge and unity across linguistic and regional boundaries, and uphold Bharat's peerless dignity.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Identifying Tone & Mood</span>
          <p><strong>Answer:</strong> The poem's tone is <strong>reverent, celebratory, and inspiring</strong>, blending lyrical gratitude with an invigorating call for national self-respect.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Do not portray Bharati's patriotism as hostility toward other nations; his pride celebrates India's spiritual openness, learning, and natural beauty as gifts to the world.</p>
        </div>
      `,
      questions: [
        {
          text: "Which geographical features does Subramania Bharati highlight first as symbols of India's grandeur and nourishment?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The Alps and the Amazon" },
            { id: "b", text: "The Himalayas and the river Ganga" },
            { id: "c", text: "The Sahara and the Nile" },
            { id: "d", text: "The Rockies and the Mississippi" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Bharati celebrates the mighty Himalayas as India's northern sentinel and the sacred Ganga as its life-giving river.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Why does the poet ask rhetorical questions such as whether any other land can equal Bharat?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because he is genuinely unsure about world geography" },
            { id: "b", text: "To emphatically assert Bharat's unmatched spiritual and natural richness" },
            { id: "c", text: "To criticise Indian rivers" },
            { id: "d", text: "To create suspense for a mystery plot" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Rhetorical questions are poetic devices used for forceful emphasis rather than to elicit factual answers.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Subramania Bharati originally wrote patriotic poetry in Tamil during India's freedom movement.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Mahakavi Subramania Bharati was a pioneering modern Tamil poet and freedom visionary.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL elements celebrated in 'Bharat Our Land':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Majestic natural landmarks like the Himalayas and fertile rivers" },
            { id: "b", text: "Ancient philosophical wisdom such as the Upanishads" },
            { id: "c", text: "Courage, unity, and national self-respect" },
            { id: "d", text: "Isolationism and rejection of all learning" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Bharati celebrates India's geography, spiritual/philosophical heritage, and courageous unity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which poetic device does Subramania Bharati use when portraying Bharat as a nurturing mother and the Himalayas as a protective guardian?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Onomatopoeia" },
            { id: "b", text: "Oxymoron" },
            { id: "c", text: "Pun" },
            { id: "d", text: "Personification" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Endowing the nation and mountains with human maternal care and sentinel vigilance is Personification, deepening emotional attachment.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Transform the poetic rhetorical question into an assertive prose sentence without altering its meaning: 'Can any mountain rival the snowy Himalayas?'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "No mountain can rival the snowy Himalayas." },
            { id: "b", text: "Every mountain easily rivals the snowy Himalayas." },
            { id: "c", text: "Some snowy mountains surpass the Himalayas." },
            { id: "d", text: "The Himalayas cannot rival smaller hills." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "An affirmative-looking rhetorical question ('Can any...?') implies an emphatic negative assertion ('No mountain can rival...').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Subramania Bharati's patriotic pride in 'Bharat Our Land' encourages isolationism and hostility toward other countries. Reason (R): The poem focuses on celebrating India's towering Himalayas, sacred rivers, Upanishadic wisdom, and internal unity rather than glorifying conquest.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Assertion A is false—Bharati's nationalism celebrates spiritual openness, knowledge, and natural heritage without preaching hatred toward other lands; Reason R is true.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In 'Bharat Our Land', the Upanishads and ancient sages represent India's enduring intellectual and spiritual wisdom.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Bharati pairs India's physical landmarks with its philosophical heritage of the Upanishads and fearless truth-seekers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate statements regarding the poetry and grammar points in 'Bharat Our Land':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The poem was originally composed in Tamil as Engal Bharatham by Mahakavi Subramania Bharati" },
            { id: "b", text: "Refrain and repetition of Bharat's peerless stature build musical cadence" },
            { id: "c", text: "Visual imagery stretches across snow-clad mountains, flowing rivers, and sunlit plains" },
            { id: "d", text: "In subject-verb concord, 'The Himalayas is standing tall' is preferred over 'The Himalayas stand tall'" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate. Plural mountain-range names like 'The Himalayas' take plural verbs ('The Himalayas stand...').",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The Pot Maker",
      description:
        "Unit 2, Prose (Temsula Ao) — Naga village tradition of handmade pottery, Sentila's patient apprenticeship under her mother Arenla, dignity of labour, and passing living craft across generations.",
      htmlContent: `
        <h2>1. Author & Cultural Setting: Temsula Ao's Nagaland</h2>
        <p><strong>Temsula Ao</strong>, celebrated Padma Shri writer from Nagaland, portrays traditional Naga village life with warmth and nuance. In <em>The Pot Maker</em>, young <strong>Sentila</strong> yearns to master the sacred, seasonal art of hand-moulding clay pots—even though her mother <strong>Arenla</strong> initially discourages her because pottery is back-breaking work with modest earnings, fearing her daughter will miss modern opportunities.</p>

        <h2>2. Plot Progression & Character Sketches</h2>
        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>Role &amp; Inner Conflict</th>
              <th>Growth &amp; Resolution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sentila</strong></td>
              <td>Young, observant, determined; secretly practises clay-kneading and shaping while watching elders</td>
              <td>Proves true talent during the village pottery season; transforms craft from drudgery into joyful heritage.</td>
            </tr>
            <tr>
              <td><strong>Arenla</strong> (Mother)</td>
              <td>Master pot-maker who knows blistered hands and smoke of open-pit firing; wants an easier life for Sentila</td>
              <td>Realises Sentila's genuine passion; proudly passes on family wisdom and blessing ("craft lives in willing hands").</td>
            </tr>
            <tr>
              <td><strong>Village Elders</strong></td>
              <td>Custodians of clan clay-pits and seasonal firing rituals</td>
              <td>Affirm the continuity of indigenous ecological craft without pottery wheels.</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Theme — Dignity of Labour & Heritage Continuity</span>
          <p>The story challenges urban stereotypes that look down on manual artisanship. Handmade pottery requires acute tactile skill, geological knowledge of clay tempering, patience during sun-drying, and mastery of firing temperature—making the artisan both scientist and artist!</p>
        </div>

        <h2>3. Integrated Grammar & Vocabulary Focus</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Grammar: Modals of Advice, Obligation & Ability</span>
          <ul>
            <li><em>"You <strong>should</strong> focus on schooling,"</em> Arenla advised (advice).</li>
            <li><em>"Sentila <strong>could</strong> shape a symmetrical rim without a wheel"</em> (past ability).</li>
            <li><em>"Traditional skills <strong>must</strong> not vanish in haste"</em> (strong obligation).</li>
            <li><strong>Vocabulary:</strong> <em>apprentice</em> (learner under master), <em>malleable</em> (easily shaped), <em>kiln/hearth</em> (firing pit), <em>vocation</em> (calling/craft).</li>
          </ul>
        </div>

        <h2>4. Solved Comprehension & Extract Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Did Arenla Initially Resist Teaching Sentila?</span>
          <p><strong>Answer:</strong> Arenla's resistance stemmed not from selfishness, but from maternal love. Knowing how exhausting clay digging, pounding, shaping, and firing were—and how little cash pots fetched—she hoped her daughter would pursue easier, more lucrative paths.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — How Did Sentila Win Her Mother's Approval?</span>
          <p><strong>Answer:</strong> Instead of rebelling loudly, Sentila watched quietly, collected leftover clay, practised shaping tiny vessels with patience, and demonstrated natural rhythm and respect for every stage of preparation—convincing Arenla that her calling was genuine.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Balancing Tradition and Modernity</span>
          <p><strong>Answer:</strong> Temsula Ao suggests modernity should not erase indigenous crafts; when chosen freely with pride, traditional skills provide sustainable livelihoods, cultural identity, and ecological harmony.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Note that traditional Naga pottery in this story is sculpted <strong>by hand</strong> (using beaters and paddles) rather than on a mechanical potter's wheel—mention this cultural detail in long answers!</p>
        </div>
      `,
      questions: [
        {
          text: "Why was Arenla initially reluctant to teach her daughter Sentila the art of pot-making?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She feared Sentila would sell pots for a higher price than hers" },
            { id: "b", text: "She knew pottery was physically exhausting and poorly paid, and wanted an easier future for Sentila" },
            { id: "c", text: "Village rules forbade women from making pots" },
            { id: "d", text: "Clay was completely unavailable near their village" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Arenla loved her daughter and wished to spare her the toil and meagre financial returns of traditional pottery.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What core value does Temsula Ao uphold through Sentila's persistence in 'The Pot Maker'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Contempt for manual work" },
            { id: "b", text: "Dignity of labour and preservation of living indigenous crafts" },
            { id: "c", text: "Superiority of plastic utensils over clay" },
            { id: "d", text: "Disobeying village elders at every opportunity" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Sentila's dedication honours manual craftsmanship, patience, and intergenerational continuity.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Sentila gave up learning pottery forever as soon as her mother refused to teach her.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Sentila quietly observed, practised independently with leftover clay, and won her mother's wholehearted blessing.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about 'The Pot Maker':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "It is set in a traditional Naga village by writer Temsula Ao" },
            { id: "b", text: "Pottery requires careful selection, kneading, shaping, drying, and firing of clay" },
            { id: "c", text: "Arenla eventually recognises Sentila's genuine passion and accepts her as apprentice" },
            { id: "d", text: "The story argues all traditional crafts should be abandoned immediately" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c accurately reflect the setting, craft process, and emotional resolution of the story.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How are traditional Naga earthen pots crafted by Arenla and Sentila in Temsula Ao's story 'The Pot Maker'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Printed with 3D ceramic printers" },
            { id: "b", text: "Spun exclusively on electric motorised potter's wheels" },
            { id: "c", text: "Sculpted entirely by hand using wooden beaters and paddles without a potter's wheel" },
            { id: "d", text: "Cast inside imported metal moulds" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A distinctive cultural detail of this Naga village tradition is hand-building and shaping clay vessels with beaters and paddles rather than a wheel.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the sentence where the modal verb correctly expresses past ability as illustrated in the chapter:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sentila must shaped a symmetrical rim yesterday." },
            { id: "b", text: "Even without a wheel, Sentila could shape a symmetrical rim patiently." },
            { id: "c", text: "Sentila should to practice clay kneading daily." },
            { id: "d", text: "Sentila mayed shape a clay pot last season." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Could' followed by the base verb ('shape') expresses past ability; 'must shaped', 'should to', and 'mayed' are ungrammatical.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: Rather than arguing loudly with her mother's refusal, Sentila observed elders silently, collected leftover clay, and practised shaping vessels until the village pottery season arrived. What did this quiet dedication prove to Arenla?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "That Sentila wanted to leave the village immediately" },
            { id: "b", text: "That clay was too soft for making sturdy vessels" },
            { id: "c", text: "That Sentila was merely avoiding school homework" },
            { id: "d", text: "That Sentila possessed natural rhythm, endurance, and a genuine calling worth passing family wisdom to" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Watching Sentila's patience and natural grace convinced Arenla that the craft would live meaningfully in willing hands.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In 'The Pot Maker', Arenla initially discouraged Sentila out of selfishness because she feared competition in the local market.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Arenla acted out of maternal love—knowing the blistered hands, smoke, and low pay of pottery, she wished an easier path for Sentila.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate insights from Temsula Ao's 'The Pot Maker':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Handmade pottery blends artistic form with practical knowledge of clay tempering, sun-drying, and firing" },
            { id: "b", text: "Village elders act as custodians of clan clay-pits and seasonal pottery traditions" },
            { id: "c", text: "The story argues that manual artisans deserve far less respect than office clerks" },
            { id: "d", text: "When embraced with pride, traditional skills nourish both sustainable livelihoods and cultural identity" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and d align with the story's celebration of indigenous craft and dignity of labour; option c contradicts its core message.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Gifts of Grace: Honouring Our Vocations",
      description:
        "Unit 2, Poem — Lyrical tribute to everyday workers, artisans, farmers, healers, and teachers whose silent vocations sustain human civilisation.",
      htmlContent: `
        <h2>1. Theme & Literary Context</h2>
        <p>Paired directly with <em>The Pot Maker</em> in Unit 2, <em>Gifts of Grace: Honouring Our Vocations</em> shifts the poetic spotlight away from kings and generals to the <strong>unsung builders of everyday life</strong>—the farmer tilling dawn soil, the weaver at the loom, the potter shaping vessels, the teacher lighting young minds, and the caregiver tending the sick. Every honest vocation is portrayed as a <strong>sacred gift of grace</strong>.</p>

        <h2>2. Poetic Devices & Structural Analysis</h2>
        <table>
          <thead>
            <tr>
              <th>Device</th>
              <th>Textual Pattern</th>
              <th>Purpose in the Poem</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Anaphora / Parallelism</strong></td>
              <td>Repeated tribute lines ("Blessed be the hands that...")</td>
              <td>Elevates routine physical work into dignified liturgical praise</td>
            </tr>
            <tr>
              <td><strong>Metaphor</strong></td>
              <td>Ordinary labour described as "gifts of grace" / "silent prayers"</td>
              <td>Breaks the false divide between intellectual status and manual toil</td>
            </tr>
            <tr>
              <td><strong>Sensory Imagery</strong></td>
              <td>Sweat on brow, rhythmic loom, warm earthen bread, ink-stained fingers</td>
              <td>Makes unseen effort tangible and respected by the reader</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Philosophical Connection — Gandhian & Tagorean Ideal of Work</span>
          <p>Like Rabindranath Tagore's <em>"Leave this chanting and singing... He is there where the tiller is tilling the hard ground"</em>, the poem reminds students that true spirituality and nation-building reside in honest, service-minded work.</p>
        </div>

        <h2>3. Integrated Grammar: Active vs Passive Voice</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Voice Transformation Practice</span>
          <ul>
            <li><strong>Active:</strong> Honest artisans sustain every thriving community.</li>
            <li><strong>Passive:</strong> Every thriving community <strong>is sustained by</strong> honest artisans.</li>
            <li><strong>Rule:</strong> Swap subject and object; use <em>be + V3 (past participle)</em> matching original tense.</li>
          </ul>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Does the Poem Call Vocations "Gifts of Grace"?</span>
          <p><strong>Answer:</strong> A "vocation" is work done with care, skill, and service rather than mere greed. When farmers feed us, masons shelter us, and weavers clothe us, their quiet dedication becomes an unearned gift of grace enabling society to flourish.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Challenging Social Hierarchy</span>
          <p><strong>Answer:</strong> By placing manual crafts alongside teaching and healing on equal footing, the poem dismantles snobbery against blue-collar work and cultivates gratitude toward every worker.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Tone & Message</span>
          <p><strong>Answer:</strong> Reassuring, grateful, and egalitarian—urging students to pursue excellence and integrity in whatever profession they choose.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Notice the subtle word distinction: a mere <em>job</em> pays bills, whereas a <strong>vocation</strong> carries personal calling, pride in craft, and contribution to community well-being.</p>
        </div>
      `,
      questions: [
        {
          text: "Who is primarily honoured in the poem 'Gifts of Grace: Honouring Our Vocations'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only conquering emperors and wealthy landlords" },
            { id: "b", text: "Everyday workers, artisans, farmers, teachers, and caregivers whose honest labour sustains society" },
            { id: "c", text: "Idle aristocrats who avoid manual work" },
            { id: "d", text: "Mythological sea monsters" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The poem celebrates the dignity and quiet grace of everyday vocations that keep communities fed, sheltered, clothed, and educated.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Comparing honest manual labour to a 'silent prayer' or 'gift of grace' is an example of which poetic device?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Oxymoron" },
            { id: "b", text: "Metaphor" },
            { id: "c", text: "Onomatopoeia" },
            { id: "d", text: "Hyperbole" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Calling work a 'gift of grace' directly equates two distinct ideas without using 'like' or 'as', forming a metaphor.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The poem suggests that white-collar office jobs are inherently nobler than farming or pottery.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The poem actively rejects occupational snobbery and honours every honest craft equally.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL values conveyed by 'Gifts of Grace: Honouring Our Vocations':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Gratitude toward unseen workers who make daily life possible" },
            { id: "b", text: "Dignity of manual and intellectual labour alike" },
            { id: "c", text: "Performing one's craft with integrity and care" },
            { id: "d", text: "Measuring human worth solely by salary size" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Gratitude, equality of dignity across professions, and pride in craftsmanship are the poem's central messages.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which poetic device uses repeated opening patterns such as 'Blessed be the hands that...' across lines to elevate ordinary labour into dignified praise?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Anaphora / Parallelism" },
            { id: "b", text: "Irony" },
            { id: "c", text: "Onomatopoeia" },
            { id: "d", text: "Paradox" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Repeating the same opening phrase across consecutive clauses or stanzas is Anaphora (paired with parallel grammatical structure).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Convert the following sentence accurately into Passive Voice: 'Honest artisans sustain every thriving community.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Every thriving community was sustained by honest artisans." },
            { id: "b", text: "Honest artisans are sustained by every thriving community." },
            { id: "c", text: "Every thriving community is sustained by honest artisans." },
            { id: "d", text: "Every thriving community has sustaining honest artisans." },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Simple Present active ('sustain') becomes 'is + V3' ('is sustained') with 'Every thriving community' (singular) as the passive subject.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: Rabindranath Tagore urged seekers to 'leave this chanting and singing' because the divine dwells 'where the tiller is tilling the hard ground.' How does 'Gifts of Grace: Honouring Our Vocations' echo this philosophy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By claiming farmers should abandon fields for monasteries" },
            { id: "b", text: "By portraying honest everyday work—farming, weaving, teaching, and healing—as sacred service and nation-building" },
            { id: "c", text: "By praising idle luxury as the goal of education" },
            { id: "d", text: "By discouraging students from thanking manual workers" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Both poems celebrate humble, faithful labour done with integrity as true spirituality and the foundation of society.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "As explained in the chapter, a 'vocation' differs from a mere job because it carries personal calling, pride in craftsmanship, and service to community well-being.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. While any job earns wages, a vocation represents meaningful, dedicated service that enriches society.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL imagery and social perspectives found in 'Gifts of Grace: Honouring Our Vocations':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Sensory images like sweat on the brow, rhythmic looms, warm earthen bread, and ink-stained fingers" },
            { id: "b", text: "An egalitarian ethic placing manual craft alongside teaching and healing" },
            { id: "c", text: "Glorifying conquering emperors above quiet village builders" },
            { id: "d", text: "Gratitude for unseen workers whose efforts make daily comfort possible" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and d represent the poem's imagery and egalitarian tribute; the poem deliberately turns away from kings and generals (option c).",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Winds of Change",
      description:
        "Unit 3, Prose — Environmental stewardship, observing climate shifts and human impact on ecosystems, overcoming resistance to sustainable change, and community action.",
      htmlContent: `
        <h2>1. Unit Theme & Narrative Overview</h2>
        <p>Unit 3 turns toward <strong>nature, climate, and human responsibility</strong>. <em>Winds of Change</em> depicts a community confronting erratic weather, degraded soil, and vanishing local biodiversity—and traces how sceptical villagers gradually transition from short-term exploitation to sustainable watershed restoration, tree-planting, and clean practices sparked by youth and community dialogue.</p>

        <h2>2. Key Themes, Symbols & Character Dynamics</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Dual Meaning of "Winds of Change"</span>
          <ul>
            <li><strong>Literal Meaning:</strong> Shifting monsoon patterns, dry hot winds blowing across denuded hills, and cooling breezes returning once native green cover regenerates.</li>
            <li><strong>Metaphorical Meaning:</strong> Shifting attitudes—moving from helplessness ("nothing can be done") and habit to collective ecological foresight.</li>
          </ul>
        </div>

        <h2>3. Integrated Grammar: Conditional Sentences & Formal Letter Writing</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Grammar & Writing Skill — Type 1 & 2 Conditionals</span>
          <ul>
            <li><strong>Type 1 (Real Future Cause-Effect):</strong> <em>If we <strong>restore</strong> local check dams, groundwater levels <strong>will rise</strong>.</em></li>
            <li><strong>Type 2 (Hypothetical):</strong> <em>If every household <strong>segregated</strong> waste, landfills <strong>would shrink</strong> dramatically.</em></li>
            <li><strong>Formal Letter Tip (Letter to Editor):</strong> Include Sender's Address &rarr; Date &rarr; Editor's Address &rarr; Subject (1 crisp line) &rarr; Salutation &rarr; 3 paragraphs (Problem + Causes/Impact + Concrete Solutions) &rarr; <em>Yours truly / sincerely</em>.</li>
          </ul>
        </div>

        <h2>4. Solved Comprehension & Writing Practice</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Do Communities Initially Resist Change?</span>
          <p><strong>Answer:</strong> People cling to familiar habits out of fear of short-term income loss or doubt that individual effort matters against huge environmental problems. Visible pilot successes—such as one revived well or shaded schoolyard—help dispel cynicism.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Role of Youth & Local Knowledge</span>
          <p><strong>Answer:</strong> Lasting ecological revival blends scientific monitoring (rainfall/soil testing) led by young learners with traditional ecological wisdom preserved by elders regarding native drought-hardy species.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Analytical Paragraph Structure</span>
          <p><strong>Exam Template:</strong> Topic sentence stating the core trend &rarr; 2–3 supporting data/story observations using connectors (<em>consequently, whereas, notably</em>) &rarr; concise concluding takeaway without adding personal anecdotes.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>In Conditional sentences, never put <em>"will"</em> or <em>"would"</em> inside the <strong>if-clause</strong>: write <em>"If we plant trees, it will rain"</em>, NOT <em>"If we will plant..."</em>!</p>
        </div>
      `,
      questions: [
        {
          text: "In the title 'Winds of Change', what does the phrase symbolise metaphorically?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only destructive cyclones" },
            { id: "b", text: "Evolving community attitudes toward sustainable care of nature and progress" },
            { id: "c", text: "Buying electric fans for classrooms" },
            { id: "d", text: "Abandoning villages for industrial factories" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Winds of Change' pairs literal shifting weather with a positive shift in collective mindset toward environmental stewardship.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the grammatically correct Type 1 Conditional sentence:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "If we will conserve rainwater, the wells recover soon." },
            { id: "b", text: "If we conserve rainwater, the wells will recover soon." },
            { id: "c", text: "If we conserved rainwater, the wells will recover soon." },
            { id: "d", text: "If we conserving rainwater, the wells recover soon." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Type 1 Conditionals use Simple Present in the 'if' clause ('conserve') and 'will + base verb' in the main clause ('will recover').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "According to the prose theme, lasting environmental restoration succeeds best when scientific youth action combines with local community participation.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Community buy-in and intergenerational cooperation turn isolated projects into enduring ecological recovery.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL effective features of a Formal Letter to the Editor on environmental conservation:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A clear, concise Subject line stating the issue" },
            { id: "b", text: "Structured paragraphs outlining causes, impacts, and practical solutions" },
            { id: "c", text: "Respectful formal tone avoiding slang or personal insults" },
            { id: "d", text: "Signing off with 'Your loving best friend'" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Formal letters require a crisp subject line, logical structure, and polite formal sign-off ('Yours truly/sincerely').",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "What dual meaning does the title 'Winds of Change' express across the chapter?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Only tropical cyclones hitting coastal harbours" },
            { id: "b", text: "Solely seasonal dust storms in deserts" },
            { id: "c", text: "Literal changing weather over degraded/restored land alongside metaphorical shifts in human attitudes toward sustainability" },
            { id: "d", text: "Mechanical ventilation inside modern factories" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Winds of Change' works literally (erratic hot winds vs cooling breezes over green cover) and metaphorically (community shift from apathy to stewardship).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select the grammatically accurate Type 2 (hypothetical) Conditional sentence:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "If every household segregated waste, landfills would shrink dramatically." },
            { id: "b", text: "If every household would segregate waste, landfills shrunk dramatically." },
            { id: "c", text: "If every household segregates waste, landfills would shrink dramatically." },
            { id: "d", text: "If every household will segregate waste, landfills would shrink dramatically." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Type 2 conditionals pair Simple Past in the if-clause ('segregated') with 'would + base verb' ('would shrink') in the main clause.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Initially, villagers in 'Winds of Change' hesitated to adopt watershed restoration because they feared short-term income loss and doubted small actions mattered. What helped dissolve their cynicism?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Forbidding elders from speaking at village meetings" },
            { id: "b", text: "Importing concrete pavements over local farmland" },
            { id: "c", text: "Ignoring local weather patterns completely" },
            { id: "d", text: "Visible pilot successes—like a revived well or shaded schoolyard—uniting youth monitoring with elders' native ecological wisdom" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Tangible local wins coupled with shared youth scientific tracking and traditional ecological knowledge converted scepticism into participation.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "When writing an Analytical Paragraph in CBSE Class 9, students should centre their paragraph on personal family anecdotes rather than supporting observations and cohesive connectors.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. An analytical paragraph presents an objective topic sentence, 2–3 supporting data/textual observations with connectors, and a crisp conclusion without personal anecdotes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL valid rules for conditionals, analytical writing, and ecological revival in 'Winds of Change':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Never insert 'will' or 'would' inside the standard if-clause of Type 1 or Type 2 conditionals" },
            { id: "b", text: "Connectors such as 'consequently', 'whereas', and 'notably' strengthen analytical paragraphs" },
            { id: "c", text: "A Formal Letter to the Editor places the concise Subject line after the Receiver's Address" },
            { id: "d", text: "Planting native drought-hardy species worsens local soil and groundwater loss" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c accurately reflect CBSE grammar and writing rules; native drought-hardy plants aid groundwater recharge and soil stability.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Canvas of Soil",
      description:
        "Unit 3, Poem — Ecological ode celebrating living soil as an artist's canvas nourished by rain, roots, earthworms, and farmers' stewardship.",
      htmlContent: `
        <h2>1. Central Metaphor: Earth as a Living Painting</h2>
        <p><em>Canvas of Soil</em> invites readers to look beneath their feet with reverence. Instead of treating mud or soil as inert dirt, the poem imagines the topsoil as a vast, breathing <strong>artist's canvas</strong> where monsoon raindrops, tangled tree roots, tiny burrowing creatures, and farmers' patient ploughs paint golden harvests, emerald meadows, and wild blossoms.</p>

        <h2>2. Poetic Devices & Imagery Table</h2>
        <table>
          <thead>
            <tr>
              <th>Poetic Device</th>
              <th>Illustration</th>
              <th>Meaning &amp; Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Extended Metaphor</strong></td>
              <td>Soil = "canvas"; seasons/roots = "brushes"; crops/flowers = "colours"</td>
              <td>Transforms agriculture and ecology into collaborative art between nature and humans</td>
            </tr>
            <tr>
              <td><strong>Personification</strong></td>
              <td>Thirsty earth drinking rain; soil cradling seeds like a mother</td>
              <td>Evokes empathy so readers care for soil conservation</td>
            </tr>
            <tr>
              <td><strong>Alliteration</strong></td>
              <td>Repetition of initial consonant sounds (e.g., <em>seeds sleeping silently</em>)</td>
              <td>Creates gentle, earthy musicality</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Ecological Message — Protecting Topsoil</span>
          <p>Just as tearing or staining a canvas ruins a masterpiece, chemical overuse, plastic dumping, and deforestation destroy fertile topsoil that takes centuries to form.</p>
        </div>

        <h2>3. Integrated Grammar: Determiners & Prepositions</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Determiner Precision</span>
          <ul>
            <li><strong>little / a little:</strong> Used with uncountable nouns like <em>soil, water</em> (<em>"<strong>A little</strong> rain revives parched roots"</em> vs <em>"<strong>Little</strong> care leads to erosion"</em>).</li>
            <li><strong>few / a few:</strong> Used with countable nouns like <em>seeds, farmers</em>.</li>
          </ul>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Is Soil Called a "Canvas"?</span>
          <p><strong>Answer:</strong> A blank canvas holds infinite creative potential waiting for skilled strokes. Similarly, rich living soil holds dormant seeds, minerals, and moisture—transforming sunlight and rain into diverse forests, grain, and colour.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Role of Unseen Helpers in the Soil</span>
          <p><strong>Answer:</strong> Roots, microbes, fallen leaves, and earthworms quietly enrich fertility beneath the surface—reminding us that healthy ecosystems depend on small, overlooked organisms as much as tall trees.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Contrast Between Concrete & Living Soil</span>
          <p><strong>Answer:</strong> Paved cities seal the earth beneath lifeless grey concrete, whereas living soil absorbs rain, cools the air, and sustains biodiversity.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Remember the difference between <strong>Simile</strong> (uses <em>like/as</em>: "soil is like a canvas") and <strong>Metaphor</strong> (direct identification: "canvas of soil").</p>
        </div>
      `,
      questions: [
        {
          text: "What figure of speech is used in the title 'Canvas of Soil'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Metaphor" },
            { id: "b", text: "Simile" },
            { id: "c", text: "Oxymoron" },
            { id: "d", text: "Pun" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Soil is directly identified as a living artist's canvas without using 'like' or 'as', making it a metaphor.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Fill in the blank with the correct determiner: 'Adding _____ organic compost improves the moisture retention of sandy soil.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "a few" },
            { id: "b", text: "a little" },
            { id: "c", text: "many" },
            { id: "d", text: "several" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Compost' is an uncountable noun here, requiring 'a little' (positive quantity) rather than countable 'a few/many/several'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The poem treats soil as lifeless dust with no connection to biodiversity or human survival.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The poem celebrates soil as a vibrant living medium that sustains seeds, worms, crops, and natural beauty.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL ideas conveyed by 'Canvas of Soil':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Nature and farmers collaborate to create abundance from living earth" },
            { id: "b", text: "Healthy soil requires moisture, organic care, and protection from degradation" },
            { id: "c", text: "Small underground organisms play vital ecological roles" },
            { id: "d", text: "Paving over every green field improves soil fertility" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c capture the ecological stewardship and imagery of the poem.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In the extended metaphor of 'Canvas of Soil', what do the monsoon rains, tree roots, and harvests symbolise?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Factory chimneys and steel machinery" },
            { id: "b", text: "Brushes and vibrant colours painting living harvests upon the artist's canvas of fertile topsoil" },
            { id: "c", text: "Blank concrete highways" },
            { id: "d", text: "Dry museum statues" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The poem develops an extended metaphor where soil is the canvas, seasons/roots/rain act as brushes, and golden crops and flowers are living colours.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the sentence that correctly distinguishes the determiners 'little', 'a little', 'few', and 'a few':",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A few rain washed away little farmers in the valley." },
            { id: "b", text: "Few water remained, so a little seeds sprouted slowly." },
            { id: "c", text: "Little care causes erosion, whereas a little timely rain revives parched roots." },
            { id: "d", text: "Many soil was saved by much farmers." },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Care' and 'rain' are uncountable nouns requiring 'little' (scarcely any) and 'a little' (some positive amount); 'few/many' pair only with countable nouns.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Sealing green fields beneath urban concrete damages ecosystems just as tearing or staining ruins an artist's canvas. Reason (R): Unsealed living soil absorbs rainwater, cools air temperature, and houses microbes, roots, and earthworms essential to biodiversity.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Both statements are true, and Reason R explains why paving over living soil destroys crucial ecological processes just like ruining a canvas.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Writing 'soil is like a canvas' uses a Simile, whereas directly naming it 'a canvas of soil' uses a Metaphor.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Similes compare indirectly with 'like' or 'as', while metaphors assert direct identification.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true poetic and ecological points highlighted in 'Canvas of Soil':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Personifying 'thirsty earth drinking rain' builds emotional empathy for soil protection" },
            { id: "b", text: "Alliteration like 'seeds sleeping silently' creates soft musical rhythm" },
            { id: "c", text: "Fertile topsoil regenerates completely overnight after heavy plastic dumping and chemical runoff" },
            { id: "d", text: "Earthworms, microbes, and fallen leaves play silent yet vital roles in soil fertility" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and d are accurate; fertile topsoil actually takes centuries to form and is easily degraded by chemicals and plastic.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Vitamin-M",
      description:
        "Unit 4, Prose (Asha Nehemiah) — Humorous yet insightful story satirising obsession with money ('Vitamin-M'), contrasting material greed with family affection and healthy living.",
      htmlContent: `
        <h2>1. Author & Satirical Premise: Asha Nehemiah</h2>
        <p>Renowned Indian children's writer <strong>Asha Nehemiah</strong> blends gentle humour with sharp social commentary in <em>Vitamin-M</em>. Just as human bodies need Vitamins A, B, C, and D to stay healthy, some adults behave as though a fictional <strong>"Vitamin-M" (Money!)</strong> is the sole cure for every trouble—forgetting laughter, rest, generosity, and family warmth.</p>

        <h2>2. Plot, Characters & Humorous Irony</h2>
        <table>
          <thead>
            <tr>
              <th>Element</th>
              <th>Role in Story</th>
              <th>Satirical / Moral Insight</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>"Vitamin-M" Metaphor</strong></td>
              <td>Money treated like an addictive miracle tonic</td>
              <td>Shows how chasing excess wealth becomes counterproductive when it steals peace of mind</td>
            </tr>
            <tr>
              <td><strong>Family Dynamics</strong></td>
              <td>Relatives/elders initially dazzled by status and wealth comparisons</td>
              <td>Realise warmth, shared meals, and genuine affection cannot be bought at a pharmacy</td>
            </tr>
            <tr>
              <td><strong>Humorous Resolution</strong></td>
              <td>Witty twist exposes absurdity of measuring every relationship in rupees</td>
              <td>Restores balance between practical financial sense and human joy</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Literary Device — Irony & Humour</span>
          <p>Nehemiah uses <strong>verbal and situational irony</strong>: calling cash a "vitamin" mocks the way greed disguises itself as a "necessity", while comical misunderstandings deflate pompous pride without turning bitter.</p>
        </div>

        <h2>3. Integrated Grammar: Subject–Verb Concord</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Tricky Concord Rules for Class 9 Exams</span>
          <ul>
            <li><em>"Neither wealth nor fame <strong>guarantees</strong> inner peace."</em> (Nearest subject singular &rarr; singular verb).</li>
            <li><em>"A bag of gold coins <strong>was</strong> sitting on the table."</em> (Head noun <em>bag</em> is singular).</li>
            <li><em>"Everyone in the family <strong>enjoys</strong> Sunday picnics."</em> (Indefinite pronouns <em>everyone/each</em> take singular verbs).</li>
          </ul>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Does the Author Coin the Term "Vitamin-M"?</span>
          <p><strong>Answer:</strong> Real vitamins keep bodies healthy in balanced doses; excess or obsession causes harm. Calling money "Vitamin-M" humorously highlights how characters mistake financial accumulation for emotional vitality and health.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Money as a Tool vs Money as a Master</span>
          <p><strong>Answer:</strong> The story does not promote carelessness with money; rather, it distinguishes meeting genuine needs from endless greed that sacrifices relationships, sleep, and kindness.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — How Does Humour Make Moral Lessons Effective?</span>
          <p><strong>Answer:</strong> Preachy lectures make readers defensive, whereas lighthearted satire lets us laugh at exaggerated follies and recognise our own habits gently.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Never interpret "Vitamin-M" literally as a biological nutrient in Science! In Asha Nehemiah's prose, it is strictly a witty literary pun for <strong>Money</strong>.</p>
        </div>
      `,
      questions: [
        {
          text: "In Asha Nehemiah's story, what does the humorous term 'Vitamin-M' stand for?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Magnesium tablets" },
            { id: "b", text: "Money, satirised as if it were an essential health supplement" },
            { id: "c", text: "Mango juice" },
            { id: "d", text: "Morning exercise" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Vitamin-M' is a witty pun on Money, satirising people who behave as though wealth alone cures every human problem.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the sentence with correct Subject–Verb Concord:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Neither the cousins nor Uncle Ravi were willing to share." },
            { id: "b", text: "Neither the cousins nor Uncle Ravi was willing to share." },
            { id: "c", text: "Everyone in the hall have laughed at the joke." },
            { id: "d", text: "A pile of banknotes were lying beside the ledger." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "With 'Neither...nor', the verb agrees with the nearer subject ('Uncle Ravi' is singular -> 'was'). 'Everyone' and 'A pile' also take singular verbs.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Asha Nehemiah uses light humour and irony rather than angry scolding to expose obsession with wealth.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Gentle satire and comical situations help readers reflect on misplaced priorities.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true themes reflected in 'Vitamin-M':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Family warmth and contentment cannot be purchased by wealth alone" },
            { id: "b", text: "Obsessive pursuit of money often robs people of joy and perspective" },
            { id: "c", text: "Irony and humour effectively reveal human follies" },
            { id: "d", text: "Money is literally an organic vitamin found in citrus fruits" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c capture the story's humorous critique of materialism.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does Asha Nehemiah playfully name money 'Vitamin-M' in her story?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because coins contain mineral calcium needed by bones" },
            { id: "b", text: "Because she advocates skipping meals to save cash" },
            { id: "c", text: "Because characters treat wealth like an all-curing health tonic while overlooking sleep, laughter, and affection" },
            { id: "d", text: "Because doctors prescribe currency notes in clinics" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Like real vitamins, moderate money supports needs, whereas treating wealth obsession as the secret to human vitality creates comic imbalance.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the sentence demonstrating correct Subject–Verb Concord:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A bag of shiny gold coins was sitting beside the ledger." },
            { id: "b", text: "A bag of shiny gold coins were sitting beside the ledger." },
            { id: "c", text: "Everyone in the two families enjoy arguing about prices." },
            { id: "d", text: "Neither wealth nor status guarantee true inner peace." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "In 'A bag of shiny gold coins', the head noun 'bag' is singular, requiring 'was'. 'Everyone' needs 'enjoys', and 'status' needs 'guarantees'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Rather than lecturing readers harshly against greed, Asha Nehemiah crafts comic misunderstandings around characters chasing 'Vitamin-M'. Why is gentle satire effective here?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "It proves that money has zero practical use in buying food" },
            { id: "b", text: "It disarms defensiveness through laughter so readers recognise exaggerated materialism pleasantly" },
            { id: "c", text: "It conceals the story's moral so nobody understands it" },
            { id: "d", text: "It encourages relatives to boast louder about salaries" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Lighthearted irony lets audiences laugh at exaggerated follies and reflect on balanced values without feeling scolded.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Asha Nehemiah's story argues that people should give away all earnings and ignore practical financial budgeting completely.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The story distinguishes practical money management for genuine needs from obsessive greed that poisons peace and family warmth.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid literary and grammar insights associated with 'Vitamin-M':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Verbal and situational irony gently deflate pompous wealth comparisons" },
            { id: "b", text: "Indefinite pronouns like 'everyone' and 'each' take singular verbs" },
            { id: "c", text: "With 'neither...nor', the verb agrees with the subject nearest to it" },
            { id: "d", text: "Vitamin-M is an actual organic nutrient measured in Science textbooks" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are true; 'Vitamin-M' is strictly a humorous literary pun for Money, not a biological nutrient.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "I Cannot Remember My Mother",
      description:
        "Unit 4, Poem (Rabindranath Tagore) — Tender lyric from Crescent Moon/Gitanjali evoking a child's sensory memories of a mother lost early through music, shiuli flowers, and the autumn sky.",
      htmlContent: `
        <h2>1. Poet & Context: Rabindranath Tagore</h2>
        <p>Nobel laureate <strong>Rabindranath Tagore</strong> lost his own mother Sarada Devi while still a boy. In this poignant three-stanza lyric, the speaker confesses he cannot picture his mother's face clearly—yet whenever he plays, smells blossoms, or gazes at the sky, her living presence gently washes over him through sensory associations.</p>

        <h2>2. Stanza-by-Stanza Sensory Analysis</h2>
        <table>
          <thead>
            <tr>
              <th>Stanza</th>
              <th>Sensory Trigger</th>
              <th>How the Mother Returns in Memory</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Stanza 1 (Auditory)</strong></td>
              <td>Humming tune while rocking his cradle</td>
              <td>In the middle of play, a tune seems to hover over his toys—echoing her gentle lullaby.</td>
            </tr>
            <tr>
              <td><strong>Stanza 2 (Olfactory)</strong></td>
              <td>Fragrance of morning <strong>shiuli</strong> flowers in autumn</td>
              <td>Reminds him of the temple prayer scent that surrounded his mother during morning puja.</td>
            </tr>
            <tr>
              <td><strong>Stanza 3 (Visual)</strong></td>
              <td>Quiet gaze out the bedroom window into the vast blue sky</td>
              <td>He feels the stillness of his mother's loving gaze resting across the entire sky.</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why "I Cannot Remember" Actually Means "I Never Forgot"</span>
          <p>The title is a tender paradox: he cannot recall her <em>photographic</em> features consciously, yet she lives woven into every melody, fragrance, and quiet sunset—larger and deeper than a mere physical image.</p>
        </div>

        <h2>3. Poetic Devices & Grammar</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Poetic Craft & Clause Analysis</span>
          <ul>
            <li><strong>Refrain:</strong> <em>"I cannot remember my mother, only..."</em> anchors all three stanzas like a soft sigh.</li>
            <li><strong>Synesthetic / Multi-sensory Imagery:</strong> Sound (tune) &rarr; Smell (<em>shiuli</em> scent) &rarr; Sight/Stillness (blue sky gaze).</li>
            <li><strong>Complex Sentences:</strong> <em>"<strong>When</strong> I send my gaze into the blue of the distant sky, I feel that the stillness of my mother's gaze has spread all over the sky."</em> (Adverb clause of time).</li>
          </ul>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Significance of the Shiuli Flowers</span>
          <p><strong>Answer:</strong> In Bengal, white-and-orange <em>shiuli</em> (night-flowering jasmine) blooms abundantly in autumn (Sharad) and is gathered at dawn for worship. Its delicate morning fragrance triggers the child's memory of his mother's serene prayer rituals.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Tone of the Poem</span>
          <p><strong>Answer:</strong> Although tinged with longing and loss, the tone is remarkably <strong>serene, comforting, and spiritual</strong> rather than bitter—finding solace in nature's beauty.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Progression Across the Three Stanzas</span>
          <p><strong>Answer:</strong> Memory expands progressively from an intimate indoor cradle (Stanza 1) &rarr; courtyard morning worship (Stanza 2) &rarr; the boundless cosmic sky (Stanza 3), suggesting maternal love transcends physical boundaries.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Note carefully: the speaker does NOT say his mother rejected him or lives far away in another city—the context is bereavement/early loss, where love endures through sensory memory.</p>
        </div>
      `,
      questions: [
        {
          text: "In Rabindranath Tagore's poem, which autumn flower's scent reminds the speaker of his mother's morning worship?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sunflower" },
            { id: "b", text: "Shiuli" },
            { id: "c", text: "Daffodil" },
            { id: "d", text: "Cactus bloom" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The morning fragrance of autumn shiuli flowers evokes memories of the prayer service his mother used to attend.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sense is appealed to in the final stanza when the child looks out his bedroom window?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Taste" },
            { id: "b", text: "Visual stillness—seeing her loving gaze spread across the blue sky" },
            { id: "c", text: "Touch of cold snow" },
            { id: "d", text: "Sound of thunder" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Gazing into the distant blue sky makes the child feel the calm, tender gaze of his mother enveloping the sky.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The poem moves from a bitter mood of anger to complete forgetfulness of the mother.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The mood is tender, nostalgic, and comforting—even though he cannot recall her face clearly, her presence fills music, flowers, and the sky.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL sensory triggers through which the speaker senses his mother's presence:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "A familiar lullaby tune hovering over his playthings" },
            { id: "b", text: "The autumn morning scent of shiuli blossoms" },
            { id: "c", text: "The serene expanse of the distant blue sky from his bedroom window" },
            { id: "d", text: "The roar of crowded city traffic" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Tagore structures the three stanzas around sound (lullaby tune), smell (shiuli flowers), and sight (blue sky).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why is the title 'I Cannot Remember My Mother' considered a tender literary paradox?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because the child refuses to speak about his family" },
            { id: "b", text: "Because while he cannot recall her face consciously, her presence lives in every tune, flower scent, and serene sky" },
            { id: "c", text: "Because he has completely forgotten every childhood memory" },
            { id: "d", text: "Because his mother wrote him a secret letter from abroad" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The surface statement 'cannot remember' hides a deeper truth: his mother is woven so deeply into sensory life that she is never truly forgotten.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In Tagore's sentence 'When I send my gaze into the blue of the distant sky, I feel that the stillness of my mother's gaze has spread all over the sky', what type of clause is 'When I send my gaze into the blue of the distant sky'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Relative clause of comparison" },
            { id: "b", text: "Coordinate independent clause" },
            { id: "c", text: "Passive participial phrase" },
            { id: "d", text: "Adverb clause of time" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Introduced by the subordinating conjunction 'When', the clause specifies the time/occasion when the main feeling occurs, making it an adverb clause of time.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: Trace the spatial expansion across Tagore's three stanzas—from cradle and toys (Stanza 1), to morning puja flowers in the autumn courtyard (Stanza 2), to the boundless distant sky (Stanza 3). What does this progression signify?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "That maternal love transcends physical rooms and mortality, expanding into nature's timeless harmony" },
            { id: "b", text: "That the speaker dislikes staying indoors during autumn" },
            { id: "c", text: "That the family moved into three different houses every year" },
            { id: "d", text: "That childhood toys become irrelevant after learning astronomy" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Expanding from indoor play to courtyard worship to the infinite sky illustrates how a mother's love outgrows physical loss and fills the universe.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In 'I Cannot Remember My Mother', the child grieves because his mother moved permanently to another country for work and left him behind.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The context is early bereavement/loss of the mother (echoing Tagore's own loss of Sarada Devi in childhood), remembered serenely through sensory triggers.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true biographical and poetic facts regarding 'I Cannot Remember My Mother':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Nobel laureate Rabindranath Tagore lost his own mother Sarada Devi while still a young boy" },
            { id: "b", text: "White-and-orange shiuli blossoms bloom in autumn (Sharad) and evoke dawn temple worship" },
            { id: "c", text: "The refrain 'I cannot remember my mother, only...' anchors all three stanzas like a gentle sigh" },
            { id: "d", text: "The poem's final stanza centres on stormy thunder and bitter resentment" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c accurately describe Tagore's lyric; the closing mood is remarkably serene and comforting, not stormy or bitter.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "The World of Limitless Possibilities",
      description:
        "Unit 5, Prose — Stories of courage, assistive innovation, inclusion, and breaking physical or social barriers through determination and empathetic community support.",
      htmlContent: `
        <h2>1. Theme & Core Narrative Focus</h2>
        <p>Unit 5 opens a window into <strong>inclusion, resilience, and human potential</strong>. <em>The World of Limitless Possibilities</em> profiles individuals who refused to let physical impairment, self-doubt, or rigid societal labels shrink their horizons—showing how accessible design, supportive mentorship, and perseverance turn perceived disabilities into new frontiers of achievement.</p>

        <h2>2. Mindset Comparison: Fixed Limitations vs Growth Possibilities</h2>
        <table>
          <thead>
            <tr>
              <th>Barrier</th>
              <th>Excluding Approach</th>
              <th>Empowering Approach (Limitless Mindset)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Physical / Sensory</td>
              <td>Buildings without ramps; assuming inability</td>
              <td>Universal accessibility (Braille, ramps, adaptive tech) + high expectations</td>
            </tr>
            <tr>
              <td>Attitudinal</td>
              <td>Pity or lowering standards</td>
              <td>Dignity, fair opportunity, and celebrating authentic effort</td>
            </tr>
            <tr>
              <td>Personal Setbacks</td>
              <td>Quitting after first failure</td>
              <td>Adaptive problem-solving and disciplined practice</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Key Distinction — Sympathy vs Empathy</span>
          <p><strong>Sympathy</strong> looks down and feels pity ("poor thing"); <strong>Empathy</strong> steps beside a person, removes artificial barriers, and believes in their equal capability.</p>
        </div>

        <h2>3. Integrated Grammar: Gerunds, Participles & Infinitives</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Non-Finite Verbs in Action</span>
          <ul>
            <li><strong>Gerund (Verb+ing acting as Noun):</strong> <em>"<strong>Swimming</strong> builds remarkable lung capacity."</em></li>
            <li><strong>Infinitive (to + Verb):</strong> <em>"She resolved <strong>to climb</strong> higher despite doubts."</em></li>
            <li><strong>Participle (Verb acting as Adjective):</strong> <em>"<strong>Inspired</strong> by her coach, she resumed training."</em></li>
          </ul>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — What Creates True Disability According to Modern Inclusive Thought?</span>
          <p><strong>Answer:</strong> Often the bigger obstacle is not an individual's physical difference, but an unaccommodating society—stairs without ramps, inaccessible exams, or prejudiced assumptions that deny fair participation.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why Does Mentorship Matter?</span>
          <p><strong>Answer:</strong> Teachers, peers, and family members who challenge learners rather than coddling them spark self-belief, turning fear into curiosity and mastery.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Paragraph Expansion Tip</span>
          <p><strong>Answer:</strong> When writing about inspiring achievers, cite concrete actions (daily discipline, adaptive strategies) rather than vague clichés.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Use respectful, person-first or affirming language (e.g., <em>persons with disabilities</em> / <em>differently abled athletes</em>) rather than outdated stigmatising labels in CBSE answers.</p>
        </div>
      `,
      questions: [
        {
          text: "What distinction does 'The World of Limitless Possibilities' emphasise between pity and genuine support?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Pity treats people as helpless, whereas empathy removes barriers and offers equal opportunity" },
            { id: "b", text: "Pity is more empowering than accessible design" },
            { id: "c", text: "Support means doing every task for others so they never try" },
            { id: "d", text: "Only wealthy cities can practise inclusion" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "True empowerment removes physical and attitudinal obstacles while respecting a person's agency and talent.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In the sentence 'Practising every dawn strengthened her confidence', what grammatical role does 'Practising' play?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Infinitive" },
            { id: "b", text: "Gerund (verbal noun acting as subject)" },
            { id: "c", text: "Modal auxiliary" },
            { id: "d", text: "Finite past tense verb" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Practising every dawn' functions as the noun subject of the verb 'strengthened', making 'Practising' a gerund.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Inaccessible public spaces and social prejudice often restrict potential far more than physical differences themselves.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Universal design and inclusive attitudes unlock extraordinary human capability.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL practices that foster a 'world of limitless possibilities':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Universal accessibility such as Braille signage, audio books, and ramps" },
            { id: "b", text: "Encouraging perseverance and adaptive problem-solving" },
            { id: "c", text: "Focusing on strengths and dignity rather than stereotypes" },
            { id: "d", text: "Excluding differently abled students from sports and science labs" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Accessibility, supportive mentorship, and dignity create inclusive excellence.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How does 'The World of Limitless Possibilities' contrast an empowering mindset with an excluding attitude?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "By advising students to avoid difficult tasks" },
            { id: "b", text: "By lowering expectations and hiding challenges" },
            { id: "c", text: "By pairing universal accessibility (ramps, Braille, adaptive tech) with high expectations and dignity" },
            { id: "d", text: "By segregating classrooms permanently" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Empowerment removes environmental barriers while holding respectful, high expectations rather than offering condescending pity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Identify the grammatical role of the first word in: 'Inspired by her mentor's faith, the runner resumed daily training.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Participle (verbal adjective modifying 'the runner')" },
            { id: "b", text: "Gerund acting as direct object" },
            { id: "c", text: "Finite future tense verb" },
            { id: "d", text: "Infinitive of purpose" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Inspired' is a past participle introducing a participial phrase that describes 'the runner'; it is non-finite and functions adjectivally.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Often, the greatest barrier facing a person with a disability is not their physical difference, but an unaccommodating society. Reason (R): Buildings lacking ramps, inaccessible testing formats, and biased assumptions artificially restrict fair participation.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Both A and R reflect the inclusive model of disability highlighted in the unit: environmental and attitudinal obstacles create exclusion.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "CBSE exam answers on inclusion should favour respectful, affirming phrasing such as 'persons with disabilities' rather than stigmatising labels.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Affirming person-first terminology upholds dignity and aligns with NCERT/CBSE inclusive guidelines.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL valid thematic and grammatical points from 'The World of Limitless Possibilities':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Infinitives follow the 'to + base verb' pattern, as in 'She resolved to climb higher'" },
            { id: "b", text: "Mentors who challenge learners respectfully spark lasting self-belief" },
            { id: "c", text: "Genuine empathy means looking down with pity and completing every task for the learner" },
            { id: "d", text: "Biographical paragraphs are strongest when backed by concrete actions rather than vague clichés" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and d are accurate; pity and over-coddling undermine autonomy rather than expressing empathy.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Nine Gold Medals",
      description:
        "Unit 5, Poem (David Roth) — Moving ballad of the Special Olympics 100-metre dash where eight runners stop mid-race to lift a fallen competitor and cross the finish line together holding hands.",
      htmlContent: `
        <h2>1. Story of the Poem: David Roth's Ballad of Empathy</h2>
        <p>Written by American singer-songwriter <strong>David Roth</strong>, <em>Nine Gold Medals</em> narrates a memorable Special Olympics event. Athletes from across nations had trained for months for the prestigious <strong>hundred-yard / hundred-metre dash</strong>. When the pistol sounded, all nine sprinted forward—until the youngest athlete stumbled on the asphalt, fell, and cried out in frustration as his dreams shattered in the dust.</p>

        <div class="note-box note-box-blue">
          <span class="note-box-title">The Unforgettable Climax</span>
          <p>Instead of seizing an easy medal, the other <strong>eight runners pulled up on their heels</strong>, turned back, lifted the fallen boy to his feet, and <strong>joined hands</strong>—walking together across the finish line! The banner reading "Special Olympics" had never been truer, and the smiling judges awarded <strong>nine gold medals</strong>.</p>
        </div>

        <h2>2. Literary Devices & Stanza Structure</h2>
        <table>
          <thead>
            <tr>
              <th>Feature / Device</th>
              <th>Example from Poem</th>
              <th>Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Ballad Form &amp; Rhyme</strong></td>
              <td>Four-line stanzas (quatrains) with rhythmic storytelling</td>
              <td>Builds excitement like a live sports broadcast before shifting to awe</td>
            </tr>
            <tr>
              <td><strong>Alliteration</strong></td>
              <td>"<em>speeches</em>... <em>spectators</em>", "<em>dust</em>... <em>dreams</em>"</td>
              <td>Heightens dramatic contrast between victory hype and sudden fall</td>
            </tr>
            <tr>
              <td><strong>Symbolism</strong></td>
              <td>Joining hands; nine gold medals</td>
              <td>Compassion and solidarity triumph over cut-throat individualism</td>
            </tr>
            <tr>
              <td><strong>Contrast / Irony</strong></td>
              <td>A 100-metre sprint ends as a slow walk—yet wins the highest honour</td>
              <td>Redefines winning from beating others to lifting others up</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Grammar Focus: Past Simple vs Past Continuous</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Narrating Interrupted Actions</span>
          <p><em>"While the runners <strong>were racing</strong> toward the tape (ongoing background), the youngest boy <strong>stumbled</strong> and <strong>fell</strong> (sudden interruption)."</em></p>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Did the Other Eight Runners Stop?</span>
          <p><strong>Answer:</strong> Years of hard training had taught them discipline, yet their shared humanity outweighed personal ambition. Hearing their competitor's cry of anguish, they felt spontaneous compassion and refused to claim a hollow victory over a fallen friend.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Why Did the Organisers Award Nine Gold Medals?</span>
          <p><strong>Answer:</strong> Though technically a tie at walking pace, the athletes embodied the supreme spirit of sportsmanship, brotherhood, and courage—proving all nine deserved gold.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Explain: "What the banner said was true"</span>
          <p><strong>Answer:</strong> The stadium banner read "Special Olympics". The runners' extraordinary act of empathy made that event truly <em>special</em> in human history, beyond ordinary medal counts.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Make sure you know the exact numbers: <strong>nine</strong> athletes started the race; <strong>one</strong> (the smallest/youngest) fell; <strong>eight</strong> turned back; and <strong>nine gold medals</strong> were awarded!</p>
        </div>
      `,
      questions: [
        {
          text: "What did the other eight athletes do when the youngest runner stumbled and fell during the dash?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sprinted faster to finish before him" },
            { id: "b", text: "Stopped, turned back, helped him up, and walked together hand-in-hand to the finish line" },
            { id: "c", text: "Demanded the race be cancelled until next year" },
            { id: "d", text: "Only one runner paused while seven finished ahead" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "All eight competitors halted mid-race, lifted the fallen boy, and walked across the finish line arm-in-arm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "How were the athletes rewarded at the end of 'Nine Gold Medals'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Disqualified for walking" },
            { id: "b", text: "Three gold, three silver, and three bronze medals" },
            { id: "c", text: "All nine athletes were awarded gold medals" },
            { id: "d", text: "No medals were given" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Recognising their extraordinary sportsmanship and solidarity, the officials honoured all nine runners with gold medals.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In David Roth's poem, the runners had scarcely trained before arriving at the Special Olympics.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The poem explicitly notes they had trained for weeks and months striving for gold, which makes their sacrifice all the more noble.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL themes central to 'Nine Gold Medals':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Empathy and compassion outweigh individual competition" },
            { id: "b", text: "True sportsmanship uplifts the vulnerable" },
            { id: "c", text: "Solidarity turns a race into a shared triumph" },
            { id: "d", text: "Winning at any cost is the sole purpose of sport" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "David Roth celebrates empathy, true sportsmanship, and collective solidarity above cut-throat rivalry.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does the closing stanza observe that the banner reading 'Special Olympics' could never have been truer?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because the stadium decorations were extraordinarily colourful" },
            { id: "b", text: "Because a new world sprint record was set in under nine seconds" },
            { id: "c", text: "Because extra spectators bought tickets late" },
            { id: "d", text: "Because eight rivals sacrificing individual victory to lift a fallen runner showed extraordinary humanity" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The runners' spontaneous empathy transformed a routine athletic meet into a uniquely special testament to human solidarity.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select the sentence that properly uses Past Continuous and Past Simple together to narrate the turning point of the race:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "While the athletes raced, the youngest runner was stumbling suddenly." },
            { id: "b", text: "While all nine athletes were racing toward the tape, the youngest runner stumbled and fell." },
            { id: "c", text: "While all nine athletes race toward the tape, the youngest runner fell yesterday." },
            { id: "d", text: "While all nine athletes were racing, the youngest runner is falling." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Ongoing background motion uses Past Continuous ('were racing'), while the sudden interrupting event uses Simple Past ('stumbled and fell').",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: A 100-metre sprint—normally decided by raw individual speed—concludes as nine competitors walk slowly holding hands yet earn the highest gold honour. Which literary device underscores this reversal?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Onomatopoeia" },
            { id: "b", text: "Pun" },
            { id: "c", text: "Situational Irony / Contrast" },
            { id: "d", text: "Transferred Epithet" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A sprint ending in a slow walk yet winning gold for all nine athletes creates powerful situational irony that redefines true victory.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In David Roth's poem, the runner who stumbled and cried out in frustration was the oldest and most decorated veteran in the race.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It was the youngest/smallest runner whose dreams collapsed in the dust when he stumbled on the asphalt.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL accurate structural and textual details from 'Nine Gold Medals':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Composed in rhythmic four-line ballad stanzas (quatrains) by David Roth" },
            { id: "b", text: "Nine runners started the race, one fell, and all eight competitors turned back to help him" },
            { id: "c", text: "Alliteration highlights vivid moments like 'speeches...spectators' and 'dust...dreams'" },
            { id: "d", text: "Two sprinters refused to pause and went on to claim silver and bronze" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c are accurate; every single one of the eight remaining athletes pulled up and walked together with him.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Twin Melodies",
      description:
        "Unit 6, Prose — Exploring musical harmony across traditions, disciplined practice (riyaaz), dialogue without words, and friendship forged through shared rhythm.",
      htmlContent: `
        <h2>1. Unit 6 Theme & Narrative Overview</h2>
        <p>Unit 6 celebrates the universal language of <strong>music</strong>. <em>Twin Melodies</em> explores how two distinct voices, instruments, or cultural traditions—at first seeming incompatible—blend into richer counterpoint when players listen attentively to one another. Through patient practice (<em>riyaaz</em>) and humility, rivalry dissolves into creative partnership.</p>

        <h2>2. Literary Elements & Character Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Initial Conflict</th>
              <th>Musical &amp; Personal Resolution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Two Traditions / Styles</strong></td>
              <td>Each performer values only their own familiar ragas/scales</td>
              <td>Discovers shared mathematical intervals, rhythm, and emotional depth</td>
            </tr>
            <tr>
              <td><strong>Discipline vs Talent</strong></td>
              <td>Reliance on quick showmanship</td>
              <td>Sustained daily practice and attentive listening to one's partner</td>
            </tr>
            <tr>
              <td><strong>Symbolic Title</strong></td>
              <td>Separate solo notes</td>
              <td><em>Twin Melodies</em> weaving two distinct threads into one seamless concert</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Insight — Harmony Needs Difference</span>
          <p>Unison means singing the exact same note; <strong>harmony</strong> arises when different notes sound together in proportion! Likewise, cultural harmony thrives when distinct traditions respect and enrich each other rather than erasing individuality.</p>
        </div>

        <h2>3. Integrated Grammar: Relative Clauses & Conjunctions</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Grammar Focus: Defining vs Non-Defining Clauses</span>
          <ul>
            <li><strong>Defining (no commas):</strong> <em>"The musician <strong>who listens closely</strong> plays the finest accompaniment."</em></li>
            <li><strong>Non-defining (with commas):</strong> <em>"The sitar, <strong>which originated in India</strong>, pairs beautifully with classical cello."</em></li>
          </ul>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Is Listening Crucial in Ensemble Music?</span>
          <p><strong>Answer:</strong> Technical virtuosity alone produces noise if players ignore tempo and pitch around them. Listening sensitively enables musicians to leave space, answer phrases, and sustain unified rhythm.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Significance of the Title "Twin Melodies"</span>
          <p><strong>Answer:</strong> It captures two independent melodic lines—neither swallowing the other—moving in parallel and counterpoint like twin streams joining one river.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Lesson for Teamwork Outside Music</span>
          <p><strong>Answer:</strong> Just as twin melodies demand mutual timing, school projects and friendships flourish when teammates blend diverse strengths patiently.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Distinguish between <em>harmony</em> (different complementary voices blending) and <em>monotony</em> (sameness)—the story praises diversity working in concert.</p>
        </div>
      `,
      questions: [
        {
          text: "What transforms two contrasting musical styles from rivalry into 'Twin Melodies'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Silencing one instrument completely" },
            { id: "b", text: "Attentive listening, disciplined practice, and blending complementary strengths" },
            { id: "c", text: "Playing louder to drown out the partner" },
            { id: "d", text: "Replacing live musicians with alarms" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "True musical partnership relies on disciplined practice and sensitive listening so distinct melodies enhance each other.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sentence uses a non-defining relative clause punctuated correctly?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The tabla, which is a twin-drum percussion instrument, sets the rhythmic cycle." },
            { id: "b", text: "The tabla which is a twin-drum percussion instrument sets the rhythmic cycle." },
            { id: "c", text: "The tabla, that is a twin-drum percussion instrument, sets the rhythmic cycle." },
            { id: "d", text: "The tabla who is a twin-drum percussion instrument, sets the rhythmic cycle." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Non-defining clauses add extra information enclosed in commas and use 'which' (not 'that' or 'who') for inanimate instruments.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The prose suggests that genuine musical harmony requires erasing all differences so everyone plays identically.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Harmony thrives precisely because distinct voices complement one another in rhythm and respect.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL values emphasised in 'Twin Melodies':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Patience and daily discipline (riyaaz) behind effortless art" },
            { id: "b", text: "Cross-cultural dialogue and mutual respect" },
            { id: "c", text: "Music as a bridge uniting diverse listeners" },
            { id: "d", text: "Refusing to collaborate with unfamiliar traditions" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Discipline, cultural openness, and music's unifying power form the core message.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does 'Twin Melodies' distinguish genuine musical harmony from mere unison?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Unison plays the exact same note identically, whereas harmony blends different notes in proportion" },
            { id: "b", text: "Unison uses strings while harmony forbids percussion" },
            { id: "c", text: "Harmony requires turning off microphones on one stage" },
            { id: "d", text: "Unison means playing louder than all partners" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Harmony celebrates diversity working together in balance—unlike unison, where every voice is forced into identical notes.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the sentence that correctly uses a defining relative clause (essential identification, no separating commas):",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The musician, who listens closely, plays, the finest accompaniment." },
            { id: "b", text: "The musician which listens closely plays the finest accompaniment." },
            { id: "c", text: "The musician who listens closely plays the finest accompaniment." },
            { id: "d", text: "The musician whom listens closely play the finest accompaniment." },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "A defining relative clause specifies which musician is meant without commas and uses 'who' for people ('which' is for things; 'whom' is object form).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Individual technical virtuosity alone cannot create rich ensemble music in 'Twin Melodies'. Reason (R): Without attentive listening to a partner's tempo, pitch, and space, solo skill becomes noisy rivalry rather than dialogue.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Listening allows performers to answer phrases, balance dynamics, and turn separate skills into a cohesive concert.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Patient daily practice (riyaaz) and humility are presented as essential partners to talent in 'Twin Melodies'.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Sustained riyaaz and openness to learning resolve initial ego clashes between distinct musical styles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate themes and grammar rules taught in 'Twin Melodies':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "The title symbolises two distinct melodic threads joining smoothly like twin streams" },
            { id: "b", text: "Non-defining relative clauses take commas and use 'which'/'who' rather than 'that'" },
            { id: "c", text: "School teamwork similarly thrives when teammates integrate diverse strengths patiently" },
            { id: "d", text: "True musical dialogue demands forcing one tradition to copy the other identically" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c accurately summarise the chapter's theme and relative-clause rules; diversity enriches harmony rather than erasing individuality.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "A Friend Found in Music",
      description:
        "Unit 6, Poem — Lyric celebrating music as an ever-faithful companion that comforts loneliness, preserves memory, and speaks when ordinary words fail.",
      htmlContent: `
        <h2>1. Theme & Mood of the Poem</h2>
        <p><em>A Friend Found in Music</em> personifies music as a loyal, non-judgemental companion. While fair-weather acquaintances drift away or misunderstand unspoken grief, a familiar song meets the listener quietly—healing anxiety, awakening dormant hope, and uniting strangers humming the same refrain.</p>

        <h2>2. Poetic Devices & Personification</h2>
        <table>
          <thead>
            <tr>
              <th>Device</th>
              <th>Poetic Expression</th>
              <th>Emotional Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Personification</strong></td>
              <td>Music portrayed as a patient "friend" who listens, consoles, and walks beside us</td>
              <td>Makes an abstract art form feel warm, intimate, and trustworthy</td>
            </tr>
            <tr>
              <td><strong>Auditory Imagery</strong></td>
              <td>Gentle chords, rising crescendos, lingering echoes in silence</td>
              <td>Helps readers hear solace transforming solitude into peace</td>
            </tr>
            <tr>
              <td><strong>Metaphor</strong></td>
              <td>Notes as "stepping stones" / "wings" lifting heavy hearts</td>
              <td>Conveys emotional release without heavy preachiness</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Solitude vs Loneliness</span>
          <p>The poem draws a subtle distinction: <em>loneliness</em> feels empty and isolated, whereas listening to or creating music turns quiet hours into rich, restorative <em>solitude</em>.</p>
        </div>

        <h2>3. Grammar Focus: Prepositions of Instrument & Agency</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Prepositional Precision</span>
          <ul>
            <li>Play <strong>on</strong> a flute/piano (or simply <em>play the flute</em>); comforted <strong>by</strong> a melody; filled <strong>with</strong> calm.</li>
          </ul>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Is Music Compared to a True Friend?</span>
          <p><strong>Answer:</strong> A true friend asks nothing selfish, stays constant in both celebration and sorrow, and understands feelings beyond speech—qualities the speaker experiences every time a melody brings comfort.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — How Does Music Bridge Differences?</span>
          <p><strong>Answer:</strong> Even when listeners do not share a spoken language, rhythm and melody communicate joy, nostalgia, and peace universally.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Contrasting Silence Before and After Music</span>
          <p><strong>Answer:</strong> Before music, silence feels heavy and anxious; after music fades, silence feels serene and whole.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Be careful to distinguish <strong>Simile</strong> from <strong>Personification</strong>: attributing human qualities ("music consoles, holds my hand") is <em>personification</em>.</p>
        </div>
      `,
      questions: [
        {
          text: "In 'A Friend Found in Music', why does the speaker describe music as a steadfast companion?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because musical instruments are very expensive" },
            { id: "b", text: "Because music comforts sorrow, never judges, and fills quiet solitude with peace" },
            { id: "c", text: "Because music replaces the need to speak to family forever" },
            { id: "d", text: "Because only loud pop songs exist" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Music acts as a faithful emotional companion that understands unspoken feelings and restores calm.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Giving music human traits such as listening patiently and offering consolation is an example of:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Personification" },
            { id: "b", text: "Pun" },
            { id: "c", text: "Irony" },
            { id: "d", text: "Onomatopoeia" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Personification attributes human qualities or actions to non-human entities or abstract concepts like music.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "The poem argues that music communicates emotions only to listeners who hold formal university degrees in music theory.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Music speaks intuitively to anyone willing to listen with an open heart.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true statements about 'A Friend Found in Music':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Melody can transform heavy loneliness into peaceful solitude" },
            { id: "b", text: "Auditory imagery helps convey emotional healing" },
            { id: "c", text: "Music connects people even when spoken words fall short" },
            { id: "d", text: "The speaker regrets ever learning to appreciate song" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c accurately reflect the poem's soothing mood and imagery.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does 'A Friend Found in Music' distinguish between loneliness and solitude?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Loneliness is joyful while solitude is frightening" },
            { id: "b", text: "Loneliness feels hollow and isolated, whereas music turns quiet hours into peaceful, restorative solitude" },
            { id: "c", text: "Both terms mean crowded social gatherings" },
            { id: "d", text: "Solitude is only possible in loud concert halls" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Music acts as a non-judgemental companion that heals empty loneliness and transforms quiet time into nourishing solitude.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the sentence with accurate standard prepositions of agency, feeling, and musical instrument:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She played in a flute and felt comforted from calm." },
            { id: "b", text: "Weary minds are comforted of music and filled by peace." },
            { id: "c", text: "He played at the flute while filled on calm." },
            { id: "d", text: "Weary listeners are comforted by a gentle melody and filled with calm." },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Standard collocations pair 'comforted by' (agent/means) and 'filled with' (feeling/substance), and 'play the flute' or 'play on a flute'.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: The poem compares musical notes to 'stepping stones' and 'wings' lifting heavy spirits, contrasting anxious silence before a song with peaceful silence afterward. Which combination of techniques creates this healing arc?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Sarcastic punning and political satire" },
            { id: "b", text: "Statistical tables and footnotes" },
            { id: "c", text: "Visual/kinetic metaphors ('stepping stones', 'wings') paired with evocative auditory imagery" },
            { id: "d", text: "Rhyming definitions from a science dictionary" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Metaphor ('wings', 'stepping stones') and auditory imagery (chords, crescendos, lingering echoes) vividly convey emotional uplift.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Unlike fair-weather acquaintances who may drift away during hardship, music is portrayed in the poem as an unselfish and constant companion.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Music stays constant in both celebration and grief, soothing anxiety without demanding anything selfish.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate literary insights from 'A Friend Found in Music':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Saying 'music consoles and walks beside us' is Personification rather than a Simile" },
            { id: "b", text: "Rhythm and melody communicate emotion even when listeners share no spoken language" },
            { id: "c", text: "After music fades, heavy silence feels transformed into serene wholeness" },
            { id: "d", text: "Only listeners playing costly grand pianos can feel solace in melody" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and c accurately reflect the poem; comforting music is accessible to anyone humming a simple refrain.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Carrier of Words",
      description:
        "Unit 7, Prose — Power of written letters, storytelling, and language as bridges across distance, preserving memory and responsibility in communication.",
      htmlContent: `
        <h2>1. Unit 7 Theme: Language as a Living Bridge</h2>
        <p>Unit 7 examines <strong>the craft and responsibility of words</strong>. <em>Carrier of Words</em> centres on how messages—whether carried by a humble postman, a carefully penned letter, or a community storyteller—bind separated families, preserve oral histories, and carry hope across miles. In an era of instant, careless texting, the prose invites us to pause and appreciate words chosen with care.</p>

        <h2>2. Key Themes & Contrasts</h2>
        <table>
          <thead>
            <tr>
              <th>Communication Mode</th>
              <th>Characteristics Highlighted</th>
              <th>Human Impact</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Thoughtful Written Letters</strong></td>
              <td>Pondered, tangible, re-read across years, inked with care</td>
              <td>Preserves family memory and deepens sincerity</td>
            </tr>
            <tr>
              <td><strong>Hurried / Careless Speech</strong></td>
              <td>Impulsive, unverified, easily misunderstood</td>
              <td>Causes needless hurt or breaks trust</td>
            </tr>
            <tr>
              <td><strong>The "Carrier" Role</strong></td>
              <td>Trusted messenger uniting distant worlds</td>
              <td>Symbolises empathy, reliability, and shared civic life</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Why Being a "Carrier of Words" Is a Sacred Trust</span>
          <p>Words are never neutral air—once spoken or delivered, they plant courage or fear, clarity or confusion. A faithful carrier preserves truth and warmth without distortion.</p>
        </div>

        <h2>3. Integrated Grammar: Editing & Gap-Filling Precision</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Editing Focus (Tense Consistency & Articles)</span>
          <ul>
            <li>Avoid shifting randomly from past to present inside one narrative paragraph.</li>
            <li>Use <strong>an</strong> before vowel sounds (<em>an honest messenger, an hour</em>) and <strong>a</strong> before consonant sounds (<em>a university, a useful letter</em>).</li>
          </ul>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Do Handwritten Letters Feel More Personal Than Instant Messages?</span>
          <p><strong>Answer:</strong> Writing by hand slows down thought, encouraging honesty, empathy, and careful phrasing; the physical paper itself becomes a keepsake carrying traces of the sender's time and attention.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Responsibility of Storytellers and Journalists</span>
          <p><strong>Answer:</strong> Anyone who transmits news or stories shapes public understanding—demanding accuracy, fairness, and respect for human dignity.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Vocabulary in Context</span>
          <p><strong>Answer:</strong> Words like <em>epistle</em> (formal letter), <em>articulate</em> (express clearly), and <em>confide</em> (share privately in trust) reinforce the theme of meaningful communication.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Remember article pronunciation rules in CBSE grammar gap-fills: <em>"a European letter"</em> (starts with /j/ consonant sound), <em>"an heartfelt"</em> is wrong &rarr; <em>"a heartfelt letter"</em>!</p>
        </div>
      `,
      questions: [
        {
          text: "What central responsibility does 'Carrier of Words' associate with human language and messengers?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Spreading unverified rumours as quickly as possible" },
            { id: "b", text: "Treating words as a bridge of trust, memory, and empathy across distances" },
            { id: "c", text: "Stopping people from writing letters" },
            { id: "d", text: "Replacing human dialogue with silence" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The story honours thoughtful communication and the trust placed in those who carry messages faithfully.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the option with the correct indefinite articles: 'The postman walked for _____ hour to deliver _____ urgent letter to _____ university hostel.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "a / an / an" },
            { id: "b", text: "an / an / a" },
            { id: "c", text: "an / a / an" },
            { id: "d", text: "a / a / a" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'hour' has silent h (vowel sound -> an), 'urgent' begins with vowel sound (an), while 'university' starts with consonant /j/ sound (a).",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "The narrative suggests that hurried modern communication never harms the depth or care of human expression.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. It encourages slowing down to choose words thoughtfully so communication heals and endures.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL true reflections from 'Carrier of Words':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Written letters preserve emotional warmth and family history" },
            { id: "b", text: "Words carry lasting power to either comfort or wound" },
            { id: "c", text: "Trusted messengers bind distant communities together" },
            { id: "d", text: "Truthfulness is irrelevant in storytelling" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c highlight the enduring emotional and ethical weight of language.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Why does 'Carrier of Words' portray thoughtful handwritten letters as deeper keepsakes than hurried instant messages?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because ink dries faster than smartphone batteries" },
            { id: "b", text: "Because postal stamps cost more than internet data" },
            { id: "c", text: "Because writing slows thought, deepens sincerity, and leaves tangible memory families re-read for years" },
            { id: "d", text: "Because letters never require correct spelling" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Slow, deliberate letter-writing encourages empathy and precision while creating physical keepsakes preserving family history.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Choose the sentence applying English indefinite article ('a'/'an') pronunciation rules and consistent tense accurately:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A European courier carried a heartfelt message from an honest neighbour." },
            { id: "b", text: "An European courier carried an heartfelt message from a honest neighbour." },
            { id: "c", text: "A European courier carries an heartfelt message yesterday." },
            { id: "d", text: "An European courier carried a heartfelt message from a honest neighbour." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'European' begins with a /j/ consonant sound ('a European'); 'heartfelt' has an aspirated /h/ ('a heartfelt'); 'honest' has a silent 'h' ('an honest').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): Storytellers, journalists, and message-carriers bear an ethical duty beyond merely delivering sounds or paper. Reason (R): Words are never neutral—careless or distorted claims break trust, whereas truthful, empathetic words build community solidarity.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Because words shape public understanding, courage, and trust, faithful communication requires accuracy and care.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In vocabulary highlighted in 'Carrier of Words', 'epistle' denotes a formal written letter and 'confide' means to share something privately in trust.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. 'Epistle', 'articulate', and 'confide' reinforce the chapter's emphasis on thoughtful, trustworthy communication.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate editing rules and thematic ideas from 'Carrier of Words':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Maintain consistent tense without erratic past-to-present jumps inside a single narrative paragraph" },
            { id: "b", text: "Use 'an' before vowel sounds (an hour) and 'a' before consonant sounds (a university)" },
            { id: "c", text: "Write 'an heartfelt' because every word starting with 'h' drops its sound" },
            { id: "d", text: "Faithful messengers symbolise reliability and shared civic life across distance" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Statements a, b, and d are accurate; 'heartfelt' pronounces its initial /h/, so it takes 'a heartfelt', not 'an heartfelt'.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Words",
      description:
        "Unit 7, Poem — Reflective verse on the dual power of words as gentle healers or sharp weapons, urging mindfulness, precision, and kindness in speech.",
      htmlContent: `
        <h2>1. Core Theme: The Double-Edged Power of Speech</h2>
        <p>Sticks and stones may break bones, yet careless words leave invisible scars that linger far longer. The poem <em>Words</em> contrasts the physical weightlessness of syllables with their immense emotional and moral impact—capable of sparking reconciliation, poetry, and courage, or inflicting lifelong hurt when flung in anger.</p>

        <h2>2. Poetic Devices & Imagery</h2>
        <table>
          <thead>
            <tr>
              <th>Device</th>
              <th>Contrast / Image</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Antithesis / Juxtaposition</strong></td>
              <td>Words as "balm / light" vs words as "blades / thorns"</td>
              <td>Captures the stark moral choice inside every conversation</td>
            </tr>
            <tr>
              <td><strong>Simile &amp; Metaphor</strong></td>
              <td>Unspoken thoughts waiting like seeds; harsh remarks piercing like arrows</td>
              <td>Visualises invisible speech as tangible force</td>
            </tr>
            <tr>
              <td><strong>Tone</strong></td>
              <td>Reflective, cautionary, and uplifting</td>
              <td>Advises self-restraint before speaking</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Irreversibility of Spoken Words</span>
          <p>Like an arrow released from a bow or water spilled onto dry earth, a harsh remark cannot be pulled back—making thoughtful pause before speaking a mark of true maturity.</p>
        </div>

        <h2>3. Integrated Grammar: Direct & Indirect Imperatives</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Reporting Advice & Requests</span>
          <ul>
            <li><strong>Direct:</strong> The poet says to us, <em>"Speak kindly and think before you reply."</em></li>
            <li><strong>Indirect:</strong> The poet <strong>advises us to speak</strong> kindly and think before we reply.</li>
          </ul>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Are Harsh Words Often Harder to Heal Than Physical Bruises?</span>
          <p><strong>Answer:</strong> Physical wounds mend naturally over weeks, whereas humiliating or cruel words strike self-esteem and replay in memory for years unless healed by sincere empathy.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — How Can Words Serve as "Light"?</span>
          <p><strong>Answer:</strong> Encouraging words from a teacher, honest apologies, and uplifting stories dispel despair and illuminate paths forward during dark moments.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Practical Habit Recommended by the Poem</span>
          <p><strong>Answer:</strong> Pause during anger, verify truth before repeating gossip, and choose clarity paired with kindness.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Do not confuse praising kind words with dishonesty—truth can and should be spoken firmly, yet respectfully without cruelty.</p>
        </div>
      `,
      questions: [
        {
          text: "What central contrast drives the poem 'Words'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Dictionaries vs encyclopaedias" },
            { id: "b", text: "The power of words both to wound sharply like weapons and to heal gently like balm" },
            { id: "c", text: "Prose sentences vs mathematical equations" },
            { id: "d", text: "Ancient scripts vs modern fonts" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The poem juxtaposes the destructive pain of careless speech with the healing, inspiring force of thoughtful words.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Convert into indirect speech: The teacher said to the class, 'Choose your words carefully.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The teacher told to the class choose your words carefully." },
            { id: "b", text: "The teacher advised the class to choose their words carefully." },
            { id: "c", text: "The teacher asked the class if they chose words carefully." },
            { id: "d", text: "The teacher said that choose their words carefully." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Imperative advice converts in reported speech using 'advised + object + to-infinitive' and shifting 'your' to 'their'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Once spoken in anger, careless words can easily be erased completely without leaving any trace.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The poem stresses that spoken words cannot be unsaid, making mindful restraint essential.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL poetic insights presented in 'Words':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Mindful pause before speaking prevents needless hurt" },
            { id: "b", text: "Encouraging language can restore hope and courage" },
            { id: "c", text: "Contrast (antithesis) highlights the dual nature of speech" },
            { id: "d", text: "Silence is always superior to telling the truth kindly" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Mindfulness, encouragement, and antithesis between healing and hurting words form the heart of the poem.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which poetic device is illustrated by pairing words as gentle 'balm / light' directly against words as piercing 'blades / thorns'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Alliteration" },
            { id: "b", text: "Onomatopoeia" },
            { id: "c", text: "Pun" },
            { id: "d", text: "Antithesis / Juxtaposition" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Placing starkly opposing ideas side by side (healing balm vs cutting blades) is Antithesis / Juxtaposition, dramatising the moral choice in speech.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Convert the poet's direct imperative into Indirect Speech: The poet said to us, 'Speak kindly and think before you reply.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The poet asked us if we speak kindly and think before you reply." },
            { id: "b", text: "The poet advised us to speak kindly and think before we reply." },
            { id: "c", text: "The poet told to us speak kindly and think before we replied." },
            { id: "d", text: "The poet ordered that we speaking kindly before reply." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Direct advice/imperatives report using 'advised/urged + object + to-infinitive' ('advised us to speak kindly...') and adjust pronouns ('you' -> 'we').",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Case Study: In 'Words', careless speech is compared to an arrow loosed from a bow or water spilled onto dry earth. Why can cruel words wound longer than physical bruises?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Because bruises disappear instantly in one second" },
            { id: "b", text: "Because spoken words physically break bone tissue" },
            { id: "c", text: "Because bodily scrapes heal over weeks, while humiliating remarks injure self-esteem and echo in memory for years" },
            { id: "d", text: "Because doctors forbid treating emotional hurt" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Once spoken, harsh words are irreversible and leave deep psychological scars on self-worth unless healed by sincere empathy.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Praising kind words in the poem 'Words' means concealing the truth through flattery rather than speaking honestly with respect.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Honesty and kindness work together: truth should be expressed firmly and clearly without cruelty or insult.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Select ALL habits and poetic metaphors championed in 'Words':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Pausing during anger before speaking prevents lifelong regret" },
            { id: "b", text: "Verifying truth before repeating gossip keeps speech responsible" },
            { id: "c", text: "Unspoken thoughts resemble dormant seeds while harsh insults pierce like arrows" },
            { id: "d", text: "Words weigh nothing physically, so speech carries zero moral consequence" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c accurately summarise the poem; despite being weightless sound, words hold immense emotional and moral force.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Follow That Dream",
      description:
        "Unit 8, Prose — Pursuing purposeful aspirations through grit, overcoming self-doubt and setbacks, disciplined planning, and turning dreams into tangible reality.",
      htmlContent: `
        <h2>1. Unit 8 Theme: Purpose, Grit & Action</h2>
        <p>The concluding unit of <em>Kaveri</em> focuses on <strong>vision and self-belief</strong>. <em>Follow That Dream</em> distinguishes idle daydreaming from purposeful aspiration: a real dream demands daily effort, resilience after inevitable failures, willingness to learn from mentors, and refusal to surrender when others scoff.</p>

        <h2>2. Daydreaming vs Purposeful Pursuit</h2>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Passive Wishing</th>
              <th>Follow That Dream (Active Grit)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Response to Failure</strong></td>
              <td>Blames luck; abandons goal quickly</td>
              <td>Analyses mistakes, adapts strategy, persists</td>
            </tr>
            <tr>
              <td><strong>Daily Habits</strong></td>
              <td>Waits for effortless miracles</td>
              <td>Breaks lofty vision into small, consistent daily milestones</td>
            </tr>
            <tr>
              <td><strong>Criticism</strong></td>
              <td>Crushed by sceptical remarks</td>
              <td>Filters constructive feedback from cynical discouragement</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Core Message — Small Steps Build Tall Summits</span>
          <p>As Dr. A. P. J. Abdul Kalam famously reminded Indian youth, dreams are not what you see in sleep—they are what keep you awake working purposefully toward service and excellence.</p>
        </div>

        <h2>3. Integrated Grammar: Modals & Story Writing</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Writing Skill — Crafting a Narrative Story</span>
          <ul>
            <li>Give a crisp, evocative <strong>Title</strong>.</li>
            <li>Establish <strong>Setting &amp; Character</strong> quickly in paragraph 1.</li>
            <li>Introduce a believable <strong>Conflict / Setback</strong> &rarr; turning point of effort &rarr; meaningful <strong>Resolution</strong> (avoid sudden magical rescues!).</li>
          </ul>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Do Many Promising Dreams Fade Early?</span>
          <p><strong>Answer:</strong> Early enthusiasm collides with slow progress, mocking bystanders, or the temptation of easy comfort. Only those who pair vision with steady daily routine outlast the slump.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Role of Setbacks in Achievement</span>
          <p><strong>Answer:</strong> Setbacks act as diagnostic checkpoints—revealing weak foundations early so a determined learner can rebuild stronger before higher stakes arrive.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Balancing Individual Ambition with Social Good</span>
          <p><strong>Answer:</strong> Fulfilling dreams gain deepest meaning when our mastered skills also uplift our family, community, or craft.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>Avoid writing unrealistic "overnight miracle" endings in CBSE story writing; examiners reward steady effort and logical character growth.</p>
        </div>
      `,
      questions: [
        {
          text: "What separates a purposeful dream from mere idle daydreaming according to 'Follow That Dream'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Waiting passively for luck without working" },
            { id: "b", text: "Sustained daily effort, resilience after setbacks, and disciplined action" },
            { id: "c", text: "Never telling anyone about any goal and doing nothing" },
            { id: "d", text: "Quitting whenever a skill feels difficult" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Pursuing a real dream requires breaking big goals into consistent action and persisting through obstacles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In narrative story writing, what makes a character's success satisfying and believable?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A sudden lottery win solving every problem in the last sentence" },
            { id: "b", text: "Consistent effort and a realistic turning point overcoming a genuine conflict" },
            { id: "c", text: "Omitting any obstacle or struggle completely" },
            { id: "d", text: "Listing random dates without any plot" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Strong narratives grow out of authentic conflict, perseverance, and earned resolution.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Encountering temporary failure proves that a person should abandon their aspirations permanently.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Setbacks provide feedback to refine strategy and strengthen determination.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL habits championed in 'Follow That Dream':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Persistence through self-doubt and discouraging remarks" },
            { id: "b", text: "Turning distant goals into disciplined daily steps" },
            { id: "c", text: "Learning constructively from mistakes" },
            { id: "d", text: "Mocking peers whose ambitions differ from ours" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Perseverance, daily discipline, and learning from setbacks drive purposeful achievement.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Which statement captures Dr. A. P. J. Abdul Kalam's definition of a true dream highlighted in 'Follow That Dream'?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "A dream is not what you see in sleep, but a vision that keeps you awake working purposefully" },
            { id: "b", text: "A dream is an effortless miracle waiting without planning" },
            { id: "c", text: "A dream succeeds only when critics applaud from day one" },
            { id: "d", text: "A dream means avoiding mentors and feedback" },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Dr. Kalam famously emphasised purposeful, action-driven vision over passive sleep-time wishes—echoing the story's contrast between daydreaming and active grit.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "In CBSE Class 9 Short Story Writing, which practice weakens a narrative the most?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Giving the story a crisp, evocative title" },
            { id: "b", text: "Establishing the setting and protagonist quickly in paragraph 1" },
            { id: "c", text: "Keeping consistent past tense throughout the narrative" },
            { id: "d", text: "Resolving a serious conflict through an unrealistic overnight magical miracle" },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "CBSE story rubrics reward believable conflict, steady character effort, and logical resolution rather than sudden magical rescues.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Case Study: After scoring poorly in a qualifying coding round, Kabir analysed which logic concepts caused errors, consulted his teacher, and practised 20 minutes daily while ignoring peers who mocked him. How does 'Follow That Dream' classify Kabir's response?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Blaming bad luck and abandoning goals" },
            { id: "b", text: "Using setbacks as diagnostic checkpoints and separating constructive feedback from cynical discouragement" },
            { id: "c", text: "Passive daydreaming without daily milestones" },
            { id: "d", text: "Seeking shortcuts without building fundamentals" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Active grit turns setbacks into diagnostic feedback and filters helpful mentoring from discouraging mockery.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "Breaking an ambitious goal into small, consistent daily milestones helps learners outlast early slumps and slow progress.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Steady daily steps transform tall summits into achievable routines when initial excitement meets resistance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL principles of purposeful ambition and narrative composition covered in 'Follow That Dream':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Ambitions gain deepest purpose when mastered skills also uplift family or community" },
            { id: "b", text: "Analysing mistakes turns temporary setbacks into stronger future foundations" },
            { id: "c", text: "Stories need a clear turning point between initial conflict and meaningful resolution" },
            { id: "d", text: "Waiting passively for effortless miracles guarantees mastery" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c accurately summarise the chapter's message and story-writing technique; passive waiting yields no real growth.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Believe in Yourself",
      description:
        "Unit 8, Poem — Closing inspirational poem celebrating inner conviction, rising after falls, conquering fear of criticism, and trusting one's quiet strength.",
      htmlContent: `
        <h2>1. Concluding Poem & Central Message</h2>
        <p>Serving as the uplifting finale to <em>Kaveri</em>, <em>Believe in Yourself</em> speaks directly to young adolescents standing at the threshold of secondary school choices. The poem reminds readers that external applause is fickle—lasting courage springs from <strong>inner self-trust</strong>, steady honesty with oneself, and refusing to let fear write the story of one's life.</p>

        <h2>2. Poetic Devices & Motivational Structure</h2>
        <table>
          <thead>
            <tr>
              <th>Device</th>
              <th>Poetic Technique</th>
              <th>Impact on Reader</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Direct Address (Apostrophe / Second Person "You")</strong></td>
              <td>Speaks intimately to the reader throughout</td>
              <td>Makes the poem feel like personal encouragement from a wise mentor</td>
            </tr>
            <tr>
              <td><strong>Imperative Mood</strong></td>
              <td>Action verbs: "Stand", "Rise", "Trust", "Keep walking"</td>
              <td>Creates energetic momentum and agency</td>
            </tr>
            <tr>
              <td><strong>Light &amp; Horizon Metaphors</strong></td>
              <td>Inner spark, dawn after storm, climbing steep paths</td>
              <td>Visualises resilience as natural growth</td>
            </tr>
          </tbody>
        </table>

        <div class="note-box note-box-blue">
          <span class="note-box-title">Self-Belief vs Arrogance</span>
          <p>The poem champions <strong>quiet self-belief</strong>—knowing you can learn, improve, and endure—NOT boastful arrogance that refuses advice or looks down on others.</p>
        </div>

        <h2>3. Integrated Grammar: Synthesis & Connectors</h2>
        <div class="note-box note-box-violet">
          <span class="note-box-title">Combining Ideas Smoothly</span>
          <ul>
            <li>Use <strong>Although / Even though</strong> for concession: <em>"<strong>Although</strong> the path is steep, steady steps reach the peak."</em></li>
            <li>Use <strong>Therefore / Consequently</strong> for result: <em>"She trusted her preparation; <strong>consequently</strong>, she stayed calm."</em></li>
          </ul>
        </div>

        <h2>4. Solved Comprehension Q&A</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q1 — Why Is Inner Belief Essential When Facing Doubters?</span>
          <p><strong>Answer:</strong> Others rarely see the silent preparation inside you. If your confidence depends entirely on external praise, a single unkind comment will derail you; inner conviction steadies you through storms.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q2 — Meaning of Rising Each Time You Fall</span>
          <p><strong>Answer:</strong> Strength is not never stumbling—it is refusing to stay down, dusting off embarrassment, and taking one more measured step forward.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Solved Q3 — Link Between Unit 1 and Unit 8 of Kaveri</span>
          <p><strong>Answer:</strong> <em>Kaveri</em> begins with Krishtakka believing in herself at 62 to learn reading (Unit 1) and closes with <em>Believe in Yourself</em> (Unit 8)—completing a full circle of lifelong courage and learning.</p>
        </div>

        <h2>5. Common Misconceptions & Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Exam Caution</span>
          <p>In grammar synthesis questions, never pair <em>"Although"</em> with <em>"but"</em> in the same sentence: write <em>"Although it rained, they continued"</em>, NOT <em>"Although it rained, but they continued"</em>!</p>
        </div>
      `,
      questions: [
        {
          text: "What kind of confidence does the poem 'Believe in Yourself' encourage?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Boastful arrogance that ignores all advice" },
            { id: "b", text: "Quiet, resilient inner trust in one's ability to learn, rise after falls, and keep trying" },
            { id: "c", text: "Blindly copying others without thinking" },
            { id: "d", text: "Avoiding all challenges to stay safe from mistakes" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The poem promotes humble, steadfast self-belief and perseverance rather than pride or fear.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Choose the grammatically correct sentence combining two clauses:",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Although the storm was fierce, but the climber did not turn back." },
            { id: "b", text: "Although the storm was fierce, the climber did not turn back." },
            { id: "c", text: "Even though the storm was fierce, yet the climber did not turn back." },
            { id: "d", text: "Despite the storm was fierce, the climber did not turn back." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Subordinating conjunctions 'Although' / 'Even though' should not be paired with 'but'. 'Despite' requires a noun phrase ('Despite the fierce storm'), not a full clause.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Using the second-person pronoun 'you' and imperative action verbs creates a direct, encouraging dialogue with the reader.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Direct address makes inspirational poetry personal, urgent, and empowering.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL core ideas that close the 'Kaveri' syllabus in 'Believe in Yourself':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "True strength lies in rising again after setbacks" },
            { id: "b", text: "Self-trust shields learners against fear of unfair criticism" },
            { id: "c", text: "Courage and steady effort unlock limitless possibilities" },
            { id: "d", text: "Self-worth exists only when everyone applauds you" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and c reflect the poem's enduring call to resilience and self-confidence.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "How does the concluding poem 'Believe in Yourself' (Unit 8) complete a thematic circle with Unit 1 ('How I Taught My Grandmother to Read')?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both chapters are written in Tamil verse" },
            { id: "b", text: "Both focus exclusively on rural pottery traditions" },
            { id: "c", text: "Both celebrate inner self-trust and lifelong courage—from 62-year-old Avva learning to read to youth trusting their quiet strength" },
            { id: "d", text: "Both argue against listening to teachers and mentors" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Kaveri opens with Krishtakka believing she can learn at 62 and closes with an empowering invitation for students to trust their own resilience.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Combine the two sentences accurately using a connector of result: 'She trusted her steady preparation. She stayed calm during the interview.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "She trusted her steady preparation; consequently, she stayed calm during the interview." },
            { id: "b", text: "Although she trusted her steady preparation, but she stayed calm during the interview." },
            { id: "c", text: "She trusted her steady preparation, whereas she stayed calm during the interview." },
            { id: "d", text: "Because she trusted her steady preparation, therefore she stayed calm." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Consequently' (or 'therefore' alone) properly links cause to result; never pair 'Although/but' or 'Because/therefore' redundantly.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Assertion (A): 'Believe in Yourself' warns learners not to base their self-worth solely on applause from others. Reason (R): External praise is fickle and bystanders rarely see silent daily preparation, whereas inner conviction steadies you through unfair criticism.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Both A and R are true, and R is the correct explanation of A." },
            { id: "b", text: "Both A and R are true, but R is NOT the correct explanation of A." },
            { id: "c", text: "A is true, but R is false." },
            { id: "d", text: "A is false, but R is true." },
          ],
          correctAnswers: ["a"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "When confidence rests on inner honesty and hard work rather than fickle external praise, harsh criticism cannot derail progress.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "The poem 'Believe in Yourself' equates inner confidence with boastful arrogance that refuses advice from others.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. The poem champions quiet, resilient self-belief—knowing you can learn and improve—explicitly distinct from boastful arrogance.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate poetic devices and grammar rules highlighted with 'Believe in Yourself':",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Imperative verbs such as 'Stand', 'Rise', and 'Keep walking' build energetic forward momentum" },
            { id: "b", text: "Light and horizon metaphors ('inner spark', 'dawn after storm') depict resilience as growth" },
            { id: "c", text: "Pairing 'Although' with 'but' in the same sentence is standard formal grammar" },
            { id: "d", text: "Strength means rising after stumbling and taking one more measured step forward" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 4,
          negativeMarks: 1,
          explanation:
            "Options a, b, and d are accurate; never combine 'Although' and 'but' (or 'Even though' and 'yet') in the same sentence.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
    {
      title: "Integrated Grammar & Creative Writing",
      description:
        "CBSE Class 9 Applied Grammar & Writing Skills — Tenses, Subject-Verb Concord, Modals, Determiners, Reported Speech, Passive Voice, Formal Letters, Diary Entry, Descriptive Paragraphs & Story Writing.",
      htmlContent: `
        <h2>1. Learning Objectives &amp; Exam Overview</h2>
        <p>In CBSE Class 9 English, Reading, Writing, and Grammar together carry major board-preparation weightage. Rather than memorising isolated definitions, you are tested on <strong>editing, gap-filling, sentence transformation, and structured real-world composition</strong>.</p>

        <h2>2. High-Yield Applied Grammar Rules</h2>
        <table>
          <thead>
            <tr>
              <th>Grammar Area</th>
              <th>Core Rule &amp; Exam Pattern</th>
              <th>Illustrative Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Tenses &amp; Time Markers</strong></td>
              <td>Match verb form to time clues: <em>since/for</em> &rarr; Perfect Continuous; <em>yesterday/ago</em> &rarr; Simple Past; universal truths &rarr; Simple Present.</td>
              <td><em>"She <strong>has been practising</strong> since morning."</em></td>
            </tr>
            <tr>
              <td><strong>Subject-Verb Concord</strong></td>
              <td><em>Each, every, someone, neither, either</em> take a <strong>singular verb</strong>; with <em>neither...nor / either...or</em>, match the <strong>nearest subject</strong>.</td>
              <td><em>"Neither the captain nor the players <strong>were</strong> late."</em></td>
            </tr>
            <tr>
              <td><strong>Modals</strong></td>
              <td><em>Must</em> (strong obligation/certainty), <em>Should/Ought to</em> (advice), <em>May/Might</em> (permission/possibility), <em>Could/Would</em> (polite request).</td>
              <td><em>"You <strong>must</strong> wear your seat belt."</em></td>
            </tr>
            <tr>
              <td><strong>Determiners</strong></td>
              <td><em>Much/Little/A little</em> (uncountable) vs. <em>Many/Few/A few</em> (countable); <em>Some</em> (affirmative) vs. <em>Any</em> (negative/interrogative).</td>
              <td><em>"<strong>A few</strong> students volunteered; there is <strong>little</strong> time left."</em></td>
            </tr>
            <tr>
              <td><strong>Reported Speech</strong></td>
              <td>Past reporting verb shifts tense back one step (Simple Present &rarr; Simple Past; <em>will &rarr; would</em>; <em>today &rarr; that day</em>). Questions drop <em>do/does</em> and use statement word order!</td>
              <td><em>He asked where I <strong>lived</strong></em> (NOT <em>where did I live</em>).</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Creative &amp; Functional Writing Formats</h2>
        <div class="note-box note-box-blue">
          <span class="note-box-title">Essential CBSE Class 9 Writing Templates</span>
          <ul>
            <li><strong>Diary Entry (100–120 words):</strong> Day &amp; Date, Time (top left) &rarr; Salutation (<em>Dear Diary,</em>) &rarr; First-person reflections, feelings, and sensory details &rarr; Name/Signature.</li>
            <li><strong>Descriptive Paragraph (Person / Place / Event):</strong> Opening topic sentence &rarr; Vivid physical, character, or sensory details &rarr; Memorable concluding impression.</li>
            <li><strong>Short Story Writing (100–120 words):</strong> Catchy Title &rarr; Clear setting &amp; protagonist &rarr; Conflict/turning point &rarr; Logical resolution (keep consistent past tense!).</li>
            <li><strong>Formal Letter (Editor / Complaint):</strong> Sender's Address &rarr; Date &rarr; Receiver's Address &rarr; Subject (brief, crisp) &rarr; Salutation (<em>Sir/Madam</em>) &rarr; 3-paragraph body (Purpose, Details/Impact, Suggested Action) &rarr; <em>Yours sincerely</em>.</li>
          </ul>
        </div>

        <h2>4. Worked Grammar &amp; Writing Examples</h2>
        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 1 — Error Correction (Editing)</span>
          <p><strong>Incorrect:</strong> <em>"Each of the boys have submitted their project yesterday."</em></p>
          <p><strong>Corrections:</strong> (1) <em>Each</em> takes singular verb <strong>has</strong> (or simple past <strong>submitted</strong> with <em>yesterday</em>); (2) <em>yesterday</em> requires Simple Past (remove <em>have</em>) &rarr; <strong>"Each of the boys submitted his project yesterday."</strong></p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 2 — Reporting a Dialogue</span>
          <p><strong>Direct:</strong> Teacher said to Rohan, <em>"Have you completed your lab record today?"</em></p>
          <p><strong>Indirect:</strong> The teacher asked Rohan <strong>if/whether he had completed his lab record that day</strong>.</p>
        </div>

        <div class="note-box note-box-emerald">
          <span class="note-box-title">Worked Example 3 — Choosing Between 'Few' and 'A Few'</span>
          <p><strong>Sentence:</strong> <em>"Don't worry—we still have ___ days left before the science fair, enough to test our model."</em></p>
          <p><strong>Answer:</strong> <strong>a few</strong> (positive sense: some small number sufficient for the goal, whereas <em>few</em> means almost none!).</p>
        </div>

        <h2>5. Common Pitfalls &amp; Exam Caution</h2>
        <div class="note-box note-box-amber">
          <span class="note-box-title">Top Board-Prep Caution</span>
          <ul>
            <li>Never put a question mark <code>?</code> at the end of an indirect reported question: write <em>"She asked what my name was."</em> (full stop!).</li>
            <li>In collective nouns (<em>The jury, The committee</em>), use a singular verb when acting as one unit (<em>"The jury <strong>has</strong> reached its verdict"</em>) and plural when members act individually.</li>
          </ul>
        </div>
      `,
      extraNotes: [
        {
          title: "Class 9 Grammar & Writing Formats — Rapid Cheat Sheet",
          description: "One-page revision of Reported Speech shifts, Determiners, Concord traps, and Diary/Story/Letter layouts.",
          htmlContent: `
            <h2>Reported Speech &amp; Determiners Quick Table</h2>
            <table>
              <thead><tr><th>Direct</th><th>Indirect (Past Reporting Verb)</th></tr></thead>
              <tbody>
                <tr><td>Simple Present / Present Continuous</td><td>Simple Past / Past Continuous</td></tr>
                <tr><td>Simple Past / Present Perfect</td><td>Past Perfect (<code>had + V3</code>)</td></tr>
                <tr><td><code>will / can / may</code></td><td><code>would / could / might</code></td></tr>
                <tr><td><code>now / today / tomorrow / yesterday</code></td><td><code>then / that day / the next day / the previous day</code></td></tr>
              </tbody>
            </table>
          `,
        },
      ],
      questions: [
        {
          text: "Choose the grammatically correct verb form: Neither the coach nor the athletes ____ willing to postpone the match.",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "is" },
            { id: "b", text: "was" },
            { id: "c", text: "were" },
            { id: "d", text: "has been" },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "With 'neither...nor', the verb agrees with the nearest subject ('athletes', plural), requiring 'were'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Convert into Reported Speech: Ritu said to Aman, 'Did you attend the robotics workshop yesterday?'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Ritu asked Aman if he attended the robotics workshop yesterday?" },
            { id: "b", text: "Ritu asked Aman whether he had attended the robotics workshop the previous day." },
            { id: "c", text: "Ritu asked Aman did he attend the robotics workshop the previous day." },
            { id: "d", text: "Ritu told Aman that if he had attended the robotics workshop today." },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Simple Past ('did attend') shifts to Past Perfect ('had attended'), 'yesterday' becomes 'the previous day', and statement word order + full stop are used.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Fill in the blank with the most suitable determiner: 'Although the library is small, ____ books it holds are rare classics.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "little" },
            { id: "b", text: "the few" },
            { id: "c", text: "much" },
            { id: "d", text: "any" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Books' is countable plural; 'the few' refers specifically to all of that small existing quantity ('the few books it holds').",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "In an indirect reported question such as 'He asked me where I was going', we must place a question mark (?) at the end.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["false"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "False. Indirect/reported questions become declarative statements and end with a full stop (.), not a question mark.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL essential components of a well-structured Class 9 Diary Entry:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Day, date, and time at the top left" },
            { id: "b", text: "Informal opening salutation such as 'Dear Diary,'" },
            { id: "c", text: "Authentic first-person ('I') reflection on events and feelings" },
            { id: "d", text: "Formal 'Subject:' line and 'Yours faithfully' signature" },
          ],
          correctAnswers: ["a", "b", "c"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "A diary entry is personal and informal (date/time, 'Dear Diary', first-person reflection), unlike a formal business letter.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Identify the grammatically corrected version of: 'Each of the boys have submitted their science project yesterday.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "Each of the boys has submit their science project yesterday." },
            { id: "b", text: "Each of the boys have submitted his science project yesterday." },
            { id: "c", text: "Each of the boys submitted his science project yesterday." },
            { id: "d", text: "Each of the boy has submitted his science project yesterday." },
          ],
          correctAnswers: ["c"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "The past time marker 'yesterday' requires Simple Past ('submitted'), and singular 'Each' pairs cleanly with singular pronoun 'his'.",
          difficulty: DIFFICULTY_LEVELS.MEDIUM,
        },
        {
          text: "Fill in the blank with the correct determiner: 'Don't worry—we still have _____ days left before the science exhibition, enough to test our model.'",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "a little" },
            { id: "b", text: "a few" },
            { id: "c", text: "much" },
            { id: "d", text: "little" },
          ],
          correctAnswers: ["b"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "'Days' is countable plural, and the positive context ('enough to test') calls for 'a few' (some sufficient number) rather than 'few' (almost none).",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Which sentence applies collective-noun concord and indirect-question rules with 100% accuracy?",
          type: QUESTION_TYPES.MCQ,
          options: [
            { id: "a", text: "The jury have reached its unanimous verdict, and the judge asked where was the witness." },
            { id: "b", text: "The jury has reached their unanimous verdict, and the judge asked where did the witness go?" },
            { id: "c", text: "The committee are unanimous in its opinion, and she asked what is my name." },
            { id: "d", text: "The jury has reached its unanimous verdict, and the judge asked where the witness was." },
          ],
          correctAnswers: ["d"],
          marks: 2,
          negativeMarks: 0.5,
          explanation:
            "Acting as one unit, 'The jury' takes singular verb 'has' and singular pronoun 'its'; the indirect question uses statement order ('where the witness was') with a full stop.",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
        {
          text: "In CBSE Class 9 Short Story Writing, keeping a consistent past tense throughout the narrative and crafting a logical resolution are essential scoring criteria.",
          type: QUESTION_TYPES.TRUE_FALSE,
          options: [
            { id: "true", text: "True" },
            { id: "false", text: "False" },
          ],
          correctAnswers: ["true"],
          marks: 1,
          negativeMarks: 0,
          explanation:
            "True. Shifting arbitrarily between past and present tenses breaks narrative flow, and logical resolutions outperform sudden miracles.",
          difficulty: DIFFICULTY_LEVELS.EASY,
        },
        {
          text: "Select ALL accurate CBSE Class 9 Applied Grammar and Creative Writing rules:",
          type: QUESTION_TYPES.MULTI_SELECT,
          options: [
            { id: "a", text: "Under a past reporting verb, Simple Past shifts to Past Perfect (had + V3) and 'tomorrow' shifts to 'the next day'" },
            { id: "b", text: "A Descriptive Paragraph opens with a clear topic sentence supported by vivid physical or sensory details" },
            { id: "c", text: "Indirect reported questions keep 'do/does/did' before the subject, e.g., 'He asked where did I live'" },
            { id: "d", text: "Modals like 'must' convey strong obligation whereas 'should/ought to' convey advice" },
          ],
          correctAnswers: ["a", "b", "d"],
          marks: 3,
          negativeMarks: 0.5,
          explanation:
            "Statements a, b, and d are accurate; indirect reported questions drop 'do/does/did' and use normal statement word order ('He asked where I lived.').",
          difficulty: DIFFICULTY_LEVELS.HARD,
        },
      ],
    },
  ],
};
